---
id: obj-lb-playbook.rename
kind: action
thing: obj-lb-playbook
verb: domain
title: Rename a playbook
feature: feat.playbooks-build.scope.rename
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.rename-playbook-dialog.rename, screen.rename-playbook-dialog.name, screen.rename-playbook-dialog.undo, screen.playbook-artifact.name, screen.playbook-artifact.rename, screen.playbook-view.title]
started_by: []
touches: []
writes_fields: [obj-lb-playbook.f.name, obj-lb-playbook.f.updated-at]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Rename a playbook

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-rename.md](../../answers/obj-lb-playbook-rename.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A playbook is renamed in the Rename dialog from the list's row menu, in the name in the playbook's
header (Rename in the title menu puts the cursor there), or in the title on the sheet. Each writes
the name and the last change.

Each of them sends the name to `LB | playbook.edit` (op `rename`), which trims the name, writes it alone
with the last change, and refuses anyone but the owner, an archived playbook and a blank name, writing nothing
(obj-lb-playbook.r.every-write-checks-the-editor).

The controls treat an emptied name in different ways today, and the PM has not chosen one
(obj-lb-playbook.rename.r.a-blank-name). The agent finds a published playbook by its current name,
so renaming one renames it for the agent at once
(obj-lb-playbook.r.the-agent-reads-the-current-name-and-description).

## 2. Rules

#### obj-lb-playbook.rename.r.rename-writes-the-name · Rename writes the new name and the last change, and nothing else
**When** an editor renames a playbook, **the system shall** write the new name, with spaces at the ends taken off, and stamp the last change, and keep every other field as it is stored at that moment.

```rule
id: obj-lb-playbook.rename.r.rename-writes-the-name
ears: event
uses: [obj-lb-playbook.f.name, obj-lb-playbook.c.may-edit]
cases: []
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: today
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.rename.x.ana-renames-from-the-list, obj-lb-playbook.rename.x.the-agent-renamed-it-meanwhile]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/playbookRowDialogs.tsx "await edit({ playbook_key: row.playbook_key, op: 'rename', name: to })"
  - fe:data/playbooks.ts "...(now.name !== was.name ? { name: now.name } : {}),"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "pbUpdates << set('name', str(v('name')))"
```

The header's name field also folds runs of spaces into one
(fe:clavia/artifact/viewers/PlaybookArtifact.tsx "replace(/\s+/g, ' ').trim()"). The sheet's title
saves 700 ms after typing stops, like any sheet edit (obj-lb-playbook-clause.r.typing-saves-after-700-ms).

#### obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing · Rename with the same name writes nothing
**If** the new name is the same as the stored one, **then the system shall** write nothing; the dialog's Rename stays greyed until the name is new.

```rule
id: obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing
ears: unwanted
uses: [obj-lb-playbook.f.name]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.rename.x.the-same-name]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/playbookRowDialogs.tsx "const can = !!typed && typed !== was && !busy"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "Nothing to change; nothing was written."
```

#### obj-lb-playbook.rename.r.a-blank-name · An emptied name keeps the old name, everywhere
**If** a person empties the name and confirms, in any rename control, **then the system shall** keep the old name and write nothing.

```rule
id: obj-lb-playbook.rename.r.a-blank-name
ears: unwanted
uses: [obj-lb-playbook.f.name]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-rename-blank]
examples: [obj-lb-playbook.rename.x.the-sheet-title-is-emptied]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const name = keep && next && !untouched ? next : was.current"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "A playbook needs a name; the old name was kept. Nothing was written."
```

The dialog and the header keep the old name. The sheet's title used to save the empty name
(f.playbook-sheet-saves-an-empty-title); it now carries the name it had when the field was
entered while it is empty, so nothing is written
(fe:clavia/playbooks/playbookModel.ts "return typed.trim() || was"). A new playbook may still start
with no name (obj-lb-playbook.create).

#### obj-lb-playbook.rename.r.how-a-live-name-is-compared · Two published names are the same when they match with case and outer spaces ignored
**If** a published playbook is renamed to a name another published playbook has, comparing the two with case and spaces at the ends ignored, **then the system shall** refuse it, as obj-lb-playbook.r.live-names-are-unique says, keep the old name, and say "Another live playbook already has this name."

```rule
id: obj-lb-playbook.rename.r.how-a-live-name-is-compared
ears: unwanted
uses: [obj-lb-playbook.f.name]
cases: [bad-input]
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-live-name-compare]
examples: [obj-lb-playbook.rename.x.a-taken-live-name]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - pm:answers.md "two live playbooks may not share a name"
```

A draft may take any name; the check comes when it is published. An archived playbook cannot be renamed (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed). The words are the delegated choice; the developers may change them if the meaning stays.

#### obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed · An archived playbook cannot be renamed
**While** a playbook is archived, **the system shall** offer no rename control on it, and turn down a rename that still arrives, keeping its name, with words that point to Restore to drafts.

```rule
id: obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed
ears: state
uses: [obj-lb-playbook.f.status]
cases: [locked]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-archived-name-is-read-only]
examples: [obj-lb-playbook.rename.x.an-archived-one]
proofs: []
sources:
  - pm:answers.md "while a playbook is archived its title and description cannot be changed either; restore it to a draft to change anything"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "This playbook is archived. Restore it to drafts first to change it. Nothing was written."
```

Today Rename and the sheet's title stay open on an archived playbook (f.playbook-archived-name-editable).
The screens now send the rename to `LB | playbook.edit`, which refuses it on the server.

#### obj-lb-playbook.rename.r.the-dialog-offers-undo · The Rename dialog offers Undo, which writes the old name back
**When** a rename from the dialog is written, **the system shall** close the dialog, make the row glow and say "Renamed to “<name>”" with Undo; Undo writes the old name back, and says "The old name could not be put back." when it fails.

```rule
id: obj-lb-playbook.rename.r.the-dialog-offers-undo
ears: event
uses: [obj-lb-playbook.f.name]
cases: []
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.rename.x.ana-renames-from-the-list]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/playbookRowDialogs.tsx "toast(`Renamed to “${typed}”`, {"
  - fe:clavia/playbooks/playbookRowDialogs.tsx "The old name could not be put back."
```

#### obj-lb-playbook.rename.r.a-failed-rename-says-so · A rename that fails keeps the old name and says so
**If** the rename write fails, **then the system shall** keep the stored name and say "Couldn't rename this playbook. Try again." in the dialog, or "Couldn't rename this artifact. Try again." with Retry in the header; in the header it **shall** show the name the records hold, not the one that failed, until a save succeeds, and **when** Retry is pressed it **shall** write the rename once more so the new name lands (dec.2026-11-30.retry-after-a-failed-rename-saves-the-name).

```rule
id: obj-lb-playbook.rename.r.a-failed-rename-says-so
ears: unwanted
uses: []
cases: [call-fails]
states: []
status: decided
decision: dec.2026-11-30.retry-after-a-failed-rename-saves-the-name
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.rename.x.the-network-drops]
proofs: [proof.retry-after-a-failed-rename-saves-the-name]
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - pm:engineering-2026-11-30-lb-1373.md "Retry must save the name"
  - fe:clavia/playbooks/playbookRowDialogs.tsx "Couldn't rename this playbook. Try again."
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Couldn't rename this artifact. Try again."
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (attempt) change((p) => void (p.name = attempt.back))"
```

## 3. Examples

```example
id: obj-lb-playbook.rename.x.ana-renames-from-the-list
rules: [obj-lb-playbook.rename.r.rename-writes-the-name, obj-lb-playbook.rename.r.the-dialog-offers-undo]
case: rename
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "NDA"
when: Ana opens Rename Playbook from its row, types "Mutual NDA " and presses Rename
then:
  - the name is "Mutual NDA", and the row glows
  - "Renamed to “Mutual NDA”" shows with Undo
  - read back: the Playbooks list, read again, shows "Mutual NDA", last updated now
proof: none
```

```example
id: obj-lb-playbook.rename.x.the-same-name
rules: [obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing]
case: bad-input
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "NDA"
when: Ana opens Rename Playbook and leaves the name as "NDA"
then:
  - Rename stays greyed, and nothing is written
proof: none
```

```example
id: obj-lb-playbook.rename.x.the-sheet-title-is-emptied
rules: [obj-lb-playbook.rename.r.a-blank-name]
case: empty-input
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "NDA", open on its sheet
when: Ana deletes every letter of the sheet's title and waits
then:
  - the old name "NDA" is kept, and nothing is written
  - read back: the Playbooks list, read again, still shows "NDA"
proof: none
```

```example
id: obj-lb-playbook.rename.x.a-taken-live-name
rules: [obj-lb-playbook.rename.r.how-a-live-name-is-compared]
case: bad-input
states: [obj-lb-playbook.s.live]
given:
  - two published playbooks exist, "NDA" and Ana's "Vendor MSA"
when: Ana renames "Vendor MSA" to "nda"
then:
  - "nda" counts as "NDA", so the rename is refused, and "Vendor MSA" keeps its name
  - the screen says "Another live playbook already has this name."
proof: none
```

```example
id: obj-lb-playbook.rename.x.an-archived-one
rules: [obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed]
case: locked
states: [obj-lb-playbook.s.archived]
given:
  - Ana's "Vendor MSA" is archived
when: Ana's direct call runs obj-lb-playbook.rename with the name "Old MSA"
then:
  - the call is refused with words that say to restore it to a draft first
  - "Vendor MSA" keeps its name
proof: none
```

```example
id: obj-lb-playbook.rename.x.the-network-drops
rules: [obj-lb-playbook.rename.r.a-failed-rename-says-so]
case: call-fails
states: [obj-lb-playbook.s.draft]
given:
  - Ana renames "NDA" in its header, and the network drops
when: the write fails
then:
  - "Couldn't rename this artifact. Try again." shows with Retry
  - read back: the Playbooks list, read again, still shows "NDA"
proof: none
```

```example
id: obj-lb-playbook.rename.x.the-agent-renamed-it-meanwhile
rules: [obj-lb-playbook.rename.r.rename-writes-the-name]
case: changed-while-open
states: [obj-lb-playbook.s.draft]
given:
  - Ana has "NDA" open on its sheet, and is typing in a clause
when: the agent renames it "NDA (mutual)" from the chat, and Ana's clause edit saves after
then:
  - Ana's save keeps the name "NDA (mutual)", because she did not edit the name
  - read back: the playbook, opened again, is named "NDA (mutual)" and has Ana's clause edit
proof: none
```

## 4. Ripple
None: the name is not a link. Nothing stores a playbook by its name, though the agent finds one by
it (obj-lb-playbook.r.the-agent-reads-the-current-name-and-description).

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4). A review keeps the name in its
pinned version's snapshot.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.rename.k.same-time | same-time | obj-lb-playbook.x.two-renames-the-last-one-stands |
| obj-lb-playbook.rename.k.copy | copy | n/a: a rename never copies; a copy takes "<name> copy" (obj-lb-playbook.lb-playbook-duplicate) |
| obj-lb-playbook.rename.k.outside | outside | n/a: nothing leaves Legal Brain |
| obj-lb-playbook.rename.k.who-may | who-may | obj-lb-playbook.r.every-write-checks-the-editor |
| obj-lb-playbook.rename.k.time | time | n/a: the dialog and the header write at once; the sheet's 700 ms is obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook.rename.k.changed-while-open | changed-while-open | obj-lb-playbook.rename.x.the-agent-renamed-it-meanwhile |
| obj-lb-playbook.rename.k.empty-input | empty-input | obj-lb-playbook.rename.r.a-blank-name |
| obj-lb-playbook.rename.k.deleted-link | deleted-link | obj-lb-playbook.rename.r.a-failed-rename-says-so |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.rename.t.name-taken | screen.rename-playbook-dialog.rename | Another live playbook already has this name. (not built) | today no rename is refused for a taken name, so nothing is said | obj-lb-playbook.rename.r.how-a-live-name-is-compared | no |
| obj-lb-playbook.rename.t.renamed | screen.rename-playbook-dialog.rename | Renamed to “<name>” | the name is written, and Undo writes the old one back | obj-lb-playbook.rename.r.the-dialog-offers-undo | yes |
| obj-lb-playbook.rename.t.header-saving | screen.playbook-artifact.name | Saving… while the rename writes, then the new name, with no Renamed | the header's own write mark stands for a rename as it does for every other save of the playbook, so a second word for the rename alone would say the same thing twice on one control (dec.2026-12-02.the-playbooks-header-keeps-its-own-rename-way, dec.2026-11-02.who-may-see-and-change-a-playbook) | obj-lb-playbook.rename.r.rename-writes-the-name | n/a: no code yet |
| obj-lb-playbook.rename.t.failed-header | screen.playbook-artifact.name | Couldn't rename this artifact. Try again. | the word is artifact, while the dialog says playbook for the same failure | obj-lb-playbook.rename.r.a-failed-rename-says-so | no |
| obj-lb-playbook.rename.t.list-item | screen.rename-playbook-dialog.rename | Rename (the list's row menu) | opens the Rename dialog; on the row for the owner and for a Legal Admin on any row (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, dec.2026-11-19.side-and-level-roles-given-by-six-teams), and not on an archived playbook | obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | yes |

## 8. Open questions

```question
id: q.obj-lb-playbook-rename-blank
blocks: [obj-lb-playbook.rename.r.a-blank-name]
ask: The three rename controls treat an emptied name three ways: the dialog holds it back, the header keeps the old name, and the sheet saves it empty. Which way for all three?
options: [keep the old name when the new one is empty, everywhere (recommended); let an empty name save everywhere, shown as Untitled playbook]
recommended: keep the old name when the new one is empty, everywhere (recommended)
default_if_no_answer: keep the old name when the new one is empty, everywhere (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-live-name-compare
blocks: [obj-lb-playbook.rename.r.how-a-live-name-is-compared]
ask: Two published playbooks may not share a name. Do "NDA" and "nda", or "NDA" and "NDA " with a space, count as the same name? The agent's lookup matches the exact text.
options: [the same when they match with case and spaces at the ends ignored (recommended); the same only when the text is exactly equal]
recommended: the same when they match with case and spaces at the ends ignored (recommended)
default_if_no_answer: the same when they match with case and spaces at the ends ignored (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
