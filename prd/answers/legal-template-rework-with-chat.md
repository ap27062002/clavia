---
id: book.answer-legal-template-rework-with-chat
kind: generated
title: What happens when someone does this: Rework a template in its conversation when the change is one of scope
status: generated
---

# What happens when: Rework a template in its conversation when the change is one of scope

Action `legal-template.rework-with-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/rework-with-chat.md](../part-3-templates/legal-template/rework-with-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the action Change a template by asking Clavia in its conversation.
- **Its own rules:** 0 (none).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Removed on 2026-11-29 (chg.2026-11-29.split-rework-with-chat). It held 19 main rules, and one ticket may
reach at most 10 (check R39). It had too few triggers to split by trigger, so it is split at its own
sections, as chg.2026-11-19.split-mark-up-a-document was. Every rule, example, case row, ripple row,
part-way row, screen text row and question moved to one of these, under the new action's id:

- legal-template.start-reworking-with-chat (it starts the flow, and starts the others): How a change of scope runs, The asks that change scope.
- legal-template.rework-change-what-it-says: The cases of changing a template the company keeps.
- legal-template.rework-make-variants-and-versions: The cases of changing a template the company keeps.

What the page said before it was split:

When an ask in a template's conversation changes its scope (add a clause or a section, change the
jurisdiction or make a version for another country, find what is missing, translate or make it
bilingual, or any of the cases of changing a template the company keeps), legal-template.edit-with-chat
hands it here. Clavia then runs all six steps on the part the ask touches: it settles where to look and
reads, makes its plan without posting it, asks the decisions with question cards, drafts in the company's style,
checks, and replies as after drafting (conv.template-drafting.r.the-reply-after-drafting). The change
goes into the draft directly, for the owner, a Legal Admin or an Editor alike, as on
legal-template.edit-with-chat (legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft,
legal-template.start-reworking-with-chat.r.an-editors-rework-changes-the-draft); none of it is a suggested change
(dec.2026-11-27.editors-edit-the-draft-directly). A rework runs in either of the company's edit modes; in
Word mode it changes content that is read only in Clavia, and syncs live into an open Word file
(legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes). Like any change Clavia makes, a rework
that changes the draft is kept as a new version too (legal-template-version.r.each-clavia-change-saves-a-version). Nothing of this is built (`ours: no-code-yet`).

Who may send is legal-template.start-editing-with-chat.r.who-may-send. The six steps, where to look, the plan
(made but not posted), the sources and the check are on `conv.template-drafting`.

(from [part-3-templates/legal-template/rework-with-chat.md](../part-3-templates/legal-template/rework-with-chat.md))

## 2. Rules it follows

None of its own.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) (kind.legal-template-activity.clavia-saved-a-version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) (kind.legal-template-activity.clavia-saved-a-version); see [kind.legal-template-activity.clavia-saved-a-version](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases


## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

None.


See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
