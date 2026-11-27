---
id: legal-template.clone
kind: action
thing: legal-template
verb: copy
title: Clone a template into a new draft
feature: feat.templates-list.scope.clone
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.template-clone-dialog.clone]
started_by: []
touches: [legal-template.l.owner, legal-template.l.shared-with, legal-template.l.conversation, legal-template.l.editor-session-users, legal-template-field.l.template, legal-template-version.l.template, legal-template-suggestion.l.template, legal-template-comment.l.template]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.field-list, legal-template.f.blocks, legal-template.f.description, legal-template.f.owner, legal-template.f.created-on, legal-template.f.last-updated, legal-template.f.drafts-made]
writes_history: [kind.legal-template-activity.cloned]
edits_kinds: []
reads: [legal-template-version]
ours: no-code-yet
status: draft
old_ids: []
---

# Clone a template into a new draft

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-clone.md](../../answers/legal-template-clone.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Any Legal role picks Clone in a template's row ⋯. A dialog "Clone template" offers a name, "<name>
(copy)" to start with; Clone makes a new template: a Draft at v1, owned by the person cloning, with
the wording, fields, details and placeholder style of the one it came from. The owner copies the
draft; anyone else copies the published version. The copy carries no comments, Activity, versions,
sharing, conversation or Word file of the original, and its first Activity line says where it came
from. It is placed under the original in the list and highlighted, and the page stays on the list.
Clavia never clones a template (conv.template-drafting.r.never-publishes-or-manages-a-template).
Nothing of it is built (`ours: no-code-yet`).

A clone writes no version: the copy's v1 is a draft until its first Publish. This is where the request
departs from the Playbook way of keeping versions, and the template rule follows the request.

## 2. Rules

#### legal-template.clone.r.who-may · Any Legal role may clone
**The system shall** offer Clone in a template's row ⋯ to every Legal role that may see the template, a Legal Admin, a Legal Senior or a Legal Junior, and to no Non-legal person, and accept a clone only from a Legal role.

```rule
id: legal-template.clone.r.who-may
ears: ubiquitous
uses: [legal-template.c.may-create, legal-template.c.may-see]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.clone.x.priya-has-no-clone, legal-template.clone.x.nora-clones-vendor-msa]
sources:
  - pm:request-2026-11-26-templates.md "**Clone** — Legal roles (10.5)."
  - pm:request-2026-11-26-templates.md "From the row ⋯ (Legal roles). A dialog"
  - pm:request-2026-11-26-templates.md "3.2 Roles: Clone · Any Legal role; someone who is not the owner copies the published version"
```

The server refuses a clone from a Non-legal person (legal-template.r.the-server-checks-every-action).

#### legal-template.clone.r.the-name-starts-as-a-copy · The dialog starts the name as a copy
**When** a Legal role picks Clone, **the system shall** open the dialog "Clone template" with Name filled as "<name> (copy)", or "(copy 2)", "(copy 3)" and on when a template already has that name, with Cancel and Clone; Clone is off while Name is empty, Enter clones and Escape cancels, changing nothing.

```rule
id: legal-template.clone.r.the-name-starts-as-a-copy
ears: event
uses: [legal-template.f.title]
cases: [empty-input, keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.clone.x.nora-clones-vendor-msa, legal-template.clone.x.a-second-copy-and-an-empty-name]
sources:
  - pm:request-2026-11-26-templates.md "A dialog **"
  - pm:request-2026-11-26-templates.md "(off when the name is empty; Enter clones, Escape cancels)."
```

Which names count as taken for "(copy 2)" is the same test as for fields and names elsewhere, case and
spaces at the ends ignored; a draft may hold any name, so the copy is never refused for its name
(legal-template.r.two-published-templates-never-share-a-name).

#### legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner · The copy is a Draft at v1, owned by the person cloning
**When** a Legal role presses Clone, **the system shall** make a new template with the name given, as a Draft at v1, owned by the person cloning, with Drafts made 0, Created and Last updated set to now, and with the wording, fields (names and examples), type, language, jurisdiction, description and placeholder style it copies.

```rule
id: legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner
ears: event
uses: [legal-template.f.owner, legal-template.f.status, legal-template.f.drafts-made, legal-template.f.created-on, legal-template.f.last-updated, legal-template.f.field-list, legal-template.f.placeholder-style]
cases: [copy]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.clone.x.nora-clones-vendor-msa]
sources:
  - pm:request-2026-11-26-templates.md "The copy: a **Draft at v1**, owned by the person cloning, with the wording, fields, details and placeholder style."
```

The cloner is the copy's owner for good (legal-template.r.the-owner-never-changes), so the copy's owner
may publish, archive and delete it as any owner may.

#### legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing · The copy carries no comments, Activity, versions or sharing
**When** a template is cloned, **the system shall** give the copy none of the original's comment threads, Activity lines, published versions, waiting suggestions, share list, conversation or Word file; the copy's Activity starts with one line, "cloned this from <name>", its share list holds only its owner, and it gets a conversation the first time Edit with Chat is used on it.

```rule
id: legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing
ears: event
uses: [legal-template.f.shared-with, legal-template.f.conversation, legal-template.f.versions, legal-template.f.editor-file]
cases: [copy]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.clone.x.nora-clones-vendor-msa]
sources:
  - pm:request-2026-11-26-templates.md "It carries **no** comments, activity, versions or sharing."
  - pm:request-2026-11-26-templates.md "cloned this from <name>"
```

No conversation, because a template's share list is one list with its conversation's chat share
(legal-template.r.list-share-and-chat-share-are-one-list): a copy that kept the original's chat would
keep its sharing too. The first Edit with Chat starts one
(chat-thread.template-thread.r.a-template-with-no-conversation-gets-one). No Word file: the copy's is
made the first time it is opened in Word (legal-template.open-in-editor).

#### legal-template.clone.r.someone-else-copies-the-published-version · Someone who is not the owner copies the published version
**When** someone who is not the template's owner clones it, **the system shall** copy its last published version, never its unpublished changes; the owner's clone copies the draft as it stands.

```rule
id: legal-template.clone.r.someone-else-copies-the-published-version
ears: event
uses: [legal-template.f.owner, legal-template-version.c.is-the-last-published, legal-template-version.f.wording, legal-template-version.f.fields]
cases: [who-may, copy]
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.clone.x.nora-clones-vendor-msa, legal-template.clone.x.roger-clones-his-own-draft]
sources:
  - pm:request-2026-11-26-templates.md "Someone who is not the owner copies the **published** version."
  - pm:request-2026-11-26-templates.md "3.2 Roles: Clone · Any Legal role; someone who is not the owner copies the published version"
```

A Legal Admin who is not the owner copies the published version too: the request names the owner
alone. The copy's details (type, language, jurisdiction, placeholder style) come from the same place as
its wording, since a version holds them too (dec.2026-11-27.a-version-holds-the-details-too).

#### legal-template.clone.r.no-published-version-no-clone-for-others · With no published version, only the owner may clone
**If** a template has never been published, **then the system shall** offer Clone in its row ⋯ to its owner only, since there is no published version for anyone else to copy.

```rule
id: legal-template.clone.r.no-published-version-no-clone-for-others
ears: unwanted
uses: [legal-template.f.owner, legal-template-version.c.is-the-last-published]
cases: [who-may, empty-input]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.clone.x.roger-and-graces-new-draft, legal-template.clone.x.roger-clones-his-own-draft]
sources:
  - pm:request-2026-11-26-templates.md "Someone who is not the owner copies the **published** version."
  - pm:answers.md "Clone is offered to them only when a published version exists; the owner may always clone"
```

#### legal-template.clone.r.the-copy-sits-under-the-original-highlighted · The copy sits under the original, highlighted, and the page stays on the list
**When** a clone is made, **the system shall** place the copy in the list just under the original, highlight it once, keep the person on the list, and say "Cloned as “<name>”".

```rule
id: legal-template.clone.r.the-copy-sits-under-the-original-highlighted
ears: event
uses: [legal-template.r.a-new-template-is-highlighted-once, conv.messages.r.every-message-uses-the-one-message-area]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.clone.x.nora-clones-vendor-msa]
sources:
  - pm:request-2026-11-26-templates.md "It is placed under the original and highlighted; the page stays on the list. Message: "
  - pm:request-2026-11-26-templates.md "Cloned as “<name>”"
```

Under the original until the list is reloaded; after that the copy sits where the list's sort puts it
(legal-template.r.the-list-sorts-newest-updated-first), which is near the top, as it was just made.

#### legal-template.clone.r.two-clones-at-once-make-two-copies · Two clones at once make two copies
**When** two Legal roles clone one template at the same moment, **the system shall** make both copies, each a Draft owned by its own cloner, even when both took the same name, since a draft may hold any name.

```rule
id: legal-template.clone.r.two-clones-at-once-make-two-copies
ears: event
uses: [legal-template.f.title, legal-template.f.owner]
cases: [same-time]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.clone.x.nora-and-grace-clone-together]
sources:
  - pm:request-2026-11-26-templates.md "A draft may hold any name; the check is made at Publish."
```

## 3. Examples

```example
id: legal-template.clone.x.priya-has-no-clone
rules: [legal-template.clone.r.who-may]
case: who-may
states: [legal-template.s.published]
given:
  - Priya is Non-legal; "Vendor MSA" is Published
when: Priya opens its row ⋯
then:
  - the menu has no Clone
  - a clone call Priya sends straight to the server is refused and no template is made
proof: none
```

```example
id: legal-template.clone.x.nora-clones-vendor-msa
rules: [legal-template.clone.r.who-may, legal-template.clone.r.the-name-starts-as-a-copy, legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner, legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing, legal-template.clone.r.someone-else-copies-the-published-version, legal-template.clone.r.the-copy-sits-under-the-original-highlighted]
case: copy
states: [legal-template.s.published]
given:
  - "Vendor MSA" is Published at v4, owned by Roger Bennett, shared with Matt Rivera as Editor, with 2 threads, 18 Activity lines, Drafts made 12, and unpublished changes to clause 6 in its draft
  - Nora is a Legal Junior
when: Nora picks Clone in its row ⋯, keeps the name "Vendor MSA (copy)" and presses Enter
then:
  - "Vendor MSA (copy)" sits under "Vendor MSA", highlighted, and the message says "Cloned as “Vendor MSA (copy)”"; Nora is still on the list
  - read back: Nora opens the copy; it is a Draft at v1, owned by Nora, with v4's clause 6, v4's fields and examples, type MSA and the same placeholder style; Drafts made 0; no threads; Activity has one line, "You cloned this from Vendor MSA"; Share lists Nora only; Versions ▸ lists only the draft
proof: none
```

```example
id: legal-template.clone.x.a-second-copy-and-an-empty-name
rules: [legal-template.clone.r.the-name-starts-as-a-copy]
case: empty-input
states: [legal-template.s.published]
given:
  - "Vendor MSA (copy)" already exists
when: Grace picks Clone on "Vendor MSA", clears the name, then presses Escape
then:
  - the dialog first read "Vendor MSA (copy 2)"; with the name empty, Clone was off
  - Escape closed it and no template was made
  - read back: Grace reloads the list; there is no "Vendor MSA (copy 2)"
proof: none
```

```example
id: legal-template.clone.x.roger-clones-his-own-draft
rules: [legal-template.clone.r.someone-else-copies-the-published-version, legal-template.clone.r.no-published-version-no-clone-for-others]
case: copy
states: [legal-template.s.published]
given:
  - Roger owns "Vendor MSA", Published at v4, whose draft has a new clause 6
when: Roger clones it as "Vendor MSA (Germany)"
then:
  - the copy has the draft's new clause 6, not v4's
  - read back: Roger opens "Vendor MSA (Germany)"; clause 6 reads as in the original's draft
proof: none
```

```example
id: legal-template.clone.x.roger-and-graces-new-draft
rules: [legal-template.clone.r.no-published-version-no-clone-for-others]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace owns the Draft "SoW (US)", never published; Roger is a Legal Admin
when: Roger opens its row ⋯
then:
  - there is no Clone for Roger; Grace's row ⋯ on it has Clone
proof: none
```

```example
id: legal-template.clone.x.nora-and-grace-clone-together
rules: [legal-template.clone.r.two-clones-at-once-make-two-copies]
case: same-time
states: [legal-template.s.draft]
given:
  - Nora and Grace both open Clone on "Vendor MSA", and both dialogs read "Vendor MSA (copy)"
when: both press Clone in the same second
then:
  - two Drafts named "Vendor MSA (copy)" are made, one owned by Nora, one by Grace
  - read back: both reload the list and see two rows "Vendor MSA (copy)", with different owners
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.clone~legal-template.l.owner | legal-template.l.owner | clear | the copy does not keep the original's owner; its owner is the person cloning | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner | decided | see legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner |
| legal-template.clone~legal-template.l.shared-with | legal-template.l.shared-with | clear | the copy is shared with no one; the people on the original's list keep their access to the original only | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | decided | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone~legal-template.l.conversation | legal-template.l.conversation | clear | the copy has no conversation; the original's chat stays the original's | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | decided | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone~legal-template.l.editor-session-users | legal-template.l.editor-session-users | clear | the copy has no Word file and no one has it open; its file is made the first time it is opened in Word, and the original's session goes on | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | decided | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone~legal-template-field.l.template | legal-template-field.l.template | copy | the copy holds the same fields, with their names and examples, inside its own row; the original's fields are unchanged | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner | decided | see legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner |
| legal-template.clone~legal-template-version.l.template | legal-template-version.l.template | keep | the original's versions stay with it; the copy has none | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | decided | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone~legal-template-suggestion.l.template | legal-template-suggestion.l.template | keep | the original's suggestions stay on it, waiting or settled; the copy has none | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | decided | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone~legal-template-comment.l.template | legal-template-comment.l.template | keep | the original's threads stay on it; the copy has none | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | decided | see legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |

## 5. People part way through
None: a clone leaves the original as it was, so a person with the original open in Word goes on there,
and nobody is part way through anything on the new copy.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.clone.k.same-time | same-time | legal-template.clone.r.two-clones-at-once-make-two-copies |
| legal-template.clone.k.copy | copy | legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing |
| legal-template.clone.k.outside | outside | n/a: a clone makes the copy inside the app and sends nothing out; its Word file is made only when it is first opened in Word |
| legal-template.clone.k.who-may | who-may | legal-template.clone.r.who-may |
| legal-template.clone.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.clone.k.time | time | n/a: the copy is made at the press; nothing waits |
| legal-template.clone.k.changed-while-open | changed-while-open | legal-template.clone.r.someone-else-copies-the-published-version |
| legal-template.clone.k.empty-input | empty-input | legal-template.clone.r.the-name-starts-as-a-copy |
| legal-template.clone.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.clone.k.read-cap | read-cap | n/a: a clone reads one template and its one last published version; it lists nothing |
| legal-template.clone.k.copied-ids | copied-ids | n/a: the copy gets a key of its own (legal-template.f.key); its fields keep their keys inside the copy's own row and its paragraphs their handles, which name nothing outside the copy; no id of the original is kept, its first Activity line names the original by id only, read live |
| legal-template.clone.k.numeric-range | numeric-range | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.clone.t.cloned | screen.template-clone-dialog.clone | Cloned as “<name>” | a new Draft at v1 owned by the person cloning is made and sits under the original, highlighted; it has none of the original's comments, Activity, versions or sharing | legal-template.clone.r.the-copy-sits-under-the-original-highlighted | n/a: no code yet |
| legal-template.clone.t.dialog | screen.template-clone-dialog.clone | Clone template · Name: <name> (copy) · Cancel · Clone | the owner's clone copies the draft; anyone else's copies the last published version, so unpublished changes stay behind | legal-template.clone.r.someone-else-copies-the-published-version | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-clone-with-no-published-version
blocks: [legal-template.clone.r.no-published-version-no-clone-for-others]
ask: Someone who is not the owner copies the published version. A template that was never published has none. May they clone it?
options: [Clone is offered to them only when a published version exists; the owner may always clone (recommended) | they copy the draft instead, which shares the owner's unpublished words | they are offered Clone and refused with a message]
recommended: Clone is offered to them only when a published version exists; the owner may always clone
default_if_no_answer: Clone is offered to them only when a published version exists; the owner may always clone
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "Clone is offered to them only when a published version exists; the owner may always clone"
```

Recommended because the request keeps a draft's words for the people it is shared with, and the
published version is the only thing everyone else may copy.
