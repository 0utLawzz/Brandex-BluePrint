# Brandex System Blueprint

Private engineering reference. First scope: trademark only. This is not a case-file store, live registry, or financial ledger. No credentials or client documents belong here.

[Open the visual repository map](overview.html). Download the HTML and open it in a browser to use the filters.

## Repository inventory

| Repository | Default branch observed | Role | Review depth |
|---|---|---|---|
| [0utLawzz/Brandex-Workflow](https://github.com/0utLawzz/Brandex-Workflow) | `main` | Operational case data and bulk trademark document generation; Doc Studio and legacy Drive paths need separate audit. | Discovery / source preview |
| [0utLawzz/Brandex-Client-Ledger](https://github.com/0utLawzz/Brandex-Client-Ledger) | `main` | Client accounts, stage charges, receipts and balances; review CMS handoff separately. | Discovery / source preview |
| [0utLawzz/Brandex-Database-CMS](https://github.com/0utLawzz/Brandex-Database-CMS) | `main` | Trademark case records and workflow rules; ledger documents have competing architecture descriptions. | Discovery / source preview |
| [0utLawzz/Brandex-Integration-Handover](https://github.com/0utLawzz/Brandex-Integration-Handover) | `integration/shared-modules-development` | Integration workstream; its default branch and documentation overlap with CMS. Verify divergence before reuse. | Discovery / source preview |
| [0utLawzz/Brandex-Tax-NTN](https://github.com/0utLawzz/Brandex-Tax-NTN) | `main` | Separate tax/NTN application; outside first trademark pass. | Discovery / source preview |
| [0utLawzz/Brandex-MailMerge](https://github.com/0utLawzz/Brandex-MailMerge) | `main` | Earlier TM-1/TM-48 generation and record views; candidate for comparison, not replacement by default. | Discovery / source preview |
| [0utLawzz/Brandex-Drive-Parser](https://github.com/0utLawzz/Brandex-Drive-Parser) | `master` | Folder inventory, filename hints and case parsing; numeric child folder gap confirmed. | [Initial audit](audits/brandex-drive-parser.md) |
| [0utLawzz/Brandex-IP-Docket](https://github.com/0utLawzz/Brandex-IP-Docket) | `main` | IP docket, filing tracker and deadline workflows; compare boundaries later. | Discovery / source preview |
| [0utLawzz/BR-Workflow-Test](https://github.com/0utLawzz/BR-Workflow-Test) | `main` | Test candidate; role not confirmed from its generic README. | Discovery / source preview |
| [net2nadeem/Brandex-CMS-v2](https://github.com/net2nadeem/Brandex-CMS-v2) | `main` | Related repository on second GitHub connection; lineage and active deployment not assumed. | Discovery only |
| [net2nadeem/Brandex-Client-Ledger](https://github.com/net2nadeem/Brandex-Client-Ledger) | `main` | Related repository on second GitHub connection; lineage and active deployment not assumed. | Discovery only |
| [net2nadeem/BR-Workflow](https://github.com/net2nadeem/BR-Workflow) | `main` | Related repository on second GitHub connection; lineage and active deployment not assumed. | Discovery only |
| [0utLawzz/RemitMerge-Studio](https://github.com/0utLawzz/RemitMerge-Studio) | `main` | Browser-based PDF merge reference; not a Brandex case data source. | Source preview |

| [0utLawzz/stamp-batch](https://github.com/0utLawzz/stamp-batch) | `main` | Local batch scan, PDF and image-processing helper. | Candidate; adoption unverified |
| [0utLawzz/Document-Enhancer](https://github.com/0utLawzz/Document-Enhancer) | `main` | Local scan enhancement and cleanup. | Candidate; adoption unverified |

[Repository discovery and inclusion rules](audits/repository-discovery.md)

## Reading order

1. [Trademark source blueprint](rules/trademark-source-blueprint.md)
2. [Audit method and template](audits/README.md)
3. [Open decisions](decisions/README.md)

Both connected accounts were screened on 17-Dec-2026 (32 visible source repos, 15 indexed including candidates). Inaccessible repos were not assessed. Begin audits with Database CMS, Client Ledger, Workflow, and Drive Parser; then compare handover and historical generators before proposing replacements.
