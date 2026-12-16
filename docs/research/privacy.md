# Belarus personal-data research for athlete competition records

**Status:** legal scoping, not legal advice. Sources checked 16 December 2026. The product owner should confirm the current consolidated text and the operator's exact status with Belarus counsel or the National Personal Data Protection Center (NPDPC).

## Confirmed legal scope

The core act is Law No. 99-Z of 7 May 2021, “On Personal Data Protection”. It applies to automated processing and to non-automated records that permit search or access by criteria. A local spreadsheet, paper register with an index, and an online database therefore fall within scope. The law defines processing broadly, including collection, storage, use, provision, dissemination, and deletion. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Arts. 1–2).

The operator must use a lawful, specific, declared purpose; keep the data proportionate and non-excessive; provide transparent information; keep it accurate; and retain identifiable data no longer than the declared purpose requires. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Art. 4).

As a default, processing needs the athlete's free, specific, informed consent. Consent may be written, an electronic document, or another electronic form that proves the act of consent. Before consent, the operator must state its identity and location, purposes, data categories, term, processors, processing actions, and methods, and explain rights, withdrawal, and consequences. The operator must prove that consent was obtained. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Art. 5(1)–(7)).

For a person under 16, a legal representative gives consent, unless another law sets a different age. The representative receives the data-subject rights for that consent. A 16–17-year-old is not automatically covered by this specific under-16 rule; counsel should confirm capacity and any sport-specific requirements for the chosen registration workflow. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Art. 5(9)).

Health information is special personal data. Biometric and genetic data are also special data. Processing special data without consent is prohibited except for listed statutory cases. Special-data processing also requires measures to reduce risks to data-subject rights and freedoms. A normal competition photograph is not automatically biometric data; it becomes biometric when used for unique identification. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Art. 1; Art. 8).

Publication of a result page, ranking, or photograph is dissemination to an undefined group. Treat it as a separate purpose and list the exact fields and channels in the consent. “The athlete agreed to registration” does not by itself prove consent to public publication. The law recognises previously disseminated data as a limited no-consent case, but it also gives the subject a right to demand cessation and deletion when no other legal basis remains. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Arts. 1, 4, 6, 10, 13).

If a hosting provider, registrar, scoring service, email service, or analytics vendor processes data for the operator, use a processor agreement. It must define the purpose, processing actions, confidentiality duties, and security measures. The operator remains responsible to the athlete for the processor's actions. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Art. 7).

Cross-border transfer means transfer to the territory of a foreign state. Transfer to a state without an adequate level of protection is prohibited unless an Art. 9 exception applies. Exceptions include informed consent after warning about the risk, a contract with the subject, vital interests, an international treaty, or NPDPC permission. The NPDPC determines the adequate-state list. A foreign cloud region or foreign vendor can therefore be a transfer even if the operator is Belarusian. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Art. 9).

The operator must protect data against unauthorised or accidental access, alteration, blocking, copying, dissemination, provision, deletion, and other unlawful actions. Required measures include an internal responsible person or unit, a processing policy, staff briefing and training, access rules, and technical and cryptographic protection under the applicable OAC requirements. A Belarusian legal entity, organisation, or individual entrepreneur must make its processing policy freely accessible before processing begins. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Arts. 16–17).

The operator must notify the NPDPC of a breach of personal-data protection systems without delay and no later than three working days after learning of it, subject to NPDPC exceptions. Build an incident log and an escalation path that can meet this clock. [Official law publication](https://pravo.by/document/?guid=12551&p0=H12100099) (Art. 16).

## Registry and server-location implications

OAC Order No. 94 of 1 June 2022 makes the Personal Data Operators Registry cover systems that: transfer special data to an inadequate-protection state (subject to Art. 9 exceptions); process biometric or genetic data; process data of more than 100,000 people; or process data of more than 10,000 people under 16. The registry record includes the storage-system and server-equipment location. A small competition system is not automatically registrable only because it stores athlete records, but the biometric, under-16, volume, and cross-border triggers must be checked. [Order No. 94 record](https://etalonline.by/document/?regnum=u621e3030&q_id=4388578).

The registry rule does not replace the general security, purpose, consent, processor, retention, or publication duties. The product must inventory each data store, server region, vendor, and category before deciding that no registry filing is needed.

## Product baseline (recommendation, not a legal conclusion)

- Use separate consent purposes for event registration, result publication, photographs/video, communications, and optional analytics.
- Make the public result view use the minimum fields needed for the event. Prefer a bib number or display name where the competition purpose allows it.
- Keep health and emergency-contact fields in a restricted operational store. Do not copy them to the public result store.
- Record the legal representative and evidence of authority for each participant under 16.
- Record consent version, timestamp, source, purpose, data fields, public channels, and withdrawal status.
- Keep local exports encrypted, access-controlled, time-limited, and covered by the same deletion process as the online system.
- Select a Belarus or adequate-protection hosting region where practical. If a vendor is abroad, identify the country, vendor role, and Art. 9 basis before transfer.
- Publish the processing policy before registration. Provide an operational route for access, correction, withdrawal, deletion, and incident escalation.

These controls are implementation recommendations derived from the cited duties. They are not a substitute for a legal opinion or a security classification decision.

## Questions for Belarus counsel / NPDPC

1. Is the planned organiser an “operator”, and is a foreign scoring or hosting vendor an “authorised person” under the final contract structure?
2. For 16–17-year-old athletes, who must sign the registration and publication consent under the Civil Code and sport-specific rules?
3. Does the planned photograph workflow ever use face matching, access control, or another unique-identification function that makes images biometric data?
4. Which current countries are on the NPDPC adequate-protection list, and which exact Art. 9 basis covers each vendor and cloud region?
5. Does the planned dataset meet any Registry trigger, especially more than 10,000 under-16 athletes, biometric processing, or transfer of special data to an inadequate-protection state?
6. Which retention periods apply to competition records, financial records, consent evidence, incident records, and local backups under sport, accounting, or other applicable rules?
7. What technical and cryptographic protection level and classification apply to the selected information system under current OAC acts?
8. What workflow and evidence does NPDPC expect for a three-working-day incident notification and for withdrawal or deletion across backups and vendor systems?

## Research limits

This note verifies the core law and the published registry triggers. It does not verify the current adequate-state list, the current OAC technical-classification requirements, sport-sector retention schedules, or the organiser's legal form. The official law page publishes the signed 2021 text; counsel must check the consolidated text for later amendments before launch.

