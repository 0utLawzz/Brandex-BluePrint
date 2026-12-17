# Trademark source blueprint

Working draft, 17-Dec-2026. Planning and read-only audit only, no live changes.

## A. Client and case identity

- X: direct, mostly one-time clients; may come to Brandex at different stages. A: repeat consultant/agent accounts, generally discounted and billed monthly/postpaid. N: distinct high-volume relationship; its ledger is stored under A, but ledger placement does not change its identity.
- Keep prefix, three-character client code, and per-client case code separate. Preserve leading zeros. Example A + 002 + 101 = A002-101. Separate client numbering for X and A; do not infer an N numbering policy or introduce a new key. Keep existing identifiers intact pending review.
- Observed roots: `1 ALL CLIENTS` and `2 CONSULTANTS`. A parent like X-096 can contain a numeric-only child like 096-048. Candidate combined reference X-096-048 is valid only after parent/child client digits agree and case evidence corroborates. The current V2 tokenizer misses that child's reference even when it extracts the TM number and class. Duplicate/conflicting matches go to manual review. No automatic folder rename or inferred legal status.
- Sources: owner walkthrough; [Parser V2 tokenizer](https://github.com/0utLawzz/Brandex-Drive-Parser/blob/542f8e7650f44a25aab4e7f9f0b9d0256bbbf118/parser_v2/tokenizer.py); [parser business rules](https://github.com/0utLawzz/Brandex-Drive-Parser/blob/542f8e7650f44a25aab4e7f9f0b9d0256bbbf118/parser_v2/rules.py).

## B. Stage document map (verification pending)

| Stage | Document groups to verify | Do not infer |
|---|---|---|
| 1 Filing and Acknowledgement | Application, authority form, filing and acknowledgement evidence | A prepared form does not prove filing |
| 2 Assignment and Outcome | Assignment records where applicable, examination notices and replies | An assignment or notice does not prove payment or completion |
| 3 Publication and Demand Note | Journal evidence, opposition/counter-statement when applicable, demand note, submitted TM-11 evidence | Opposition and demand-note paths are not universal |
| 4 Certificate Processing | Certificate received, acknowledged, delivered; scan, exact TM check, rename, label, verified filing | A scan or case-folder copy does not prove delivery |

Canonical workflow starting point: [CMS workflow business rules](https://github.com/0utLawzz/Brandex-Database-CMS/blob/main/docs/WORKFLOW_BUSINESS_RULES.md). Confirm each alias and exception during sample audit; filename keyword alone is not evidence.

## C. Audit and integration sequence

1. Read-only inventory across historical records; separate the six-month active review window from record retention and legal status. Mark evidence missing, duplicate/ambiguous, or review-ready separately. Historic gaps are not automatic defects or grounds to mark closed.
2. Preview folder and filename changes on X/A/N samples. Keep a before/after log, validate links and duplicates, and get a separate decision on archival or disposal. No deletions in the pilot.
3. Confirm case identity across systems before linking. Ledger is the financial owner, CMS owns legal stages, Workflow generates documents. Test one case with partial/full (or a dummy scenario) and verify legal stage is unchanged, charges are not duplicated, and correct documents are generated. Do not infer synchronization from a flag or procedure definition.
4. Evaluate document renderers against the same synthetic case and output: field mapping, print/font/layout at A4, and whether it needs Word, Sheets, Apps Script, or Drive. Compare existing variants, do not replace by default.
