---
slice: slice.legal-review-chat-send-from-the-question-page-edge
kind: questions
made_by: make-decisions
date: 2026-12-03
---

# Questions for the person: slice.legal-review-chat-send-from-the-question-page-edge

None: no one-way doors. The slice builds one screen's edge behaviour of the Review Tables feature, whose store
is sample data in the app (the ticket's decision, LB-1985). It stores nothing on the server, sends nothing to a
real person, deletes nothing and changes who may do nothing: the page sits under the app's own `LegalOnly` route,
the same test the Review Tables rail item already uses, and neither that test nor its rule
(legal-review-table.start-from-a-question.r.legal-people-only) is changed.

Its one unsettled point is o.01 (where the draft lives in the browser, and how long it stays). That point is
two-way: the rule the person's own words decided
(legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft) already says what was typed and
unsent is kept as a draft in that browser for that person, and only the store and the key are left to the code.
The Create page already keeps its draft in `window.localStorage` under
`clavia.reviewTables.createDraft.<personId>`, and this slice's decisions-review records the choice to reuse it
(d.same-store-as-create).
