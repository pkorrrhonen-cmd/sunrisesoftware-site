"""The pictures of the §04 timeline on the front page, made from the edited pictures of the Flow 5 mockup.

  python docs/mockups/timeline-pictures.py

Reads docs/mockups/flow-5/media/ (made by docs/mockups/flow-5/pictures.py from Petri's sources, which stay
outside this public repository; what was taken out of each picture is listed there) and writes into images/:

  recent-<name>.webp        the picture as the lightbox opens it, byte for byte the mockup's file
  recent-<name>.jpg         its fallback
  recent-<name>-<w>.webp    the small card on the timeline, at twice its widest drawn size

Nothing is cut or painted here. Round AZ.3 (6.12.2026) decided the five pictures.
"""
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
SRC = ROOT / "docs" / "mockups" / "flow-5" / "media"
OUT = ROOT / "images"

# source file, name on the page, width of the small card in pixels (206, 188 and 128 CSS px drawn, twice that)
PICTURES = [
    ("cassini-team.webp", "recent-cassini-team", 420),
    ("gridguard-capture.webp", "recent-gridguard-control-room", 420),
    ("since-ai-certificate.webp", "recent-since-ai-certificate", 380),
    ("as-prescribed-title.webp", "recent-as-prescribed-title", 420),
    ("amd-act3-certificate.webp", "recent-amd-act3-certificate", 260),
]

for src, name, small in PICTURES:
    full = OUT / f"{name}.webp"
    shutil.copyfile(SRC / src, full)
    im = Image.open(full).convert("RGB")
    im.save(OUT / f"{name}.jpg", "JPEG", quality=86, optimize=True, progressive=True)
    card = im.resize((small, round(im.height * small / im.width)), Image.LANCZOS)
    card.save(OUT / f"{name}-{small}.webp", "WEBP", quality=84, method=6)
    print(f"{name}: full {im.width}x{im.height} {full.stat().st_size} B, jpg {(OUT / f'{name}.jpg').stat().st_size} B, "
          f"card {card.width}x{card.height} {(OUT / f'{name}-{small}.webp').stat().st_size} B")
