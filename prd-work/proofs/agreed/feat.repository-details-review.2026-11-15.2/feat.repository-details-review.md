---
id: proof-review.feat.repository-details.round-1
kind: proof-review
slice: feat.repository-details
reviewed_by: proof-reviewer-LB-754-highlight-reword (fresh agent, sonnet, wrote no row and will build nothing in this feature)
round: 1
status: done
---

# Proof review: feat.repository-details, round 1

Scope: after the first agree, `chg.md`'s sentence for `legal-repository-field.r.a-click-highlights-the-source-passage`
was trimmed for brevity (to stop an unrelated K42 book-prose-duplication lint hit against
`dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note.md`'s own hard-wrapped proof
text), which made the 3 proof rows stale again (P24) with no change to the rows themselves. This
round confirms the trim changed no testable meaning, so the rows still hold without edits.

Old wording: "...A `.doc` document (which the viewer only ever shows as a download card, with no
text layer to highlight), clicking a custom field shows a one-line note instead — "Preview isn't
available for this file, so nothing can be highlighted" — rather than doing nothing silently
(dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note)."
New wording (now in the book and in chg.md section 3): "A `.doc` document's own download card has
nothing to highlight, so a click there says "Preview isn't available for this file, so nothing can
be highlighted" (dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note)."
Same trigger, same exact note text, same decision cited; only a restated parenthetical and a
redundant contrast clause were dropped — nothing a proof needs to show shifted.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 1 (the one the reword touches; the other 2 are untouched by the trim and were already reviewed clean) |
| rules checked against their row | 1 (the reworded clause of legal-repository-field.r.a-click-highlights-the-source-passage) |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-highlight-doc-file-kind-note | a build that gates the toast on the clicked field's own `highlight` flag instead of the document's file format | the row clicks a `highlight: true` field and a `highlight: false` field in turn, both on the same `.doc` document, and expects the identical note on both | no — the "Governing law" (highlight false) click's own expected note catches a highlight-gated build | pass |
| proof.repository-details-highlight-on-click-and-after-edit | not re-tried this round: untouched by the reworded clause, which only ever appends a parenthetical after this rule's own sentence; already reviewed clean in the prior agreed round | the row's own setup (7 edited/unedited custom fields spanning the similarity line, already walked against the real `closeTo` formula in the prior round) is unchanged by the trim, so it still forces the same conditions it did before | pass |
| proof.repository-details-highlight-clears-on-document-change | not re-tried this round: untouched by the reworded clause; already reviewed clean in the prior agreed round | the row's own setup (clicking "Term" on the second document before every departure — switcher, Back, Forward, Escape-and-reopen) is unchanged by the trim, so it still forces the same conditions it did before | pass |

## 3. Findings
None. The reword is a pure restructuring with no dropped or added claim: the trigger, the exact
note text, and the decision cited are all unchanged; only a restated explanation and a redundant
contrast were trimmed. All 3 rows still fully prove their rules.
