---
id: proof-review.intake-work.round-2
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-lb995-r2
round: 2
status: done
---

# Proof review: feat.intake-work, round 2

Scope: slice `prd-work/slices/slice.legal-request-assign-picker` (`--slice`). The slice-scoped `rows_of_feature` names 7 rows: the 6 `proof.lb995-*` drafts below and the agreed `proof.the-main-document-and-the-obligations-change-with-no-line`. `proof.lb995-the-assignee-picker-and-the-server-offer-nobody-when-the-legal-side-is-unread-or-empty` is reviewed too, as the fix for pr1.09, though the list leaves it out (its only `proves` id sits on obj-lb-request.assign, a removed page). `check --slice` was 0 on every P check before this review. Round 1 is `feat.intake-work-review-round-1.md`.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 8 |
| proofs with a wrong build tried | 8 |
| rules and journey steps checked against their row | 8 |
| findings, blocking | 4 |
| findings, not blocking | 6 |

Rules checked: add-a-known-user-once, removing-the-assignee-unassigns, assign-by-user-or-by-name, most-changes-write-their-own-activity-line, obj-lb-request.assign.r.only-the-legal-side-may-be-picked and status-done-and-due-are-the-assignees-and-assigning-is-an-admins. Journey steps: journey.nora-asks-and-legal-delivers steps 10 and 11.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.lb995-a-known-user-joins-the-deal-team-once | (a) side or title taken from the person's own roles; (b) the add ignores the title and side the caller sends and always stores an empty title and business; (c) a second entry on a re-add; (d) the unknown id stored; (e) the third picker still offers Omar | Sara is Legal Seniors, so a side-from-role build stores legal for her and the fail if catches it; Omar and Sara start off the team, so each pick adds exactly 1 entry; the third picker and the hand re-add meet Omar already on the team; LB995-<run>-no-such-user is no tenant user; the rule walked with these values gives 2 entries, empty title, business, added by Lena, 2 team lines | (a), (c), (d), (e) no: Sara's side, the count, the fail if and the third picker catch them; (b) yes: no call sends a title or a side, so a build that drops the caller's values passes (pr2.01) | fix |
| proof.lb995-the-stakeholder-picker-with-nobody-left-and-an-entry-kept-with-no-id | (a) the kept entry with no user id shows a raw id, blank or Unknown user; (b) its Remove is live and the call fails or drops it; (c) the add's "already on" test trips on an entry with no id, or the add rewrites the list without it; (d) the picker shows its everybody words while the users read is still held, or loading for ever after it answers | the kept entry is old data, written as entries were before ids, which no screen can make today; the users read is held 3 s and answers with only Omar, already on the team, so the picker's offer is empty only after the answer and readings every 250 ms see both phases | no: the by-name screen part, the greyed Remove with stored equal to K0, the stored "unchanged plus exactly 1" and the timed readings catch each | pass |
| proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | (a) Remove on the assignee's row greyed for everyone; (b) Lena's Remove on Sara's row calls Change Deal Team and takes Sara off too; (c) Remove on Omar clears the assignee; (d) the hand removal clears assignee but not assigneeName, or writes an extra assign line; (e) Jay's Remove is live | Sara is assignee and on the team, Omar is only on the team, Jay is Legal Juniors and not an admin; Lena presses Remove on both rows; the re-give then the hand removal reaches the rule's clear path; every new line over D0 is counted, 4 exactly | no: the greyed tooltip, "Deal Team tab still shows Sara", the stored checks after each step and the count of every kind catch each | pass |
| proof.lb995-a-request-goes-to-a-user-to-nobody-and-to-a-name | (a) giving it to a person writes clavia_first_pass, or clears a first pass; (b) the name-only call keeps the old handle; (c) unassign clears only the handle; (d) the self pick says "assigned it to Lena"; (e) an extra line of another kind when delegatedTo is cleared | Given starts at clavia and First at clavia_first_pass, so the clear and the leave-alone paths both run; Lena holds Given just before the name-only call, so a kept handle shows; Lena picking herself makes caller equal assignee | (a), (b), (c) no: the stored parts catch them; (d) cannot be read as written: no step opens the Activity tab after the self pick (pr2.02); (e) yes: only kind-assign lines are counted (pr2.05) | fix |
| proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side | (a) the side read from the old Legal role or team; (b) the side read through teams only; (c) the menus filter but the server accepts a Non-Legal id; (d) the server refuses for another reason, or with words that do not say only somebody on the legal side can be given a request | Nadia holds the old markers, Dina holds Legal access directly and is in no team, Jay is Legal only through his team; Jay is assigned before the four hand calls, so "left where it was" reads as Jay's id; legalAccess read at the start and the end | (a), (b), (c) no: Nadia, Dina and the stored Jay catch them; (d) yes: the api part asks no words, though the rule says it shall say that only somebody on the legal side can be given a request (pr2.03) | fix |
| proof.lb995-the-assignee-picker-and-the-server-offer-nobody-when-the-legal-side-is-unread-or-empty | (a) the menu fails open (every user, or ids in the code) when the role read fails; (b) the could-not-read words show while the read is still held; (c) phase 2 lists users from the role rows instead of the users read; (d) an empty legalSideRoleIds falls back to code ids on the server | phase 1 holds the role-rows read 3 s then errors, read every 250 ms; phase 2 answers the users read with only Omar, a Non-Legal; phase 3 empties legalSideRoleIds, so nobody is Legal and nobody a legal admin, and the hand call naming Jay must be refused; L0 written back at the end | no: each phase's screen part, the stored empty assignee and the refused call catch them; the server-side unreadable case is not reached (pr2.07, not blocking) | pass |
| proof.lb995-a-contract-fields-change-writes-a-line-only-for-a-name-that-changed | (a) a line per name given; (b) no line at all; (c) one combined line per call naming the changed names, not one line per changed name; (d) a raw key in place of F2's name | the setup call sets F1 one and F2 two, then A1 is counted; the action re-sends F1 one (unchanged) and F2 three (changed) | (a), (b), (d) no: exactly 1 line naming F2 catches them; (c) yes: only one name changes, so per-call and per-name builds both write 1 line (pr2.04) | fix |
| proof.the-main-document-and-the-obligations-change-with-no-line | (a) a line for the main document or the obligations; (b) the due change writes no line or two; (c) mainDocumentId stored but another field changed | the due pick is the one change that must write a line, so exactly 1 new line over A0 forces the other two silent; DB differs from the main document at R0 | no: the count and the stored parts catch them; the settings-fields case of the example now sits in proof.lb995-a-contract-fields-change-writes-a-line-only-for-a-name-that-changed | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.lb995-a-known-user-joins-the-deal-team-once | wrong-build-passes | the rule stores "the title and side the caller gives"; no call sends either, so a build that ignores them and always stores an empty title and business passes | add a hand call of Legal Intake Change Deal Team as Lena adding one more seeded person with title LB995-<run> Counsel and side legal; Then: that entry holds that title and the side legal; fail if: the title is empty or the side is business | yes |
| pr2.02 | proof.lb995-a-request-goes-to-a-user-to-nobody-and-to-a-name | not-runnable | the expected reads "Lena took it on" on the Activity tab, but after the self pick Lena is on screen.intake-list and no step opens the request again | add a step after the self pick (or at the end): Lena opens LB995-<run> Given on screen.request-page and reads its Activity tab | yes |
| pr2.03 | proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side | weak-expected | the rule says the system shall "say that only somebody on the legal side can be given a request", and assign.md quotes the words; the row says "the book names no exact words" and asks none, so a refusal for another reason or with other words passes, and "refused because not on the Legal side" cannot be read without words | api: each of the three refusals says that only somebody on the legal side can be given a request; fail if: a refusal gives another reason or no words | yes |
| pr2.04 | proof.lb995-a-contract-fields-change-writes-a-line-only-for-a-name-that-changed | wrong-build-passes | the example says one line per name whose value really changed; with only F2 changing, a build that writes one combined line per call passes | have the action change two names (or count the setup call, which sets two names from nothing): Then exactly 2 new lines, one naming each changed name, and none for the unchanged one | yes |
| pr2.05 | proof.lb995-a-request-goes-to-a-user-to-nobody-and-to-a-name | weak-expected | brother of pr1.05: only kind-assign lines are counted on both requests, so an extra line of another kind (say when delegatedTo is cleared) passes | count every new line over A0 and B0: exactly 4 and 1, all of kind assign | no |
| pr2.06 | proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side | weak-expected | brother of pr1.05: "exactly 2 new lines of kind assign"; an extra line of another kind from an accepted call passes | count every new line: exactly 2, both of kind assign | no |
| pr2.07 | proof.lb995-the-assignee-picker-and-the-server-offer-nobody-when-the-legal-side-is-unread-or-empty | weak-expected | the rule's "it or the person's roles cannot be read" is shown for the page's read only; a server that accepts a pick when its own read of the setting or the roles fails is reached by no row, and a test tenant may not be able to fail it | if the prover can fail the automation's read, add it; if not, say so in the row | no |
| pr2.08 | proof.lb995-the-assignee-picker-and-the-server-take-only-the-legal-side | seeded-wrong | Dina is given Legal access alone, with no level; dec.2026-11-19 point 5 says Legal access is never given alone, and whether a person with no team and no level is "a user of the app" the menu lists is not said | also give Dina a level role (Junior) directly, so she is a direct-role person of a shape the decision names | no |
| pr2.09 | proof.lb995-a-known-user-joins-the-deal-team-once | missing-person | journey step 11 has a lawyer (the assignee) press Add a stakeholder; every row has the legal admin press it, so a build that hides it from lawyers passes; who may is not this slice's rule | when a second test user is set up, let Sara, as assignee, make one of the picks | no |
| pr2.10 | proof.lb995-a-contract-fields-change-writes-a-line-only-for-a-name-that-changed | weak-expected | "a line for F1" may be read as not catching one line naming both F1 and F2 | fail if: any new line names F1 | no |

