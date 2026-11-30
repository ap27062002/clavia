---
slice: slice.legal-template-list
kind: questions
made_by: make-decisions
date: 2026-11-29
skill_version: git:37cdd11a5 files:882d9a07
---

# Questions for the person: slice.legal-template-list

Ten one-way doors. Batch 1 holds the five that block most rows: the six templates stored today and what becomes of them, their owner, the old columns and the nine automations that read them, the screens still on the browser list, and the template object's open view. Batch 2 holds the list's server read, what a person who sees only the published version is shown, Use Template in the row menu, and where a person's column choice is stored. While nobody answers, none of these is built: each waits for its answer, and nothing runs on a default.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-template-list-old-columns-and-their-readers | 6 rows | keep live, kind, requestType and version beside the new columns, live in step with Published, until each reader moves in its own slice | wait |
| 1 | q.legal-template-list-owner-of-old-rows | 6 rows | the Legal-side person who made the row, else one Legal Admin you name, after the person who answers confirms the listed owners | wait |
| 1 | q.legal-template-list-old-stored-rows | 2 rows | move each of the six rows once, keeping its key, after a person confirms the listed result; a Published row gets one version row made by moved, with no published by | wait |
| 1 | q.legal-template-list-seed-screens | 2 rows | picker, template page and chat read the stored rows by key (live while old-columns keeps it, else status); the page's write controls hidden until slice.legal-template-version-publish | wait |
| 1 | q.legal-template-list-open-view-grant | 2 rows | keep the open view in this slice; close it in slice.legal-template-close-open-view once every reader has moved | wait |
| 2 | q.legal-template-list-which-read-serves-the-list | 1 row | a new gated read; List Templates stays as it is | wait |
| 2 | q.legal-template-list-what-a-published-only-viewer-sees | legal-template.share.k.published-only-viewer-sees-the-version | the last published version's values everywhere on the list | wait |
| 2 | q.legal-template-list-use-template-for-non-legal | legal-template.make-a-draft.k.use-template-in-the-row-menu-for-non-legal | no Use Template in the list's row menu for anyone, as the book stands since 2026-11-27 | wait |
| 2 | q.legal-template-list-column-choice-record | legal-template.update.k.the-column-choice-record | one row per person per list in a new per-person list settings object | wait |
| 3 | q.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty | 3 rows | the six stay stored with live turned off, outside the library; every old reader offers no template until Legal publishes one | wait |

## q.legal-template-list-old-columns-and-their-readers

```question
id: q.legal-template-list-old-columns-and-their-readers
slice: slice.legal-template-list
cases: [legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys, legal-template-version.publish.k.slack-request-type, legal-template.archive.k.request-card-names-an-archived-template, legal-template-version.publish.k.agent-list-templates-shape, legal-template.make-a-draft.k.request-form-hands-on-the-key, hp.old-columns-and-their-readers, hp.standard-pick-by-fixed-keys, hp.slack-types-a-request-from-request-type, hp.request-card-loses-an-archived-template, hp.agent-tool-row-shape, hp.screens-left-on-the-seed]
ask: Nine automations read the template object by its old columns (live, kind, requestType, version) and none of them is in the list's work. When the list's new columns (status, type, version rows) land, what happens to the old columns and to these readers?
options: [keep live, kind, requestType and version stored as they are beside the new columns, with live on exactly when the status is Published, so every reader works unchanged and offers what the list shows as Published; each reader moves to the status, the type and the version rows in a slice of its own (slice.intake-template-readers-read-status), every later writer of the status keeps live in step until then, and the old columns go only after the last reader moves | move all nine readers to the status, the type and the version rows in this slice and drop the old columns in the same release | drop the old columns in this slice and let each reader be fixed in its own slice, so the Slack form, the agent and the standard pick offer nothing until then]
recommended: keep live, kind, requestType and version stored as they are beside the new columns, with live on exactly when the status is Published, so every reader works unchanged and offers what the list shows as Published; each reader moves to the status, the type and the version rows in a slice of its own (slice.intake-template-readers-read-status), every later writer of the status keeps live in step until then, and the old columns go only after the last reader moves
default_if_no_answer: wait
reference: pm:request-2026-11-26-templates.md "is offered in Intake: the New Request form's"
reference_option: keep live, kind, requestType and version stored as they are beside the new columns, with live on exactly when the status is Published, so every reader works unchanged and offers what the list shows as Published; each reader moves to the status, the type and the version rows in a slice of its own (slice.intake-template-readers-read-status), every later writer of the status keeps live in step until then, and the old columns go only after the last reader moves
door: one-way
door_tests:
- stored data: yes, the old columns stay stored and must be written in step with the status, and the other options drop four stored columns
- people part way: yes, a person part way through the Slack form or a New Request form gets no template under the third option, and a Slack DPA request stops routing as Privacy if requestType goes
- deletes data: yes, the second and third options drop kind, requestType and version, whose old values cannot come back once dropped
- sends to real people: no, no option sends a new message; the Slack form shows its list only when a person opens it
- money: no, nothing is charged
- law or privacy: no, live, kind, requestType and version hold nothing about a person
- permissions: no, the same people may submit and pick a template under every option
blocks: [legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys, legal-template-version.publish.k.slack-request-type, legal-template.archive.k.request-card-names-an-archived-template, legal-template-version.publish.k.agent-list-templates-shape, legal-template.make-a-draft.k.request-form-hands-on-the-key]
who: Vinay Khatri
batch: 1
status: answered
answer: keep live, kind, requestType and version stored as they are beside the new columns, with live on exactly when the status is Published, so every reader works unchanged and offers what the list shows as Published; each reader moves to the status, the type and the version rows in a slice of its own (slice.intake-template-readers-read-status), every later writer of the status keeps live in step until then, and the old columns go only after the last reader moves (dec.2026-11-29.legal-template-list-old-columns-and-their-readers)
```

### 1. Restate the case
Trigger: the new status, type and version rows land on legal_template. Actor: the release. Result: what live, kind, requestType and version hold, and what nine readers read. Example: template mutual-nda is live; after the move its status is Published. Create Request (A1) still asks for live rows; if live is gone, A1 finds no mutual-nda and the first draft fails. Rows: legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys, legal-template-version.publish.k.slack-request-type, legal-template.archive.k.request-card-names-an-archived-template, legal-template-version.publish.k.agent-list-templates-shape, legal-template.make-a-draft.k.request-form-hands-on-the-key. Hard parts: hp.old-columns-and-their-readers, hp.standard-pick-by-fixed-keys, hp.slack-types-a-request-from-request-type, hp.request-card-loses-an-archived-template, hp.agent-tool-row-shape, hp.screens-left-on-the-seed.

### 2. Who is hurt, and how many
Every requester who submits through New Request, Slack or Submit with AI: unknown, count on the tenant. 6 stored templates. 9 automations. The Clavia agent's list_templates calls. Lawyers who receive Slack DPA and Non-renewal requests, which route by requestType.

### 3. What the reference product does
The PM says every published template is offered in Intake: pm:request-2026-11-26-templates.md "is offered in Intake: the New Request form's". The PM also replaced the live switch: pm:request-2026-11-26-templates.md "Draft / Published / Archived and versions replace the live switch". The two lines agree on the end state (offered = Published, no live switch) and say nothing about the order of the move. The first states the rule for offering; only the first option keeps it true on the day of the release, so it is the reference's option.

### 4. What our code does today
Six readers fetch only live rows: be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "properties_live". The standard pick: be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "if (pick && live.contains(pick))". Slack typing: be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json "s(tp.requestType) ?: guess". The book marks legal-template.f.live, legal-template.f.kind, legal-template.f.request-type and legal-template.f.version as removed (the target), but they are still stored and read (today.md t.07).

