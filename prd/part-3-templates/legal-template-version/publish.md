---
id: legal-template-version.publish
kind: action
thing: legal-template-version
verb: create
title: Publish a template, putting its latest version in use
feature: feat.templates-library.scope.publish
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.template-publish-box.publish]
started_by: []
touches: [legal-template-version.l.template, legal-template-suggestion.l.template, legal-request.l.templates]
writes_fields: [legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details, legal-template-version.f.published-by, legal-template-version.f.published-on, legal-template.f.status, legal-template.f.last-updated]
writes_history: [kind.legal-template-activity.published]
edits_kinds: []
reads: [legal-template, legal-template-suggestion]
ours: no-code-yet
status: draft
old_ids: []
---

# Publish a template, putting its latest version in use

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-version-publish.md](../../answers/legal-template-version-publish.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner of a template, or a Legal Admin, presses **Publish** above the template; a small box says
what publishing will do, and **Publish vN** in it puts the template's latest version in use and sets
the template Published: from then on Intake and Use Template draft from it
(legal-template.r.drafts-come-from-the-published-version). The latest version may be one Clavia saved
when it changed the draft (legal-template-version.r.each-clavia-change-saves-a-version); when the draft
holds no change since it, Publish makes no new number. When the draft holds changes no version has,
typed by hand or made in Word, Publish makes the next number from it. Earlier versions
stay in the history, read only (legal-template-version.r.every-published-version-is-kept-and-opens-read-only).
Only accepted wording goes in; suggestions still waiting stay waiting and are named in the box. Since
27 Nov the only suggestions are the changes Word tracked, because someone turned on Word's own Track
changes, whoever made them; nobody's change is a suggestion because they are an Editor
(dec.2026-11-27.editors-edit-the-draft-directly). Whichever edit mode the company has set, Publish is
offered: in Word mode, where the template's content is read only in Clavia, Publish still works in Clavia
(legal-template.r.in-word-mode-the-content-is-read-only-in-clavia), though not while someone has the
template open in Word (legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft). A
name another Published template already has is refused. An Archived template is never published.
There is no approval in this version and no Unpublish (legal-template.r.there-is-no-unpublish).
Nothing of it is built (`ours: no-code-yet`): today Publish sets a status in browser memory
(legal-template.conflict.screens-read-another-store).

The Status cell and the Status row in Details never publish: picking Published there is refused
(legal-template.r.only-the-allowed-status-changes-are-offered), and the message is row
legal-template-version.publish.t.use-publish below. Publish moves Last updated
(legal-template.r.a-status-change-and-last-updated).

## 2. Rules

#### legal-template-version.publish.r.who-may · Only the owner or a Legal Admin publishes
**The system shall** offer the Publish button, and accept a publish, only from the template's owner or a Legal Admin, with no approval step in this version; an Editor, a Commenter and everyone else see no Publish button.

```rule
id: legal-template-version.publish.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-manage, legal-template.f.owner]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-26.owner-or-legal-admin-publishes
questions: []
examples: [legal-template-version.publish.x.matt-sees-no-publish, legal-template-version.publish.x.grace-publishes-v1]
sources:
  - pm:request-2026-11-26-templates.md "Publishing is done by the owner or a Legal Admin with the Publish button above the template"
  - pm:request-2026-11-26-templates.md "3.2 Roles: Publish · The owner or a Legal Admin"
  - pm:request-2026-11-26-templates.md "the owner or a Legal Admin publishes, with no approval in this version"
  - pm:request-2026-11-26-templates.md "Approval before publishing comes later (section 15)."
```

The server refuses a publish from anyone else (legal-template.r.the-server-checks-every-action).

#### legal-template-version.publish.r.the-button-follows-the-state · The Publish button reads the template's state
**The system shall** show the button above the template as Publish when the template was never published, as Published when it is Published with nothing changed since, and as Publish when it is Published with changes since, a newer version Clavia saved counting as a change (legal-template.c.has-unpublished-changes), each with its own hover words, and a press shall open the Publish box, never publish at once. A Draft brought back from the archive reads Publish too, by legal-template-version.publish.r.a-restored-draft-is-published-with-publish.

```rule
id: legal-template-version.publish.r.the-button-follows-the-state
ears: ubiquitous
uses: [legal-template.c.has-unpublished-changes, legal-template.f.status, legal-template-version.f.number]
cases: [figures]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.three-buttons]
sources:
  - pm:request-2026-11-26-templates.md "10.1 Publish: Never published · Publish · "
  - pm:request-2026-11-26-templates.md "10.1 Publish: Published, nothing changed since · Published · "
  - pm:request-2026-11-26-templates.md "10.1 Publish: Published, with changes since · Publish · "
  - pm:request-2026-11-26-templates.md "Clicking opens a small box:"
  - pm:request-2026-11-26-templates.md "Intake keeps using the published version until Publish, which puts the latest version in use"
```

#### legal-template-version.publish.r.the-box-says-what-publishing-does · The Publish box says what the next version does
**When** the owner or a Legal Admin presses Publish, **the system shall** open a small box under it: for a template never published, "Publish vN" in the first-time words, N the newest version Clavia saved ("Publish v1" for a template Clavia made and nobody has changed, "Publish v3" after two of Clavia's changes: legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next), or the next number when changes by hand follow it, and "Publish v1" for a draft that holds no version (a clone); "Publish vN" naming the version it replaces when one is published, N being the version Publish will put in use (legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use), each with Cancel and a Publish vN button; and, while the template is Published with nothing changed since the last Publish, "vN is published" with no button; Cancel closes the box and changes nothing.

```rule
id: legal-template-version.publish.r.the-box-says-what-publishing-does
ears: event
uses: [legal-template.c.has-unpublished-changes, legal-template-version.f.number]
cases: [confirm-first]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.roger-cancels-v5, legal-template-version.publish.x.nothing-to-publish]
sources:
  - pm:request-2026-11-26-templates.md "First time: **"
  - pm:request-2026-11-26-templates.md "Replacing: **"
  - pm:request-2026-11-26-templates.md "Already published, no changes: **"
  - pm:request-2026-11-26-templates.md "(no button)."
  - pm:request-2026-11-26-templates.md "Intake keeps using the published version until Publish, which puts the latest version in use"
  - pm:request-2026-11-26-templates.md "the template Clavia made is v1, each Clavia change saves the next (v2, v3), and the first Publish puts the latest in use"
```

#### legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use · Publish puts the latest version in use, making the next number only for changes no version has
**When** the owner or a Legal Admin presses Publish vN in the box, **the system shall** put version N in use: when the draft is exactly as the newest version Clavia saved (no change since it), version N is that version, and Publish writes only who published it and when on it, with no new number; when no version newer than the one in use exists and the draft has changes, Publish writes version N, one more than the template's newest, from the draft's accepted wording and its fields as they stand at the press, made by Publish, naming who published it and when. Either way it sets the template Published, writes the Activity line "published vN", says "vN is published.", and from then on drafts every new document in Intake and Use Template from version N. A draft with changes typed by hand or made in Word after the newest version Clavia saved is legal-template-version.publish.r.changes-by-hand-after-a-clavia-version.

```rule
id: legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use
ears: event
uses: [legal-template-version.f.number, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.published-by, legal-template-version.f.published-on, legal-template.f.status, legal-template.f.owner, legal-template.f.shared-with, legal-template.f.conversation, conv.messages.r.every-message-uses-the-one-message-area]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-26.owner-or-legal-admin-publishes
questions: []
examples: [legal-template-version.publish.x.roger-publishes-v6-saved-by-clavia, legal-template-version.publish.x.grace-publishes-v1, legal-template-version.publish.x.roger-publishes-v5, legal-template-version.publish.x.the-renamed-copy-publishes]
sources:
  - pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use."
  - pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity, and says"
  - pm:request-2026-11-26-templates.md "v5 is published."
  - pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes."
  - pm:request-2026-11-26-templates.md "Intake keeps using the published version until Publish, which puts the latest version in use"
```

Publish changes nothing of who sees or works on the draft: the owner, the share list and the
conversation stay as they were, and everyone may now see and use the published version
(legal-template.r.a-published-template-is-seen-by-everyone). Its number is the next after the newest,
never one reused (legal-template-version.r.version-numbers-are-never-reused). The name, type,
language, jurisdiction and placeholder style go into the version too
(legal-template-version.f.details, dec.2026-11-27.a-version-holds-the-details-too).

#### legal-template-version.publish.r.changes-by-hand-after-a-clavia-version · Changes by hand after the newest version Clavia saved
**While** the draft holds changes typed by hand, made in Word, accepted from a suggestion or written by Restore this version after the newest version Clavia saved, **when** the owner or a Legal Admin publishes, **the system shall** make the next number from the draft as it stands at the press, made by Publish, and put it in use, so the version Clavia saved stays in Versions ▸ and is never in use; the box reads "Publish v7" over Clavia's v6.

```rule
id: legal-template-version.publish.r.changes-by-hand-after-a-clavia-version
ears: complex
uses: [legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.wording, legal-template.c.has-unpublished-changes, legal-template-version.r.each-clavia-change-saves-a-version]
cases: [changed-while-open]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-11-27.publish-after-hand-changes-makes-the-next-number
questions: [q.legal-template-version-publish-after-changes-by-hand]
examples: [legal-template-version.publish.x.roger-types-after-clavia-saved-v6]
sources:
  - pm:answers.md "make the next number, v7, from the draft as it stands, and put v7 in use; v6 stays in Versions ▸, never in use"
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

#### legal-template-version.publish.r.only-accepted-wording-is-published · Only accepted wording is published
**When** a template is published, **the system shall** put into the version only the draft's own wording, accepted suggestions included, and leave every suggestion still waiting out of it, waiting as before.

```rule
id: legal-template-version.publish.r.only-accepted-wording-is-published
ears: event
uses: [legal-template-version.f.wording, legal-template-suggestion.f.state, legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.roger-publishes-v5]
sources:
  - pm:request-2026-11-26-templates.md "Only accepted wording is published. Archived templates cannot be published (restore first)."
  - pm:request-2026-11-26-templates.md "Only accepted text is published."
```

#### legal-template-version.publish.r.publish-with-suggestions-waiting-warns · Publishing with suggestions waiting is allowed, with a warning
**While** two or more suggestions are waiting on the template, **when** the owner or a Legal Admin opens the Publish box, **the system shall** add to the box "N suggested changes are still waiting. They won't be in the published version." and still allow Publish.

```rule
id: legal-template-version.publish.r.publish-with-suggestions-waiting-warns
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
suggestion this line does not show: the singular line of legal-template-version.publish.r.one-suggestion-waiting-words shows instead.

#### legal-template-version.publish.r.a-taken-name-is-refused · A name another published template has is refused
**If** another Published template has the same name as this one, compared ignoring upper and lower case and spaces at the ends, **then the system shall** refuse the publish, change nothing, and say "Another published template is called <name>. Rename this one before publishing."

```rule
id: legal-template-version.publish.r.a-taken-name-is-refused
ears: unwanted
uses: [legal-template.c.name-is-free, legal-template.f.title, legal-template.update]
cases: [bad-input]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.a-second-mutual-nda-is-refused, legal-template-version.publish.x.the-renamed-copy-publishes]
sources:
  - pm:request-2026-11-26-templates.md "**Refused**, with nothing changed, when another published template has the same name:"
  - pm:request-2026-11-26-templates.md "Another published template is called <name>. Rename this one before publishing."
  - pm:request-2026-11-26-templates.md "A draft may hold any name; the check is made at Publish."
```

The test is legal-template.c.name-is-free; the rule of the library is
legal-template.r.two-published-templates-never-share-a-name. The way out the message names is a
rename (legal-template.update).

#### legal-template-version.publish.r.an-archived-template-is-not-published · An archived template is not published
**If** a publish arrives for a template that is Archived, **then the system shall** refuse it and change nothing; the template page of an Archived template shows no Publish button, and it is published again only after Restore brings it back as a Draft.

```rule
id: legal-template-version.publish.r.an-archived-template-is-not-published
ears: unwanted
uses: [legal-template.f.status, legal-template.restore]
cases: [locked]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.old-msa-cannot-publish, legal-template-version.publish.x.grace-publishes-v1]
sources:
  - pm:request-2026-11-26-templates.md "Only accepted wording is published. Archived templates cannot be published (restore first)."
  - pm:request-2026-11-26-templates.md "2.4 Status: Archived → Published · No · "
```

#### legal-template-version.publish.r.a-restored-draft-is-published-with-publish · A Draft brought back from the archive is published with Publish
**While** a template is a Draft brought back from the archive, **when** the owner or a Legal Admin presses the button above it, **the system shall** show the button as Publish and offer Publish vN in the box, even when nothing has changed since its last published version, because a Draft is in use nowhere and becomes Published only through Publish.

```rule
id: legal-template-version.publish.r.a-restored-draft-is-published-with-publish
ears: complex
uses: [legal-template.f.status, legal-template.restore, legal-template.c.has-unpublished-changes, legal-template-version.f.number, legal-template-version.r.version-numbers-are-never-reused]
cases: []
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.old-msa-restored-and-published]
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
are legal-template-version.publish.r.the-words-for-a-restored-draft.

#### legal-template-version.publish.r.the-words-for-a-restored-draft · The hover and box words for a Draft brought back from the archive
**When** the owner or a Legal Admin points at or presses Publish on a Draft that was published before it was archived, **the system shall** show the never-published hover "Publish this template so people can create documents from it" and the first-time box with the next number, "Publish v4" with "Once v4 is published, everyone can use it in Intake and Use Template.".

```rule
id: legal-template-version.publish.r.the-words-for-a-restored-draft
ears: event
uses: [legal-template.f.status, legal-template-version.f.number]
cases: [figures]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.old-msa-restored-and-published]
sources:
  - pm:request-2026-11-26-templates.md "10.1 Publish: Never published · Publish · "
  - pm:request-2026-11-26-templates.md "Once v1 is published, everyone can use it in Intake and Use Template."
  - pm:request-2026-11-26-templates.md "New documents are created from v4 today. v5 replaces it; v4 stays in the history."
  - pm:answers.md "the never-published hover and the first-time box with the next number:"
```

#### legal-template-version.publish.r.two-same-name-publishes-at-once · Two templates with one name published at once
**If** two different templates with the same name are published at the same moment, so that neither is Published when the other's name check runs, **then the system shall** let only the first to land become Published and refuse the second with "Another published template is called <name>. Rename this one before publishing.", the name check and the status change landing as one step.

```rule
id: legal-template-version.publish.r.two-same-name-publishes-at-once
ears: unwanted
uses: [legal-template.c.name-is-free, legal-template.f.title, legal-template.f.status, legal-template.r.two-published-templates-never-share-a-name, legal-template.update]
cases: [same-time]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.two-mutual-ndas-at-once]
sources:
  - pm:request-2026-11-26-templates.md "**Refused**, with nothing changed, when another published template has the same name:"
  - pm:request-2026-11-26-templates.md "Another published template is called <name>. Rename this one before publishing."
  - pm:answers.md "the first to land is Published; the second is refused with"
