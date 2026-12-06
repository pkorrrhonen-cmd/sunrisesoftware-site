"""Two pictures of the §03 carousel, cut again for V7 (round BB, 6.12.2026).

In the carousel a click opens the middle card's picture at its full size, so small print that
was not readable in the drawers is. Two captures carried a row that does not belong on the page:

  images/shot-ultragravel-loop.webp + .jpg        1640x882
      from images/shot-ultragravel.webp as it was on main f7b66f2 (Petri's capture of 18.9.2026,
      1640x922): the top 40 rows are cut off, the panel's header row with the application's
      build string (adr.sws.015: no product version on the page). The route, the distance, the
      climb, the gravel share and the elevation profile are as they were.

  images/product-spectralforge-view.webp + .jpg   1600x676
      from source-assets/spectralforge.png (2389x1065): the top 55 rows are cut off, the
      application's top bar with the signed-in account's address, and the rest is scaled to
      1600 px wide as the picture before it was. It starts at the file row.

Nothing is painted over: rows are cut off the top. The old files (shot-ultragravel, its unused
preview crop, product-spectralforge) are removed from images/ in the same change, and the new
ones have new names, so a cached copy of an old address is never shown under a new one.

usage: python docs/mockups/carousel-pictures.py   (from the site root; needs Pillow and git)
"""
import io
import pathlib
import subprocess

from PIL import Image

root = pathlib.Path(".")
MAIN_BEFORE = "f7b66f2"   # main before the carousel: the last commit that holds the old files


def save(im, name):
    im = im.convert("RGB")
    im.save(root / "images" / f"{name}.webp", "WEBP", quality=86, method=6)
    im.save(root / "images" / f"{name}.jpg", "JPEG", quality=86, optimize=True, progressive=True)
    for ext in ("webp", "jpg"):
        p = root / "images" / f"{name}.{ext}"
        print(p.as_posix(), im.size, p.stat().st_size)


old = subprocess.run(["git", "show", f"{MAIN_BEFORE}:images/shot-ultragravel.webp"], check=True, capture_output=True).stdout
im = Image.open(io.BytesIO(old))
assert im.size == (1640, 922), im.size
save(im.crop((0, 40, 1640, 922)), "shot-ultragravel-loop")

im = Image.open(root / "source-assets" / "spectralforge.png")
assert im.size == (2389, 1065), im.size
cut = im.crop((0, 55, 2389, 1065))
save(cut.resize((1600, round(cut.height * 1600 / cut.width)), Image.LANCZOS), "product-spectralforge-view")
