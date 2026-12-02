---
id: dec.2026-11-29.legal-template-list-owner-of-old-rows
kind: decision
title: No stored template goes live: the Templates list starts empty, so none of the six stored templates gets an owner
status: agreed
---

# No stored template goes live: the Templates list starts empty, so none of the six stored templates gets an owner

## 1. Question
The six templates stored today have no owner, and the owner never changes once set. Who owns each of them when the owner column is added? (q.legal-template-list-owner-of-old-rows, held by slice.legal-template-list.)

## 2. Choice

```decision
id: dec.2026-11-29.legal-template-list-owner-of-old-rows
question: The six templates stored today have no owner, and the owner never changes once set. Who owns each of them when the owner column is added?
options: [the person the platform records as having made the row, when that person is on the Legal side of the app today; otherwise a Legal Admin you name, once, after you confirm the listed owners | the person the platform records as having made the row, when that person is still a user of the tenant; otherwise a Legal Admin you name, once, after you confirm the listed owners | one Legal Admin you name owns all six, with published by left empty | the stored templates are deleted and made again, so each gets the person who makes it | none of them: no stored template goes live and the Templates list starts empty]
chosen: none of them: no template should go live, and the list should be empty; none of the six templates stored today is moved into the new library or shown on the Templates list, so no owner is chosen for any of them, and no version row is made for them; every template on the list is one a person makes, who then owns it
reason: Hitansh Chandra, the PM, on a card, 2026-11-29, pm:answers.md "No template should go live, the list should be empty."
door: one-way
decided_by: person: Hitansh Chandra, 2026-11-29
date: 2026-11-29
replaces: [dec.2026-11-29.legal-template-list-old-stored-rows]
answers: [q.legal-template-list-owner-of-old-rows]
changes: [legal-template.clone~legal-template.l.owner, legal-template.start-describing~legal-template.l.owner, legal-template.extract-build-and-reply~legal-template.l.owner, legal-template.upload-build-and-reply~legal-template.l.owner, legal-template-version.publish.k.old-stored-rows, legal-template-version.publish~legal-template-version.l.template, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.published-by, legal-template-version.f.published-on, legal-template-version.c.is-the-last-published, legal-template.c.is-read-only, legal-template-version.r.who-sees-a-clavia-version, legal-template-version.r.every-published-version-is-kept-and-opens-read-only]
rule_text:
- legal-template-version.r.who-sees-a-clavia-version: **The system shall** list a version saved by Clavia that no Publish has put in use, and open it, only for the people who may see the template's draft (legal-template.c.may-see-the-draft); everyone else sees only the versions Publish put in use.
- legal-template-version.r.every-published-version-is-kept-and-opens-read-only: **The system shall** keep every version of a template while the template lives, published or saved by Clavia, list them and the draft under Name ▾ → Versions ▸, newest first, a published one as "v3 · 5 Sep 2026" and one saved by Clavia marked as made by Clavia (legal-template-version.r.the-words-for-a-clavia-version), with the one on show marked, and show an older version read only with the band "Viewing v3 · 5 Sep 2026 · Roger Bennett", Back to latest, and, for the owner and Legal Admins, Restore this version; there is no compare between versions.
may_change_if: the PM team wants one of the six stored templates in the library after all; it would then be made again by a person, who owns it
```

## 3. Why
Hitansh Chandra, the PM and the first source, answered on 2026-11-29: pm:answers.md "No template should go live, the list should be empty." His answer is not one of the four options as written. It is a full answer the slice can hold: none of the six templates stored today is moved into the new library or shown on the list, so there is no stored template to give an owner to. The Templates list starts empty, and every template on it is made by a person (upload, describe, extract or clone), who owns it for good (legal-template.r.the-owner-never-changes).

This ends dec.2026-11-29.legal-template-list-old-stored-rows (Vinay Khatri, 2026-11-29, pm:answers.md "each stored row is moved once and keeps its key"), which moved each stored row once into the library, a Published one with a version row made by `moved`. No row is moved now, so this page replaces it, and every row that decision changed goes back to the book's words:
- legal-template-version.f.made-by stays `clavia` or `publish`; there is no `moved` version.
- legal-template-version.f.made-on, legal-template-version.f.published-by and legal-template-version.f.published-on hold no moved version's moment or empty publisher.
- legal-template-version.c.is-the-last-published counts only versions a Publish put in use.
- legal-template.c.is-read-only keeps its words, as before.
- legal-template-version.r.who-sees-a-clavia-version and legal-template-version.r.every-published-version-is-kept-and-opens-read-only keep the book's sentences, with no "Moved from the old library".
- legal-template-version.publish~legal-template-version.l.template: no stored row gets a version row.
- The four owner ripple rows (clone, describe, extract, upload) keep their answers; no stored template's owner waits on anything any more.

What the six stored rows themselves become, and what the readers that offer them today do while the library is empty, is not in the answer. Legal Intake / List Templates, the New Request picker, the Slack form, Clavia's list_templates, and Create Request and Update Draft's standard first draft all read the six through their `live` switch (dec.2026-11-29.legal-template-list-old-columns-and-their-readers keeps `live` on exactly when the status is Published). That is asked of the PM in q.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty, and the rows that wait on it (legal-template-version.publish.k.old-stored-rows, legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys) stay open until it is answered.