```

The request gives the name check one moment, the press, and says nothing of two presses on two
templates; without one step for the check and the status, both checks pass and
legal-template.r.two-published-templates-never-share-a-name breaks.

#### legal-template-version.publish.r.one-suggestion-waiting-words · The warning when one suggestion is waiting
**While** exactly one suggestion is waiting on the template, **when** the owner or a Legal Admin opens the Publish box, **the system shall** add "1 suggested change is still waiting. It won't be in the published version.".

```rule
id: legal-template-version.publish.r.one-suggestion-waiting-words
ears: complex
uses: [legal-template-suggestion.f.state, legal-template-version.publish.r.publish-with-suggestions-waiting-warns]
cases: [figures]
states: [legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.one-suggestion-waiting]
sources:
  - pm:request-2026-11-26-templates.md "3 suggested changes are still waiting. They won't be in the published version."
  - pm:answers.md "1 suggested change is still waiting. It won't be in the published version."
```

#### legal-template-version.publish.r.two-publishes-at-once-make-one-version · Two publishes pressed at once make one version
**If** two people press Publish on one template at the same moment, **then the system shall** make one version from the first, and the second shall find nothing changed since and make none.

```rule
id: legal-template-version.publish.r.two-publishes-at-once-make-one-version
ears: unwanted
uses: [legal-template-version.f.number, legal-template.c.has-unpublished-changes]
cases: [same-time]
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.grace-and-roger-press-together]
sources:
  - pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use."
  - pm:answers.md "one version from the first press, the second finds nothing changed and makes none; the draft is taken as it stands at the press; a lost answer reads again for up to 30 seconds before it says nothing was made"
