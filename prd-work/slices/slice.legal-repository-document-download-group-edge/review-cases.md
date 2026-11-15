---
slice: slice.legal-repository-document-download-group-edge
round: 1
status: done
checked: [legal-repository-document.add~legal-repository-document.l.envelope, legal-repository-document.add~legal-repository-document.history.none, legal-repository-document.download-group.k.zip-name-sanitization]
skill_version: git:3c1df3f5 files:a85c1012
---

# Review: slice.legal-repository-document-download-group-edge

Rows checked: 3 of 3 (all rows cases.md has). One-way rows checked: 0 of 0 (no one-way rows
exist in this cases.md). The script's round-1 sample (every-5th of the 3 non-one-way rows,
number 1 when fewer than 5) is `legal-repository-document.add~legal-repository-document.l.envelope`;
I also checked the history row and the one "other" row so every row in the file is covered.

## Rows checked

1. `legal-repository-document.add~legal-repository-document.l.envelope` (ripple, section 3)
   - "Book says" cell: `keep`. Checked against the book's own decided ripple row at
     `prd/part-6-vault/legal-repository-document/add.md` section 4: `legal-repository-document.add~legal-repository-document.l.envelope | ... | keep | a Clavia document keeps its envelope's id; the envelope is DocuSign's and is not changed | legal-repository-document.add.r.one-document-per-passed-import | decided`.
     Matches. (Not the link's own "if target deleted/archived/merged" cell on
     `00-about.md`, which is a separate, still-`unknown` question
     (`q.legal-document-signing-envelope-is-the-developers-call`) about deleting the
     envelope itself, not about what `add` does — a different grid cell than the one
     this ripple row answers.)
   - Reason: "add is touched only because it writes `legal-repository-document.f.name`,
     which the naming rule reads; the envelope link is untouched by this change." Checked
     against chg.md's rows table and section 3: confirmed `add` is touched solely for
     `legal-repository-document.f.name` (read by the naming rule
     `legal-repository-document.download-group.r.files-in-the-zip-are-named-apart`); nothing
     in the change note touches `f.envelope-id` or `l.envelope`.
   - Given/When/Then tried: a Clavia document added today keeps its envelope id after this
     slice lands — still true, since the slice adds no code path that writes or clears
     `envelopeId`.
   - Door: two-way. Nothing about this row changes stored shape, sends to a real person,
     changes what someone part way through gets, or touches money/law/privacy/permissions.
   - Verdict: holds.

2. `legal-repository-document.add~legal-repository-document.history.none` (history,
   section 6)
   - "Book says" cell: `copies nothing; personal none`. Checked against
     `00-about.md` section 11 ("History rule"), row `legal-repository-document.history.none`:
     "copies fields" = "n/a: no history row is written, so no field is copied into one" (no
     field ids in that cell) → `history_says()` yields exactly "copies nothing; personal
     none". Matches.
   - Reason: "unchanged by this slice; add writes no history row today and this change does
     not add one." Checked against chg.md: the change's rows are the two download-group
     rules and the two document fields they read; nothing in chg.md adds, changes or removes
     a history row or touches `legal-repository-document.history.none`.
   - Given/When/Then tried: a document added after this slice still leaves no history, audit
     or activity row — holds, since nothing in the naming/empty-zip rules writes a record.
   - Door: two-way. No personal field is newly copied, nothing is lost that exists today.
   - Verdict: holds.

3. `legal-repository-document.download-group.k.zip-name-sanitization` (other, section 7)
   - Evidence quote: `base = str(d.name).replaceAll(/[\\\\\\/:*?\"<>\|]/, '-')` from
     `backend/entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json`. Read the file at
     the line this comes from (the Groovy script on node `n_grp`, "The .zip's files, named
     apart"):
     `String ext = str(d.fileFormat) ?: 'pdf', base = str(d.name).replaceAll(/[\\\\\\/:*?\"<>|]/, '-'), fn = base + '.' + ext`
     — the raw JSON quote's `\|` is the markdown table's escaped pipe (a literal `|` inside a
     cell must be written `\|`so the row doesn't break); after that escape is undone it
     matches the code byte for byte. The regex replaces only
     `\ / : * ? " < > |` and nothing else — no trailing-dot/space strip, no length cap. The
     row's claim holds exactly as written.
   - Asked "after the change?": this code is what the naming rule becomes reachable against
     once `slice.legal-repository-document-download-group` wires the ⋯ menu; this slice does
     not touch `n_grp`, so the sanitizer's gap is unchanged by this slice and the row is
     right to leave it as a question rather than assert a decided answer.
   - Given/When/Then tried: a document named "Acme Corp." (trailing full stop) or a
     300-character title — both pass through `replaceAll` untouched, producing a .zip entry
     name Windows cannot create or open on extract. This is exactly the gap the row and its
     question describe; no missed condition found.
   - Should this be `unknown` rather than something more decided? Yes — and it already is:
     answer is `unknown`, with a question in section 8 that has `ask`, two `options`, a
     `recommended`, a `default_if_no_answer` and `door: two-way`, blocking exactly this row.
   - Door: two-way. This is a file-naming convention for a .zip export; it is not stored
     data, not a message to a real person, not money/law/privacy/permissions, and nothing
     about it changes what a person already part way through anything gets.
   - Verdict: holds.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|

No findings. All 3 rows of `cases.md` (there are no one-way rows) were checked: their "book
says" cells match the book, their reasons hold up against the cited code and book rows, a
Given/When/Then was tried against each without turning up a missed condition, and their doors
are correctly two-way. Round 1's required sample (the ripple row, round-1 numbering per
case-reviewer.md step 1) is included in `checked:`, and the slice's one "other" row and its one
history row were checked too.
