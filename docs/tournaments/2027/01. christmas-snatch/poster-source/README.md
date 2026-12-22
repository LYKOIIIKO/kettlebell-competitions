# Christmas Snatch poster

From the tournament folder, install Python 3.12 and run
`python -m pip install reportlab==4.4.9 Pillow==13.0.0`.
Put Poppler's `pdftoppm` on PATH (tested with 26.11.0 on Windows).
Use licensed copies of the four fonts below. Windows uses %WINDIR%/Fonts by default.
On other systems append `--fonts /path/to/ttf-directory` to the build command.

```sh
python poster-source/generate.py
```

This writes build/poster.pdf (one portrait A4 page) and renders it to
build/poster.png (300 dpi, 2481 × 3508). Use `--output DIR` to change the destination.
Keep trial exports separate. Only replace both archived files after approval.
The archived PDF comes from 549f450. Compare rendered pixels and text because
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
  Check the deadline separately when changing the event date.
- `partners` has a heading and two club lines. Asset paths resolve beside the JSON.
  `logos` is the 1038 × 185 RGB strip from the [section post](https://vk.ru/wall-122567196_3003).
  `logo` replaces its second mark. Use a square PNG for a new logo.
  The bundled [Belaya Rus vector](https://commons.wikimedia.org/wiki/File:Logo_of_the_Belaya_Rus%27.svg)
  uses filled path groups in a 4800-unit coordinate system. The reader supports
  that specific structure only.

For a trial, copy poster-source to trial, edit trial/content.json and run
`python poster-source/generate.py --content trial/content.json --output trial/build`.
Check the date, phone and second mark in both exports.
