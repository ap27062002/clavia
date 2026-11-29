---
id: legal-template-version.open-publish-box
kind: action
thing: legal-template-version
verb: read
title: Open the Publish box, which says what publishing will do
feature: feat.templates-library.scope.publish
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.template-page.publish]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template, legal-template-version, legal-template-suggestion]
ours: no-code-yet
status: draft
old_ids: [legal-template-version.publish.r.the-button-follows-the-state -> legal-template-version.open-publish-box.r.the-button-follows-the-state, legal-template-version.publish.r.the-box-says-what-publishing-does -> legal-template-version.open-publish-box.r.the-box-says-what-publishing-does, legal-template-version.publish.r.publish-with-suggestions-waiting-warns -> legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns, legal-template-version.publish.r.a-restored-draft-is-published-with-publish -> legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish, legal-template-version.publish.r.the-words-for-a-restored-draft -> legal-template-version.open-publish-box.r.the-words-for-a-restored-draft, legal-template-version.publish.r.one-suggestion-waiting-words -> legal-template-version.open-publish-box.r.one-suggestion-waiting-words, legal-template-version.publish.x.three-buttons -> legal-template-version.open-publish-box.x.three-buttons, legal-template-version.publish.x.roger-cancels-v5 -> legal-template-version.open-publish-box.x.roger-cancels-v5, legal-template-version.publish.x.nothing-to-publish -> legal-template-version.open-publish-box.x.nothing-to-publish, legal-template-version.publish.x.old-msa-restored-and-published -> legal-template-version.open-publish-box.x.old-msa-restored-and-published, legal-template-version.publish.x.one-suggestion-waiting -> legal-template-version.open-publish-box.x.one-suggestion-waiting, legal-template-version.publish.k.confirm-first -> legal-template-version.open-publish-box.k.confirm-first, legal-template-version.publish.t.never-published-hover -> legal-template-version.open-publish-box.t.never-published-hover, legal-template-version.publish.t.published-hover -> legal-template-version.open-publish-box.t.published-hover, legal-template-version.publish.t.changes-since-hover -> legal-template-version.open-publish-box.t.changes-since-hover, legal-template-version.publish.t.suggestions-waiting -> legal-template-version.open-publish-box.t.suggestions-waiting, legal-template-version.publish.t.already-published-box -> legal-template-version.open-publish-box.t.already-published-box]
---

