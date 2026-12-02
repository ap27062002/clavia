---
id: book.answer-legal-template-reclaim-into-the-draft
kind: generated
title: What happens when someone does this: Bring a closed Word session's changes into the draft
status: generated
---

# What happens when: Bring a closed Word session's changes into the draft

Action `legal-template.reclaim-into-the-draft`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/reclaim-into-the-draft.md](../part-3-templates/legal-template/reclaim-into-the-draft.md).

## In short

- **Who may:** Editor connector (`actor.editor-connector`), timer.editor-idle (`timer.editor-idle`).
- **Started from:** the SharePoint Word kind on Legal template editor kinds.
- **Where the code starts it:** `timer.editor-idle`, `actor.editor-connector`.
- **Its own rules:** 6 (6 removed).
- **Linked things it reaches:** 3 rows. **People part way through:** 1 rows.
- **At a glance:** legal-template-comment.l.template → keep; legal-template-suggestion.l.template → keep; legal-template.l.editor-session-users → clear; people in legal-template.s.open-in-word → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

**Word follows Intake.** A session's close and what it brings back mirror [legal-document.reclaim-as-version](../part-4-requests/legal-document/reclaim-as-version.md), Intake's reclaim; when Intake updates that page, this one is updated with it.

(from [part-3-templates/legal-template/reclaim-into-the-draft.md](../part-3-templates/legal-template/reclaim-into-the-draft.md))

## 2. Rules it follows

#### legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft · A closed Word session's changes go into the draft, never a version
**When** a template's Word session closes, the idle length passing with no change reaching Clavia from the file, **the system shall** bring the file's changes into the template's draft, move Last updated, make no version, write no Activity line of its own, stamp the session closed on the Word file, and leave the owner, the status, the share list and the conversation as they were.
- Status: removed.
- Example legal-template.reclaim-into-the-draft.x.graces-session-closes: Given "Mutual NDA (UK)" is Published at v4; Grace owns it and has it open in Word, last updated 24 Sep. When on 3 Nov at 10:00 she rewrites clause 5, stops, and the idle length passes. Then clause 5 is in the draft as she wrote it; no version is made; Activity has no new line; read back: Roger opens the template page; clause 5 reads as Grace wrote it, Details reads "v5 · v4 published", Versions ▸ still lists v1 to v4, and the list reads Last updated "Today, 10:00".
- Example legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together: Given Grace and Roger Bennett both have "Mutual NDA (UK)" open in Word; Grace changes clause 2 and Roger clause 8. When neither types for the idle length. Then both changes come back into the draft, once each; read back: Grace reloads the page; clause 2 is hers and clause 8 is Roger's.

#### legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions · A closed session's tracked changes come back as suggestions, whoever made them; everything else goes into the draft
**When** a Word session closes and its file holds changes that Word tracked, because someone turned on Word's own Track changes, **the system shall** turn each tracked change still waiting in the file into a suggested change (legal-template-suggestion.create, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion) under the name of the person who made it, whoever that is, the owner, a Legal Admin or an Editor; bring every change Word did not track into the draft (legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft); and take a tracked change accepted or rejected in Word as settled, as Word left it (legal-template.open-in-editor.r.accept-or-reject-in-word). No change is a suggestion because of the role of the person who made it.
- Status: removed.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may make a change that waits as a suggestion): legal-template.c.may-change holds for the person and the change is a tracked change, made while someone had Track changes on, in the template's Word file; Clavia's own .docx editor has no Track changes, so a change typed there never waits (legal-template.update.r.no-track-changes-in-the-clavia-editor). Nobody's change is a suggestion because of their role: an Editor's change goes into the draft as the owner's does, and only a tracked change waits as a suggestion (legal-template-suggestion), for the owner or a Legal Admin to accept or reject (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.reclaim-into-the-draft.x.matts-tracked-change-comes-back: Given Matt Rivera, an Editor of "SaaS MSA", has it open in Word and rewords the notice clause with Track changes off; he then turns Track changes on, deletes "30" and types "45" in the payment clause. When his session closes. Then the notice clause reads as Matt wrote it in the draft; the draft still reads "30"; a suggestion to change it to "45" waits, marked as Matt's; read back: Roger reopens "SaaS MSA"; the notice clause is Matt's wording, and the suggestion on the payment clause waits for him or a Legal Admin to accept or reject; Ana, another Editor, sees it too.

