# Poster checks

From the repository root, use Python 3.12. Install the pinned packages once with
`python -m pip install -r tools/poster-requirements.txt`. Run the same command as GitHub Actions:

```sh
python tools/check-posters.py
```

The checker scans `docs/tournaments/YYYY/NN. name/`. A folder with only regulations or results is skipped.
Any poster export or source directory requires both editions (`poster.pdf`, `poster.png`,
`poster-short.pdf` and `poster-short.png`), a non-empty JSON object in
`poster-source/content.json` and a Python generator in `poster-source/generate.py`.
The approved Christmas Snatch release requires the full pair. If you add either
short export there, the checker requires the short pair as well.
The checker parses the source files and opens the logo files named by `logo` and `logos`.
It never runs the generator. Check the rebuild separately when source files change.

PDFium checks one portrait A4 page, extractable text and embedded fonts used by text objects.
Use the pinned PDFium renderer at 300 dpi for new PNGs
(`page.render(scale=300/72).to_pil().save(path, dpi=(300, 300))`).
RGB pixels must match the corresponding PDF render exactly. New exports require
300 dpi resolution metadata.
For #70 the original PNG was rendered by Poppler 26.11.0. Its RGB digest is accepted only
when PDFium renders the PDF exactly like the approved page. Other renderers may produce different antialiasing.

Failures return a nonzero status. Follow the file and region in each message.
Inspect the indicated PNG in `poster-diffs/` or download the failed workflow's artifact.
Black means identical. Differences are amplified eight times for equal-sized images.
For size errors the preview scales the candidate to fit. Previous local diffs are retained.

Run `python -m unittest discover -s tools -p test_posters.py` for temporary test archives.
The tests also run before the archive check in CI.

## Approving a reference

Review the facts against the regulations and inspect legibility, spacing and cropping using
[the poster guide](../docs/agents/poster.md). Automation cannot approve these decisions.

The reference in `tools/references/christmas-snatch.pdf` is the approved PDF from 549f450.
Both PDFs are rendered in the same process. The checker compares extracted words and four
full-width bands in pixels from the top of the page. The header ends at 800, the program
at 2700, the contact at 3100 and the partners at 3508.

Only after owner approval, make a separate commit recording the approval link and replacing
the reference PDF. Adjust the bands and test expectations if needed. For a Poppler export,
independently render the approved PDF with `pdftoppm -singlefile -r 300 -png poster.pdf verified`.
Compare the pixels with the submitted PNG. Set `APPROVED_RGB` from the independent render using
`python -c "from hashlib import sha256; from PIL import Image; print(sha256(Image.open('verified.png').convert('RGB').tobytes()).hexdigest())"`.
Rerun the tests and archive check. New tournaments receive structural and export checks only
until a reviewed reference and region definitions are added for their archive path.
