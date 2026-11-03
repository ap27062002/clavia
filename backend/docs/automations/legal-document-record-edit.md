---
nebula: 3
slug: "legal-document-record-edit"
name: "Legal Document | Record Edit"
summary: "Callable automation Clavia calls on each autosave of a document's live doc: records who last edited the wording and adds at most one Activity line per person per document per 10 minutes."
entities: [{"kind":"automation","name":"Legal Document | Record Edit"},{"kind":"object","name":"legal_document"},{"kind":"object","name":"legal_activity"}]
planIds: []
updatedAt: "2026-11-03T16:03:30.000Z"
---
Automation id `6aea050cad938653b0dc1951`, deployed (saved version 1 is live, first deployment), linked to the "Legal Brain" solution. Export: `backend/entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json`.

## What it does

1. Reads the `legal_document` row by id. Missing, or `removed == true`: answers `{ok:false, error:"This document was deleted."}` and writes nothing.
2. The person is the session user: `RUN.userId` and `USER.name`, as `Legal Document | Save Version` and `Legal Document | Approval` work it out.
3. Sets `properties.lastEdited` to `{userId, name, at: now, n: revision or null}` (the object's declared keys) with one field-level `SET`; no other field of the document is touched.
4. Looks for `legal_activity` rows with the document's `requestId`, `ev == "event"` and `at` within the last 10 minutes (filtered in storage), then keeps in code only rows whose `ref.docId` is this document, `who.userId` is this person and `what` ends with `" in place"`. None found: creates one row `{requestId, who:{name,userId}, ev:"event", what:"edited <title> in place", at, ref:{docId, v: currentVersion}}`. A document with no `requestId` writes no Activity line.
5. Answers `{ok:true, error:"", activity:<true when a line was written>}`.

`ev` is `"event"` because `legal_activity.ev` is a select that has no `edit` value; the `" in place"` ending tells these lines apart from other `event` lines.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `documentId` | string | required; a `legal_document` id |
| in | `revision` | integer | optional; the live doc's revision after the save, stored as `lastEdited.n` |
| out | `ok` | boolean | |
| out | `error` | string | `"This document was deleted."` or `""` |
| out | `activity` | boolean | true when an Activity line was written |

## Tested (version 1, test lane)

| Case | Run | Answer |
|---|---|---|
| 2Test document, revision 12 | `6aea058a1c0b6c07bf4adc38` | `{ok:true, error:"", activity:true}`; Activity row `e_6aea058a00c509147d6db263` |
| same again right after | `6aea0595ad938653b0dc213a` | `{ok:true, error:"", activity:false}` |
| `e_doesnotexist` | `6aea05af03a4380110921ffb` | `{ok:false, error:"This document was deleted.", activity:false}` |

## Known limits

- Two autosaves at the same instant can both find no recent line and write two. Nothing in storage makes the line unique.
- Best practice 91 (80 of 85). Left failing: CHECK_2, CHECK_78, CHECK_86 (needs indexes on `legal_activity` requestId+ev+at), CHECK_1, CHECK_81.

## Data sources

None.
