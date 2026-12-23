"""Check archived exports without executing tournament code or updating references."""

import hashlib
import json
import sys
from pathlib import Path
from xml.etree import ElementTree

import pypdfium2 as pdf
import pypdfium2.raw as raw
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
ARCHIVE = ROOT / "docs/tournaments"
DIFFS = ROOT / "poster-diffs"
REFERENCE = ROOT / "tools/references/christmas-snatch.pdf"
CHRISTMAS = "2027/01. christmas-snatch"
FULL = "poster"
SHORT = "poster-short"
POSTER_FILES = ("poster-source", "poster.pdf", "poster.png",
                "poster-short.pdf", "poster-short.png")
# Poppler 26.11.0 RGB pixels verified against the approved PDF in #70.
APPROVED_RGB = "4575405330c49a7d77ae5b059043d604943973b97ac3681be2e04796f76de8cc"
REGIONS = {"header": (0, 800), "program": (800, 2700),
           "contact": (2700, 3100), "partners": (3100, 3508)}


def read_pdf(path):
    with pdf.PdfDocument(path) as document:
        if len(document) != 1:
            raise ValueError(f"page count {len(document)}, expected 1")
        page = document[0]
        width, height = page.get_size()
        if abs(width - 595.276) > 0.1 or abs(height - 841.89) > 0.1:
            raise ValueError(f"expected portrait A4, got {width:g} x {height:g} pt")
        text = page.get_textpage().get_text_bounded()
        if not text.strip() or "\ufffd" in text:
            raise ValueError("missing or unreadable text")
        for obj in page.get_objects(filter=[raw.FPDF_PAGEOBJ_TEXT]):
            if raw.FPDFFont_GetIsEmbedded(obj.get_font()) != 1:
                raise ValueError(f"font not embedded at {obj.get_bounds()}")
        bitmap = page.render(scale=300 / 72)
        return text.split(), bitmap.to_pil().convert("RGB")


def read_png(path, require_dpi=False):
    with Image.open(path, formats=["PNG"]) as image:
        dpi = image.info.get("dpi")
        if (dpi is None and require_dpi) or any(abs(value - 300) > 0.1 for value in dpi or ()):
            raise ValueError("expected 300 dpi")
        if image.convert("RGBA").getchannel("A").getextrema()[0] != 255:
            raise ValueError("unexpected transparency")
        return image.convert("RGB")


def compare(expected, actual, output):
    if actual.size != expected.size:
        output.parent.mkdir(parents=True, exist_ok=True)
        ImageChops.difference(expected, actual.resize(expected.size)).save(output)
        raise ValueError(f"expected {expected.size} pixels, got {actual.size}, see {output}")
    diff = ImageChops.difference(expected, actual)
    if diff.getbbox():
        output.parent.mkdir(parents=True, exist_ok=True)
        diff.point(lambda x: min(255, x * 8)).save(output)
        raise ValueError(f"pixels differ at {diff.getbbox()}, see {output}")


def check_generator(generator):
    code = generator.read_bytes()
    if not code.strip():
        raise ValueError("empty generator")
    compile(code, str(generator), "exec")


def read_content(content):
    data = json.loads(content.read_text(encoding="utf-8-sig"))
    if not isinstance(data, dict) or not data:
        raise ValueError("expected a non-empty JSON object")
    return data


def check_asset(source, name):
    asset = source / name
    if not asset.resolve().is_relative_to(source.resolve()):
        raise ValueError("resource outside poster-source")
    if asset.suffix.lower() == ".svg":
        ElementTree.parse(asset)
    else:
        with Image.open(asset) as image:
            image.load()


def check(folder, archive, diffs):
    key = folder.relative_to(archive)
    output = diffs / key
    errors = []

    def attempt(path, area, action):
        try:
            return action()
        except Exception as error:
            location = path.relative_to(archive) if path.is_relative_to(archive) else path
            errors.append(f"{location.as_posix()} [{area}] {error}")

    source = folder / "poster-source"
    generator = source / "generate.py"
    content = source / "content.json"

    attempt(generator, "poster-source", lambda: check_generator(generator))
    data = attempt(content, "poster-source", lambda: read_content(content)) or {}
    christmas = key.as_posix() == CHRISTMAS
    for field in ("logo", "logos"):
        if isinstance(data.get(field), str):
            attempt(source / data[field], field, lambda: check_asset(source, data[field]))
        elif field in data or christmas:
            errors.append(f"{key}/poster-source/content.json [{field}] expected resource path")

    editions = [FULL]
    if not christmas or any((folder / f"{SHORT}.{ext}").exists() for ext in ("pdf", "png")):
        editions.append(SHORT)
    for edition in editions:
        path = folder / f"{edition}.pdf"
        png = folder / f"{edition}.png"
        legacy = christmas and edition == FULL
        result = attempt(path, "page", lambda: read_pdf(path))
        image = attempt(png, "export", lambda: read_png(png, require_dpi=not legacy))
        if result is None:
            continue
        words, rendered = result
        if edition == FULL and ("phone" in data or legacy) and data.get("phone") not in words:
            errors.append(f"{key}/{path.name} [contact] phone differs from content.json")

        approved = False
        if legacy:
            baseline = attempt(REFERENCE, "reference", lambda: read_pdf(REFERENCE))
            if baseline:
                original, pixels = baseline
                if original != words:
                    errors.append(f"{key}/{path.name} [text] differs from approved text")
                for name, (top, bottom) in REGIONS.items():
                    box = (0, top, pixels.width, bottom)
                    attempt(path, name, lambda: compare(
                        pixels.crop(box), rendered.crop(box), output / f"{name}.png"))
                approved = rendered.size == pixels.size and rendered == pixels

        if image is not None:
            # Accept the original Poppler antialiasing only for the identical approved page.
            if (approved and image.size == rendered.size
                    and hashlib.sha256(image.tobytes()).hexdigest() == APPROVED_RGB):
                continue
            diff_name = "export.png" if legacy else f"{edition}-export.png"
            attempt(png, "300 dpi", lambda: compare(rendered, image, output / diff_name))
    return errors


def scan(archive=ARCHIVE, diffs=DIFFS):
    if not archive.is_dir():
        return [f"{archive} [archive] missing directory"]
    errors = []
    for folder in sorted(archive.glob("*/*")):
        if folder.is_dir() and any((folder / name).exists() for name in POSTER_FILES):
            errors.extend(check(folder, archive, diffs))
    return errors


if __name__ == "__main__":
    failures = scan()
    if failures:
        sys.exit("\n".join(failures))
    print("Poster checks passed.")
