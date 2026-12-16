# Software landscape for kettlebell competitions

Research date: 2026-12-16.

## Scope and method

This note compares products that publish first-party descriptions of competition or kettlebell workflows. A feature is **confirmed** only when the vendor or federation states it on its own site. “Not stated” is not evidence that a product cannot provide the feature.

The target workflow is: applications, weigh-in, judging, scoreboard, operation without a network, and final protocols.

## Findings

| Product / region | Applications | Weigh-in | Judging | Scoreboard | Offline | Protocols / results | Evidence and gap |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **LSport, Russia** | Confirmed | Confirmed for event workflow | Confirmed: electronic judging and judge screens | Confirmed | Platform claims autonomous mode with synchronisation; competition-specific offline judging is not stated | Confirmed: protocols, schedules, results | [System information](https://claw.lsport.cloud/Home/SystemInfo?portal=true) lists event planning, applications, protocols, schedules, electronic judging, and autonomous mode. [Event page](https://claw.lsport.cloud/Landing/Events) explicitly lists applications, on-site registration, weigh-in, judge screens, protocols, scoreboard, and online results. The public pages do not describe a kettlebell-specific ruleset, an export schema, or a network-loss procedure for judging. |
| **Белорусская федерация гиревого спорта, Belarus** | Federation site publishes competition provisions and protocol archives; software support is not stated | Not stated | Not stated | Not stated | Not stated | Confirmed as a publication output: protocol archive | [Official federation site](https://girevik.by/) exposes rules, competition provisions, a “chief secretary” section, and protocol categories. It does not identify a competition-management product or document electronic judging, a live scoreboard, offline mode, or structured exports. Current gap: contact the federation to learn what tools produce the published protocols. |
| **Kettleboard, Brazil / international** | Confirmed: online athlete registration | Confirmed: pre- and post-competition weighing with automatic validation | Not stated | Confirmed: real-time WebSocket scoreboard | Not stated | Confirmed: automatic reports, protocols, and certificates | [Official product page](https://kettleboard.com/) states athlete registration, age/weight/category management, pre/post weigh-ins, real-time scoreboards, and reports/protocols/certificates. It does not describe judging screens, offline operation, federation rules, or an export/API contract. |
| **Fitofan, international** | Confirmed: online registrations, heats, and start lists | Not stated | Generic evaluation systems and video review are listed; kettlebell judging workflow is not stated | Not stated | Not stated | Confirmed: results and rankings | [Official kettlebell module page](https://fitofan.org/sports/kettlebell-lifting) describes registrations, start lists, scheduling, results, rankings, memberships, ticketing, payments, evaluation systems, and video review. It does not state weigh-in, live scoreboard, offline mode, or a kettlebell-specific protocol format. |
| **Kettlebell Sport Pro, foreign mobile app** | Not applicable: athlete training app | Not applicable | Not applicable as official judging; fixation analysis is training feedback | Not applicable | Strong local evidence: video analysis runs on-device; release notes mention recovery of an unsaved workout after app close | CSV export and ranking calculations are confirmed for athlete results | [Product page](https://kettlebellsport.pro/) states on-device video analysis, federation ranking calculations, workout building, and live training stats. [Release notes](https://kettlebellsport.pro/release) state CSV export and recovery of an unsaved workout. This is a useful athlete-side component, not a competition secretariat system. |

## Comparison against the requested scope

1. **The closest full event workflow is LSport.** Its public event description covers applications, registration, weigh-in, judging screens, protocols, scoreboard, and online results. Offline support is advertised at platform level, but the public text does not prove that judging continues offline and reconciles safely.
2. **Kettleboard is the clearest lightweight kettlebell-specific competitor.** It confirms registration, weigh-ins, live scoring, and protocol generation. Judging and offline behavior remain undocumented.
3. **Fitofan covers federation and event administration.** Its public kettlebell page confirms registration, scheduling, results, and rankings. It does not expose enough detail to validate weighing, judging, scoreboard, offline, or protocol export requirements.
4. **Belarus has a public federation archive, not a public software specification.** The official site proves that provisions and protocols are published. It does not prove which software, if any, supports the event day.
5. **Kettlebell Sport Pro should not be treated as an event-management competitor.** Its strengths are on-device athlete analysis, timers, rankings, and personal exports.

## Product gaps to validate before choosing an approach

- Can judges enter valid/invalid repetitions or counts on multiple devices, and can a chief judge correct and audit a result?
- Does the system model kettlebell-specific disciplines, hand switches, attempts, age/weight classes, federation rules, ties, and disqualifications?
- What exactly works offline? Check judging, scoreboard, weigh-in, local persistence, conflict resolution, and recovery after power loss.
- Can the organiser export signed, printable protocols in the formats required by Russian and Belarusian federations?
- Can the event run on a local network without cloud access, then publish selected results later?
- Which scales, displays, printers, CSV/PDF imports, and public result APIs are supported?
- For Belarus, ask the federation or chief secretary what current tools create the protocol archive and whether a public integration exists.

## Decision signal

For a first prototype, use LSport and Kettleboard as workflow references. Treat offline-first judging, auditability, federation-specific rules, and protocol export as the differentiating requirements. No reviewed public source demonstrates all six requested capabilities in one kettlebell-specific product.
