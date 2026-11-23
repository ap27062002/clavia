---
id: book.answer-obj-lb-playbook-lb-playbook-import-from-eb
kind: generated
title: What happens when someone does this: Bring the agent's playbook into ours, after a chat reply
status: generated
---

# What happens when: Bring the agent's playbook into ours, after a chat reply

Action `obj-lb-playbook.lb-playbook-import-from-eb`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the playbook's card under a reply" on Playbook chat (a reply that built or changed the playbook); "Autosave: a reply ends" on Playbook chat (`event: auto`, when the agent's reply ends).
- **Where the code starts it:** `screen.playbook-chat.reply-done`, `screen.playbook-chat.reply-card`.
- **Its own rules:** 13 (7 decided, 1 removed, 4 today, 1 unknown).
- **Linked things it reaches:** 3 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-contract-review-clause.l.playbook-clause → keep; obj-lb-playbook-clause.l.playbook → cascade; obj-lb-playbook.l.source-eb-playbook → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In a playbook's chat, the agent keeps its own copy of the playbook (e-playbook). When a reply ends,
or when the person clicks the reply's playbook card, the browser calls `LB | playbook.import_from_eb`
with the canvas id the reply names. The automation maps the agent's sections and clauses onto our
clause rows. A first import makes a new draft; a later one updates the same playbook, found by
`source_eb_playbook_id`.

**Version 7 is deployed, and it is the export quoted here** (LB-306). It refuses an anonymous
caller before it reads anything (be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "Sign in to import playbooks. An anonymous caller cannot import, and nothing was written."),
finds our playbook by `source_eb_playbook_id` alone, and reads the clause rows of these playbooks
only, page by page. The PM decided an import writes no version row
(obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate), and v7 writes none
(be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "It writes no version: a version is what a publish takes").

The newer-wins check is in the browser, not in the automation. Before the call, until LB-765 the
browser also wrote our row itself to tag it, with no server check
(obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first, removed); since
LB-765 it calls `set_source_eb` on `LB | playbook.edit` instead
(obj-lb-playbook.r.every-write-checks-the-editor).

(from [part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md))

## 2. Rules it follows

#### obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning · The agent's playbook is brought in only when it is newer, and then it wins with no warning
**When** a reply ends and its canvas names an agent playbook, **the system shall** bring it in only when its canvas is newer than our playbook's last change, and then write it over our playbook with no warning.
- Status: decided; answered: q.e-playbook-import-wins-when-newer.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-adds-a-clause: Given Ana's draft "Vendor MSA" has 12 clauses and was built by hand, so it holds no agent id. When in its chat Ana asks the agent to add a clause on audit rights, and the reply ends. Then the browser writes "Vendor MSA" with the agent playbook's id, then calls the import; "Vendor MSA" now has 13 clauses, the new one on audit rights, and is still a draft at version 1; no warning is shown; read back: the sheet beside the chat, read again, shows the audit rights clause.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.an-older-canvas-is-left: Given the agent's last canvas for "Vendor MSA" is from 10:00; Ana edited a clause on the sheet at 10:05. When Ana opens the chat again at 10:10. Then nothing is brought in, and Ana's edit of 10:05 stays.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first · Until LB-765, before the first import into a playbook, the browser tagged our row itself
**The system shall not** let the browser tag our row with the agent playbook's id itself. Until LB-765 it did: first the sheet's typing was saved, then the browser read our row again and wrote it itself with only that id changed, and only then called the import. Since LB-765 the browser calls `set_source_eb` on `LB | playbook.edit` instead, before the import, and saves the sheet's typing first the same way.
- Status: removed.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-adds-a-clause: Given Ana's draft "Vendor MSA" has 12 clauses and was built by hand, so it holds no agent id. When in its chat Ana asks the agent to add a clause on audit rights, and the reply ends. Then the browser writes "Vendor MSA" with the agent playbook's id, then calls the import; "Vendor MSA" now has 13 clauses, the new one on audit rights, and is still a draft at version 1; no warning is shown; read back: the sheet beside the chat, read again, shows the audit rights clause.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-new-agent-playbook-makes-a-new-draft · A first import makes a new draft
**When** no playbook of ours holds the agent playbook's id, **the system shall** make a new draft with the key `eb-` and the agent's name in lower case with dashes (a number added when taken), the agent's name and description, version 1, the time now and both agent ids; the person who ran it owns it, and the chat moves onto it.
- Status: today.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.build-with-ai-makes-a-draft: Given Ana starts Build with AI and asks for a SaaS reseller playbook. When the agent's reply ends with a playbook named "SaaS Reseller" of 9 clauses in 3 sections. Then a new draft with key eb-saas-reseller exists, owned by Ana, at version 1, with 9 clauses; the chat moves onto it and docks it beside the conversation; read back: the Playbooks list, read again, shows "SaaS Reseller" under Yours as a Draft with 9 clauses.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-playbook-made-in-new-chat-is-brought-in · A playbook the agent builds in New Chat is brought in too, and docks beside the chat
**When** a reply in New Chat ends with a playbook the agent built, or a person clicks that reply's playbook card, **the system shall** bring the agent's playbook into ours as the playbook chat does (a first import makes a new draft; a playbook already made from it is followed, and a later change of the agent's asked for here, newer than our last save, updates it) and dock that playbook beside the same conversation, with its Publish, while the chat stays where it is; from the moment the copilot would open its own canvas on the agent's copy, that canvas is closed and our playbook's frame stands in its place until the import lands; while the playbook is docked, each message sends the agent the playbook as it reads now; it **shall not** leave the playbook in the copilot's own canvas, where it is not in Playbooks and cannot be published.
- Status: decided; answered: q.obj-lb-playbook-import-from-new-chat.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.new-chat-builds-a-playbook: Given Ana, a lawyer, is in New Chat, and no playbook of ours holds a Buy-Side Mutual NDA. When Ana asks Clavia to create a buy-side Mutual NDA playbook, and the reply ends with its playbook card. Then a new draft "Buy-Side Mutual NDA Negotiation Playbook" is made, owned by Ana; the conversation stays where it is, and the playbook docks beside it with Publish in its header; the copilot's own canvas on the agent's copy is never shown: our playbook's frame stands in its place until the import lands; read back: the Playbooks list shows "Buy-Side Mutual NDA Negotiation Playbook" as a draft.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-request-chat-brings-the-playbook-in-and-stays · In a chat about a request, the agent's playbook is brought in and the chat stays beside its request
**When** a reply in Submit with AI or in a request's Ask Clavia chat ends with a playbook the agent built, **the system shall** bring it into ours (a first import makes a new draft; a later change of the agent's, asked for in this chat and newer than our last save, updates the same playbook), close the copilot's own canvas on the agent's copy, keep the conversation where it is beside its request, and say in a toast that the playbook is saved in Playbooks, with Open; **when** a person clicks that reply's playbook card, **the system shall** move the conversation onto that playbook's chat, with the playbook beside it and its Publish.
- Status: decided; answered: q.obj-lb-playbook-import-from-request-chats.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.submit-with-ai-builds-a-playbook: Given Ana, a lawyer, is in Submit with AI with a new request beside the chat, and no playbook of ours holds a Software License Agreement playbook. When Ana asks Clavia to create a licensee-side software license playbook, and the reply ends with its playbook card. Then a new draft "Software License Agreement Playbook (Licensee)" is made, owned by Ana; the copilot's own canvas closes, the conversation stays in Submit with AI, and the request is still beside it; a toast says "Software License Agreement Playbook (Licensee) is saved in Playbooks." with Open; read back: the Playbooks list shows "Software License Agreement Playbook (Licensee)" as a draft.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook · A later import writes over the same playbook's name, description and clauses
**When** a playbook of ours already holds the agent playbook's id, **the system shall** set its name, its description, both agent ids and its last change from the agent's copy, write every clause of the agent's copy over the clause row with the same key, and leave its status, version, published version and who can view it as they were.
- Status: today.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-adds-a-clause: Given Ana's draft "Vendor MSA" has 12 clauses and was built by hand, so it holds no agent id. When in its chat Ana asks the agent to add a clause on audit rights, and the reply ends. Then the browser writes "Vendor MSA" with the agent playbook's id, then calls the import; "Vendor MSA" now has 13 clauses, the new one on audit rights, and is still a draft at version 1; no warning is shown; read back: the sheet beside the chat, read again, shows the audit rights clause.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.an-archived-playbook-takes-no-import · An archived playbook takes no import
**If** a later import would write into a playbook that is archived, **then the system shall** skip it, write nothing for it, and give the reason that it must be restored to a draft first.
- Status: decided; answered: q.obj-lb-playbook-clause-archived-is-read-only.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.an-archived-playbook-is-skipped: Given Ana's "SaaS Reseller" is archived, and its chat is still open. When the agent replies with a change, which runs obj-lb-playbook.lb-playbook-import-from-eb. Then the import is skipped with the reason that it must be restored to a draft first; read back: the sheet, read again, is unchanged.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-taken-live-name-is-not-brought-in · A name another published playbook holds is not brought in
**If** a later import into a published playbook carries a name that another published playbook already has, **then the system shall** bring in the clauses and the description, keep our playbook's own name, and say that the agent's name is taken.
- Status: decided; answered: q.obj-lb-playbook-import-taken-name.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.the-agent-picks-a-taken-name: Given "NDA" and Ana's "SaaS Reseller" are both published. When the agent renames its copy of "SaaS Reseller" to "NDA" and changes a clause, and the reply ends. Then the clause change is brought in, and the name stays "SaaS Reseller"; the screen says the name "NDA" is taken by another published playbook; read back: the Playbooks list, read again, still shows "SaaS Reseller".

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-first-import-with-a-taken-name · What a first import does when another playbook already has the agent's name
**When** a first import makes a new draft whose agent name another playbook of ours already holds, **the system shall** do what q.obj-lb-playbook-import-first-taken-name decides. Today it makes the draft under the agent's name and adds a note naming the other playbook.
- Status: unknown; open: q.obj-lb-playbook-import-first-taken-name.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.a-first-import-meets-a-taken-name: Given a playbook of ours is already named "Mutual NDA". When Ana starts Build with AI, and the agent's new playbook is also named "Mutual NDA". Then today a new draft named "Mutual NDA" is made, and the message notes that its name is shared with the other playbook; read back: the Playbooks list, read again, shows two playbooks named "Mutual NDA".

#### obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed · Clauses the agent's copy no longer holds are removed, even one a review cites
**When** a later import runs, **the system shall** delete every clause row of our playbook that the agent's copy no longer holds, even one a contract review cites, since that review goes on reading the clause's pinned wording.
- Status: decided; answered: q.obj-lb-playbook-replaced-clause-a-review-cites.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.a-cited-clause-is-dropped: Given "SaaS Reseller" is published, and a contract review cites its clause "Liability cap". When Ana asks the agent to drop "Liability cap", and the reply ends. Then the clause row "Liability cap" is deleted; the review goes on, and shows "Liability cap" as worded in the version it pinned; read back: the sheet, read again, has no "Liability cap".

#### obj-lb-playbook.lb-playbook-import-from-eb.r.any-editor-imports-into-the-playbook · Anyone who may edit the playbook may bring the agent's changes into it
**When** a person who may edit the playbook (obj-lb-playbook.c.may-edit) runs a later import, **the system shall** write the agent's copy into that playbook; **if** the person may not edit it, **then it shall** skip it, write nothing for it, and give the reason.
- Status: decided; answered: q.playbook-publish-who-edits.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.an-editor-is-skipped: Given "SaaS Reseller" is Ana's, made by an import; Ben may open its chat, so he may edit it; Sam may see it and may not open its chat. When Ben asks the agent for a change and the reply ends; then Sam's direct call runs the import. Then Ben's change is brought into "SaaS Reseller"; Sam's import is skipped with a reason, and Sam sees "Clavia's playbook could not be brought in" with it; read back: the sheet, read again, has Ben's change and nothing from Sam.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why · An import that brings nothing in says why
**If** nothing is brought in, or the call fails, **then the system shall** show "Clavia's playbook could not be brought in", with the skip reason in brackets when there is one, and shall not try again until the agent sends a new canvas.
- Status: today.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.an-editor-is-skipped: Given "SaaS Reseller" is Ana's, made by an import; Ben may open its chat, so he may edit it; Sam may see it and may not open its chat. When Ben asks the agent for a change and the reply ends; then Sam's direct call runs the import. Then Ben's change is brought into "SaaS Reseller"; Sam's import is skipped with a reason, and Sam sees "Clavia's playbook could not be brought in" with it; read back: the sheet, read again, has Ben's change and nothing from Sam.

