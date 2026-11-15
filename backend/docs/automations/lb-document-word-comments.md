---
nebula: 3
slug: "lb-document-word-comments"
name: "Legal Document | Word Comments"
summary: "Callable automation that reads a version's Word comments into Clavia threads (op read) and makes a Word copy of a version for the person asking, with only the threads they may read (op write). The app's Download calls op write."
entities: [{"kind":"automation","name":"Legal Document | Word Comments"}]
planIds: []
updatedAt: "2026-11-14T18:15:00.000Z"
---
Automation id `6ae5dd923687116aedc93336`, saved version 35, deployed as definition 35 (deployment 25) on orbit UAT (2026-11-14, LB-506 and PR #612 step 3). Linked to the Legal Brain solution (`e_6ad809ea14919005cd488483`); read back with solution locate on 2026-11-14. Export: `backend/entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json` (UAT, the deployed one). QA's older copy (`_25`, from #523) is no longer kept here, since the backend copy keeps one file per item; QA has not been changed.

## Deployed v33 (2026-11-14, LB-506): Word people are app users, as proven on orbit

The PR's first draft (below) was carried onto orbit v30 (Sujal cleared the undeployed v28 to v30) and tested on a copy first (`6af84ac8f3af8b4e47bcf8ab`, "LB-506 test copy, delete me"). The copy found three faults the offline tests could not, all
present in v30 and in QA's copy too, which is why every Word author since 2 Nov was stored external:

1. **The search compared lowercase terms with `name`, which is case-sensitive**: `name CONTAINS "lb qa"` finds nobody,
   `name CONTAINS "LB QA"` finds 5. `n_g67ih` now searches `lcName`. The app scope (`applicationId`) stays: without it
   the search finds nobody either.
2. **The lookup will not take a pill as its whole filter** (refused at save) **nor a `resolvedFilter` wrapper** (fails at run,
   `Filter.getOp() is null`). `n_jbqw0` now returns `terms`, exactly 20 slots padded with `__nobody_match__`, and `n_g67ih`
   has 20 fixed `lcName CONTAINS {{terms[i]}}` leaves. A file naming more than 20 names or emails searches the first 20;
   the request's own people are still candidates.
3. **The search's users never reached the matcher.** The array wiring of `people` was dropped at run time, and the lookup's
   answer is a Java `Hits` object, not a Map, so `people.objects` read as nothing. `n_w4ypr` now takes `people` =
   `{{ n_g67ih.outputs.response }}` (an object) and reads the users through `hitsList` (the bean's `objects`, else its JSON).

`n_1m5rp` is as the first draft. The description is v27's (the LB-561 sentence that v28 to v30 carried is gone).
The result key `threads` is untyped: `op list` returns the thread array and the other ops a count, and the validator now
refuses an array into an integer key.

**Proof on orbit** (request RQ-2027, the test file with comments by LB QA test users, an unknown-email author, a reply and
two picker @mentions with no email):

| run | path | search | result |
|---|---|---|---|
| `6af8131b19d05d538b92d535` | first draft (resolvedFilter) | failed, `Filter.getOp() is null` | all external |
| `6af84d9d3c7dcf78609b67b2` | copy, `name` | 0 users | all external |
| `6af8528c3255d81963111d6f` | copy, `lcName` | 5 users, `people` missing in the matcher | all external |
| `6af854e5efdf627c65a3fdc4` | copy, debug | `people` = `com.unifyapps.infra.utils.response.Hits`, pool 1 | all external |
| `6af855464058583f0ce5baf0` | copy, `hitsList` | 5 users | matched |
| `6af8568533806543170586d1` | real v33 draft | 5 users | matched |
| Add, deployed (doc `e_6af8569b91ea966fc34df852`) | go-live, deployed v33 | | matched |

Go-live rows: T1 author LB QA owner `116646`, its reply LB QA Lawyer B `116647`, mention LB QA Requester `116650`;
T4 author LB QA Admin `116649`, mention LB QA Lawyer C `116648`; T2 "Outside Counsel" (unknown email) external, its
mention with an unknown email names nobody; T3 "LB QA Lawyer C" with an unknown email stays external (the name is not tried).
The UAT test users have no email on record, so the email path is proved offline only.

Also found: `Legal Intake | Change Deal Team` (`6add009b…`) looks users up with no `applicationId` and answers
"no UnifyApps user 116650" for an app user. #612's "Add to deal team" calls it.

## First draft (2026-11-14, LB-506, in the QA export `_25`; superseded on orbit by v33 above): Word people are app users

The PM answered on LB-506: "no marking , yes" (dec.2026-11-14.word-people-are-app-users). Four steps of the
read path change; the export file keeps its name until the draft is saved on orbit.

- `n_jbqw0` (the people the file names): returns `{any, filter}`, a USER search filter `OR` of `name` CONTAINS each
  author's, reply author's and mention's name, each email, and each email's part before the @ (at most 100 terms;
  a file that names nobody searches `id` EQUAL `__nobody__`). Before: `{emails, nameRe}`.
- `n_g67ih` (the search): `filter: {{ n_jbqw0.outputs.result.filter }}`, fields `id, name, username, contactDetails,
  deleted`, still under the app's `applicationId` (kept after the privacy review, so only the app's users are
  candidates). The filter is the one `Legal Intake | Add Note` uses. Still "continue on error". Whether the app scope
  was itself why the old search found nobody is unproven (f.2026-11-14-word-people-search-cause-unproven).
- `n_1m5rp` (the request, read path only): fields `submitter, dealTeam, assignee, assigneeName` (was `submitter`).
- `n_w4ypr` (as the request's threads): new parameter `requests` (`n_1m5rp.outputs.objects`). The candidates are
  the search's users (email: `contactDetails.email`, else a `username` with an @; deleted users left out) and the
  request's submitter, deal team and assignee, one entry per user id; a user the search returns as deleted is left
  out, on the request too. Names are compared with every kind of space (no-break spaces included) as one space.
  Author: an email the file gives decides alone (exactly one candidate has it, else external; the name is not tried,
  q.legal-comment-word-author-unknown-email); with no email, an exact full name exactly one has; else external.
  @mention: a picker email decides alone; with no email, an exact unique full name, then a one-word "@First" only
  when exactly one of the request's own people has that first name. Re-matching threads stored before is in the
  step behind `REMATCH_STORED = false`, off until q.legal-comment-word-rematch-stored-threads is answered.
- Offline tests: `python3 backend/tests/word-comments-people/test_word_comments_people.py` (28 cases; runs `n_parse`
  with python3 + lxml and the Groovy steps with `groovy`).
- To prove on orbit: upload a .docx whose comments are by known app users (one with the email in people.xml, one by
  exact name only), with an @mention through Word's picker and a typed "@First" of a deal team member; check each
  thread's `author.userId` and `mentions`, and that the mentioned non-legal person sees the thread.

## Next draft (2026-11-14, LB-506, prepared in the export, not yet saved or deployed on orbit): Word people are app users

The PM answered on LB-506: "no marking , yes" (dec.2026-11-14.word-people-are-app-users). Four steps of the
read path change; the export file keeps its name until the draft is saved on orbit.

- `n_jbqw0` (the people the file names): returns `{any, filter}`, a USER search filter `OR` of `name` CONTAINS each
  author's, reply author's and mention's name, each email, and each email's part before the @ (at most 100 terms;
  a file that names nobody searches `id` EQUAL `__nobody__`). Before: `{emails, nameRe}`.
- `n_g67ih` (the search): `filter: {{ n_jbqw0.outputs.result.filter }}`, fields `id, name, username, contactDetails,
  deleted`, still under the app's `applicationId` (kept after the privacy review, so only the app's users are
  candidates). The filter is the one `Legal Intake | Add Note` uses. Still "continue on error". Whether the app scope
  was itself why the old search found nobody is unproven (f.2026-11-14-word-people-search-cause-unproven).
- `n_1m5rp` (the request, read path only): fields `submitter, dealTeam, assignee, assigneeName` (was `submitter`).
- `n_w4ypr` (as the request's threads): new parameter `requests` (`n_1m5rp.outputs.objects`). The candidates are
  the search's users (email: `contactDetails.email`, else a `username` with an @; deleted users left out) and the
  request's submitter, deal team and assignee, one entry per user id; a user the search returns as deleted is left
  out, on the request too. Names are compared with every kind of space (no-break spaces included) as one space.
  Author: an email the file gives decides alone (exactly one candidate has it, else external; the name is not tried,
  q.legal-comment-word-author-unknown-email); with no email, an exact full name exactly one has; else external.
  @mention: a picker email decides alone; with no email, an exact unique full name, then a one-word "@First" only
  when exactly one of the request's own people has that first name. Re-matching threads stored before is in the
  step behind `REMATCH_STORED = false`, off until q.legal-comment-word-rematch-stored-threads is answered.
- Offline tests: `python3 backend/tests/word-comments-people/test_word_comments_people.py` (28 cases; runs `n_parse`
  with python3 + lxml and the Groovy steps with `groovy`).
- To prove on orbit: upload a .docx whose comments are by known app users (one with the email in people.xml, one by
  exact name only), with an @mention through Word's picker and a typed "@First" of a deal team member; check each
  thread's `author.userId` and `mentions`, and that the mentioned non-legal person sees the thread.

## Deployed v35 (2026-11-14, PR #612 step 3): Word tags off the deal team

Built on v33. v34 (deployment 24) was an interim legal filter from the same session and is replaced by v35.
v35 = PR #612's draft (`cc555cb3`, `n_parse`, `n_w4ypr` with `legalIds`, `LIST_TAGS_OF_LEGAL = false`, and the
`n_lgVar` → `n_lgLoop` → `n_lgRoles`/`n_lgAdd`/`n_lgSet` role reads) plus ONE fix: a Groovy step before the loop that
turns the name search's answer into `{users:[{id,name}]}`. The lookup answers a Java `Hits` object, so the draft's loop
over `response.objects` ran 0 times on orbit (run `6af87510476fd532fa032985`: legal user 116648 listed). The compiler
gives the new nodes its own ids, and saves the loop with `captureIterations: true` whatever the code says.

Proof (RQ-2027, assignee LB QA Lawyer B 116647, the test file tagging LB QA Requester 116650 (non-legal) in T1 and
LB QA Lawyer C 116648 (legal) in T4, plus an unknown-email mention):

| run | what | result |
|---|---|---|
| copy `6af8744dff88c6211406639d` run `6af876c8c1f45d3dd822a8e1` | first read | T1 `mentionsOutside [116650]`; T4 none (legal); unknown email names nobody; the loop read roles once per search hit |
| same copy, run `6af876dfa4faa01687c89f73` | after Change Deal Team v7 added 116650 | T1 `mentionsOutside` cleared, mention kept (`updated: 1`) |
| deployed v35 through Add (doc `e_6af8774b2d46782e06322fc6`) | go-live | T1 `[116650]`, T4 none, `said` kept on mentions |

Also deployed: `Legal Intake | Change Deal Team` v7 (deployment 6): its user lookup is app-scoped, so Add to deal team
finds app users (it answered "no UnifyApps user 116650" before). Known gaps, recorded and not fixed: the gated read
(List Comments v5) ignores the Settings `legalRoleIds` override; Change Deal Team has no server-side legal check.

## The PR #612 draft as written (superseded on orbit by v35 above): Word tags off the deal team (step 3)

The draft was the v33 export with the steps below changed. It was deployed as v35 (above) with its loop nodes renamed
and one step added (`n_qiqo2`, the search's Hits as a list), so the draft file is deleted; the node names below are the
draft's.

| step | change |
|---|---|
| n_parse | each mention also carries `said`: the hyperlink's own words for a picker mention, or the typed `@Name` |
| n_w4ypr | a stored mention keeps `said`. The request's deal team (submitter, assignee and `dealTeam`, by user id, or by email for a stakeholder saved by email only, as the app's `outsideDealTeam`) is worked out once; a new thread whose mentions name anyone off it gets `word.mentionsOutside: [{userId, name}]`. On every read of the file a stored thread's list is worked out again from its mentions, and `word` is written only when the list changed, so a person added since is taken off and an empty list removes the key |
| n_w4ypr (2026-11-14, assumption) | a legal person (in the new `legalIds` input) is not listed: legal already reads every thread. Behind `boolean LIST_TAGS_OF_LEGAL = false`, until the PM answers q.legal-comment-word-tag-other-lawyers-count. No `legalIds` (every role read failed) counts nobody as legal **To change: `LIST_TAGS_OF_LEGAL = true`, per Vinay Khatri 2026-11-15** (q.legal-comment-word-tag-other-lawyers-count answered yes, dec.2026-11-15.word-tag-of-a-lawyer-is-listed): anyone off the deal team is listed whatever their role, lawyers included; the `n_lg*` steps (row below) are to be removed. Not yet deployed: the backend change goes to QA, then UAT |
| new, between n_g67ih and n_w4ypr | `n_lgVar` (create variable `legalIds` = ""), `n_lgLoop` (for each of `n_g67ih.outputs.response.objects`), in it `n_lgRoles` (`standard_entities_fetch_users_roles` for the item, app from Settings legalAccess.applicationId else app-7d0745e1e831, on error CONTINUE), `n_lgAdd` (Groovy: legal = holds the Legal or an Admin role, `6ae6e7c2bb03e47586493e1f`, `66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`, or Settings legalAccess.legalRoleIds when it names any; the gated comments read's test; a team alone is not legal) and `n_lgSet` (update `legalIds`, loopback). **To be removed** with `LIST_TAGS_OF_LEGAL = true` (Vinay Khatri, 2026-11-15); not yet deployed. Every person a mention can match off the deal team comes from that search, so their roles are read |

`word` already takes any key (`additionalProperties: true` on legal_comment), so the object is unchanged.
Offline tests, both on the deployed v35: `python3 backend/tests/word-comments-people/test_word_tags_deal_team.py` (27)
and `test_word_comments_people.py` (28). Rule ids: legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them,
legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows.

## Draft v24 (2026-11-03, deployed as v19): LB-422, a Word comment's time and its author's email

- **A comment's time is its UTC time**: Word writes `w:date` in the author's local time with no zone, which the reader took for UTC, so a comment made at 19:18 in India showed as the next day. `_parse_comments` (in `n_parse` and `n_write`) now takes the time from `word/commentsExtensible.xml` (`w16cex:dateUtc`), found by the comment's `w16cid:durableId` in `word/commentsIds.xml`; `w:date` stays the fallback for a file without them. Checked on the LB-422 file: 13:48:24 UTC, where the reader had stored 19:18:24.
- **An author's email out of Word for the web's form**: `people.xml` gives `S::<email>::<object id>`; the reader stored that whole string as the email, so the author lookup could never match it. It now takes the email inside it.
- Still open: a Word author who is an app user is still stored External, because the author lookup (`n_g67ih`, `lookup_entities` USER on app-7d0745e1e831, continue on error) finds nobody inside these runs, though it answers when run on its own: the app's users carry no `contactDetails.email`, and the name match never gets its user. Every Word comment since 2026-11-02 is External, app users' included.

## Draft v20 (2026-11-02, not deployed)

- **A live read needs its file**: `op: "read"` with `live: true` and no `file` (no `file.source`) is refused by the version picker (`n_pick`): `{ok:false, error:"A live read needs the SharePoint file it reads; none was given, so nothing was read or changed."}`. Before, it fell back to the version's stored .docx, so every thread an earlier Word read saw was marked removed. Its only caller, Legal Document | SharePoint, no longer calls it without a file (draft v14); the app calls only `write`. Test row w7. Export: `backend/entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_20.json`.

## What the app uses: op write (Download)

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `op` | string | `write` |
| in | `documentId` | string | the `legal_document` row id |
| in | `version` | integer | from 1; default the latest |
| in | `withComments` | boolean | default true; false gives the version with no Clavia comments |
| out | `ok`, `url`, `threads`, `file` | | made: `url` is `/api/file/asset/download/<id>`, readable only by this person (`accessScope: USER`), a new one every call |
| out | `ok`, `skipped` | | nothing made: a signed copy, a PDF (`pdf: true`), or a version with no file and no text |
| out | `ok: false`, `error` | | no such document or version, or the file could not be made |

The file the link serves is named `__UNIFYAPPS_ASSET___<time>_<file name>`, so the app saves it under its own name.

## Who reads which thread

- Legal: a member (`OBJ_lb_member`, matched by `platform_user_id`, else email) whose role is `admin` or `lawyer`. Gets every thread on that version.
- The request's assignee or delegate gets every thread too, legal or not.
- Anyone else gets only the threads that mention them or that they wrote (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned).
- Only threads on the version asked for, and never a deleted one. Team and groups are not read.
- Member status is not read: an invited member with a legal role counts as legal. This and the assignee point are open PM questions (q.legal-document-download-invited-legal, q.legal-document-download-assignee-reads-all).

## How it was proved (2026-11-01, local app against orbit UAT)

- A signed-in app user who is not a member, on RQ-1138's Lumen-Acme-Mutual-NDA-TEST v1 (one thread): a valid .docx, 0 comments.
- The same user on Need_To_Read v2 (a PDF): `skipped`, and the stored PDF was saved as it is.
- Legal and the person who asked are not yet tested.

## Who gets which threads in a download (LB-330, 2026-11-04)
Version 25 (deployed on orbit as v20) gives every thread on the version to someone holding an app Legal
role, and to anyone else only the threads that mention them or that they wrote. Until v24 the request's
assignee or delegate was treated like legal (`boolean limited = !(legal || handles)`), so a non-Legal
assignee downloaded every thread, internal ones included. Now `boolean limited = !legal`, per
dec.2026-11-01.teams-and-roles-decide-visibility (q.legal-document-download-assignee-reads-all answered no).

Proof (orbit, the deployed download step run on its own with three threads: an internal one mentioning
nobody, one mentioning the caller, one the caller wrote): a non-Legal assignee, a non-Legal delegate and a
non-Legal person with no link to the request each got the two that name them; a caller with a Legal role
got all three. Before the fix the non-Legal assignee got all three.
