---
slice: slice.lb-1324-routing-line-brothers
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-30/inventory.json
reader: lb-build-lb1324-brothers
made_at: 2026-12-01T22:30:00Z
status: draft
slice_kind: bug
---

# Today: two more reads send the routing line outside legal

Read on origin/main (0fb324ae7) and live on QA before any change: `Legal Intake | Get Request`
(6adca357a9322f77ca4a339d) saved version 42, deployed definition 41 (deploy 33), the same code as each
other; `Legal Intake | Before Turn` (6adcef0b3eb44e40e00be9a4) saved version 148, deployed definition 148
(deploy 121). The repo exports (`_40`, `_128`) were older than QA.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-activity.r.the-routing-line-is-kept-and-not-shown.lb-1324-get-request | rule-differs | legal-activity.r.the-routing-line-is-kept-and-not-shown | Get Request keeps for a reader outside legal every activity line whose who.userId or who.onBehalfOf.userId is the reader, with no test of internal |
| rule-differs:legal-activity.r.the-routing-line-is-kept-and-not-shown.lb-1324-before-turn | rule-differs | legal-activity.r.the-routing-line-is-kept-and-not-shown | Before Turn's lineSeen keeps the same lines and puts the latest five into Clavia's hidden brief |

Seeds: the gap rows' book id.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity.r.the-routing-line-is-kept-and-not-shown | part-4-requests/legal-activity/00-about.md | changes | the seed; its paragraph now says Get Request meets it and Before Turn still does not; a source quotes the v43 export | t.01, t.02, t.03 |
| legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | part-4-requests/legal-activity/legal-intake-add-note.md | reads | a reply under a note is kept for its writer | t.04 |
| obj-lb-request-activity.lb-intake-post-activity.r.the-read-asks-for-marked-rows-only | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | reads | the PM's rule that an unmarked row never leaves the server | t.01 |
| legal-activity.f.internal | part-4-requests/legal-activity/00-about.md | reads | the mark both reads test | n/a: the field is not changed |
| legal-activity.f.who | part-4-requests/legal-activity/00-about.md | reads | the writer both reads test, and who.onBehalfOf | n/a: the field is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json | 43 | 43 | yes | Legal Intake \| Get Request; read live on QA at v42 before the change; its n_assemble step's actSeen is changed here |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json | 128 | 128 | yes | Legal Intake \| Before Turn; read live on QA at v148; lineSeen in n_brief (first turn) and n_note (later turns) |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json | 35 | 35 | yes | Legal Intake \| List Activity (gated) v35: the rule both reads copy |

## 4. What the code does now
| id | claim | book id | agree | source |
|---|---|---|---|---|
| t.01 | for a reader outside legal Get Request's actSeen keeps every line whose who.userId or who.onBehalfOf.userId is the reader, with no test of internal | legal-activity.r.the-routing-line-is-kept-and-not-shown | no | QA v42 n_assemble: str(asMap(a.who).userId) == meId \|\| str(asMap(asMap(a.who).onBehalfOf).userId) == meId |
| t.02 | Before Turn's lineSeen does the same in n_brief and n_note, and the brief lists the latest five kept lines | legal-activity.r.the-routing-line-is-kept-and-not-shown | no | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json "List EV_OPEN = ['submit', 'status', 'team', 'version', 'field', 'assign']" |
| t.03 | a legal reader gets every line in both reads | legal-activity.r.the-routing-line-is-kept-and-not-shown | yes | legalAct \|\| ... and legalRd \|\| ... come first |
| t.04 | a reply under an internal note is stored internal true with replyTo | legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names | yes | be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_35.json "never leaves the server (legal-activity.r.the-routing-line-is-kept-and-not-shown)" |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | get_workflow_dependencies: Get Request is called by Clavia's get_request action and the Clavia Legal App (the app's own request page uses Get Request (gated) instead); Before Turn is the Clavia agent's prerequisite action on every turn | 2 |
| copy | grep backend/entities for str(asMap(asMap(a.who).onBehalfOf).userId) ==: only these two and List Activity (gated) | 2 |
| history | a read writes no history row | 0 |
| timer | nothing runs on a timer | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | legal-activity | Clavia's get_request tool | n/a | nothing: inputs and output shape are unchanged, only fewer rows for a reader outside legal | legal-activity.r.the-routing-line-is-kept-and-not-shown | be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_43.json "so the routing line never leaves the server for a reader outside legal" |
| h.02 | used-by | legal-activity | Clavia's hidden brief | n/a | every chat turn runs Before Turn; its output shape ({note, written}) must stay | legal-activity.r.the-routing-line-is-kept-and-not-shown | be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_128.json "List EV_OPEN = ['submit', 'status', 'team', 'version', 'field', 'assign']" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-activity.r.the-routing-line-is-kept-and-not-shown | the routing line never leaves the server for a reader outside legal | Get Request sends it to the person who asked | code |
| d.02 | t.02 | legal-activity.r.the-routing-line-is-kept-and-not-shown | same | Before Turn puts it in Clavia's brief for the person who asked | code |

Both are code errors: the book already decides (LB-1324, PM answer "the read for the requester view asks the server for marked rows only").

## 7. Already true?
Answer: no
- t.01: QA test run 6b0df3bc3f3b26613f92d90d (v42, as user 19752, outside legal, on RQ-91324) returned L6, L7 (routing lines) and L8; deployed run 6b0df4aa3f3b26613f92f16f on RQ-2799 returned "could not route this request", internal.
- t.02: QA test run 6b0df6b03f3b26613f931bd3 (v148, as 19752) briefed Clavia with "You (the person in this chat) could not route this request" and "Clavia could not route this request".

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: the rule and the PM answer decide it; the change only narrows what a reader outside legal is sent.
