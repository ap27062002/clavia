---
id: proof-review.repository-add.round-2
kind: proof-review
slice: feat.repository-add
reviewed_by: proof-reviewer-repository-add-r2
round: 2
status: done
---

# Proof review: feat.repository-add, round 2

Scope: the rows `feature_proofs.py list/check --slice prd-work/slices/slice.legal-request-side-and-level-access`
reaches for feat.repository-add: 11 rules, 14 rows (9 draft, changed by the writer after round 1; 5 agreed and
unchanged). check: P20 to P30 all 0 blocking. Round 1 is `feat.repository-add-review-round-1.md`.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 14 |
| proofs with a wrong build tried | 14 |
| rules and journey steps checked against their row | 11 |
| findings, blocking | 1 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner | the server's Editor check skips the refusal when the owner is empty, so a Viewer edits, deletes or shares an ownerless document by a direct call; also a land that never sets any owner; also a type pick that saves nothing because the picked type equals the matcher's | None (no assignee), Name (name only, written to the store as old data), Other (actor.requester, Non-Legal, written as old data) reach the three cases of the rule at land time; actor.lawyer is on each deal team so the copied Viewers are exactly her; Mine is assigned to actor.lawyer and must land owned by her with no Viewers (the assignee is left out); the six direct calls as actor.lawyer on None and Name are read against stored End date, existence and Viewers; the type is read at run time and a different one picked; None is assigned to actor.lawyer after the land for "for good" | no: the six refused calls and the stored reads after them catch the server bypass, Mine catches never-set-owner, the run-time type pick forces a real change | pass |
| proof.repository-no-owner-without-a-legal-assignee | same empty-owner server bypass; a land reading the old Legal team, old app role or an Admin role, or the side Kim had when assigned | Kim is assigned while in Legal Seniors and moved to Non-Legal Admins with the old markers after the sends and before the sign, so at land time MSA-A's assignee holds old markers but no Legal side; MSA-B none, MSA-D name only by store write, MSA-C Jay as positive control; six direct calls as Sara on MSA-B and MSA-D with stored reads after | no: the six refused calls catch the bypass; MSA-A and Kim catch old-marker and side-at-assign builds | pass |
| proof.repository-clavia-viewers-are-copied-once | a land that recopies the Viewers when the request's sharing changes; one copying by old markers or by level only | the deal team holds Jay (Legal Junior), Nadia/Omar/Shay (Non-Legal, Nadia with old markers, Shay a share role Admin) and Dev (old markers only); assigned to Sara; after the land Jay leaves the deal team and Tess becomes assignee; the sharing case rests on "RQ is shared with Lena" in setup and "Lena shares RQ with Kim from screen.request-page.more-share" in the action | yes for the sharing recopy: screen.request-page.more-share only copies the page address and grants nobody anything, and the book holds no request shared-with field, so neither the share with Lena nor with Kim can be made; the stored "sharedWith holds Jay and Lena" fails a right build, and Kim's "does not see" passes for any build | fix |
| proof.repository-add-one-document-per-passed-import | Created on set at import start; the import keeps the file after Added; a Restricted document shown to every Legal Senior | Ana (Legal Senior) uploads one signed file with fixed extracted values; Raj (Legal Junior, not owner, not Viewer) and Lena (Legal Admin) read the list | no: stored reads of Created on, Last updated and the import catch the first two; Raj catches show-to-all | pass |
| proof.repository-add-the-owner-and-who-sees-a-new-document | a server that checks only "may see" on writes, so a Viewer's End date write is taken | J1 is made a Viewer by Share, J2 sees only after Everyone; each sends an End date change by api; the Legal Admin sees from the start | no: the api parts and the unchanged stored End date catch it | pass |
| proof.repository-only-legal-roles-and-where-it-sits | a gate reading the Admin level instead of the Legal side; one still reading the old Legal team, app role, Teams by Roles Admin or a workspace Admin role; one with a fallback id in code when `legalAccess` is empty or absent | Nadia is a Non-Legal Admin with old markers, Dev holds only old markers, Sara and Jay must upload; `legalAccess` is saved empty, then removed, with Lena and Dev reading and calling each time; L0 written back | no: each build fails a named part | pass |
| proof.repository-drive-pick-a-folder-of-three | the copy call takes its starter and owner from the browser, so a caller imports as another person; the count includes the folder's other files | the folder holds 2 accepted files, an xlsx and a sub-folder; the copy call for Wren MSA is sent as actor.lawyer naming Lena as starter and owner; the SharePoint copy is replaced after the add | no: the stored owner of Wren MSA (actor.lawyer) catches a trusted starter even if the in-process read is missed; count and skip builds are caught | pass |
| proof.repository-drive-google-drive-pick-keeps-a-long-file-name | the connection copy cuts the file name at 100, 128 or 200 characters | a 64-character name, then a 226-character name (counted: 226 with .pdf, 222 without), both through Google's picker, read in Upload details, the import and the list | no: 226 crosses every listed cap and the fail if names any length | pass |
| proof.repository-upload-two-people-upload-the-same-file | the Upload Files call takes startedBy or the owner from the page, so Ben uploads as Ana; one import for two uploads; a shared batch | Ana and Ben press Open within the same second on the same 150-page scan, read while both are in process; the direct call as Ben carries Wren NDA with startedBy and owner naming Ana | no: the stored owner of Wren NDA (Ben) and Ana's list catch the trusted starter; the 2-imports, 2-batches read while in process catches the rest | pass |
| proof.repository-upload-a-64-character-file-name-is-kept-whole | a cut at 64, 100, 128 or 200, or .pdf dropped in Upload details | a 64-character and a 226-character name, typed and clicked, read before and after a reload | no | pass |
| proof.repository-add-a-passed-file-is-added-at-once-while-the-rest-is-checked | a build that adds each file only when the batch ends; one that shows a passed file in the list at once | Alpen (1 page, text layer) ends within a minute while Slow A (150-page scan) runs for minutes; the run marks it not runnable only if Slow A finished first | no | pass |
| proof.repository-retry-one-file-from-its-row-in-the-window | a retry that skips Checking signatures because it is a retry; a retry that reuses the first try's 0-byte bytes | Kestrel DPA and Owl NDA are 0 bytes at the first try; before the retry Kestrel is replaced by a readable signed scan and Owl by a readable copy signed by one party only, so only a signature check run again can stop Owl; Kestrel's document is compared byte for byte with the replacement | no: Owl added means the signature check was skipped; the byte check catches a stale copy | pass |
| proof.repository-retry-every-file-left-from-the-footer | the footer Retry skips Checking signatures; Draft NDA carried into the new batch; the retried files join the first batch | Scan A replaced by a both-signed copy, Scan C by a one-party copy, Scan B left at 0 bytes; Scan C can end not-signed only if the signature check runs again; the card's first step name is read | no: Scan C's stored reason not-signed catches the skip; batch and Draft NDA builds are caught | pass |
| proof.repository-retry-keeps-a-long-file-name-whole | the retry's new import cuts the name at 100, 128 or 200 | a 64-character and a 226-character 0-byte file, each replaced and retried from its row; fileName and the list read whole | no: the 226-character name crosses every listed cap | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.repository-clavia-viewers-are-copied-once | not-runnable | the new step "Lena shares RQ <tag> with Kim from the request's ⋯ menu Share (screen.request-page.more-share)" cannot run: the screens page says that control "writes the page address to the clipboard ... It grants nobody anything", and legal-request holds no shared-with field; the setup's "RQ <tag> is shared with Lena" has the same hole, so the stored "sharedWith holds Jay and Lena only" fails a right build, and "Kim does not see it" passes any build | drop the request-sharing steps and Lena from the expected sharedWith (sharedWith holds Jay only), and have the main session write the gap as a question or finding: the rule names "the people it is shared with" on a request, but the book holds no way to share a request with a person, so that part of the rule cannot be proved | yes |
| pr2.02 | proof.repository-upload-two-people-upload-the-same-file | weak-expected | "reads the new import while it is in process" for Wren NDA, a plain signed PDF: startedBy is cleared at Added (legal-repository-import.f.started-by), so a fast check can end before the read and the part cannot be read; the stored owner part still catches the trusted starter | make Wren NDA a 150-page scan, as Quill MSA is, so the in-process read is sure | no |
| pr2.03 | proof.repository-drive-pick-a-folder-of-three | weak-expected | brother of pr2.02: Wren MSA's startedBy is read "while in process" with no slow file; the stored owner part still catches the wrong build | make Wren MSA a 150-page scan | no |
| pr2.04 | proof.repository-retry-keeps-a-long-file-name-whole | weak-expected | after typing the 64-character name into the picker's search box, she "ticks the file it finds, Good A <tag>.pdf and the 226-character file"; the search results hold only the found file, so the step does not say how she gets back to the folder to tick the other two | say she clears the search and ticks Good A and the 226-character file in LB Long <tag>, or picks them in a second pass | no |
| pr2.05 | proof.repository-retry-one-file-from-its-row-in-the-window | weak-expected | the first step read may be "reading or recognising-text", so a retry that skips Reading files passes that part; the byte-for-byte check of Kestrel's document and Owl's signature outcome cover the builds that matter, so no wrong build ships | optional: say why recognising-text is allowed (Reading files of a scan can end within the 1 s poll) | no |

