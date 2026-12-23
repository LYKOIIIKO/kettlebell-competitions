"""Build both Christmas Snatch poster editions. Coordinates use points from the top left."""

import argparse
import json
import os
from math import cos, pi, sin
from pathlib import Path
from xml.etree import ElementTree

import pypdfium2 as pdfium
from reportlab.graphics import renderPDF
from reportlab.graphics.shapes import Drawing
from reportlab.graphics.svgpath import SvgPath
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

SOURCE = Path(__file__).resolve().parent
WIDTH, HEIGHT = A4
NAVY, RED, BLUE = "#102644", "#BC2339", "#30516C"
WHITE, ICE = "#FFFFFF", "#ACDDF1"


class Poster:
    def __init__(self, path):
        self.canvas = Canvas(str(path), pagesize=A4, invariant=True)

    def box(self, x, top, width, height, color):
        self.canvas.setFillColor(HexColor(color))
        self.canvas.rect(x, HEIGHT - top - height, width, height, stroke=0, fill=1)

    def text(self, x, y, value, size=13, font="Regular", color=NAVY, limit=520):
        width = pdfmetrics.stringWidth(value, font, size)
        if x is None:
            x = 297.64 - min(limit, width) / 2
        c = self.canvas
        c.saveState()
        c.translate(x, HEIGHT - y)
        c.scale(min(1, limit / width), 1)
        c.setFont(font, size)
        c.setFillColor(HexColor(color))
        c.drawString(0, 0, value)
        c.restoreState()

    def polygon(self, color, points):
        path = self.canvas.beginPath()
        x, y = points[0]
        path.moveTo(x, HEIGHT - y)
        for x, y in points[1:]:
            path.lineTo(x, HEIGHT - y)
        path.close()
        self.canvas.setFillColor(HexColor(color))
        self.canvas.drawPath(path, fill=1, stroke=0)

    def trees(self, positions, color, layers, base, growth, step, depth):
        for left, y in positions:
            height = 208 - y
            for x in (left, WIDTH - left):
                for i in range(layers):
                    radius = height * (base + growth * i)
                    tip = y + i * height * step
                    bottom = min(208, tip + height * depth)
                    self.polygon(color, [
                        (max(16, x - radius), bottom), (x, tip),
                        (min(WIDTH - 16, x + radius), bottom),
                    ])

    def header(self, data, short=False):
        self.box(16, 16, WIDTH - 32, 192, "#E1F3FA")
        self.trees([(40, 60), (70, 100), (102, 159), (127, 178), (149, 194)],
                   "#86BCCF", 4, .105, .044, .205, .38)
        self.trees([(30, 111), (54, 147), (83, 186)], NAVY, 3, .14, .07, .27, .47)
        first, second = data["title"]
        if short:
            for index, line in enumerate(simpleSplit(data["event"], "Bold", 22, 425)):
                self.text(None, 40 + index * 23, line, 22, "Bold", limit=425)
        else:
            self.text(None, 45, data["event"], 13, "Bold")
        self.text(None, 102, first, 47, "Serif", NAVY, 421)
        self.text(None, 179, second, 79, "Serif", RED, 309)
        for x, y, radius in [(119, 146, 11), (467, 145, 11), (72, 54, 9),
                             (522, 54, 9), (142, 131, 4), (445, 131, 4)]:
            points = []
            for i in range(16):
                angle = i * pi / 8
                length = radius * (.31 if i % 2 else 1)
                points.append((x + length * cos(angle), y + length * sin(angle)))
            self.polygon(RED, points)

    def schedule(self, data):
        self.text(34, 248, data["date"].upper(), 34, "Impact", RED, 310)
        self.text(34, 271, data["address"], 17, "Bold", NAVY, 310)
        self.text(34, 290, data["venue"], 12, "Regular", BLUE, 304)
        time, label, detail = data["registration"]
        self.text(356, 247, time, 25, "Impact")
        self.text(425, 241, label, 14, "Bold")
        self.text(425, 256, detail, 14, "Bold")
        time, label = data["opening"]
        self.text(356, 287, time, 25, "Impact")
        self.text(425, 284, label, 14, "Bold")

    def divider(self, y):
        self.box(34, y, WIDTH - 68, .7, "#B3C9D6")

    def snatch(self, event):
        self.box(34, 307, WIDTH - 68, 2, NAVY)
        self.text(34, 339, event["name"], 23, "Impact")
        self.text(475, 339, event["duration"], 21, "Impact", RED, 86)
        self.canvas.translate(0, 2)
        self.text(34, 360, event["rule"])
        self.canvas.translate(0, 2)
        self.box(30, 371, WIDTH - 60, 24, "#EAF4F8")
        for x, label in zip((36, 169, 389), event["columns"], strict=True):
            self.text(x, 387, label, 11.5, "Bold", BLUE)
        for y, row in zip((415, 442, 484, 511), event["rows"], strict=True):
            group, category, weight = row
            self.text(36, y, group, 13, "Bold", NAVY, 128)
            self.text(169, y, category)
            self.text(389, y, weight, 13, "Bold", NAVY, 173)
            self.divider(y + (21 if y == 442 else 8))
        self.text(389, 456, event["note"], 11, "Regular", BLUE, 172)

    def press(self, event):
        self.text(34, 549, event["name"], 22, "Impact")
        self.text(486, 549, event["duration"], 21, "Impact", RED, 75)
        for y, rule in zip((571, 588, 605), event["rules"], strict=True):
            self.text(34, y, rule)

    def entry(self, data):
        label, rule = data["team"]
        self.text(34, 642, label, 14, "Bold")
        self.text(139, 642, rule, 12, "Regular", NAVY, 422)
        self.box(16, 658, WIDTH - 32, 85, NAVY)
        self.text(34, 681, data["deadline"], 16, "Impact", WHITE, 302)
        self.text(34, 700, data["contact"], 13, "Bold", ICE, 310)
        self.text(352, 694, data["phone"], 29, "Impact", WHITE, 210)
        self.box(34, 710, WIDTH - 68, .6, BLUE)
        self.text(34, 731, data["admission"], 15, "Bold", WHITE)

    def partners(self, data, assets):
        heading, club, district = data["partners"]
        self.text(34, 757, heading, 12, "Bold", BLUE, 165)
        self.box(34, 766, 157, 1, ICE)
        self.text(34, 792, club, 23, "Impact")
        self.text(34, 811, district, 14, "Bold")
        c = self.canvas
        c.drawImage(str(assets / data["logos"]), 205, HEIGHT - 820, 359, 359 * 185 / 1038)
        # Replace the second raster mark with the approved vector or a square PNG.
        self.box(274, 758, 63, 61, WHITE)
        logo = assets / data["logo"]
        if logo.suffix.lower() == ".png":
            c.drawImage(str(logo), 277, HEIGHT - 814, 56, 56, mask="auto")
            return
        drawing = Drawing(4800, 4800)
        for group in ElementTree.parse(logo).getroot():
            for path in group:
                drawing.add(SvgPath(path.attrib["d"], fillColor=HexColor(group.attrib["fill"]),
                                    strokeColor=None))
        c.saveState()
        c.translate(277, HEIGHT - 814)
        c.scale(56 / 4800, 56 / 4800)
        renderPDF.draw(drawing, c, 0, 0)
        c.restoreState()

    def short_details(self, data):
        self.text(None, 294, data["date"].upper(), 62, "Impact", RED)
        self.text(None, 355, data["address"], 31, "Bold")
        venue_lines = simpleSplit(data["venue"], "Regular", 27, WIDTH - 68)
        venue_top = 388 if len(venue_lines) > 2 else 410
        for index, line in enumerate(venue_lines):
            self.text(None, venue_top + index * 34, line, 27, "Regular", BLUE, WIDTH - 68)
        self.box(34, 473, WIDTH - 68, 177, NAVY)
        registration, *registration_label = data["registration"]
        opening, opening_label = data["opening"]
        registration_label = " ".join(registration_label)
        if registration == opening:
            self.text(61, 581, registration, 53, "Impact", WHITE, 150)
            self.text(238, 553, registration_label, 27, "Bold", WHITE, 290)
            self.text(238, 588, opening_label, 27, "Bold", WHITE, 290)
        else:
            self.text(61, 533, registration, 53, "Impact", WHITE, 150)
            self.text(238, 526, registration_label, 27, "Bold", WHITE, 290)
            self.box(61, 561, WIDTH - 122, 1, BLUE)
            self.text(61, 622, opening, 53, "Impact", WHITE, 150)
            self.text(238, 615, opening_label, 27, "Bold", WHITE, 290)
        for index, line in enumerate(data.get("short_entry", [data["contact"]])):
            self.text(None, 670 + index * 20, line, 20, "Bold")
        self.text(None, 730, data["phone"], 42, "Impact", RED)

    def render(self, data, assets, short=False):
        c = self.canvas
        city = data["address"].split(",")[0]
        c.setTitle(" • ".join((" ".join(data["title"]), city, data["date"])))
        c.setAuthor(data["author"])
        self.header(data, short)
        if short:
            self.short_details(data)
        else:
            self.full_details(data)
        self.partners(data, assets)
        c.showPage()
        c.save()

    def full_details(self, data):
        c = self.canvas
        # Tighten only the vertical gaps between sections.
        c.saveState()
        c.translate(0, .48)
        self.schedule(data)
        c.translate(0, 2)
        self.snatch(data["snatch"])
        c.translate(0, 1.5)
        self.press(data["press"])
        c.translate(0, 2)
        self.divider(618)
        c.translate(0, 2.02)
        self.entry(data)
        c.restoreState()


def export_png(pdf_path):
    with pdfium.PdfDocument(pdf_path) as document:
        page = document[0]
        bitmap = page.render(scale=300 / 72)
        bitmap.to_pil().save(pdf_path.with_suffix(".png"), dpi=(300, 300))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--content", type=Path, default=SOURCE / "content.json")
    parser.add_argument("--output", type=Path, default=SOURCE.parent / "build")
    parser.add_argument("--fonts", type=Path,
                        default=Path(os.environ.get("WINDIR", ".")) / "Fonts")
    args = parser.parse_args()
    for name, file in [("Regular", "calibri.ttf"), ("Bold", "calibrib.ttf"),
                       ("Impact", "impact.ttf"), ("Serif", "georgiab.ttf")]:
        pdfmetrics.registerFont(TTFont(name, str(args.fonts / file)))
    data = json.loads(args.content.read_text(encoding="utf-8-sig"))
    args.output.mkdir(parents=True, exist_ok=True)
    for name, short in (("poster", False), ("poster-short", True)):
        pdf_path = args.output / f"{name}.pdf"
        Poster(pdf_path).render(data, args.content.parent, short=short)
        export_png(pdf_path)


if __name__ == "__main__":
    main()
