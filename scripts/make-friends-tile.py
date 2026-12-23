#!/usr/bin/env python3
"""
Builds the Friends channel's thumbnail: a crowd made of everyone's Mii, like the
original Mii Channel's, with the same heads repeated until the tile is full.

    python3 scripts/make-friends-tile.py ~/Downloads/*_render_headshot*.png

writes src/assets/media/friends-channel-tile.webp. Run it again with every
headshot whenever someone joins.

The headshots are the Mii Creator's square, transparent PNG head renders. Leave
the camera alone, so everyone comes out centred and at the same scale.

Needs two Python packages:

    pip install pillow numpy
"""

import argparse
import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "media" / "friends-channel-tile.webp"

# Twice the size the tile is ever shown at, for retina screens.
WIDTH, HEIGHT = 800, 442
# Drawn larger, then scaled down, for smooth edges.
OVERSAMPLE = 2

# All in output pixels: the size of one square headshot, the distance between
# neighbours, and the distance between rows. Neighbours overlap a little, so
# there is only a small notch between their chins for the next row to cover.
HEAD = 300
COLUMN_GAP = 143
ROW_GAP = 186
# Three rows show: the first cut off above the eyes, the last below them. The
# fourth only covers notches along the bottom edge.
FIRST_ROW_Y = -130
ROWS = 4

# Narrow heads are enlarged towards this width, as a share of the headshot, so
# they meet their neighbours. Never by more than MAX_ENLARGE.
FULL_WIDTH = 0.61
MAX_ENLARGE = 1.15

# Rows further back fade towards this, which separates one row's dark hair from
# the next. The amount is for the back row, and falls to nothing at the front.
HAZE_COLOUR = (196, 222, 240)
HAZE = 0.16


# How many seating plans to try, at a fraction of full size for speed.
PLANS = 400
DRAFT = 4


