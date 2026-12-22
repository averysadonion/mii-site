#!/usr/bin/env python3
"""
Builds the Friends channel's thumbnail: a crowd made of everyone's Mii, with
the same heads repeated until the tile is full.

    python3 scripts/make-friends-tile.py ~/Downloads/*_render_headshot.png

writes src/assets/media/friends-channel-tile.webp. Run it again with every
headshot whenever someone joins.

The headshots are the Mii Creator's square, transparent PNG head renders. Leave
the camera alone, so everyone comes out centred and at the same scale.

Needs one Python package:

    pip install pillow
"""

import argparse
from pathlib import Path

from PIL import Image, ImageFilter

OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "media" / "friends-channel-tile.webp"

# Twice the size the tile is ever shown at, for retina screens.
WIDTH, HEIGHT = 800, 442
# Drawn larger, then scaled down, for smooth edges.
OVERSAMPLE = 2

# All in output pixels: the size of one square headshot, the distance between
# neighbours, and the distance between rows. Wide enough apart that the row in
# front doesn't cover anyone's mouth.
HEAD = 224
COLUMN_GAP = 123
ROW_GAP = 133
FIRST_ROW_Y = -ROW_GAP
ROWS = 6

# That spacing leaves holes under each chin, where shoulders would show. Another
# head stands in each one, its hair starting this far below the top of the
# headshot above it: just under the chin.
FILLER_Y = 181

# Rows further back fade towards this, which separates one row's dark hair from
# the next. The amount is for the back row, and falls to nothing at the front.
HAZE_COLOUR = (196, 222, 240)
HAZE = 0.2


def load(path, size):
    return Image.open(path).convert("RGBA").resize((size, size), Image.LANCZOS)


def hair_top(head):
    """Where the hair starts, ignoring spikes: the first row a sixth filled."""
    rows = head.getchannel("A").resize((1, head.height), Image.BOX)
    return next(y for y in range(head.height) if rows.getpixel((0, y)) > 255 / 6)


def haze(head, amount):
    veil = Image.new("RGBA", head.size, (*HAZE_COLOUR, 255))
    mixed = Image.blend(head, veil, amount)
    mixed.putalpha(head.getchannel("A"))
    return mixed


def main():
    parser = argparse.ArgumentParser(description="Build the Friends channel's thumbnail.")
    parser.add_argument("headshots", type=Path, nargs="+")
    args = parser.parse_args()

    k = OVERSAMPLE
    heads = [load(path, HEAD * k) for path in args.headshots]
    tops = [hair_top(head) for head in heads]
    crowd = Image.new("RGBA", (WIDTH * k, HEIGHT * k), (*HAZE_COLOUR, 255))
    columns = range(-1, WIDTH // COLUMN_GAP + 3)

    def x_of(row, column):
        # Every other row is shifted half a step, so faces show between heads.
        return (column + (0.5 if row % 2 else 0)) * COLUMN_GAP * k

    def draw(head, centre_x, y):
        layer = Image.new("RGBA", crowd.size)
        layer.paste(head, (round(centre_x - head.width / 2), round(y)))
        shadow = Image.new("RGBA", crowd.size, (20, 35, 60, 0))
        shadow.putalpha(layer.getchannel("A").filter(ImageFilter.GaussianBlur(6 * k)).point(lambda v: v * 0.5))
        crowd.alpha_composite(shadow)
        crowd.alpha_composite(layer)

    # Back to front, so each row stands in front of the one above it.
    for row in range(ROWS):
        y = (FIRST_ROW_Y + row * ROW_GAP) * k
        amount = HAZE * (1 - row / (ROWS - 1))
        hazed = [haze(head, amount) for head in heads]

        # The fillers, in line with the row above. With five heads, each one is
        # the face that none of the four around it has.
        above = row - 1
        for column in columns:
            index = (column + 2 * above + (1 if above % 2 else 3)) % len(heads)
            draw(hazed[index], x_of(above, column), y + (FILLER_Y - ROW_GAP) * k - tops[index])

        # Moving on two per row keeps the same face from standing next to
        # itself, sideways or diagonally.
        for column in columns:
            draw(hazed[(column + 2 * row) % len(heads)], x_of(row, column), y)

    crowd.convert("RGB").resize((WIDTH, HEIGHT), Image.LANCZOS).save(OUT, quality=78, method=6)
    print(f"{OUT.relative_to(OUT.parents[3])}  {OUT.stat().st_size / 1024:.0f} KB")


if __name__ == "__main__":
    main()
