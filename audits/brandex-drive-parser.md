# Brandex Drive Parser audit

Reviewed 17-Dec-2026. Reference snapshot [542f8e7](https://github.com/0utLawzz/Brandex-Drive-Parser/commit/542f8e7650f44a25aab4e7f9f0b9d0256bbbf118); verified source behavior with a small isolated Python test.

- **Role:** Interpret client/case folder names and produce inventory. It is not evidence of legal status or receipt. Legacy and V2 paths should not be assumed identical.
- **Observed behavior:** V2 recognizes a leading client code, e.g. X-096 in the parent. Its case token expects a letter followed by two or three digits, a hyphen, and three digits. A synthetic child `096-048 SAMPLE MARK 123456 C32` therefore has a detectable TM and class but no recognized case reference. A prefixed token `X096-048` matches. Missing TM or class warns rather than invalidating a case whose reference was parsed; missing case reference fails. Legacy exports sort by client code then case number.
- **Recommendation:** Add parent/child reconciliation only after defining what happens when digits disagree, the number appears twice, or two cases match. Preserve leading zeros and existing folder names. Reliably find the case before proposing a rename. This does not require a new cross-system ID.
- **Verification limits:** No fresh inventory of live folders, no planned rename applied, no code changes. Audit next against one X, one A and one N sample and corroborate candidate references with the actual case evidence.

[Tokenizer](https://github.com/0utLawzz/Brandex-Drive-Parser/blob/542f8e7650f44a25aab4e7f9f0b9d0256bbbf118/parser_v2/tokenizer.py) · [Business rules](https://github.com/0utLawzz/Brandex-Drive-Parser/blob/542f8e7650f44a25aab4e7f9f0b9d0256bbbf118/parser_v2/rules.py)
