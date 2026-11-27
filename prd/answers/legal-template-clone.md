---
id: book.answer-legal-template-clone
kind: generated
title: What happens when someone does this: Clone a template into a new draft
status: generated
---

# What happens when: Clone a template into a new draft

Action `legal-template.clone`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/clone.md](../part-3-templates/legal-template/clone.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Clone, off while the name is empty; Enter clones" on Clone dialog (ours: the dialog's buttons, second); the DPA kind on Repository document types; the MSA kind on Repository document types; the Mutual NDA kind on Repository document types; the Notice of Non-renewal kind on Repository document types; the One-way NDA kind on Repository document types; the Order Form kind on Repository document types; the SoW kind on Repository document types; the cloned this from <name> (on the copy, naming the original) kind on Template activity events.
- **Where the code starts it:** `screen.template-clone-dialog.clone`.
- **Its own rules:** 8 (8 decided).
- **Linked things it reaches:** 12 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-comment.l.template → keep; legal-template-field.l.template → copy; legal-template-suggestion.l.template → keep; legal-template-version.l.template → keep; legal-template.l.conversation → clear; legal-template.l.editor-session-users → clear; legal-template.l.owner → clear; legal-template.l.shared-with → clear; legal-template.l.conversation → clear; legal-template.l.editor-session-users → clear; legal-template.l.owner → clear; legal-template.l.shared-with → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-3-templates/legal-template/clone.md](../part-3-templates/legal-template/clone.md))

## 2. Rules it follows

#### legal-template.clone.r.who-may · Any Legal role may clone
**The system shall** offer Clone in a template's row ⋯ to every Legal role that may see the template, a Legal Admin, a Legal Senior or a Legal Junior, and to no Non-legal person, and accept a clone only from a Legal role.
- Status: decided.
- Uses the test [legal-template.c.may-create](../part-3-templates/legal-template/00-about.md) (may create a template): the person is on the Legal side, at any level: a Legal Admin, a Legal Senior or a Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Non-legal person is not offered New Template, in any of its three ways, nor files dropped on the list. A share role on some template or chat never counts
- Uses the test [legal-template.c.may-see](../part-3-templates/legal-template/00-about.md) (may see this template): the person is signed in and one of these holds: the template is Published (everyone sees a published template, whatever the sharing: legal-template.r.a-published-template-is-seen-by-everyone); or legal-template.c.may-see-the-draft holds. An Archived template is seen by the same people as a draft, the owner, Legal Admins and the people it is shared with, in All Status and Archived (dec.2026-11-27.an-archived-template-is-seen-as-a-draft). A Legal role sees every template it may see; a Non-legal person sees every published template and the drafts shared with them (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts)
- Example legal-template.clone.x.priya-has-no-clone: Given Priya is Non-legal; "Vendor MSA" is Published. When Priya opens its row ⋯. Then the menu has no Clone; a clone call Priya sends straight to the server is refused and no template is made.
- Example legal-template.clone.x.nora-clones-vendor-msa: Given "Vendor MSA" is Published at v4, owned by Roger Bennett, shared with Matt Rivera as Editor, with 2 threads, 18 Activity lines, Drafts made 12, and unpublished changes to clause 6 in its draft; Nora is a Legal Junior. When Nora picks Clone in its row ⋯, keeps the name "Vendor MSA (copy)" and presses Enter. Then "Vendor MSA (copy)" sits under "Vendor MSA", highlighted, and the message says "Cloned as “Vendor MSA (copy)”"; Nora is still on the list; read back: Nora opens the copy; it is a Draft at v1, owned by Nora, with v4's clause 6, v4's fields and examples, type MSA and the same placeholder style; Drafts made 0; no threads; Activity has one line, "You cloned this from Vendor MSA"; Share lists Nora only; Versions ▸ lists only the draft.

#### legal-template.clone.r.the-name-starts-as-a-copy · The dialog starts the name as a copy
**When** a Legal role picks Clone, **the system shall** open the dialog "Clone template" with Name filled as "<name> (copy)", or "(copy 2)", "(copy 3)" and on when a template already has that name, with Cancel and Clone; Clone is off while Name is empty, Enter clones and Escape cancels, changing nothing.
- Status: decided.
- Example legal-template.clone.x.nora-clones-vendor-msa: Given "Vendor MSA" is Published at v4, owned by Roger Bennett, shared with Matt Rivera as Editor, with 2 threads, 18 Activity lines, Drafts made 12, and unpublished changes to clause 6 in its draft; Nora is a Legal Junior. When Nora picks Clone in its row ⋯, keeps the name "Vendor MSA (copy)" and presses Enter. Then "Vendor MSA (copy)" sits under "Vendor MSA", highlighted, and the message says "Cloned as “Vendor MSA (copy)”"; Nora is still on the list; read back: Nora opens the copy; it is a Draft at v1, owned by Nora, with v4's clause 6, v4's fields and examples, type MSA and the same placeholder style; Drafts made 0; no threads; Activity has one line, "You cloned this from Vendor MSA"; Share lists Nora only; Versions ▸ lists only the draft.
- Example legal-template.clone.x.a-second-copy-and-an-empty-name: Given "Vendor MSA (copy)" already exists. When Grace picks Clone on "Vendor MSA", clears the name, then presses Escape. Then the dialog first read "Vendor MSA (copy 2)"; with the name empty, Clone was off; Escape closed it and no template was made; read back: Grace reloads the list; there is no "Vendor MSA (copy 2)".

#### legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner · The copy is a Draft at v1, owned by the person cloning
**When** a Legal role presses Clone, **the system shall** make a new template with the name given, as a Draft at v1, owned by the person cloning, with Drafts made 0, Created and Last updated set to now, and with the wording, fields (names and examples), type, language, jurisdiction, description and placeholder style it copies.
- Status: decided.
- Example legal-template.clone.x.nora-clones-vendor-msa: Given "Vendor MSA" is Published at v4, owned by Roger Bennett, shared with Matt Rivera as Editor, with 2 threads, 18 Activity lines, Drafts made 12, and unpublished changes to clause 6 in its draft; Nora is a Legal Junior. When Nora picks Clone in its row ⋯, keeps the name "Vendor MSA (copy)" and presses Enter. Then "Vendor MSA (copy)" sits under "Vendor MSA", highlighted, and the message says "Cloned as “Vendor MSA (copy)”"; Nora is still on the list; read back: Nora opens the copy; it is a Draft at v1, owned by Nora, with v4's clause 6, v4's fields and examples, type MSA and the same placeholder style; Drafts made 0; no threads; Activity has one line, "You cloned this from Vendor MSA"; Share lists Nora only; Versions ▸ lists only the draft.

#### legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing · The copy carries no comments, Activity, versions or sharing
**When** a template is cloned, **the system shall** give the copy none of the original's comment threads, Activity lines, published versions, waiting suggestions, share list, conversation or Word file; the copy's Activity starts with one line, "cloned this from <name>", its share list holds only its owner, and it gets a conversation the first time Edit with Chat is used on it.
- Status: decided.
- Example legal-template.clone.x.nora-clones-vendor-msa: Given "Vendor MSA" is Published at v4, owned by Roger Bennett, shared with Matt Rivera as Editor, with 2 threads, 18 Activity lines, Drafts made 12, and unpublished changes to clause 6 in its draft; Nora is a Legal Junior. When Nora picks Clone in its row ⋯, keeps the name "Vendor MSA (copy)" and presses Enter. Then "Vendor MSA (copy)" sits under "Vendor MSA", highlighted, and the message says "Cloned as “Vendor MSA (copy)”"; Nora is still on the list; read back: Nora opens the copy; it is a Draft at v1, owned by Nora, with v4's clause 6, v4's fields and examples, type MSA and the same placeholder style; Drafts made 0; no threads; Activity has one line, "You cloned this from Vendor MSA"; Share lists Nora only; Versions ▸ lists only the draft.

#### legal-template.clone.r.someone-else-copies-the-published-version · Someone who is not the owner copies the published version
**When** someone who is not the template's owner clones it, **the system shall** copy its last published version, never its unpublished changes; the owner's clone copies the draft as it stands.
- Status: decided.
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example legal-template.clone.x.nora-clones-vendor-msa: Given "Vendor MSA" is Published at v4, owned by Roger Bennett, shared with Matt Rivera as Editor, with 2 threads, 18 Activity lines, Drafts made 12, and unpublished changes to clause 6 in its draft; Nora is a Legal Junior. When Nora picks Clone in its row ⋯, keeps the name "Vendor MSA (copy)" and presses Enter. Then "Vendor MSA (copy)" sits under "Vendor MSA", highlighted, and the message says "Cloned as “Vendor MSA (copy)”"; Nora is still on the list; read back: Nora opens the copy; it is a Draft at v1, owned by Nora, with v4's clause 6, v4's fields and examples, type MSA and the same placeholder style; Drafts made 0; no threads; Activity has one line, "You cloned this from Vendor MSA"; Share lists Nora only; Versions ▸ lists only the draft.
- Example legal-template.clone.x.roger-clones-his-own-draft: Given Roger owns "Vendor MSA", Published at v4, whose draft has a new clause 6. When Roger clones it as "Vendor MSA (Germany)". Then the copy has the draft's new clause 6, not v4's; read back: Roger opens "Vendor MSA (Germany)"; clause 6 reads as in the original's draft.

