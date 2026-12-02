---
slice: slice.lb-1324-routing-line-stays-on-the-server
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-30/inventory.json
reader: lb-build-lb1324
made_at: 2026-12-01T10:30:00Z
status: draft
slice_kind: bug
---

# Today: the requester's activity read carries legal's routing line

The code was read on origin/main and live on QA before any change: `Legal Intake | List Activity (gated)`
saved version 34, deployed definition 33 (deploy 18), the same code as each other. The repo export
(`_32`) was older than QA: QA's code had lost LB-1291's deal-team line in the 30 Nov sync.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-activity.r.the-routing-line-is-kept-and-not-shown.lb-1324 | rule-differs | legal-activity.r.the-routing-line-is-kept-and-not-shown | List Activity (gated) returned to a reader outside legal every line that reader wrote or Clavia wrote for them, internal or not, so the person who asked got the routing line marked internal (Atlas LB-1324) |

Seeds: the gap row's book id.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.r.the-routing-line-is-kept-and-not-shown | part-4-requests/legal-activity/00-about.md | changes | the seed; its sentence gains the server-side hold-back for readers outside legal | t.01, t.02 |
| legal-activity.x.the-routing-line-never-reaches-the-person-who-asked | part-4-requests/legal-activity/00-about.md | changes | the new example of the read for the person who asked and for legal | t.02, t.03 |
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | part-4-requests/legal-activity/legal-intake-add-note.md | reads | its reply-reaches-its-writer half must keep working; its "Built" note is brought up to date | t.04 |
| legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own | part-4-requests/legal-activity/legal-intake-change-deal-team.md | reads | quotes the LB-1291 line QA had lost; the line is put back | t.05 |
| obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | reads | the PM's decided rule that an unmarked row never leaves the server | t.01 |
| legal-activity.f.internal | part-4-requests/legal-activity/00-about.md | reads | the mark the read tests | n/a: the field is not changed |
| legal-activity.f.who | part-4-requests/legal-activity/00-about.md | reads | the writer the read tests, and who.onBehalfOf | n/a: the field is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json | 35 | 35 | yes | Legal Intake \| List Activity (gated); read live on QA at v34 before the change; the outside-legal fetch (changesAssignAndRoute) is changed here |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json | 34 | 34 | yes | Legal Intake \| Route Request: writes the routing line, ev assign, internal true, who Clavia with the person who asked in onBehalfOf (LB-1325); not changed |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json | 50 | 50 | yes | Legal Intake \| Add Note: a reply under an internal note is stored internal true with replyTo; a Non-Legal writer may post a plain note; not changed |
| fe:data/intakeRecords.ts | n/a | n/a | yes | reachesViewer: the requester view draws a line marked for the requester, a line naming the viewer, or the viewer's own line only when it has reply_to |
| fe:data/callables.ts | n/a | n/a | yes | LEGAL_INTAKE_LIST_ACTIVITY_GATED (data source e_6ae72f39b4f0d14b27e2e1b6), the only caller; inputs request_id, offset, limit |

## 4. What the code does now
| id | claim | book id | agree | source |
|---|---|---|---|---|
| t.01 | for a reader outside legal the fetch ORs in every line whose who.userId or who.onBehalfOf.userId is the reader, with no test of the internal mark | legal-activity.r.the-routing-line-is-kept-and-not-shown | no | QA v34: eq("properties_who_userId", uid), eq("properties_who_onBehalfOf_userId", uid) inside the OR, outside the internal = false clause |
| t.02 | the routing line is saved internal true with the person who asked as writer (before LB-1325) or as onBehalfOf (since) | legal-activity.r.the-routing-line-is-kept-and-not-shown | yes | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "Map who = [name: 'Clavia', agent: true, onBehalfOf: me]" |
| t.03 | legal's branch fetches every line of the request | legal-activity.r.the-routing-line-is-kept-and-not-shown | yes | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json "Legal sees every line" |
| t.04 | a reply under an internal note is stored internal true with replyTo, written by the person replying | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | yes | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_50.json "boolean open = replyTo ? toLine.internal == false : reply" |
| t.05 | QA v34 asks for the requester's rows only for the submitter, not the deal team (LB-1291 lost in the 30 Nov sync) | legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own | no | QA v34: askerRequestId: submitter ? wanted : 'none' |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | who.userId and who.onBehalfOf.userId inside legal_activity rows are the links the fetch reads; profiled every internal row on QA (756): 509 routing lines with who.userId, 19 with onBehalfOf, 6 internal replies, 5 Clavia notes for a person | 1 |
| used-by | grep app/src for 6ae7293a2d67f044dba61625 and get_workflow_dependencies: one data source, LEGAL_INTAKE_LIST_ACTIVITY_GATED | 1 |
| history | a read writes no history row | 0 |
| timer | nothing runs on a timer | 0 |
| shared-code | the screen repeats the test in reachesViewer | 1 |
| copy | grep backend/entities for the writer test str(asMap(asMap(a.who).onBehalfOf).userId) ==: Legal Intake \| Get Request (6adca357a9322f77ca4a339d) and Legal Intake \| Before Turn (6adcef0b3eb44e40e00be9a4) copy it; found in review, confirmed on QA | 2 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal-activity | legal-activity.f.who | who.userId, who.onBehalfOf.userId | a line saved with the reader as writer reaches them even when it is internal | legal-activity.r.the-routing-line-is-kept-and-not-shown | be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json "onBehalfOf: me" |
| h.02 | used-by | legal-activity | screen.request-page | n/a: the answer is read by the page | nothing: inputs and output shape are unchanged | legal-activity.r.the-routing-line-is-kept-and-not-shown | fe:data/callables.ts "LEGAL_INTAKE_LIST_ACTIVITY_GATED" |
| h.03 | shared-code | legal-activity | screen.request-page | n/a | the screen's reachesViewer already drew an own line only with reply_to, so for internal lines the server now matches the screen (it still sends a reader's own unmarked lines of any kind, which the Messages list does not draw) | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | fe:data/intakeRecords.ts "return wrote && !!a.reply_to" |
| h.04 | copy | legal-activity | Legal Intake \| Get Request, Legal Intake \| Before Turn | n/a: the same writer test copied into two other reads | both still send the routing line outside legal (Before Turn into Clavia's hidden brief) | legal-activity.r.the-routing-line-is-kept-and-not-shown | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_40.json "who reads which line (as Legal Intake \| List Activity (gated))" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-activity.r.the-routing-line-is-kept-and-not-shown | the routing line is left off the timeline; an unmarked row never leaves the server (PM, q.obj-lb-request-activity-portal-is-the-only-boundary) | the routing line is sent to the person who asked | missing-in-book |
| d.02 | t.05 | legal-activity.legal-intake-change-deal-team.r.a-member-takes-part-and-does-not-own | a deal-team member reads the requester's layer | QA had lost the line after the 30 Nov sync | version-stale |

d.01 is a code error. The rule spoke only of the Activity tab, so its sentence now says the line is
not sent outside legal, quoting the PM's answer. d.02 is QA drift: the export on main already holds
the line, and v35 puts it back.

## 7. Already true?
Answer: no
- t.01: QA runs 6b0de8ea3f3b26613f91b8cf (RQ-2799) and 6b0de8ec3f3b26613f91b918 (RQ-2749), as user 19752 outside legal, returned "could not route this request", internal true.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the PM decided the read sends only marked rows (pm:answers.md "the read for the requester view asks the server for marked rows only"),
and the add-note rule keeps a reply for its writer; the change only narrows what a reader outside legal is sent.
