# Tournament posters

Use one poster issue per tournament. Prepare a short edition for forwarding from a phone and a full edition for athletes planning to compete.

## Archive

Use `docs/tournaments/YYYY/NN. tournament-name/` under the repository root. Find the existing tournament folder before creating one. For a new tournament, use the event year and the next number after the highest in that year, starting at `01`. Use a period, one space and a lowercase hyphenated name. Keep existing numbers and paths stable even if the schedule changes.

Add each file only when available.

| File | Contents |
| --- | --- |
| `regulations.pdf` | Original signed regulations. Copy unchanged and compare SHA-256 with the source. |
| `poster.pdf` | Full edition on one portrait A4 page |
| `poster.png` | Image rendered from `poster.pdf` at 300 dpi |
| `poster-short.pdf` | Short edition on one portrait A4 page |
| `poster-short.png` | Image rendered from `poster-short.pdf` at 300 dpi |
| `poster-source/` | Shared tournament data in `content.json`, layouts in `generate.py`, assets and build instructions |
| `results.pdf` | Final results protocol |

Encode spaces as `%20` in Markdown links. Open each link to check its destination. Link the signed regulations from the poster issue using a GitHub permalink to the published commit.

Example — [2027 Christmas Snatch regulations](../tournaments/2027/01.%20christmas-snatch/regulations.pdf).

## Agree on the text

Read the signed regulations, issue and owner decisions. Verify the facts shared by both editions once and record their page references. Enter them once in `poster-source/content.json` and use those values in both layouts. Resolve conflicting facts with the owner before publication. Draft both editions and the forwarding caption in the tournament's language.

### Short edition and forwarding caption

- **What, when and where.** Show the tournament name, sport, date, city, venue, full address and start times. If weigh-in and opening start at different times, label both. If they start together, show the shared time and both labels.
- **Forward with the signed regulations.** Attach `regulations.pdf` to the message with the short image. When applicable, put the confirmed Viber contact and application deadline in the message caption.

### Full edition

- **When and where.** Emphasize the tournament name, sport and date. Place the city, venue and full address beside registration start, weigh-in and opening times. Combine simultaneous events.
- **Who can compete.** State the age limit, eligibility restrictions and what to bring to registration.
- **What to enter.** Show each discipline, duration, eligible groups and category boundaries. Label athlete weight or age separately from kettlebell weight. Match each group to its equipment choices.
- **How to apply.** Highlight the deadline, submission method, contact name and contact details.

### Optional blocks

Add team scoring, organizers and partners, prizes or a QR code when relevant. Keep entry instructions visible without scanning a code.

### Details in the regulations

Leave calculation formulas, individual standings, category mergers and detailed procedures in the regulations unless needed for a decision. Show the owner both drafts and the forwarding caption. List any omitted entry conditions or requested details and explain where athletes can find them. Agree on the wording and omissions before layout. Record the decision with the tournament. Removing a line leaves the underlying rule in force.

## Choose and preserve a design

1. For a new design, create original alternatives. Each edition uses one portrait A4 page (210 × 297 mm). Use the approved copy, strong contrast and clear spacing. Give both editions a shared type, color and artwork treatment. Avoid using supplied posters as style references.
2. Save numbered variants separately. Show the short and full editions side by side for each variant at equal page scales. Wait for the owner to approve the pair.
3. Keep the selected version unchanged as a reference. Record its identifier, approved wording, protected regions, dimensions and assets with the decision. For revisions, work on a copy. Seek approval for changes to those elements before replacing a reference.
4. Start with the [organization logo library](../assets/organizations/README.md) (#77). Reuse the confirmed versions. If an entry is missing, verify the source and version with the owner. Preserve text credits and pin the assets so later replacements cannot change past releases.
5. Fit additions by adjusting gaps or reflowing text. If space runs out, agree on cuts with the owner. Proceed to export when all approved content fits one page and each selected element retains its original aspect ratio.

## Export and verify

Edit the shared data in `poster-source/content.json` and run `poster-source/generate.py` to build both editions. Use the [Christmas Snatch build](../tournaments/2027/01.%20christmas-snatch/poster-source/README.md) as an example for new tournaments. Render each PNG from its own PDF with the pinned PDFium renderer at 300 dpi. Keep drafts separate. After approval and both kinds of checks, archive all four exports together.

For an existing PDF alone, render its PNG directly and report any missing sources needed for edits. The approved #67 release in the archive has a full edition only.

### Mechanical checks

Run `python tools/check-posters.py` from the repository root. GitHub Actions runs the same check. See the [tool instructions](../../tools/README.md) for setup and failure output.

- Open all four exports. In each edition, verify one portrait A4 page, embedded fonts, extractable text and a PNG matching a fresh 300 dpi render of its PDF.
- Render the selected and revised PDFs with the same renderer at 300 dpi. Compare width and height ratios for each protected region. Align corresponding crops and inspect pixel differences for unchanged artwork. Investigate any distortion or unexpected difference before release. Update references separately only after owner approval.

### Human review

- Open the short PNG in a messaging app on a phone. At the default portrait fit, read the title, sport, date, location and labeled times without zooming. In the draft message, check the caption and open the attached signed regulations.
- Inspect both editions at A4 print size for clipping, overlap and legibility. Check that the shared facts match the verified data in both editions. Check eligibility, category boundaries, weights, durations and every contact digit against the signed pages and confirmed decisions. Test any QR destination.
- Use the full edition to walk through one athlete per group. Find the discipline, category, equipment, application steps and arrival details from that edition alone. Check omissions against the owner's record.
- Report the evidence, unresolved differences and checks skipped. Distinguish screen inspection from a paper proof.

## Worked example — [#67](https://github.com/LYKOIIIKO/kettlebell-competitions/issues/67)

For [#70 at 549f450](https://github.com/LYKOIIIKO/kettlebell-competitions/pull/70), the owner kept team scoring and the passport reminder. They omitted detailed scoring, category mergers, individual standings and the medical clearance reminder. Medical clearance remains mandatory. These choices apply only to this tournament.

- **Selection.** Identify the numbered winter forest design (variant 2) on the comparison sheet. Use its 67.7 mm header as the reference. A reduction to 94% at unchanged width fails even if the page still fits.
- **Export.** Render the approved PDF to PNG at 300 dpi. Compare the header with variant 2 and the contact block, FSK text credit and six logos with the preceding partner version (`addd8f7`). Both regions should match their respective references.
- **Entry.** Verify the phone and 5 January deadline against page 2. Find registration and weigh-in at 10:00 and opening at 10:40 on 9 January in Soligorsk.
- **Categories.** A 78 kg man enters the up-to-80 kg category with 24 kg and up-to-90 kg with 16 kg. A 45-year-old veteran can choose 16, 20 or 24 kg. A 62 kg woman competes above 60 kg. An eligible press entrant has five minutes and no weight category.
