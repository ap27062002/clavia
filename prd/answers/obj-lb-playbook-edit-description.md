---
id: book.answer-obj-lb-playbook-edit-description
kind: generated
title: What happens when someone does this: Write when a playbook should be used (its description)
status: generated
---

# What happens when: Write when a playbook should be used (its description)

Action `obj-lb-playbook.edit-description`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/edit-description.md](../part-2-playbooks/obj-lb-playbook/edit-description.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "When should this playbook be used? Clavia reads this to pick it for a contract. (the placeholder)" on Playbook sheet (under the title, on the newest version; read only while the playbook is archived (obj-lb-playbook.edit-description.r.an-archived-description-is-read-only)).
- **Where the code starts it:** `screen.playbook-view.description`.
- **Its own rules:** 3 (2 decided, 1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

An editor types in the description box under the playbook's title on its sheet. It says when the
playbook should be used, and the agent reads it to pick a playbook for a contract. The sheet saves
it shortly after typing stops, with the playbook's last change.

The sheet sends it to `LB | playbook.edit` (op `set_description`), which refuses anyone but the owner
and an archived playbook
(fe:clavia/playbooks/playbookEdits.ts "if (draft.description !== saved.description) return { op: 'set_description', description: draft.description }"; obj-lb-playbook.r.every-write-checks-the-editor).
On the server, op `set_description` writes the description only when it differs from the stored one
(be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "case 'set_description':").

(from [part-2-playbooks/obj-lb-playbook/edit-description.md](../part-2-playbooks/obj-lb-playbook/edit-description.md))

## 2. Rules it follows

#### obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops · The description is saved after typing stops, only when it was edited here
**When** an editor stops typing in the description, **the system shall** save it with the playbook's last change, and shall write the description only when it was edited on this sheet, so an agent's change to it in the meantime stands; an empty description is saved empty and shows the box's hint.
- Status: today; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.edit-description.x.ana-writes-when-to-use-it: Given Ana owns the draft "Vendor MSA" with no description. When Ana types "Use for SaaS vendors over 50k a year" and stops typing. Then the description is saved, with the playbook's last change; read back: the playbook, opened again, shows the description, and the list's search finds "Vendor MSA" by "SaaS vendors".
- Example obj-lb-playbook.edit-description.x.the-agent-wrote-it-meanwhile: Given Ana has "Vendor MSA" open on its sheet and is typing in a clause. When the agent changes the description from the chat, and then Ana's clause edit saves. Then the agent's description stands, because Ana did not edit the description here; read back: the playbook, opened again, has the agent's description and Ana's clause edit.

#### obj-lb-playbook.edit-description.r.only-the-newest-is-edited · The description is typed only on the newest, by an editor
**While** the person may not edit the playbook, or reads an older version, **the system shall** show the description as text with no box to type in.
- Status: decided; answered: q.playbook-publish-who-edits.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.edit-description.x.ben-reads-it: Given Ana's "Vendor MSA" is published to the workspace, with a description; Ben may see it and may not open its chat. When Ben opens "Vendor MSA". Then Ben reads the description as text, with no box to type in.

#### obj-lb-playbook.edit-description.r.an-archived-description-is-read-only · An archived playbook's description cannot be changed
**If** a person asks to change the description of a playbook that is archived, **then the system shall** refuse, write nothing, and show the description as text, to be changed only after it is restored to a draft.
- Status: decided; answered: q.obj-lb-playbook-archived-name-is-read-only.
- Example obj-lb-playbook.edit-description.x.an-archived-one: Given Ana's "Vendor MSA" is archived. When Ana opens it, and then her direct call runs obj-lb-playbook.edit-description. Then the description shows as text, with no box to type in; the call is refused, and nothing is written.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [obj-lb-playbook.edit-description.x.the-agent-wrote-it-meanwhile](../part-2-playbooks/obj-lb-playbook/edit-description.md). Given Ana has "Vendor MSA" open on its sheet and is typing in a clause. When the agent changes the description from the chat, and then Ana's clause edit saves. Then the agent's description stands, because Ana did not edit the description here; read back: the playbook, opened again, has the agent's description and Ana's clause edit.
- **copy**: n/a, a copy takes the source's description once (obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries); later edits do not reach it.
- **deleted-link**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; answered: q.obj-lb-playbook-save-after-a-real-delete).
- **empty-input**: [obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops](../part-2-playbooks/obj-lb-playbook/edit-description.md) · The description is saved after typing stops, only when it was edited here (today; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **outside**: n/a, nothing leaves Legal Brain.
- **same-time**: [obj-lb-playbook.r.the-browser-writes-the-row-itself](../part-2-playbooks/obj-lb-playbook/00-about.md) · Until LB-765, the browser wrote who can view a playbook, its link name and its agent link itself (removed).
- **time**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries](../part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md) · The copy carries the name, the description, what it applies to and the clauses, and nothing about who sees it (today).
- [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; answered: q.obj-lb-playbook-save-after-a-real-delete).
- [obj-lb-playbook.r.the-browser-writes-the-row-itself](../part-2-playbooks/obj-lb-playbook/00-about.md) · Until LB-765, the browser wrote who can view a playbook, its link name and its agent link itself (removed).
- [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 10. Open questions on the way

- [q.obj-lb-playbook-archived-name-is-read-only](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): The clauses of an archived playbook are read only. Are its title and description read only too? If no answer: wait.
- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.playbook-publish-who-edits](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Who besides the owner may edit a playbook? If no answer: wait.
- [q.obj-lb-playbook-save-after-a-real-delete](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (two-way door, answered): A screen still open on a playbook saves typing after a real delete. Today that writes a clause row for a playbook that is gone. What should happen? If no answer: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
