# Belarusian kettlebell-sport rules: verified scope

Research date: 2026-12-16. Sources below are first-party legal or federation sources. The legal links point to the National Legal Internet Portal where the document identifier is known.

## Resolution

Belarus does not use a Russian Ministry of Sport order as its domestic rulebook. For a recognised sport, the Belarusian sports federation develops and approves the competition rules, taking international rules into account. The federation may adopt international rules with Belarus-specific features. The rules, and any such decision or amendment, require registration with the Ministry of Sport. A competition for a recognised sport may rely only on registered rules or a registered decision applying international rules. This follows from Article 41 of Law No. 125-Z.

The applicable Belarusian framework is therefore:

| Scope | Document | What it controls |
| --- | --- | --- |
| Legal authority and rule validity | [Law No. 125-Z, “On Physical Culture and Sport”](https://pravo.by/document/?guid=3871&p0=H11400125), 2014-01-04, current amendments reported through 2026-06-17 | Who approves rules, mandatory registration, and the legal basis for competitions. |
| Event administration | [Council of Ministers Resolution No. 902](https://pravo.by/document/?guid=3871&p0=C21400902), 2014-09-19, amended through Resolution No. 97 of 2024-02-08 | Conduct of sports events, participant formation and travel, equipment, and financing of official events. |
| Classification and ranks | [Belarusian Federation of Kettlebell Sport classification page](https://girevik.by/Normativi.html), citing Ministry Resolution No. 61 of 2018-08-31 | National sports titles and rank norms for kettlebell sport. The page records later amendments, including No. 1 of 2024-01-29. |
| Sport-specific competition rules | [OO “BFGS” national rules page](https://girevik.by/pravila.html) and its [National Rules PDF](https://girevik.by/files/2/0/8/208/%D0%9F%D0%B0%D0%BC%D1%8F%D1%82%D0%BA%D0%B0%20-%20%D0%9D%D0%90%D0%A6.%20%D0%9F%D0%A0%D0%90%D0%92%D0%98%D0%9B%D0%90%20%D0%B3%D0%B8%D1%80%D0%B5%D0%B2%D0%BE%D0%B3%D0%BE%20%D1%81%D0%BF%D0%BE%D1%80%D1%82%D0%B0.pdf) | The federation identifies these as the national competition rules. The page states that they are based on International Kettlebell Sport Federation rules approved on 2012-11-09, with later amendments. |

## What is verified about the federation rulebook

The federation page labels the document “National rules of sports competitions in kettlebell sport” and states that it defines the main principles of organising and conducting competitions in Belarus. It does not display a Ministry registration number or registration date on the HTML page. That registration record must be verified before the application treats the PDF as the legally current rule text.

The federation website also publishes a 2026 page titled “Regulation on republican kettlebell-sport competitions for 2026”, dated 2026-01-13. This is an event-season regulation, not a replacement for the national rules. Use it for the calendar, organisers, entry process, and other conditions of the 2026 republican competitions.

## Federation PDF verified on 2026-12-17

The supplied 23-page PDF matches the [federation download](https://girevik.by/files/2/0/8/208/Памятка%20-%20НАЦ.%20ПРАВИЛА%20гиревого%20спорта.pdf) byte for byte. SHA-256 for both copies is `79E4BC70A3F89D0039181DA6BD5EED690ED868139FDFD013E84AE12269221983`. The BFGS Presidium approved this edition on 2019-02-24 (p. 3). The match establishes provenance. It does not establish registration or exclude later amendments.

| Topic | Evidence in this edition |
|---|---|
| Program (pp. 3–4, I.2) | Men's biathlon, individual jerk or snatch and long cycle. Women's snatch and one- or two-bell short and long cycle. Optional relays. General weights 16/24/32 kg, veteran men 12/16/24 and veteran women 8/12/16. The event specifies the program and weights. |
| Scheduling (p. 4, I.2.3–2.5) | Jerk precedes snatch. Allow at least 30 minutes of rest between exercises, 60 at republican and international level. Measure from the end of one performance to the next start. |
| Admission (pp. 3–5, I.1.2, 4.3, 5.3) | Event terms govern missed advance confirmation. The credentials commission checks entries and eligibility, including individual and out-of-competition participation. Late registration alone cannot confer eligibility. |
| Age and weight (pp. 5–6, II.1–2) | Use birth year. Groups 14–15, 16–18, 19–22 and over 22. Veteran bands start at 40 for men and 35 for women in five-year increments to 85+ and 75+ respectively. Specified age transfers need medical and chief judging panel approval. Male youth cutoffs 55/60/65/70/75/80 kg, other males 60/65/70/75/80/90/100. Female youth 50/60, other females 60/70. Each has an open top category. |
| Weigh-in and draw (p. 7, II.3) | The hour-long weigh-in begins at least two hours before competition. Use the same scales per category. If initial weight misses the declared category, allow repeat attempts within the window until it is met. The draw orders competitors. The chief panel may group the strongest based on previous results. |
| Protests (pp. 9, 13–15) | Submit before the next competitors take the platform. Record protests and rulings. Pause competition during consideration. |
| Execution (pp. 17–20, V.1–3, 4.2) | Call athletes two minutes before start. Ten minutes per exercise. Count visibly fixed lifts. Distinguish rejected lifts from a stop. The snatch permits one hand switch below the waist. A one-hand result without switching is possible. |
| Scoring (p. 20, V.4.2–4.5) | Standalone snatch uses both hands' sum. Biathlon uses jerk plus half the snatch sum. Zero in either component invalidates the total. Zero jerk excludes the athlete from the biathlon snatch. Equal lift counts favor lower pre-event weight, then earlier draw order, then lower post-event weight. Do not invent missing measurements. |
| Teams (pp. 20–21, V.4.6) | Event rules choose among points table, total lifts, lowest place sum or another specified method. |

## Application to project decisions

Keep this edition as a reference profile. Preserve the [Ushakov single weigh-in](https://github.com/LYKOIIIKO/kettlebell-competitions/issues/64) and the [approved tournament settings](https://github.com/LYKOIIIKO/kettlebell-competitions/issues/1#issuecomment-7804709898) separately. A corrected transcription is not a new weigh-in. For a late entry check eligibility and rest before assigning a future start. Never infer a zero from an empty field or suppress an independent snatch entry because of a biathlon ruling. Flag departures from the selected rules for organizer review.

## Gaps to close before implementation

1. Obtain the Ministry registration record for the federation’s national rules, including the registration number and current revision.
2. Verify whether any amendments supersede the 2019 text for the target competition.
3. Retrieve the full 2026 republican competition regulation and mark each event-specific deviation from the national rules.
4. Check whether the federation’s current legal status and inclusion in the Belarusian federation register changed after the pages were published.

The older registration instruction, Ministry Resolution No. 35 of 2014, should not be treated as current: legal indexes report it as repealed. The current administrative-procedure route is listed under Council of Ministers Resolution No. 548 of 2021, as amended. Verify its current revision in the National Legal Portal before relying on procedural deadlines.

