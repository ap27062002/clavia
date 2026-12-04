---
id: book.answer-legal-template-suggestion-reject
kind: generated
title: What happens when someone does this: Reject a suggested change
status: generated
---

# What happens when: Reject a suggested change

Action `legal-template-suggestion.reject`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-suggestion/reject.md](../part-3-templates/legal-template-suggestion/reject.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Reject, on a suggestion's mark, or for all of one author's" on One template's page (ours: on a suggestion's mark, beside Accept, one at a time or for every waiting suggestion of one author; in Clavia (legal-template-suggestion.reject.r.how-a-suggestion-is-rejected)); the rejected <name>'s change kind on Template activity events; the action Open a template in Word.
- **Where the code starts it:** `screen.template-page.suggestion-reject`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.template → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

**Nothing new is left to reject** once Open in Word went on 2026-12-03 (dec.2026-12-03.templates-have-no-open-in-word). Whether Reject stays is q.legal-template-suggestions-with-no-source.

Turning down a suggestion, a change Word tracked in the template's file, is for the owner or a Legal
Admin in Clavia, or for whoever Word lets in Word. The draft stays as it was, the suggestion is Rejected, its mark goes, and the template's
Activity says who rejected whose change, which is how its author learns of it. A rejected suggestion
is never reopened.

Who may reject, what the author is told, a template that is read only, Word mode and two people
settling the same suggestion are written once on the accept page (legal-template-suggestion.accept):
in Clavia mode it is done from the mark in Clavia; in Word mode the suggestions are read only in
Clavia and a tracked change is rejected in Word, by whoever Word lets
(legal-template.open-in-editor.r.accept-or-reject-in-word). How rejecting is done follows Intake's
tracked changes once they are settled (q.legal-template-suggestion-accept-and-reject-follow-intake).
Nothing of it is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template-suggestion/reject.md](../part-3-templates/legal-template-suggestion/reject.md))

## 2. Rules it follows

#### legal-template-suggestion.reject.r.how-a-suggestion-is-rejected · How the owner or a Legal Admin rejects
**When** suggestions are turned down, **the system shall** offer Reject in the same places, to the same people, and for as many suggestions at once, as Accept is offered, in Clavia mode only, and take a reject made in Word in Word mode (legal-template-suggestion.accept.r.how-a-suggestion-is-accepted).
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may. Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-template-suggestion.reject.x.asha-rejects-all-of-sanas: Given Sana has two suggestions waiting on "DPA (EU)" and Matt has one. When Asha, a Legal Admin, rejects all of Sana's. Then Sana's two are Rejected and the draft is unchanged; Matt's still waits; read back: Asha reopens "DPA (EU)" and sees only Matt's mark.

#### legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was · A rejected change leaves the draft as it was
**When** a suggestion is rejected, in Clavia or in Word, **the system shall** set it to Rejected, take its mark away for everyone, and leave the draft's wording, name, fields, details and Last updated as they were, with the suggestion's author and its change kept as they were.
- Status: decided.
- Example legal-template-suggestion.reject.x.roger-rejects-the-liability-change: Given Roger Bennett owns "Mutual NDA (UK)"; a tracked change of Matt Rivera's, its Editor, left from Word, caps liability at 1x fees in clause 9, headed Liability. When Roger rejects the suggestion from its mark. Then clause 9 reads as before and Last updated has not moved; the suggestion is Rejected and its mark is gone; Activity reads "Roger Bennett rejected Matt Rivera's change to Liability"; Matt gets no email; read back: Matt reopens the template, sees no mark of his on clause 9, and reads the line in Activity.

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

- [legal-template.history.change-rejected](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.change-rejected: who rejected, when, the author's id and where. Copies: n/a: ids and the clause's heading only. Name readable after the target is deleted: no: both names are read live. Kept for: as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template).
- A person's history row of type rejected <name>'s change (kind.legal-template-activity.change-rejected); see [kind.legal-template-activity.change-rejected](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).
- **copy**: n/a, rejecting copies nothing; a suggestion is never copied.
- **deleted-link**: [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- **empty-input**: n/a, Reject takes no input; it acts on the suggestion pressed.
- **outside**: n/a, a reject in Clavia calls nothing outside the app, and a reject in Word comes in from it; the author learns of it only in Activity, with no email and no notification (legal-template-suggestion.accept.r.the-editor-sees-it-in-activity).
- **read-cap**: n/a, it reads one suggestion and its one template; no list of rows is read.
- **read-only**: [legal-template-suggestion.accept.r.nothing-is-settled-while-read-only](../part-3-templates/legal-template-suggestion/accept.md) · Nothing is accepted or rejected while the template is read only (decided).
- **same-time**: [legal-template-suggestion.accept.r.a-suggestion-already-settled](../part-3-templates/legal-template-suggestion/accept.md) · A suggestion already settled is not settled again (decided).
- **server-check**: [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle](../part-3-templates/legal-template-suggestion/accept.md) · In Clavia only the owner and Legal Admins accept or reject (decided).
- **template-gone**: [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).
- **time**: n/a, a reject takes effect at once; nothing settles a suggestion on a timer.
- **who-may**: [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle](../part-3-templates/legal-template-suggestion/accept.md) · In Clavia only the owner and Legal Admins accept or reject (decided).

## 8. Where the screen says something else

- screen.template-page.tab-activity shows: Roger Bennett rejected Matt Rivera's change to Liability. What really happens: the suggestion was turned down; the draft is as it was, and the line names who rejected it, whose change it was and where (rule [legal-template-suggestion.accept.r.the-editor-sees-it-in-activity](../part-3-templates/legal-template-suggestion/accept.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).
- [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- [legal-template-suggestion.accept.r.the-editor-sees-it-in-activity](../part-3-templates/legal-template-suggestion/accept.md) · The author learns of an accept or a reject in Activity only (decided).
- [legal-template-suggestion.accept.r.nothing-is-settled-while-read-only](../part-3-templates/legal-template-suggestion/accept.md) · Nothing is accepted or rejected while the template is read only (decided).
- [legal-template-suggestion.accept.r.a-suggestion-already-settled](../part-3-templates/legal-template-suggestion/accept.md) · A suggestion already settled is not settled again (decided).
- [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle](../part-3-templates/legal-template-suggestion/accept.md) · In Clavia only the owner and Legal Admins accept or reject (decided).
- [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).

## 10. Open questions on the way

None.


See also: [the legal-template-suggestion page](../part-3-templates/legal-template-suggestion/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