#### obj-lb-playbook.lb-playbook-import-from-eb.r.a-failed-step-leaves-a-part-import · A step that fails after the first write leaves a part import
**If** a later step of the import fails after the playbook row is written, **then the system shall**, today, stop there and leave what it wrote: a new draft with no clauses, or an updated name with the old clauses.
- Status: today.
- Example obj-lb-playbook.lb-playbook-import-from-eb.x.the-clause-step-fails: Given Ana starts Build with AI, and the agent's playbook has 9 clauses. When the new draft row is written and the clause step fails. Then today a draft with no clauses exists, and the screen says Clavia's playbook could not be brought in; read back: the Playbooks list, read again, shows the draft with 0 clauses.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-contract-review-clause.l.playbook-clause** (obj-lb-contract-review-clause → obj-lb-playbook-clause): **keep**. The review clause keeps the removed clause's key and reads its wording from the version it pinned. The store holds that key with a foreign key, so the foreign key must let the clause row go (f.review-clause-fk-blocks-clause-delete).
  - Rule [obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) · Clauses the agent's copy no longer holds are removed, even one a review cites (its words are above).
- **obj-lb-playbook-clause.l.playbook** (obj-lb-playbook-clause → obj-lb-playbook): **cascade**. Our clause rows follow the agent's copy: new ones are written, changed ones written over, and dropped ones removed.
  - Rule [obj-lb-playbook.lb-playbook-import-from-eb.r.clauses-the-agent-dropped-are-removed](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) · Clauses the agent's copy no longer holds are removed, even one a review cites (its words are above).
- **obj-lb-playbook.l.source-eb-playbook** (obj-lb-playbook → e-playbook): **keep**. Set by the first import and kept after it; a later import finds our playbook by it.
  - Rule [obj-lb-playbook.lb-playbook-import-from-eb.r.a-later-import-updates-the-same-playbook](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) · A later import writes over the same playbook's name, description and clauses (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-skipped-import-says-why](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) · An import that brings nothing in says why (today).
