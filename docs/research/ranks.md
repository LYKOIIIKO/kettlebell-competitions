# Belarus kettlebell ranks and standards

Research date: 2026-12-16. Scope: Belarusian sport classifications, conditions, award procedure, and protocol-derived checks.

## Sources and current status

- The governing framework is the **Unified Sports Classification of the Republic of Belarus (ЕСК)**. The base regulation is Ministry of Sport and Tourism Resolution No. 64 of 8 October 2014. It defines the award procedure and required evidence. [Resolution No. 64, reproduced legal text](https://rtss.by/images/docs/polozhenie_o_esk_rb.pdf#page=2), pp. 2–4 (lines 121–156 in the text view).
- Kettlebell tables are in Resolution No. 61 of 31 August 2018, as amended by Resolution No. 26 of 9 July 2020. The federation-hosted copy identifies the document as ЕСК 2018–2022 and contains the discipline tables. [Kettlebell tables](https://girevik.by/files/2/0/8/208/EKS_KETTLBEL_SPORT.pdf#page=1).
- The latest amendments found in the national-register mirror are Resolution No. 37 of 12 August 2026 and Resolution No. 62 of 28 October 2026. Their published changes concern the ministry name and other sports, or specifically weightlifting; they do not replace the kettlebell tables. Verify the register before production use. [Resolution No. 37](https://bielarus.fyi/acts/W22645286p/), [Resolution No. 62](https://bielarus.fyi/acts/W22645403p/).

## Federation table comparison, 2026-12-17

The one-page PDF supplied for this project is byte-identical to the [download](https://girevik.by/files/2/0/8/208/классификация%202024.pdf) linked from the [BFGS classification page](https://girevik.by/Normativi.html). SHA-256 of both copies is FA8F1EA6F748FD12B8CC01832967E0C6AB4B767AF27E2C5F9441A2D62A62843E. The link caption mentions 2018, the filename mentions 2024 and the file metadata says 2026-03-24. The page inside the PDF has no validity period or approval reference. Confirm the applicable Belarusian classification and award conditions for the event date before official use.

Comparison with the [2018–2022 edition](https://girevik.by/files/2/0/8/208/EKS_KETTLBEL_SPORT.pdf) covered all 25 rows and 300 threshold cells, normalizing dash variants. Fifteen cells differ. Both sources are on page 1. The table lists every difference in ascending category order within each row.

| Event, bell, rank | Weight classes (kg) | 2018–2022 | Supplied BFGS sheet |
|---|---|---|---|
| Men's biathlon, 32 kg, МСМК | 60, 70, 75, 80, 90, 100, >100 | 130, 162, 175, 184, 193, 198, 200 | 136, 159, 171, 182, 194, 206, 210 |
| Men's long cycle, 32 kg, МСМК | 60, 65, 70, 80 | 43, 51, 57, 67 | 48, 52, 58, 68 |
| Men's long cycle, 16 kg, III youth | 65 | 55 | 45 |
| Women's snatch, 16 kg, МС | 60, 70, >70 | 170, 180, 190 | 172, 182, 192 |

A 70 kg class men's biathlon score of 160 with 32 kg bells clears 159 but misses 162. Record the reference version with each comparison. A dash means no threshold. The half-sum applies to the biathlon snatch only. The sheet covers exercises up to ten minutes and provides no threshold for the twelve-minute army snatch. It does not establish award eligibility. Do not copy the older sheet’s additional conditions to this version without verifying them.

## Kettlebell standards located

The table has three event families:

1. **Men’s biathlon**: jerk plus snatch. It lists 32 kg standards for МСМК, МС, КМС, I–III; 24 kg standards for КМС and I–III; and 16 kg standards for I–III youth ranks.
2. **Men’s long cycle**: two-kettlebell clean and jerk with lowering to the hang. It uses the same rank/weight structure.
3. **Women’s snatch**: 16 kg standards for МС, КМС, I–III and youth ranks.

The tables use weight classes (men: 55, 60, 65, 70, 75, 80, over 80, 90, 100, over 100 kg; women: 50, 60, over 60, 70, over 70 kg). Each exercise has a maximum time of 10 minutes. In biathlon, each jerk lift is one point; snatch result is half the sum of lifts by both hands. [Table notes and values](https://girevik.by/files/2/0/8/208/EKS_KETTLBEL_SPORT.pdf#page=1).

The older 2018–2022 source states the following competition conditions:

- МСМК: the table norm plus 1st–3rd place at a World Championship or 1st place at a European Championship included in the republican calendar; doping control is required.
- МС: the table norm plus 4th–8th at a World Championship, 2nd–3rd at a European Championship, or 1st at a republican competition included in the republican calendar; doping control is required.
- КМС and I rank: the table norm at republican-calendar, oblast, or Minsk-city competitions.
- II–III and youth ranks: the table norm at republican, oblast, city, or district competitions.

These conditions are printed below the kettlebell tables. [Competition and rank conditions](https://girevik.by/files/2/0/8/208/EKS_KETTLBEL_SPORT.pdf#page=1).

## What a protocol can compute

If the protocol records all required fields, software can:

- select the applicable sex, age group, body-weight class, discipline, kettlebell weight, and rank column;
- validate the 10-minute limit and calculate biathlon points from the recorded lifts;
- compare the result with the numeric table norm;
- check the required placing and competition-level rule when the protocol identifies the competition and placing;
- produce a **candidate** result such as “norm met” or “not met”.

The protocol alone cannot establish that the competition was included in the republican calendar, that the organiser had the required authority, that doping control occurred, or that an official rank was awarded. Those facts require the competition calendar, approved regulations, federation/organiser records, doping-control confirmation where required, and the formal award decision.

## Award procedure and evidence

Under the ЕСК regulation, the ministry awards МСМК and МС. Regional or Minsk sport authorities award КМС. District/city sport authorities award I–III. Institutions, clubs, schools, federations, state bodies, and eligible public-organisation structures may award youth ranks. The decision is issued as an order by the competent authority. [ЕСК procedure](https://rtss.by/images/docs/polozhenie_o_esk_rb.pdf#page=2).

The submission must include documents proving the norm and conditions, plus copies of competition protocols. Therefore, a protocol is evidence for a submission; it is not itself proof that the rank was formally awarded. [Required attachments and award orders](https://rtss.by/images/docs/polozhenie_o_esk_rb.pdf#page=2).

## Gaps and implementation guardrails

- Locate and verify the official National Legal Internet Portal consolidated text for Resolution No. 61 and any post-2020 kettlebell amendment. Verify the fifteen differences listed above against the applicable official annex.
- Confirm the current Belarusian federation name, recognition status, and 2026 republican calendar before accepting a title-level result.
- Model “norm met” separately from “rank awarded”. Store source version and verification date with every computed result.
- Require explicit fields for discipline, kettlebell weight, body-weight class, event date, competition level, calendar inclusion, placing, time, lift counts, and doping-control evidence.
