---
id: legal-template.reclaim-into-the-draft
kind: action
thing: legal-template
verb: update
title: Bring a closed Word session's changes into the draft
feature: feat.template-word-and-download.scope.back-into-the-draft
who_may: [actor.editor-connector, timer.editor-idle]
started_from: [timer.editor-idle, actor.editor-connector]
started_by: []
touches: [legal-template.l.editor-session-users, legal-template-suggestion.l.template, legal-template-comment.l.template]
writes_fields: [legal-template.f.editor-file, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.last-updated, legal-template-suggestion.f.text-changed-since]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: removed
old_ids: [legal-template.reclaim-as-version -> legal-template.reclaim-into-the-draft, legal-template.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version -> legal-template.reclaim-into-the-draft.r.a-closed-or-idle-session-becomes-a-version, legal-template.reclaim-as-version.r.field-list-is-re-derived-from-the-edited-paragraphs -> legal-template.reclaim-into-the-draft.r.field-list-is-re-derived-from-the-edited-paragraphs, legal-template.reclaim-as-version.x.idle-session-becomes-a-version -> legal-template.reclaim-into-the-draft.x.graces-session-closes, legal-template.reclaim-as-version.x.a-blank-is-renamed-in-word -> legal-template.reclaim-into-the-draft.x.a-blank-is-renamed-in-word, legal-template.reclaim-as-version.k.same-time -> legal-template.reclaim-into-the-draft.k.same-time, legal-template.reclaim-as-version.k.copy -> legal-template.reclaim-into-the-draft.k.copy, legal-template.reclaim-as-version.k.outside -> legal-template.reclaim-into-the-draft.k.outside, legal-template.reclaim-as-version.k.who-may -> legal-template.reclaim-into-the-draft.k.who-may, legal-template.reclaim-as-version.k.time -> legal-template.reclaim-into-the-draft.k.time, legal-template.reclaim-as-version.k.part-done -> legal-template.reclaim-into-the-draft.k.part-done, legal-template.reclaim-as-version.k.changed-while-open -> legal-template.reclaim-into-the-draft.k.changed-while-open, legal-template.reclaim-as-version.k.input-while-busy -> legal-template.reclaim-into-the-draft.k.input-while-busy, legal-template.reclaim-into-the-draft.r.an-editors-session-comes-back-as-suggestions -> legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions, legal-template.reclaim-into-the-draft.x.matts-review-comes-back -> legal-template.reclaim-into-the-draft.x.matts-tracked-change-comes-back]
---

