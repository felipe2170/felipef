#!/usr/bin/env python3
"""Export the bundled DOCX to PDF, keeping the layout of the source document.

LibreOffice does the conversion; pypdf only sets the document metadata. The
script fails if any source text is missing from the PDF, then records both
checksums in docs/cv-assets.json. Requires LibreOffice, python-docx and pypdf.
Run from any directory: python scripts/render-cv.py
"""
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from docx import Document
from pypdf import PdfReader, PdfWriter

root = Path(__file__).resolve().parent.parent
source = root / "public/cv/Felipe_de_Carvalho_Figueiredo_CV.docx"
target = source.with_suffix(".pdf")
manifest = root / "docs/cv-assets.json"

office = shutil.which("soffice") or shutil.which("libreoffice")
if not office:
    sys.exit("LibreOffice (soffice) is required.")

options = '{"UseTaggedPDF":{"type":"boolean","value":"true"}}'
with tempfile.TemporaryDirectory() as tmp:
    subprocess.run(
        [office, f"-env:UserInstallation=file://{tmp}/profile", "--headless",
         "--convert-to", f"pdf:writer_pdf_Export:{options}",
         "--outdir", tmp, str(source)],
        check=True, stdout=subprocess.DEVNULL,
    )
    writer = PdfWriter(clone_from=str(Path(tmp) / target.name))
writer.add_metadata({
    "/Title": "Felipe C. Figueiredo, MD: Curriculum Vitae",
    "/Author": "Felipe de Carvalho Figueiredo",
})
writer.write(str(target))

document = Document(str(source))


def normal(text):
    return re.sub(r"[\s\-‐‑\u00ad]+", "", text)


pdf_text = normal("".join(p.extract_text() for p in PdfReader(str(target)).pages))
missing = [p.text for p in document.paragraphs if normal(p.text) not in pdf_text]
if missing:
    sys.exit("Text missing from the PDF:\n" + "\n".join(missing))

record = {
    "sourceModified": document.core_properties.modified.strftime("%Y-%m-%dT%H:%M:%SZ"),
    "docxCopiedByteForByte": True,
    "pdfExport": "LibreOffice (scripts/render-cv.py)",
    "pdfTextParity": True,
    "files": {
        f.name: {
            "sha256": hashlib.sha256(f.read_bytes()).hexdigest(),
            "bytes": f.stat().st_size,
        }
        for f in (source, target)
    },
}
manifest.write_text(json.dumps(record, indent=2) + "\n")
print(f"{target}: {len(writer.pages)} pages, all {len(document.paragraphs)} paragraphs present")
