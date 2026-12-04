---
id: chg.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero
kind: change
title: Versions ▸ lists no Draft row and every template-page date reads DD Mon YYYY
slice: slice.lb-1670-versions-list-no-draft-and-dates
status: open
---

# Versions ▸ lists no Draft row and every template-page date reads DD Mon YYYY

## 1. Why
Atlas LB-1670: Vinay Khatri answered on 2026-12-02 that Versions ▸ keeps newest first, shows no Draft
row, and every date on the template page reads DD Mon YYYY (prd-work/pm/request-2026-12-02-templates-versions-list.md).
The book said the list held the draft and every published version, and that dates read D Mon YYYY, so
the book follows his answer and the code follows the book. Carried by
dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template-version.r.how-many-versions-the-list-reads | changed | part-3-templates/legal-template-version/00-about.md | every version, newest first, no Draft row; why: t.01, t.02, d.01 |
| legal-template-version.r.every-published-version-is-kept-and-opens-read-only | changed | part-3-templates/legal-template-version/00-about.md | the list holds the versions, not the draft; the band's date reads 05 Sep 2026; why: t.01, d.02 |
| legal-template.r.dates-on-the-template-page | changed | part-3-templates/legal-template/00-about.md | every date reads DD Mon YYYY; why: t.03, d.03 |
| legal-template-version.x.a-template-with-130-versions | changed | part-3-templates/legal-template-version/00-about.md | it lists v130 down, no Draft row; why: t.01, d.01 |
| legal-template-version.x.viewing-v3 | changed | part-3-templates/legal-template-version/00-about.md | the band's date reads 05 Sep 2026; why: t.03, d.03 |
| legal-template-version.x.versions-list-with-a-clavia-version | changed | part-3-templates/legal-template-version/00-about.md | the list reads v5 then v4, no Draft row; why: t.01, d.01 |
| legal-template-version.x.describe-two-asks-then-publish-v3 | changed | part-3-templates/legal-template-version/00-about.md | the read-back list holds v3, v2 and v1; why: t.01, d.01 |
| legal-template-version.x.clavia-saves-v5-and-v6 | changed | part-3-templates/legal-template-version/00-about.md | the read-back list holds v6 to v1; why: t.01, d.01 |
| legal-template-version.x.matts-ask-saves-a-version | changed | part-3-templates/legal-template-version/00-about.md | the read-back list holds v4 then v3; why: t.01, d.01 |
| legal-template.x.created-5-sep-2026 | changed | part-3-templates/legal-template/00-about.md | Created reads 05 Sep 2026; why: t.03, d.03 |
| legal-template.x.graces-nda-starts-at-v1 | changed | part-3-templates/legal-template/00-about.md | Versions ▸ lists v1, no Draft row; why: t.01, d.01 |
| legal-template.restore-a-version.t.band | changed | part-3-templates/legal-template/restore-a-version.md | Viewing v3 · 05 Sep 2026 · Roger Bennett; why: t.03, d.03 |
| legal-template.restore-a-version.x.roger-restores-v3 | changed | part-3-templates/legal-template/restore-a-version.md | the read-back list holds v1 to v4, no Draft row; why: t.01, d.01 |
| legal-template.update.x.roger-on-v3 | changed | part-3-templates/legal-template/update.md | the band's date reads 05 Sep 2026; why: t.03, d.03 |
| feat.template-page.scope.versions | changed | part-3-templates/feature-template-page.md | every version, newest first, no Draft row; why: t.01, t.02, d.01 |
| screen.template-page.versions | changed | screens/part-3-templates.md | the list holds the versions, no Draft row; why: t.01, d.01 |
| screen.template-page.version-item | changed | screens/part-3-templates.md | one row per version, no row for the draft; why: t.01, d.01 |
| screen.template-page.version-band | changed | screens/part-3-templates.md | Viewing v3 · 05 Sep 2026 · Roger Bennett; why: t.03, d.03 |
| screen.template-page.detail-created | changed | screens/part-3-templates.md | the date reads DD Mon YYYY; why: t.03, d.03 |
| screen.template-page.detail-last-updated | changed | screens/part-3-templates.md | the date reads DD Mon YYYY; why: t.03, d.03 |
| legal-template-version.r.how-many-versions-the-list-reads | changed | part-3-templates/legal-template-version/00-about.md | a template that holds no version yet shows no Versions entry under Name ▾; why: dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry |
| screen.template-page.versions | changed | screens/part-3-templates.md | shown only while the template holds a version; why: dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry |
| screen.template-page.name-menu | changed | screens/part-3-templates.md | Versions ▸ only while the template holds a version; why: dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry |
| feat.template-page.scope.versions | changed | part-3-templates/feature-template-page.md | the entry is shown only while the template holds a version; why: dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry |
| proof.versions-a-template-with-no-version-shows-no-entry | added | proofs.md | a template with no version shows no Versions entry; why: dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry |
| dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry | added | decisions/dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry.md | new |