# Bring a closed Word session's changes into the draft

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-reclaim-into-the-draft.md](../../answers/legal-template-reclaim-into-the-draft.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
**Removed on 2026-12-03** (dec.2026-12-03.templates-have-no-open-in-word): templates have no Open in Word.
A template is edited only in Clavia, in Clavia's own .docx editor on the template page or by asking Clavia
in its chat (legal-template.r.wording-changes-in-clavia-only). No Word session of a template is opened any more, so none closes and nothing is read back from Word;
timer.editor-idle and actor.editor-connector no longer act on templates (they still serve Intake). Download stays (legal-template.download).
Open in Word on a request's documents in Intake is not changed. Nothing of it was built. What follows is the
action as it was.

A Word session exists only while the company edits templates in Word
(legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode), or one that was open when the
mode was switched (legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched).
When a template's Word session closes, its changes come back into the template's **draft**, with no
version: a Word edit makes no number, and only Clavia's changes and Publish make a version
(legal-template.r.every-change-goes-into-the-draft). A session
closes as Intake's do: once no change has reached Clavia from the file for the idle length Intake uses
(legal-document.reclaim-as-version.r.a-session-close-makes-no-version), which the idle timer notices,
or when the editor connector says the file changed. Whoever's session it is, the owner's, a Legal
Admin's or an Editor's, its changes go into the draft directly; only the changes Word tracked, because
someone turned on Word's own Track changes, come back as suggested changes (legal-template-suggestion.create),
whoever made them (dec.2026-11-27.editors-edit-the-draft-directly). No person starts it. Nothing of it is built
(`ours: no-code-yet`).

Until 26 Nov this action saved a closed or idle session as a new version, under
the 31 Oct decision on the template's Word file, and its id said so. The person
answered Q4(a) of the plan check: Word changes go into the draft and only Publish makes a version,
and the shared library folder stays; since 27 Nov a change Clavia makes saves a version too
(dec.2026-11-27.an-agent-change-saves-a-version), and a Word session still saves none. That is dec.2026-11-26.word-edits-go-into-the-draft, which replaces
that decision's version half; the page was renamed from legal-template.reclaim-as-version with
rename_ids.py, and the old rules stay below as removed.

**Word follows Intake.** A session's close and what it brings back mirror [legal-document.reclaim-as-version](../../part-4-requests/legal-document/reclaim-as-version.md), Intake's reclaim; when Intake updates that page, this one is updated with it.

## 2. Rules

#### legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft · A closed Word session's changes go into the draft, never a version
**When** a template's Word session closes, the idle length passing with no change reaching Clavia from the file, **the system shall** bring the file's changes into the template's draft, move Last updated, make no version, write no Activity line of its own, stamp the session closed on the Word file, and leave the owner, the status, the share list and the conversation as they were.

```rule
id: legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft
ears: event
uses: [legal-template.f.editor-file, legal-template.f.blocks, legal-template.f.last-updated, legal-template.f.versions, legal-template.f.owner, legal-template.f.status, legal-template.f.shared-with, legal-template.f.conversation, legal-document.reclaim-as-version.r.a-session-close-makes-no-version]
cases: [time, outside]
states: [legal-template.s.open-in-word]
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.reclaim-into-the-draft.x.graces-session-closes, legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together]
sources:
  - pm:request-2026-11-26-templates.md "when the Word session closes, its changes come back into the **draft** (no version)."
  - pm:request-2026-11-26-templates.md "Into the draft; Publish makes versions (Recommended)"
  - pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection"
```

The idle length and how the timer reads it are Intake's: one rule for both, so a template session and
a document session close alike. The Activity list has no "edited in Word" line: the open wrote "opened
in Word" (legal-template.open-in-editor).

#### legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions · A closed session's tracked changes come back as suggestions, whoever made them; everything else goes into the draft
**When** a Word session closes and its file holds changes that Word tracked, because someone turned on Word's own Track changes, **the system shall** turn each tracked change still waiting in the file into a suggested change (legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion) under the name of the person who made it, whoever that is, the owner, a Legal Admin or an Editor; bring every change Word did not track into the draft (legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft); and take a tracked change accepted or rejected in Word as settled, as Word left it (legal-template.open-in-editor.r.accept-or-reject-in-word). No change is a suggestion because of the role of the person who made it.

```rule
id: legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions
ears: event
uses: [legal-template.c.may-suggest, legal-template-suggestion.create, legal-template.f.editor-file, legal-template.f.blocks, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion]
cases: []
states: [legal-template.s.open-in-word]
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.reclaim-into-the-draft.x.matts-tracked-change-comes-back]
sources:
  - pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on"
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Trust Word as it is"
```

Before 27 Nov this rule was legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions:
the request opened Editors in Reviewing, so all of an Editor's session came back as their suggestions and
left the draft alone. dec.2026-11-27.editors-edit-the-draft-directly ended that; only Word's own tracked
changes are suggestions now.

#### legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word · Placeholders and fields that come back from Word
**When** a session's changes come back, **the system shall** make a placeholder of each name typed in any of the design's bracket styles, placing the field of that name or making it when none has it, as typing on the page does (legal-template-field.r.every-bracket-style-makes-a-field); a field whose every place was taken out in Word stays in the list as not in the document yet, and a name changed in Word between brackets is a new field.

```rule
id: legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks, legal-template.f.placeholder-style, legal-template-field.r.how-many-places-a-field-is-used]
cases: [bad-input]
states: []
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: [q.legal-template-reclaim-field-list-rederivation-ambiguity]
examples: [legal-template.reclaim-into-the-draft.x.a-blank-is-renamed-in-word]
sources:
  - pm:answers.md "Brackets (any style) become fields; an emptied field stays; Word comments come back as threads (as answered on q.legal-template-comment-made-in-word); an unreadable file keeps the session open"
```

#### legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read · Comments typed in Word come back as threads, and a file that cannot be read keeps the session open
**When** a session's file holds comments typed in Word, or cannot be read when the session closes, **the system shall** bring each Word comment back as a thread tied to its words, with its author, as Intake carries comments between Word and the app (legal-template-comment.add.r.a-comment-made-in-word), and keep a session whose file it cannot read open for the next try, bringing nothing in until it can.

```rule
id: legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read
ears: event
uses: [legal-template.f.editor-file, legal-template-comment.add.r.a-comment-made-in-word]
cases: [call-fails, part-done]
states: [legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.reclaim-into-the-draft.x.sharepoint-is-down-at-the-close]
sources:
  - pm:answers.md "Brackets (any style) become fields; an emptied field stays; Word comments come back as threads (as answered on q.legal-template-comment-made-in-word); an unreadable file keeps the session open"
```

#### legal-template.reclaim-into-the-draft.r.a-closed-or-idle-session-becomes-a-version · A closed or idle editing session is saved as a new version
```rule
id: legal-template.reclaim-into-the-draft.r.a-closed-or-idle-session-becomes-a-version
ears: event
uses: [legal-template.f.editor-file, legal-template.f.versions]
cases: [who-may]
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: []
sources:
  - pm:answers.md "real version history, like documents"
```

Removed on 2026-11-27: a session's changes go into the draft and make no version
(legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft).

#### legal-template.reclaim-into-the-draft.r.field-list-is-re-derived-from-the-edited-paragraphs · The field list is rebuilt from whatever blanks the edited wording still names
```rule
id: legal-template.reclaim-into-the-draft.r.field-list-is-re-derived-from-the-edited-paragraphs
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: [outside]
states: []
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: [q.legal-template-reclaim-field-list-rederivation-ambiguity]
examples: []
sources:
  - be:entities/ENTITY_TYPE/legal_template_12.json "fieldList"
```

Removed on 2026-11-27: it read `{{key}}` blanks bound to request facts, and a field now has a name and
an example only (legal-template-field.r.a-field-is-a-name-and-an-example-only). What comes back from
Word is legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word.

## 3. Examples

```example
id: legal-template.reclaim-into-the-draft.x.graces-session-closes
rules: [legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft]
case: time
states: [legal-template.s.open-in-word, legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4; Grace owns it and has it open in Word, last updated 24 Sep
when: on 3 Nov at 10:00 she rewrites clause 5, stops, and the idle length passes
then:
  - clause 5 is in the draft as she wrote it; no version is made; Activity has no new line
  - read back: Roger opens the template page; clause 5 reads as Grace wrote it, Details reads "v5 · v4 published", Versions ▸ still lists v1 to v4, and the list reads Last updated "Today, 10:00"
proof: none
```

```example
id: legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together
rules: [legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft]
case: same-time
states: [legal-template.s.open-in-word]
given:
  - Grace and Roger Bennett both have "Mutual NDA (UK)" open in Word; Grace changes clause 2 and Roger clause 8
when: neither types for the idle length
then:
  - both changes come back into the draft, once each
  - read back: Grace reloads the page; clause 2 is hers and clause 8 is Roger's
proof: none
```

```example
id: legal-template.reclaim-into-the-draft.x.matts-tracked-change-comes-back
rules: [legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions]
case: happy path
states: [legal-template.s.open-in-word]
given:
  - Matt Rivera, an Editor of "SaaS MSA", has it open in Word and rewords the notice clause with Track changes off
  - he then turns Track changes on, deletes "30" and types "45" in the payment clause
when: his session closes
then:
  - the notice clause reads as Matt wrote it in the draft
  - the draft still reads "30"; a suggestion to change it to "45" waits, marked as Matt's
  - read back: Roger reopens "SaaS MSA"; the notice clause is Matt's wording, and the suggestion on the payment clause waits for him or a Legal Admin to accept or reject; Ana, another Editor, sees it too
proof: none
```

```example
id: legal-template.reclaim-into-the-draft.x.a-blank-is-renamed-in-word
rules: [legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word]
case: bad-input
states: [legal-template.s.open-in-word]
given:
  - "Mutual NDA" uses Square brackets and has the field Counterparty in 2 places
  - in Word, Grace changes both to [Other party], types [Notice address] in clause 9, "(thirty days)" in clause 4 and a Word comment on clause 9
when: her session closes
then:
  - Other party, Notice address and thirty days are fields, and her Word comment is a thread on clause 9 in the Comments pane
  - read back: Grace opens Fields; Counterparty reads "Not in the document yet", Other party "Used in 2 places", Notice address "Used once"
proof: none
```

```example
id: legal-template.reclaim-into-the-draft.x.sharepoint-is-down-at-the-close
rules: [legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read]
case: call-fails
states: [legal-template.s.open-in-word]
given:
  - Grace's Word session on "Mutual NDA" goes idle, and SharePoint does not answer the read
when: the timer runs, and again a minute later when SharePoint answers
then:
  - the first run brings nothing in and leaves the session open; the second brings Grace's changes into the draft
  - read back: Grace reloads the page; her changes are there once
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.reclaim-into-the-draft~legal-template.l.editor-session-users | legal-template.l.editor-session-users | clear | the session is stamped closed, so the people who had the file open no longer count as in Word; their platform users are unchanged | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | decided | see legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.reclaim-into-the-draft~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | a waiting suggestion on words changed in Word stays, marked "The text changed since this was suggested" | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text | decided | see legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| legal-template.reclaim-into-the-draft~legal-template-comment.l.template | legal-template-comment.l.template | keep | a thread whose words were changed away in Word stays, with nothing highlighted | legal-template-comment.r.a-thread-outlives-its-words | decided | see legal-template-comment.r.a-thread-outlives-its-words |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.reclaim-into-the-draft~legal-template.s.open-in-word | legal-template.s.open-in-word | clear | the person's session ends: their changes are in the draft, whoever they are, and only the changes Word tracked wait as suggestions (legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions); their next Open in Word opens the same file again | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | decided | see legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.reclaim-into-the-draft.k.same-time | same-time | legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together |
| legal-template.reclaim-into-the-draft.k.copy | copy | n/a: a session's close copies nothing; it brings changes into the one template's draft |
| legal-template.reclaim-into-the-draft.k.outside | outside | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.reclaim-into-the-draft.k.who-may | who-may | n/a: no person calls this; the idle timer and the editor connector start it, under timer.editor-idle and actor.editor-connector, and who may change the draft was settled when the file was opened (legal-template.open-in-editor.r.who-may-and-in-which-mode) |
| legal-template.reclaim-into-the-draft.k.time | time | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft |
| legal-template.reclaim-into-the-draft.k.part-done | part-done | legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read |
| legal-template.reclaim-into-the-draft.k.call-fails | call-fails | legal-template.reclaim-into-the-draft.x.sharepoint-is-down-at-the-close |
| legal-template.reclaim-into-the-draft.k.changed-while-open | changed-while-open | legal-template.update.r.two-people-in-one-paragraph |
| legal-template.reclaim-into-the-draft.k.input-while-busy | input-while-busy | n/a: nothing on a screen waits on it; it runs off the timer and the connector, not a press |
| legal-template.reclaim-into-the-draft.k.empty-input | empty-input | n/a: a session whose file did not change brings nothing in and is only stamped closed |
| legal-template.reclaim-into-the-draft.k.deleted-link | deleted-link | legal-template.delete.r.what-a-delete-takes |
| legal-template.reclaim-into-the-draft.k.outside-value | outside-value | n/a: it reads the file the one SharePoint connection holds in the shared library folder (legal-intake-settings.f.template-library-folder) and sends no value out |
| legal-template.reclaim-into-the-draft.k.outside-must-not-hold | outside-must-not-hold | n/a: it hands nothing outside the app; it reads the Word file and writes the draft |
| legal-template.reclaim-into-the-draft.k.archived | archived | legal-template.archive.r.an-open-word-session-goes-into-the-draft-first |

## 7. Screen text that must match
None: a timer and the editor connector start this action, so no screen control describes it. What the
page shows while Word has the file is legal-template.open-in-editor.r.the-page-follows-word.

## 8. Open questions

```question
id: q.legal-template-reclaim-what-comes-back-from-word
blocks: [legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word, legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read]
ask: When a Word session's changes come back into the draft, what happens to names typed between brackets, to a field whose every place was taken out in Word, to comments typed in Word, and to a file that cannot be read at that moment?
options: [names in square brackets or the template's style become placeholders, as typing does; a field with no place left stays, not in the document yet; a renamed name is a new field; Word comments are not brought back; an unreadable file keeps the session open for the next try (recommended) | a field with no place left is deleted, as Delete Placeholder does with the last place | Word comments come back as comment threads]
recommended: names in square brackets or the template's style become placeholders, as typing does; a field with no place left stays, not in the document yet; a renamed name is a new field; Word comments are not brought back; an unreadable file keeps the session open for the next try
default_if_no_answer: names in square brackets or the template's style become placeholders, as typing does; a field with no place left stays, not in the document yet; a renamed name is a new field; Word comments are not brought back; an unreadable file keeps the session open for the next try
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: the corrected row of 2026-11-27 (the later row wins): brackets in any style make fields, an emptied field stays, Word comments come back as threads, an unreadable file keeps the session open, Hitansh Chandra on 2026-11-27 - pm:answers.md "Brackets (any style) become fields; an emptied field stays; Word comments come back as threads (as answered on q.legal-template-comment-made-in-word); an unreadable file keeps the session open"
```

Recommended because a Word file shows a field only as its words between brackets, so typing them is
the one way Word adds a placeholder, and the Fields tab already shows a field used nowhere.

```question
id: q.legal-template-reclaim-field-list-rederivation-ambiguity
blocks: [legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word]
ask: Re-deriving field-list from the edited paragraphs can meet a key this book's four known request facts do not match — today's rule already leaves that case as its own label in square brackets. But it can also meet a renamed key that is clearly meant to replace an old one (a typo fix, a reworded label) rather than a brand-new blank with no history. Should a rename be detected and the old binding and label carried forward, or does every changed key always start over as a fresh, unbound blank?
options: [every changed key starts over as a fresh, unbound blank; simplest, and matches what scanning the text alone can actually tell (recommended); detect a likely rename (same paragraph, similar position) and carry the old label and binding forward; add a stable per-blank id inside the paragraph markup itself, so a rename is unambiguous instead of guessed at]
recommended: every changed key starts over as a fresh, unbound blank; simplest, and matches what scanning the text alone can actually tell
default_if_no_answer: every changed key starts over as a fresh, unbound blank; simplest, and matches what scanning the text alone can actually tell
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "leave it for devs". None of the three listed options is chosen. This book asserts neither detection, nor the fresh-start default, nor a stable blank id: whoever builds this reclaim decides, and should record which way it goes. Since 27 Nov a field has no binding (legal-template-field.r.a-field-is-a-name-and-an-example-only), and what comes back from Word is asked again in q.legal-template-reclaim-what-comes-back-from-word
```