```

#### legal-template-version.publish.r.the-draft-as-it-stands-at-the-press · Publish takes the draft as it stands at the press
**When** the draft changes while the Publish box is open (someone types, Clavia changes it, a suggestion is accepted), **the system shall** publish the draft as it stands when Publish vN is pressed, the change included, and the box's version number and count of waiting suggestions shall be worked out again at the press.

```rule
id: legal-template-version.publish.r.the-draft-as-it-stands-at-the-press
ears: event
uses: [legal-template-version.f.wording, legal-template-suggestion.f.state]
cases: [changed-while-open]
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.matt-is-accepted-while-the-box-is-open]
sources:
  - pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use."
  - pm:answers.md "one version from the first press, the second finds nothing changed and makes none; the draft is taken as it stands at the press; a lost answer reads again for up to 30 seconds before it says nothing was made"
```

#### legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft · Publish is stopped while someone has the template open in Word
**If** the owner or a Legal Admin presses Publish while someone has the template open in Word, **then the system shall** stop the publish, make no version, and tell them that Word editing is still going on, as Intake stops a send for signature while a Word session is open (legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open); once the session closes and its changes are in the draft, Publish works.

```rule
id: legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft
ears: unwanted
uses: [legal-template.f.editor-file, legal-template-version.f.wording, legal-document.reclaim-as-version.r.sending-for-signature-is-refused-while-a-session-is-open]
cases: [in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.publish-while-matt-is-in-word]
sources:
  - pm:request-2026-11-26-templates.md "when the Word session closes, its changes come back into the **draft** (no version)."
  - pm:answers.md "Publish while someone has the template open in Word behaves as Intake's send for signature while a Word session is open: it is stopped, and the person is told Word editing is still going on"
  - pm:answers.md "The way we show warning in intake before send for signature"