## 3. New and changed rows in full

```change
id: chg.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero
why: Vinay Khatri, 2026-12-02 (Atlas LB-1670): Versions ▸ keeps newest first and shows no Draft row, and every date on the template page reads DD Mon YYYY
decisions: [dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero, dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry]
added: [dec.2026-12-02.a-template-with-no-version-shows-no-versions-entry, proof.versions-a-template-with-no-version-shows-no-entry]
changed: [legal-template-version.r.how-many-versions-the-list-reads, legal-template-version.r.every-published-version-is-kept-and-opens-read-only, legal-template.r.dates-on-the-template-page, legal-template-version.x.a-template-with-130-versions, legal-template-version.x.viewing-v3, legal-template-version.x.versions-list-with-a-clavia-version, legal-template-version.x.describe-two-asks-then-publish-v3, legal-template-version.x.clavia-saves-v5-and-v6, legal-template-version.x.matts-ask-saves-a-version, legal-template.x.created-5-sep-2026, legal-template.x.graces-nda-starts-at-v1, legal-template.restore-a-version.t.band, legal-template.restore-a-version.x.roger-restores-v3, legal-template.update.x.roger-on-v3, feat.template-page.scope.versions, screen.template-page.versions, screen.template-page.version-item, screen.template-page.version-band, screen.template-page.detail-created, screen.template-page.detail-last-updated]
removed: []
```

### part-3-templates/legal-template-version/00-about.md, 9. Always-true rules

#### legal-template-version.r.how-many-versions-the-list-reads · How many versions Versions ▸ lists
**When** Versions ▸ opens, **the system shall** list every version, published or saved by Clavia, newest first, however many there are, loading more as the person scrolls; the draft is not a row of the list.

