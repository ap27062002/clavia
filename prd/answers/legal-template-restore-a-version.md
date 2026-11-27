---
id: book.answer-legal-template-restore-a-version
kind: generated
title: What happens when someone does this: Restore an older version into the draft
status: generated
---

# What happens when: Restore an older version into the draft

Action `legal-template.restore-a-version`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/restore-a-version.md](../part-3-templates/legal-template/restore-a-version.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Restore this version" on One template's page (ours: the band, second); the restored vN into the draft kind on Template activity events.
- **Where the code starts it:** `screen.template-page.version-band-restore`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 3 rows. **People part way through:** 1 rows.
- **At a glance:** legal-template-comment.l.template → keep; legal-template-suggestion.l.template → keep; legal-template-version.l.template → keep; people in legal-template.s.open-in-word → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

An older version opened from Versions ▸ shows read only, and for the owner and Legal Admins its band
offers **Restore this version** (legal-template-version.r.every-published-version-is-kept-and-opens-read-only).
Restore this version writes that version's wording and fields back into the draft. It publishes nothing:
new documents are still drafted from the last published version until the next Publish, and every
version, the restored one included, stays as it was (legal-template-version.r.a-version-never-changes).
The message says "v3 is restored into the draft." A version Clavia saved, in use or not, is restored
the same way, and a restore is a person's change, so it saves no version of its own
(legal-template-version.r.each-clavia-change-saves-a-version). Nothing of it is built (`ours: no-code-yet`).

A version also holds the name and details, and a restore still writes back the wording and fields only
(dec.2026-11-27.a-version-holds-the-details-too).


**Word mode:** the content is read only in Clavia, yet Restore this version is still offered; a file
open in Word takes the restored wording at once (legal-template.restore-a-version.r.others-at-work-on-the-draft).

(from [part-3-templates/legal-template/restore-a-version.md](../part-3-templates/legal-template/restore-a-version.md))

## 2. Rules it follows

#### legal-template.restore-a-version.r.who-may · Only the owner or a Legal Admin restores a version into the draft
**The system shall** show Restore this version on the band of an older version only to the template's owner and Legal Admins, and accept a restore only from them; everyone else who may see the version gets the band with Back to latest only.
- Status: decided.
- Uses the test [legal-template.c.may-manage](../part-3-templates/legal-template/00-about.md) (may manage this template): the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may; in Word, whatever Word lets a person do to a tracked change counts (dec.2026-11-27.word-is-trusted-as-it-is). Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may)
- Example legal-template-version.x.viewing-v3: Given "Mutual NDA (UK)" has v1 to v4 published; Roger Bennett published v3 on 5 Sep 2026. When Matt Rivera, an Editor, picks v3 under Versions ▸. Then the wording is v3's, read only, under the band "Viewing v3 · 5 Sep 2026 · Roger Bennett" with Back to latest and no Restore this version; Fields, Details and Activity are read only; nothing offers a compare.
- Example legal-template.restore-a-version.x.roger-restores-v3: Given "Mutual NDA (UK)" is Published at v4; v3, published on 5 Sep 2026 by Roger Bennett, had no non-solicitation clause and no field Notice address, which v4 and the draft have. When Roger opens v3 from Versions ▸ and presses Restore this version. Then the message says "v3 is restored into the draft."; the page shows the draft, without the non-solicitation clause and without Notice address; Activity's top line reads "You restored v3 into the draft"; Details reads "v5 · v4 published"; read back: Priya makes a draft with Use Template; it still has v4's non-solicitation clause; Versions ▸ lists v1 to v4 and the draft, and v3 and v4 read as before.

#### legal-template.restore-a-version.r.writes-the-version-into-the-draft · Restore this version writes the version into the draft and publishes nothing
**When** the owner or a Legal Admin presses Restore this version on an older version, published or saved by Clavia, **the system shall** write that version's wording and fields into the draft in place of the draft's, save no new version, show the draft again, say "vN is restored into the draft.", write the Activity line "restored vN into the draft", move Last updated, publish nothing, and leave the owner, the status, the share list and the conversation as they were.
- Status: decided.
- Example legal-template.restore-a-version.x.roger-restores-v3: Given "Mutual NDA (UK)" is Published at v4; v3, published on 5 Sep 2026 by Roger Bennett, had no non-solicitation clause and no field Notice address, which v4 and the draft have. When Roger opens v3 from Versions ▸ and presses Restore this version. Then the message says "v3 is restored into the draft."; the page shows the draft, without the non-solicitation clause and without Notice address; Activity's top line reads "You restored v3 into the draft"; Details reads "v5 · v4 published"; read back: Priya makes a draft with Use Template; it still has v4's non-solicitation clause; Versions ▸ lists v1 to v4 and the draft, and v3 and v4 read as before.

