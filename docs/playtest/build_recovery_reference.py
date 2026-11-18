"""Build only the current recovery reference; leave packet and sheets alone."""

from pathlib import Path
import json
import re

import pdfplumber
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak

from build_playtest_packet import (
    ROOT, OUT, INK, ACCENT, LIGHT, RULE, WIDTH, MARGIN, CONTENT, inline, make_styles,
)


def footer(canvas, doc):
    canvas.saveState()
    canvas.setStrokeColor(RULE)
    canvas.line(MARGIN, 35, WIDTH - MARGIN, 35)
    canvas.setFillColor(INK)
    canvas.setFont("Helvetica", 8)
    canvas.drawString(MARGIN, 23, "LENS / Recovery reference / v0.1 / 2026-11-08")
    canvas.drawRightString(WIDTH - MARGIN, 23, str(doc.page))
    canvas.restoreState()


def build():
    source = Path(__file__).with_name("lens-recovery-reference-v0.1.md")
    styles = make_styles()
    styles["PacketTitle"].fontSize = 19
    styles["PacketTitle"].leading = 23
    styles["PacketBody"].fontSize = 9.4
    styles["PacketBody"].leading = 12.2
    styles["PacketBody"].spaceAfter = 6
    styles["PacketHead"].spaceBefore = 7
    styles["PacketHead"].spaceAfter = 4
    story = []
    lines = source.read_text(encoding="utf-8").splitlines()
    i = 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        if line == "<!-- PAGE -->":
            story.append(PageBreak())
        elif line.startswith("# "):
            story.append(Paragraph(inline(line[2:]), styles["PacketTitle"]))
        elif line.startswith("## "):
            story.append(Paragraph(inline(line[3:]), styles["PacketHead"]))
        elif line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                cells = [c.strip() for c in lines[i].strip("|").split("|")]
                if not all(re.fullmatch(r"[: -]+", c) for c in cells):
                    rows.append([Paragraph(inline(c), styles["PacketCell"]) for c in cells])
                i += 1
            widths = [CONTENT * .31, CONTENT * .69] if len(rows[0]) == 2 else [CONTENT * .25] + [CONTENT * .15] * 5
            table = Table(rows, colWidths=widths, repeatRows=1, hAlign="LEFT")
            table.setStyle(TableStyle([
                ("BACKGROUND", (0, 0), (-1, 0), LIGHT),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LINEBELOW", (0, 0), (-1, 0), .7, ACCENT),
                ("LINEBELOW", (0, 1), (-1, -1), .3, RULE),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]))
            story.extend([table, Spacer(1, 7)])
            continue
        else:
            story.append(Paragraph(inline(line), styles["PacketBody"]))
        i += 1
    OUT.mkdir(parents=True, exist_ok=True)
    path = OUT / "lens-recovery-reference-v0.1.pdf"
    doc = SimpleDocTemplate(str(path), pagesize=(612, 792), leftMargin=MARGIN,
                            rightMargin=MARGIN, topMargin=40, bottomMargin=49,
                            title="LENS Recovery Reference v0.1", author="LENS System")
    doc.build(story, onFirstPage=footer, onLaterPages=footer)
    with pdfplumber.open(path) as pdf:
        texts = [page.extract_text() or "" for page in pdf.pages]
        assert len(pdf.pages) == 3, f"Expected three pages, got {len(pdf.pages)}"
        headings = re.findall(r"^# (.+)$", source.read_text(encoding="utf-8"), flags=re.MULTILINE)
        for heading, text in zip(headings, texts):
            assert heading in re.sub(r"\s+", " ", text), heading
        for page in pdf.pages:
            for char in page.chars:
                assert char["x0"] >= MARGIN - 1 and char["x1"] <= WIDTH - MARGIN + 1
                assert char["top"] >= 30 and char["bottom"] <= 776
        combined = re.sub(r"\s+", " ", "\n".join(texts))
        for required in ["Eight", "hours of full suitable rest", "24 hours", "Lasting", "Framework",
                         "Defeat and Outside Return", "TEN COMBINED", "D2", "D1", "readiness",
                         "Conversion frees no boxes", "OFF in this packet", "SHARED",
                         "direct injury provisionally adopted October 27",
                         "overflow FIRST and direct Effects second", "each full FIVE surviving direct Effects",
                         "failed direct purchase adds no severity and resets nothing"]:
            assert required in combined, required
        assert "Death thresholds" not in combined
        assert "direct-X purchases remain unadopted" not in combined
    qa = ROOT / "tmp/pdfs/lens-recovery-reference-v0.1"
    qa.mkdir(parents=True, exist_ok=True)
    (qa / "text.txt").write_text("\n\n".join(texts), encoding="utf-8")
    report = {"pdf": str(path), "pages": len(texts), "text_and_bounds": "passed"}
    (qa / "checks.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report))


if __name__ == "__main__":
    build()
