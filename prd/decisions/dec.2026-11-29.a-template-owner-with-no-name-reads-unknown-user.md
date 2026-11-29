---
id: dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user
kind: decision
title: On the Templates list an owner the users lookup gives no name reads Unknown user, in the cell, the Owner filter, the Owner group and the Owner sort, and search finds no name for them
status: agreed
skill_version: git:37cdd11a5 files:882d9a07
---

# On the Templates list an owner the users lookup gives no name reads Unknown user, in the cell, the Owner filter, the Owner group and the Owner sort, and search finds no name for them

## 1. Question
A template's owner is a person on the platform, and the owner stays on the template for good. The list has no state for an owner who is no longer a user of the tenant. What do the Owner cell, the Owner filter, the Owner group heading, the Owner column sort and the search by owner's name show for that template, and where does it sort?

## 2. Choice

```decision
id: dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user
slice: slice.legal-template-list
question: What do the Templates list's Owner cell, Owner filter, Owner group heading, Owner column sort and owner-name search show for a template whose owner the platform's users lookup gives no name?
options: [Unknown user, the words the PM chose for Playbooks: once the users lookup gives no name for the owner (a person who is gone, a builder account, a person it will not name, or a read that failed), the cell shows Unknown user with no face and never the raw id, and while names are still loading it shows no name text; the Owner filter and the Owner group hold such templates under one Unknown user choice, sorted by those words among the other names A to Z; the Owner column sort, done on the server before paging, sorts such templates by the words Unknown user among the other names, A to Z on the first click and Z to A on the second; and search matches them by no name | Former user, the S2 draft words, laid out and sorted the same way | the cell is empty, and the template is left out of the Owner filter and the Owner group | the owner's last known name, copied onto the template while they are a user, shown after they are gone]
chosen: Unknown user, the words the PM chose for Playbooks: once the users lookup gives no name for the owner (a person who is gone, a builder account, a person it will not name, or a read that failed), the cell shows Unknown user with no face and never the raw id, and while names are still loading it shows no name text; the Owner filter and the Owner group hold such templates under one Unknown user choice, sorted by those words among the other names A to Z; the Owner column sort, done on the server before paging, sorts such templates by the words Unknown user among the other names, A to Z on the first click and Z to A on the second; and search matches them by no name
reason: the PM asks the whole app for a plain deleted state in words, and chose Unknown user for a person the lookup gives no name on Playbooks, since a gone person, a builder account and a person the platform will not name cannot be told apart; the same words on Templates keep one meaning across the app and store nothing
door: two-way
decided_by: make-decisions agent
date: 2026-11-29
answers: [q.legal-template-list-a-gone-owner]
cases: [legal-template.describe.k.owner-no-longer-a-user, hp.gone-owner]
changes: [legal-template.describe.k.owner-no-longer-a-user, legal-template.r.owner-and-language-filter-order, legal-template.r.every-heading-sorts, legal-template.r.grouped-headings-and-their-order, legal-template.r.search-matches-name-type-owner-description-and-language]
row_answer: keep
rule_text:
- legal-template.r.owner-and-language-filter-order · The order of values in Owner and Language, and an owner with no name: **When** the Owner or Language filter opens, **the system shall** list the signed-in person first in Owner, as "<Name> (You)", and English first in Language, and the rest A to Z; once the platform's users lookup gives no name for a template's owner (a person who is gone, a builder account, a person it will not name, or a read that failed), the Owner cell shows "Unknown user" with no face and never the raw id, while names are still loading it shows no name text, and every such template is listed under one Unknown user value in Owner, sorted by those words among the rest A to Z, while the owner id stays on the template (legal-template.r.the-owner-never-changes).
- legal-template.r.every-heading-sorts: **When** a person clicks a column heading, **the system shall** sort by it, A to Z on the first click (newest first for dates, largest first for numbers) and reversed on the second, with Status sorting Draft, Published, Archived; in Owner, sorted on the server before paging, every template whose owner the platform's users lookup gives no name sorts by the words Unknown user among the other names, A to Z on the first click and Z to A on the second.
- legal-template.r.grouped-headings-and-their-order: **When** a person picks Status, Type, Owner, Language or Jurisdiction under Group By, **the system shall** group the table one level deep, with a heading per value showing its mark, its name ("None" when empty) and its count that folds or opens on a click, Status groups in the order Draft, Published, Archived, Language groups with English first, and the rest A to Z; No grouping is the default; in Owner, every template whose owner the platform's users lookup gives no name sits under one Unknown user heading.
- legal-template.r.search-matches-name-type-owner-description-and-language: **When** a person types in Search templates, **the system shall** match the template's name, type, owner, description and language, upper and lower case the same, running as the Intake list's search does (feat.intake-list.scope.search); an owner the platform's users lookup gives no name matches by no name.
reference: pm:answers.md "a plain deleted state, never a blank or a crash"
reference_option: Unknown user, the words the PM chose for Playbooks: once the users lookup gives no name for the owner (a person who is gone, a builder account, a person it will not name, or a read that failed), the cell shows Unknown user with no face and never the raw id, and while names are still loading it shows no name text; the Owner filter and the Owner group hold such templates under one Unknown user choice, sorted by those words among the other names A to Z; the Owner column sort, done on the server before paging, sorts such templates by the words Unknown user among the other names, A to Z on the first click and Z to A on the second; and search matches them by no name
door_tests:
- stored data: no, the pick stores nothing and changes no stored shape; the owner id already stored stays as the book says (legal-template.l.owner "id only"); only the turned-down last-known-name option would store a copied name
- people part way: no, nothing runs over time on a template's owner; a person who opens the list at release sees words in place of a missing name, and every template keeps its rows, status and versions
- deletes data: no, nothing is removed; the owner id stays on the template
- sends to real people: no, the words are drawn on the list; no message leaves the app
- money: no, nothing is charged
- law or privacy: no, the owner field is already marked personal and kept as an id by the book; the pick shows no name of a person the lookup will not name and copies no personal data anywhere; only the turned-down last-known-name option would keep a gone person's name after they leave
- permissions: no, who may see, filter or search a template is unchanged; Legal Admins still do everything an owner may, as legal-template.l.owner says; no new limit
may_change_if: the platform's users lookup starts to say which ids are gone and which are builder accounts, or the PM team asks Templates for other words
```