class Head:
    """One headshot, sized for a tile drawn at 1 / shrink of its full size."""

    def __init__(self, path, shrink=1):
        image = Image.open(path).convert("RGBA")
        solid = np.asarray(image)[..., 3] > 200
        side = image.width

        widest = solid[int(side * 0.4) : int(side * 0.7)].sum(axis=1).max() / side
        full = HEAD / shrink
        self.size = size = round(full * min(MAX_ENLARGE, max(1, FULL_WIDTH / widest)))
        # Enlarged around the middle of the face, so everyone's eyes line up.
        self.offset = (-size / 2, (full - size) * 0.6)
        self.image = image.resize((size * OVERSAMPLE,) * 2, Image.LANCZOS)

        def mask(pixels):
            return np.asarray(Image.fromarray(pixels).resize((size, size)))

        # Which pixels are head. The chin tapers off over the last stretch above
        # the shoulders, at the same height in every headshot.
        y, x = np.mgrid[0:side, 0:side] / side
        from_middle = abs(x - 0.5)
        head = solid & ((y < 0.83) | (from_middle < 3 * (0.868 - y)))
        self.solid = mask(solid)
        self.head = mask(head)
        self.eyes = mask(head & (abs(from_middle - 0.115) < 0.05) & (y > 0.5) & (y < 0.61))
        self.mouth = mask(head & (from_middle < 0.09) & (y > 0.7) & (y < 0.79))

        # The colour at the top of the head: hair, or a hat.
        top = int(np.argmax(solid.sum(axis=1) > side / 6))
        patch = image.crop((side * 2 // 5, top, side * 3 // 5, top + side // 10))
        self.brightness = max(patch.convert("RGB").resize((1, 1), Image.BOX).getpixel((0, 0)))


def x_of(row, column):
    # Every other row is shifted half a step, so faces show between heads.
    return (column + (0.5 if row % 2 else 0)) * COLUMN_GAP


def best_step(count):
    """
    How much further along the seating order each row starts than the last:
    whichever keeps two copies of a face furthest apart.
    """

    def nearest_copy(step):
        return min(
            math.hypot(x_of(row, column), row * ROW_GAP)
            for row in range(ROWS)
            for column in range(-count, count + 1)
            if (row, column) != (0, 0) and (column + step * row) % count == 0
        )

    return max(range(count), key=nearest_copy)


def arrange(heads, order, shrink=1):
    """
    Places the crowd, back to front, as (row, head, x, y) with x and y the top
    left corner. `order` lists indexes into heads, dealt out along the rows so
    everyone shows up equally often. Every head starts level with its row, then
    moves up until it covers whatever isn't a face behind it.
    """
    count, step = len(order), best_step(len(order))
    width, height, full = WIDTH // shrink, HEIGHT // shrink, HEAD // shrink
    columns = range(-1, WIDTH // COLUMN_GAP + 3)
    # Which pixels show a head, with a margin so heads can hang off the edges.
    margin = full * 2
    covered = np.zeros((height + 2 * margin, width + 2 * margin), bool)
    # Nothing shows above the tile, so there is nothing to cover there.
    covered[:margin] = True
    placed = []

    for row in range(ROWS):
        level = (FIRST_ROW_Y + row * ROW_GAP) / shrink
        centres = {column: x_of(row, column) / shrink for column in columns}
        seated = {column: heads[order[(column + step * row) % count]] for column in columns}
        lifts = {column: 0 for column in columns}

        while True:
            spots = [
                (row, head, round(centres[column] + head.offset[0]), round(level + head.offset[1] - lifts[column]))
                for column, head in seated.items()
            ]
            after = covered.copy()
            for _, head, x, y in spots:
                window = after[y + margin :, x + margin :][: head.size, : head.size]
                fits = (slice(window.shape[0]), slice(window.shape[1]))
                window[head.solid[fits]] = head.head[fits][head.solid[fits]]
            # Holes this row can still cover: above its eyes, inside the tile.
            floor = min(height, max(0, int(level + full / 2)))
            holes = ~after[margin : margin + floor, margin : margin + width]
            lifting = {min(columns, key=lambda c: abs(centres[c] - x)) for x in np.nonzero(holes.any(axis=0))[0]}
            if not lifting or max(lifts.values()) > full / 5:
                break
            for column in lifting:
                lifts[column] += 1

        placed += spots
        covered = after

    return placed


def score(placed, shrink):
    """How well a crowd shows everyone's eyes and mouth. Holes rule it out."""
    width, height, full = WIDTH // shrink, HEIGHT // shrink, HEAD // shrink
    margin = full * 2
    # Each pixel holds four times the number of whoever is in front there, plus
    # 1 for a mouth, 2 for eyes and 3 for shoulders.
    shown = np.zeros((height + 2 * margin, width + 2 * margin), int)
    for number, (_, head, x, y) in enumerate(placed, 1):
        window = shown[y + margin :, x + margin :][: head.size, : head.size]
        fits = (slice(window.shape[0]), slice(window.shape[1]))
        for mask, part in ((head.solid, 3), (head.head, 0), (head.mouth, 1), (head.eyes, 2)):
            window[mask[fits]] = number * 4 + part
    tile = shown[margin : margin + height, margin : margin + width]
    holes = np.count_nonzero((tile == 0) | (tile % 4 == 3))

    counts = np.bincount(tile.ravel(), minlength=len(placed) * 4 + 8)
    mouths, eyes = [], []
    for number, (_, head, x, y) in enumerate(placed, 1):
        if full * 0.2 < x + head.size / 2 < width - full * 0.2:
            # Only features the edge of the tile doesn't cut off.
            if y > -full * 0.68 and y + full * 0.79 < height:
                mouths.append(counts[number * 4 + 1] / head.mouth.sum())
            if y > -full * 0.45 and y + full * 0.61 < height:
                eyes.append(counts[number * 4 + 2] / head.eyes.sum())
    # Past 80%, more of one mouth isn't worth less of another.
    return np.minimum(mouths, 0.8).mean() + 0.3 * min(mouths) + np.mean(eyes) + 0.3 * min(eyes) - holes / 20


def seat(paths):
    """Tries out seating orders on a small draft of the tile. Returns the best."""
    heads = [Head(path, DRAFT) for path in paths]
    # Alternate the brighter half of hair and hats with the darker, so dark hair
    # doesn't clump together.
    ranked = sorted(range(len(heads)), key=lambda i: -heads[i].brightness)
    half = (len(heads) + 1) // 2
    bright, dark = ranked[:half], ranked[half:]

    # Seeded, so the same headshots always give the same crowd.
    shuffle = random.Random(1).shuffle
    best, best_score = None, -math.inf
    for _ in range(PLANS):
        shuffle(bright)
        shuffle(dark)
        order = [None] * len(heads)
        order[::2], order[1::2] = bright, dark
        this_score = score(arrange(heads, order, DRAFT), DRAFT)
        if this_score > best_score:
            best, best_score = order, this_score
    return best


def haze(image, amount):
    veil = Image.new("RGBA", image.size, (*HAZE_COLOUR, 255))
    mixed = Image.blend(image, veil, amount)
    mixed.putalpha(image.getchannel("A"))
    return mixed


def main():
    parser = argparse.ArgumentParser(description="Build the Friends channel's thumbnail.")
    parser.add_argument("headshots", type=Path, nargs="+")
    args = parser.parse_args()

    k = OVERSAMPLE
    crowd = Image.new("RGBA", (WIDTH * k, HEIGHT * k), (*HAZE_COLOUR, 255))

    for row, head, x, y in arrange([Head(path) for path in args.headshots], seat(args.headshots)):
        layer = Image.new("RGBA", crowd.size)
        layer.paste(haze(head.image, HAZE * (1 - row / (ROWS - 1))), (x * k, y * k))
        shadow = Image.new("RGBA", crowd.size, (20, 35, 60, 0))
        shadow.putalpha(layer.getchannel("A").filter(ImageFilter.GaussianBlur(6 * k)).point(lambda v: v * 0.5))
        crowd.alpha_composite(shadow)
        crowd.alpha_composite(layer)

    crowd.convert("RGB").resize((WIDTH, HEIGHT), Image.LANCZOS).save(OUT, quality=78, method=6)
    print(f"{OUT.relative_to(OUT.parents[3])}  {OUT.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
