---
id: book.answer-legal-template-set-detail
kind: generated
title: What happens when someone does this: Change a template's type, jurisdiction or language in Details
status: generated
---

# What happens when: Change a template's type, jurisdiction or language in Details

Action `legal-template.set-detail`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/set-detail.md](../part-3-templates/legal-template/set-detail.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "a jurisdiction or a region, with its flag" on One template's page (ours: the Jurisdiction list, one row each); "a language" on One template's page (ours: the Language list, one row each); "a contract type" on One template's page (ours: the Type list, one row each); the Data Processing Agreement kind on Repository document types; the Master Services Agreement kind on Repository document types; the Mutual Non-Disclosure Agreement kind on Repository document types; the Notice of Non-renewal kind on Repository document types; the One-way Non-Disclosure Agreement kind on Repository document types; the Order Form kind on Repository document types; the Other kind on Repository document types; the Statement of Work kind on Repository document types; the changed <detail> to <value> (Type, Jurisdiction or Language) kind on Template activity events; the action Send a change to a template in its conversation.
- **Where the code starts it:** `screen.template-page.detail-type-option`, `screen.template-page.detail-jurisdiction-option`, `screen.template-page.detail-language-option`.
- **Its own rules:** 9 (8 decided, 1 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

The Details tab of the template page lists Type, Jurisdiction, Language, Owner, Status, Version,
Created and Last updated. Clavia sets Type, Language and Jurisdiction when it makes a template
(conv.template-drafting.r.how-the-type-is-set, conv.template-drafting.r.how-the-language-is-set,
conv.template-drafting.r.how-the-jurisdiction-is-set); anyone who can edit changes them later here. The
owner, Legal Admins and Editors pick a value from a searchable list and it saves at once, with an
Activity line (dec.2026-11-27.editors-edit-the-draft-directly). Owner is read only for everyone
(legal-template.r.the-owner-never-changes); Status offers the allowed changes, which are Archive and
Restore (legal-template.archive, legal-template.restore); Version, Created and Last updated are worked
out (legal-template.r.the-version-detail, legal-template.r.dates-on-the-template-page). Nothing of it is
built (`ours: no-code-yet`).


There is no Word mode since 2026-12-03 (dec.2026-12-03.templates-have-no-open-in-word), so the rule that kept Details working in it
(legal-template.set-detail.r.details-work-in-word-mode) is removed.

(from [part-3-templates/legal-template/set-detail.md](../part-3-templates/legal-template/set-detail.md))

## 2. Rules it follows

#### legal-template.set-detail.r.who-may · Who changes the type, jurisdiction and language
**The system shall** let the owner, Legal Admins and Editors change Type, Jurisdiction and Language directly, and show them read only to a Commenter and everyone else.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only)
- Example legal-template.set-detail.x.lena-reads-details: Given Lena is a Commenter on the Draft "DPA (EU)". When Lena opens Details. Then Type, Jurisdiction and Language show their values with no list to open, and Owner, Status, Version, Created and Last updated read only; a change Lena sends straight to the server is refused.
- Example legal-template.set-detail.x.roger-sets-germany: Given "Vendor MSA" is Published with Jurisdiction England and Wales, last updated 24 Sep; Roger Bennett is a Legal Admin. When on 4 Nov at 14:05 Roger opens Jurisdiction, types "ger" and picks Germany, shown with its flag. Then it saves at once; Activity's top line reads "You changed Jurisdiction to Germany"; nothing else of the template changes, its owner and its status included; read back: Roger reloads the list grouped by Jurisdiction; "Vendor MSA" sits under Germany and reads Last updated "Today, 14:05".

#### legal-template.set-detail.r.details-work-in-word-mode · (removed) The Details tab works in both edit modes
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; Details work as legal-template.set-detail.r.who-may says. As it was: **While** the company edits templates in Word, **the system shall** keep Type, Jurisdiction and Language changeable in the Details tab in Clavia, for the owner, Legal Admins and Editors, as in Clavia mode, the template's content around them being read only (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia).
- Status: removed.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word (removed)): never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)

#### legal-template.set-detail.r.the-type-list-is-the-contract-types · Type offers the contract types, searchable
**When** a person who may change the template opens Type, in Details, **the system shall** offer a searchable list of the company's contract types, the same list the Repository uses (legal-template.r.the-type-is-one-of-the-contract-types), with the current one marked.
- Status: decided.
- Example legal-template.set-detail.x.nora-finds-dpa: Given Nora owns the Draft "Processor terms", whose Type is Other. When Nora opens Type, types "data" and picks the one match. Then the list offered the seven contract types and Other; "data" left Data Processing Agreement only; read back: Nora reloads the page; its Type reads Data Processing Agreement, and the list's Type filter counts it under Data Processing Agreement.

#### legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions · Jurisdiction offers a searchable list with flags, regions included
**When** a person who may change the template opens the Jurisdiction row, **the system shall** offer a searchable list of jurisdictions, each with its flag, regions included (such as a US state or the EU), with the current one marked.
- Status: decided.
- Example legal-template.set-detail.x.roger-sets-germany: Given "Vendor MSA" is Published with Jurisdiction England and Wales, last updated 24 Sep; Roger Bennett is a Legal Admin. When on 4 Nov at 14:05 Roger opens Jurisdiction, types "ger" and picks Germany, shown with its flag. Then it saves at once; Activity's top line reads "You changed Jurisdiction to Germany"; nothing else of the template changes, its owner and its status included; read back: Roger reloads the list grouped by Jurisdiction; "Vendor MSA" sits under Germany and reads Last updated "Today, 14:05".

#### legal-template.set-detail.r.the-language-list · Language offers a searchable list of languages
**When** a person who may change the template opens the Language row, **the system shall** offer a searchable list of languages, with the current one marked.
- Status: decided.
- Example legal-template.set-detail.x.matt-sets-german: Given Matt Rivera is an Editor of "DPA (EU)", whose Language is English. When Matt opens Language in Details in Clavia, searches "germ" and picks German. Then Language reads German at once, with no suggestion; read back: Roger reopens Details; Language reads German, and Activity reads "Matt Rivera changed Language to German".

#### legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity · A detail saves at once and writes an Activity line
**When** the owner, a Legal Admin or an Editor picks a value in the Type, Jurisdiction or Language row, **the system shall** save it at once, with no Save button, write the Activity line "changed <detail> to <value>", move Last updated, and leave the owner, the status, the share list and the conversation as they were.
- Status: decided.
- Example legal-template.set-detail.x.roger-sets-germany: Given "Vendor MSA" is Published with Jurisdiction England and Wales, last updated 24 Sep; Roger Bennett is a Legal Admin. When on 4 Nov at 14:05 Roger opens Jurisdiction, types "ger" and picks Germany, shown with its flag. Then it saves at once; Activity's top line reads "You changed Jurisdiction to Germany"; nothing else of the template changes, its owner and its status included; read back: Roger reloads the list grouped by Jurisdiction; "Vendor MSA" sits under Germany and reads Last updated "Today, 14:05".

#### legal-template.set-detail.r.an-editors-change-goes-into-the-draft · An Editor changes a detail as the owner does
**When** an Editor picks a value in the Type, Jurisdiction or Language row, **the system shall** save it at once as legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity says, with its "changed" Activity line, and make no suggestion of it.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.set-detail.x.matt-sets-german: Given Matt Rivera is an Editor of "DPA (EU)", whose Language is English. When Matt opens Language in Details in Clavia, searches "germ" and picks German. Then Language reads German at once, with no suggestion; read back: Roger reopens Details; Language reads German, and Activity reads "Matt Rivera changed Language to German".

#### legal-template.set-detail.r.read-only-details-take-no-change · Details take no change while the template is read only
**If** the template is Archived, or an older version is on show, **then the system shall** show Details read only, for everyone, and refuse a change that arrives anyway.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template.set-detail.x.old-msa-details-are-read-only: Given "Old MSA" is Archived; Roger is a Legal Admin. When Roger opens Details. Then Type, Jurisdiction and Language open no list; Status offers only Restore's choice, Draft; a Type change Roger sends straight to the server is refused.
- Example legal-template.set-detail.x.roger-sets-germany: Given "Vendor MSA" is Published with Jurisdiction England and Wales, last updated 24 Sep; Roger Bennett is a Legal Admin. When on 4 Nov at 14:05 Roger opens Jurisdiction, types "ger" and picks Germany, shown with its flag. Then it saves at once; Activity's top line reads "You changed Jurisdiction to Germany"; nothing else of the template changes, its owner and its status included; read back: Roger reloads the list grouped by Jurisdiction; "Vendor MSA" sits under Germany and reads Last updated "Today, 14:05".

#### legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail · Two changes at once, and a detail cleared
**When** two people change the same detail at the same moment, **the system shall** keep the later one and write both Activity lines; a person may clear Jurisdiction or Language back to blank, which writes "changed <detail> to" blank, and Type can never be cleared, only changed.
- Status: decided.
- Example legal-template.set-detail.x.grace-and-roger-set-the-law: Given Grace owns "SoW (US)" with Jurisdiction New York; Roger is a Legal Admin. When in the same second Grace picks California and Roger picks Delaware, which lands second. Then Jurisdiction reads Delaware, and Activity has both lines; read back: Grace reloads Details; it reads Delaware.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Data Processing Agreement (kind.legal-repository-type.dpa): the Data Processing Agreement kind on Repository document types. Home: [kind.legal-repository-type.dpa](../part-6-vault/kinds-legal-repository-type.md).
- Master Services Agreement (kind.legal-repository-type.msa): the Master Services Agreement kind on Repository document types. Home: [kind.legal-repository-type.msa](../part-6-vault/kinds-legal-repository-type.md).
- Mutual Non-Disclosure Agreement (kind.legal-repository-type.mutual-nda): the Mutual Non-Disclosure Agreement kind on Repository document types. Home: [kind.legal-repository-type.mutual-nda](../part-6-vault/kinds-legal-repository-type.md).
- Notice of Non-renewal (kind.legal-repository-type.notice-of-non-renewal): the Notice of Non-renewal kind on Repository document types. Home: [kind.legal-repository-type.notice-of-non-renewal](../part-6-vault/kinds-legal-repository-type.md).
- One-way Non-Disclosure Agreement (kind.legal-repository-type.one-way-nda): the One-way Non-Disclosure Agreement kind on Repository document types. Home: [kind.legal-repository-type.one-way-nda](../part-6-vault/kinds-legal-repository-type.md).
- Order Form (kind.legal-repository-type.order-form): the Order Form kind on Repository document types. Home: [kind.legal-repository-type.order-form](../part-6-vault/kinds-legal-repository-type.md).
- Other (kind.legal-repository-type.other): the Other kind on Repository document types. Home: [kind.legal-repository-type.other](../part-6-vault/kinds-legal-repository-type.md).
- Statement of Work (kind.legal-repository-type.sow): the Statement of Work kind on Repository document types. Home: [kind.legal-repository-type.sow](../part-6-vault/kinds-legal-repository-type.md).
- changed <detail> to <value> (Type, Jurisdiction or Language) (kind.legal-template-activity.detail-changed): the changed <detail> to <value> (Type, Jurisdiction or Language) kind on Template activity events. Home: [kind.legal-template-activity.detail-changed](../part-3-templates/kinds-legal-template-activity.md).

History types it writes, and the triggers that listen to them:

- changed <detail> to <value> (Type, Jurisdiction or Language) (kind.legal-template-activity.detail-changed). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.detail-changed](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.detail-changed: who, when, which detail and its new value. Copies: legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction. Name readable after the target is deleted: yes: the row keeps the value it copied. Kept for: as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template).
- A person's history row of type changed <detail> to <value> (Type, Jurisdiction or Language) (kind.legal-template-activity.detail-changed); see [kind.legal-template-activity.detail-changed](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail](../part-3-templates/legal-template/set-detail.md) · Two changes at once, and a detail cleared (decided).
- **copy**: n/a, a detail change copies nothing; a clone copies the details (legal-template.clone).
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: [legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail](../part-3-templates/legal-template/set-detail.md) · Two changes at once, and a detail cleared (decided).
- **locked**: [legal-template.set-detail.r.read-only-details-take-no-change](../part-3-templates/legal-template/set-detail.md) · Details take no change while the template is read only (decided).
- **outside**: n/a, the change saves inside the app and is sent nowhere.
- **same-time**: [legal-template.set-detail.r.two-changes-at-once-and-a-cleared-detail](../part-3-templates/legal-template/set-detail.md) · Two changes at once, and a detail cleared (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, it saves at once; nothing depends on a date.
- **who-may**: [legal-template.set-detail.r.who-may](../part-3-templates/legal-template/set-detail.md) · Who changes the type, jurisdiction and language (decided).

## 8. Where the screen says something else

- screen.template-page.detail-type-option shows: changed <detail> to <value>. What really happens: the Activity line written for every detail the owner, a Legal Admin or an Editor changes (rule [legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity](../part-3-templates/legal-template/set-detail.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-set-detail-open-points](../part-3-templates/legal-template/set-detail.md) (two-way door, answered): Two people change one detail at the same moment; and a person wants to clear Jurisdiction or Language back to blank. What happens? If no answer: the later change is kept and both Activity lines are written; Jurisdiction and Language can be cleared, Type cannot.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
