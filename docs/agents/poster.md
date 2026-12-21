# Tournament posters

An athlete should be able to choose an event and category, apply, and arrive prepared using the poster alone.

## Archive

Use `docs/tournaments/YYYY/NN. tournament-name/` under the repository root. Find the existing tournament folder before creating one. For a new tournament, use the event year and the next number after the highest in that year, starting at `01`. Use a period, one space and a lowercase hyphenated name. Keep existing numbers and paths stable even if the schedule changes.

Add each file only when available.

| File | Contents |
| --- | --- |
| `regulations.pdf` | Original signed regulations. Copy unchanged and compare SHA-256 with the source. |
| `poster.pdf` | Final print-ready invitation |
| `results.pdf` | Final results protocol |

Encode spaces as `%20` in Markdown links. Open each link to check its destination. Link the signed regulations from the poster issue using a GitHub permalink to the published commit.

Example — [2027 Christmas Snatch regulations](../tournaments/2027/01.%20christmas-snatch/regulations.pdf).

## Design and content

Read the signed regulations and the owner's clarifications in the issue. Resolve conflicting facts with the owner before publication. Use the tournament's language and short, direct wording.

Create an original modern design on one portrait A4 page (210 × 297 mm). Start from the information below. Do not use previously supplied posters as visual references. Use high contrast, clear type and whitespace to separate three groups.

1. **When and where.** Give the tournament name, sport and date the strongest emphasis. Place the city, venue and full address beside the schedule. Show only the start of registration (including weigh-in if simultaneous) and the tournament opening.
2. **How to compete.** Group disciplines by duration and applicable categories. Show age and eligibility groups. Use separate labels or columns for athlete body weight and kettlebell weight. Match each category to its equipment choices. Summarize how individual and team results are scored.
3. **How to enter.** Highlight the application deadline, submission method and organizer contact. List admission requirements and documents to bring.

## Check the exported PDF

Save the final `poster.pdf` beside its `regulations.pdf` when all three checks pass.

- [ ] The PDF contains one portrait A4 page. At print size, all text including contact details is legible, with no clipping or overlap.
- [ ] Every date, time, address, category boundary, weight, duration and phone digit matches the signed regulations and confirmed clarifications.
- [ ] For one sample athlete in each group, the poster alone identifies their category, equipment, scoring rule, application steps and arrival time.
