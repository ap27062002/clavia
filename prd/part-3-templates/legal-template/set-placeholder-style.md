---
id: legal-template.set-placeholder-style
kind: action
thing: legal-template
verb: update
title: Choose how a template's placeholders look
feature: feat.template-page.scope.placeholder-style
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-page.placeholder-style-option]
started_by: [legal-template.start-editing-with-chat]
touches: []
writes_fields: [legal-template.f.placeholder-style, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.placeholder-style-changed]
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.set-placeholder-style.r.an-editors-pick -> legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft, legal-template.set-placeholder-style.x.matt-picks-merge-fields -> legal-template.set-placeholder-style.x.matt-picks-merge-fields-directly]
---

# Choose how a template's placeholders look

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-set-placeholder-style.md](../../answers/legal-template-set-placeholder-style.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Under the Fields list on the template page, **Placeholder Style** offers five styles: Square brackets
(the default) [Counterparty], Parentheses (Counterparty), Curly braces {Counterparty}, Double braces
{{Counterparty}} and Merge fields «Counterparty»; the closed list is
kinds-legal-template-placeholder-style.md. The owner, a Legal Admin or an Editor picks one
(dec.2026-11-27.editors-edit-the-draft-directly), and every placeholder
of the template takes that look: in the wording, in its Word file and in documents drafted from it.
Clavia picks the style when it makes a template (conv.template-drafting.r.how-the-placeholder-style-is-set).
A field is a name in the template, not its brackets, so a style change changes no field
(legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style). Nothing of it is built
(`ours: no-code-yet`).


**Word mode:** the style is part of the content, read only in Clavia; it changes only when someone asks
Clavia in the chat (legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat).
## 2. Rules

#### legal-template.set-placeholder-style.r.who-may · Who changes the placeholder style
**The system shall** let the owner, Legal Admins and Editors pick the placeholder style, each straight in the draft, and show it read only to a Commenter and everyone else who may not change the template.

```rule
id: legal-template.set-placeholder-style.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.is-read-only-for-the-person, legal-template.f.owner, legal-template.f.shared-with]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.set-placeholder-style.x.lena-sees-the-style, legal-template.set-placeholder-style.x.roger-picks-curly-braces]
sources:
  - pm:request-2026-11-26-templates.md "2.1 A template: Placeholder Style · How blanks look in the wording (2.6) · No · Under the Fields list · Clavia when made; changed under Fields"
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
```

The server refuses a change from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder · The style restyles every placeholder
**When** the owner, a Legal Admin or an Editor picks a style under the Fields list, **the system shall** save it at once, show every placeholder of the template in that style, in the wording, in its Word file and in documents drafted from it, write the Activity line "changed placeholders to <style>", move Last updated, and leave the owner, the status, the share list and the conversation as they were.

```rule
id: legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder
ears: event
uses: [legal-template.f.placeholder-style, legal-template.f.last-updated, legal-template.f.owner, legal-template.f.status, legal-template.f.shared-with, legal-template.f.conversation, legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-placeholder-style.x.roger-picks-curly-braces]
sources:
  - pm:request-2026-11-26-templates.md "Five styles, chosen under the Fields list; the choice restyles every placeholder in the template, in Word files and in documents drafted from it."
  - pm:request-2026-11-26-templates.md "changed placeholders to <style>"
  - pm:request-2026-11-26-templates.md "2.6 Placeholder Style: Square brackets (default) · [Counterparty]"
```

Documents already drafted keep the look they were drafted with: they are documents of their own
(legal-template.archive.r.drafted-documents-are-untouched holds the same for an archive). A new draft
takes the style of what it is drafted from, the last published version, so a style picked on a
Published template reaches new drafts at its next Publish, since a version holds the placeholder style
(dec.2026-11-27.a-version-holds-the-details-too). Typing in square brackets still makes a placeholder whatever the style
(legal-template-field.r.every-bracket-style-makes-a-field).

#### legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft · An Editor's style pick goes into the draft
**When** an Editor picks a style, **the system shall** restyle every placeholder at once, as legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder says, and make no suggestion of it.

```rule
id: legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.placeholder-style, legal-template-suggestion.r.only-wording-is-suggested]
cases: []
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.set-placeholder-style.x.matt-picks-merge-fields-directly]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
```

The earlier answer made an Editor's pick a suggestion (q.legal-template-placeholder-style-open-points); that ended on 27 Nov.

#### legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat · In Word mode the style changes only through the chat
**While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** show Placeholder Style read only in Clavia, for everyone, the owner and Legal Admins too, and refuse on the server a pick sent from the page; the style changes only when someone asks Clavia in the chat, and the new look syncs into an open Word file at once (legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks).

```rule
id: legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template.f.placeholder-style]
cases: [locked, server-check]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia
questions: []
examples: [legal-template.set-placeholder-style.x.style-changes-while-grace-is-in-word]
sources:
  - pm:request-2026-11-26-templates.md "If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine"
  - pm:request-2026-11-26-templates.md "content changes are made in Word or by asking Clavia in the chat."
```

The style counts as content because every placeholder in the wording takes its look
(legal-template.r.in-word-mode-the-content-is-read-only-in-clavia).

#### legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style · A read-only template keeps its style
**If** the template is Archived, or an older version is on show, **then the system shall** show Placeholder Style read only and refuse a pick that arrives anyway.

```rule
id: legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.set-placeholder-style.x.old-msa-style-is-read-only, legal-template.set-placeholder-style.x.roger-picks-curly-braces]
sources:
  - pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show."
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
```

#### legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks · An open Word file, and two picks at once
**When** the style changes while someone has the template open in Word, which in Word mode is only when Clavia sets it on an ask and, just after a switch to Clavia mode, may be a person's pick, **the system shall** sync the new style into the open Word file at once (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word); **when** two people pick a style at once, **the system shall** keep the later pick.

```rule
id: legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks
ears: event
uses: [legal-template.f.placeholder-style, legal-template.f.editor-file]
cases: [same-time, in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia
questions: []
examples: [legal-template.set-placeholder-style.x.style-changes-while-grace-is-in-word]
sources:
  - pm:request-2026-11-26-templates.md "Five styles, chosen under the Fields list; the choice restyles every placeholder in the template, in Word files and in documents drafted from it."
  - pm:request-2026-11-26-templates.md "But we can still change using the chat via agent.. so thats fine"
  - pm:answers.md "the later of two picks is kept"
```

The answer of 2026-11-27 that an open Word file keeps the old look until its session closes
(q.legal-template-placeholder-style-open-points) is replaced by the later answer of the same day that
the placeholder style syncs into the Word file live; since the 27 Nov edit-mode answers a style change in
Word mode comes only from Clavia on an ask (dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia).

## 3. Examples

```example
id: legal-template.set-placeholder-style.x.lena-sees-the-style
rules: [legal-template.set-placeholder-style.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on "DPA (EU)", whose style is Square brackets
when: Lena opens Fields
then:
  - Placeholder Style reads Square brackets and opens no choice
  - a pick Lena sends straight to the server is refused
proof: none
```

```example
id: legal-template.set-placeholder-style.x.roger-picks-curly-braces
rules: [legal-template.set-placeholder-style.r.who-may, legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder, legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style]
case: happy path
states: [legal-template.s.draft]
given:
  - "Vendor MSA" uses Square brackets and has [Customer] in 4 places and [Fee] in 2
when: Roger Bennett, a Legal Admin, picks Curly braces under the Fields list
then:
  - every place reads {Customer} and {Fee}; Activity's top line reads "You changed placeholders to Curly braces"
  - Fields still lists Customer and Fee, used in 4 places and 2
  - read back: Roger downloads "Vendor MSA" as a .docx; its blanks read {Customer} and {Fee}
proof: none
```

```example
id: legal-template.set-placeholder-style.x.matt-picks-merge-fields-directly
rules: [legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft]
case: happy path
states: [legal-template.s.draft]
given:
  - the company edits templates in Clavia; Matt Rivera is an Editor of "DPA (EU)", which uses Square brackets
when: Matt picks Merge fields
then:
  - every placeholder reads «Name» at once, and no suggestion waits
  - read back: Roger reopens the page; the wording shows merge fields, and Activity reads "Matt Rivera changed placeholders to Merge fields"
proof: none
```

```example
id: legal-template.set-placeholder-style.x.old-msa-style-is-read-only
rules: [legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived
when: Roger opens Fields
then:
  - Placeholder Style opens no choice, and a pick sent straight to the server is refused
proof: none
```

```example
id: legal-template.set-placeholder-style.x.style-changes-while-grace-is-in-word
rules: [legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks, legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - the company edits templates in Word; Grace has "Mutual NDA" open in Word, its blanks reading [Counterparty]; Roger has its page open in Clavia
when: Roger finds Placeholder Style read only, and asks Clavia in the chat "use double braces"
then:
  - Grace's open file reads {{Counterparty}} at once, without her closing it
  - read back: Grace closes Word and opens it again; it still reads {{Counterparty}}, and so does the template page after a reload
proof: none
```

## 4. Ripple
None: the style is one value on the template's own row, and no other record holds a link a style change
touches.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.set-placeholder-style~legal-template.s.open-in-word | legal-template.s.open-in-word | keep | the person in Word keeps working; their open file shows the new style, set by Clavia on an ask, at once | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks | decided | see legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.set-placeholder-style.k.same-time | same-time | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks |
| legal-template.set-placeholder-style.k.copy | copy | n/a: a style change copies nothing; a clone copies the style (legal-template.clone) |
| legal-template.set-placeholder-style.k.outside | outside | n/a: the style is saved on the template; its own Word file takes it at once while open (legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks), or when it is next made or opened, and nothing else outside the app changes |
| legal-template.set-placeholder-style.k.who-may | who-may | legal-template.set-placeholder-style.r.who-may |
| legal-template.set-placeholder-style.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.set-placeholder-style.k.time | time | n/a: the style saves at once |
| legal-template.set-placeholder-style.k.changed-while-open | changed-while-open | legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks |
| legal-template.set-placeholder-style.k.empty-input | empty-input | n/a: the style is one of five choices, one always picked (Square brackets by default); there is no empty choice |
| legal-template.set-placeholder-style.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.set-placeholder-style.k.locked | locked | legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.set-placeholder-style.t.styles | screen.template-page.placeholder-style-option | Square brackets (default) [Counterparty] · Parentheses (Counterparty) · Curly braces {Counterparty} · Double braces {{Counterparty}} · Merge fields «Counterparty» | the pick changes how every placeholder looks, never which fields exist; typing in square brackets keeps making placeholders whichever style is picked | legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-placeholder-style-open-points
blocks: [legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft, legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks, legal-template.set-placeholder-style~legal-template.s.open-in-word]
ask: The request says who picks a placeholder style and what it restyles. It does not say whether an Editor may pick one, what an open Word file shows, or what two picks at once give.
options: [an Editor's pick is a suggestion, as every Editor change is; an open Word file keeps the old look until its session closes; the later of two picks is kept (recommended) | Editors see the style read only | the open Word file is restyled at once]
recommended: an Editor's pick is a suggestion, as every Editor change is; an open Word file keeps the old look until its session closes; the later of two picks is kept
default_if_no_answer: an Editor's pick is a suggestion, as every Editor change is; an open Word file keeps the old look until its session closes; the later of two picks is kept
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "an Editor's pick is a suggestion, as every Editor change is; an open Word file keeps the old look until its session closes; the later of two picks is kept"
```
