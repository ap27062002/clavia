---
id: legal-template.open-in-editor
kind: action
thing: legal-template
verb: domain
title: Open a template in Word or Google Docs
feature: feat.templates-library.scope.the-stored-record
who_may: [actor.legal-admin]
started_from: [screen.templates-list.open-in-word]
started_by: []
touches: []
writes_fields: [legal-template.f.editor-file, legal-intake-settings.f.template-library-folder]
writes_history: []
edits_kinds: [kind.legal-template-editor]
reads: [legal-intake-settings]
status: draft
old_ids: []
---

# Open a template in Word or Google Docs

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-open-in-editor.md](../../answers/legal-template-open-in-editor.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). Pressing Open in Word, or Open in Google Docs, on a template
is a legal admin's own control. The workspace's one shared Templates folder gets made the first
time anybody opens any template in an editor at all; the template's own file gets made inside it
the first time that particular template is opened; and the caller lands in it, in a new browser
tab, either way. A second admin opening the same
template reuses the same file — the same shape [legal-document.open-in-editor](../legal-document/open-in-editor.md)
already has, one level up: a shared library folder standing in for a per-request one, because a
template has no request to group under.

## 2. Rules

#### legal-template.open-in-editor.r.the-library-folder-is-made-once · The shared library folder is made once and reused by every template
**When** a template is opened in an editor and the workspace has no `template-library-folder` yet, **the system shall** create one — on the workspace's connected SharePoint site, or its connected Google shared drive — and **shall** store it on the settings row, so every later template opened reuses the same folder.

```rule
id: legal-template.open-in-editor.r.the-library-folder-is-made-once
ears: event
uses: [legal-intake-settings.f.template-library-folder]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder
questions: []
examples: [legal-template.open-in-editor.x.first-open-makes-the-folder]
proofs: []
sources:
  - pm:answers.md "one shared library folder, one file per template"
```

#### legal-template.open-in-editor.r.a-templates-file-is-made-once · A template's editor file is made once and reused after
**When** a template is opened in an editor and it has no `editor-file` yet, **the system shall** create one inside the library folder, from the template's current version, and **shall** reuse the same file on every later open.

```rule
id: legal-template.open-in-editor.r.a-templates-file-is-made-once
ears: event
uses: [legal-template.f.editor-file]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder
questions: []
examples: [legal-template.open-in-editor.x.second-open-joins-the-first]
proofs: []
sources:
  - pm:answers.md "one shared library folder, one file per template"
```

#### legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download · With no editor connected, Open in Word falls back to a download
**When** the workspace has connected neither SharePoint nor Google Docs, **the system shall** run the template's own download in its place, the same fallback [legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download](../legal-document/open-in-editor.md) already takes.

```rule
id: legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder
questions: []
examples: [legal-template.open-in-editor.x.no-editor-connected-falls-back-to-download]
proofs: []
sources:
  - pm:answers.md "one shared library folder, one file per template"
```

#### legal-template.open-in-editor.r.who-may · Only a legal admin may open a template in an editor
**The system shall** offer Open in Word or Open in Google Docs to a legal admin only, the same role [create](create.md) and [update](update.md) are gated to.

```rule
id: legal-template.open-in-editor.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.legal-template-is-the-library
questions: [q.legal-template-create-who-else-may]
examples: [legal-template.open-in-editor.x.a-lawyer-does-not-see-the-control]
proofs: []
sources:
  - pm:answers.md "a legal admin approves a template by making it live"
```

## 3. Examples

```example
id: legal-template.open-in-editor.x.first-open-makes-the-folder
rules: [legal-template.open-in-editor.r.the-library-folder-is-made-once]
case: n/a: an always-true rule, not a case
states: []
given:
  - no template has ever been opened in an editor on this workspace
when: Grace presses Open in Word on "Mutual NDA v2"
then:
  - a SharePoint folder is made for the whole Templates library and stored on the settings row
  - a file for "Mutual NDA v2" is made inside that folder, from its current version
proof: none
```

```example
id: legal-template.open-in-editor.x.second-open-joins-the-first
rules: [legal-template.open-in-editor.r.a-templates-file-is-made-once]
case: same-time
states: []
given:
  - Grace already has "Mutual NDA v2" open in Word, inside the library folder
when: Tom, also a legal admin, presses Open in Word on the same template
then:
  - Tom opens the same file Grace has open, not a second copy
  - read back: reopening the library folder in SharePoint afterward still shows exactly one file for "Mutual NDA v2", open to both Grace and Tom
proof: none
```

