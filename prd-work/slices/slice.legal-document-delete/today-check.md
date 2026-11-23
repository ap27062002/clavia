---
slice: slice.legal-document-delete
kind: today-check
checker: today-checker-fresh-lb1020
made_at: 2026-11-23T19:41:01Z
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Today check: a deleted document stays in the request's Documents tab until a reload

Sample from `check.py --sample`: t.03, t.04, t.05 (3 of 6 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.03 | yes | yes | yes | RequestPage.tsx:1749 builds docs only from docRows; doDeleteDoc (1217) awaits the change then calls refresh, which is useRefresh's invalidateQueries (lib/data.ts:461), not setQueryData or removeQueries; grep for setQueryData, deletedIds, pendingDelete in RequestPage.tsx finds none; the tab's list (3497) draws docList(docs) with no id filter; readDocuments (requestDocuments.ts:69) maps every row it gets |
| t.04 | yes | yes | yes | round 2: re-opened the rewritten claim. Quote is in docsView.ts. A thrown read error keeps React Query's last data, so docsView gives list with reason (rows kept under the error line); a refusal goes through gatedRowsOf (lib/data.ts:253) to rows undefined, so the error box with Try again; a not-found refusal gives [] and no error, so the empty state. "(network)" reads as an example: any request that throws, a 5xx too, keeps the rows the same way |
| t.05 | yes | yes | yes | 6add049ef14ba609d4f9200e_26.json is the highest in backend/entities (v24 only in backend/docs/access-rollout/before); name "Legal Document \| Change"; n_plan returns isDelete true on op delete; under the isDelete condition n_cmtGone (index 11, delete legal_comment by documentId, limit 1000) runs before n_docGone (index 12, storage_by_unifyapps_delete_record_by_id, entityId docId), both stepError STOP |