#### legal-template-version.r.every-published-version-is-kept-and-opens-read-only · Every published version is kept and opens read only
**The system shall** keep every version of a template while the template lives, published or saved by Clavia, list them under Name ▾ → Versions ▸, newest first, a published one as "v3 · 05 Sep 2026" and one saved by Clavia marked as made by Clavia (legal-template-version.r.the-words-for-a-clavia-version), with the one on show marked, and show an older version read only with the band "Viewing v3 · 05 Sep 2026 · Roger Bennett", Back to latest, and, for the owner and Legal Admins, Restore this version; the draft is not a row of the list (it is the page's own state, reached by Back to latest), and there is no compare between versions.

### part-3-templates/legal-template/00-about.md, 9. Always-true rules

#### legal-template.r.dates-on-the-template-page · Dates on the template page
**The system shall** show every date on the template page as "DD Mon YYYY", the day padded to two digits, as "02 Dec 2026".

### part-3-templates/legal-template/restore-a-version.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.restore-a-version.t.band | screen.template-page.version-band | Viewing v3 · 05 Sep 2026 · Roger Bennett · Back to latest · Restore this version | the older version is read only; Back to latest (screen.template-page.version-band-back) shows the draft again, and Restore this version, for the owner and Legal Admins only, writes it into the draft | legal-template.restore-a-version.r.who-may | n/a: no code yet |

### part-3-templates/legal-template-version/00-about.md, 3. States

```example
id: legal-template-version.x.a-template-with-130-versions
rules: [legal-template-version.r.how-many-versions-the-list-reads]
case: read-cap
states: [legal-template.s.published]
given:
  - a template has been published 130 times
when: Roger opens Versions ▸
then:
  - it lists v130 down, and scrolling to the end loads the rest, down to v1
proof: none
```

### part-3-templates/legal-template/00-about.md, 3. States

```example
id: legal-template.x.created-5-sep-2026
rules: [legal-template.r.dates-on-the-template-page]
case: time
states: []
given:
  - "Mutual NDA (UK)" was made on 05 Sep 2026 and last updated today
when: Roger opens Details
then:
  - Created reads "05 Sep 2026" and Last updated reads today's date the same way
proof: none
```

### part-3-templates/feature-template-page.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-page.scope.versions | in | Name ▾ → Versions ▸ lists every version, published or saved by Clavia, newest first, with no Draft row (the draft is the page's own state, reached by Back to latest), a Clavia one marked as made by Clavia. An older version shows read only, with a band, Back to latest and, for the owner and Legal Admins, Restore this version, which writes it into the draft and publishes nothing | every published version is kept, so a bad change can be undone without losing the record | pm:request-2026-12-02-templates-versions-list.md "Draft row: do not show the draft in the Versions list" |

### screens/part-3-templates.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.template-page.versions | Versions ▸ | ours: Name ▾, second | no action: opens the list of every version, published or saved by Clavia, newest first, with no Draft row, a version Clavia saved listed only for those who see the draft (legal-template-version.r.how-many-versions-the-list-reads, legal-template-version.r.who-sees-a-clavia-version) | actor.lawyer, actor.legal-admin, actor.requester: everyone who sees the template (legal-template.c.may-see) | pm:request-2026-12-02-templates-versions-list.md "Draft row: do not show the draft in the Versions list" |
| screen.template-page.version-item | v3 · 05 Sep 2026, the one on show marked; a version Clavia saved marked as made by Clavia, in the words of legal-template-version.r.the-words-for-a-clavia-version | ours: the Versions list, one row per version | no action: shows that version, read only (legal-template-version.r.every-published-version-is-kept-and-opens-read-only) | actor.lawyer, actor.legal-admin, actor.requester: everyone who sees the template (legal-template.c.may-see) | pm:request-2026-12-02-templates-versions-list.md "Draft row: do not show the draft in the Versions list" |
| screen.template-page.version-band | Viewing v3 · 05 Sep 2026 · Roger Bennett, or for a version Clavia saved the words of legal-template-version.r.the-words-for-a-clavia-version | ours: a band over the wording while an older version is on show | no action: says which version is on show and who published it, or that Clavia saved it; Fields, Details and Activity are read only (legal-template.c.is-read-only) | actor.lawyer, actor.legal-admin, actor.requester: everyone who sees the template (legal-template.c.may-see) | pm:request-2026-12-02-templates-versions-list.md "day with a leading zero, short month, full year, for example '02 Dec 2026'" |
| screen.template-page.detail-created | Created, and its date as DD Mon YYYY | ours: the Details tab, seventh row | no action: shows the date (legal-template.r.dates-on-the-template-page) | actor.lawyer, actor.legal-admin, actor.requester: everyone who sees the template (legal-template.c.may-see) | pm:request-2026-12-02-templates-versions-list.md "day with a leading zero, short month, full year, for example '02 Dec 2026'" |
| screen.template-page.detail-last-updated | Last updated, and its date as DD Mon YYYY | ours: the Details tab, last row | no action: shows the date (legal-template.r.last-updated-moves-on-every-change-and-never-on-use) | actor.lawyer, actor.legal-admin, actor.requester: everyone who sees the template (legal-template.c.may-see) | pm:request-2026-12-02-templates-versions-list.md "day with a leading zero, short month, full year, for example '02 Dec 2026'" |

### proofs.md

The thirteen rows the ticket's rules are proved by now say the decided behaviour: the list holds no
Draft row and its dates read DD Mon YYYY (`proof.versions-a-list-of-130-loads-more-as-it-scrolls`,
`proof.versions-an-older-version-opens-read-only-with-its-band`,
`proof.versions-each-clavia-ask-saves-a-version-not-in-use`,
`proof.versions-a-clavia-version-is-seen-only-by-who-sees-the-draft`,
`proof.versions-an-editors-ask-of-clavia-changes-the-draft-and-saves-a-version`,
`proof.versions-a-clavia-version-while-the-owner-is-in-word-holds-the-synced-edit`,
`proof.publish-first-time-puts-clavias-v1-in-use-and-intake-offers-it`,
`proof.publish-puts-clavias-v3-in-use-with-no-new-number`,
`proof.publish-typing-saves-no-version-and-cancel-changes-nothing`,
`proof.publish-typing-after-a-clavia-version-makes-the-next-number`,
`proof.template-page-loads-in-pieces-and-a-failed-read-tries-again`,
`proof.tp-restore-this-version-writes-it-into-the-draft-and-publishes-nothing`,
`proof.list-the-one-off-move-lists-first-and-makes-one-moved-version`). `why: t.01, t.02, t.03, d.01, d.02, d.03`.
