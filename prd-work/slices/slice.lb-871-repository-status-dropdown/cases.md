---
id: cases.lb-871-repository-status-dropdown
kind: cases
slice: slice.lb-871-repository-status-dropdown
change: chg.2026-11-16.lb-871-repository-status-dropdown
status: draft
---

# Cases: slice.lb-871-repository-status-dropdown

## 1. What changes
A Repository document's Status can be set to Active or Expired by hand from its one Status dropdown
(no Undo link). The hand-set status wins over the dates (PM answer 1, Atlas LB-871, 17 Nov 2026).
This slice is the app side; the backend that stores it is built separately on QA
(prd-work/notes/lb-871-backend-prompt.md).

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.set-terminated | legal-repository-document | change | the Status dropdown sends Terminated (`terminated` op) and now Active or Expired (`status` op) | yes; the hand-set rows are in the book PR #758 |
| legal-repository-document.set-end-date | legal-repository-document | change | an End date save on a hand-set document is held back and asked about first (PM answer 3) | yes; legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status and screen.repository-status-warning, book PR #758 |

## 3. Ripple rows
| id | link | what happens | answer | source |
|---|---|---|---|---|
| c.end-date-clears-hand-set | End date -> statusSet | a changed End date on a hand-set document asks first, then drops the hand-set status | warn, then clear | PM answer 3 |
| c.renewal-clears-hand-set | Renewal -> statusSet | the same for Renewal | warn, then clear; no Renewal row on the document page today, so no screen here | PM answer 3 |
| c.terminated-clears-hand-set | Terminated -> statusSet | Terminated wins and drops the hand-set status; Active or Expired on a terminated document ends the termination | clear (server side) | backend prompt §4, §5 (U3) |
| c.hand-set-expired-no-clock | statusSet expired -> 7-year erase clock | a hand-set Expired does not start the clock | keep the clock off | PM answer 4 |

## 4. Part-way rows
None: a document has no members, runs or queues.

## 5. Step kind rows
None: no list of kinds with an outside effect.

## 6. History rows
| id | what | answer |
|---|---|---|
| c.who-set-it | who set the status by hand, and when | stored on the document (statusSetBy, statusSetOn), server side; the page shows "<Status> set by hand · <day>" while `statusSet` is not empty |

## 7. Other rows
| id | case | answer | source |
|---|---|---|---|
| c.viewer-read-only | a viewer opens the document | Status and the note shown, no dropdown | PM answer 1 ("only by legal admin / owner") |
| c.pick-current | the person picks the status already shown | nothing is sent | today's dropdown |
| c.pick-the-dates-own | the person picks the status the dates give | `status` is sent; the server stores nothing and clears an earlier hand-pick; this is the way back, no separate choice | r.a-hand-set-active-before-the-end-date-expires-after-it |
| c.active-before-end-yields | Active picked on or before the End date | stores nothing (the dates already say Active), so it shows Expired the day after the End date | PM answer 2; r.a-hand-set-active-before-the-end-date-expires-after-it |
| c.active-after-end-stays | hand-set Active made after the End date passed | stays Active | PM answer 2 |
| c.both-warnings | an End date save that clears a hand-set status and starts the erase | one dialog, both sentences; resend with both flags | backend prompt §6 |
| c.old-server | the server answers needsConfirm with no confirmFor | the erase dialog, as before | backend prompt §6 (the erase warning on its own is unchanged) |

## 8. Questions
None new here. The book PR #758 and the backend prompt (§9) list the open ones for the PM (U1 q.legal-repository-document-hand-set-active-and-the-seven-years, U2 q.legal-repository-document-hand-set-active-on-an-auto-renewing-document, U4 q.legal-repository-document-which-edits-drop-a-hand-set-status); they are server side and change nothing the page sends.
