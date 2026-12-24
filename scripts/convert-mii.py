#!/usr/bin/env python3
"""
Turns a Mii Creator export into the two files the Friends channel needs.

    python3 scripts/convert-mii.py ~/Downloads/alex_custom_render.webm alex

writes, into src/assets/friends/:

    alex.webp   the first frame, shown while the Mii is just standing there
    alex.avif   the whole animation, played on hover

"alex" must match the friend's `id` in src/data/friends.ts.

The About page's Mii is made the same way, but larger and smoother, since it
is shown bigger and always moving. This writes src/assets/media/about-me.*:

    python3 scripts/convert-mii.py ~/Downloads/hani.webm about-me --avatar

In the creator (https://mii.nxw.pw/app): Render > Custom render, pick a pose,
then Render > "Export animated video (WebM)" and accept the green background.
Leave the camera alone, so everyone comes out at the same scale. Someone
dressed in bright green? Set the background to Blue in the Scene tab first.

Why WebM, when it's the one format with no transparency? It is exported at
1024px with smooth edges. The GIF keeps transparency, but at 512px with every
edge pixel either fully on or fully off, so outlines look jagged. The WebM's
background is one flat colour, so this script can remove it cleanly instead.

Needs avifenc and three Python packages:

    brew install libavif
    pip install numpy opencv-python-headless pillow
"""

import argparse
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ASSETS_DIR = Path(__file__).resolve().parent.parent / "src" / "assets"

# The export is 1024 x 1024. Every Mii is cut out onto the same canvas, feet at
# the same spot, so the page can place them all with one set of numbers.
# FriendMii.module.css repeats these proportions; change both together.
CANVAS_W, CANVAS_H = 640, 860
FEET_Y = 840

# Output size. A front-row Mii is at most ~300 CSS px tall, so this is enough
# for a retina screen without paying for pixels nobody sees.
SCALE = 0.625
FPS = 20

# The same for --avatar: the About card's frame is up to ~450 CSS px tall.
AVATAR_SCALE = 1
AVATAR_FPS = 30