#### legal-template.reclaim-into-the-draft.r.placeholders-typed-in-word · Placeholders and fields that come back from Word
**When** a session's changes come back, **the system shall** make a placeholder of each name typed in any of the design's bracket styles, placing the field of that name or making it when none has it, as typing on the page does (legal-template-field.r.every-bracket-style-makes-a-field); a field whose every place was taken out in Word stays in the list as not in the document yet, and a name changed in Word between brackets is a new field.
- Status: removed; answered: q.legal-template-reclaim-field-list-rederivation-ambiguity.
- Example legal-template.reclaim-into-the-draft.x.a-blank-is-renamed-in-word: Given "Mutual NDA" uses Square brackets and has the field Counterparty in 2 places; in Word, Grace changes both to [Other party], types [Notice address] in clause 9, "(thirty days)" in clause 4 and a Word comment on clause 9. When her session closes. Then Other party, Notice address and thirty days are fields, and her Word comment is a thread on clause 9 in the Comments pane; read back: Grace opens Fields; Counterparty reads "Not in the document yet", Other party "Used in 2 places", Notice address "Used once".

#### legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read · Comments typed in Word come back as threads, and a file that cannot be read keeps the session open
**When** a session's file holds comments typed in Word, or cannot be read when the session closes, **the system shall** bring each Word comment back as a thread tied to its words, with its author, as Intake carries comments between Word and the app (legal-template-comment.add.r.a-comment-made-in-word), and keep a session whose file it cannot read open for the next try, bringing nothing in until it can.
- Status: removed.
- Example legal-template.reclaim-into-the-draft.x.sharepoint-is-down-at-the-close: Given Grace's Word session on "Mutual NDA" goes idle, and SharePoint does not answer the read. When the timer runs, and again a minute later when SharePoint answers. Then the first run brings nothing in and leaves the session open; the second brings Grace's changes into the draft; read back: Grace reloads the page; her changes are there once.

#### legal-template.reclaim-into-the-draft.r.a-closed-or-idle-session-becomes-a-version · A closed or idle editing session is saved as a new version
#### legal-template.reclaim-into-the-draft.r.a-closed-or-idle-session-becomes-a-version · A closed or idle editing session is saved as a new version
- Status: removed.

#### legal-template.reclaim-into-the-draft.r.field-list-is-re-derived-from-the-edited-paragraphs · The field list is rebuilt from whatever blanks the edited wording still names
#### legal-template.reclaim-into-the-draft.r.field-list-is-re-derived-from-the-edited-paragraphs · The field list is rebuilt from whatever blanks the edited wording still names
- Status: removed; answered: q.legal-template-reclaim-field-list-rederivation-ambiguity.

## 3. What happens to linked things

### Links this action changes