# Open the Publish box, which says what publishing will do

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-version-open-publish-box.md](../../answers/legal-template-version-open-publish-box.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The Publish button above the template shows the template's state: Publish when it was never published, Published
when nothing changed since its last Publish, and Publish when it has changes since, each with its own hover words.
Only the owner of a template and Legal Admins see it (legal-template-version.publish.r.who-may). Pressing it never
publishes: it opens a small box under it that says what publishing will do, names the version it would put in use
and the one it replaces, and warns when suggestions are still waiting. Publish vN in that box is
legal-template-version.publish; Cancel closes the box and changes nothing. Opening the box makes no call of its own: it shows
the template, its versions and its waiting suggestions as the page read them, and writes nothing. Nothing of it is built (`ours: no-code-yet`).

This page was split from legal-template-version.publish (chg.2026-11-29.split-template-publish), so that the button
and its box are one ticket and the publish itself is another.

## 2. Rules

#### legal-template-version.open-publish-box.r.the-button-follows-the-state · The Publish button reads the template's state
**The system shall** show the button above the template as Publish when the template was never published, as Published when it is Published with nothing changed since, and as Publish when it is Published with changes since, a newer version Clavia saved counting as a change (legal-template.c.has-unpublished-changes), each with its own hover words, and a press shall open the Publish box, never publish at once. A Draft brought back from the archive reads Publish too, by legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish.

```rule
id: legal-template-version.open-publish-box.r.the-button-follows-the-state
ears: ubiquitous
uses: [legal-template.c.has-unpublished-changes, legal-template.f.status, legal-template-version.f.number]
cases: [figures]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.open-publish-box.x.three-buttons]
sources:
  - pm:request-2026-11-26-templates.md "10.1 Publish: Never published · Publish · "
  - pm:request-2026-11-26-templates.md "10.1 Publish: Published, nothing changed since · Published · "
  - pm:request-2026-11-26-templates.md "10.1 Publish: Published, with changes since · Publish · "
  - pm:request-2026-11-26-templates.md "Clicking opens a small box:"
  - pm:request-2026-11-26-templates.md "Intake keeps using the published version until Publish, which puts the latest version in use"
```

#### legal-template-version.open-publish-box.r.the-box-says-what-publishing-does · The Publish box says what the next version does
**When** the owner or a Legal Admin presses Publish, **the system shall** open a small box under it: for a template never published, "Publish vN" in the first-time words, N the newest version Clavia saved ("Publish v1" for a template Clavia made and nobody has changed, "Publish v3" after two of Clavia's changes: legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next), or the next number when changes by hand follow it, and "Publish v1" for a draft that holds no version (a clone); "Publish vN" naming the version it replaces when one is published, N being the version Publish will put in use (legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use), each with Cancel and a Publish vN button; and, while the template is Published with nothing changed since the last Publish, "vN is published" with no button; Cancel closes the box and changes nothing.

```rule
id: legal-template-version.open-publish-box.r.the-box-says-what-publishing-does
ears: event
uses: [legal-template.c.has-unpublished-changes, legal-template-version.f.number]
cases: [confirm-first]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.open-publish-box.x.roger-cancels-v5, legal-template-version.open-publish-box.x.nothing-to-publish]
sources:
  - pm:request-2026-11-26-templates.md "First time: **"
  - pm:request-2026-11-26-templates.md "Replacing: **"
  - pm:request-2026-11-26-templates.md "Already published, no changes: **"
  - pm:request-2026-11-26-templates.md "(no button)."
  - pm:request-2026-11-26-templates.md "Intake keeps using the published version until Publish, which puts the latest version in use"
  - pm:request-2026-11-26-templates.md "the template Clavia made is v1, each Clavia change saves the next (v2, v3), and the first Publish puts the latest in use"
```

#### legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns · Publishing with suggestions waiting is allowed, with a warning
**While** two or more suggestions are waiting on the template, **when** the owner or a Legal Admin opens the Publish box, **the system shall** add to the box "N suggested changes are still waiting. They won't be in the published version." and still allow Publish.

```rule
id: legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns
ears: complex
uses: [legal-template-suggestion.f.state, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was]
cases: [figures]
states: [legal-template-suggestion.s.waiting]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.roger-publishes-v5]
sources:
  - pm:request-2026-11-26-templates.md "With suggestions waiting, added: "
  - pm:request-2026-11-26-templates.md "3 suggested changes are still waiting. They won't be in the published version."
  - pm:request-2026-11-26-templates.md "Publish with suggestions waiting: allowed, with a warning (10.1)."
```

The count is of suggestions in Waiting on this template, every change Word tracked that is still waiting,
whoever made it in Word, and everyone who can see the draft sees all of them (legal-template-suggestion.r.who-sees-the-marks). For exactly one waiting
suggestion this line does not show: the singular line of legal-template-version.open-publish-box.r.one-suggestion-waiting-words shows instead.

#### legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish · A Draft brought back from the archive is published with Publish
**While** a template is a Draft brought back from the archive, **when** the owner or a Legal Admin presses the button above it, **the system shall** show the button as Publish and offer Publish vN in the box, even when nothing has changed since its last published version, because a Draft is in use nowhere and becomes Published only through Publish.

```rule
id: legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish
ears: complex
uses: [legal-template.f.status, legal-template.restore, legal-template.c.has-unpublished-changes, legal-template-version.f.number, legal-template-version.r.version-numbers-are-never-reused]
cases: []
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.open-publish-box.x.old-msa-restored-and-published]
sources:
  - pm:request-2026-11-26-templates.md "2.4 Status: **Draft** · Being written; never published, or brought back from the archive · No · Yes"
  - pm:request-2026-11-26-templates.md "2.4 Status: Draft → Published · No — use Publish, which makes the version · "
  - pm:request-2026-11-26-templates.md "It always comes back as a **Draft**."
  - pm:request-2026-11-26-templates.md "Archived templates cannot be published (restore first)."
```

The request sends an Archived template back to use through "restore first", and a restored template
is a Draft, which only Publish makes Published. So the "Published, nothing changed since" state,
whose box has no button, never applies to a Draft: legal-template.c.has-unpublished-changes is false
for it, but the button still reads Publish. Its number is the next after the newest
(legal-template-version.r.version-numbers-are-never-reused). The hover and box words for this state
are legal-template-version.open-publish-box.r.the-words-for-a-restored-draft.

#### legal-template-version.open-publish-box.r.the-words-for-a-restored-draft · The hover and box words for a Draft brought back from the archive
**When** the owner or a Legal Admin points at or presses Publish on a Draft that was published before it was archived, **the system shall** show the never-published hover "Publish this template so people can create documents from it" and the first-time box with the next number, "Publish v4" with "Once v4 is published, everyone can use it in Intake and Use Template.".

```rule
id: legal-template-version.open-publish-box.r.the-words-for-a-restored-draft
ears: event
uses: [legal-template.f.status, legal-template-version.f.number]
cases: [figures]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.open-publish-box.x.old-msa-restored-and-published]
sources:
  - pm:request-2026-11-26-templates.md "10.1 Publish: Never published · Publish · "
  - pm:request-2026-11-26-templates.md "Once v1 is published, everyone can use it in Intake and Use Template."
  - pm:request-2026-11-26-templates.md "New documents are created from v4 today. v5 replaces it; v4 stays in the history."
  - pm:answers.md "the never-published hover and the first-time box with the next number:"
```

#### legal-template-version.open-publish-box.r.one-suggestion-waiting-words · The warning when one suggestion is waiting
**While** exactly one suggestion is waiting on the template, **when** the owner or a Legal Admin opens the Publish box, **the system shall** add "1 suggested change is still waiting. It won't be in the published version.".

```rule
id: legal-template-version.open-publish-box.r.one-suggestion-waiting-words
ears: complex
uses: [legal-template-suggestion.f.state, legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns]
cases: [figures]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.open-publish-box.x.one-suggestion-waiting]
sources:
  - pm:request-2026-11-26-templates.md "3 suggested changes are still waiting. They won't be in the published version."
  - pm:answers.md "1 suggested change is still waiting. It won't be in the published version."
```


## 3. Examples

```example
id: legal-template-version.open-publish-box.x.three-buttons
rules: [legal-template-version.open-publish-box.r.the-button-follows-the-state]
case: figures
states: [legal-template.s.draft, legal-template.s.published]
given:
  - "Mutual NDA" was never published; "Vendor MSA" is Published at v4 with nothing changed since; "SaaS MSA" is Published at v4 with a changed clause in its draft
when: Roger Bennett, a Legal Admin, points at the button above each
then:
  - "Mutual NDA" reads Publish, hover "Publish this template so people can create documents from it"
  - "Vendor MSA" reads Published, hover "New documents are created from v4"
  - "SaaS MSA" reads Publish, hover "v5 has changes. New documents are still created from v4"
  - read back: Roger reloads each template page; the three buttons and hovers read the same
proof: none
```

```example
id: legal-template-version.open-publish-box.x.roger-cancels-v5
rules: [legal-template-version.open-publish-box.r.the-box-says-what-publishing-does]
case: confirm-first
states: [legal-template.s.published]
given:
  - "SaaS MSA" is Published at v4 and its draft has changes
when: Roger presses Publish, reads the box, and presses Cancel
then:
  - the box read "Publish v5", "New documents are created from v4 today. v5 replaces it; v4 stays in the history.", Cancel and Publish v5
  - it closes and nothing changes
  - read back: Versions ▸ still lists v1 to v4 and the draft, and Details reads "v5 · v4 published"
proof: none
```

```example
id: legal-template-version.open-publish-box.x.nothing-to-publish
rules: [legal-template-version.open-publish-box.r.the-box-says-what-publishing-does]
case: confirm-first
states: [legal-template.s.published]
given:
  - "Vendor MSA" is Published at v4 with nothing changed since
when: Roger presses Published
then:
  - the box reads "v4 is published" and "New documents are created from this version. Change it here and publish again when it is ready." with no button
proof: none
```

```example
id: legal-template-version.open-publish-box.x.old-msa-restored-and-published
rules: [legal-template-version.open-publish-box.r.a-restored-draft-is-published-with-publish, legal-template-version.open-publish-box.r.the-words-for-a-restored-draft]
case: happy path
states: [legal-template.s.draft]
given:
  - "Old MSA" had v1 to v3 published, was archived, and Roger restored it; nobody has changed it since
when: Roger, a Legal Admin, opens it, points at the button above it, presses it and presses Publish v4
then:
  - the button reads Publish, not Published, and the box has a Publish v4 button
  - under the recommended words, the hover reads "Publish this template so people can create documents from it" and the box "Once v4 is published, everyone can use it in Intake and Use Template."
  - "v4 is published." shows, and "Old MSA" is Published at v4
  - read back: Roger reloads the list on Published; "Old MSA" is in it, and Versions ▸ lists v1 to v4
proof: none
```

```example
id: legal-template-version.open-publish-box.x.one-suggestion-waiting
rules: [legal-template-version.open-publish-box.r.one-suggestion-waiting-words]
case: figures
states: [legal-template-suggestion.s.waiting]
given:
  - "Mutual NDA" is Published at v1, with changes since and one suggestion of Nora's waiting
when: Ana, its owner, presses Publish
then:
  - the box adds "1 suggested change is still waiting. It won't be in the published version."
  - read back: Ana presses Cancel, reloads the page and presses Publish again; the box reads the same
proof: none
```


## 4. Ripple
None: opening the box changes no link.

## 5. People part way through
None: opening the box reads the template and moves nothing on it; a person in Word is met by the publish itself (legal-template-version.publish~legal-template.s.open-in-word).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-version.open-publish-box.k.same-time | same-time | n/a: opening the box writes nothing; two people pressing Publish vN at once is legal-template-version.publish.r.two-publishes-at-once-make-one-version |
| legal-template-version.open-publish-box.k.copy | copy | n/a: nothing is written, so nothing can be copied |
| legal-template-version.open-publish-box.k.outside | outside | n/a: the box is drawn in the app and sends nothing out of it |
| legal-template-version.open-publish-box.k.who-may | who-may | legal-template-version.publish.r.who-may |
| legal-template-version.open-publish-box.k.time | time | n/a: the box shows the template as the page last read it, and its version number and count are worked out again at the press of Publish vN (legal-template-version.publish.r.the-draft-as-it-stands-at-the-press); nothing is scheduled |
| legal-template-version.open-publish-box.k.scope | scope | n/a: it reads the one template the page shows, with its versions and its waiting suggestions; no workspace or team is picked, it follows no search, filter or sort of the Templates list, and it reads the whole of that one template, never a page of rows |
| legal-template-version.open-publish-box.k.server-check | server-check | n/a: the box makes no call of its own and writes nothing; it shows what the template page already read, and the server checks the publish itself (legal-template.r.the-server-checks-every-action) |
| legal-template-version.open-publish-box.k.deleted-link | deleted-link | n/a: opening the box sends nothing; a Publish vN pressed in it after the template is gone is refused by legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template-version.open-publish-box.k.empty-input | empty-input | n/a: the box takes no input; a draft that holds no version, a clone, reads "Publish v1" (legal-template-version.open-publish-box.r.the-box-says-what-publishing-does) |
| legal-template-version.open-publish-box.k.read-cap | read-cap | n/a: it reads one template and counts its waiting suggestions; it lists no rows to a person |
| legal-template-version.open-publish-box.k.confirm-first | confirm-first | legal-template-version.open-publish-box.r.the-box-says-what-publishing-does |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-version.open-publish-box.t.never-published-hover | screen.template-page.publish | Publish, hover: Publish this template so people can create documents from it | the button opens the box; a template never published is offered nowhere until v1 is published | legal-template-version.open-publish-box.r.the-button-follows-the-state | n/a: no code yet |
| legal-template-version.open-publish-box.t.published-hover | screen.template-page.publish | Published, hover: New documents are created from vN | Intake and Use Template draft from vN, the last published version; the button opens the box with no Publish button in it | legal-template-version.open-publish-box.r.the-button-follows-the-state | n/a: no code yet |
| legal-template-version.open-publish-box.t.changes-since-hover | screen.template-page.publish | Publish, hover: vN has changes. New documents are still created from vM | the draft holds changes saved since vM was published, or Clavia saved vN since; documents are still drafted from vM until the next Publish | legal-template-version.open-publish-box.r.the-button-follows-the-state | n/a: no code yet |
| legal-template-version.open-publish-box.t.suggestions-waiting | screen.template-publish-box.publish | 3 suggested changes are still waiting. They won't be in the published version. | every waiting suggestion is counted, each a change Word tracked, whoever made it; they stay waiting and are left out of the version | legal-template-version.open-publish-box.r.publish-with-suggestions-waiting-warns | n/a: no code yet |
| legal-template-version.open-publish-box.t.already-published-box | screen.template-page.publish | v4 is published · New documents are created from this version. Change it here and publish again when it is ready. | nothing has changed since v4, so there is no button; a change to the draft starts v5 (legal-template.update is the way to change it) | legal-template-version.open-publish-box.r.the-box-says-what-publishing-does | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-publish-a-restored-draft-words
blocks: [legal-template-version.open-publish-box.r.the-words-for-a-restored-draft]
ask: A template published up to v3 is archived and restored, so it is a Draft that is in use nowhere. Its button reads Publish. Which hover and box words does it show?
options: [the never-published hover and the first-time box with the next number: "Publish v4", "Once v4 is published, everyone can use it in Intake and Use Template." (recommended) | the replacing box: "Publish v4", "v3 was in use before it was archived. v4 replaces it; v3 stays in the history." | new words of the PM's]
recommended: the never-published hover and the first-time box with the next number: "Publish v4", "Once v4 is published, everyone can use it in Intake and Use Template."
default_if_no_answer: the never-published hover and the first-time box with the next number: "Publish v4", "Once v4 is published, everyone can use it in Intake and Use Template."
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the never-published hover and the first-time box with the next number:"
```

Recommended because nothing is drafted from a Draft, so the replacing words ("New documents are
created from v4 today") would say something untrue, and the first-time words are true for it.

```question
id: q.legal-template-publish-one-suggestion-waiting-words
blocks: [legal-template-version.open-publish-box.r.one-suggestion-waiting-words]
ask: The Publish box warns "3 suggested changes are still waiting. They won't be in the published version." What does it say when one suggestion is waiting?
options: [1 suggested change is still waiting. It won't be in the published version. (recommended) | 1 suggested changes are still waiting. They won't be in the published version. (the request's words with N as 1)]
recommended: 1 suggested change is still waiting. It won't be in the published version.
default_if_no_answer: 1 suggested change is still waiting. It won't be in the published version.
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "1 suggested change is still waiting. It won't be in the published version."
```

Recommended because it is the request's sentence in the singular, and changes nothing else.

