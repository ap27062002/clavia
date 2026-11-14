---
id: dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note
kind: decision
title: Clicking a custom field on a .doc document says why nothing highlighted, instead of doing nothing silently
status: agreed
---

# Clicking a custom field on a .doc document says why nothing highlighted, instead of doing nothing silently

## 1. Question
A `.doc` document's custom fields can carry a highlight the same as a `.pdf` or `.docx`
document's, but the viewer never renders `.doc` with a text layer — only a plain download card,
the same floor every unsupported format gets. Clicking a `.doc` document's custom field today does
nothing, with no message. Is that silent no-op acceptable for this slice, or must the click at
least say why nothing highlighted?

## 2. Choice

```decision
id: dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note
slice: slice.legal-repository-field-highlight
question: Is a silent no-op acceptable when a Legal user clicks a custom field on a .doc document, or must the click say why nothing highlighted?
options: [accept the silent no-op: a `.doc` document already shows only a download card for every other purpose, and nothing about this slice's build changes that; add a one-line note on click ("Preview isn't available for this file, so nothing can be highlighted") when the field's document has no text-layer viewer, so the click is not silently inert]
chosen: add a one-line note on click ("Preview isn't available for this file, so nothing can be highlighted") when the field's document has no text-layer viewer, so the click is not silently inert
reason: a click with no visible result anywhere on screen reads as broken, not as "nothing to show"; the one-line note tells the Legal user the file, not the field, is why, matching the download card's own existing explanation ("Office formats with no faithful client renderer") instead of adding a second, unexplained kind of nothing
door: two-way
decided_by: make-decisions agent
date: 2026-11-14
answers: [q.legal-repository-field-highlight-doc-file-kind]
cases: [screen.repository-details.custom-field.k.doc-file-kind, hp.doc-file-kind-never-wired-for-highlight]
changes: [screen.repository-details.custom-field]
row_answer: keep
reference: silent: the app has no reference product docs for Repository; the PM team is the reference for a new app, and no PM answer names this exact case
searched: [pm:request-2026-11-12-repository.md, pm:request-2026-11-13-repository-failed-files.md]
read:
- pm:request-2026-11-12-repository.md
- pm:request-2026-11-13-repository-failed-files.md
reference_option: none
door_tests:
- stored data: no, nothing new is stored; the note is drawn, not saved
- people part way: no, a custom field has no part-way state
- deletes data: no, nothing is removed
- sends to real people: no, the note shows only on the one page open to the person who clicked
- money: no, nothing is charged
- law or privacy: no, the note names no personal data, only the file format
- permissions: no, the same people may view and click a custom field
- permanent: yes, a drawn note with no stored field is a UI behaviour the platform can always change later with no stored-data cost
may_change_if: a PM answer later asks for a different wording, or for .doc to get a real text-layer viewer, making the note moot
```

## 3. Why

### 1. Restate the case
A Legal user opens a `.doc` document's Repository details page and clicks a custom field whose
`highlight` is `true` and whose `sourceSentence` is set, exactly as a `.pdf` or `.docx` document's
field would be. Case: `screen.repository-details.custom-field.k.doc-file-kind`; hard part:
`hp.doc-file-kind-never-wired-for-highlight`.

### 2. Who is hurt, and how many
Every Legal user who opens a `.doc` document in the Repository (1 of the 3 accepted file kinds,
`legal-repository-import.c.accepted-type`) and clicks any of its custom fields; unknown: count on
the tenant how many of the Repository's documents are `.doc` rather than `.pdf`/`.docx`, but every
click on every custom field of every `.doc` document is affected, not an edge case within the
format.

### 3. What the reference product does
Silent: no reference product docs for Repository, and no PM answer names a `.doc`-specific
highlight behaviour. The closest decided text is the existing download-card note for every
unsupported-render format, `fe:components/FileViewer.tsx "Office formats with no faithful client
renderer"` — the app already has a convention of naming the reason when a `.doc` file cannot be
shown a normal way.

### 4. What our code does today
fe:components/FileViewer.tsx "doc: 'office'," maps `.doc` to a hard-coded download-only floor with
no `highlightText` wiring; fe:clavia/repository/RepositoryDocumentPage.tsx "highlightText =
hlField?.highlight ? hlField.sourceSentence : ''" passes that text to the viewer on every field
kind alike, with no branch for a file kind that cannot render it. A `.doc` document's field click
sets `hlKey` the same as any other field, but the viewer renders nothing different, so the click is
a true no-op on screen.

### 5. Options
- Accept the silent no-op: nothing changes; a `.doc` document already shows only a download card,
  so a field click there changing nothing is consistent with that floor.
- Add a one-line note on click, drawn near the download card, saying preview is not available so
  nothing can be highlighted.

### 6. Cost to people part way through
n/a: a custom field has no part-way state.

### 7. Data shape and undo
Nothing is stored either way; the note is drawn from the already-known file kind, not saved.
Fully reversible.

### 8. Law and privacy
n/a: the note names only the file format, no personal or private data.

### 9. Pick and why
Picked: add the one-line note. The reference product has no Repository, so the floor is the app's
own existing convention: every other unsupported-format floor in `FileViewer.tsx` already explains
itself ("Office formats with no faithful client renderer"); a click that does nothing, with no such
explanation, is the one remaining silent spot. Pre-mortem: three months from now a Legal user clicks
a `.doc` document's "Term" field expecting the same highlight behaviour they saw on a `.docx`
document, nothing happens, and they file it as a bug. The guard is the note: it tells them, at the
moment they click, that the file format — not a bug — is why.

### 10. Proof that it works
Given a `.doc` document's custom field "Term" has `highlight: true` and a `sourceSentence`
When a Legal user clicks "Term"
Then no passage highlights (there is no text-layer viewer for `.doc`), and a one-line note says
that this file has no preview, which is why nothing is marked (the exact words are on the screen page)
