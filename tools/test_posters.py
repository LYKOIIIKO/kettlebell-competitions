"""Regression cases for poster releases in temporary archives."""

import json
import runpy
import shutil
import tempfile
import unittest
from pathlib import Path

from PIL import Image
from pypdf import PdfWriter, Transformation

checker = runpy.run_path(str(Path(__file__).with_name("check-posters.py")))
REFERENCE = checker["REFERENCE"]


class Posters(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.archive = Path(temp.name) / "archive"
        self.use_tournament(checker["CHRISTMAS"])
        self.diffs = Path(temp.name) / "diffs"

    def use_tournament(self, key):
        self.folder = self.archive / key
        self.folder.mkdir(parents=True)
        self.pdf = self.folder / "poster.pdf"
        self.png = self.folder / "poster.png"

    def scan(self):
        return "\n".join(checker["scan"](self.archive, self.diffs))

    def prepare(self):
        source = self.folder / "poster-source"
        source.mkdir()
        (source / "generate.py").write_text("pass")
        (source / "content.json").write_text(json.dumps({
            "phone": "8029-250-53-90", "logo": "a.svg", "logos": "b.png"
        }))
        (source / "a.svg").write_text("<svg/>")
        Image.new("RGB", (4, 4)).save(source / "b.png")
        shutil.copyfile(REFERENCE, self.pdf)
        checker["read_pdf"](self.pdf)[1].save(self.png, dpi=(300, 300))

    def prepare_both_editions(self):
        self.use_tournament("2027/02. test-tournament")
        self.prepare()
        short_pdf = self.folder / "poster-short.pdf"
        short_png = self.folder / "poster-short.png"
        writer = PdfWriter(clone_from=REFERENCE)
        writer.pages[0].add_transformation(Transformation().translate(ty=10))
        writer.write(short_pdf)
        checker["read_pdf"](short_pdf)[1].save(short_png, dpi=(300, 300))
        return short_pdf, short_png

    def test_new_release_requires_all_exports(self):
        short_pdf, short_png = self.prepare_both_editions()
        self.assertEqual(self.scan(), "")
        for path in (self.pdf, self.png, short_pdf, short_png):
            with self.subTest(path=path.name):
                draft = path.with_suffix(".draft")
                path.rename(draft)
                self.assertIn(f"{path.name} [", self.scan())
                draft.rename(path)

    def test_short_only_triggers_release_check(self):
        self.use_tournament("2027/02. test-tournament")
        (self.folder / "poster-short.png").touch()
        for name in ("poster.pdf", "poster.png", "poster-short.pdf", "content.json"):
            self.assertIn(f"{name} [", self.scan())

    def test_each_png_must_match_its_edition(self):
        _, short_png = self.prepare_both_editions()
        full = self.png.read_bytes()
        self.png.write_bytes(short_png.read_bytes())
        short_png.write_bytes(full)
        errors = self.scan()
        self.assertIn("poster.png [300 dpi]", errors)
        self.assertIn("poster-short.png [300 dpi]", errors)
        for edition in ("poster", "poster-short"):
            self.assertTrue((self.diffs / "2027/02. test-tournament"
                             / f"{edition}-export.png").is_file())

    def test_new_export_requires_dpi_metadata(self):
        short_pdf, short_png = self.prepare_both_editions()
        checker["read_pdf"](short_pdf)[1].save(short_png)
        self.assertIn("poster-short.png [export] expected 300 dpi", self.scan())

    def test_partial_archive(self):
        (self.folder / "regulations.pdf").touch()
        self.assertEqual(self.scan(), "")
        self.pdf.touch()
        errors = self.scan()
        for name in ("generate.py", "content.json", "poster.png", "poster.pdf"):
            self.assertIn(name, errors)

    def test_broken_sources(self):
        source = self.folder / "poster-source"
        source.mkdir()
        (source / "generate.py").write_text("if")
        (source / "content.json").write_text('{"logo":"a.svg","logos":"b.png"}')
        (source / "a.svg").write_text("<svg>")
        errors = self.scan()
        for name in ("generate.py", "a.svg", "b.png"):
            self.assertIn(f"poster-source/{name} [", errors)

    def test_approved_then_stale_png(self):
        self.prepare()
        self.assertEqual(self.scan(), "")
        with Image.open(self.png) as image:
            stale = image.copy()
        stale.putpixel((200, 300), (255, 0, 0))
        stale.save(self.png)
        self.assertIn("poster.png [300 dpi]", self.scan())
        self.assertTrue((self.diffs / checker["CHRISTMAS"] / "export.png").exists())

    def test_compressed_header(self):
        self.prepare()
        writer = PdfWriter(clone_from=REFERENCE)
        page = writer.pages[0]
        page.add_transformation(Transformation().scale(1, .94).translate(
            ty=float(page.mediabox.height) * .06))
        writer.write(self.pdf)
        self.assertIn("poster.pdf [header]", self.scan())
        self.assertTrue((self.diffs / checker["CHRISTMAS"] / "header.png").exists())

    def test_changed_contact(self):
        self.prepare()
        writer = PdfWriter(clone_from=REFERENCE)
        page = writer.pages[0]
        stream = page.get_contents()
        stream.set_data(stream.get_data().replace(b"8029-250-53-90", b"8029-250-53-91"))
        page.replace_contents(stream)
        writer.write(self.pdf)
        errors = self.scan()
        self.assertIn("[text]", errors)
        self.assertIn("[contact] pixels differ", errors)
        self.assertIn("[contact] phone differs", errors)

    def test_invalid_page_and_fonts(self):
        writer = PdfWriter(clone_from=REFERENCE)
        page = writer.pages[0]
        font = page["/Resources"]["/Font"]["/F2+0"]
        del font["/FontDescriptor"]["/FontFile2"]
        writer.write(self.pdf)
        self.assertIn("font not embedded", self.scan())
        page.rotate(90)
        writer.write(self.pdf)
        self.assertIn("portrait A4", self.scan())
        writer.add_blank_page(100, 100)
        writer.write(self.pdf)
        self.assertIn("page count", self.scan())