def read_frames(path: Path):
    video = cv2.VideoCapture(str(path))
    fps = video.get(cv2.CAP_PROP_FPS) or 60
    frames = []
    while True:
        ok, frame = video.read()
        if not ok:
            break
        frames.append(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
    if not frames:
        sys.exit(f"Could not read any frames from {path}")
    if frames[0].shape[:2] != (1024, 1024):
        # Exported from a non-retina screen: same picture, fewer pixels.
        frames = [cv2.resize(f, (1024, 1024), interpolation=cv2.INTER_CUBIC) for f in frames]
    return frames, fps


def find_backdrop(frame):
    """The flat background colour, and which channel (R, G, B) dominates it."""
    corner = frame[:24, :24].reshape(-1, 3)
    colour = np.median(corner, axis=0).astype(np.float32)
    channel = int(np.argmax(colour))
    others = np.delete(colour, channel)
    if np.ptp(corner, axis=0).max() > 40 or colour[channel] - others.max() < 120:
        sys.exit("The background isn't plain green or blue. Set it in the Scene tab and re-export.")
    return colour, channel


def find_slivers(level, spill, edge):
    """
    Backdrop showing through gaps too narrow to contain any pure backdrop, like
    the space between two trouser legs.

    These are backdrop-coloured patches, only a few px wide, that run into the
    known edge. A shirt in that colour is far wider, so it stays.
    """
    tinted = ((spill > 25) & (spill > level * 0.5)).astype(np.uint8)
    width = cv2.distanceTransform(tinted, cv2.DIST_L2, 3)
    count, patches = cv2.connectedComponents(tinted & ~edge)
    slivers = np.zeros(edge.shape, bool)
    near_edge = cv2.dilate(edge.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0
    for number in range(1, count):
        patch = patches == number
        if width[patch].max() <= 4 and (patch & near_edge).any():
            slivers |= patch
    # One px more on each side, for the blended pixels along the gap.
    return cv2.dilate(slivers.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0


def cut_out(frame, colour, channel):
    """Removes the backdrop, returning RGBA."""
    pixels = frame.astype(np.float32)
    a, b = (c for c in range(3) if c != channel)
    spill = pixels[..., channel] - np.maximum(pixels[..., a], pixels[..., b])
    alpha = 1 - np.clip(spill / (colour[channel] - max(colour[a], colour[b])), 0, 1)

    # Only pixels within a few px of real backdrop may be see-through. Without
    # this, a green shirt on a green background would turn into a hole.
    backdrop = (np.abs(pixels - colour).max(axis=-1) < 40).astype(np.uint8)
    edge = cv2.dilate(backdrop, np.ones((9, 9), np.uint8)) > 0
    edge |= find_slivers(pixels[..., channel], spill, edge)
    alpha = np.where(edge, alpha, 1.0)
    alpha = np.clip((alpha - 0.06) / 0.88, 0, 1)

    # Edge pixels are part Mii, part backdrop. Subtract the backdrop's share,
    # or everyone gets a thin green outline.
    colours = (pixels - (1 - alpha[..., None]) * colour) / np.maximum(alpha[..., None], 0.05)
    colours = np.clip(colours, 0, 255)
    limit = np.maximum(colours[..., a], colours[..., b])
    colours[..., channel] = np.where(edge, np.minimum(colours[..., channel], limit), colours[..., channel])
    colours[alpha == 0] = 0
    return np.dstack([colours, alpha * 255]).round().astype(np.uint8)


def find_feet(rgba):
    """Where the Mii stands: the middle of the shoes, on the ground line."""
    solid = rgba[..., 3] > 128
    bottom = int(np.where(solid.any(axis=1))[0].max())
    columns = np.where(solid[bottom - 24 : bottom + 1].any(axis=0))[0]
    return (int(columns.min()) + int(columns.max())) // 2, bottom


def find_motion_start(frames, colour):
    """
    The last frame before the Mii visibly moves.

    The creator's poses open with up to a second of standing still. Played from
    the top, that reads as lag: you hover and nothing happens.
    """
    first = frames[0].astype(np.int16)
    figure = (np.abs(first - colour).max(axis=-1) > 60).sum()
    # How much of the Mii differs from its opening pose, frame by frame.
    change = [(np.abs(f - first).max(axis=-1) > 40).sum() / figure for f in frames]
    # A tenth of the pose's biggest movement: past breathing, but still the
    # start of the move, whether the pose is a jump or a gentle sway.
    moving = next(i for i, amount in enumerate(change) if amount >= max(change) * 0.1)
    return max(0, moving - 1)


def place(rgba, feet, scale):
    """Copies the Mii onto the shared canvas with its feet on the mark."""
    canvas = np.zeros((CANVAS_H, CANVAS_W, 4), np.uint8)
    dx, dy = CANVAS_W // 2 - feet[0], FEET_Y - feet[1]
    x0, x1 = max(0, dx), min(CANVAS_W, dx + rgba.shape[1])
    y0, y1 = max(0, dy), min(CANVAS_H, dy + rgba.shape[0])
    canvas[y0:y1, x0:x1] = rgba[y0 - dy : y1 - dy, x0 - dx : x1 - dx]
    size = (round(CANVAS_W * scale), round(CANVAS_H * scale))
    return Image.fromarray(canvas).resize(size, Image.LANCZOS)


def main():
    parser = argparse.ArgumentParser(description="Convert a Mii Creator WebM for the Friends channel.")
    parser.add_argument("video", type=Path)
    parser.add_argument("id", help="the friend's id in src/data/friends.ts")
    parser.add_argument("--quality", type=int, default=50, help="animation quality, 0-100 (default 50)")
    parser.add_argument("--avatar", action="store_true", help="make the About page's Mii instead of a friend")
    args = parser.parse_args()
    out_dir = ASSETS_DIR / ("media" if args.avatar else "friends")
    scale = AVATAR_SCALE if args.avatar else SCALE
    fps = AVATAR_FPS if args.avatar else FPS

    if not shutil.which("avifenc"):
        sys.exit("avifenc not found. Install it with: brew install libavif")

    frames, source_fps = read_frames(args.video)
    step = max(1, round(source_fps / fps))
    frames = frames[::step]
    colour, channel = find_backdrop(frames[0])

    # Some clips end on a copy of their first frame. Shown twice, it makes a
    # small hitch in every loop of a steady movement, like a spin.
    if len(frames) > 1 and np.abs(frames[-1].astype(np.int16) - frames[0]).mean() < 0.5:
        frames.pop()

    # Start on the movement and play the standing still last, where it becomes
    # the pause between waves. The clip loops, so nothing is lost.
    start = find_motion_start(frames, colour)
    frames = frames[start:] + frames[:start]
    print(f"moved {start * step / source_fps:.2f}s of standing still to the end")

    feet = find_feet(cut_out(frames[0], colour, channel))

    out_dir.mkdir(parents=True, exist_ok=True)
    still = out_dir / f"{args.id}.webp"
    animation = out_dir / f"{args.id}.avif"

    with tempfile.TemporaryDirectory() as tmp:

        def write(job):
            number, frame = job
            image = place(cut_out(frame, colour, channel), feet, scale)
            if number == 0:
                # Trimmed at the top of the head, so the picture's height is the
                # Mii's own height and the page can put the bubble just above it.
                # The avatar's stays whole, so it lines up with the animation.
                top = 0 if args.avatar else image.getchannel("A").point(lambda v: 255 * (v > 24)).getbbox()[1]
                image.crop((0, top, *image.size)).save(still, quality=85, method=6)
            path = Path(tmp) / f"{number:04d}.png"
            image.save(path, compress_level=1)
            return str(path)

        with ThreadPoolExecutor(4) as pool:
            paths = list(pool.map(write, enumerate(frames)))

        quality = str(args.quality)
        command = ["avifenc", "--fps", str(round(source_fps / step)), "-q", quality, "--qalpha", quality]
        command += ["-s", "4", "-j", "4", "-y", "420", *paths, str(animation)]
        result = subprocess.run(command, capture_output=True, text=True)
        if result.returncode:
            sys.exit(result.stderr or result.stdout)

    for path in (still, animation):
        print(f"{path.relative_to(ASSETS_DIR.parent.parent)}  {path.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