## 3. Why

### 1. Restate the case
Trigger: Ana, a Lawyer, opens Templates. Template T1 "Vendor MSA" is owned by Raj, who has since been removed from the tenant, so the platform's users lookup gives no name for Raj's id. Actor: Ana. Result: what the Owner cell, the Owner filter, the Owner group heading and a search for "Raj" show for T1. Row: legal-template.describe.k.owner-no-longer-a-user. Hard part: hp.gone-owner.

### 2. Who is hurt, and how many
Everyone who opens the list and sees a template whose owner is gone: unknown, count on the tenant. Today no stored template has an owner at all (today.md t.08), so the count starts at 0, and the six stored rows wait on q.legal-template-list-owner-of-old-rows for theirs. A builder account that wrote a row from outside the app reads the same way (prd-work/findings.md f.2026-11-02-builder-accounts-show-unknown-user).

### 3. What the reference product does
The PM team is the reference. pm:answers.md "a plain deleted state, never a blank or a crash" states the rule for every screen of the app that shows a linked thing, a person included (conv.deleted-link.r.a-deleted-link-reads-as-deleted). For the words, the PM chose on Playbooks pm:request-2026-11-03-lb-291-deleted-user.md "Unknown user for everyone", for gone people and builder accounts alike (conv.deleted-link.r.a-person-with-no-name-reads-unknown-user, dec.2026-11-03.a-person-with-no-name-reads-unknown-user). The convention says its words hold for Playbooks and other parts pick their own words; no PM answer gives Templates other words, so Templates takes the PM's only words for a person. The two quotes do not clash: the first gives the rule, the second the words. The empty-cell option goes against the first quote. The same PM line keeps a blank on purpose while names load: pm:request-2026-11-03-lb-291-deleted-user.md "blank (not \"Unknown user\") while names are still loading", and it names failed reads among the ids that read Unknown user (conv.deleted-link.r.a-person-with-no-name-reads-unknown-user, "or a read that failed"), so a failed lookup groups under Unknown user too. The PM words are silent on where Unknown user sorts in a filter or in the Owner column sort; the pick keeps the rules' own "the rest A to Z" (legal-template.r.owner-and-language-filter-order) and "A to Z on the first click ... and reversed on the second" (legal-template.r.every-heading-sorts), so in both it sorts by its words, under U.

