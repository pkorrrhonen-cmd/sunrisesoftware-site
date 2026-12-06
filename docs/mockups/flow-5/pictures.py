"""The pictures of the §04 timeline in the Flow 5 mockup, made from Petri's sources of 6.12.2026.

  python docs/mockups/flow-5/pictures.py <source dir> [as-prescribed-demo.mp4]

The sources stay outside this repository, which is public. The source dir holds:
  since-ai-winner-certificate.pdf        the certificate as issued (Since AI, 29.11.2026)
  amd-act3-certificate-screenshot.png    a screenshot of the lablab certificate page, the only copy:
                                         the download link stopped working when lablab changed partner
  cassini-team-photo.jpg                 the team at the CASSINI Hackathon; published by all four, free to use

What is taken out (Petri 6.12.2026: what does not belong on a website is removed, small pictures are enough):
  Since AI certificate   the certificate number, and the two signature blocks: the handwriting, names and
                         titles of the organiser's two officers. Everything else is as issued.
  AMD ACT III            cut to the certificate's face above its rule. The page around it, the account
                         name, the certificate id and the signature are outside the cut. Nothing is painted.
  Team photograph        cut to the four team members; a passer-by at the right edge is outside the cut.
  GridGuard              a still of the public demo (gridguard.sunrisesoftware.app) cut below its header,
                         whose small print carries build numbers (adr.sws.015, LESSONS 14.11.2026).
  As Prescribed          the title frame of the demo video at 15 s, as it is.

Needs PyMuPDF, Pillow and Playwright with Edge; ffmpeg at C:/ffmpeg/bin/ffmpeg.exe (plain `ffmpeg` is an
empty file on this machine).
"""
import subprocess
import sys
import tempfile
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

SRC = Path(sys.argv[1])
VIDEO = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("E:/projects/sunrisesoftware/AMD act3/video/final/as-prescribed-demo.mp4")
OUT = Path(__file__).resolve().parent / "media"
FFMPEG = "C:/ffmpeg/bin/ffmpeg.exe"
DEMO = "https://gridguard.sunrisesoftware.app/?autodemo=0&welcome=0"
OUT.mkdir(parents=True, exist_ok=True)


def save(im: Image.Image, name: str, width: int, quality: int = 88) -> None:
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    path = OUT / name
    im.save(path, "WEBP", quality=quality, method=6)
    print(f"{name}: {im.width}x{im.height}, {path.stat().st_size} bytes")


# Since AI: render the PDF at 2x and paint the page's own background over three boxes (PDF points)
page = pymupdf.open(SRC / "since-ai-winner-certificate.pdf")[0]
S = 2.0
pix = page.get_pixmap(matrix=pymupdf.Matrix(S, S), alpha=False)
cert = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
bg = cert.getpixel((round(300 * S), round(500 * S)))
draw = ImageDraw.Draw(cert)
for x0, y0, x1, y1 in [(655, 52, 785, 73), (60, 470, 262, 552), (588, 470, 784, 552)]:
    draw.rectangle([round(x0 * S), round(y0 * S), round(x1 * S), round(y1 * S)], fill=bg)
save(cert, "since-ai-certificate.webp", 1300, 90)

# AMD ACT III: the certificate's face, six pixels inside its rounded corners, down to just above its rule
shot = Image.open(SRC / "amd-act3-certificate-screenshot.png").convert("RGB")
save(shot.crop((27, 75, 492, 598)), "amd-act3-certificate.webp", 930, 92)

# The team: the four from the head to the hands
photo = Image.open(SRC / "cassini-team-photo.jpg").convert("RGB")
save(photo.crop((176, 512, 1040, 1060)), "cassini-team.webp", 1200, 86)

with tempfile.TemporaryDirectory() as tmp:
    # GridGuard: MapLibre needs WebGL, which headless Edge gives only through software rendering
    still = Path(tmp) / "gridguard.png"
    with sync_playwright() as p:
        b = p.chromium.launch(channel="msedge", headless=True,
                              args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])
        pg = b.new_page(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        pg.goto(DEMO, wait_until="domcontentloaded", timeout=60000)
        pg.wait_for_timeout(14000)
        pg.screenshot(path=str(still))
        b.close()
    save(Image.open(still).convert("RGB").crop((0, 66, 1334, 900)), "gridguard-capture.webp", 1200, 86)

    # As Prescribed: the title frame
    frame = Path(tmp) / "as-prescribed.png"
    subprocess.run([FFMPEG, "-v", "error", "-y", "-ss", "15", "-i", str(VIDEO), "-frames:v", "1", str(frame)], check=True)
    save(Image.open(frame).convert("RGB"), "as-prescribed-title.webp", 1280, 86)