- **legal-template-comment.l.template** (legal-template-comment → legal-template): **keep**. A thread whose words were changed away in Word stays, with nothing highlighted.
  - Rule [legal-template-comment.r.a-thread-outlives-its-words](../part-3-templates/legal-template-comment/00-about.md) (decided): **When** the words a thread is tied to are changed away, **the system shall** keep the thread, with its comments and replies, and light nothing when it is clicked.
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. A waiting suggestion on words changed in Word stays, marked "The text changed since this was suggested".
  - Rule [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **When** someone who may change the draft changes text that has a waiting suggestion, **the system shall** keep the suggestion waiting, mark it "The text changed since this was suggested", and still apply it when it is accepted.
- **legal-template.l.editor-session-users** (legal-template → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The session is stamped closed, so the people who had the file open no longer count as in Word; their platform users are unchanged.
  - Rule [legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft](../part-3-templates/legal-template/reclaim-into-the-draft.md) · A closed Word session's changes go into the draft, never a version (its words are above).

## 4. People part way through

- **Has the template open in Word (removed) on legal-template** (`legal-template.s.open-in-word`): **clear**. The person's session ends: their changes are in the draft, whoever they are, and only the changes Word tracked wait as suggestions (legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions); their next Open in Word opens the same file again.
  - Rule [legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft](../part-3-templates/legal-template/reclaim-into-the-draft.md) · A closed Word session's changes go into the draft, never a version (its words are above).
  - Rule [legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions](../part-3-templates/legal-template/reclaim-into-the-draft.md) · A closed session's tracked changes come back as suggestions, whoever made them; everything else goes into the draft (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- SharePoint Word (kind.legal-template-editor.sharepoint): the SharePoint Word kind on Legal template editor kinds. Home: [kind.legal-template-editor.sharepoint](../part-3-templates/kinds-legal-template-editor.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **archived**: [legal-template.archive.r.an-open-word-session-goes-into-the-draft-first](../part-3-templates/legal-template/archive.md) · (removed) A Word session open at the archive comes into the draft first (removed).
- **call-fails**: [legal-template.reclaim-into-the-draft.x.sharepoint-is-down-at-the-close](../part-3-templates/legal-template/reclaim-into-the-draft.md). Given Grace's Word session on "Mutual NDA" goes idle, and SharePoint does not answer the read. When the timer runs, and again a minute later when SharePoint answers. Then the first run brings nothing in and leaves the session open; the second brings Grace's changes into the draft; read back: Grace reloads the page; her changes are there once.
- **changed-while-open**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **copy**: n/a, a session's close copies nothing; it brings changes into the one template's draft.
- **deleted-link**: [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (decided).
- **empty-input**: n/a, a session whose file did not change brings nothing in and is only stamped closed.
- **input-while-busy**: n/a, nothing on a screen waits on it; it runs off the timer and the connector, not a press.
- **outside**: [legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft](../part-3-templates/legal-template/reclaim-into-the-draft.md) · A closed Word session's changes go into the draft, never a version (removed).
- **outside-must-not-hold**: n/a, it hands nothing outside the app; it reads the Word file and writes the draft.
- **outside-value**: n/a, it reads the file the one SharePoint connection holds in the shared library folder (legal-intake-settings.f.template-library-folder) and sends no value out.
- **part-done**: [legal-template.reclaim-into-the-draft.r.word-comments-and-a-failed-read](../part-3-templates/legal-template/reclaim-into-the-draft.md) · Comments typed in Word come back as threads, and a file that cannot be read keeps the session open (removed).
- **same-time**: [legal-template.reclaim-into-the-draft.x.grace-and-roger-close-together](../part-3-templates/legal-template/reclaim-into-the-draft.md). Given Grace and Roger Bennett both have "Mutual NDA (UK)" open in Word; Grace changes clause 2 and Roger clause 8. When neither types for the idle length. Then both changes come back into the draft, once each; read back: Grace reloads the page; clause 2 is hers and clause 8 is Roger's.
- **time**: [legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft](../part-3-templates/legal-template/reclaim-into-the-draft.md) · A closed Word session's changes go into the draft, never a version (removed).
- **who-may**: n/a, no person calls this; the idle timer and the editor connector start it, under timer.editor-idle and actor.editor-connector, and who may change the draft was settled when the file was opened (legal-template.open-in-editor.r.who-may-and-in-which-mode).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template-comment.r.a-thread-outlives-its-words](../part-3-templates/legal-template-comment/00-about.md) · A thread outlives its words (decided).
- [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion survives a change to its text (decided).
- [legal-template.archive.r.an-open-word-session-goes-into-the-draft-first](../part-3-templates/legal-template/archive.md) · (removed) A Word session open at the archive comes into the draft first (removed).
- [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- [legal-template.delete.r.what-a-delete-takes](../part-3-templates/legal-template/delete.md) · What a delete takes, and when it is final (decided).
- [legal-template.open-in-editor.r.who-may-and-in-which-mode](../part-3-templates/legal-template/open-in-editor.md) · Who opens it in Word (removed).

## 10. Open questions on the way

- [q.legal-template-reclaim-field-list-rederivation-ambiguity](../part-3-templates/legal-template/reclaim-into-the-draft.md) (two-way door, answered): Re-deriving field-list from the edited paragraphs can meet a key this book's four known request facts do not match — today's rule already leaves that case as its own label in square brackets. But it can also meet a renamed key that is clearly meant to replace an old one (a typo fix, a reworded label) rather than a brand-new blank with no history. Should a rename be detected and the old binding and label carried forward, or does every changed key always start over as a fresh, unbound blank? If no answer: every changed key starts over as a fresh, unbound blank; simplest, and matches what scanning the text alone can actually tell.
- [q.legal-template-reclaim-what-comes-back-from-word](../part-3-templates/legal-template/reclaim-into-the-draft.md) (two-way door, answered): When a Word session's changes come back into the draft, what happens to names typed between brackets, to a field whose every place was taken out in Word, to comments typed in Word, and to a file that cannot be read at that moment? If no answer: names in square brackets or the template's style become placeholders, as typing does; a field with no place left stays, not in the document yet; a renamed name is a new field; Word comments are not brought back; an unreadable file keeps the session open for the next try.
- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