### 4. What our code does today
The list reads the browser seed, which carries the owner as a name text, not an id (today.md t.08: fe:clavia/templates/TemplatesListScreen.tsx and the seed), so no owner can be gone today. The book keeps the owner id for good: legal-template.r.the-owner-never-changes (decided) and legal-template.l.owner ("id only"). Playbooks already builds conv.deleted-link.r.a-person-with-no-name-reads-unknown-user (decided) in one shared helper that Templates can call.

### 5. Options
- Unknown user, with one Unknown user choice in the filter and the group, the Owner column sort (on the server, before paging) placing such rows by the words Unknown user among the names A to Z (Z to A on the second click), the same place the filter gives them, and no name match in search: the PM's Playbooks words; one meaning across the app.
- Former user, laid out and sorted the same way: the S2 draft's words; says more than the app knows, since the lookup cannot tell a gone person from a builder account.
- An empty cell, left out of the filter and the group: goes against "never a blank", the template drops out of every Owner count, so counts no longer add up, and the Owner sort has no words to place it by.
- The owner's last known name, copied onto the template: shows a real name, but stores a copy of personal data that outlives the person.

### 6. Cost to people part way through
No part-way state touches an owner: nothing runs over time on it (legal-template.l.owner has no part-way row). A person with a filter on a gone owner's name already ticked at release finds the choice under Unknown user; under the empty-cell option the ticked choice would vanish and the template drop out.

### 7. Data shape and undo
Unknown user, Former user and the empty cell store nothing, since the words come from the lookup's answer; going back from any of them is a code change with no loss. Two-way. The fourth option would add a stored name copy, a one-way door, and is turned down.

### 8. Law and privacy
GDPR Art. 17 (erasure): the pick copies no name, so an erased person's name does not stay on the list; the owner id that stays is the book's existing rule (legal-template.l.owner), not changed here. The turned-down fourth option would keep a gone person's name and need its own erase rule.

### 9. Pick and why
Unknown user, because it follows the PM's rule and the PM's only words for a person, and it stores nothing. The Owner column sort places such rows by the same words the filter and the group show, so the filter, the group order and the sort agree, and the server can sort by the shown words before paging (hp.sort-and-search-on-shown-values). Pre-mortem: it is 3 months later and a Legal Admin cannot tell which templates belonged to which gone colleague, because every gone owner sits under one Unknown user heading. Guard: Legal Admins may already do everything an owner may (legal-template.l.owner), and may_change_if reopens the words when the lookup can say who is gone.

### 10. Proof that it works
Given two test user ids N1 and N2, different from each other, that the users lookup gives no name (written by builder accounts, as f.2026-11-02-builder-accounts-show-unknown-user), and a seeded test user Z whose shown name is "Zoe <tag>", a name that sorts after U; template T1 "<tag> Vendor MSA" is Published, owned by N1, with description "<tag> supply terms"; template T2 "<tag> Supply Terms" is Published, owned by N2, with description "<tag> supply terms"; template T3 "<tag> Mutual NDA" is Published, owned by Z, with description "<tag> Unknown user clause"; and K more Published templates "<tag> Filler <n>" are owned by Z, where K is one more than the rows the list loads in its first piece (legal-template.r.the-list-loads-as-the-intake-list-does), so the rows of one owner fill more than a piece; actor.legal-admin owns none of them
When actor.legal-admin opens Templates and searches for <tag>; opens the Owner filter; groups by Owner; goes back to No grouping, clicks the Owner heading once, scrolls until every piece has loaded, clicks it a second time and scrolls until every piece has loaded again; and then replaces the search with "<tag> Unknown user"
Then with <tag> searched, the Owner cells of T1 and T2 each read Unknown user with no face and no raw id; the Owner filter lists exactly two values, Unknown user with count 2 and then Zoe <tag> with count K+1, so one Unknown user value holds both nameless ids and sits before the later name; grouped by Owner, there is exactly one Unknown user heading, with count 2, holding T1 and T2, and it comes before the Zoe <tag> heading; after the first click on Owner, T1 and T2 are the first two rows and every Zoe <tag> row comes after them; after the second click, every Zoe <tag> row comes first and T1 and T2 are the last two rows, loaded only in the last piece; with "<tag> Unknown user" searched, T3 is shown (its description matches) and T1 and T2 are not, so the words Unknown user are never matched as an owner name; fail if: a nameless id gets its own Unknown user value or heading, Unknown user is listed or sorted after Zoe <tag> on the first click or before it on the second, or the sort places T1 and T2 by the raw ids or by an empty name