#### legal-template.clone.r.no-published-version-no-clone-for-others · With no published version, only the owner may clone
**If** a template has never been published, **then the system shall** offer Clone in its row ⋯ to its owner only, since there is no published version for anyone else to copy.
- Status: decided.
- Uses the test [legal-template-version.c.is-the-last-published](../part-3-templates/legal-template-version/00-about.md) (is the last published version): it has the highest number among its template's versions that a Publish put in use (they have a published on), and the template is Published. A newer version saved by Clavia and not yet put in use does not count. Intake and Use Template draft from this version, and only this one; an Archived template's newest version is offered nowhere
- Example legal-template.clone.x.roger-and-graces-new-draft: Given Grace owns the Draft "SoW (US)", never published; Roger is a Legal Admin. When Roger opens its row ⋯. Then there is no Clone for Roger; Grace's row ⋯ on it has Clone.
- Example legal-template.clone.x.roger-clones-his-own-draft: Given Roger owns "Vendor MSA", Published at v4, whose draft has a new clause 6. When Roger clones it as "Vendor MSA (Germany)". Then the copy has the draft's new clause 6, not v4's; read back: Roger opens "Vendor MSA (Germany)"; clause 6 reads as in the original's draft.

#### legal-template.clone.r.the-copy-sits-under-the-original-highlighted · The copy sits under the original, highlighted, and the page stays on the list
**When** a clone is made, **the system shall** place the copy in the list just under the original, highlight it once, keep the person on the list, and say "Cloned as “<name>”".
- Status: decided.
- Example legal-template.clone.x.nora-clones-vendor-msa: Given "Vendor MSA" is Published at v4, owned by Roger Bennett, shared with Matt Rivera as Editor, with 2 threads, 18 Activity lines, Drafts made 12, and unpublished changes to clause 6 in its draft; Nora is a Legal Junior. When Nora picks Clone in its row ⋯, keeps the name "Vendor MSA (copy)" and presses Enter. Then "Vendor MSA (copy)" sits under "Vendor MSA", highlighted, and the message says "Cloned as “Vendor MSA (copy)”"; Nora is still on the list; read back: Nora opens the copy; it is a Draft at v1, owned by Nora, with v4's clause 6, v4's fields and examples, type MSA and the same placeholder style; Drafts made 0; no threads; Activity has one line, "You cloned this from Vendor MSA"; Share lists Nora only; Versions ▸ lists only the draft.

#### legal-template.clone.r.two-clones-at-once-make-two-copies · Two clones at once make two copies
**When** two Legal roles clone one template at the same moment, **the system shall** make both copies, each a Draft owned by its own cloner, even when both took the same name, since a draft may hold any name.
- Status: decided.
- Example legal-template.clone.x.nora-and-grace-clone-together: Given Nora and Grace both open Clone on "Vendor MSA", and both dialogs read "Vendor MSA (copy)". When both press Clone in the same second. Then two Drafts named "Vendor MSA (copy)" are made, one owned by Nora, one by Grace; read back: both reload the list and see two rows "Vendor MSA (copy)", with different owners.

## 3. What happens to linked things

### Links this action changes

