---
id: book.answer-legal-template-suggestion-accept
kind: generated
title: What happens when someone does this: Accept an Editor's suggested change into the template's draft
status: generated
---

# What happens when: Accept an Editor's suggested change into the template's draft

Action `legal-template-suggestion.accept`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template-suggestion/accept.md](../part-3-templates/legal-template-suggestion/accept.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Accept, on a suggestion's mark, or for all of one Editor's" on One template's page (ours: on a suggestion's mark, one at a time, or for every waiting suggestion of one Editor (legal-template-suggestion.accept.r.how-a-suggestion-is-accepted)); the accepted <name>'s change kind on Template activity events; the changed <detail> to <value> (Type, Jurisdiction or Language) kind on Template activity events.
- **Where the code starts it:** `screen.template-page.suggestion-accept`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-template-suggestion.l.field → cascade; legal-template-suggestion.l.template → cascade. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The template's owner or a Legal Admin accepts a suggestion an Editor made. Its change goes into the
template's draft as if they had made it themselves: words into the wording, a field added, renamed
or deleted, a detail or the name set. The suggestion is Accepted, its mark goes, and the template's
Activity says who accepted whose change, which is how the Editor learns of it. Nothing is published:
the change waits in the draft for the next Publish (legal-template-version.publish).

How accepting is done (one at a time, several at once, in Clavia or in Word) follows Intake's tracked
changes, which the request says are being updated, so those rules wait on
q.legal-template-suggestion-accept-and-reject-follow-intake. Intake today shows tracked changes in
the app and settles them in Word only (legal-document.accept-reject-change.r.changes-are-settled-in-word).
Rejecting is legal-template-suggestion.reject. Nothing of it is built (`ours: no-code-yet`).


**Word mode:** it works here too (legal-template.r.in-word-mode-only-typing-moves-to-word).

(from [part-3-templates/legal-template-suggestion/accept.md](../part-3-templates/legal-template-suggestion/accept.md))

## 2. Rules it follows

#### legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle · Only the owner and Legal Admins accept or reject
**If** someone who is neither the template's owner nor a Legal Admin tries to accept or reject a suggestion, an Editor on their own suggestion included, **then the system shall** offer them no Accept and no Reject, refuse the call on the server, and leave the suggestion waiting with its author and its via-Clavia mark unchanged.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions, in any status the action allows. Editors and Commenters never may. Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template-suggestion.accept.x.matt-has-no-accept: Given Matt Rivera, an Editor, sees his own suggestion on clause 4 of "Mutual NDA (UK)". When he points at it, and an accept call for it is sent to the server in his name. Then his mark shows who and when, with no Accept and no Reject; the call is refused; the suggestion still waits, still his; read back: Roger reopens the template and sees Matt's mark still waiting.
- Example legal-template-suggestion.accept.x.roger-accepts-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1; Matt Rivera, its Editor, suggested "30 days" for "60 days" in clause 4, headed Liability. When Roger accepts Matt's suggestion on the template page. Then clause 4 reads "30 days" with no mark; the suggestion is Accepted; Details reads "v2 · v1 published"; Last updated reads today; Activity reads "Roger Bennett accepted Matt Rivera's change to Liability"; Matt gets no email and no tag in the list; read back: Matt reopens the template and reads that line in Activity, and clause 4 reads "30 days"; Use Template from the list still reads "60 days" until the next Publish.
- Example legal-template-suggestion.reject.x.roger-rejects-the-jurisdiction: Given Roger Bennett owns "Mutual NDA (UK)", Jurisdiction England and Wales; Matt Rivera, its Editor, suggested Jurisdiction Ireland. When Roger rejects the suggestion. Then Details still reads England and Wales and Last updated has not moved; the suggestion is Rejected and its mark is gone; Activity reads "Roger Bennett rejected Matt Rivera's change to Jurisdiction"; Matt gets no email; read back: Matt reopens the template, sees no mark of his on Jurisdiction, and reads the line in Activity.
- Example legal-template-suggestion.reject.x.sana-cannot-reject-matts: Given Sana and Matt are Editors of "DPA (EU)"; Matt has a suggestion waiting on clause 2. When a reject call for Matt's suggestion reaches the server in Sana's name. Then it is refused; Matt's suggestion still waits; read back: Roger reopens the template and sees Matt's mark on clause 2.

#### legal-template-suggestion.accept.r.how-a-suggestion-is-accepted · How the owner or a Legal Admin accepts
**When** the owner or a Legal Admin accepts suggestions, **the system shall** let them accept one suggestion at a time from its mark on the template page, or every waiting suggestion of one Editor at once; a wording suggestion may also be accepted in Word in Editing mode (legal-template.open-in-editor.r.accept-or-reject-in-word), and a field, detail or name suggestion only in Clavia, until Intake's tracked changes are settled, when Templates takes the same behaviour.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions, in any status the action allows. Editors and Commenters never may. Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template-suggestion.accept.x.roger-accepts-all-of-matts: Given Matt has three suggestions waiting on "DPA (EU)" and Sana has one. When Asha, a Legal Admin, accepts all of Matt's. Then Matt's three go into the draft and are Accepted; Sana's still waits; read back: Asha reopens "DPA (EU)" and sees only Sana's mark.

#### legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft · An accepted change goes into the draft
**When** the owner or a Legal Admin accepts a suggestion, **the system shall** make its change in the template's draft as their own change would be made (words into the wording; a field added, renamed or deleted with its placeholders; the detail or the name set), set the suggestion to Accepted, take its mark away for everyone, and move Last updated, publishing nothing.
- Status: decided.
- Example legal-template-suggestion.accept.x.roger-accepts-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1; Matt Rivera, its Editor, suggested "30 days" for "60 days" in clause 4, headed Liability. When Roger accepts Matt's suggestion on the template page. Then clause 4 reads "30 days" with no mark; the suggestion is Accepted; Details reads "v2 · v1 published"; Last updated reads today; Activity reads "Roger Bennett accepted Matt Rivera's change to Liability"; Matt gets no email and no tag in the list; read back: Matt reopens the template and reads that line in Activity, and clause 4 reads "30 days"; Use Template from the list still reads "60 days" until the next Publish.
- Example legal-template-suggestion.accept.x.roger-accepts-the-rename: Given Matt suggested "rename [Customer] to [Client]" on "Mutual NDA (UK)", where Customer is used in 4 places. When Roger accepts it. Then the field is Client in the Fields list and in all 4 places, as Rename makes it; read back: Roger reloads the page and the Fields list reads Client, Used in 4 places.

#### legal-template-suggestion.accept.r.the-editor-sees-it-in-activity · The Editor learns of an accept or a reject in Activity only
**When** a suggestion is accepted or rejected, **the system shall** write one line in the template's Activity that names who settled it and whose change it was, "Roger Bennett accepted Matt Rivera's change to Liability", and tell the Editor in no other way: no tag in the list, no email, no notification.
- Status: decided.
- Example legal-template-suggestion.accept.x.roger-accepts-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1; Matt Rivera, its Editor, suggested "30 days" for "60 days" in clause 4, headed Liability. When Roger accepts Matt's suggestion on the template page. Then clause 4 reads "30 days" with no mark; the suggestion is Accepted; Details reads "v2 · v1 published"; Last updated reads today; Activity reads "Roger Bennett accepted Matt Rivera's change to Liability"; Matt gets no email and no tag in the list; read back: Matt reopens the template and reads that line in Activity, and clause 4 reads "30 days"; Use Template from the list still reads "60 days" until the next Publish.
- Example legal-template-suggestion.reject.x.roger-rejects-the-jurisdiction: Given Roger Bennett owns "Mutual NDA (UK)", Jurisdiction England and Wales; Matt Rivera, its Editor, suggested Jurisdiction Ireland. When Roger rejects the suggestion. Then Details still reads England and Wales and Last updated has not moved; the suggestion is Rejected and its mark is gone; Activity reads "Roger Bennett rejected Matt Rivera's change to Jurisdiction"; Matt gets no email; read back: Matt reopens the template, sees no mark of his on Jurisdiction, and reads the line in Activity.

#### legal-template-suggestion.accept.r.which-activity-lines-an-accept-writes · An accepted detail or field change also writes its own line
**When** a detail suggestion is accepted, **the system shall** write the accepted line and also the line a Details change writes, "changed Jurisdiction to Ireland"; an accepted field suggestion writes the accepted line and the field's own line (added, renamed or deleted a field).
- Status: decided.
- Example legal-template-suggestion.accept.x.roger-accepts-the-jurisdiction: Given Matt suggested Jurisdiction Ireland on "Mutual NDA (UK)", whose Jurisdiction is England and Wales. When Roger accepts it. Then Details reads Ireland; Activity has two new lines: Roger Bennett accepted Matt Rivera's change to Jurisdiction, and Roger Bennett changed Jurisdiction to Ireland; read back: Matt reopens the template's Activity tab and reads both lines, newest first.

#### legal-template-suggestion.accept.r.nothing-is-settled-while-read-only · Nothing is accepted or rejected while the template is read only
**If** the template is Archived, or an older version is on show, **then the system shall** offer no Accept and no Reject, refuse either call on the server, and leave every suggestion waiting until the template is a Draft or Published again.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template-suggestion.accept.x.old-msa-is-archived: Given "Old MSA" is Archived with one of Matt's suggestions waiting. When Roger opens it and points at the mark, and an accept call for it reaches the server. Then the mark offers no Accept and no Reject, and the call is refused; read back: after Roger restores "Old MSA", it is a Draft and the same suggestion offers Accept again.
- Example legal-template-suggestion.accept.x.roger-accepts-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1; Matt Rivera, its Editor, suggested "30 days" for "60 days" in clause 4, headed Liability. When Roger accepts Matt's suggestion on the template page. Then clause 4 reads "30 days" with no mark; the suggestion is Accepted; Details reads "v2 · v1 published"; Last updated reads today; Activity reads "Roger Bennett accepted Matt Rivera's change to Liability"; Matt gets no email and no tag in the list; read back: Matt reopens the template and reads that line in Activity, and clause 4 reads "30 days"; Use Template from the list still reads "60 days" until the next Publish.

#### legal-template-suggestion.accept.r.two-suggestions-on-the-same-words · Two suggestions on the same words
**When** a suggestion is accepted and another waiting suggestion is on the same words, **the system shall** keep the other waiting, mark it "The text changed since this was suggested", and still apply it if it is accepted later.
- Status: decided.
- Example legal-template-suggestion.accept.x.matt-and-sana-on-clause-4: Given on clause 4 of "Mutual NDA (UK)", Matt suggested "30 days" and Sana suggested "45 days" for "60 days". When Roger accepts Sana's. Then clause 4 reads "45 days"; Matt's still waits, marked "The text changed since this was suggested"; read back: Roger reopens the template and Matt's suggestion is still there, marked.

#### legal-template-suggestion.accept.r.a-suggestion-already-settled · A suggestion already settled is not settled again
**If** an Accept or a Reject arrives for a suggestion that is no longer waiting, because another owner or Legal Admin settled it a moment before, **then the system shall** change nothing, keep the first answer, and take the mark off the screen of the person who pressed.
- Status: decided.
- Example legal-template-suggestion.accept.x.roger-and-asha-at-once: Given Roger and Asha both have "DPA (EU)" open, with Matt's suggestion on clause 2 waiting. When Asha rejects it, and a moment later Roger presses Accept on the same mark. Then the suggestion stays Rejected and clause 2 is unchanged; Roger's mark goes from his screen; read back: Activity holds one line, Asha's reject, and no accept.
- Example legal-template-suggestion.accept.x.roger-accepts-thirty-days: Given Roger Bennett owns "Mutual NDA (UK)", Published as v1; Matt Rivera, its Editor, suggested "30 days" for "60 days" in clause 4, headed Liability. When Roger accepts Matt's suggestion on the template page. Then clause 4 reads "30 days" with no mark; the suggestion is Accepted; Details reads "v2 · v1 published"; Last updated reads today; Activity reads "Roger Bennett accepted Matt Rivera's change to Liability"; Matt gets no email and no tag in the list; read back: Matt reopens the template and reads that line in Activity, and clause 4 reads "30 days"; Use Template from the list still reads "60 days" until the next Publish.

#### legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all · An accept lands whole, or not at all
**If** any write of an accept fails (the draft, the suggestion's state or the Activity line), **then the system shall** leave the draft, the suggestion and Activity as they were before, keep the suggestion waiting with its mark, and say the accept did not go through.
- Status: decided.
- Example legal-template-suggestion.accept.x.the-draft-write-fails: Given Matt's suggestion waits on clause 4; the server will fail the write of the draft. When Roger accepts it. Then the suggestion still waits with its mark, clause 4 is unchanged, and Activity has no new line; read back: Roger reloads the page and the mark is still there.

## 3. What happens to linked things

### Links this action changes

- **legal-template-suggestion.l.field** (legal-template-suggestion → legal-template-field): **cascade**. An accepted field suggestion renames or deletes the field it names, with every placeholder of it, as the field's own action does.
  - Rule [legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft](../part-3-templates/legal-template-suggestion/accept.md) · An accepted change goes into the draft (its words are above).
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **cascade**. The template's draft takes the change, and its Last updated moves; nothing is published.
  - Rule [legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft](../part-3-templates/legal-template-suggestion/accept.md) · An accepted change goes into the draft (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- accepted <name>'s change (kind.legal-template-activity.change-accepted): the accepted <name>'s change kind on Template activity events. Home: [kind.legal-template-activity.change-accepted](../part-3-templates/kinds-legal-template-activity.md).
- changed <detail> to <value> (Type, Jurisdiction or Language) (kind.legal-template-activity.detail-changed): the changed <detail> to <value> (Type, Jurisdiction or Language) kind on Template activity events. Home: [kind.legal-template-activity.detail-changed](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- accepted <name>'s change (kind.legal-template-activity.change-accepted). Triggers that listen: none.
- changed <detail> to <value> (Type, Jurisdiction or Language) (kind.legal-template-activity.detail-changed). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.detail-changed](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.detail-changed: who, when, which detail and its new value. Copies: legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction. Name readable after the target is deleted: yes: the row keeps the value it copied. Kept for: unknown q.legal-template-activity-store-and-keep.
- [legal-template.history.change-accepted](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.change-accepted: who accepted, when, the suggestion's author's id and where in the template it was ("to Liability"). Copies: n/a: ids and the clause's heading only. Name readable after the target is deleted: no: both names are read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type accepted <name>'s change (kind.legal-template-activity.change-accepted); see [kind.legal-template-activity.change-accepted](../part-3-templates/kinds-legal-template-activity.md).
- A person's history row of type changed <detail> to <value> (Type, Jurisdiction or Language) (kind.legal-template-activity.detail-changed); see [kind.legal-template-activity.detail-changed](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **call-fails**: [legal-template-suggestion.accept.x.the-draft-write-fails](../part-3-templates/legal-template-suggestion/accept.md). Given Matt's suggestion waits on clause 4; the server will fail the write of the draft. When Roger accepts it. Then the suggestion still waits with its mark, clause 4 is unchanged, and Activity has no new line; read back: Roger reloads the page and the mark is still there.
- **changed-while-open**: [legal-template-suggestion.accept.r.two-suggestions-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) · Two suggestions on the same words (decided).
- **copy**: n/a, accepting copies nothing; a suggestion is never copied, and a clone carries none.
- **deleted-link**: [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- **empty-input**: n/a, Accept takes no input; it acts on the suggestion pressed.
- **outside**: n/a, an accept calls nothing outside the app; the Editor learns of it only in Activity, with no email and no notification (legal-template-suggestion.accept.r.the-editor-sees-it-in-activity).
- **part-done**: [legal-template-suggestion.accept.r.an-accept-lands-whole-or-not-at-all](../part-3-templates/legal-template-suggestion/accept.md) · An accept lands whole, or not at all (decided).
- **read-cap**: n/a, it reads one suggestion and its one template; no list of rows is read.
- **read-only**: [legal-template-suggestion.accept.r.nothing-is-settled-while-read-only](../part-3-templates/legal-template-suggestion/accept.md) · Nothing is accepted or rejected while the template is read only (decided).
- **same-time**: [legal-template-suggestion.accept.r.a-suggestion-already-settled](../part-3-templates/legal-template-suggestion/accept.md) · A suggestion already settled is not settled again (decided).
- **server-check**: [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle](../part-3-templates/legal-template-suggestion/accept.md) · Only the owner and Legal Admins accept or reject (decided).
- **template-gone**: [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).
- **time**: n/a, an accept takes effect at once; a suggestion waits without end and nothing settles it on a timer.
- **who-may**: [legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle](../part-3-templates/legal-template-suggestion/accept.md) · Only the owner and Legal Admins accept or reject (decided).

## 8. Where the screen says something else

- screen.template-page.tab-activity shows: Roger Bennett accepted Matt Rivera's change to Liability. What really happens: the suggestion's change is now in the draft, not yet published; the line names who accepted it, whose change it was and where (rule [legal-template-suggestion.accept.r.the-editor-sees-it-in-activity](../part-3-templates/legal-template-suggestion/accept.md)).
- screen.template-page.suggestion-mark shows: The text changed since this was suggested. What really happens: the words under the suggestion were changed after it was made; it still waits, and accepting it still applies its change (rule [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text](../part-3-templates/legal-template-suggestion/00-about.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- [legal-template.r.a-deleted-templates-link-says-so](../part-3-templates/legal-template/00-about.md) · A deleted template's link says so (decided).
- [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion survives a change to its text (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-suggestion-accept-and-reject-follow-intake](../part-3-templates/legal-template-suggestion/accept.md) (two-way door, answered): The request says accepting and rejecting suggestions follows Intake's tracked changes, which are being updated, and Templates takes the same behaviour once it is settled. Intake today shows tracked changes in the app and settles them only in Word (legal-document.accept-reject-change.r.changes-are-settled-in-word). Until Intake's new way is settled, how do the owner and Legal Admins accept and reject a template's suggestions? If no answer: one at a time from its mark on the template page, or every waiting suggestion of one Editor at once; a wording suggestion also in Word in Editing mode; a field, detail or name suggestion only in Clavia.
- [q.legal-template-suggestion-accept-half-done](../part-3-templates/legal-template-suggestion/accept.md) (two-way door, answered): An accept writes the draft, the suggestion's state and an Activity line. If one of those writes fails, what is left? If no answer: nothing: all three land together or none does, the suggestion still waits, and a message says the accept did not go through.
- [q.legal-template-suggestion-accept-writes-which-lines](../part-3-templates/legal-template-suggestion/accept.md) (two-way door, answered): Accepting a detail or field suggestion changes the template as a Details or Fields change does, and each of those writes its own Activity line. Does an accept write that line too, or only the accepted line? If no answer: both: the accepted line, then the detail's or field's own line.
- [q.legal-template-suggestion-settled-twice](../part-3-templates/legal-template-suggestion/accept.md) (two-way door, answered): The owner and a Legal Admin both have a template open, and each settles the same suggestion a moment apart, one accepting and one rejecting. Which answer stands? If no answer: the first to arrive stands; the second changes nothing and the mark goes from that person's screen.
- [q.legal-template-suggestion-two-on-the-same-words](../part-3-templates/legal-template-suggestion/accept.md) (two-way door, answered): Two Editors suggest different changes to the same words, and the owner accepts one. What becomes of the other? If no answer: it keeps waiting, marked The text changed since this was suggested, and can still be accepted.

See also: [the legal-template-suggestion page](../part-3-templates/legal-template-suggestion/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
