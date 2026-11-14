---
id: proof-review.feat.repository-details.round-1
kind: proof-review
slice: feat.repository-details
reviewed_by: proof-reviewer-LB-754-highlight (fresh agent, sonnet, wrote no row and will build nothing in this feature)
round: 1
status: done
---

# Proof review: feat.repository-details, round 1

Scope of this round: the 2 rules `legal-repository-field.r.a-click-highlights-the-source-passage`
and `legal-repository-field.r.an-edited-value-highlights-only-while-close`, and their 3 proof rows
for slice.legal-repository-field-highlight — the sentence now also clears the highlight when the
open document changes by any means (switcher, Back/Forward, leaving the page and returning), and
a `.doc` document's click shows a notification instead of doing nothing silently. The writer went
through several informal fix passes with fresh cold reviewers before this file was written down;
this round records the rows in their final, clean state.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules checked against their row | 2 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-highlight-on-click-and-after-edit | (a) exact-match build (`value === read`) instead of the real server `closeTo`; (b) a plain word-count-changed cutoff; (c) a word-fraction (~70% word-for-word) cutoff; (d) a raw-character-edit-distance cutoff with one fixed constant, ignoring string length | 7 fields are seeded across the full range: Liability cap (unedited, control), Payment terms (~0% similar), Governing law (1-word typo, ~90%+ similar), Notice period (12 words, 3 changed, ~75% word-for-word), Renewal clause (12 words, 4 changed, ~67% word-for-word), Payment method (3 words, 2 changed, ~33% similar), Confidentiality period (8 words, 4 each off by one letter — 50% word-for-word match, but only 4 characters different end to end). Checked the real shipped `closeTo` formula (normalise, then equal / contains / Levenshtein ≤ max(2, 20% of the longer length)) against all 7: every row's claimed outcome matches it exactly, and Confidentiality period in particular defeats any word-fraction or word-count-cutoff guess (50% word match, yet correctly highlights because the character-level edit is tiny), while Renewal clause and Payment method (same or fewer raw word/character changes in some comparisons) correctly do not highlight | no — each of the 4 wrong builds tried is caught by at least one of the 7 planted values | pass |
| proof.repository-details-highlight-clears-on-document-change | a build that resets the highlight only on the switcher's own click handler, or only via a route that happens to remount, rather than on the document itself changing by any means | the row clicks "Term" on the second document (Harbor NDA) before every departure, so a highlight genuinely exists each time it is put at risk: picking it from the switcher, Back, Forward, and Escape-then-reopening-the-same-document-from-the-list all get their own explicit "no highlight" check, each directly against a highlight that was showing immediately before that departure | no — every one of the four distinct ways of reaching/leaving Harbor NDA is checked, and the code's own remount-on-`documentId` mechanism (confirmed in `RepositoryDocumentPage.tsx`) covers all of them generically | pass |
| proof.repository-details-highlight-doc-file-kind-note | a build that only ever shows `DownloadCard`'s own pre-existing static note, with no new, click-tied text; a build that gates the new note on the clicked field's `highlight` flag | the row checks no notification carries the exact new words before any click, then checks that exact text appears fresh after each of two clicks — one on a field with `highlight: true`, one with `highlight: false` — so a build that never fires the new text, or fires it only when `highlight` happens to be true, is caught either way; confirmed in code that the new text comes only from a `toast(...)` call keyed on file format alone, separate from `DownloadCard`'s own different, static text | no | pass |

## 3. Findings
None. No wrong build tried against any of the 3 rows passed; no row leaves out a part of its rule's sentence, its registered examples, or the new chg.md wording it must additionally prove.

The `screen.repository-details` / `normal` states-table row in `prd/proofs.md` lists all 3 proof
ids. No finding there.