#### legal-template.restore-a-version.r.not-on-an-archived-template · No version is restored into an Archived template
**If** the template is Archived, **then the system shall** show its older versions with Back to latest only, and refuse a Restore this version that arrives anyway, since its draft is read only.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template.restore-a-version.x.old-msa-v2-has-no-restore: Given "Old MSA" is Archived with v1 to v3; Roger is a Legal Admin. When Roger opens v2 from Versions ▸. Then the band offers Back to latest only, and a restore Roger sends straight to the server is refused.
- Example legal-template.restore-a-version.x.roger-restores-v3: Given "Mutual NDA (UK)" is Published at v4; v3, published on 5 Sep 2026 by Roger Bennett, had no non-solicitation clause and no field Notice address, which v4 and the draft have. When Roger opens v3 from Versions ▸ and presses Restore this version. Then the message says "v3 is restored into the draft."; the page shows the draft, without the non-solicitation clause and without Notice address; Activity's top line reads "You restored v3 into the draft"; Details reads "v5 · v4 published"; read back: Priya makes a draft with Use Template; it still has v4's non-solicitation clause; Versions ▸ lists v1 to v4 and the draft, and v3 and v4 read as before.

#### legal-template.restore-a-version.r.others-at-work-on-the-draft · A restore while someone has the template open in Word syncs into their file live
**While** someone has the template open in Word, **when** the owner or a Legal Admin presses Restore this version, **the system shall** write the version over the draft as it stands, the Word edits already synced into it included, and sync the restored wording into the open Word file at once, as a change Clavia makes is synced (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia); an edit still being made in Word lands on the restored draft after it. A restore while someone types in the draft in Clavia writes the version over the draft and shows the restored draft to everyone at once. Unlike Publish (legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft), a restore is not stopped.
- Status: decided.
- Example legal-template.restore-a-version.x.grace-is-in-word-when-v3-comes-back: Given the company edits templates in Word; Grace owns "Mutual NDA (UK)" and has it open in Word, where her change to clause 6 has synced into the draft. When Roger, a Legal Admin, presses Restore this version on v3. Then the draft holds v3's wording and fields, clause 6 included, and Grace's open Word file shows v3's wording at once, without her closing it; read back: Grace closes Word with no further edit; Roger reloads the page and the draft holds v3's wording, and the Activity reads "restored v3 into the draft".

#### legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all · A restore lands whole, or not at all
**If** any write of a restore fails (the draft, the "The text changed since this was suggested" mark on a waiting suggestion, or the Activity line), **then the system shall** leave the draft, the suggestions and Activity as they were before and say the version was not restored.
- Status: decided.
- Example legal-template.restore-a-version.x.the-activity-line-cannot-be-written: Given "Mutual NDA (UK)" is Published at v4; Roger Bennett, a Legal Admin, is viewing v3; the server will fail the write of the Activity line. When Roger presses Restore this version. Then the draft is as it was before, Activity has no new line, and Roger is told the version was not restored; read back: Roger presses Back to latest and the draft is unchanged.

## 3. What happens to linked things

### Links this action changes

