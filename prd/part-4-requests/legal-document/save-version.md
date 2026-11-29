---
id: legal-document.save-version
kind: action
thing: legal-document
verb: domain
title: Save a document's live doc as its next version
feature: feat.intake-documents.scope.save-version
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.version-save]
started_by: []
touches: [legal-document.l.request, legal-activity.l.request]
writes_fields: [legal-document.f.versions, legal-document.f.current-version]
writes_history: [kind.legal-activity-ev.version, kind.legal-activity-ev.status, kind.legal-activity-ev.email]
edits_kinds: []
reads: []
status: removed
old_ids: []
---

# Save a document's live doc as its next version

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-save-version.md](../../answers/legal-document-save-version.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Removed on 2026-11-03** (dec.2026-11-03.save-as-version-is-removed): the editor saves as you type, so
Save as Version is no longer in the version menu. Versions come from an upload alone
(legal-document.add); since 2026-11-05 a Word session makes none either
(legal-document.reclaim-as-version.r.a-session-close-makes-no-version). Versions saved before stay. What follows is the action as it was.

A lawyer or a legal admin picks Save as Version in a document's version menu. What they have typed in
place and not yet saved is saved first (legal-document.edit-in-place). Then `Legal Document | Save
Version` freezes the live doc as a new doc version (`POST /api/doc/<id>/versions`), adds it to the
document's versions as the next one, named "Our revision", makes it the current version, and writes one
Version line on the request's Activity. When nothing has changed since the newest version, no version
is made. When an approval was waiting on the version before, the person is then asked whether to ask
the same people again on the new version.

## 2. Rules

#### legal-document.save-version.r.save-as-version-freezes-the-live-doc · Save as Version freezes the live doc as the next version
**When** someone picks Save as Version on a document, **the system shall** first save what was typed in place and not yet saved, and refuse to go on if any of it could not be saved; it **shall** then freeze the live doc as a new doc version, add it to the document's versions as the next one, named "Our revision", by the caller, set it as the current version, and write one Version line on the request's Activity.

```rule
id: legal-document.save-version.r.save-as-version-freezes-the-live-doc
ears: event
uses: [legal-document.f.versions, legal-document.f.current-version, legal-document.f.artifact-id]
cases: [empty-input]
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-03.save-as-version-is-removed
questions: []
examples: [legal-document.save-version.x.ana-saves-v3, legal-document.save-version.x.two-saves-at-once]
proofs: []
sources:
  - pm:answers.md "why is there a save as a version when it is autosaving"
  - pm:answers.md "Save as Version in the version menu freezes it as the next version"
  - be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json "/api/doc/{{ n_chk.outputs.result.artifactId }}/versions"
  - be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json "(agent ? 'Clavia’s edit' : 'Our revision')"
```

#### legal-document.save-version.r.refuses-what-cannot-take-a-version · A document that cannot take a version is refused and nothing is written
**If** the document is gone, deleted, has no live doc, or is out for signature, **then the system shall** refuse with the reason ("no such document", "that document was deleted", "<title> has no text to version (a file, or a comparison)", "<title> is locked while it is out for signature") and write nothing; the version menu does not offer Save as Version on a locked document, a comparison or one with no live doc.

```rule
id: legal-document.save-version.r.refuses-what-cannot-take-a-version
ears: unwanted
uses: [legal-document.f.removed, legal-document.f.artifact-id, legal-document.f.locked]
cases: [outside, deleted-link]
states: [legal-document.s.out-for-signature, legal-document.s.removed]
status: removed
decision: dec.2026-11-03.save-as-version-is-removed
questions: []
examples: [legal-document.save-version.x.a-signed-document-is-not-offered]
proofs: []
sources:
  - pm:answers.md "why is there a save as a version when it is autosaving"
  - be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json "that document was deleted"
  - be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json "is locked while it is out for signature"
```

#### legal-document.save-version.r.a-failed-freeze-writes-nothing · When the freeze fails, nothing is written
**If** the live doc cannot be frozen as a doc version, **then the system shall** answer with the service's error and **shall not** add a version or an Activity line; the screen says "Not saved as a version" with that reason.

```rule
id: legal-document.save-version.r.a-failed-freeze-writes-nothing
ears: unwanted
uses: [legal-document.f.versions]
cases: [call-fails]
states: []
status: removed
decision: dec.2026-11-03.save-as-version-is-removed
questions: []
examples: [legal-document.save-version.x.the-freeze-fails]
proofs: []
sources:
  - pm:answers.md "why is there a save as a version when it is autosaving"
  - be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json "Named?"
```

#### legal-document.save-version.r.who-may · Only the legal side saves a version
**The system shall** offer Save as Version only to a signed-in user whose Legal Brain app role is Legal or Admin. `Legal Document | Save Version` itself does not read the caller's role.

```rule
id: legal-document.save-version.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: removed
decision: dec.2026-11-03.save-as-version-is-removed
questions: []
examples: [legal-document.save-version.x.a-requester-has-no-save-as-version]
proofs: []
sources:
  - pm:answers.md "why is there a save as a version when it is autosaving"
  - pm:answers.md "legal side only: the assignee, the request owner and the legal deal team edit"
```

#### legal-document.save-version.r.the-saved-version-has-no-file · A saved version has no file of its own
**When** a version is saved from the live doc, **the system shall** store it as a doc version with no file, so it is read from the live doc while it is the newest, and an older such version has no Word preview or stored text of its own.

```rule
id: legal-document.save-version.r.the-saved-version-has-no-file
ears: event
uses: [legal-document.f.versions]
cases: []
states: []
status: removed
decision: dec.2026-11-03.save-as-version-is-removed
questions: [q.legal-document-save-version-has-no-file]
examples: [legal-document.save-version.x.ana-saves-v3]
proofs: []
sources:
  - pm:answers.md "why is there a save as a version when it is autosaving"
  - be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_27.json "version.docVersion = num(named.entityVersion) as long"
```

#### legal-document.save-version.r.skips-when-nothing-changed · A save with nothing new is skipped
**If** the live doc's revision is the one the newest version already froze, **then the system shall** make no version and say "Nothing has changed since v<n>, so no new version was made."

```rule
id: legal-document.save-version.r.skips-when-nothing-changed
ears: unwanted
uses: [legal-document.f.versions]
cases: [input-while-busy]
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-03.save-as-version-is-removed
questions: [q.legal-document-save-version-skips-no-change]
examples: [legal-document.save-version.x.saved-twice-with-no-change]
proofs: []
sources:
  - pm:answers.md "why is there a save as a version when it is autosaving"
  - pm:answers.md "If someone saves twice with no change in between >> save be skipped"
```

#### legal-document.save-version.r.asks-to-restart-a-waiting-approval · After the version is saved, the person is asked whether to ask for a waiting approval again
**When** a version is saved and an approval was waiting on the version before it, **the system shall** ask "v<from> was waiting for approval from <names>. You edited the document: ask them again on v<n>?" with Restart approval, which stops the ask on v<from> and asks the same people, level by level and with the same number of days, on v<n>, and Keep it on v<from>, which changes nothing; typing in place never touches an approval.

```rule
id: legal-document.save-version.r.asks-to-restart-a-waiting-approval
ears: event
uses: [legal-document.f.versions]
cases: []
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-03.save-as-version-is-removed
questions: [q.legal-document-edit-restarts-approval]
examples: [legal-document.save-version.x.an-approval-is-asked-again]
proofs: []
sources:
  - pm:answers.md "why is there a save as a version when it is autosaving"
  - pm:answers.md "yes but after the work is done ask the user that they have made a edit do they want to restart the pending approval"
  - be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json "stopped asking for approval of"
```

## 3. Examples

```example
id: legal-document.save-version.x.ana-saves-v3
rules: [legal-document.save-version.r.save-as-version-freezes-the-live-doc, legal-document.save-version.r.the-saved-version-has-no-file]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA on RQ-1750 has v1 and v2, and Ana has typed "three years" into v2 in place
when: Ana opens the version menu and picks Save as Version
then:
  - her last words are saved first, then a toast reads "Saved as v3 of Northwind NDA"
  - the version menu shows v3, Our revision · Latest, by Ana
  - read back: the request's Activity has a line "added v3 of Northwind NDA: Our revision"
proof: none
```

```example
id: legal-document.save-version.x.two-saves-at-once
rules: [legal-document.save-version.r.save-as-version-freezes-the-live-doc]
case: same-time
states: [legal-document.s.live]
given:
  - the Northwind NDA ends at v3, and Ana and Roger both have it open
when: Ana and Roger pick Save as Version at the same moment
then:
  - each press makes one version, one after the other, v4 and v5, numbered from what the document holds when each runs
  - a second press by Ana while hers still runs does nothing
  - read back: the version menu lists v4 and v5, and the thread has two Version lines
proof: none
```

```example
id: legal-document.save-version.x.a-signed-document-is-not-offered
rules: [legal-document.save-version.r.refuses-what-cannot-take-a-version]
case: outside
states: [legal-document.s.signed]
given:
  - the Northwind NDA is signed
when: Ana opens its version menu
then:
  - Save as Version is not in the menu
  - called directly, Legal Document | Save Version answers "Northwind NDA is locked while it is out for signature" and writes nothing
proof: none
```

```example
id: legal-document.save-version.x.the-freeze-fails
rules: [legal-document.save-version.r.a-failed-freeze-writes-nothing]
case: call-fails
states: []
given:
  - the editable-docs service refuses the freeze
when: Ana picks Save as Version
then:
  - a toast reads "Not saved as a version" with the service's reason
  - the version menu still ends at the version it had
proof: none
```

```example
id: legal-document.save-version.x.a-requester-has-no-save-as-version
rules: [legal-document.save-version.r.who-may]
case: who-may
states: []
given:
  - Priya has no Legal or Admin app role
when: Priya opens the Northwind NDA's version menu
then:
  - Save as Version is not in it
proof: none
```

```example
id: legal-document.save-version.x.saved-twice-with-no-change
rules: [legal-document.save-version.r.skips-when-nothing-changed]
case: input-while-busy
states: [legal-document.s.live]
given:
  - Ana has just saved the Northwind NDA as v3, and typed nothing since
when: Ana picks Save as Version again
then:
  - a toast reads "Nothing has changed since v3, so no new version was made."
  - read back: the version menu still ends at v3, and the thread has no second Version line
proof: none
```

```example
id: legal-document.save-version.x.an-approval-is-asked-again
rules: [legal-document.save-version.r.asks-to-restart-a-waiting-approval]
case: n/a: what follows a save when an approval was waiting, not a case
states: [legal-document.s.live]
given:
  - v3 of the Northwind NDA is waiting for approval from Asha
  - Ana edits the payment clause in place
when: Ana picks Save as Version, then Restart approval on the question that follows
then:
  - v4 is saved, and the toast asks "v3 was waiting for approval from Asha. You edited the document: ask them again on v4?"
  - after Restart approval, Asha is asked to approve v4, and the ask on v3 is stopped
  - read back: the thread reads "stopped asking for approval of v3 of Northwind NDA: v4 replaced it" and "asked Asha to approve v4 of Northwind NDA"
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.save-version~legal-document.l.request | legal-document.l.request | keep | the request is not changed; one of its documents gains a version | legal-document.save-version.r.save-as-version-freezes-the-live-doc | decided | see legal-document.save-version.r.save-as-version-freezes-the-live-doc |
| legal-document.save-version~legal-activity.l.request | legal-activity.l.request | keep | the request keeps its thread and gains one Version line; a refused save writes no line | legal-document.save-version.r.save-as-version-freezes-the-live-doc | decided | see legal-document.save-version.r.save-as-version-freezes-the-live-doc |

## 5. People part way through
None: saving a version puts nobody into a wait by itself. Approvers waiting on the version before stay
asked on it unless the person picks Restart approval, which stops that ask and asks them again on the new
version (legal-document.save-version.r.asks-to-restart-a-waiting-approval). A document out for signature
cannot take a version (legal-document.save-version.r.refuses-what-cannot-take-a-version).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.save-version.k.same-time | same-time | legal-document.save-version.x.two-saves-at-once |
| legal-document.save-version.k.copy | copy | n/a: a version is never copied; the doc version is a frozen copy the service keeps, not a new document |
| legal-document.save-version.k.outside | outside | legal-document.save-version.x.a-signed-document-is-not-offered |
| legal-document.save-version.k.who-may | who-may | legal-document.save-version.r.who-may |
| legal-document.save-version.k.time | time | n/a: the version is written at once |
| legal-document.save-version.k.empty-input | empty-input | n/a: it takes no input from the person; with no name given the version is named "Our revision" (legal-document.save-version.r.save-as-version-freezes-the-live-doc) |
| legal-document.save-version.k.deleted-link | deleted-link | legal-document.save-version.r.refuses-what-cannot-take-a-version |
| legal-document.save-version.k.part-done | part-done | n/a: the doc version is frozen before the row is written; if the row write then fails, the service holds a doc version no row names, which the next save does not reuse |
| legal-document.save-version.k.call-fails | call-fails | legal-document.save-version.x.the-freeze-fails |
| legal-document.save-version.k.changed-while-open | changed-while-open | n/a: the documents and Activity are read again after the save, so the open page shows the new version |
| legal-document.save-version.k.input-while-busy | input-while-busy | legal-document.save-version.r.skips-when-nothing-changed |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.save-version.t.menu-item | screen.request-page.version-save | Save as Version | saves what was typed, then adds the next version and an Activity line | legal-document.save-version.r.save-as-version-freezes-the-live-doc | yes |
| legal-document.save-version.t.done | screen.request-page.version-save | "Saved as v<n> of <title>" | the version was added | legal-document.save-version.r.save-as-version-freezes-the-live-doc | yes |
| legal-document.save-version.t.no-change | screen.request-page.version-save | "Nothing has changed since v<n>, so no new version was made." | no version is made | legal-document.save-version.r.skips-when-nothing-changed | yes |
| legal-document.save-version.t.restart-approval | screen.request-page.version-save | "v<from> was waiting for approval from <names>. You edited the document: ask them again on v<n>?" with Restart approval and Keep it on v<from> | Restart approval stops the old ask and asks the same people on the new version | legal-document.save-version.r.asks-to-restart-a-waiting-approval | yes |
| legal-document.save-version.t.refused | screen.request-page.version-save | "Not saved as a version", with the reason | nothing was added | legal-document.save-version.r.a-failed-freeze-writes-nothing | yes |

## 8. Open questions

```question
id: q.legal-document-save-version-has-no-file
blocks: [legal-document.save-version.r.the-saved-version-has-no-file]
ask: A version saved from the live doc is a doc version with no Word file and no stored text. While it is the newest it is read from the live doc; once a newer version comes, it has nothing of its own to show, and Download has no file to give. Should Save as Version also store a Word file and the text of the version?
options: [yes: store a Word file and the text with each saved version, so an older one can still be read and downloaded (recommended); no: read an older saved version from the service's snapshot when it is opened; leave it: an older saved version says it has no text to show]
recommended: yes: store a Word file and the text with each saved version, so an older one can still be read and downloaded
default_if_no_answer: leave it: an older saved version says it has no text to show
door: two-way
who: the PM, Vinay Khatri
status: answered
answer: settled by the removal: no version is saved from the live doc any more — pm:answers.md "why is there a save as a version when it is autosaving". Carried by dec.2026-11-03.save-as-version-is-removed
level: edge
```

```question
id: q.legal-document-save-version-skips-no-change
blocks: [legal-document.save-version.r.skips-when-nothing-changed]
ask: If someone saves as a version twice with no change in between, is the second save made?
options: [skipped: no version is made, and the person is told nothing changed (recommended); made: a second, identical version]
recommended: skipped: no version is made, and the person is told nothing changed
default_if_no_answer: skipped: no version is made, and the person is told nothing changed
door: two-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: the first option — pm:answers.md "If someone saves twice with no change in between >> save be skipped". It has no trigger since Save as Version was removed (dec.2026-11-03.save-as-version-is-removed)
level: edge
```

```question
id: q.legal-document-edit-restarts-approval
blocks: [legal-document.save-version.r.asks-to-restart-a-waiting-approval]
ask: Does an inline edit restart a pending approval? A Word edit does not.
options: [ask the person after the version is saved (recommended); never, as a Word edit; always, by itself]
recommended: ask the person after the version is saved
default_if_no_answer: wait
door: one-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: the first option — pm:answers.md "yes but after the work is done ask the user that they have made a edit do they want to restart the pending approval". Carried by dec.2026-11-03.an-edit-asks-before-restarting-an-approval. It has no trigger since Save as Version was removed (dec.2026-11-03.save-as-version-is-removed)
level: main
```

```question
id: q.legal-document-save-version-is-removed
blocks: [legal-document.save-version.r.save-as-version-freezes-the-live-doc]
ask: The editor saves as you type. Should the version menu still offer Save as Version?
options: [no: take it out; versions come from uploads and from Word (recommended); yes: keep it beside autosave]
recommended: no: take it out; versions come from uploads and from Word
default_if_no_answer: no: take it out; versions come from uploads and from Word
door: two-way
who: Vinay Khatri, for the PM
status: answered
answer: the first option — pm:answers.md "why is there a save as a version when it is autosaving". Carried by dec.2026-11-03.save-as-version-is-removed
level: main
```
