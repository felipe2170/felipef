"""Render the QR codes for the 2027 congress abstracts.

Usage: pip install segno zxing-cpp pillow && python scripts/render-congress-qr.py

Each code opens https://www.felipef.com/go/<abstract id>. next.config.ts sends
that address to the study page, so a printed code stays valid if the page moves.
The script decodes every image and stops if one does not match.
"""

import pathlib
import re

import segno
import zxingcpp
from PIL import Image

root = pathlib.Path(__file__).resolve().parents[1]
source = (root / "lib" / "site.ts").read_text(encoding="utf-8")
ids = sorted(set(re.findall(r'^    id: "([a-z-]+-(?:ats|sccm))"', source, re.M)))
if len(ids) != 8:
    raise SystemExit(f"Expected 8 accepted abstracts, found {len(ids)}: {ids}")

out = root / "docs" / "congress-2027" / "qr"
out.mkdir(parents=True, exist_ok=True)
for abstract_id in ids:
    url = f"https://www.felipef.com/go/{abstract_id}"
    code = segno.make(url, error="q", micro=False)
    style = {"border": 4, "dark": "#213c32", "light": "#ffffff"}
    code.save(out / f"{abstract_id}.svg", scale=10, **style)
    png = out / f"{abstract_id}.png"
    code.save(png, scale=40, **style)
    found = zxingcpp.read_barcodes(Image.open(png).convert("RGB"))
    if [item.text for item in found] != [url]:
        raise SystemExit(f"{png.name} does not decode to {url}")
    print(f"{abstract_id}: version {code.version}, {Image.open(png).size[0]} px")