### Round 1 findings, checked again
| id | state now |
|---|---|
| pr1.01 | fixed: Sara (Legal Seniors) is added, expected business with no title |
| pr1.02 | fixed: proof.lb995-the-stakeholder-picker-with-nobody-left-and-an-entry-kept-with-no-id, named in the states table under empty |
| pr1.03 | fixed: the one-line claim is gone |
| pr1.04 | fixed: Lena presses Remove on Sara's row; the request is unassigned and Sara's entry stays, as t.remove says ("instead") |
| pr1.05 | fixed: every new line over D0 is counted, 4 exactly |
| pr1.06 | held out of this slice as slice.legal-request-deal-team-unassign-gate (a book gap); not blocking |
| pr1.07 | fixed: delegatedTo empty after the first pick; LB995-<run> First keeps clavia_first_pass |
| pr1.08 | still open, not blocking: delegatedTo still seeded as old data, with a reason given |
| pr1.09 | fixed: proof.lb995-the-assignee-picker-and-the-server-offer-nobody-when-the-legal-side-is-unread-or-empty, named under error and empty for screen.intake-list |
| pr1.10 | fixed: Dina holds the Legal access role directly and is in no team (see pr2.08) |
| pr1.11 | held: the row would assert what the open one-way question q.legal-request-assign-old-non-legal-owners decides (default wait); no row may be written until it is answered; not blocking this round |
| pr1.12 | fixed: proof.lb995-a-contract-fields-change-writes-a-line-only-for-a-name-that-changed (see pr2.04) |
| pr1.13 | closed: the screens page names no place that shows the main document, so no screen part can be written from the book |
