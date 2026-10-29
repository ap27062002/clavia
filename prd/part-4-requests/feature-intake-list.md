---
id: feat.intake-list
kind: feature
title: Find a request
part: part-4-requests
depth: medium
status: draft
actors: [actor.lawyer, actor.legal-admin]
---

# Find a request

## 1. Job
When the business has asked legal for more things than I can hold in my head, I want to cut the pile down to the ones that are mine, nobody's, or late, so I can pick up the right work next.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-list.scope.views | in | the preset views Open, Unassigned, Assigned to Me, Following and All | a lawyer's first question is what is mine and what is nobody's | fe:clavia/intake/IntakeListScreen.tsx:46 "k: 'following', label: 'Following'" |
| feat.intake-list.scope.filters | in | the filters Type, Source, Assigned to and Submitted by, each a closed list the object declares and each narrowing on the server | a filter built from the rows on screen would offer only the values that happen to be on the first page | fe:clavia/intake/IntakeListScreen.tsx:53 "key: 'types', label: 'Type'" · fe:clavia/intake/IntakeListScreen.tsx:176 "['assignees', 'submitters'] as const" |
| feat.intake-list.scope.search | in | one search box over the request number and the title, which reads the server after a pause in the typing | people look for a request by its number or a word in its name, not by its fields | fe:clavia/intake/IntakeListScreen.tsx:71 "SEARCH_PAUSE_MS = 300" |
| feat.intake-list.scope.paging | in | one page of requests at a time, with Previous and Next, ordered so a tie never repeats or skips a row | a list that grows past one page must stay honest about what it has already shown | fe:clavia/intake/IntakeListScreen.tsx:5 "Every narrowing here is a SERVER filter" |
| feat.intake-list.scope.row-actions | in | from a row: open it, or mark it completed | the two things a lawyer does without reading the whole request | fe:clavia/intake/IntakeListScreen.tsx:349 "label: 'Mark as Completed'" |
| feat.intake-list.scope.reopen | out | Reopen on a row whose request is done | the PM settled it on 2026-10-28, against the recommendation this row was holding open for: Done is the end, and Reopen comes off the row menu. LB-100 took it off, so a closed row's menu offers Open and nothing else. It went from a **cancelled** request too, and not only a done one, because the one test the item hung on is false for both — the control that was offering to reopen a cancelled request has gone with it, which is the answer the PM gave rather than a narrowing of it. A request that has to come back is a new request, or is moved with the status control on the request page | pm:answers.md:12 "no: Done is the end, and Reopen is taken off the row menu" · fe:clavia/intake/IntakeListScreen.tsx:335 "NO REOPEN. A request that is finished stays finished" · fe:clavia/intake/IntakeListScreen.tsx:348 "...(isOpen(r)" |
| feat.intake-list.scope.status-filter | out | a Status filter beside Type and Source, offering New, In progress, Waiting and Completed | out of scope this run: the line that declares the filter keys names four of them and status is not one, and dec.2026-10-28.prototype-is-the-target's own list does not name it either, so it is neither what the code does nor a target. The views already cut the list by status, which is the likeliest reason it was never built | pm:request-2026-10-28.md:31 "Status: New, In progress, Waiting, Completed." · fe:clavia/intake/IntakeListScreen.tsx:51 "type FilterKey = 'types'" |
| feat.intake-list.scope.option-counts | out | the number of matching requests beside each view and each filter option | out of scope this run: the PM saw a count on every option and the live picker prints the label alone. A count per option is a second read per option, which the one paged read this list makes does not give, so it is a cost question before it is a screen question | pm:request-2026-10-28.md:36 "Every option shows how many requests match" · fe:clavia/intake/IntakeListScreen.tsx:161 "{VIEWS.find((v) => v.k === view)!.label}" |
| feat.intake-list.scope.due-colour | in | the due date in words, with a late one marked and today or tomorrow marked differently | the list's whole point is to show what is late first | fe:clavia/intake/common.tsx:95 "late in red, close in ink" |
| feat.intake-list.scope.prototype-controls | in | Follow and Delete on a row, the Needs My Approval view, and the Due filter, each written as a target the app has still to reach | dec.2026-10-28.prototype-is-the-target: the prototype has all four and the live list has none of them. Following itself is no longer missing — LB-90 put a Follow button on the request page, so the Following view fills — but there is still no way to follow a request from its row in the list, which is what this row asks for | fe:clavia/intake/IntakeListScreen.tsx:46 "k: 'following', label: 'Following'" · fe:clavia/intake/RequestPage.tsx:1321 "<FollowButton r={r} index={index} />" |
| feat.intake-list.scope.settings | out | the Intake settings the gear opens | they are channels, required details and routing rules, and part-9-settings writes them | fe:clavia/intake/IntakeListScreen.tsx:283 "navigate('/settings/rules')" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-list.step.pick-view | pick the view that matches what you are looking for | screen.intake-list.view-picker | n/a: it opens the view menu and writes nothing |
| feat.intake-list.step.narrow | tick the types, channels, owners or submitters you want | screen.intake-list.filter-type | n/a: it narrows a read and writes nothing |
| feat.intake-list.step.search | type a number or a word from the title | screen.intake-list.search | n/a: it narrows a read and writes nothing |
| feat.intake-list.step.page | walk on to the next page | screen.intake-list.next-page | n/a: it reads the next page and writes nothing |
| feat.intake-list.step.open | open the one you want | screen.intake-list.row-open | n/a: it opens the request page and writes nothing |
| feat.intake-list.step.complete | mark one completed without opening it | screen.intake-list.row-mark-completed | obj-lb-request.lb-intake-change-status |
| feat.intake-list.step.reroute | run the routing rules again over one that is with the wrong person | screen.intake-list.assignee-reroute | obj-lb-request.lb-intake-route-request |
| feat.intake-list.step.assign | hand one to a named lawyer instead of re-running the rules | screen.intake-list.assignee-option | obj-lb-request.assign |
| feat.intake-list.step.follow | ask for updates on one you do not own | screen.intake-list.row-follow | obj-lb-request.follow |
| feat.intake-list.step.delete | delete one that should never have been raised | screen.intake-list.row-delete | obj-lb-request.delete |

## 4. Work with no screen
None: nothing narrows or reads this list except a person at it.

## 5. Targets
| target | why it matters here |
|---|---|
| target.intake-list-page | the list is the screen that grows without limit, so the read must stay one page |
| target.intake-search-pause | a read per keystroke would make the search box the slowest part of the app |

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-28 run.

## 7. Questions about scope
None: every scope row on this page is settled, the Reopen row included, which the PM closed on 2026-10-28 under q.obj-lb-request-reopen-a-done-request. The four controls the live list does not have are in, as targets, under [dec.2026-10-28.prototype-is-the-target](../decisions/dec.2026-10-28.prototype-is-the-target.md), and the depth of medium is [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md).
