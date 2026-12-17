const BRANDEX_REPOS = {
  "1": {
    "name": "Brandex Integration Handover",
    "group": "Unified",
    "badge": "Merge test project",
    "role": "Tests how the three main sources fit together.",
    "note": "No production merge or live synchronization claimed.",
    "restricted": false,
    "source": "https://github.com/0utLawzz/Brandex-Integration-Handover",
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
      1,
      0
    ],
    "current": "Finish audit",
    "next": "Verify results",
    "detail": {
      "schema": "Database or data-model review pending. No schema is assumed.",
      "structure": "Folder and file usage review pending.",
      "audit": "No detailed audit recorded. Source review, defensive checks and test outcomes will be added here."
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
    "audit": null,
    "logo": "assets/brandex-logo.jpg",
    "deploy": "https://brandex-client-ledger.vercel.app",
    "status": [
      2,
      0,
      1,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Connected database project verified. Detailed table and field mapping is pending.",
      "structure": "Stage charges, receiving entries and client accounts are identified; runtime file map pending.",
      "audit": "Connector setup checked. Detailed audit and payment-to-case acceptance test pending."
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
    "audit": null,
    "logo": "assets/repo-cms.png",
    "deploy": "https://brandexsheet.vercel.app",
    "status": [
      2,
      0,
      1,
      0,
      0
    ],
    "current": "Map files & schema",
    "next": "Verify setup",
    "detail": {
      "schema": "Supabase is documented. The production project ID and schema were not confirmed from the connected account.",
      "structure": "Case records and stage rules are documented. Runtime file map pending.",
      "audit": "The production hostname is documented. Detailed audit and integration acceptance test pending."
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
