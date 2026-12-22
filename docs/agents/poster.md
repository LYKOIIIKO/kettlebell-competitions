# Tournament posters

Keep the invitation short. An athlete should be able to choose a discipline and category, apply, and find the venue and arrival time at a glance.

## Archive

Use `docs/tournaments/YYYY/NN. tournament-name/` under the repository root. Find the existing tournament folder before creating one. For a new tournament, use the event year and the next number after the highest in that year, starting at `01`. Use a period, one space and a lowercase hyphenated name. Keep existing numbers and paths stable even if the schedule changes.

Add each file only when available.

| File | Contents |
| --- | --- |
| `regulations.pdf` | Original signed regulations. Copy unchanged and compare SHA-256 with the source. |
| `poster.pdf` | Final print-ready invitation |
| `poster.png` | Social media image rendered from the final PDF at 300 dpi |
| `poster-source/` | Editable tournament data in `content.json`, layout in `generate.py`, assets and build instructions |
| `results.pdf` | Final results protocol |

Encode spaces as `%20` in Markdown links. Open each link to check its destination. Link the signed regulations from the poster issue using a GitHub permalink to the published commit.

Example — [2027 Christmas Snatch regulations](../tournaments/2027/01.%20christmas-snatch/regulations.pdf).

## Agree on the text

Read the signed regulations, issue and owner decisions. Record page references for the facts you use. Resolve conflicting facts with the owner before publication. Draft short copy in the tournament's language.

### Required at a glance

- **When and where.** Emphasize the tournament name, sport and date. Place the city, venue and full address beside registration start, weigh-in and opening times. Combine simultaneous events.
- **Who can compete.** State the age limit, eligibility restrictions and what to bring to registration.
- **What to enter.** Show each discipline, duration, eligible groups and category boundaries. Label athlete weight or age separately from kettlebell weight. Match each group to its equipment choices.
- **How to apply.** Highlight the deadline, submission method, contact name and contact details.

### Optional blocks

Add team scoring, organizers and partners, prizes or a QR code when relevant. Keep entry instructions visible without scanning a code.

### Details in the regulations

Leave calculation formulas, individual standings, category mergers and detailed procedures in the regulations unless needed for a decision. Show the owner the proposed text and list any omitted entry conditions or requested details. Explain where athletes can find them. Agree on the wording and omissions before layout. Record the decision with the tournament. Removing a line leaves the underlying rule in force.

## Choose and preserve a design

1. For a new design, create original alternatives on one portrait A4 page (210 × 297 mm). Use the same approved copy, strong contrast and clear spacing. Avoid using supplied posters as style references.
2. Save numbered variants separately. Show a comparison sheet with matching numbers and equal page scales. Wait for the owner's choice.
3. Keep the selected version unchanged as a reference. Record its identifier, approved wording, protected regions, dimensions and assets with the decision. For revisions, work on a copy. Seek approval for changes to those elements before replacing a reference.
4. Before downloading logos, check `docs/assets/organizations/README.md` (#77) if available. Reuse the confirmed version. If the library or entry is missing, verify the source and version with the owner. Preserve text credits and pin the assets so later replacements cannot change past releases.
5. Fit additions by adjusting gaps or reflowing text. If space runs out, agree on cuts with the owner. Proceed to export when all approved content fits one page and each selected element retains its original aspect ratio.

## Export and verify

Use the tournament's documented build when available (#75). Edit tournament data in `poster-source/content.json` and rebuild with `poster-source/generate.py`. If the generator is absent, use available editable sources to export the PDF. For an existing PDF alone, render its PNG directly and report any missing sources needed for edits. Keep drafts separate until both checks pass.

### Mechanical checks

Run `python tools/check-posters.py` from the repository root when available (#78). Check uncovered items directly, including all items if the tool is absent.

- Open both exports. Verify one portrait A4 page, embedded fonts, extractable text and a PNG matching a fresh 300 dpi PDF render.
- Render the selected and revised PDFs with the same renderer at 300 dpi. Compare width and height ratios for each protected region. Align corresponding crops and inspect pixel differences for unchanged artwork. Investigate any distortion or unexpected difference before release. Update references separately only after owner approval.

### Human review

- Check visual hierarchy, spacing and contrast at phone size. Inspect text and contacts at A4 print size for clipping, overlap and legibility.
- Verify dates, times, venue, eligibility, category boundaries, weights, durations and every contact digit against the signed pages and confirmed decisions. Test any QR destination.
- Walk through one athlete per group. Find the discipline, category, equipment, application steps and arrival details from the invitation alone. Check omissions against the owner's record.
- Report the evidence, unresolved differences and checks skipped. Distinguish screen inspection from a paper proof.

## Worked example — [#67](https://github.com/LYKOIIIKO/kettlebell-competitions/issues/67)

For [#70 at 549f450](https://github.com/LYKOIIIKO/kettlebell-competitions/pull/70), the owner kept team scoring and the passport reminder. They omitted detailed scoring, category mergers, individual standings and the medical clearance reminder. Medical clearance remains mandatory. These choices apply only to this tournament.

- **Selection.** Identify the numbered winter forest design (variant 2) on the comparison sheet. Use its 67.7 mm header as the reference. A reduction to 94% at unchanged width fails even if the page still fits.
- **Export.** Render the approved PDF to PNG at 300 dpi. Compare the header with variant 2 and the contact block, FSK text credit and six logos with the preceding partner version (`addd8f7`). Both regions should match their respective references.
- **Entry.** Verify the phone and 5 January deadline against page 2. Find registration and weigh-in at 10:00 and opening at 10:40 on 9 January in Soligorsk.
- **Categories.** A 78 kg man enters the up-to-80 kg category with 24 kg and up-to-90 kg with 16 kg. A 45-year-old veteran can choose 16, 20 or 24 kg. A 62 kg woman competes above 60 kg. An eligible press entrant has five minutes and no weight category.