- **legal-template-comment.l.template** (legal-template-comment → legal-template): **keep**. A thread whose words the restore took away stays, with nothing highlighted.
  - Rule [legal-template-comment.r.a-thread-outlives-its-words](../part-3-templates/legal-template-comment/00-about.md) (decided): **When** the words a thread is tied to are changed away, **the system shall** keep the thread, with its comments and replies, and light nothing when it is clicked.
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. A waiting suggestion whose text the restore changed stays, marked "The text changed since this was suggested"; one whose text or field is gone is legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone.
  - Rule [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **When** someone who may change the draft changes text that has a waiting suggestion, **the system shall** keep the suggestion waiting, mark it "The text changed since this was suggested", and still apply it when it is accepted.
  - Rule [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **If** the words a waiting suggestion is on are deleted from the draft, or the field it renames or deletes is deleted, **the system shall** keep it waiting and mark it "This suggestion is no longer valid."; accepting a wording suggestion puts its inserted words where its text was, and a field suggestion whose field is gone can only be rejected.
- **legal-template-version.l.template** (legal-template-version → legal-template): **keep**. Every version, the restored one included, stays exactly as it was.
  - Rule [legal-template-version.r.a-version-never-changes](../part-3-templates/legal-template-version/00-about.md) (decided): **The system shall** write a version's wording, fields and details once, when Clavia saves it or Publish makes it, and never change or remove them while its template lives: a later change, a Restore this version, an Archive and a Restore of the template all leave every version as it was; the one thing written later is a Clavia version's published by and published on, once, when a Publish puts it in use.

## 4. People part way through

- **Has the template open in Word on legal-template** (`legal-template.s.open-in-word`): **keep**. The person in Word keeps working; the restored wording syncs into their open file at once, and what they type after lands on it.
  - Rule [legal-template.restore-a-version.r.others-at-work-on-the-draft](../part-3-templates/legal-template/restore-a-version.md) · A restore while someone has the template open in Word syncs into their file live (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- restored vN into the draft (kind.legal-template-activity.version-restored): the restored vN into the draft kind on Template activity events. Home: [kind.legal-template-activity.version-restored](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- restored vN into the draft (kind.legal-template-activity.version-restored). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.version-restored](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.version-restored: who, when, and the version restored into the draft. Copies: legal-template-version.f.number. Name readable after the target is deleted: no: the person's name is read live. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type restored vN into the draft (kind.legal-template-activity.version-restored); see [kind.legal-template-activity.version-restored](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **call-fails**: [legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all](../part-3-templates/legal-template/restore-a-version.md) · A restore lands whole, or not at all (decided).
- **changed-while-open**: [legal-template.restore-a-version.r.others-at-work-on-the-draft](../part-3-templates/legal-template/restore-a-version.md) · A restore while someone has the template open in Word syncs into their file live (decided).
- **copy**: n/a, the version's wording and fields are written into the draft; the version itself is not copied as a record and stays as it was.
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, Restore this version takes no input; it acts on the version on show.
- **locked**: [legal-template.restore-a-version.r.not-on-an-archived-template](../part-3-templates/legal-template/restore-a-version.md) · No version is restored into an Archived template (decided).
- **outside**: n/a, the restore writes the draft inside the app; an open Word file takes the restored wording at once (legal-template.restore-a-version.r.others-at-work-on-the-draft), and a closed one when it is next opened.
- **part-done**: [legal-template.restore-a-version.r.a-restore-lands-whole-or-not-at-all](../part-3-templates/legal-template/restore-a-version.md) · A restore lands whole, or not at all (decided).
- **read-cap**: n/a, the restore reads one version, the one on show; how many versions Versions ▸ lists is legal-template-version.r.how-many-versions-the-list-reads.
- **same-time**: [legal-template.restore-a-version.r.others-at-work-on-the-draft](../part-3-templates/legal-template/restore-a-version.md) · A restore while someone has the template open in Word syncs into their file live (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the restore takes effect at once, and its message has no Undo.
- **who-may**: [legal-template.restore-a-version.r.who-may](../part-3-templates/legal-template/restore-a-version.md) · Only the owner or a Legal Admin restores a version into the draft (decided).

## 8. Where the screen says something else

- screen.template-page.version-band-restore shows: v3 is restored into the draft.. What really happens: v3's wording and fields replace the draft's; nothing is published, and documents are still drafted from the last published version until the next Publish (screen.template-page.publish) (rule [legal-template.restore-a-version.r.writes-the-version-into-the-draft](../part-3-templates/legal-template/restore-a-version.md)).
- screen.template-page.version-band shows: Viewing v3 · 5 Sep 2026 · Roger Bennett · Back to latest · Restore this version. What really happens: the older version is read only; Back to latest (screen.template-page.version-band-back) shows the draft again, and Restore this version, for the owner and Legal Admins only, writes it into the draft (rule [legal-template.restore-a-version.r.who-may](../part-3-templates/legal-template/restore-a-version.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-comment.r.a-thread-outlives-its-words](../part-3-templates/legal-template-comment/00-about.md) · A thread outlives its words (decided).
- [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion survives a change to its text (decided).
- [legal-template-suggestion.r.a-suggestion-whose-text-or-field-is-gone](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion whose text or field is gone (decided).
- [legal-template-version.r.a-version-never-changes](../part-3-templates/legal-template-version/00-about.md) · A version never changes (decided).
- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template-version.r.how-many-versions-the-list-reads](../part-3-templates/legal-template-version/00-about.md) · How many versions Versions ▸ lists (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-restore-a-version-while-others-work](../part-3-templates/legal-template/restore-a-version.md) (two-way door, answered): A version is restored into the draft while someone else is typing in it or has it open in Word. What happens to their work? If no answer: an open Word session's changes come into the draft first, then the version replaces the draft, and everyone sees the restored draft at once.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
