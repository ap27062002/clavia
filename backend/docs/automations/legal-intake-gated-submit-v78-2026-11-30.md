---
nebula: 3
slug: "legal-intake-gated-submit-v78-2026-11-30"
name: "Legal Intake | Create Request (gated) v78/v79 and Route Request v34: papers named in the submitted line, picked templates kept, PR #1006 put back"
summary: "LB-1207 and LB-1313 built on QA on 2026-11-30 in Create Request (gated) v78, review fixes in v79. The same build puts back v74 and Route Request v31 (PR #1006), which an older copy deployed at 08:53 UTC had overwritten. Live on QA; not on UAT."
entities: [{"kind":"automation","name":"Legal Intake | Create Request (gated)"},{"kind":"automation","name":"Legal Intake | Route Request"},{"kind":"object","name":"legal_request"},{"kind":"object","name":"legal_activity"},{"kind":"object","name":"legal_document"}]
planIds: []
updatedAt: "2026-11-30T00:00:00.000Z"
---
## Book
Slice `slice.lb-1207-gated-submit-names-papers-and-keeps-templates`.
`dec.2026-11-30.the-submitted-line-names-the-papers-the-gated-run-added` (rule `legal-intake-settings.legal-intake-create-request.r.writes-two-lines`),
`dec.2026-11-30.a-picked-template-is-kept-on-the-request` (rule `legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from`).

## The two automations (QA, qa.unifyapps.com)
| Automation | Id | Saved | Deployed definition | Deploy number | Export | Standard flag |
|---|---|---|---|---|---|---|
| Legal Intake \| Create Request (gated) | `6ae307518ca2527ac1dab5bb` | 79 | 79 | 49 | `backend/entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json` | false (cleared by the LB-1577 session, left for it) |
| Legal Intake \| Route Request | `6ae3110f56c6807dc1e6dbdf` | 34 | 34 | 21 | `backend/entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_34.json` | true (cleared and set back through helper `6af873796201ab116dd82039`) |

Both are linked to the QA solution Legal Brain `e_6af4bf612d067e7ff85c719f` (read back with find_entity_solutions).
The exports are the compiled graph the save answered plus the live deployment state.

## What happened before this build
v74 (deploy 45, 2026-11-29 21:03 UTC) and Route v31 were replaced on QA at 2026-11-30 08:53:45 UTC, in the
same second, by older copies (gated v75 "Clavia's two ways found by words the old and new wording share", Route
v32 "A channel ask's filing ... is routed"). They hold nothing v74 or v31 lacks; they lost LB-1157/1158, LB-1154/
1155/1248, LB-1140/1141, LB-1308, LB-1229 and LB-1325. A changeset from UAT (which never got PR #1006) is the
likely cause; who sent it is not known. Another session then saved and deployed v77 (LB-1577:
`requestId: keepTheDraftS.result.draft_id`) on that base. v78 = v74 + that line + this build, compared node by
node with the v74 export (every Groovy body equal by step name).

## What changed in v78
- LB-1207: after the papers step, `LB-1207: read the request's submitted line` (legal_activity, ev submit), then
  `LB-1207, LB-1313: the submitted line's words and the templates the request keeps` works out the words: Create
  Request's own "submitted the request with " and the names, files the call carried first, then each paper that
  was added (documentId answered). For each submit row this run wrote (not in `before_ids`), `LB-1207: name the
  files that came with the request in the submitted line` sets `what`. Nothing added: no write.
- LB-1313: the same step lists `templateIds` = the call's templateIds + the templateKey of each clavia paper that
  was added, unique. `LB-1308, LB-1313: write the count and the templates on the request row` writes it with the
  LB-1308 count in one update. Create Request is not given the keys (its own loop would make a second document).

## What changed in v79 (code review)
- The templates start from `createTheRequestThrough.request.templateIds` (what Create Request stored, a chat
  draft's own keys included), not from the call's `templateIds`, so a draft submit no longer wipes them.
  `templates_changed` is true only when an added template paper brought a new key; then and only then
  `LB-1313: keep the templates on the request row` writes `templateIds`. `LB-1308: write the count on the
  request row` is a write of its own and always runs.
- The submitted line is built from the words Create Request wrote on that row: if it already says
  "submitted the request with ...", the added papers' names are appended (names already in it are skipped);
  otherwise "submitted the request with " + the names. The `files` param is gone.
- The new Groovy step has `onError: CONTINUE`.

## Tests on v79 (QA, deployed v79 / deploy 49, bridge user)
| Run | Request | What it showed |
|---|---|---|
| `6b0db24544ed954cb26444f5` | RQ-2801 `e_6b0db246d35a2d505de9d6fa` | file paper: submit line "submitted the request with QA test only - LB-1207 their draft.docx"; 1 document; documentCount 1; templateIds []; templates write skipped (`templates_changed` false) |
| `6b0db24644ed954cb2644572` | RQ-2802 `e_6b0db246d35a2d505de9d6f9` | Mutual NDA paper: templateIds ['mutual-nda']; exactly 1 document `e_6b0db2477f4b0a7f09d64c63`; documentCount 1; line "submitted the request with Mutual NDA"; templates write ran |
| `6b0db24644ed954cb2644645` | RQ-2803 `e_6b0db247d35a2d505de9d703` | no paper: line "submitted the request"; 0 documents; documentCount 0; templateIds []; no line or templates write |

A chat-draft submit holding its own templateIds was not run live; the code path reads the stored keys and
does not write when nothing new was added.

## Tests (QA, deployed v78, run as the bridge user, who is not legal, so each request was routed)
| Run | Request | What it showed |
|---|---|---|
| `6b0dae51c732723010770019` | RQ-2798 `e_6b0dae527f4b0a7f09d5e017` | one file paper: submit line "submitted the request with QA test only - LB-1207 their draft.docx"; documentCount 1; templateIds []; Clavia line kept with the outcome |
| `6b0dae53c73272301077185d` | RQ-2799 `e_6b0dae547f4b0a7f09d5e03b` | Mutual NDA paper: templateIds ['mutual-nda']; exactly 1 legal_document (the first draft); documentCount 1; submit line names Mutual NDA |
| `6b0dae54c732723010772e6f` | RQ-2800 `e_6b0dae547f4b0a7f09d5e045` | no paper: submit line "submitted the request"; documentCount 0; templateIds []; the line update step did not run |
| Groovy probe of v78 `n_qhe8l` | none | legal admin 531502's real app roles: legal true, assignee 531502 (LB-1310); hk 270155: legal false |

## Test leftovers on QA (not deleted)
- legal_request RQ-2798, RQ-2799, RQ-2800, RQ-2801, RQ-2802, RQ-2803 (titles start "QA test only - LB-1207"), their activity lines and 4 documents.

## Open
1. A real submit by a legal admin on QA (LB-1310) is owed: no legal-admin sign-in was available to this run.
2. UAT is not changed; the next UAT→QA move of these two automations will overwrite this again unless UAT gets them first.
3. Create Request (gated) is not flagged standard right now (the LB-1577 session cleared it).
