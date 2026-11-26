---
id: cases.lb-925-repository-clavia-request
kind: cases
slice: slice.lb-925-repository-clavia-request
change: chg.2026-11-19.lb-925-repository-clavia-request
status: draft
skill_version: git:746d10f06 files:882d9a07
---

# Cases: slice.lb-925-repository-clavia-request

## 1. What changes
Atlas LB-925, the Request line of a Clavia document on the Repository details page

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: the change touches no action; what the add stores when a Clavia document lands is built by slice.lb-925-repository-clavia-landing.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: the change only reads; Get and the details page write no history row.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.add.k.request-not-openable | other | legal-repository-document.r.no-access-to-the-request-shows-a-message | todo | decided | a Legal Senior or Junior reader of the document who has no part on its request at all (not shared, not on its business team, not its assignee) is refused it; a Legal requester or deal-team member waits on q.legal-request-does-a-legal-requester-read-their-own-request and q.legal-request-is-the-business-team-the-deal-team (answered 2026-11-19, dec.2026-11-19.only-a-legal-admin-reads-every-request; F-2026-11-19-925101 closed); the page already shows the message when Get says no | q.legal-repository-document-who-may-not-open-its-request | one-way | fe:clavia/repository/RepositoryDocumentPage.tsx "toast.error(`You don't have access to ${number}.`)" |

## 8. Questions
```question
id: q.legal-repository-document-who-may-not-open-its-request
blocks: [legal-repository-document.add.k.request-not-openable, legal-repository-document.r.no-access-to-the-request-shows-a-message]
ask: Who, able to open a Repository document, may not open its Intake request? Today every Legal user who may open a Repository document may also read every request (finding F-2026-11-19-925101), so the "You don't have access to <request number>." message never shows.
options: [nobody today: keep the message as a guard no person reaches, with no proof row until Intake narrows who may read a request; a narrower Intake read decides it, and Get answers per reader; a Legal role removed from a person decides it]
recommended: nobody today: keep the message as a guard no person reaches, with no proof row until Intake narrows who may read a request
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: pm:answers.md "Every legal role cannot see every request, only a legal admin can see every request. Other legal roles only see the request that have been shared with them or they are part of business team or they are assignee" — Hitansh Chandra, answering for Nishtha, Atlas LB-925 reply, comment e_6afeeccb98a13c0e2a78f408, 2026-11-19. Option 2 in substance, not the recommended one: a narrower Intake read decides it. Decided by dec.2026-11-19.only-a-legal-admin-reads-every-request; carried by legal-request.r.who-may-read-a-request. A book error: that rule had let every lawyer read every request
```