- **changed-while-open**: [obj-lb-playbook.lb-playbook-import-from-eb.r.the-browser-tags-our-row-first](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) · Until LB-765, before the first import into a playbook, the browser tagged our row itself (removed).
- **copy**: n/a, a copy holds no agent id, so no import ever writes into it (obj-lb-playbook.lb-playbook-duplicate).
- **deleted-link**: [e-playbook.r.a-gone-agent-playbook-is-skipped](../part-2-playbooks/e-playbook/00-about.md) · An agent's playbook that is gone, empty or has no clause ids is skipped with a reason (today).
- **empty-input**: [e-playbook.r.a-gone-agent-playbook-is-skipped](../part-2-playbooks/e-playbook/00-about.md) · An agent's playbook that is gone, empty or has no clause ids is skipped with a reason (today).
- **outside**: n/a, the agent's playbook is read inside the same tenant, and nothing is sent anywhere.
- **part-done**: [obj-lb-playbook.lb-playbook-import-from-eb.r.a-failed-step-leaves-a-part-import](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) · A step that fails after the first write leaves a part import (today).
- **same-time**: [obj-lb-playbook.lb-playbook-import-from-eb.x.an-older-canvas-is-left](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md). Given the agent's last canvas for "Vendor MSA" is from 10:00; Ana edited a clause on the sheet at 10:05. When Ana opens the chat again at 10:10. Then nothing is brought in, and Ana's edit of 10:05 stays.
- **time**: [obj-lb-playbook.lb-playbook-import-from-eb.r.the-newer-one-wins-with-no-warning](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) · The agent's playbook is brought in only when it is newer, and then it wins with no warning (decided; answered: q.e-playbook-import-wins-when-newer).
- **who-may**: [obj-lb-playbook.create.r.only-the-legal-team-creates](../part-2-playbooks/obj-lb-playbook/create.md) · Only someone on the Legal side may create a playbook (decided; answered: q.obj-lb-playbook-who-may-create).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [e-playbook.r.a-gone-agent-playbook-is-skipped](../part-2-playbooks/e-playbook/00-about.md) · An agent's playbook that is gone, empty or has no clause ids is skipped with a reason (today).
- [obj-lb-playbook.create.r.only-the-legal-team-creates](../part-2-playbooks/obj-lb-playbook/create.md) · Only someone on the Legal side may create a playbook (decided; answered: q.obj-lb-playbook-who-may-create).

## 10. Open questions on the way

- [q.obj-lb-playbook-replaced-clause-a-review-cites](../part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md) (one-way door, answered): Restore and the agent import both replace a draft's clauses. A contract review may cite a clause they would remove. Restore keeps such a clause; the import removes it. Which way for both? If no answer: wait.
- [q.obj-lb-playbook-who-may-create](../part-2-playbooks/obj-lb-playbook/create.md) (one-way door, answered): Who may create a playbook? If no answer: wait.
- [q.playbook-publish-who-edits](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Who besides the owner may edit a playbook? If no answer: wait.
- [q.e-playbook-import-wins-when-newer](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) (two-way door, answered): When the agent's playbook and ours both changed, which one wins, and is the person warned? If no answer: as today: the agent's is brought in only when its canvas is newer than our last save, and the newer one wins, with no warning (recommended).
- [q.obj-lb-playbook-clause-archived-is-read-only](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) (two-way door, answered): May the clauses of an archived playbook be edited, added or removed? If no answer: no, read only: restore it to a draft first (recommended).
- [q.obj-lb-playbook-import-first-taken-name](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) (two-way door, open): A first import makes a new draft. If another playbook of ours already has the agent's name, what happens? Today the draft takes the agent's name, and the import's message notes the clash. If no answer: make the draft under the agent's name and note the clash, as today (recommended).
- [q.obj-lb-playbook-import-from-new-chat](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) (two-way door, answered): When the agent builds a playbook in New Chat, is it brought into ours, and does the chat move onto the playbook's chat or keep the playbook docked beside it? If no answer: bring it in and dock it beside the same chat, which stays where it is.
- [q.obj-lb-playbook-import-from-request-chats](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) (two-way door, answered): When the agent builds a playbook in a chat about a request (Submit with AI, a request's Ask Clavia), is it brought into ours, and does the chat move onto the playbook's chat as New Chat's does? If no answer: bring it in, keep the chat beside its request, and offer the playbook in a toast; its card opens the playbook's chat.
- [q.obj-lb-playbook-import-taken-name](../part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md) (two-way door, answered): A later import sets a published playbook's name from the agent's copy. If that name is another published playbook's, what happens? If no answer: bring the rest in, keep our name, and say the name is taken (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
