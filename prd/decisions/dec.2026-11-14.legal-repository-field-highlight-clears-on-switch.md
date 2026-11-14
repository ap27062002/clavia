---
id: dec.2026-11-14.legal-repository-field-highlight-clears-on-switch
kind: decision
title: Opening a different Repository document through the in-page switcher clears any highlight, the same as leaving the page
status: agreed
---

# Opening a different Repository document through the in-page switcher clears any highlight, the same as leaving the page

## 1. Question
A custom field's highlight is meant to stay "until another custom field is clicked or the page is
left." Opening a different document through the in-page switcher is neither event in the code
today (the page stays mounted; only the open document changes) — if the new document happens to
have a custom field with the same key as the one highlighted before, it shows highlighted on the
new document's own data with no click there. Should opening a document through the switcher count
as "the page is left," clearing any highlight?

## 2. Choice

```decision
id: dec.2026-11-14.legal-repository-field-highlight-clears-on-switch
slice: slice.legal-repository-field-highlight
question: Should opening a different document through the in-page switcher count as "the page is left," clearing any highlight?
options: [yes: clear the highlight (and any stale "selected field" look) the moment a different document is opened through the switcher, the same as leaving the page; no: leave today's behaviour — the highlight only resets on an actual click, so it can carry over by coincidence when two documents share a field key]
chosen: yes: clear the highlight (and any stale "selected field" look) the moment a different document is opened through the switcher, the same as leaving the page
reason: "no" can show a highlight on a second document's data with no click there at all, whenever the two documents happen to share a custom-field key (a plausible repeat, for example "Term"); a switch through the in-page switcher is, from the Legal user's own point of view, leaving one document and arriving at another, the same as the app already treats a document or version switch elsewhere (q.legal-document-restart-approval-on-leave: "done editing = when they leave the document (close the pane, switch document or version, leave the page)")
door: two-way
decided_by: make-decisions agent
date: 2026-11-14
answers: [q.legal-repository-field-highlight-clears-on-switch]
cases: [screen.repository-details.custom-field.k.switch-document, hp.highlight-state-not-reset-on-document-switch]
changes: [legal-repository-field.r.a-click-highlights-the-source-passage]
row_answer: clear
rule_text:
- legal-repository-field.r.a-click-highlights-the-source-passage: **When** a Legal user clicks a custom field, **the system shall** highlight, in the document on the right, the passage its value was read from, scroll it into view, and keep the highlight until another custom field is clicked, a different document is opened through the in-page switcher, or the page is left; a Document Field highlights nothing, and no hint line shows under the document.
reference: silent: the app has no reference product docs for Repository; the PM team is the reference for a new app, and no PM answer names this exact case
searched: [pm:request-2026-11-12-repository.md, pm:request-2026-11-13-repository-failed-files.md]
read:
- pm:request-2026-11-12-repository.md
- pm:request-2026-11-13-repository-failed-files.md
reference_option: none
door_tests:
- stored data: no, hlKey is page-level React state, never saved
- people part way: no, a custom field has no part-way state
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the one page open
- money: no, nothing is charged
- law or privacy: no, no personal data is shown differently; the highlight only changes what the one page open shows to the person who clicked
- permissions: no, the same people may view and click a custom field
- permanent: yes, a page-level state reset is a UI behaviour the platform can always change later with no stored-data cost
may_change_if: a PM answer later says a highlight should instead follow the field across a switch (for example to compare the same key on two documents)
```

## 3. Why

### 1. Restate the case
A Legal user, on the Repository details page for document D1, clicks a custom field named "Term"
(highlighting its source passage), then opens document D2 through the in-page switcher without
clicking anything else. D2 also happens to have a custom field named "Term". Case:
`screen.repository-details.custom-field.k.switch-document`; hard part:
`hp.highlight-state-not-reset-on-document-switch`.

### 2. Who is hurt, and how many
Every Legal user who opens the Repository details page and uses the in-page switcher while a field
is highlighted; unknown: count on the tenant, since it depends on how often 2 documents in a row
share a custom-field key, which is common for extracted fields like "Term", "Governing law" or
"Effective date" (at least 1 of a Repository's handful of custom-field keys per document, per
`legal-repository-field/00-about.md`).

### 3. What the reference product does
Silent: Legal Brain has no reference product for the Repository (a new app's PM team is the
reference). No PM answer names this exact case. The closest decided PM answer for the document
pane generally, `q.legal-document-restart-approval-on-leave`, treats "switch document or version"
as one of the events that count as "leaving" the document.

### 4. What our code does today
fe:clavia/repository/RepositoryDocumentPage.tsx "const [hlKey, setHlKey] = useState<string | null>(null)",
set only on a field click; the in-page switcher calls
fe:clavia/repository/RepositoryDocumentPage.tsx "onOpen={(row) => navigate(`/repository/${row.id}`",
and the route element carries no `key` prop, so the component is not remounted and `hlKey` survives
the switch unchanged.

### 5. Options
- Clear the highlight (and any stale "selected field" look) the instant a different document opens
  through the switcher — the Legal user sees a plain, unhighlighted file until they click a field
  on the new document.
- Keep today's behaviour — the highlight only clears on a click; it can show highlighted on the
  new document's own data with no click there, whenever the key matches.

### 6. Cost to people part way through
n/a: a custom field has no part-way state (`legal-repository-field/00-about.md` section 4: "a
custom field has no status").

### 7. Data shape and undo
Nothing is stored either way; `hlKey` is `useState` only. Fully reversible: switching this back is
a one-line code change; nothing stored needs to change.

### 8. Law and privacy
n/a: no personal data is shown differently under either option; the highlight only changes what the
one page open shows to the person who clicked it.

### 9. Pick and why
Picked: clear on switch. The "no" option can show a highlight on a second, unrelated document's
data with no click there at all — the kind of silent, coincidental cross-document state the rule's
plain reading ("until ... the page is left") was clearly trying to avoid. Pre-mortem: three months
from now, a Legal user half-reads a highlighted "Term" passage on document D2, believing it was the
value they just clicked, when in fact they never clicked anything on D2. The guard is this decision:
the switcher clears the highlight, so nothing shows highlighted on a document the user has not
clicked into.

### 10. Proof that it works
Given D1's "Term" field is highlighted, and D2 also has a custom field named "Term"
When the Legal user opens D2 through the in-page switcher, with no further click
Then no custom field on D2 shows highlighted, and the document pane shows no highlight