### 5. Options
1. Keep the four old columns beside the new ones, live in step with Published, and move each reader in slice.intake-template-readers-read-status; drop the old columns after the last reader moves (the reference's way on release day).
2. Move all nine readers in this slice and drop the old columns now.
3. Drop the old columns now and fix readers later.

### 6. Cost to people part way through
A requester with the New Request form or the Slack form open: option 1, she picks from the same templates; option 2, she picks from the same Published templates if all nine moves land together, and gets a broken pick if one lags; option 3, she gets an empty picker until her reader is fixed. A Slack DPA request in flight: option 1 still routes as Privacy; option 3 routes by a guess. A request card naming a template: same under 1 and 2, blank Our template under 3 once Archive exists.

### 7. Data shape and undo
Option 1 stores both the new and the old columns for a while, and every status writer keeps live in step: undo is easy, nothing is lost. Options 2 and 3 drop four columns: the kind and requestType values cannot come back once dropped, and a rollback of the readers would read nothing.

### 8. Law and privacy
n/a: live, kind, requestType and version are not personal data, so GDPR erase and storage rules do not reach them; no message is sent.

### 9. Pick and why
Option 1. It keeps the PM's rule that every Published template is offered, on the day of the release, and moves the nine readers where they can be tested one by one. Pre-mortem: three months on, a later writer (Archive, Restore, Publish) sets the status but forgets live, so an Archived template is still offered in Slack. Guard: a proof on every status writer that live equals status Published, and the old columns dropped only in the last reader's slice.

### 10. Proof that it works
Given the six stored templates moved, mutual-nda Published and one Draft template, and no reader changed
When a requester opens New Request, the Slack form and Submit with AI, and submits a Mutual NDA on our paper with no template picked
Then all three offer mutual-nda and not the Draft one, live is true exactly on the Published rows, and the request's first draft comes from the mutual-nda template

## q.legal-template-list-owner-of-old-rows

```question
id: q.legal-template-list-owner-of-old-rows
slice: slice.legal-template-list
cases: [legal-template.clone~legal-template.l.owner, legal-template.start-describing~legal-template.l.owner, legal-template.extract-build-and-reply~legal-template.l.owner, legal-template.upload-build-and-reply~legal-template.l.owner, legal-template-version.publish.k.old-stored-rows, legal-template-version.publish~legal-template-version.l.template, hp.old-stored-rows-have-none-of-the-new-columns]
ask: The six templates stored today have no owner, and the owner never changes once set. Who owns each of them when the owner column is added?
options: [the person the platform records as having made the row, when that person is on the Legal side of the app today (a Legal Admin, Senior or Junior); otherwise a Legal Admin you name, once; before the move writes an owner, it lists the six rows with the maker found and the owner each would get, and writes nothing until you, the person who answers this question, confirm that list | the person the platform records as having made the row, when that person is still a user of the tenant (S2's words), whatever side of the app they are on; otherwise a Legal Admin you name, once; the move lists the six rows and the owner each would get, and writes nothing until you confirm that list | one Legal Admin you name owns all six, with published by left empty | the stored templates are deleted and made again, so each gets the person who makes it]
recommended: the person the platform records as having made the row, when that person is on the Legal side of the app today (a Legal Admin, Senior or Junior); otherwise a Legal Admin you name, once; before the move writes an owner, it lists the six rows with the maker found and the owner each would get, and writes nothing until you, the person who answers this question, confirm that list
default_if_no_answer: wait
reference: pm:request-2026-11-26-templates.md "No one — the owner never changes"
reference_option: the person the platform records as having made the row, when that person is on the Legal side of the app today (a Legal Admin, Senior or Junior); otherwise a Legal Admin you name, once; before the move writes an owner, it lists the six rows with the maker found and the owner each would get, and writes nothing until you, the person who answers this question, confirm that list
door: one-way
door_tests:
- stored data: yes, the move writes an owner on six stored rows, and the owner can never be changed after; it writes no published by, since the moved version's published by stays empty as the person decided (dec.2026-11-29.legal-template-list-old-stored-rows)
- people part way: no, no one is part way through anything on these six templates; requests drafted from them keep their key
- deletes data: yes, the fourth option deletes the six stored templates
- sends to real people: no, no one is told they own a template
- money: no, nothing is charged
- law or privacy: yes, the owner is marked personal (legal-template.f.owner) and is written once for good on six stored rows
- permissions: yes, the owner may do on the template everything a Legal Admin may, so naming an owner gives that person rights
blocks: [legal-template.clone~legal-template.l.owner, legal-template.start-describing~legal-template.l.owner, legal-template.extract-build-and-reply~legal-template.l.owner, legal-template.upload-build-and-reply~legal-template.l.owner, legal-template-version.publish.k.old-stored-rows, legal-template-version.publish~legal-template-version.l.template]
who: Hitansh Chandra
batch: 1
status: answered
answer: none of them: no template should go live, and the list should be empty; none of the six templates stored today is moved into the new library or shown on the Templates list, so no owner is chosen for any of them, and no version row is made for them; every template on the list is one a person makes, who then owns it (dec.2026-11-29.legal-template-list-owner-of-old-rows)
```

### 1. Restate the case
Trigger: the owner column is added. Actor: the one-off move. Result: an owner on each of the six stored rows. The moved version's published by is not part of this question: the person already decided it stays empty (dec.2026-11-29.legal-template-list-old-stored-rows, pm:answers.md "with published by left empty"), so this question asks for the owner part only. Example: template dpa (T1) was made by the account B1. If B1 is a builder account, not a Legal user, B1 would own T1 for good and hold Legal Admin rights on it. Rows: legal-template.clone~legal-template.l.owner, legal-template.describe~legal-template.l.owner, legal-template.extract~legal-template.l.owner, legal-template.upload~legal-template.l.owner, legal-template-version.publish.k.old-stored-rows, legal-template-version.publish~legal-template-version.l.template. Hard part: hp.old-stored-rows-have-none-of-the-new-columns.

### 2. Who is hurt, and how many
6 stored templates. Their makers: unknown, count on the tenant (the rows were made for the Slack form, likely by the team building the app). Every Legal Admin, who sees the owner on the list's Owner column and filter.

### 3. What the reference product does
The PM says pm:request-2026-11-26-templates.md "No one — the owner never changes", and the book says the owner is the person who made the template (legal-template.f.owner). The PM says nothing about templates made before the owner existed. The rule that the owner never changes makes the first pick final, so the reference's way is to name the real maker once, and only a person the app treats as Legal.

### 4. What our code does today
The stored object has no owner field: be:entities/ENTITY_TYPE/legal_template_12.json "\"const\": \"order_form\"," and today.md t.08 (grepped for `owner\"`: none). The browser seed carries the owner as a name only: fe:clavia/data/templates.ts "owner: string". The book field is legal-template.f.owner and the version's published by is legal-template-version.f.published-by.

### 5. Options
1. The maker, when that person is on the Legal side today; else a Legal Admin you name, once; the move first lists the six makers and owners and writes nothing until you, the person who answers this question, confirm the list.
2. The maker, when that person is still a user of the tenant (S2's words), on whatever side; else a Legal Admin you name, once; the same confirm.
3. One Legal Admin you name owns all six, with published by left empty.
4. Delete the six and make them again.

In every option that moves the rows, the moved version's published by stays empty, as the person decided on q.legal-template-list-old-stored-rows; no option names anyone as its publisher.

### 6. Cost to people part way through
No one is part way through an action on these six. A request already drafted from one keeps its key and its document under every option. Under option 4 a requester picking one of them between the delete and the remake finds none.

### 7. Data shape and undo
Options 1 to 3 write an owner id on six rows, and none writes a published by (it stays empty, as decided). The owner never changes by the book, so a wrong owner can only be fixed by a one-off data move again. Option 4 deletes the six rows and their keys; requests that name those keys lose their template link, which cannot come back.

### 8. Law and privacy
GDPR: the owner is personal data (legal-template.f.owner is marked personal). Art. 5(1)(c) data minimisation favours naming a real maker over a stand-in; Art. 5(1)(d) accuracy: no option writes a history line saying a person published a version they never published, since published by stays empty. Art. 17 erase still reaches the owner id later as the book's erase rules say. Option 1 changes S2's words (option 2) from "still a user of the tenant" to "on the Legal side of the app today": a builder account or a Non-legal person would otherwise hold Legal Admin rights on a template for good. Option 3 names one Legal Admin as owner of templates they may not have written; that is accurate as an owner pick, since the owner is a role on the template, not a claim of authorship in its history.

### 9. Pick and why
Option 1, with the Legal-side test. It names the real maker where one exists and keeps owner rights inside the Legal team. Who confirms the list: q.legal-template-list-old-stored-rows was answered with "writes nothing until a person confirms that list", naming a person and no role, and the owners on that list are the ones this question picks. So the person who answers this question confirms the list, as the one who chose those owners; an agent never confirms it. Pre-mortem: three months on, all six owners turn out to be the named Legal Admin because every row was made by a builder account, and a Legal Senior who really wrote the NDA wording cannot publish it. Guard: the option's own first step lists the six makers and owners and waits for the person who answers this question to confirm, so the right Legal Admin is named before anything is written.

### 10. Proof that it works
Given six stored templates, T1 made by a Legal Senior who is on the Legal side, T2 made by a builder account, and the Legal Admin you named
When the move lists the six makers and owners, the person who answered this question confirms the list, and the move runs
Then nothing is written before that confirm, the list's Owner cell shows the Legal Senior on T1 and the named Legal Admin on T2, each Published template's moved version still has an empty published by and names no one as publisher, and a second run changes no owner

## q.legal-template-list-old-stored-rows

```question
id: q.legal-template-list-old-stored-rows
slice: slice.legal-template-list
cases: [legal-template-version.publish~legal-template-version.l.template, legal-template-version.publish.k.old-stored-rows, hp.old-stored-rows-have-none-of-the-new-columns, hp.version-cell-needs-version-rows]
ask: The six templates stored today hold a live switch, one of four old kinds, a request type and one overwritten version number, and none of the status, type, last updated and version rows the list needs. When the new columns land, what happens to the rows already stored? A version's history is its published by and published on, shown in Versions and on the version band (for example 'v3 · 5 Sep 2026 · Roger Bennett'); no one ever published a moved version, so what does that line say for it?
options: [each stored row is moved once and keeps its key: before it writes anything, the move lists the six rows with the status, type, owner and version each would get, and writes nothing until a person confirms that list; live on becomes Published and live off becomes Draft; the type comes from the key or the request type where it names one of the contract types (for example dpa to DPA, order-form to Order Form, non-renewal to Notice of Non-renewal), else Other, never from the old kind, whose four values (agreement, addendum, order form, letter) name no contract type but Order Form; language and jurisdiction stay blank; Last updated is the row's own last-changed time; a Published row gets one version row, put in use, numbered with its version number, made by moved (a third choice beside clavia and publish), made on and published on that same last-changed time, holding the row's own blocks as its wording, its fieldList as its fields and the moved type, language and jurisdiction as its details, with published by left empty, so Versions and the version band read 'v<n> · <date> · Moved from the old library' and name no one as its publisher, and the move writes no Activity line; since published on equals Last updated, legal-template.c.has-unpublished-changes reads no unpublished change; a Draft row gets no version row; the move checks before it writes, so a second run adds no second version row; live, kind, requestType and version stay as q.legal-template-list-old-columns-and-their-readers decides | each stored row is moved once and keeps its key, as above, but its version row is made by publish and published by the person q.legal-template-list-owner-of-old-rows picks as the template's owner, so Versions and the version band name that person as having published it | the stored rows are deleted and the library starts empty, with Legal making the templates again | the stored rows are left as they are, without the new columns, and the list shows none of them until someone sets them]
recommended: each stored row is moved once and keeps its key: before it writes anything, the move lists the six rows with the status, type, owner and version each would get, and writes nothing until a person confirms that list; live on becomes Published and live off becomes Draft; the type comes from the key or the request type where it names one of the contract types (for example dpa to DPA, order-form to Order Form, non-renewal to Notice of Non-renewal), else Other, never from the old kind, whose four values (agreement, addendum, order form, letter) name no contract type but Order Form; language and jurisdiction stay blank; Last updated is the row's own last-changed time; a Published row gets one version row, put in use, numbered with its version number, made by moved (a third choice beside clavia and publish), made on and published on that same last-changed time, holding the row's own blocks as its wording, its fieldList as its fields and the moved type, language and jurisdiction as its details, with published by left empty, so Versions and the version band read 'v<n> · <date> · Moved from the old library' and name no one as its publisher, and the move writes no Activity line; since published on equals Last updated, legal-template.c.has-unpublished-changes reads no unpublished change; a Draft row gets no version row; the move checks before it writes, so a second run adds no second version row; live, kind, requestType and version stay as q.legal-template-list-old-columns-and-their-readers decides
default_if_no_answer: wait
reference: pm:request-2026-11-26-templates.md "Draft / Published / Archived and versions replace the live switch"
reference_option: each stored row is moved once and keeps its key: before it writes anything, the move lists the six rows with the status, type, owner and version each would get, and writes nothing until a person confirms that list; live on becomes Published and live off becomes Draft; the type comes from the key or the request type where it names one of the contract types (for example dpa to DPA, order-form to Order Form, non-renewal to Notice of Non-renewal), else Other, never from the old kind, whose four values (agreement, addendum, order form, letter) name no contract type but Order Form; language and jurisdiction stay blank; Last updated is the row's own last-changed time; a Published row gets one version row, put in use, numbered with its version number, made by moved (a third choice beside clavia and publish), made on and published on that same last-changed time, holding the row's own blocks as its wording, its fieldList as its fields and the moved type, language and jurisdiction as its details, with published by left empty, so Versions and the version band read 'v<n> · <date> · Moved from the old library' and name no one as its publisher, and the move writes no Activity line; since published on equals Last updated, legal-template.c.has-unpublished-changes reads no unpublished change; a Draft row gets no version row; the move checks before it writes, so a second run adds no second version row; live, kind, requestType and version stay as q.legal-template-list-old-columns-and-their-readers decides
door: one-way
door_tests:
- stored data: yes, a one-off data move writes status, type and Last updated on six stored rows, adds a version row to each Published one, and the recommended option adds a third made by choice, moved
- people part way: no, every key stays, so a request form open during the move still hands on a key that finds its row, and live keeps its value
- deletes data: yes, the second option deletes the six stored templates
- sends to real people: no, the move sends nothing
- money: no, nothing is charged
- law or privacy: yes, the second option names a real person as having published a version they never published, a false history line about a person; published by is personal
- permissions: no, the move gives no one a right; the owner and its rights come from the owner question
blocks: [legal-template-version.publish~legal-template-version.l.template, legal-template-version.publish.k.old-stored-rows]
who: Vinay Khatri
batch: 1
status: answered
answer: each stored row is moved once and keeps its key: before it writes anything, the move lists the six rows with the status, type, owner and version each would get, and writes nothing until a person confirms that list; live on becomes Published and live off becomes Draft; the type comes from the key or the request type where it names one of the contract types (for example dpa to DPA, order-form to Order Form, non-renewal to Notice of Non-renewal), else Other, never from the old kind, whose four values (agreement, addendum, order form, letter) name no contract type but Order Form; language and jurisdiction stay blank; Last updated is the row's own last-changed time; a Published row gets one version row, put in use, numbered with its version number, made by moved (a third choice beside clavia and publish), made on and published on that same last-changed time, holding the row's own blocks as its wording, its fieldList as its fields and the moved type, language and jurisdiction as its details, with published by left empty, so Versions and the version band read 'v<n> · <date> · Moved from the old library' and name no one as its publisher, and the move writes no Activity line; since published on equals Last updated, legal-template.c.has-unpublished-changes reads no unpublished change; a Draft row gets no version row; the move checks before it writes, so a second run adds no second version row; live, kind, requestType and version stay as q.legal-template-list-old-columns-and-their-readers decides (dec.2026-11-29.legal-template-list-old-stored-rows)
```

### 1. Restate the case
Trigger: the release adds status, type, language, jurisdiction, Last updated and version rows. Actor: a one-off move. Result: each of the six stored rows carries the new columns. Example: dpa (T1) is live with version 3. After the move T1 is Published, type DPA, Last updated its own last-changed time, with one version row v3 in use, published on that time. order-form-x (T2), live off, becomes a Draft with no version row. Rows: legal-template-version.publish~legal-template-version.l.template, legal-template-version.publish.k.old-stored-rows. Hard parts: hp.old-stored-rows-have-none-of-the-new-columns, hp.version-cell-needs-version-rows.

### 2. Who is hurt, and how many
Six stored templates (legal_template v12). Every person who opens the list: unknown, count on the tenant. Every requester who drafts from one of them through Intake.

### 3. What the reference product does
pm:request-2026-11-26-templates.md "Draft / Published / Archived and versions replace the live switch". The PM gives the end shape: three statuses and versions in place of the switch. It does not name a move for rows already stored. Mapping live on to Published and off to Draft is the one reading of "replace" that keeps every row and what Intake offers, so it is the reference's option.

### 4. What our code does today
The object has no status: be:entities/ENTITY_TYPE/legal_template_12.json "\"title\": \"Live\"," (today.md t.07). It keeps one overwritten number: be:entities/ENTITY_TYPE/legal_template_12.json "\"title\": \"Version\"," (t.10). The book wants legal-template.f.status and version rows of their own (dec.2026-11-29.a-template-version-is-its-own-row).

### 5. Options
1. Move each row once, keep its key, map live to status, type from key or requestType (else Other), one version row per Published row made by moved with published by empty, its band reading 'Moved from the old library'; the move first lists the six rows with what each would get and waits for a person to confirm; it is safe to run twice.
2. The same move, but the version is made by publish and published by the owner (S2's words).
3. Delete the six rows and start empty.
4. Leave the rows without the new columns; the list hides them.

### 6. Cost to people part way through
A requester with a form open: option 1, the same templates stay offered by key and live; option 2, the same; option 3, her pick finds no row and the first draft fails; option 4, Intake still works on live, but the list shows nothing. A request already drafted from T1 keeps its document under every option.

### 7. Data shape and undo
Options 1 and 2 add values and version rows and rewrite no old value; undo is deleting the new columns' values and the added version rows, with no loss. A second run checks before it writes. Option 1 also adds moved as a third value of legal-template-version.f.made-by, which every reader of made by must know. Option 3 deletes six rows and their wording: it cannot come back. Option 4 stores nothing, but the list's Version cell and Clone have no version row to read.

### 8. Law and privacy
GDPR Art. 5(1)(d) accuracy: personal data must be accurate, and option 2 writes a person id into a history line that says they published a version they never published. Option 1 leaves published by empty, so the moved version holds no personal data. The wording and fields hold no personal data.

### 9. Pick and why
Option 1. It keeps every key that requests and the six readers use, gives the list every column it reads, and names no one as having published what they never published (the reviewer's rv1.08; S2's words are option 2). Pre-mortem: three months on, a moved Published template shows "Unpublished changes" because Last updated was set a second after published on. Guard: the option writes both from the one last-changed time, and the proof checks it. Second risk: the type mapping puts most rows in Other; guard: the option's own first step lists each row's mapped type and waits for a person to confirm it.

### 10. Proof that it works
Given the six stored templates, dpa live with version 3 and one template with live off
When the move lists the six rows, a person confirms the list, and the move runs twice
Then nothing is written before the confirm, every template shows in the list with its key unchanged, dpa as Published type DPA with exactly one version row v3 in use, made by moved, published by empty, its band reading 'v3 · <date> · Moved from the old library', whose published on equals its Last updated and no unpublished change, the live-off one as a Draft with no version row, and no second version row exists

## q.legal-template-list-seed-screens

```question
id: q.legal-template-list-seed-screens
slice: slice.legal-template-list
cases: [legal-template.make-a-draft.k.request-form-hands-on-the-key, canvas.open-template.k.page-and-chat-find-the-stored-row, hp.screens-left-on-the-seed]
ask: The New Request picker, the template page and Clavia's chat find templates in the browser's built-in list, and the template page writes what it finds (Publish sets live, edits, use counts). Once the list reads the stored templates, what do these three screens read and write after this slice?
options: [the picker, the template page and Clavia's chat read the stored templates in this slice, each by the template's key, never a record id or a browser id; the picker offers the rows whose live is on, which holds only while q.legal-template-list-old-columns-and-their-readers keeps live in step with Published (its first option), and under its other options the picker offers the rows whose status is Published instead; the template page only shows the stored row, and its Publish, edit and use controls are hidden until slice.legal-template-version-publish and the slices that build the edits bring them back, so nothing in this slice writes a stored template from the page | move the three screens to the stored templates, the page's writes included, so its Publish writes live and the status together on the stored row | the list reads the stored templates, and the page, the picker and the chat keep the browser list until their own slices, the list's row opening the page by the key, which the browser list also uses as its id for the six stored templates]
recommended: the picker, the template page and Clavia's chat read the stored templates in this slice, each by the template's key, never a record id or a browser id; the picker offers the rows whose live is on, which holds only while q.legal-template-list-old-columns-and-their-readers keeps live in step with Published (its first option), and under its other options the picker offers the rows whose status is Published instead; the template page only shows the stored row, and its Publish, edit and use controls are hidden until slice.legal-template-version-publish and the slices that build the edits bring them back, so nothing in this slice writes a stored template from the page
default_if_no_answer: wait
reference: pm:request-2026-11-26-templates.md "or Enter on a focused row opens the template page"
reference_option: the picker, the template page and Clavia's chat read the stored templates in this slice, each by the template's key, never a record id or a browser id; the picker offers the rows whose live is on, which holds only while q.legal-template-list-old-columns-and-their-readers keeps live in step with Published (its first option), and under its other options the picker offers the rows whose status is Published instead; the template page only shows the stored row, and its Publish, edit and use controls are hidden until slice.legal-template-version-publish and the slices that build the edits bring them back, so nothing in this slice writes a stored template from the page
door: one-way
door_tests:
- stored data: yes, the second option writes live and the status on stored rows from the page, which six automations read
- people part way: yes, a person with a template made or copied in the browser list loses it from every screen once they read stored rows, and a request form open on a browser id stops finding it
- deletes data: no, the browser list is sample data held in the browser, not stored rows; nothing stored is removed
- sends to real people: no, no screen sends a message
- money: no, nothing is charged
- law or privacy: no, the screens read template wording and keys, nothing about a person beyond the owner the list already shows
- permissions: yes, hiding the page's Publish and edit controls takes from the owner and Legal Admins, for now, controls the book gives them
blocks: [legal-template.make-a-draft.k.request-form-hands-on-the-key, canvas.open-template.k.page-and-chat-find-the-stored-row]
who: Vinay Khatri
batch: 1
status: answered
answer: the picker, the template page and Clavia's chat read the stored templates in this slice, each by the template's key, never a record id or a browser id; the picker offers the rows whose live is on, which holds only while q.legal-template-list-old-columns-and-their-readers keeps live in step with Published (its first option), and under its other options the picker offers the rows whose status is Published instead; the template page only shows the stored row, and its Publish, edit and use controls are hidden until slice.legal-template-version-publish and the slices that build the edits bring them back, so nothing in this slice writes a stored template from the page (dec.2026-11-29.legal-template-list-seed-screens)
```

### 1. Restate the case
Trigger: a list row is opened, or a requester picks a template in New Request, or Clavia's chat opens a template. Actor: Ana, a Legal Junior, and Ben, a requester. Result: each screen finds the stored row. Example: Ana clicks the dpa row; the page looks up /templates/dpa in the browser list. Ben picks dpa in New Request; the picker hands on its id as the key. Rows: legal-template.make-a-draft.k.request-form-hands-on-the-key, canvas.open-template.k.page-and-chat-find-the-stored-row. Hard part: hp.screens-left-on-the-seed.

### 2. Who is hurt, and how many
Every person who opens a template from the list, every requester using New Request, every Clavia chat that opens a template: unknown, count on the tenant. Templates made or copied in a browser today: in that browser only, never stored; 6 stored templates are what the screens will read.

### 3. What the reference product does
pm:request-2026-11-26-templates.md "or Enter on a focused row opens the template page". The PM also says every published template is offered in the New Request form's "Our templates". So a list row opens its own template, and the picker offers what is Published: both screens read the same templates the list reads. The PM is silent on the page's write controls during a partial build. The reference's option is the one where all three read the stored rows.

### 4. What our code does today
The picker hands on the browser id: fe:clavia/intake/RequestForm.tsx "templateKey: t.id, whose: 'clavia'". The page finds the browser row: fe:clavia/templates/TemplatePage.tsx "s.templates.find((x) => x.id === templateId)". Book: legal-template.conflict.screens-read-another-store (today.md o.01).

### 5. Options
1. All three read the stored rows by key; the picker offers live rows while the old-columns question keeps live in step (its first option), else rows whose status is Published; the page shows only, its write controls hidden until slice.legal-template-version-publish and the edit slices.
2. All three move, the page's writes included.
3. Only the list moves; the three keep the browser list, opened by key.

### 6. Cost to people part way through
Ben with New Request open during the release: option 1, after reload he sees the stored Published templates; a template he made in the browser is gone. Option 3, he keeps the browser list, and a browser-made pick still fails its first draft as today. Ana on a template page: option 1, she sees the stored wording but no Publish; option 2, her Publish writes live, which Slack and Intake read at once.

### 7. Data shape and undo
Option 1 writes nothing stored from the screens; undo is a frontend revert. Option 2 lets the page write live and the status, before the Publish slice builds versions; those writes reach six automations and are not undone by reverting the screen. Option 3 writes nothing new, but a list row for a template made after this slice opens a page that finds nothing.

### 8. Law and privacy
n/a: the three screens read template wording, keys and the owner the list already shows; GDPR adds no duty beyond the list's own.

### 9. Pick and why
Option 1. A row opens its own template, the picker hands on a key that Legal Document Add finds, and no screen writes the store before the slice that builds Publish. Pre-mortem: three months on, the hidden Publish is still hidden because its slice slipped, and Legal cannot publish at all. Guard: the option ties the hidden controls to slice.legal-template-version-publish by name, so the plan carries that slice; no new screen text is added. Second risk: the old-columns question drops live and the picker offers nothing; guard: the option says the picker then reads the status.

### 10. Proof that it works
Given the six stored templates moved, dpa Published, and a template made in the browser list before the change
When Ana opens dpa from the list and Ben picks dpa in New Request and submits
Then the template page shows the stored dpa wording with no Publish or edit control, Ben's request gets its first draft from the dpa template with templateKey dpa, and the browser-made template shows on no screen

## q.legal-template-list-open-view-grant

```question
id: q.legal-template-list-open-view-grant
slice: slice.legal-template-list
cases: [legal-template.share~legal-template.l.shared-with, legal-template.share.k.runs-still-read-after-the-grant-narrows, hp.open-view-grant-and-runs]
ask: The stored template object lets every signed-in person view every row, drafts included, while the list's read applies who may see each template. Closing that open view would also narrow what the runs a Non-legal person starts can read (Legal Document Add from Create Request, Update Draft, Show Request). Should this slice close the object's open view, and how do those runs keep reading?
options: [close the open view on the template object in this slice, so a read sent straight to it shows a person only what legal-template.c.may-see lets them see, and let the template reads inside runs a Non-legal person starts (Legal Document Add from Create Request, Update Draft, Show Request) run as the app, skipping the permission filter for that read only, so her own submit still drafts from a Published template | close the open view in this slice and give those runs nothing special, accepting that a run started by a person who may not see a template reads nothing of it | keep the open view as Intake does, with only the list's read applying the test, and close it in slice.legal-template-close-open-view once every reader has moved to a gated read (findings F-2026-11-29-418796)]
recommended: keep the open view as Intake does, with only the list's read applying the test, and close it in slice.legal-template-close-open-view once every reader has moved to a gated read (findings F-2026-11-29-418796)
default_if_no_answer: wait
reference: pm:answers.md "In two steps: the automations ship first, the role change follows"
reference_option: keep the open view as Intake does, with only the list's read applying the test, and close it in slice.legal-template-close-open-view once every reader has moved to a gated read (findings F-2026-11-29-418796)
door: one-way
door_tests:
- stored data: no, the grant is the object's setup, not its rows; no row is rewritten under any option
- people part way: yes, a requester whose submit is running when the view closes gets no template under the second option
- deletes data: no, nothing is removed
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: yes, while the view stays open any signed-in person can read a draft's owner and share list, which the book marks personal
- permissions: yes, closing the view changes who may read the object, and letting runs skip the permission filter widens what they read
blocks: [legal-template.share~legal-template.l.shared-with, legal-template.share.k.runs-still-read-after-the-grant-narrows]
who: Vinay Khatri
batch: 1
status: answered
answer: keep the open view as Intake does, with only the list's read applying the test, and close it in slice.legal-template-close-open-view once every reader has moved to a gated read (dec.2026-11-29.legal-template-list-open-view-grant)
```

### 1. Restate the case
Trigger: the list's gated read ships. Actor: Ben, a Non-legal person, and the runs he starts. Result: whether a read sent straight to legal_template still returns every draft. Example: Ben sends a hand-made read to the object and gets draft D1, which only its owner, Legal Admins and its share list may see. If the view is closed, Ben's own Create Request run (R1) reads templates as Ben and may find none. Rows: legal-template.share~legal-template.l.shared-with, legal-template.share.k.runs-still-read-after-the-grant-narrows. Hard part: hp.open-view-grant-and-runs.

### 2. Who is hurt, and how many
Every signed-in person can read every draft today: unknown, count on the tenant. Every requester whose submit, chat draft or request card reads templates: unknown, count on the tenant. 3 automations read templates inside Non-legal runs (Legal Document Add, Update Draft, Show Request).

### 3. What the reference product does
The PM's rule for the legal objects: pm:answers.md "In two steps: the automations ship first, the role change follows" (q.legal-request-read-boundary-mechanism-is-the-platforms-call), carried to the Repository in pm:answers.md "every read and write goes through a gated automation, and the objects are taken off Non-legal roles". The rule is two steps: gated reads first, the object's grant after. This slice ships one gated read and leaves three readers on the object, so the reference's way is the third option.

### 4. What our code does today
The one grant is View to everyone signed in: be:entities/ENTITY_TYPE/legal_template_12.json "\"principalType\": \"GLOBAL\"" (today.md t.11). The object does not skip the permission filter: be:entities/ENTITY_TYPE/legal_template_12.json "skipPermissionsFilter". Book: legal-template.c.may-see.

### 5. Options
1. Close the view now; the three runs read as the app for that read only (S2's recommended).
2. Close the view now with nothing special for runs.
3. Keep the open view, as Intake's request object still does; close it in slice.legal-template-close-open-view once every reader goes through a gated read (the reference's way).

### 6. Cost to people part way through
Ben mid-submit when the release lands: option 1, his run reads as the app and drafts from a Published template; option 2, his run finds no template and the first draft fails; option 3, nothing changes for him. A person who reads drafts by hand today keeps that until the later slice under option 3.

### 7. Data shape and undo
No row changes under any option; the grant is the object's setup and can be put back. Option 1 changes three automations outside this slice's work; undoing them means redeploying the old versions on QA and UAT (UAT imports can revert QA-only fixes). Option 3 changes nothing on the object.

### 8. Law and privacy
GDPR Art. 32 (security of processing): the open view lets any signed-in person read a draft's owner id and share list, which are personal. The exposure exists today (t.11) and option 3 does not widen it; options 1 and 2 close it now. Template wording itself holds no personal data.

### 9. Pick and why
Option 3, which differs from S2's recommended. Reason: the PM's standing rule for every legal object is two steps, automations first and the role change after, and Intake's request object is still open the same way. Closing it now changes three automations that are not in this slice's work, and a run that reads as the app skips every row test, which no PM answer asked for. Pre-mortem: three months on, the later slice never comes and a Non-legal person reads a draft by hand. Guard: the option names the closing slice, slice.legal-template-close-open-view, to come after slice.intake-template-readers-read-status, and the findings line F-2026-11-29-418796 in prd-work/findings/part-3-templates.md records it, so it is not lost.

### 10. Proof that it works
Given a Draft template D1 owned by a Legal Junior and shared with no one, and a Published template P1
When Ben, a Non-legal person, opens the Templates list and then submits a request on our paper picking P1
Then the list shows P1 and not D1, its counts leave D1 out, and Ben's request gets its first draft from P1

## q.legal-template-list-which-read-serves-the-list

```question
id: q.legal-template-list-which-read-serves-the-list
slice: slice.legal-template-list
cases: [legal-template-version.publish.k.agent-list-templates-shape, hp.agent-tool-row-shape]
ask: The list needs a server read that applies who may see each template, with filters, search, sort, paging and counts. Legal Intake / List Templates is the one template read today, called by the Slack form and the Clavia agent's list_templates. Is the list's read a new gated automation, or a new version of List Templates?
options: [a new gated read for the list, as Intake's List Requests (gated) is; Legal Intake / List Templates, the Slack form and the agent's list_templates stay exactly as they are | a new version of Legal Intake / List Templates that serves the list, the Slack form and the agent, which changes the row shape all three read]
recommended: a new gated read for the list, as Intake's List Requests (gated) is; Legal Intake / List Templates, the Slack form and the agent's list_templates stay exactly as they are
default_if_no_answer: wait
reference: pm:answers.md "every read of a request, its thread, its documents and its comments goes through a gated Legal Intake automation"
reference_option: a new gated read for the list, as Intake's List Requests (gated) is; Legal Intake / List Templates, the Slack form and the agent's list_templates stay exactly as they are
door: one-way
door_tests:
- stored data: no, neither option writes a stored row; both only read
- people part way: yes, under the second option a Clavia chat or Slack form open during the release gets the new row shape mid-use
- deletes data: no, nothing is removed
- sends to real people: no, nothing is sent
- money: no, nothing is charged
- law or privacy: no, both reads return template wording and keys; the owner the list shows is read only by the new read
- permissions: yes, the second option puts the may-see test on the read the Slack form and the agent use, which changes which templates they offer to whom
blocks: [legal-template-version.publish.k.agent-list-templates-shape]
who: Vinay Khatri
batch: 2
status: answered
answer: a new gated read for the list, as Intake's List Requests (gated) is; Legal Intake / List Templates, the Slack form and the agent's list_templates stay exactly as they are (dec.2026-11-29.legal-template-list-which-read-serves-the-list)
```

### 1. Restate the case
Trigger: the list loads. Actor: Ana, a Legal Junior. Result: one server read returns the rows she may see, filtered, sorted, paged and counted. Example: if List Templates (A1) is changed to serve Ana's list, the Slack form (S1) and the agent's list_templates (G1) get A1's new row shape and its may-see test. Row: legal-template-version.publish.k.agent-list-templates-shape. Hard part: hp.agent-tool-row-shape.

### 2. Who is hurt, and how many
Every person who opens the list; every Slack form user; every Clavia chat that calls list_templates: unknown, count on the tenant. 1 automation today (List Templates) with 2 callers (the Slack form and list_templates).

### 3. What the reference product does
pm:answers.md "every read of a request, its thread, its documents and its comments goes through a gated Legal Intake automation". The PM's rule is one gated read per screen that tests the signed-in person at the server, as Intake's List Requests (gated) does. That is the first option.

### 4. What our code does today
List Templates returns the old row shape: be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "kind: str(p.kind), version: p.version, requestType: str(p.requestType)". Nothing in app/src reads templates for the list: fe:data/gatedReads.ts "requests: LEGAL_INTAKE_LIST_REQUESTS_GATED," (today.md t.03, o.02). Book: legal-template.r.the-list-loads-as-the-intake-list-does.

### 5. Options
1. A new gated read for the list; List Templates, the Slack form and the agent stay as they are.
2. A new version of List Templates for all three callers.

### 6. Cost to people part way through
A requester in the Slack form or a Clavia chat during the release: option 1, nothing changes for them; option 2, their next list_templates call returns a new shape, and the agent may name blank kinds or versions mid-chat.

### 7. Data shape and undo
Neither option stores anything. Option 1 is undone by taking the new read away. Option 2 changes a deployed automation three callers read; rolling back means redeploying the old version, and UAT changeset imports can revert a QA-only change.

### 8. Law and privacy
n/a: both reads return template wording and keys; GDPR adds no duty beyond the list's may-see test, which the new read applies.

### 9. Pick and why
Option 1. It follows the PM's gated-read rule and leaves the Slack form and the agent untouched. Pre-mortem: three months on, the two reads drift: the list shows a template as Published that Slack does not offer. Guard: both read the same live-in-step status (q.legal-template-list-old-columns-and-their-readers), and List Templates moves to the status in slice.intake-template-readers-read-status. S2 wrote this question as two-way in cases.md section 8 (default the recommended option); the lead and list_open.py mark it one-way, so it stays one-way here with default wait.

### 10. Proof that it works
Given 30 templates the person may see and 5 drafts she may not, and the agent's list_templates output saved before the change
When she opens the Templates list and a Clavia chat calls list_templates
Then the list shows the 30 with counts that match, and list_templates returns the same templates with the same fields as before the change

## q.legal-template-list-what-a-published-only-viewer-sees

```question
id: q.legal-template-list-what-a-published-only-viewer-sees
slice: slice.legal-template-list
cases: [legal-template.share.k.published-only-viewer-sees-the-version, hp.published-only-viewers-see-draft-details]
ask: A Published template whose draft was changed after Publish holds the draft's name, type, language, jurisdiction and fields on its row, while its last published version holds the published ones. On the list, what does a person who may see only the published version get in the Name, Type, Language, Jurisdiction and Fields cells, and in what search, the filters, the group headings and their counts match?
options: [the last published version's values everywhere on the list, in every cell, search, filter, group and count, so no unpublished detail reaches them | the template row's current values, the same for everyone who may see the row, even when they are not yet published | the published values in the cells, but search, filters, groups and counts on the row's current values]
recommended: the last published version's values everywhere on the list, in every cell, search, filter, group and count, so no unpublished detail reaches them
default_if_no_answer: wait
reference: pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version."
reference_option: the last published version's values everywhere on the list, in every cell, search, filter, group and count, so no unpublished detail reaches them
door: one-way
door_tests:
- stored data: no, the version rows already hold the details (dec.2026-11-27.a-version-holds-the-details-too); the pick reads them, it stores nothing new
- people part way: no, no run or queue holds a list view; a person who opens the list after release sees the published values
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the other options show unpublished, private draft details to people the book does not let see the draft; that is a who-sees-what call for the PM
- permissions: yes, it decides what a person who may see only the published version may read on the list, beyond the Version detail the book covers today
blocks: [legal-template.share.k.published-only-viewer-sees-the-version]
who: Hitansh Chandra
batch: 2
status: answered
answer: the last published version's values everywhere on the list, in every cell, search, filter, group and count, so no unpublished detail reaches them (dec.2026-11-29.legal-template-list-what-a-published-only-viewer-sees)
```

### 1. Restate the case
Trigger: Priya, a Non-legal person, opens Templates. Template T1 was published as "Mutual NDA", type NDA, language English, 4 fields; Roger, its owner, then renamed the draft "Mutual NDA (UK)", set its jurisdiction to England and added a field, and has not published again. Actor: Priya, who may not see the draft (legal-template.c.may-see-the-draft). Result: what her row for T1 shows and what her search, filters, groups and counts match. Row: legal-template.share.k.published-only-viewer-sees-the-version. Hard part: hp.published-only-viewers-see-draft-details.

### 2. Who is hurt, and how many
Every person who is not the owner, a Legal Admin or on the share list, on every Published template with unpublished changes: all Non-legal people and every Legal Senior or Junior not shared on it. Count: unknown, count on the tenant; today no stored template has a status (today.md t.07), so it starts at 0 and grows with every edit after Publish.

### 3. What the reference product does
The PM team is the reference. For Download: pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version." For drafting from a template: pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes." And Hitansh Chandra decided a version holds the details too (dec.2026-11-27.a-version-holds-the-details-too). The book states this for the Version detail only (legal-template.r.the-version-detail); no PM line names the list's cells, search or counts. The quotes point the same way: everyone else gets the published version. Note: the PM's line names Editors, while the book's legal-template.c.may-see-the-draft also lets Commenters read the draft; the question keeps the book's condition.

### 4. What our code does today
The list reads the browser seed, with one set of values per template for everyone (today.md t.01, t.12: fe:clavia/data/templateStore.ts "templates: SEED_TEMPLATES,"). There are no version rows (t.10). legal-template.r.the-version-detail (decided) covers only Details' Version row.

### 5. Options
- The last published version's values everywhere on the list: matches the PM's Download and Intake lines; the server must read cells, search, filters, groups and counts from the last published version for these people.
- The row's current values for everyone: simplest; unpublished names and details reach people who may not see the draft.
- Published values in cells, current values in search and counts: a person could find a template by a name they cannot see, and counts would not match the rows.

### 6. Cost to people part way through
Nobody is part way through a list view. A person who has a filter ticked at release (for example Jurisdiction: England) may see T1 drop out under the first option, since the published version has no jurisdiction set.

### 7. Data shape and undo
No new stored shape under any option: the version rows hold the details already. Going back is a change to the list read, with no loss. The door is one-way for who sees what, not for data.

### 8. Law and privacy
GDPR Art. 5(1)(f) (confidentiality) and the book's legal-template.c.may-see-the-draft: an unpublished draft is confidential to its owner, Legal Admins and share list. Under the second and third options its details reach others.

### 9. Pick and why
Recommended: the last published version's values everywhere, the PM's own line for Download and Intake, so the list never shows what the book hides elsewhere. Pre-mortem: it is 3 months later and a lawyer shared on nothing reports that a template "has the wrong name" on the list after it was renamed; guard: the Version cell already reads "v4" for them, and the proof row shows both people side by side.

### 10. Proof that it works
Given template T1 "<tag> Mutual NDA" is Published as v1 with type NDA, then its owner actor.lawyer renames the draft "<tag> Mutual NDA (UK)" and sets Jurisdiction England without publishing
When actor.requester (Non-legal, not on the share list) opens Templates, searches for "(UK)", groups by Jurisdiction, and then clears the search
Then the search finds no T1, T1's row reads "<tag> Mutual NDA" with no jurisdiction and sits under the None heading, and the England heading's count does not include T1; while actor.lawyer sees "<tag> Mutual NDA (UK)" under England

## q.legal-template-list-use-template-for-non-legal

```question
id: q.legal-template-list-use-template-for-non-legal
slice: slice.legal-template-list
cases: [legal-template.make-a-draft.k.use-template-in-the-row-menu-for-non-legal, hp.use-template-for-non-legal]
ask: The request's role table gives Use Template to everyone who can see a published template, but since 27 Nov Use Template is the Intake part's and the book shows it in the Templates row menu to no one. Should the list's row ⋯ menu offer Use Template, and to whom?
options: [no Use Template in the list's row menu for anyone, as the book stands since 2026-11-27: a document is drafted from a template only through Intake | yes, Use Template shows to everyone who may see a Published template, Non-legal people included, as the request's role table says | yes, but to Legal roles only; a Non-legal person drafts from a template only through a request]
recommended: no Use Template in the list's row menu for anyone, as the book stands since 2026-11-27: a document is drafted from a template only through Intake
default_if_no_answer: wait
reference: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD"
reference_option: no Use Template in the list's row menu for anyone, as the book stands since 2026-11-27: a document is drafted from a template only through Intake
door: one-way
door_tests:
- stored data: no, a menu item is drawn or not; nothing is stored
- people part way: no, nobody is part way through a row menu
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the menu names no person and shows no draft
- permissions: yes, it decides who may start drafting a document from a template on the list, a right the request's role table gives everyone and the book today gives no one there
blocks: [legal-template.make-a-draft.k.use-template-in-the-row-menu-for-non-legal]
who: Hitansh Chandra
batch: 2
status: answered
answer: no Use Template in the list's row menu for anyone, as the book stands since 2026-11-27: a document is drafted from a template only through Intake (dec.2026-11-29.legal-template-list-use-template-for-non-legal)
```

### 1. Restate the case
Trigger: Priya, a Non-legal person, opens the ⋯ menu on the Published template "Mutual NDA". Actor: Priya. Result: whether Use Template is in her menu. Row: legal-template.make-a-draft.k.use-template-in-the-row-menu-for-non-legal. Hard part: hp.use-template-for-non-legal. Finding F-2026-11-29-685926 found the book's example (Open and Download only for a Non-legal person) and the screen row disagree.

### 2. Who is hurt, and how many
Every Non-legal person who opens a Published template's row menu, and under the third option every Legal role too: all signed-in people, count on the tenant.

### 3. What the reference product does
The PM team is the reference, and two PM lines pull apart. The request's role table: pm:request-2026-11-26-templates.md "Everyone who can see a published template" (for Use Template), with the row menu pm:request-2026-11-26-templates.md "**Use Template** — Published templates only (section 12)." Then Hitansh Chandra, 27 Nov: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". The later line states the rule the book follows now: legal-template.make-a-draft is removed, screen.templates-list.row-use-template reads "gone: no one sees it", and feat.templates-list.scope.row-menu lists Open, Share, Clone, Download, Archive or Restore and Delete only. It does not say whether the list should still link to Intake's way of drafting, so this goes to the PM.

### 4. What our code does today
The row menu offers Use Template, Edit, Duplicate and Delete to everyone (today.md t.22: fe:clavia/templates/TemplatesListScreen.tsx "{ label: 'Duplicate', onSelect: (row) => duplicate(row.id) },"). The book says no one sees Use Template there (screen.templates-list.row-use-template, legal-template.make-a-draft status removed).

### 5. Options
- No Use Template in the list's menu for anyone: the book as it stands; the example (Open and Download for Non-legal) is right as written.
- Use Template for everyone who may see a Published template: the request's role table; needs a target for the item, which the book no longer has in Templates.
- Use Template for Legal roles only: a split the PM never asked for.

### 6. Cost to people part way through
Nobody is part way through a menu. Today's code offers Use Template to everyone; under the first option it goes away from the list, and people draft through Intake's request form as the book says.

### 7. Data shape and undo
Nothing is stored under any option. Showing or hiding an item is a code change with no loss. One-way only because it is a who-may call.

### 8. Law and privacy
n/a: a menu item on a Published template, which everyone may see (legal-template.r.a-published-template-is-seen-by-everyone); no personal data and no message.

### 9. Pick and why
Recommended: no Use Template on the list for anyone, since it follows the PM's latest word and the book's removed action, and needs no target the book does not have. Pre-mortem: it is 3 months later and requesters say they cannot find how to draft from a template they see; guard: the PM can bring the item back with the second option, pointing it at Intake's form, as its own change.

### 10. Proof that it works
Given template T1 "<tag> Mutual NDA" is Published
When actor.requester, then actor.lawyer, then actor.legal-admin each open T1's row ⋯ menu on Templates
Then none of the three menus shows Use Template; actor.requester's menu shows Open and Download only

## q.legal-template-list-column-choice-record

```question
id: q.legal-template-list-column-choice-record
slice: slice.legal-template-list
cases: [legal-template.update.k.the-column-choice-record, hp.column-choice-has-no-record]
ask: The column choice is kept on the server, per person, so it follows the person to another device (answered in q.legal-template-where-a-persons-choices-are-kept). No stored object or field holds it yet. Where is it stored, and in what shape?
options: [one row per person per list in a new per-person list settings object, holding the person's platform user id, the list's name and its shown columns in order; a column the list no longer has is dropped when read, no row means the default columns, Reset to default removes the row, and the row is erased with the person | a new field on the person's profile row ai_agent_user_setting, keyed by list name, which is the enterprise chat app's own record | a field holding every person's choice, keyed by person, on the company's one Intake settings row]
recommended: one row per person per list in a new per-person list settings object, holding the person's platform user id, the list's name and its shown columns in order; a column the list no longer has is dropped when read, no row means the default columns, Reset to default removes the row, and the row is erased with the person
default_if_no_answer: wait
reference: silent: where and in what shape a person's list column choice is stored; the PM said only where it lives, pm:answers.md "on the server, per person, so they follow the person"
read:
- pm:answers.md
- pm:request-2026-11-26-templates.md
- pm:request-2026-11-02-intake-column-sort.md
- pm:request-2026-11-16-settings-general.md
searched: [column choice, columns, per person, follow the person, Reset to default, one row per person]
reference_option: none
door: one-way
door_tests:
- stored data: yes, every option adds a new stored object or field and its shape
- people part way: no, nobody has a choice stored today (today.md t.16: the columns are fixed); every person starts on the default columns
- deletes data: no, nothing stored today is removed; Reset to default removing a person's own row is part of the new shape
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the row is keyed by a person's platform user id, so it is personal data that must be erased with the person (GDPR Art. 17); the second option writes it into another app's record
- permissions: yes, who may read and write the row must be the person alone, a new grant on a new object
blocks: [legal-template.update.k.the-column-choice-record]
who: Vinay Khatri
batch: 2
status: answered
answer: one row per person per list in a new per-person list settings object, holding the person's platform user id, the list's name and its shown columns in order; a column the list no longer has is dropped when read, no row means the default columns, Reset to default removes the row, and the row is erased with the person (dec.2026-11-29.legal-template-list-column-choice-record)
```

### 1. Restate the case
Trigger: Roger hides Version and adds Language on the Templates list on his laptop, then opens Templates on another computer. Actor: Roger. Result: his columns show on the second computer, read from a stored record. Row: legal-template.update.k.the-column-choice-record. Hard part: hp.column-choice-has-no-record. Rule: legal-template.r.the-column-choice-is-kept-for-the-person (decided).

### 2. Who is hurt, and how many
Every person who changes the Templates columns: up to every signed-in person, one record each per list. Count: unknown, count on the tenant; today 0, since no choice can be made (today.md t.16).

### 3. What the reference product does
The PM team is the reference. Hitansh Chandra answered pm:answers.md "on the server, per person, so they follow the person" (q.legal-template-where-a-persons-choices-are-kept). The PM is silent on the store and the shape: the Templates request, the Intake column-sort request and the answers say nothing of it. The nearest precedent is the profile: Harshal Kotti chose pm:answers.md "the enterprise chat app's own record ai_agent_user_setting, one row per person" for a person's name and instructions (q.ai-agent-user-setting-where-the-profile-is-kept), which backs the second option. It is an engineering call on a stored shape, so it goes to engineering.

### 4. What our code does today
The columns are fixed: fe:clavia/templates/TemplatesListScreen.tsx "{ key: 'used', label: 'Used', num: true," (today.md t.16), with no chooser and nothing stored. The one per-person row the app writes today is ai-agent-user-setting, the enterprise chat app's own record (dec.2026-11-16.the-profile-is-kept-on-the-enterprise-chat-record).

### 5. Options
- A new per-person list settings object, one row per person per list: the shape can serve other lists (Playbooks, Intake) later; Legal Brain owns it.
- A field on ai_agent_user_setting: no new object, but writes Legal Brain's settings into another app's record, whose rest the book says is that app's.
- A field on the one Intake settings row: one row holds everyone's choices; two people saving at once overwrite each other, and every person's choice is readable by whoever reads the settings.

### 6. Cost to people part way through
Nobody has a stored choice today, so no one loses one under any option. A column the list later drops is dropped on read under the first option, so nobody's list breaks.

### 7. Data shape and undo
Each option adds a stored shape. Moving later from one store to another needs a data move of every person's row, which cannot be undone by deploying old code. One-way.

### 8. Law and privacy
GDPR Art. 17 (erasure): a row keyed by a person's platform user id is personal data and must go when the person is erased; the first option erases it with the person. The second puts it in a record another app owns and erases.

### 9. Pick and why
Recommended: the new per-person list settings object, since Legal Brain owns it, it holds one person per row so saves never clash, and it can carry other lists' choices later. Pre-mortem: it is 3 months later and a person's list shows no columns after a column was renamed; guard: a column the list no longer has is dropped on read, and an empty choice falls back to the defaults.

### 10. Proof that it works
Given actor.lawyer has no stored column choice for Templates
When she hides Version and adds Language on Templates in one browser, then opens Templates in a second, fresh browser signed in as herself, and then presses Reset to default
Then the second browser shows Name, Status, Owner, Last updated, Language in that order, actor.legal-admin still sees the default columns, and after Reset both browsers show Name, Status, Version, Owner, Last updated

## q.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty

```question
id: q.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty
slice: slice.legal-template-list
cases: [legal-template-version.publish.k.old-stored-rows, legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys, hp.old-stored-rows-have-none-of-the-new-columns, hp.standard-pick-by-fixed-keys, hp.old-columns-and-their-readers]
ask: You decided that no template goes live and the Templates list starts empty, so none of the six templates stored today is moved into the new library. Today Legal Intake / List Templates, the New Request picker, the Slack form, Clavia's list_templates, and Create Request and Update Draft's standard first draft all read those six through their live switch. What becomes of the six stored rows, and what do those readers offer until Legal publishes a template?
options: [the six stored rows stay stored as they are, outside the library: the Templates list and its gated read never show them, their live switch is turned off once, and nothing else on them changes; so, until Legal publishes a template, Legal Intake / List Templates, the New Request picker, the Slack form and Clavia's list_templates offer no template, and Create Request and Update Draft find no standard template by its fixed key and make no first draft from one | the six stored rows stay stored as they are, outside the library, with live left as it is today: the list never shows them, but the old readers keep offering the ones whose live is on, and Create Request and Update Draft keep drafting from them by their fixed keys, until each reader moves to the status in slice.intake-template-readers-read-status | the six stored rows are deleted; requests already drafted from them keep their documents and the template key they name; until Legal publishes a template, every old reader offers no template and no first draft is made from one]
recommended: the six stored rows stay stored as they are, outside the library: the Templates list and its gated read never show them, their live switch is turned off once, and nothing else on them changes; so, until Legal publishes a template, Legal Intake / List Templates, the New Request picker, the Slack form and Clavia's list_templates offer no template, and Create Request and Update Draft find no standard template by its fixed key and make no first draft from one
default_if_no_answer: wait
reference: pm:answers.md "No template should go live, the list should be empty."
reference_option: the six stored rows stay stored as they are, outside the library: the Templates list and its gated read never show them, their live switch is turned off once, and nothing else on them changes; so, until Legal publishes a template, Legal Intake / List Templates, the New Request picker, the Slack form and Clavia's list_templates offer no template, and Create Request and Update Draft find no standard template by its fixed key and make no first draft from one
door: one-way
door_tests:
- stored data: yes, the first option writes live off on six stored rows, and the third deletes them
- people part way: yes, a person part way through a New Request form or the Slack form when it lands stops being offered the template they were about to pick under the first and third options
- deletes data: yes, the third option deletes the six stored templates, and their keys cannot come back
- sends to real people: no, nothing is sent; the Slack form shows its list only when a person opens it
- money: no, nothing is charged
- law or privacy: no, the six rows hold no personal data; no owner was ever written on them
- permissions: no, the same people may submit a request under every option
blocks: [legal-template-version.publish.k.old-stored-rows, legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys]
who: Hitansh Chandra
batch: 3
status: answered
answer: the six stored rows stay stored as they are, outside the library, with live left as it is today: the list never shows them, but the old readers keep offering the ones whose live is on, and Create Request and Update Draft keep drafting from them by their fixed keys, until each reader moves to the status in slice.intake-template-readers-read-status; later the six are removed as well (not now) (dec.2026-11-30.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty)
```

### 1. Restate the case
Trigger: the new library lands empty, as you decided (dec.2026-11-29.legal-template-list-owner-of-old-rows, pm:answers.md "No template should go live, the list should be empty."). Actor: the release, and then every requester. Result: what the six stored rows become, and what the old readers offer. Example: Priya opens New Request the day after release and picks the type NDA; today the picker offers mutual-nda because its live switch is on. Rows: legal-template-version.publish.k.old-stored-rows, legal-template-version.publish.k.offered-readers-follow-status, legal-template-version.publish.k.standard-pick-keys. Hard parts: hp.old-stored-rows-have-none-of-the-new-columns, hp.standard-pick-by-fixed-keys.

### 2. Who is hurt, and how many
Every requester who opens New Request or the Slack form, and every request Create Request or Update Draft drafts, from release until Legal publishes its first template: all signed-in people, count on the tenant. The six stored templates, of which the Published ones are offered today.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "No template should go live, the list should be empty." Engineering decided the old readers offer what the list shows as Published, by keeping live in step with the status (dec.2026-11-29.legal-template-list-old-columns-and-their-readers, pm:answers.md "so every reader works unchanged and offers what the list shows as Published"). Read together, nothing is Published, so nothing is offered: the first option. Neither line says whether the six rows are kept or deleted, so this goes to you.

### 4. What our code does today
The readers fetch only rows whose live is on: be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json "properties_live", and the standard first draft picks by a fixed key only while it is live: be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "if (pick && live.contains(pick))". The six rows are on the stored object (today.md t.07, t.08).

### 5. Options
1. Keep the six stored, outside the library, live turned off once: every old reader offers nothing, and no standard first draft is made, until Legal publishes a template.
2. Keep the six stored, live as it is: the list shows none, but the old readers keep offering the live ones until each reader moves in its own slice.
3. Delete the six: requests already drafted keep their documents; the readers offer nothing until Legal publishes a template.

### 6. Cost to people part way through
A requester part way through a New Request form or the Slack form at release stops seeing the template they were about to pick under options 1 and 3; their request is still filed, with no template. Under option 2 nothing changes for them.

### 7. Data shape and undo
Option 1 writes one value (live off) on six rows; turning it back on undoes it. Option 2 writes nothing. Option 3 deletes six rows and their keys, which cannot come back.

### 8. Law and privacy
n/a: the six rows hold no personal data (no owner was ever written on them, dec.2026-11-29.legal-template-list-owner-of-old-rows); GDPR Art. 5 is not engaged by turning a switch off or deleting a template's wording.

### 9. Pick and why
Option 1. It is your words read with engineering's: no template goes live, and every old reader offers what the list shows as Published, which is nothing. It keeps the six rows, so nothing is lost if Legal wants one back, made again by a person. Pre-mortem: it is a week after release and requesters complain that New Request offers no template; guard: Legal publishes its first templates before release, and the release note says so.

### 10. Proof that it works
Given the six stored templates, mutual-nda among them with live on today, and no template on the Templates list
When the release lands and actor.requester opens New Request, picks the type NDA, and files the request
Then the Templates list is empty, the New Request picker and the Slack form offer no template, mutual-nda's live switch reads off, the request is filed with no template and no first draft from one, and the six rows are still stored with their keys