```example
id: legal-template.open-in-editor.x.no-editor-connected-falls-back-to-download
rules: [legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download]
case: outside
states: []
given:
  - the workspace has connected neither SharePoint nor Google Docs in Settings › Connectors
when: Grace presses Open in Word on "Mutual NDA v2"
then:
  - the control downloads a .doc copy instead, exactly as it does today
  - no library folder and no editor-file are made, because there is nowhere to put either one
  - read back: reopening the template afterward still shows no editor-file and no library folder on it, and the download the browser kept is a plain, unsynced copy
proof: none
```

```example
id: legal-template.open-in-editor.x.a-lawyer-does-not-see-the-control
rules: [legal-template.open-in-editor.r.who-may]
case: who-may
states: []
given:
  - Ana is a lawyer, not a legal admin
when: Ana opens a template's own screen
then:
  - she can read the template, but sees no Open in Word or Open in Google Docs control on it
proof: none
```

## 4. Ripple
None: this action touches no link of the template's own. The settings row gains a library folder
if it did not have one; that is a field write on legal-intake-settings, not a link.

## 5. People part way through
This page owns no wait state of its own, yet still steps a kind — `kind.legal-template-editor` —
because that kind's own two values each carry an outside effect, the same reasoning
`kind.legal-document-editor` was given.

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.open-in-editor~kind.legal-template-editor.sharepoint | kind.legal-template-editor.sharepoint | n/a: not a wait state | the caller is taken straight into the opened file, in a new tab, with nothing left pending | n/a: see legal-template.open-in-editor.r.a-templates-file-is-made-once | decided | see legal-template.open-in-editor.r.a-templates-file-is-made-once |
| legal-template.open-in-editor~kind.legal-template-editor.google | kind.legal-template-editor.google | n/a: not a wait state | the same — a Google Doc opens in a new tab with nothing left pending | n/a: see legal-template.open-in-editor.r.a-templates-file-is-made-once | decided | see legal-template.open-in-editor.r.a-templates-file-is-made-once |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.open-in-editor.k.same-time | same-time | legal-template.open-in-editor.x.second-open-joins-the-first |
| legal-template.open-in-editor.k.copy | copy | n/a: opening a template creates no copy of the template row; the outside file is the only new thing, and legal-template.f.versions is untouched until somebody reclaims it |
| legal-template.open-in-editor.k.outside | outside | legal-template.open-in-editor.x.no-editor-connected-falls-back-to-download |
| legal-template.open-in-editor.k.who-may | who-may | legal-template.open-in-editor.r.who-may |
| legal-template.open-in-editor.k.time | time | n/a: the open takes effect at once; nothing about it depends on when it happens |
| legal-template.open-in-editor.k.part-done | part-done | q.legal-template-open-in-editor-folder-made-then-file-fails |
| legal-template.open-in-editor.k.call-fails | call-fails | q.legal-template-open-in-editor-folder-made-then-file-fails |
| legal-template.open-in-editor.k.changed-while-open | changed-while-open | n/a: not built yet; the Templates screen's own reload behaviour after a write is not asked here |
| legal-template.open-in-editor.k.input-while-busy | input-while-busy | n/a: the outside case above is a refusal to allow edits inside the editor, not a refusal of the Open control itself |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.open-in-editor.t.menu-item | screen.templates-list.open-in-word | "Open in Word" | not built yet: today it downloads a .doc copy under this same label | legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download | no, not yet — see `ours: no-code-yet` above |

## 8. Open questions

```question
id: q.legal-template-open-in-editor-folder-made-then-file-fails
blocks: [legal-template.open-in-editor.k.part-done]
ask: Opening a template can write two things in one run: the shared library folder, when this is the workspace's first ever template open, and the template's own editor-file. If the folder is made but creating the file inside it then fails, is the half-made folder kept for the next attempt to reuse, or rolled back? legal-document.open-in-editor asked the same question of its own per-request folder and left it to the developers.
options: [keep the folder and retry only the file; the folder is harmless on its own and every later template needs it anyway (recommended); roll back the folder too, so a failed open leaves no trace; the developers' own judgement, the same answer the document side of this question was given]
recommended: keep the folder and retry only the file; the folder is harmless on its own and every later template needs it anyway
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call", the same answer the document side of this question was given. Not the recommended option. This book asserts neither target: whether a half-made folder is kept or rolled back is for whoever writes legal-template.open-in-editor to record from the real write's own behaviour
```
