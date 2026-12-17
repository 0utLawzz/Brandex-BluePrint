# Repository audit method

One audit per repository. Record repository, branch, exact commit, date, purpose, owned data, inputs/outputs, integrations, relevant files and rules, deployed vs documented behavior, tests actually run, overlap, risk/side effects, and unresolved decisions. Mark claims as owner-stated, documented, code-inspected, tested, or unverified in production. Inventory is not an audit. Never record keys, production config values, private client files or credentials. Use synthetic cases in examples. For overlap, compare on the same inputs and leave final business selection to the owner.

## Reports

- [Drive Parser: folder identity and a confirmed parsing gap](brandex-drive-parser.md)