## 4. Round 1 findings, re-checked
| round 1 id | proof | now | evidence |
|---|---|---|---|
| pr1.01 | proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner | fixed | six direct calls as actor.lawyer on None and Name MSA; api refused; stored End date, existence and Viewers unchanged |
| pr1.02 | proof.repository-no-owner-without-a-legal-assignee | fixed | six direct calls as Sara on MSA-B and MSA-D with the same api and stored parts |
| pr1.03 | proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner | fixed | the type is read at run time; DPA is picked unless it reads DPA, else MSA; expected "Type set to <the picked type> by" |
| pr1.04 | proof.repository-retry-every-file-left-from-the-footer | fixed | per-step claim dropped; Scan C (one party) must end not-signed, Scan B unreadable; the card's first step name is Reading files |
| pr1.05 | proof.repository-retry-one-file-from-its-row-in-the-window | fixed | Owl NDA, readable but signed by one party, must end "Failed again"; the step poll only checks forward order (see pr2.05) |
| pr1.06 | proof.repository-upload-two-people-upload-the-same-file | fixed | direct Upload Files call as Ben naming Ana as starter and owner; stored owner Ben (see pr2.02) |
| pr1.07 | proof.repository-drive-pick-a-folder-of-three | fixed | direct copy call as actor.lawyer naming Lena; stored owner actor.lawyer (see pr2.03) |
| pr1.08 | proof.repository-drive-google-drive-pick-keeps-a-long-file-name | fixed | 226-character name added; fail if any length |
| pr1.09 | proof.repository-retry-keeps-a-long-file-name-whole | fixed | 226-character name added and retried |
| pr1.10 | proof.repository-clavia-viewers-are-copied-once | still open | the fix shares the request through screen.request-page.more-share, which only copies a link; see pr2.01 |
| pr1.11 | proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner | fixed | each person is placed in one of the six teams on the Teams page, none given a role directly |
| pr1.12 | proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner | fixed | Name <tag>'s assignee is written to the request's store as old data |
| pr1.13 | proof.repository-clavia-a-document-with-no-legal-assignee-has-no-owner | fixed | Mine <tag>, assigned to actor.lawyer, must land owned by her |
| pr1.14 | proof.repository-upload-two-people-upload-the-same-file | fixed | the stored read of the two imports is "while both are in process" |
