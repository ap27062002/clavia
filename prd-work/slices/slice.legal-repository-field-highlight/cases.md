---
id: cases.legal-repository-field-highlight
kind: cases
slice: slice.legal-repository-field-highlight
change: chg.2026-11-14.legal-repository-field-highlight
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.legal-repository-field-highlight

## 1. What changes
target text kept; the code must follow it (gap rows missing-screen-control:screen.repository-details.custom-field)

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| screen.repository-details.custom-field.k.switch-document | other | none | none | clear | hp.sticky-highlight-across-switch: `hlKey` is page-level React state with no reset tied to which document is open, and the route `/repository/:documentId` is not remounted on a param change; opening a second document through the in-page switcher while a field is highlighted can show that highlight on the new document's own data, with no click at all in the new document, when the new document happens to reuse the same custom-field key. The rule's own reset triggers ("another custom field is clicked or the page is left") do not say whether a document switch through the in-page switcher counts as "the page is left"; the code is silent, so the answer must be asked, not assumed. Decided: dec.2026-11-14.legal-repository-field-highlight-clears-on-switch. | q.legal-repository-field-highlight-clears-on-switch | two-way | fe:clavia/repository/RepositoryDocumentPage.tsx "const [hlKey, setHlKey] = useState<string \| null>(null)" |
| screen.repository-details.custom-field.k.doc-file-kind | other | none | none | keep | hp.doc-format-never-highlights: a `.doc` file (one of the three accepted Repository file kinds today, `legal-repository-import.c.accepted-type`) maps in `FileViewer` to kind `office`, a hard-coded download-only floor with no `highlightText` wiring at all; a `.doc` document's custom fields can have `highlight: true` and a `sourceSentence` exactly like a `.pdf` or `.docx` one, but clicking any of them does nothing — no error, no note that the format is the reason. The rule names no file-format exception, and the code does not settle whether this is acceptable, so the answer must be asked, not assumed. Decided: dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note. | q.legal-repository-field-highlight-doc-file-kind | two-way | fe:components/FileViewer.tsx "doc: 'office'," |

## 8. Questions
```question
id: q.legal-repository-field-highlight-clears-on-switch
blocks: [screen.repository-details.custom-field.k.switch-document]
ask: A custom field's highlight is meant to stay "until another custom field is clicked or the page is left." Opening a different document through the in-page switcher is neither event in the code today (the page stays mounted; only the open document changes) — if the new document happens to have a custom field with the same key as the one highlighted before, it shows highlighted on the new document's own data with no click there. Should opening a document through the switcher count as "the page is left," clearing any highlight?
options: [yes: clear the highlight (and any stale "selected field" look) the moment a different document is opened through the switcher, the same as leaving the page; no: leave today's behaviour — the highlight only resets on an actual click, so it can carry over by coincidence when two documents share a field key]
recommended: yes: clear the highlight (and any stale "selected field" look) the moment a different document is opened through the switcher, the same as leaving the page
default_if_no_answer: yes: clear the highlight (and any stale "selected field" look) the moment a different document is opened through the switcher, the same as leaving the page
door: two-way
level: edge
who: [engineering]
status: answered
answer: yes: clear the highlight (and any stale "selected field" look) the moment the open document changes, by any means — the in-page switcher, the browser's Back/Forward buttons, or any other navigation to a different document — the same as leaving the page (dec.2026-11-14.legal-repository-field-highlight-clears-on-switch)
```

```question
id: q.legal-repository-field-highlight-doc-file-kind
blocks: [screen.repository-details.custom-field.k.doc-file-kind]
ask: A `.doc` document's custom fields can carry a highlight the same as a `.pdf` or `.docx` document's, but the viewer never renders `.doc` with a text layer — only a plain download card, the same floor every unsupported format gets. Clicking a `.doc` document's custom field today does nothing, with no message. Is that silent no-op acceptable for this slice, or must the click at least say why nothing highlighted?
options: [accept the silent no-op: a `.doc` document already shows only a download card for every other purpose, and nothing about this slice's build changes that; add a one-line note on click ("Preview isn't available for this file, so nothing can be highlighted") when the field's document has no text-layer viewer, so the click is not silently inert]
recommended: add a one-line note on click ("Preview isn't available for this file, so nothing can be highlighted") when the field's document has no text-layer viewer, so the click is not silently inert
default_if_no_answer: add a one-line note on click ("Preview isn't available for this file, so nothing can be highlighted") when the field's document has no text-layer viewer, so the click is not silently inert
door: two-way
level: edge
who: [engineering, product]
status: answered
answer: add a one-line note on click ("Preview isn't available for this file, so nothing can be highlighted") when the field's document has no text-layer viewer, so the click is not silently inert (dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note)
```
