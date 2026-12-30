#!/usr/bin/env python3
"""Build every favicon, app icon and tile from the vector SM mark.

Run from the repository root: python3 scripts/generate-icons.py
Needs Pillow.
"""

from __future__ import annotations

import re
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"
APP = ROOT / "src" / "app"

GREEN = "#084226"
SUN = "#f89a1d"
WHITE = "#ffffff"

# The mark, traced on the 1567 x 894 grid of public/brand/sm-mark-source.png.
S_PATH = (
    "M330 83 L702 82 L701 89 L636 240 C634 244 631 246 627 246 "
    "C540 246 440 245 352 246 C316 249 289 270 288 303 C288 331 305 346 336 352 "
    "L478 376 C581 395 653 465 653 587 C653 710 580 795 486 796 "
    "C440 799 390 797 330 797 L80 797 L82 788 L137 632 C140 625 144 623 150 623 "
    "L440 622 C466 621 485 608 485 586 C485 566 470 553 445 548 "
    "L275 520 C180 502 118 430 118 327 C118 209 210 83 330 83 Z"
)
M_PATH = (
    "M1237 83 L1420 82 L1443 796 L1263 796 L1252 430 L1250 429 L1064 788 "
    "C1060 795 1056 797 1050 797 L961 797 C954 797 951 794 949 789 "
    "L855 553 C854 548 854 545 856 541 L953 362 L957 359 L1023 509 "
    "L1227 90 C1229 86 1233 83 1237 83 Z"
)
BOLT_PATH = (
    "M779 85 L1023 85 L889 297 L945 303 C850 488 730 690 610 875 "
    "L751 461 L680 461 L679 456 L716 393 L648 386 L763 96 C767 88 771 85 779 85 Z"
)

LEFT, TOP, RIGHT, BOTTOM = 80, 82, 1443, 875
MARK_W, MARK_H = RIGHT - LEFT, BOTTOM - TOP


def flatten(path: str, steps: int = 24) -> list[tuple[float, float]]:
    """Turn a path made of M, L, C and Z commands into polygon points."""
    points: list[tuple[float, float]] = []
    for command, body in re.findall(r"([MLCZ])([^MLCZ]*)", path):
        n = [float(v) for v in body.split()]
        if command in "ML":
            points.append((n[0], n[1]))
        elif command == "C":
            x0, y0 = points[-1]
            x1, y1, x2, y2, x3, y3 = n
            for i in range(1, steps + 1):
                t = i / steps
                u = 1 - t
                points.append(
                    (
                        u**3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t**3 * x3,
                        u**3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t**3 * y3,
                    )
                )
    return points


def render(
    width: int,
    height: int | None = None,
    *,
    fill: float,
    background: str | None = WHITE,
    radius: float = 0.0,
    colors: tuple[str, str] = (GREEN, SUN),
) -> Image.Image:
    """Draw the mark centred, spanning `fill` of the width of the canvas."""
    height = height or width
    ss = max(4, 2048 // max(width, height))
    w, h = width * ss, height * ss
    canvas = Image.new("RGBA", (w, h), (255, 255, 255, 0))
    draw = ImageDraw.Draw(canvas)
    if background:
        draw.rounded_rectangle((0, 0, w - 1, h - 1), radius * min(w, h), fill=background)

    scale = min(w * fill / MARK_W, h * fill / MARK_H)
    ox = (w - MARK_W * scale) / 2 - LEFT * scale
    oy = (h - MARK_H * scale) / 2 - TOP * scale
    letters, bolt = colors
    for path, color in ((S_PATH, letters), (M_PATH, letters), (BOLT_PATH, bolt)):
        draw.polygon([(ox + x * scale, oy + y * scale) for x, y in flatten(path)], fill=color)

    return canvas.resize((width, height), Image.Resampling.LANCZOS)


def save(image: Image.Image, name: str, *, opaque: bool = False) -> None:
    (image.convert("RGB") if opaque else image).save(PUBLIC / name, optimize=True)


def svg(view_box: str, body: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view_box}" '
        f'role="img" aria-label="SM Engineering Limited">\n{body}</svg>\n'
    )


def write_vectors() -> None:
    # Square viewBox around the mark, with the same margins as the tab icons.
    side = round(MARK_W / 0.9)
    x = LEFT - (side - MARK_W) // 2
    y = TOP - (side - MARK_H) // 2
    (PUBLIC / "favicon.svg").write_text(
        svg(
            f"{x} {y} {side} {side}",
            f'  <rect x="{x}" y="{y}" width="{side}" height="{side}" '
            f'rx="{round(side * 0.2)}" fill="{WHITE}"/>\n'
            f'  <path fill="{GREEN}" d="{S_PATH} {M_PATH}"/>\n'
            f'  <path fill="{SUN}" d="{BOLT_PATH}"/>\n',
        ),
        encoding="utf-8",
    )
    # Safari pinned tabs take a single-colour silhouette with no background.
    y = TOP - (MARK_W - MARK_H) // 2
    (PUBLIC / "safari-pinned-tab.svg").write_text(
        svg(
            f"{LEFT} {y} {MARK_W} {MARK_W}",
            f'  <path fill="#000" d="{S_PATH} {M_PATH} {BOLT_PATH}"/>\n',
        ),
        encoding="utf-8",
    )


def main() -> None:
    write_vectors()

    # Browser tabs, bookmarks and search results: the mark as large as possible.
    ico = [render(size, fill=0.96 if size == 16 else 0.92, radius=0.2) for size in (48, 32, 16)]
    ico[0].save(
        APP / "favicon.ico",
        format="ICO",
        sizes=[image.size for image in ico],
        append_images=ico[1:],
    )
    save(ico[2], "favicon-16.png")
    save(ico[1], "favicon-32.png")
    save(ico[1], "favicon.png")
    save(ico[0], "favicon-48.png")
    save(render(96, fill=0.9, radius=0.2), "favicon-96.png")

    # Installed web app.
    for size in (192, 512):
        save(render(size, fill=0.8, radius=0.2), f"icon-{size}.png")
        # Maskable: full bleed, mark inside the central safe circle.
        save(render(size, fill=0.66), f"icon-maskable-{size}.png", opaque=True)
    save(
        render(512, fill=0.66, background=None, colors=(WHITE, WHITE)),
        "icon-monochrome-512.png",
    )

    # iPhone and iPad round the corners themselves and need an opaque image.
    apple = render(180, fill=0.8)
    save(apple, "apple-touch-icon.png", opaque=True)
    save(apple, "apple-touch-icon-precomposed.png", opaque=True)

    # Windows tiles.
    for size in (70, 150, 310):
        save(render(size, fill=0.7), f"mstile-{size}x{size}.png", opaque=True)
    save(render(310, 150, fill=0.7), "mstile-310x150.png", opaque=True)


if __name__ == "__main__":
    main()