```

#### legal-template-version.publish.r.a-lost-answer-looks-again · A lost answer looks again before it says nothing was made
**If** the answer to Publish vN is lost (a timeout, a 502 or a 504), **then the system shall** show that it is still publishing and read the template again for up to 30 seconds; when the version is there it shall show "vN is published." as for an answer, and only when it is still not there shall it say the publish did not go through and leave the box open to try again.

```rule
id: legal-template-version.publish.r.a-lost-answer-looks-again
ears: unwanted
uses: [legal-template-version.f.number]
cases: [lost-answer, call-fails]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template-version.publish.x.the-answer-is-lost]
sources:
  - pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity, and says"
  - pm:answers.md "one version from the first press, the second finds nothing changed and makes none; the draft is taken as it stands at the press; a lost answer reads again for up to 30 seconds before it says nothing was made"
```

#### legal-template-version.publish.r.the-version-and-the-status-land-together · The version and the status land together
**If** writing the version or setting the status fails part way, **then the system shall** undo the other, so the template never stands Published with no new version, nor holds a new version while still a Draft, and shall say the publish did not go through.

```rule
id: legal-template-version.publish.r.the-version-and-the-status-land-together
ears: unwanted
uses: [legal-template.f.status, legal-template-version.f.number]
cases: [part-done, call-fails]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-11-29.a-half-done-publish-is-undone
questions: []
examples: [legal-template-version.publish.x.the-status-write-fails]
sources:
  - pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity, and says"
  - pm:answers.md "the other is undone: no new version is kept, the template stays a Draft, and the person is told the publish did not go through"
