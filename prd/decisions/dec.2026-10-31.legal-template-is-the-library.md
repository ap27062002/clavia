---
id: dec.2026-10-31.legal-template-is-the-library
kind: decision
title: The stored legal_template object becomes the real template library, not the browser's own list
status: agreed
---

# The stored legal_template object becomes the real template library, not the browser's own list

> **Replaced in part on 2026-11-26 by [dec.2026-11-26.owner-or-legal-admin-publishes](dec.2026-11-26.owner-or-legal-admin-publishes.md).**
> Hitansh Chandra answered "Replace both (Recommended)" for the PM team. What still holds from this page:
> the stored object is the library, and the browser list goes. What ends: a Legal Admin approving a template
> by making it live. The owner or a Legal Admin publishes, with no approval in this version, and Draft,
> Published and Archived with published versions replace the `live` flag. The page is kept as the record.

## 1. Question
Two lists have stood side by side since this book began: the Templates screens, which keep their
own list inside the browser and never touch the store, and `legal_template`, a stored object with
nine columns and three readers that nothing writes. [q.legal-template-who-writes-one](../part-3-templates/legal-template/00-about.md)
asked which one is the real library, was deferred twice — once by the PM on 2026-10-30, once more
after the senior lead's two contradictory answers were resolved back to her deferral under
[dec.2026-10-30.the-senior-lead-is-the-final-word](dec.2026-10-30.the-senior-lead-is-the-final-word.md)
— and has sat unmoved since. Building Open in Word, comment sync and per-template storage for
templates forces the question back open: a SharePoint folder and file need a real row to hang off,
and the browser-only list has none.

## 2. Choice

```decision
id: dec.2026-10-31.legal-template-is-the-library
question: Which list is the real template library — the stored legal_template object, or the Templates screens' own browser list?
options: [the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes (recommended); the browser list stays the library and the stored object goes, with a draft made from whatever the screens hold at the time; both stay, with the stored object as the approved copy drafts read and the screens as a place to draft a new template before it is approved]
chosen: the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes
reason: pm:answers.md "yes — the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes"
door: one-way
decided_by: Apoorva Ankit
date: 2026-10-31
answers: [q.legal-template-who-writes-one]
changes: [legal-template.conflict.screens-read-another-store, legal-template.s.live, legal-template.s.not-live, legal-template.f.live]
may_change_if: the Templates screens' own data shape (field editing, paragraph blocks) turns out not to map cleanly onto the nine stored columns, in which case the object's own schema is revisited rather than this choice. Its approval half has already changed: dec.2026-11-26.owner-or-legal-admin-publishes replaced it on 2026-11-26
```

## 3. Why

**What moves, in plain words.** The browser-only list — `templateStore.ts`'s seed, edited in
memory, per-person and per-device — stops being a thing a person can trust past one tab. The
stored `legal_template` object becomes the one real list: a legal admin creates and edits a
template there, and approves it by setting `live` true. The three existing readers (`Legal Intake |
Create Request`'s standard-template pick, `Legal Document | Add`'s first-draft build, `Legal
Intake | List Templates`) already read this object and need nothing changed about how they read
it — only a writer needs to exist where none did before.

**What this does not yet settle.** This closes the *which list* question. It does not yet say:
who exactly may write a template beyond "a legal admin," what a create/update/approve/delete
action looks like rule by rule, what happens to a template already offered when it is edited
under it, or how a template's own Word file and version history work. Those are
[legal-template.create](../part-3-templates/legal-template/create.md),
[legal-template.update](../part-3-templates/legal-template/update.md) and the Open-in-Word shape,
each a pass of its own, the same way the four document Word-sync actions were written alongside
[dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder](dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder.md)
rather than inside it.

**Why this, and not a dual-list compromise.** The third option — object as approved copy, screens
as a draft-before-approval surface — was on the table and not taken. It would have kept two
places a template's words can live, which is the same shape of problem this decision closes, one
layer down. The PM took the clean cut.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
