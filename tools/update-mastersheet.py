"""Rebuild data/mastersheet.js from the original spreadsheet, for the Mastersheet page.

Run from the site folder:   python tools\\update-mastersheet.py
Or point it at another copy: python tools\\update-mastersheet.py "C:\\path\\to\\sheet.xlsx"

With no path it reads data/Marvel characters after Doomsday.xlsx. It needs only Python
itself (no extra packages): an .xlsx file is a zip of XML files, read here directly.
"""
import datetime
import json
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET

SITE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT = os.path.join(SITE, "data", "Marvel characters after Doomsday.xlsx")
OUT = os.path.join(SITE, "data", "mastersheet.js")
SHEET_NAME = "Characters"   # the visible sheet; the hidden "Dropdown options" sheet is skipped

M = "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}"
R = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"
PKG = "{http://schemas.openxmlformats.org/package/2006/relationships}"


def col_index(ref):
    """'C12' -> 2 (zero-based column)."""
    n = 0
    for ch in re.match(r"[A-Z]+", ref).group(0):
        n = n * 26 + (ord(ch) - 64)
    return n - 1


def row_number(ref):
    return int(re.search(r"\d+", ref).group(0))


def text_of(node):
    return "".join(t.text or "" for t in node.iter(M + "t"))


def number_text(v):
    try:
        f = float(v)
    except ValueError:
        return v
    return str(int(f)) if f.is_integer() else v


def read(path):
    z = zipfile.ZipFile(path)
    names = set(z.namelist())

    shared = []
    if "xl/sharedStrings.xml" in names:
        shared = [text_of(si) for si in ET.fromstring(z.read("xl/sharedStrings.xml")).iter(M + "si")]

    # Which cell styles are bold, so header rows can be told apart.
    bold_styles = set()
    if "xl/styles.xml" in names:
        st = ET.fromstring(z.read("xl/styles.xml"))
        fonts = st.find(M + "fonts")
        bold_fonts = {i for i, f in enumerate(fonts if fonts is not None else []) if f.find(M + "b") is not None}
        xfs = st.find(M + "cellXfs")
        for i, xf in enumerate(xfs if xfs is not None else []):
            if int(xf.attrib.get("fontId", 0)) in bold_fonts:
                bold_styles.add(i)

    # Find the sheet's file through the workbook relationships.
    wb = ET.fromstring(z.read("xl/workbook.xml"))
    rels = {r.attrib["Id"]: r.attrib["Target"] for r in ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))}
    sheets = list(wb.find(M + "sheets"))
    sheet = next((s for s in sheets if s.attrib.get("name") == SHEET_NAME), sheets[0])
    target = rels[sheet.attrib[R + "id"]].lstrip("/")
    sheet_path = target if target.startswith("xl/") else "xl/" + target
    root = ET.fromstring(z.read(sheet_path))

    # Hyperlinks: cell -> URL.
    links = {}
    hl = root.find(M + "hyperlinks")
    if hl is not None:
        rel_path = os.path.dirname(sheet_path) + "/_rels/" + os.path.basename(sheet_path) + ".rels"
        targets = {}
        if rel_path in names:
            targets = {r.attrib["Id"]: r.attrib.get("Target", "") for r in ET.fromstring(z.read(rel_path)).iter(PKG + "Relationship")}
        for h in hl:
            url = targets.get(h.attrib.get(R + "id", ""), "")
            if url.startswith(("http://", "https://")):
                links[h.attrib["ref"].split(":")[0]] = url

    cells = {}   # row number -> {col: (text, bold, url)}
    for r in root.find(M + "sheetData"):
        for c in r:
            ref = c.attrib["r"]
            t = c.attrib.get("t")
            v = c.find(M + "v")
            if t == "s" and v is not None:
                text = shared[int(v.text)]
            elif t == "inlineStr":
                text = text_of(c)
            elif t == "b" and v is not None:
                text = "TRUE" if v.text == "1" else "FALSE"
            elif v is not None and v.text is not None:
                text = v.text if t in ("str", "e") else number_text(v.text)
            else:
                text = ""
            text = text.strip()
            if not text:
                continue
            cells.setdefault(row_number(ref), {})[col_index(ref)] = (
                text, int(c.attrib.get("s", 0)) in bold_styles, links.get(ref, ""))
    return sheet.attrib.get("name", ""), cells


def build(path):
    name, cells = read(path)
    rows = sorted(cells)
    if not rows:
        sys.exit("The sheet is empty.")

    header_row = rows[0]
    header = cells[header_row]
    ncols = max(header) + 1
    columns = [header.get(i, ("",))[0] for i in range(ncols)]

    # The main table: rows straight after the header until the first empty row.
    data, r = [], header_row + 1
    while r in cells:
        data.append([cells[r].get(i, ("",))[0] for i in range(ncols)])
        r += 1

    # Everything below: blocks of rows separated by empty rows.
    blocks, cur, last = [], [], None
    for rn in [x for x in rows if x >= r]:
        if last is not None and rn != last + 1 and cur:
            blocks.append(cur)
            cur = []
        width = max(cells[rn]) + 1
        cur.append([list(cells[rn].get(i, ("", False, ""))) for i in range(width)])
        last = rn
    if cur:
        blocks.append(cur)

    return {
        "file": os.path.basename(path),
        "sheet": name,
        "built": datetime.date.today().isoformat(),
        "columns": columns,
        "rows": data,
        "blocks": blocks,   # each block: rows of [text, bold, url] cells
    }


def main():
    path = sys.argv[1] if len(sys.argv) > 1 else DEFAULT
    if not os.path.exists(path):
        sys.exit(f"Can't find the spreadsheet: {path}")
    sheet = build(path)
    with open(OUT, "w", encoding="utf-8", newline="\n") as f:
        f.write("// Generated by tools/update-mastersheet.py from the original spreadsheet. Don't edit by hand:\n")
        f.write("// change the spreadsheet, then run that script again (see README.md).\n")
        f.write("window.MCU_SHEET = " + json.dumps(sheet, ensure_ascii=False, indent=1) + ";\n")
    print(f"Wrote {os.path.relpath(OUT, SITE)}: {len(sheet['rows'])} rows x {len(sheet['columns'])} columns, "
          f"{len(sheet['blocks'])} extra blocks, from {sheet['file']}")


if __name__ == "__main__":
    main()