- **legal-template-comment.l.template** (legal-template-comment → legal-template): **keep**. The original's threads stay on it; the copy has none.
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).
- **legal-template-field.l.template** (legal-template-field → legal-template): **copy**. The copy holds the same fields, with their names and examples, inside its own row; the original's fields are unchanged.
  - Rule [legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner](../part-3-templates/legal-template/clone.md) · The copy is a Draft at v1, owned by the person cloning (its words are above).
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. The original's suggestions stay on it, waiting or settled; the copy has none.
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).
- **legal-template-version.l.template** (legal-template-version → legal-template): **keep**. The original's versions stay with it; the copy has none.
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).
- **legal-template.l.conversation** (legal-template → chat-thread): **clear**. The copy has no conversation; the original's chat stays the original's.
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).
- **legal-template.l.editor-session-users** (legal-template → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The copy has no Word file and no one has it open; its file is made the first time it is opened in Word, and the original's session goes on.
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).
- **legal-template.l.owner** (legal-template → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The copy does not keep the original's owner; its owner is the person cloning.
  - Rule [legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner](../part-3-templates/legal-template/clone.md) · The copy is a Draft at v1, owned by the person cloning (its words are above).
- **legal-template.l.shared-with** (legal-template → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The copy is shared with no one; the people on the original's list keep their access to the original only.
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).

### Links the legal-template stores, when it is copied

- **legal-template.l.conversation** (to chat-thread): **clear**. Home: [legal-template.l.conversation](../part-3-templates/legal-template/00-about.md).
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).
- **legal-template.l.editor-session-users** (to n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. Home: [legal-template.l.editor-session-users](../part-3-templates/legal-template/00-about.md).
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).
- **legal-template.l.owner** (to n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. Home: [legal-template.l.owner](../part-3-templates/legal-template/00-about.md).
  - Rule [legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner](../part-3-templates/legal-template/clone.md) · The copy is a Draft at v1, owned by the person cloning (its words are above).
- **legal-template.l.shared-with** (to n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. Home: [legal-template.l.shared-with](../part-3-templates/legal-template/00-about.md).
  - Rule [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- DPA (kind.legal-repository-type.dpa): the DPA kind on Repository document types. Home: [kind.legal-repository-type.dpa](../part-6-vault/kinds-legal-repository-type.md).
- MSA (kind.legal-repository-type.msa): the MSA kind on Repository document types. Home: [kind.legal-repository-type.msa](../part-6-vault/kinds-legal-repository-type.md).
- Mutual NDA (kind.legal-repository-type.mutual-nda): the Mutual NDA kind on Repository document types. Home: [kind.legal-repository-type.mutual-nda](../part-6-vault/kinds-legal-repository-type.md).
- Notice of Non-renewal (kind.legal-repository-type.notice-of-non-renewal): the Notice of Non-renewal kind on Repository document types. Home: [kind.legal-repository-type.notice-of-non-renewal](../part-6-vault/kinds-legal-repository-type.md).
- One-way NDA (kind.legal-repository-type.one-way-nda): the One-way NDA kind on Repository document types. Home: [kind.legal-repository-type.one-way-nda](../part-6-vault/kinds-legal-repository-type.md).
- Order Form (kind.legal-repository-type.order-form): the Order Form kind on Repository document types. Home: [kind.legal-repository-type.order-form](../part-6-vault/kinds-legal-repository-type.md).
- SoW (kind.legal-repository-type.sow): the SoW kind on Repository document types. Home: [kind.legal-repository-type.sow](../part-6-vault/kinds-legal-repository-type.md).
- cloned this from <name> (on the copy, naming the original) (kind.legal-template-activity.cloned): the cloned this from <name> (on the copy, naming the original) kind on Template activity events. Home: [kind.legal-template-activity.cloned](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- cloned this from <name> (on the copy, naming the original) (kind.legal-template-activity.cloned). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.cloned](../part-3-templates/legal-template/00-about.md): one row on the copy, of kind kind.legal-template-activity.cloned: who and when, and the original's id. The original's name is read live, so a deleted original shows the deleted state. Copies: n/a: ids only. Name readable after the target is deleted: no: the original's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type cloned this from <name> (on the copy, naming the original) (kind.legal-template-activity.cloned); see [kind.legal-template-activity.cloned](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template.clone.r.someone-else-copies-the-published-version](../part-3-templates/legal-template/clone.md) · Someone who is not the owner copies the published version (decided).
- **copied-ids**: n/a, the copy gets a key of its own (legal-template.f.key); its fields keep their keys inside the copy's own row and its paragraphs their handles, which name nothing outside the copy; no id of the original is kept, its first Activity line names the original by id only, read live.
- **copy**: [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (decided).
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: [legal-template.clone.r.the-name-starts-as-a-copy](../part-3-templates/legal-template/clone.md) · The dialog starts the name as a copy (decided).
- **numeric-range**: [legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner](../part-3-templates/legal-template/clone.md) · The copy is a Draft at v1, owned by the person cloning (decided).
- **outside**: n/a, a clone makes the copy inside the app and sends nothing out; its Word file is made only when it is first opened in Word.
- **read-cap**: n/a, a clone reads one template and its one last published version; it lists nothing.
- **same-time**: [legal-template.clone.r.two-clones-at-once-make-two-copies](../part-3-templates/legal-template/clone.md) · Two clones at once make two copies (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the copy is made at the press; nothing waits.
- **who-may**: [legal-template.clone.r.who-may](../part-3-templates/legal-template/clone.md) · Any Legal role may clone (decided).

## 8. Where the screen says something else

- screen.template-clone-dialog.clone shows: Cloned as “<name>”. What really happens: a new Draft at v1 owned by the person cloning is made and sits under the original, highlighted; it has none of the original's comments, Activity, versions or sharing (rule [legal-template.clone.r.the-copy-sits-under-the-original-highlighted](../part-3-templates/legal-template/clone.md)).
- screen.template-clone-dialog.clone shows: Clone template · Name: <name> (copy) · Cancel · Clone. What really happens: the owner's clone copies the draft; anyone else's copies the last published version, so unpublished changes stay behind (rule [legal-template.clone.r.someone-else-copies-the-published-version](../part-3-templates/legal-template/clone.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-clone-with-no-published-version](../part-3-templates/legal-template/clone.md) (two-way door, answered): Someone who is not the owner copies the published version. A template that was never published has none. May they clone it? If no answer: Clone is offered to them only when a published version exists; the owner may always clone.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
