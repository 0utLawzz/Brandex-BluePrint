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
      1,
      0,
      1,
      0
    ],
    "current": "Source limited",
    "next": "Locate runnable snapshot",
    "detail": {
      "schema": "No runtime schema verified in this restricted reference.",
      "structure": "Restricted source review found documentation but no verified runnable implementation.",
      "audit": "Read-only review attempted; no runnable tests or deployment verified."
    },
    "followup": {
      "bugs": "No runtime defect assessed. Source evidence is limited.",
      "tips": "Keep as a historical reference until a runnable revision is identified.",
      "checks": "Private source and visibility checked. Broader documentation, test and hosting coverage unverified; no source details published."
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
    "audit": "https://github.com/net2nadeem/BR-Workflow/tree/f97f9616fefc1cc48e835441722818824e7f221a",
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
    "next": "Test isolated document flow",
    "detail": {
      "schema": "Tracked SQL defines four tables: clients, trademark records, history, and documents. Hosted tables, access roles and policies were not verified.",
      "structure": "Next.js workflow fork; case UI, Supabase records, and a separate Apps Script document path.",
      "audit": "Six offline checks passed on case mapping, retry drafts and records routing. Apps Script syntax also passed. No full build, backup restore, hosted form generation, or acceptance test was run."
    },
    "followup": {
      "bugs": "No runtime defect confirmed in the tested paths. Offline-to-cloud synchronization is described in the README but was not demonstrated.",
      "tips": "Keep the current Workflow as the primary source. Test recovery and TM-1/TM-48 generation against one synthetic case before borrowing code from the fork.",
      "checks": "84 tracked files. 9/11 Brandex categories present: README, About, install, deploy, dependencies, CI, security, maintainer notes and contributors. No standalone agent guide or ADR set found. GitHub social card visible; custom configuration unverified. Homepage listed; commit match unverified.",
      "contributors": [
        [
          "0utLawzz",
          249535948
        ]
      ],
      "pin": "f97f9616fefc1cc48e835441722818824e7f221a",
      "branch": "main"
    },
    "file_groups": [
      [
        "Clients and cases",
        "app/clients/page.tsx; app/records/page.tsx; lib/case-fields.ts",
        "Client and case screens and field mapping."
      ],
      [
        "Document generation",
        "app/trademark-application/page.tsx; app/api/applications/route.ts; Code.gs; lib/generation-retry.ts",
        "Application entry, Apps Script document path and retry drafts."
      ],
      [
        "Data and release",
        "supabase_schema.sql; lib/supabase-db.ts; lib/standalone-db.ts; .github/workflows/ci.yml; DEPLOY-GUIDE.md",
        "Data definitions, local fallback and release instructions."
      ]
    ]
  },
  "7": {
    "name": "Brandex CMS v2",
    "group": "Legacy & References",
    "badge": "CMS reference",
    "role": "Earlier CMS workspace scaffold; not a runnable case system at this revision.",
    "note": "Historical reference only. Use the current Database CMS for case schema.",
    "restricted": false,
    "source": "https://github.com/net2nadeem/Brandex-CMS-v2",
    "audit": "https://github.com/net2nadeem/Brandex-CMS-v2/tree/316333b82c2d3de1b0798f9a1903c16f2db5de8d",
    "logo": null,
    "deploy": null,
    "status": [
      2,
      2,
      1,
      2,
      0
    ],
    "current": "Source reviewed",
    "next": "Find runnable CMS revision",
    "detail": {
      "schema": "No application tables at this pinned revision; the schema barrel exports no models.",
      "structure": "An early Replit pnpm workspace with a mockup shell, a health-only API, and a database scaffold. It is not the current Database CMS.",
      "audit": "Pinned inventory and source checked; one build-script syntax check passed. No runnable case-management flow found in this revision. Workspace build, database and hosting were not exercised."
    },
    "followup": {
      "bugs": "No runtime defect assessed. Case routes and data models are absent in this revision; the setup document still has template placeholders.",
      "tips": "Keep this as a historical scaffold. Use the current Database CMS schema for integration, or recover the actual runnable legacy revision before comparing features.",
      "checks": "114 tracked files. 4/11 Brandex categories present: About, setup commands, dependencies with pnpm lock, and public contributors. No README, deployment guide, CI, agent instructions, ADR, security guide or usable maintainer notes found. GitHub social card visible; custom configuration unverified.",
      "contributors": [
        [
          "replit-agent",
          207944715
        ]
      ],
      "pin": "316333b82c2d3de1b0798f9a1903c16f2db5de8d",
      "branch": "main"
    },
    "file_groups": [
      [
        "Mockup workspace",
        "artifacts/mockup-sandbox/src/App.tsx; artifacts/mockup-sandbox/src/.generated/mockup-components.ts",
        "Preview shell; generated component catalog is empty."
      ],
      [
        "API and data",
        "artifacts/api-server/src/routes/index.ts; artifacts/api-server/src/routes/health.ts; lib/db/src/schema/index.ts",
        "Health route and empty production-model export."
      ],
      [
        "Contracts and setup",
        "lib/api-spec/openapi.yaml; pnpm-workspace.yaml; pnpm-lock.yaml; replit.md",
        "API contract, workspace configuration and template setup notes."
      ]
    ]
  },
  "8": {
    "name": "Brandex Client Ledger",
    "group": "Legacy & References",
    "badge": "Ledger reference",
    "role": "Earlier stage-payment and client account reference.",
    "note": "Compare with the current Client Ledger before reusing functions.",
    "restricted": false,
    "source": "https://github.com/net2nadeem/Brandex-Client-Ledger",
    "audit": "https://github.com/net2nadeem/Brandex-Client-Ledger/tree/70c14bf5392a479a1757ca0e8e6b28b22bbe9b80",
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
    "next": "Test isolated payment linkage",
    "detail": {
      "schema": "Five declared core tables in the first migration: series, clients, stage rates, cases and ledger entries. Hosted roles, tables and payment permissions not checked.",
      "structure": "Static browser ledger fork. Feature scripts handle clients, charges, receipts and reports; SQL migrations define storage and a payment-status interface.",
      "audit": "All five local JavaScript files passed syntax checks. No payment writes, hosted acceptance, financial reconciliation or automatic CMS synchronization tested."
    },
    "followup": {
      "bugs": "The pinned README links to a LICENSE file that is absent. The advertised CMS payment feed was not verified end to end.",
      "tips": "Use the current Client Ledger as the payment authority. Test partial/full payments, voids and repeat submissions in isolation. Resolve what links a case before it receives a TM number.",
      "checks": "25 tracked files. 7/11 Brandex categories present: README, About, install, deploy, security, maintainer notes and contributors. No lockfile-managed dependency setup, tracked CI, standalone agent guidance, or ADR set found. Five of six README local links resolved. GitHub social card visible; custom configuration and hosted revision unverified.",
      "contributors": [
        [
          "0utLawzz",
          249535948
        ]
      ],
      "pin": "70c14bf5392a479a1757ca0e8e6b28b22bbe9b80",
      "branch": "main"
    },
    "file_groups": [
      [
        "Clients and cases",
        "index.html; app.js",
        "Client groups, stage rates and linked case lookup."
      ],
      [
        "Charges, payments and receipts",
        "app.js; gaps.js; gaps-print.js",
        "Ledger posting interface, reporting and printing."
      ],
      [
        "Data and deployment",
        "supabase/migrations/; vercel.json; README.md; SECURITY.md",
        "Database schema, payment interface and deployment guidance."
      ]
    ]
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
      2,
      1,
      2,
      0
    ],
    "current": "Audit complete",
    "next": "Validate X/A/N folders",
    "detail": {
      "schema": "A folder-inventory CLI, not a live case database. Case and document fields are outputs; source folders and legal stages remain unchanged.",
      "structure": "Legacy main.py and the separate V2 parser share a repo. Drive API helpers offer another inventory route; setup and credentials are environment-specific.",
      "audit": "13 Python source files parsed; five isolated synthetic tokenizer fixtures checked. The standard package import requires dependencies that were not installed; the fixtures loaded the pure tokenizer only. No folder inventory or Sheet write."
    },
    "file_groups": [
      [
        "Client and case folders",
        "parser_v2/tokenizer.py; parser_v2/rules.py; parser_v2/parser.py",
        "Tokenize folder names and apply case rules"
      ],
      [
        "Inventory sources",
        "parser_v2/directory.py; drive_api/scanner.py; drive_api/local_source.py",
        "Directory traversal and Drive inventory"
      ],
      [
        "Legacy classification and export",
        "main.py; custom_rules.json; requirements.txt",
        "Classify files and prepare local or Sheets exports"
      ],
      [
        "Handoff",
        "docs/PROJECT_PROGRESS.md; .agents/AGENTS.md; SECURITY.md",
        "Project history and operator guidance"
      ]
    ],
    "followup": {
      "bugs": "V2 recognizes prefixed case references but not a digits-only child token such as 096-048. The TM number and class can still parse. Unresolved case identity is not grounds for a rename.",
      "tips": "Reconcile child tokens with the verified parent only when the client digits agree and the match is unique. Preserve zeros. Check one X, A and N example plus a mismatch before any write.",
      "checks": "32 tracked files. 7/11 checklist categories present: README, About, install instructions, agent guidance, security, maintainer notes and contributor data. Requirements list present but no lockfile, tracked CI or standalone ADR set found. No application deployment guide; a landing page is not runtime evidence. One local documentation link checked and resolved. Custom social image observed. 13 Python source files parsed; five isolated synthetic tokenizer fixtures checked. The standard package import requires dependencies that were not installed; the fixtures loaded the pure tokenizer only. No folder inventory or Sheet write.",
      "pin": "542f8e7650f44a25aab4e7f9f0b9d0256bbbf118",
      "branch": "master",
      "contributors": [
        [
          "0utLawzz",
          249535948
        ],
        [
          "replit-agent",
          207944715
        ]
      ]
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
    "audit": "https://github.com/0utLawzz/Brandex-MailMerge/tree/9264e250a57562aeaf69cac1bdded68b158774d3",
    "logo": null,
    "deploy": null,
    "status": [
      2,
      2,
      1,
      2,
      0
    ],
    "current": "Audit complete",
    "next": "Fix Records, then test",
    "detail": {
      "schema": "The form collects TM application data; Apps Script generates documents and logs rows in Sheets. Document generation, document export and official submission are separate actions.",
      "structure": "Static Pages front end, historical Apps Script restoration procedure, and Sheets/Drive integrations. The frontend commit alone does not reproduce the complete hosted backend.",
      "audit": "Three top-level JS/Apps Script syntax checks passed. Two of three inline page scripts passed; Record View failed. The current public Records HTML matches the pinned copy and includes this defect. No calls to hosted Apps Script, no client data opened, and no backend acceptance run."
    },
    "file_groups": [
      [
        "TM-1 and TM-48 input",
        "trademark-application.html; config.js",
        "Application input and frontend configuration"
      ],
      [
        "Records and statistics",
        "records.html; STATUS_AND_COLUMNS.md",
        "Record View and data-column conventions"
      ],
      [
        "Document generation backend",
        "Brandex-MailMerge-Full.gs; ADD-doGet.gs; DEPLOY-GUIDE.md",
        "Local restore instructions and Apps Script reference, not a full backend at this revision"
      ],
      [
        "Publishing and handoff",
        "index.html; .github/workflows/ci.yml; RELEASE_NOTES.md",
        "Pages entry point, structural checks and releases"
      ]
    ],
    "followup": {
      "bugs": "The inline Record View script fails syntax checking because an error-display string is malformed. The pinned Apps Script file is a restore stub, not the complete generator despite its filename.",
      "tips": "Correct the Records syntax and add inline JavaScript parsing to CI. Document a reproducible backend snapshot and staff authorization before reconnecting to real data. Compare against the current Workflow document path before reuse.",
      "checks": "30 tracked files. 8/11 checklist categories present: README, About, setup and deployment guidance, CI, security, maintainer notes and contributors. No dependency lock, agent instructions or standalone ADR found. Five local README links checked and resolved. Custom social image observed. Three top-level JS/Apps Script syntax checks passed. Two of three inline page scripts passed; Record View failed. The current public Records HTML matches the pinned copy and includes this defect. No calls to hosted Apps Script, no client data opened, and no backend acceptance run.",
      "pin": "9264e250a57562aeaf69cac1bdded68b158774d3",
      "branch": "main",
      "contributors": [
        [
          "0utLawzz",
          249535948
        ]
      ]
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
    "audit": "https://github.com/0utLawzz/RemitMerge-Studio/tree/d62cf3c37471e48a12637d80684c6615190196e8",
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
    "next": "Test A4 and labels",
    "detail": {
      "schema": "Local browser records, placement profiles and archive logs; no shared Brandex case database.",
      "structure": "A Vite browser tool with separate CSV import, layout, archive and dispatch-label modules.",
      "audit": "Four focused offline CSV fixture checks reproduced duplicate-header handling, separate dates, quoted commas and trimming. Full UI, export sizing and hosting not tested."
    },
    "followup": {
      "bugs": "Quoted field whitespace is trimmed despite the README's strict CSV compliance claim. README uses npm while the tracked lockfile is Bun.",
      "tips": "Decide which fields preserve exact text. Verify millimeter positions and 100% A4 print scale on one synthetic record. Treat browser storage as local, not a shared vault or backup.",
      "checks": "43 tracked files. 9/11 Brandex checklist categories present; no tracked CI workflow or standalone ADR set observed. Six of six relative README links resolved. GitHub-generated social card served. Four local CSV checks executed; build, PDF export and hosted acceptance not run.",
      "contributors": [
        [
          "0utLawzz",
          249535948
        ]
      ],
      "pin": "d62cf3c37471e48a12637d80684c6615190196e8",
      "branch": "main"
    },
    "file_groups": [
      [
        "CSV and data mapping",
        "src/components/DataWorkspace.tsx; src/utils/csvParser.ts; src/types.ts",
        "Parse and map records, including duplicate input headers"
      ],
      [
        "Form alignment",
        "src/components/FormMergeWorkspace.tsx; src/components/MergedFormSheet.tsx; src/data/defaultData.ts",
        "Coordinate placement and on-screen preview"
      ],
      [
        "PDF and dispatch",
        "src/utils/pdfExporter.ts; src/utils/labelGrouping.ts; src/components/HalfA4LabelSheet.tsx",
        "A4 archival format and half-A4 grouping"
      ],
      [
        "Local archive",
        "src/App.tsx; src/components/RecordsArchiveWorkspace.tsx",
        "Browser workspace and archive controls"
      ],
      [
        "Release and docs",
        "vercel.json; AGENTS.md; MEMORY.md; SECURITY.md",
        "Build configuration and operating guidance"
      ]
    ]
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
      2,
      1,
      2,
      0
    ],
    "current": "Verify results",
    "next": "Review isolated setup",
    "detail": {
      "schema": "Standalone service data. No trademark-case dependency; schema details stay private.",
      "structure": "Restricted source reviewed. Grouped file paths and technical findings are not published here.",
      "audit": "Read-only source review and focused offline logic tests completed. Hosted roles, operations and deployment acceptance not verified."
    },
    "followup": {
      "bugs": "Detailed findings are restricted; hosted acceptance pending.",
      "tips": "Keep standalone tax workflows outside the current trademark integration.",
      "checks": "Private documented setup and local logic were checked. No client records, account details or deployment identifiers published."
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
    "audit": "https://github.com/0utLawzz/Doc-Studio-v2/tree/8ebf647c323384f66ff21278abd940aedfc96204",
    "logo": "assets/repo-journal.svg",
    "deploy": null,
    "status": [
      2,
      2,
      1,
      2,
      0
    ],
    "current": "Audit complete",
    "next": "Test offline PDF & auth",
    "detail": {
      "schema": "Active journal and Sheet paths reference client-side Firebase and Google OAuth. A separate checked-in Supabase migration describes a document-workspace model; it is not evidence that this model runs in the current hosted journal app.",
      "structure": "FolioParse OCR, journal imports and publication tools are visible in source. Current docs describe two different product boundaries; confirm the intended hosted target before connecting systems.",
      "audit": "Four of four expected offline OCR assets are present. No build, OCR runtime, authentication or live sync executed during this audit. Bun lockfile present while README describes npm; align them before claiming a reproducible build."
    },
    "file_groups": [
      [
        "Journal input and OCR",
        "src/components/FolioParsePanel.tsx; src/lib/folioparse/offlineExtractor.ts; public/ocr/",
        "PDF/image extraction and local OCR assets"
      ],
      [
        "Matching and review",
        "src/lib/journal/engine.ts; src/components/ReviewQueueView.tsx",
        "Match evidence and queue staff review"
      ],
      [
        "Case and Sheet sync",
        "src/components/DatabaseView.tsx; src/lib/google/googleSheetsClient.ts; src/lib/firebase/firestoreSync.ts",
        "Case worksheet and workspace sync paths"
      ],
      [
        "Publication documents",
        "src/components/Journal909GeneratorView.tsx; src/lib/journal/pdfGenerator.ts",
        "Publication output and format presets"
      ],
      [
        "Security and architecture",
        "firestore.rules; supabase/migrations/0001_initial_schema.sql; AGENTS.md",
        "Distinguish runtime path, schema reference and instructions"
      ]
    ],
    "followup": {
      "bugs": "README and agent guidance describe different product boundaries. The main app documents a journal and case monitor whereas the agent instructions describe a standalone document studio; the Supabase migration is not runtime proof.",
      "tips": "Align README, agent instructions and deployment with the actual product. Test OCR on one synthetic PDF with the network disabled, then test private sync and access separately in a nonproduction workspace. Keep journal matching distinct from filing status.",
      "checks": "249 tracked files. 7/11 checklist categories present: README, About, installation, lockfile, agent guidance, security and contributors. No tracked CI, standalone ADR, distinct maintainer memory or verified deployment guide found. No relative links in checked core docs; GitHub-generated social card observed. Four of four expected offline OCR assets are present. No build, OCR runtime, authentication or live sync executed during this audit. Bun lockfile present while README describes npm; align them before claiming a reproducible build.",
      "pin": "8ebf647c323384f66ff21278abd940aedfc96204",
      "branch": "main",
      "contributors": [
        [
          "net1o",
          355944358
        ]
      ]
    }
  }
};
