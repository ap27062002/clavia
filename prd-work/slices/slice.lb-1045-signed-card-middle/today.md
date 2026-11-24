---
slice: slice.lb-1045-signed-card-middle
kind: today
from: bug
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: hand-written with the PR, LB-1045
made_at: 2026-11-24T00:00:00Z
status: draft
slice_kind: bug
bug_class: code error
book_change: none
---

# Today: the signed card sits in the top half of the document panel

Read on origin/main (99103c682). Atlas LB-1045 (e_ed2119eb954f4cf28b120143), under LB-270 (Intake QA).

## 1. The ask

Hitansh Chandra, Atlas LB-1045: "Currently the Signed and filled modal comes at the upper half of
the grey area, we need to bring it to the centre". The screenshot shows RQ-1824's One-way NDA v2,
with the "Signed and filed" card near the top of the document panel.

## 2. Rows it touches

| id | page | role | why |
|---|---|---|---|
| legal-document.r.a-signed-document-shows-a-card-not-a-preview | part-4-requests/legal-document/00-about.md | reads | the card this bug moves; the rule says the card shows "in the document panel in place of the preview" and says nothing of where in the panel, so no rule text changes |

## 3. Code read

| file | read | what it does here |
|---|---|---|
| fe:clavia/clavia.css | yes | `.rqp-signed-card` and `.rqp-scroll`, the card and the panel it sits in |
| fe:clavia/intake/SignedDocumentCard.tsx | yes | `SignedDocumentPanel`: the card, or the filing working card (`.rqart-wc`) in its place |
| fe:clavia/intake/VersionDocxView.tsx | yes | returns `SignedDocumentPanel` straight into the panel, with nothing around it |
| fe:clavia/intake/RequestPage.tsx | yes | `.rqp-docbody > .rqp-scroll`, the panel the view is drawn in |
| prototype/handoff/signed-state/SignedDocumentState.html | yes | the design: the card in the middle of the panel |

## 4. What the code does now

| id | claim | source | agree |
|---|---|---|---|
| t.01 | The card is set in the middle across but not down: a fixed 48px gap above it, and the rest of the panel below | fe:clavia/clavia.css ".rqp-signed-card { width: min(100%, 420px); margin: 48px auto;" | no |
| t.02 | The panel is a plain block that scrolls, so an auto margin above and below does nothing | fe:clavia/clavia.css ".rqp-scroll { flex: 1; min-height: 0; overflow-y: auto; padding: 24px 28px 40px; }" | no |
| t.03 | The design draws the card in the middle of the panel, both ways | proto:handoff/signed-state/SignedDocumentState.html ".rbody{display:grid;place-items:center" | yes |
| t.04 | While the copy is being filed, the working card takes the card's place, also from the top | fe:clavia/clavia.css ".rqart-wc { display: grid; place-items: center; padding: 24px 16px; }" | no |

## 5. Why the book did not catch it

Not a book miss. Where the card sits inside the panel is a screen detail the design handoff gives,
not behaviour; the book points at the handoff. The code read the handoff's width and border but
not its `place-items:center`.