```

## 3. Examples

```example
id: legal-template-version.publish.x.matt-sees-no-publish
rules: [legal-template-version.publish.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Matt Rivera is an Editor of the Draft "Mutual NDA", which Grace owns
when: Matt opens the template page
then:
  - the header has no Publish button
  - a publish call Matt sends straight to the server is refused and the template stays a Draft at v1
proof: none
```

```example
id: legal-template-version.publish.x.three-buttons
rules: [legal-template-version.publish.r.the-button-follows-the-state]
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
id: legal-template-version.publish.x.roger-cancels-v5
rules: [legal-template-version.publish.r.the-box-says-what-publishing-does]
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
id: legal-template-version.publish.x.nothing-to-publish
rules: [legal-template-version.publish.r.the-box-says-what-publishing-does]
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
id: legal-template-version.publish.x.grace-publishes-v1
rules: [legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.who-may, legal-template-version.publish.r.an-archived-template-is-not-published]
case: happy path
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior, owns the Draft "Mutual NDA", shown as v1, shared with Matt Rivera as Editor
when: Grace presses Publish, reads "Publish v1" and "Once v1 is published, everyone can use it in Intake and Use Template.", and presses Publish v1
then:
  - the message says "v1 is published." and the button reads Published
  - Activity's top line reads "You published v1" with v1 as a tag
  - Matt is still its Editor, and Grace still its owner
  - read back: Priya, Non-legal, reloads the Templates list and sees "Mutual NDA" Published at v1, and New Request's "Our templates" offers it
proof: none
```

```example
id: legal-template-version.publish.x.roger-publishes-v5
rules: [legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.r.only-accepted-wording-is-published, legal-template-version.publish.r.publish-with-suggestions-waiting-warns]
case: happy path
states: [legal-template.s.published, legal-template-suggestion.s.waiting]
given:
  - "SaaS MSA" is Published at v4; its draft has a new liability clause Roger typed and one accepted suggestion, a change Matt Rivera made in Word with Track changes on
  - three more of Matt's tracked changes wait as suggestions
when: Roger opens the box, reads "3 suggested changes are still waiting. They won't be in the published version.", and presses Publish v5
then:
  - v5 holds the new liability clause and the accepted suggestion, and none of the three waiting ones
  - the three stay waiting, marked as before
  - read back: Priya makes a draft from "SaaS MSA" with Use Template; it has v5's liability clause and none of the three waiting changes, and Versions ▸ lists v1 to v5
proof: none
```

```example
id: legal-template-version.publish.x.roger-publishes-v6-saved-by-clavia
rules: [legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use]
case: n/a: a plain behaviour, the latest version saved by Clavia
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4; on Roger's asks Clavia saved v5 and then v6, and nothing changed after v6
when: Roger opens the box and presses Publish v6
then:
  - the box read "Publish v6" and "New documents are created from v4 today. v6 replaces it; v4 stays in the history."
  - no new number is made: v6 is put in use, naming Roger and the time, and v5 stays in Versions ▸, never in use
  - read back: Priya makes a draft from "Mutual NDA (UK)" with Use Template; it has v6's wording, and Versions ▸ still ends at v6
proof: none
```

```example
id: legal-template-version.publish.x.roger-types-after-clavia-saved-v6
rules: [legal-template-version.publish.r.changes-by-hand-after-a-clavia-version]
case: changed-while-open
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, and Clavia saved v6 on Roger's ask; then Roger typed a sentence into clause 2
when: Roger publishes
then:
  - the box reads "Publish v7", and v7 is made from the draft with Roger's sentence and put in use
  - v6 stays in Versions ▸, marked as made by Clavia, never in use
  - read back: Roger reloads; Details reads "v7", and Intake offers it from v7
proof: none
```

```example
id: legal-template-version.publish.x.a-second-mutual-nda-is-refused
rules: [legal-template-version.publish.r.a-taken-name-is-refused]
case: bad-input
states: [legal-template.s.draft]
given:
  - "Mutual NDA" is Published; Nora's Draft is named " mutual nda "
when: Nora publishes her Draft
then:
  - the message says "Another published template is called Mutual NDA. Rename this one before publishing."
  - her Draft stays a Draft at v1, with no version made and no Activity line
proof: none
```

```example
id: legal-template-version.publish.x.the-renamed-copy-publishes
rules: [legal-template-version.publish.r.a-taken-name-is-refused, legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use]
case: bad-input
states: [legal-template.s.draft]
given:
  - "Mutual NDA" is Published, and Nora has renamed her Draft "Mutual NDA (UK)"; an Archived template is also called "Mutual NDA (UK)"
when: Nora publishes it
then:
  - it is published as v1: the Archived template's name does not count
  - read back: the Templates list shows "Mutual NDA (UK)" Published at v1
proof: none
```

```example
id: legal-template-version.publish.x.old-msa-cannot-publish
rules: [legal-template-version.publish.r.an-archived-template-is-not-published]
case: locked
states: [legal-template.s.archived]
given:
  - "Old MSA" is Archived, with v1 to v3 published
when: Roger opens it, and then sends legal-template-version.publish for it straight to the server
then:
  - the header shows no Publish button
  - the call is refused, and "Old MSA" stays Archived with v1 to v3
proof: none
```

```example
id: legal-template-version.publish.x.old-msa-restored-and-published
rules: [legal-template-version.publish.r.a-restored-draft-is-published-with-publish, legal-template-version.publish.r.the-words-for-a-restored-draft]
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
id: legal-template-version.publish.x.two-mutual-ndas-at-once
rules: [legal-template-version.publish.r.two-same-name-publishes-at-once]
case: same-time
states: [legal-template.s.draft]
given:
  - Grace owns a Draft "Mutual NDA" and Roger owns another Draft "Mutual NDA"; no Published template has that name
when: Grace presses Publish v1 on hers and Roger presses Publish v1 on his in the same moment, and Grace's lands first
then:
  - Grace's "Mutual NDA" is Published at v1
  - Roger sees "Another published template is called Mutual NDA. Rename this one before publishing." and his stays a Draft with no version
  - read back: Roger reloads the list on Published; it holds one "Mutual NDA", Grace's
proof: none
```

```example
id: legal-template-version.publish.x.one-suggestion-waiting
rules: [legal-template-version.publish.r.one-suggestion-waiting-words]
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

```example
id: legal-template-version.publish.x.grace-and-roger-press-together
rules: [legal-template-version.publish.r.two-publishes-at-once-make-one-version]
case: same-time
states: [legal-template.s.published]
given:
  - "SaaS MSA" is Published at v4 with changes in its draft; Grace owns it and Roger is a Legal Admin
when: both press Publish v5 in the same second
then:
  - one v5 is made and one Activity line written
  - the later press finds nothing changed since and shows "v5 is published" with no button
proof: none
```

```example
id: legal-template-version.publish.x.matt-is-accepted-while-the-box-is-open
rules: [legal-template-version.publish.r.the-draft-as-it-stands-at-the-press]
case: changed-while-open
states: [legal-template.s.published]
given:
  - Grace has the Publish box of "SaaS MSA" open, reading "Publish v5" and "2 suggested changes are still waiting."
when: Roger accepts one of the two in another tab, then Grace presses Publish v5
then:
  - v5 holds the change Roger accepted, and one suggestion is still waiting
  - read back: Grace reopens the box; it reads "v5 is published" and nothing about two waiting
proof: none
```

```example
id: legal-template-version.publish.x.publish-while-matt-is-in-word
rules: [legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - Matt Rivera, its Editor, has "SaaS MSA" open in Word and has typed a change there; it has not come back yet
when: Roger presses Publish v5
then:
  - no v5 is made, and Roger is told Word editing is still going on
  - read back: when Matt's session closes, his change is in the draft, and Roger's next Publish makes v5 holding it
proof: none
```

```example
id: legal-template-version.publish.x.the-answer-is-lost
rules: [legal-template-version.publish.r.a-lost-answer-looks-again]
case: lost-answer
states: [legal-template.s.draft]
given:
  - Grace presses Publish v1 on "Mutual NDA", and the answer times out while the write still runs
when: the write lands 4 seconds later
then:
  - the screen shows it is still publishing, finds v1 on its next read, and says "v1 is published."
  - read back: Versions ▸ lists one v1, not two
proof: none
```

```example
id: legal-template-version.publish.x.the-status-write-fails
rules: [legal-template-version.publish.r.the-version-and-the-status-land-together]
case: call-fails
states: [legal-template.s.draft]
given:
  - Grace presses Publish v1, the version is written, and setting the status to Published fails
when: the publish ends
then:
  - under the recommended answer, no v1 is kept, "Mutual NDA" stays a Draft, and the message says the publish did not go through
  - read back: Versions ▸ lists only the draft
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-version.publish~legal-template-version.l.template | legal-template-version.l.template | keep | version N is put in use, made now or saved by Clavia before; every earlier version is kept unchanged and still opens read only | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | decided | see legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |
| legal-template-version.publish~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | a suggestion still waiting stays waiting, marked as before, and is not in the version | legal-template-version.publish.r.only-accepted-wording-is-published | decided | see legal-template-version.publish.r.only-accepted-wording-is-published |
| legal-template-version.publish~legal-request.l.templates | legal-request.l.templates | old-for-started | a request whose document was already drafted from the earlier version keeps that document; a draft made after the publish comes from version N | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | decided | see legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template-version.publish~legal-template.s.open-in-word | legal-template.s.open-in-word | block | the person in Word keeps working; the publish is stopped with the warning that Word editing is still going on, until their session closes | legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | decided | see legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft |

**Word follows Intake.** Publishing while a person works in Word is done as Intake does it ([legal-document.reclaim-as-version](../../part-4-requests/legal-document/reclaim-as-version.md)), and changes when Intake's Word update lands.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template-version.publish.k.same-time | same-time | legal-template-version.publish.r.two-publishes-at-once-make-one-version |
| legal-template-version.publish.k.same-name-at-once | same-name-at-once | legal-template-version.publish.r.two-same-name-publishes-at-once |
| legal-template-version.publish.k.copy | copy | n/a: a version is never copied, and a clone of the template writes no version (legal-template.clone) |
| legal-template-version.publish.k.outside | outside | n/a: Publish sends nothing out of the app; Intake and Use Template read the version inside it, and no one is told by email |
| legal-template-version.publish.k.who-may | who-may | legal-template-version.publish.r.who-may |
| legal-template-version.publish.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template-version.publish.k.time | time | n/a: the version is made at the press and is in use at once; nothing is scheduled |
| legal-template-version.publish.k.part-done | part-done | legal-template-version.publish.r.the-version-and-the-status-land-together |
| legal-template-version.publish.k.call-fails | call-fails | legal-template-version.publish.x.the-status-write-fails |
| legal-template-version.publish.k.changed-while-open | changed-while-open | legal-template-version.publish.r.the-draft-as-it-stands-at-the-press |
| legal-template-version.publish.k.empty-input | empty-input | n/a: Publish takes no input of its own; a template with no wording or no fields is published as it stands, and a blank name cannot be saved (legal-template.update.r.a-blank-name-puts-the-old-one-back) |
| legal-template-version.publish.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template-version.publish.k.read-cap | read-cap | n/a: the publish reads the one template's draft and counts its waiting suggestions; it lists no rows to a person |
| legal-template-version.publish.k.numeric-range | numeric-range | legal-template-version.r.version-numbers-are-never-reused |
| legal-template-version.publish.k.lands-where | lands-where | n/a: a version is always filed under the one template it was published from (legal-template-version.l.template); there is nothing to pick |
| legal-template-version.publish.k.lost-answer | lost-answer | legal-template-version.publish.r.a-lost-answer-looks-again |
| legal-template-version.publish.k.confirm-first | confirm-first | legal-template-version.publish.r.the-box-says-what-publishing-does |
| legal-template-version.publish.k.archived | archived | legal-template-version.publish.r.an-archived-template-is-not-published |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template-version.publish.t.never-published-hover | screen.template-page.publish | Publish, hover: Publish this template so people can create documents from it | the button opens the box; a template never published is offered nowhere until v1 is published | legal-template-version.publish.r.the-button-follows-the-state | n/a: no code yet |
| legal-template-version.publish.t.published-hover | screen.template-page.publish | Published, hover: New documents are created from vN | Intake and Use Template draft from vN, the last published version; the button opens the box with no Publish button in it | legal-template-version.publish.r.the-button-follows-the-state | n/a: no code yet |
| legal-template-version.publish.t.changes-since-hover | screen.template-page.publish | Publish, hover: vN has changes. New documents are still created from vM | the draft holds changes saved since vM was published, or Clavia saved vN since; documents are still drafted from vM until the next Publish | legal-template-version.publish.r.the-button-follows-the-state | n/a: no code yet |
| legal-template-version.publish.t.publish-v1-box | screen.template-publish-box.publish | Publish v1 · Once v1 is published, everyone can use it in Intake and Use Template. · Cancel · Publish v1 (vN in place of v1 when Clavia saved later versions first, as Publish v3) | the first Publish puts the newest version in use, v1 or the one Clavia saved last, making no new number unless changes by hand follow it, and sets the template Published; everyone signed in may then see and use it | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | n/a: no code yet |
| legal-template-version.publish.t.replace-box | screen.template-publish-box.publish | Publish v5 · New documents are created from v4 today. v5 replaces it; v4 stays in the history. · Cancel · Publish v5 | v5 becomes the version documents are drafted from, made now or saved by Clavia before; v4 is kept and opens read only from Versions ▸ | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | n/a: no code yet |
| legal-template-version.publish.t.suggestions-waiting | screen.template-publish-box.publish | 3 suggested changes are still waiting. They won't be in the published version. | every waiting suggestion is counted, each a change Word tracked, whoever made it; they stay waiting and are left out of the version | legal-template-version.publish.r.publish-with-suggestions-waiting-warns | n/a: no code yet |
| legal-template-version.publish.t.already-published-box | screen.template-page.publish | v4 is published · New documents are created from this version. Change it here and publish again when it is ready. | nothing has changed since v4, so there is no button; a change to the draft starts v5 (legal-template.update is the way to change it) | legal-template-version.publish.r.the-box-says-what-publishing-does | n/a: no code yet |
| legal-template-version.publish.t.published | screen.template-publish-box.publish | v5 is published. | version 5 is in use for every new draft, written at this press or saved by Clavia before it; the message shows in the one message area (conv.messages.r.every-message-uses-the-one-message-area) | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | n/a: no code yet |
| legal-template-version.publish.t.name-taken | screen.template-publish-box.publish | Another published template is called <name>. Rename this one before publishing. | nothing is published; the rename the message asks for is Name ▾ → Rename or typing in the title (screen.template-page.rename, legal-template.update) | legal-template-version.publish.r.a-taken-name-is-refused | n/a: no code yet |
| legal-template-version.publish.t.use-publish | screen.templates-list.status-cell-option | Use Publish to publish this template. | picking Published for a Draft in the Status cell, or in the Status row of Details (screen.template-page.detail-status-option), changes nothing; the Publish button on the template page (screen.template-page.publish) is the way to publish | legal-template.r.only-the-allowed-status-changes-are-offered | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-version-a-half-done-publish
blocks: [legal-template-version.publish.r.the-version-and-the-status-land-together]
ask: A version is a row of its own (dec.2026-11-29.a-template-version-is-its-own-row), so one Publish makes two writes, the version row and the template's status. If one lands and the other fails, what is left?
options: [the other is undone: no new version is kept, the template stays a Draft, and the person is told the publish did not go through (recommended) | the version row stays and the template keeps its old status, as a playbook's publish does today (obj-lb-playbook-version.lb-playbook-publish.r.the-playbook-is-set-live-by-its-key); the next Publish puts that version in use | the status is set first, and a failed version write puts the status back]
recommended: the other is undone: no new version is kept, the template stays a Draft, and the person is told the publish did not go through
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "the other is undone: no new version is kept, the template stays a Draft, and the person is told the publish did not go through". Carried by dec.2026-11-29.a-half-done-publish-is-undone
```

Recommended because a template that stands Published with no new version, or holds a new version while
still a Draft, would let Intake draft from wording nobody published. The answer that made versions rows
of their own settles where they are kept, not what a half-done publish leaves.

```question
id: q.legal-template-publish-while-open-in-word
blocks: [legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft, legal-template-version.publish~legal-template.s.open-in-word]
ask: Someone has the template open in Word, and their changes have not come back yet, when the owner or a Legal Admin publishes it. What is published?
options: [the draft as it stands in Clavia; the Word changes not yet back go into the draft when the session closes, for the next Publish (recommended) | Publish first brings the open Word file's changes into the draft, then publishes | Publish is refused while anyone has the template open in Word]
recommended: the draft as it stands in Clavia; the Word changes not yet back go into the draft when the session closes, for the next Publish
default_if_no_answer: the draft as it stands in Clavia; the Word changes not yet back go into the draft when the session closes, for the next Publish
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: Publish is stopped, as Intake's send for signature is, while Word editing is still going on, Hitansh Chandra on 2026-11-27 - pm:answers.md "Publish while someone has the template open in Word behaves as Intake's send for signature while a Word session is open: it is stopped, and the person is told Word editing is still going on"
```

Recommended because the page already follows Word while it is open
(legal-template.open-in-editor.r.the-page-follows-word), so what the person publishing sees is what
is published.

```question
id: q.legal-template-publish-two-at-once
blocks: [legal-template-version.publish.r.two-publishes-at-once-make-one-version, legal-template-version.publish.r.the-draft-as-it-stands-at-the-press, legal-template-version.publish.r.a-lost-answer-looks-again]
ask: Two people press Publish on one template at once, the draft changes while the box is open, or the answer to a publish is lost while it may still land. What does each get?
options: [one version from the first press, the second finds nothing changed and makes none; the draft is taken as it stands at the press; a lost answer reads again for up to 30 seconds before it says nothing was made (recommended) | each press makes its own version, so two at once make v5 and v6 | a publish is refused when the draft changed after the box opened, and the person opens the box again]
recommended: one version from the first press, the second finds nothing changed and makes none; the draft is taken as it stands at the press; a lost answer reads again for up to 30 seconds before it says nothing was made
default_if_no_answer: one version from the first press, the second finds nothing changed and makes none; the draft is taken as it stands at the press; a lost answer reads again for up to 30 seconds before it says nothing was made
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "one version from the first press, the second finds nothing changed and makes none; the draft is taken as it stands at the press; a lost answer reads again for up to 30 seconds before it says nothing was made"
```

```question
id: q.legal-template-publish-a-restored-draft-words
blocks: [legal-template-version.publish.r.the-words-for-a-restored-draft]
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
id: q.legal-template-publish-same-name-at-once
blocks: [legal-template-version.publish.r.two-same-name-publishes-at-once]
ask: Two different templates with the same name are published at the same moment, so each name check finds no other Published template. What happens?
options: [the first to land is Published; the second is refused with "Another published template is called <name>. Rename this one before publishing." (recommended) | both are Published, and the list shows two with one name until one is renamed]
recommended: the first to land is Published; the second is refused with "Another published template is called <name>. Rename this one before publishing."
default_if_no_answer: the first to land is Published; the second is refused with "Another published template is called <name>. Rename this one before publishing."
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the first to land is Published; the second is refused with"
```

Recommended because it keeps legal-template.r.two-published-templates-never-share-a-name true, and
the second person gets the same message and way out as one who publishes a moment later.

```question
id: q.legal-template-publish-one-suggestion-waiting-words
blocks: [legal-template-version.publish.r.one-suggestion-waiting-words]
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

```question
id: q.legal-template-version-publish-after-changes-by-hand
blocks: [legal-template-version.publish.r.changes-by-hand-after-a-clavia-version]
ask: Clavia saved v6 on a change it made, and then someone typed in the draft by hand or edited it in Word. What does Publish do?
options: [make the next number, v7, from the draft as it stands, and put v7 in use; v6 stays in Versions ▸, never in use (recommended) | put v6, the latest version, in use and keep the hand changes waiting in the draft | ask in the box: Publish v6 as Clavia saved it, or Publish v7 with the changes since]
recommended: make the next number, v7, from the draft as it stands, and put v7 in use; v6 stays in Versions ▸, never in use
default_if_no_answer: make the next number, v7, from the draft as it stands, and put v7 in use; v6 stays in Versions ▸, never in use
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "make the next number, v7, from the draft as it stands, and put v7 in use; v6 stays in Versions ▸, never in use". Carried by dec.2026-11-27.publish-after-hand-changes-makes-the-next-number
```

Recommended because Publish has always published the draft as it stands at the press
(legal-template-version.publish.r.the-draft-as-it-stands-at-the-press), and the hand changes are the
newest work; v6 is kept as the record of what Clavia made.
