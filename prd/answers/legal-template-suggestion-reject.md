---
id: book.answer-legal-template-suggestion-reject
kind: generated
title: What happens when someone does this: Reject an Editor's suggested change
status: generated
---

# What happens when: Reject an Editor's suggested change

Action `legal-template-suggestion.reject`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-suggestion/reject.md](../part-3-templates/legal-template-suggestion/reject.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Reject, on a suggestion's mark, or for all of one Editor's" on One template's page (ours: on a suggestion's mark, beside Accept, one at a time or for every waiting suggestion of one Editor (legal-template-suggestion.reject.r.how-a-suggestion-is-rejected)); the rejected <name>'s change kind on Template activity events.
- **Where the code starts it:** `screen.template-page.suggestion-reject`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.template → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The template's owner or a Legal Admin turns down a suggestion an Editor made. The draft stays as it
was, the suggestion is Rejected, its mark goes, and the template's Activity says who rejected whose
change, which is how the Editor learns of it. A rejected suggestion is never reopened.

Who may reject, what the Editor is told, a template that is read only and two people settling the
same suggestion are written once on the accept page (legal-template-suggestion.accept). How rejecting
is done follows Intake's tracked changes once they are settled
(q.legal-template-suggestion-accept-and-reject-follow-intake). Nothing of it is built
(`ours: no-code-yet`).


**Word mode:** it works here too (legal-template.r.in-word-mode-only-typing-moves-to-word).

(from [part-3-templates/legal-template-suggestion/reject.md](../part-3-templates/legal-template-suggestion/reject.md))

## 2. Rules it follows

#### legal-template-suggestion.reject.r.how-a-suggestion-is-rejected · How the owner or a Legal Admin rejects
**When** the owner or a Legal Admin turns suggestions down, **the system shall** offer Reject in the same places, and for as many suggestions at once, as Accept is offered (legal-template-suggestion.accept.r.how-a-suggestion-is-accepted).
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions, in any status the action allows. Editors and Commenters never may. Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template-suggestion.reject.x.asha-rejects-all-of-sanas: Given Sana has two suggestions waiting on "DPA (EU)" and Matt has one. When Asha, a Legal Admin, rejects all of Sana's. Then Sana's two are Rejected and the draft is unchanged; Matt's still waits; read back: Asha reopens "DPA (EU)" and sees only Matt's mark.

#### legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was · A rejected change leaves the draft as it was
**When** the owner or a Legal Admin rejects a suggestion, **the system shall** set it to Rejected, take its mark away for everyone, and leave the draft's wording, name, fields, details and Last updated as they were, with the suggestion's author, its via-Clavia mark and its change kept as they were.
- Status: decided.
- Example legal-template-suggestion.reject.x.roger-rejects-the-jurisdiction: Given Roger Bennett owns "Mutual NDA (UK)", Jurisdiction England and Wales; Matt Rivera, its Editor, suggested Jurisdiction Ireland. When Roger rejects the suggestion. Then Details still reads England and Wales and Last updated has not moved; the suggestion is Rejected and its mark is gone; Activity reads "Roger Bennett rejected Matt Rivera's change to Jurisdiction"; Matt gets no email; read back: Matt reopens the template, sees no mark of his on Jurisdiction, and reads the line in Activity.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. The template's draft, name, fields, details and Last updated stay as they were; only its Activity gains a line.
  - Rule [legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was](../part-3-templates/legal-template-suggestion/reject.md) · A rejected change leaves the draft as it was (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- rejected <name>'s change (kind.legal-template-activity.change-rejected): the rejected <name>'s change kind on Template activity events. Home: [kind.legal-template-activity.change-rejected](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- rejected <name>'s change (kind.legal-template-activity.change-rejected). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.change-rejected](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.change-rejected: who rejected, when, the author's id and where. Copies: n/a: ids and the clause's heading only. Name readable after the target is deleted: no: both names are read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type rejected <name>'s change (kind.legal-template-activity.change-rejected); see [kind.legal-template-activity.change-rejected](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).
- **copy**: n/a, rejecting copies nothing; a suggestion is never copied.
- **deleted-link**: [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- **empty-input**: n/a, Reject takes no input; it acts on the suggestion pressed.
- **outside**: n/a, a reject calls nothing outside the app; the Editor learns of it only in Activity, with no email and no notification (legal-template-suggestion.accept.r.the-editor-sees-it-in-activity).
- **read-cap**: n/a, it reads one suggestion and its one template; no list of rows is read.
- **read-only**: [legal-template-suggestion.accept.r.nothing-is-settled-while-read-only](../part-3-templates/legal-template-suggestion/accept.md) · Nothing is accepted or rejected while the template is read only (decided).
- **same-time**: [legal-template-suggestion.accept.r.a-suggestion-already-settled](../part-3-templates/legal-template-suggestion/accept.md) · A suggestion already settled is not settled again (decided).
- **server-check**: [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle](../part-3-templates/legal-template-suggestion/accept.md) · Only the owner and Legal Admins accept or reject (decided).
- **template-gone**: [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).
- **time**: n/a, a reject takes effect at once; nothing settles a suggestion on a timer.
- **who-may**: [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle](../part-3-templates/legal-template-suggestion/accept.md) · Only the owner and Legal Admins accept or reject (decided).

## 8. Where the screen says something else

- screen.template-page.tab-activity shows: Roger Bennett rejected Matt Rivera's change to Jurisdiction. What really happens: the suggestion was turned down; the draft is as it was, and the line names who rejected it, whose change it was and where (rule [legal-template-suggestion.accept.r.the-editor-sees-it-in-activity](../part-3-templates/legal-template-suggestion/accept.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).
- [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- [legal-template-suggestion.accept.r.the-editor-sees-it-in-activity](../part-3-templates/legal-template-suggestion/accept.md) · The Editor learns of an accept or a reject in Activity only (decided).
- [legal-template-suggestion.accept.r.nothing-is-settled-while-read-only](../part-3-templates/legal-template-suggestion/accept.md) · Nothing is accepted or rejected while the template is read only (decided).
- [legal-template-suggestion.accept.r.a-suggestion-already-settled](../part-3-templates/legal-template-suggestion/accept.md) · A suggestion already settled is not settled again (decided).
- [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle](../part-3-templates/legal-template-suggestion/accept.md) · Only the owner and Legal Admins accept or reject (decided).
- [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.

See also: [the legal-template-suggestion page](../part-3-templates/legal-template-suggestion/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
