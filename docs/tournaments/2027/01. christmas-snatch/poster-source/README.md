# Christmas Snatch poster

From the tournament folder, install Python 3.12 and run
`python -m pip install reportlab==4.4.9 Pillow==13.0.0 pypdfium2==5.13.0`.
Use licensed copies of the four fonts below. Windows uses %WINDIR%/Fonts by default.
On other systems append `--fonts /path/to/ttf-directory` to the build command.

```sh
python poster-source/generate.py
```

This reads `content.json` once and writes both editions to `build/`.
The full edition uses `poster.pdf` and `poster.png`.
The short edition uses `poster-short.pdf` and `poster-short.png`.
Each PDF is one portrait A4 page. Each PNG is rendered from its matching PDF at
300 dpi (2481 × 3508). Use `--output DIR` to choose another draft folder.

The archive contains both approved editions. The full PNG uses Poppler
antialiasing. Keep trial exports separate from the archive and follow the
poster guide for approval.

Forward `poster-short.png`, `regulations.pdf` and the text in
`poster-short-caption.txt` together.

The archived full PDF comes from 549f450. Compare rendered pixels and text because
PDF metadata and object identifiers can differ. Font versions and Poppler builds
can affect pixels. The reference font SHA-256 values are

```text
calibri.ttf   57E93FF143572BCC092C1F56202D43DDC07BB119AA104C6D7AF163470FB551F6
calibrib.ttf  0A8296747536EAD27D5F48F67E911CC3B207742B3F704E66995251D12FD422E5
impact.ttf    D8BBDB72E3F930157824B2E59677D3A912D4512C14A948E6656A2E3FB0C935AD
georgiab.ttf  72A6CD94FAB6C179392075D3FB361E269CDDDFAD41BB7AB385FA22A37E49A900
```

## Editing content.json

Use UTF-8 JSON. All leaf values are nonempty strings. Keep the order and lengths
of arrays. Each text item occupies one line. Inspect long replacements for overflow.

- `event` and the two `title` lines form the header. `author` sets PDF metadata.
- `date` uses Russian month names, e.g. `9 января 2027`. The printed date is uppercase.
  `address` starts with the city followed by a comma. `venue` is the next line.
- `registration` contains time and two labels. `opening` contains time and one label.
- Both events have `name` and `duration`. `snatch` adds a `rule`, three `columns`,
  four `rows` of group, category and equipment, and a `note` for row two.
  `press.rules` contains three lines. `team` contains a heading and a rule.
- `deadline`, `contact`, `phone` and `admission` are printed verbatim.
  The short edition uses the same phone number. Its optional `short_entry`
  has two lines for the deadline and how to apply. If absent, the short
  edition uses `contact`. Check the deadline in both editions and in the
  caption when changing the event date.
- `partners` has a heading and two club lines. Asset paths resolve beside the JSON.
  `logos` is the 1038 × 185 RGB strip from the [section post](https://vk.ru/wall-122567196_3003).
  `logo` replaces its second mark. Use a square PNG for a new logo.
  The bundled [Belaya Rus vector](https://commons.wikimedia.org/wiki/File:Logo_of_the_Belaya_Rus%27.svg)
  uses filled path groups in a 4800-unit coordinate system. The reader supports
  that specific structure only.

For a trial, copy poster-source to trial, edit trial/content.json and run
`python poster-source/generate.py --content trial/content.json --output trial/build`.
Check the date, venue, times and second mark in both editions. Check the phone
in the full edition.
