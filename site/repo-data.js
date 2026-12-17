const BRANDEX_REPOS = {
  "1": {
    "name": "Brandex Integration Handover",
    "group": "Unified",
    "badge": "Merge test project",
    "role": "Tests how the three main sources fit together.",
    "note": "No production merge or live synchronization claimed.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/Brandex-Integration-Handover",
    "audit": "https://github.com/0utLawzz/Brandex-Integration-Handover/tree/e81f1e78de606e6d418b8d57d31c2795338ed91b",
    "logo": null,
    "deploy": null,
    "status": [
      2,
      2,
      1,
      2,
      0
    ],
    "current": "Verify results",
    "next": "Run isolated case",
    "detail": {
      "schema": "Repository migrations cover cases, evidence, publication assessments, approvals and stage-work completion. No live database or deployed revision was verified.",
      "structure": "A CMS-derived workbench with approval, evidence and controlled stage-work additions. Shared schema work is not a released replacement for the three source apps.",
      "audit": "Source inspected: role and code paths confirmed. Unit and hosted end-to-end tests not run in this audit. The integration branch is not a production signoff."
    },
    "file_groups": [
      [
        "Case data and stages",
        "src/pages/RecordView.tsx; src/lib/api.ts",
        "Case details and workflow operations"
      ],
      [
        "Approvals and evidence",
        "src/pages/ApprovalPage.tsx; supabase/migrations/202612120001_brandex_integration_distinctions.sql",
        "Approval, evidence records and separate stage-work completion"
      ],
      [
        "Journal and publication",
        "src/pages/PublicationPipelinePage.tsx; src/lib/registryImport.ts",
        "Publication pipeline and external evidence matching"
      ],
      [
        "Payments",
        "src/pages/PaymentsPage.tsx; src/lib/ledgerPayments.ts",
        "Payment display and Ledger bridge"
      ],
      [
        "Decisions and release",
        "docs/handover/; PROJECT-STATUS.md; .github/workflows/ci.yml",
        "Integration design, handoff, and CI configuration"
      ]
    ],
    "followup": {
      "bugs": "The README identifies the repo as Brandex Database CMS and points to the CMS production URL. It is not Handover deployment evidence. CI calls npm ci with no npm lockfile in this pinned snapshot; only bun.lock was found.",
      "tips": "Give the workbench its own README and acceptance checklist. Pick one package manager and align its lockfile, CI and deployment. Keep the dummy case and its artifacts out of live services.",
      "checks": "274 tracked files in source archive. 8/11 checklist categories present. About is name-only, the README’s deployment link is inherited from CMS, and no standalone ADR set was found. Architecture and integration decision notes are present. 49 of 49 local link references resolved across 7 core documents with relative links. GitHub-generated social card served; no custom card observed. Source inspected: role and code paths confirmed. Unit and hosted end-to-end tests not run in this audit. The integration branch is not a production signoff.",
      "pin": "e81f1e78de606e6d418b8d57d31c2795338ed91b",
      "branch": "integration/shared-modules-development",
      "contributors": [
        [
          "0utLawzz",
          249535948
        ],
        [
          "replit-agent",
          207944715
        ],
        [
          "net2nadeem",
          214081212
        ]
      ]
    }
  },
  "2": {
    "name": "Brandex Workflow",
    "group": "Main Sources",
    "badge": "Documents",
    "role": "Bulk trademark document generation and document workflows.",
    "note": "Earlier references: BR Workflow Test and net2nadeem/BR-Workflow.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/Brandex-Workflow",
    "audit": null,
    "logo": "assets/repo-workflow.jpg",
    "deploy": null,
    "status": [
      2,
      2,
      2,
      2,
      0
    ],
    "current": "Verify results",
    "next": "Review pilot",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "Source, schema, docs and focused tests reviewed. Hosted acceptance remains pending."
    }
  },
  "3": {
    "name": "Brandex Client Ledger",
    "group": "Main Sources",
    "badge": "Payments",
    "role": "Client accounts, stage charges, receipts and balances.",
    "note": "Earlier reference: net2nadeem/Brandex-Client-Ledger.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/Brandex-Client-Ledger",
    "audit": "https://github.com/0utLawzz/Brandex-Client-Ledger/tree/fcebda7727e2265e7985b9627c79d50a617f7eec",
    "logo": "assets/brandex-logo.jpg",
    "deploy": "https://brandex-client-ledger.vercel.app",
    "status": [
      2,
      2,
      1,
      2,
      0
    ],
    "current": "Verify results",
    "next": "Test posting & retry",
    "detail": {
      "schema": "Source maps account series, clients and client rates, TM-linked cases, and separate charge/receiving entries. Live application acceptance was not checked.",
      "structure": "Static scripts use a functional load order. Trace entry and print behavior from index.html; migrations hold the database contract.",
      "audit": "11 of 11 targeted JavaScript files passed individual syntax checks at this pin. No application test script found; no payment posting, protected preview or hosted acceptance exercised."
    },
    "file_groups": [
      [
        "Clients and rates",
        "index.html; app.js; supabase/migrations/003_client_contact.sql",
        "Accounts, client details, and account/rate screens"
      ],
      [
        "Charges and receipts",
        "app.js; gaps.js; workflow-updates.js",
        "Stage charges, receiving and case ledger behavior"
      ],
      [
        "Print and export",
        "gaps-print.js; phase2.js",
        "Reports, receipts and document layouts"
      ],
      [
        "Financial data and stage gates",
        "supabase/migrations/",
        "Accounts, case links, financial facts and stage-payment status"
      ],
      [
        "Setup and operating notes",
        "server.js; vercel.json; AGENTS.md; docs/PROJECT_MEMORY.md",
        "Hosting configuration and handoff rules"
      ]
    ],
    "followup": {
      "bugs": "The README identifies Open Case as a placeholder. The lint script lists many files in one node --check invocation; checks were instead run once per file.",
      "tips": "Persist a stable case link instead of inferring identity from a charge or TM number alone. Add tests for zero charge, partial and full receipt, void exclusion, and duplicate retry. Pin dependencies and run syntax per file in CI.",
      "checks": "85 tracked files in source archive. 8/11 checklist categories present. Dependency manifest present, but no dependency lockfile, tracked CI workflow or standalone ADR set was found; memory and handoff notes record decisions. 12 of 12 local link references resolved across 3 core documents with relative links. GitHub-generated social card served; no custom card observed. 11 of 11 targeted JavaScript files passed individual syntax checks at this pin. No application test script found; no payment posting, protected preview or hosted acceptance exercised.",
      "pin": "fcebda7727e2265e7985b9627c79d50a617f7eec",
      "branch": "main",
      "contributors": [
        [
          "0utLawzz",
          249535948
        ]
      ]
    }
  },
  "4": {
    "name": "Brandex Database CMS",
    "group": "Main Sources",
    "badge": "Cases & stages",
    "role": "Case records, legal stages and sub-stages.",
    "note": "Earlier reference: net2nadeem/Brandex-CMS-v2.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/Brandex-Database-CMS",
    "audit": "https://github.com/0utLawzz/Brandex-Database-CMS/tree/d11369f887a0681f554e51a8de50930065f2f938",
    "logo": "assets/repo-cms.png",
    "deploy": "https://brandexsheet.vercel.app",
    "status": [
      2,
      2,
      1,
      2,
      0
    ],
    "current": "Verify results",
    "next": "Verify isolated CMS",
    "detail": {
      "schema": "Supabase case data is authoritative; the documented Google Sheets sync is its asynchronous mirror. Reviewed source migrations, not live project schema or sync.",
      "structure": "The root Vite app uses src/ and packages case rules, registry ingestion and sheet syncing separately.",
      "audit": "Source and configuration reviewed. Repo tests are declared but not run: npm CI prerequisites did not match the committed lockfile. Existing hosted case flow and live external evidence sync remain unverified."
    },
    "file_groups": [
      [
        "Case records and search",
        "src/pages/DatabasePage.tsx; src/pages/SearchPage.tsx; src/pages/RecordView.tsx",
        "Case list, matching and detail"
      ],
      [
        "Legal stages and evidence",
        "src/lib/api.ts; docs/WORKFLOW_BUSINESS_RULES.md",
        "Stage behavior and documented rules"
      ],
      [
        "Publication and registry intake",
        "src/pages/PublicationPipelinePage.tsx; src/lib/registryImport.ts; src/lib/trademarkImport.ts",
        "Registry and publication paths, not the proposed new evidence feed"
      ],
      [
        "Payment display",
        "src/pages/PaymentsPage.tsx; src/lib/ledgerPayments.ts",
        "Downstream payment status; Ledger retains financial authority"
      ],
      [
        "Database and mirror",
        "supabase/migrations/; supabase/functions/sync-google-sheet/index.ts",
        "Case schema, change history and outgoing Sheets mirror"
      ],
      [
        "Release and documentation",
        "vercel.json; .github/workflows/ci.yml; docs/DOCUMENTATION_AUTHORITY.md",
        "Build tooling and document precedence"
      ]
    ],
    "followup": {
      "bugs": "The README names an obsolete artifacts/tm-tracker path and pnpm commands. Current root config is npm/Vite; CI calls npm ci but the pinned snapshot contains bun.lock, not an npm lockfile.",
      "tips": "Align setup, build and CI with one package manager. Keep external filing evidence separate from authoritative case stages and from the outgoing Sheets mirror. Validate match, stale run, duplicate retry and role restrictions in an isolated preview.",
      "checks": "259 tracked files in source archive. 10/11 checklist categories present; no standalone ADR set found. The dependency lock is present as bun.lock, but does not match npm CI. 42 of 42 local link references resolved across 6 core documents with relative links. Custom GitHub repository social image observed. Source and configuration reviewed. Repo tests are declared but not run: npm CI prerequisites did not match the committed lockfile. Existing hosted case flow and live external evidence sync remain unverified.",
      "pin": "d11369f887a0681f554e51a8de50930065f2f938",
      "branch": "main",
      "contributors": [
        [
          "0utLawzz",
          249535948
        ],
        [
          "replit-agent",
          207944715
        ],
        [
          "net2nadeem",
          214081212
        ]
      ]
    }
  },
  "5": {
    "name": "BR Workflow Test",
    "group": "Legacy & References",
    "badge": "Workflow reference",
    "role": "Early testing reference for Brandex Workflow.",
    "note": "Do not assume deployment or reuse.",
    "restricted": true,
    "source": null,
    "audit": null,
    "logo": null,
    "deploy": null,
    "status": [
      2,
      0,
      0,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "No detailed audit recorded. Source review, defensive checks and test outcomes will be added here."
    }
  },
  "6": {
    "name": "BR Workflow",
    "group": "Legacy & References",
    "badge": "Workflow reference",
    "role": "Earlier legal CMS and trademark workflow.",
    "note": "Compare with the current Brandex Workflow.",
    "restricted": false,
    "source": "https://github.com/net2nadeem/BR-Workflow",
    "audit": null,
    "logo": null,
    "deploy": null,
    "status": [
      2,
      0,
      0,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "No detailed audit recorded. Source review, defensive checks and test outcomes will be added here."
    }
  },
  "7": {
    "name": "Brandex CMS v2",
    "group": "Legacy & References",
    "badge": "CMS reference",
    "role": "Earlier CMS reference identified by the owner.",
    "note": "Schema and lineage still to verify.",
    "restricted": false,
    "source": "https://github.com/net2nadeem/Brandex-CMS-v2",
    "audit": null,
    "logo": null,
    "deploy": null,
    "status": [
      2,
      0,
      0,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "No detailed audit recorded. Source review, defensive checks and test outcomes will be added here."
    }
  },
  "8": {
    "name": "Brandex Client Ledger",
    "group": "Legacy & References",
    "badge": "Ledger reference",
    "role": "Earlier stage-payment and client account reference.",
    "note": "Compare with the current Client Ledger before reusing functions.",
    "restricted": false,
    "source": "https://github.com/net2nadeem/Brandex-Client-Ledger",
    "audit": null,
    "logo": null,
    "deploy": null,
    "status": [
      2,
      0,
      0,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "No detailed audit recorded. Source review, defensive checks and test outcomes will be added here."
    }
  },
  "9": {
    "name": "Brandex Drive Parser",
    "group": "Drive & Case Structure",
    "badge": "Folder structure",
    "role": "Extracts folder, client, case, TM and class references for inventory.",
    "note": "Read-only audit; legacy case folder patterns need verification.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/Brandex-Drive-Parser",
    "audit": "https://github.com/0utLawzz/Brandex-BluePrint/blob/main/audits/brandex-drive-parser.md",
    "logo": null,
    "deploy": null,
    "status": [
      2,
      1,
      0,
      1,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "A folder inventory app, not a client database. Directory traversal supplies client and case folders to the parser; TM number can be absent.",
      "structure": "Python CLI and export code, plus parser_v2/ for tokenization, extraction and validation. Full folder/file mapping is not complete.",
      "audit": "Initial parsing audit completed. Numeric-only child case references need parent corroboration. No live scan or changes made."
    }
  },
  "10": {
    "name": "Brandex MailMerge",
    "group": "Mail Merge References",
    "badge": "Early project",
    "role": "Brandex's initial mail-merge project for trademark forms.",
    "note": "Legacy lineage: Brandex Workflow.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/Brandex-MailMerge",
    "audit": null,
    "logo": null,
    "deploy": null,
    "status": [
      2,
      0,
      0,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "No detailed audit recorded. Source review, defensive checks and test outcomes will be added here."
    }
  },
  "11": {
    "name": "RemitMerge Studio",
    "group": "Mail Merge References",
    "badge": "PDF reference",
    "role": "Browser-based form merge and direct PDF generation.",
    "note": "Reference only; not a Brandex case data source.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/RemitMerge-Studio",
    "audit": null,
    "logo": null,
    "deploy": null,
    "status": [
      2,
      0,
      0,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "No detailed audit recorded. Source review, defensive checks and test outcomes will be added here."
    }
  },
  "12": {
    "name": "Brandex Tax NTN",
    "group": "Tax & NTN",
    "badge": "Standalone",
    "role": "Dedicated Tax and NTN system for a later services phase.",
    "note": "Not a dependency of the current trademark integration.",
    "restricted": true,
    "source": null,
    "audit": null,
    "logo": null,
    "deploy": null,
    "status": [
      2,
      0,
      0,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "No detailed audit recorded. Source review, defensive checks and test outcomes will be added here."
    }
  },
  "13": {
    "name": "Doc Studio v2",
    "group": "Journal & Publication",
    "badge": "Journal workspace",
    "role": "Journal monitoring, PDF/OCR extraction, case datasheet and publication document generation.",
    "note": "Case view covers required fields for journal work. Not a replacement for general bulk Mail Merge; CMS overlap remains for audit.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/Doc-Studio-v2",
    "audit": null,
    "logo": "assets/repo-journal.svg",
    "deploy": null,
    "status": [
      2,
      1,
      0,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "README documents a case datasheet and Firebase sync. A deployed database schema was not inspected.",
      "structure": "Journal extraction, review queue and publication document tooling are documented. File-by-file usage remains to be verified.",
      "audit": "Source summary reviewed; security and hosted workflow tests remain pending."
    }
  }
};
