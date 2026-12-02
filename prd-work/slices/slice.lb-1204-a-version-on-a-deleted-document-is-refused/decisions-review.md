# Decisions review: slice.lb-1204-a-version-on-a-deleted-document-is-refused

| decision | door | who | checked |
|---|---|---|---|
| dec.2026-11-30.a-version-on-a-deleted-document-is-refused | two-way: the words and code of a refusal that writes nothing | engineering (Harshal Kotti, Atlas LB-1204 comment 2026-11-30) | follows r.refuses-a-deleted-document "refuse and write nothing" and the automation's own words; screen per the PM's r.an-upload-shows-the-working-card |

No one-way door: nothing stored changes shape, nothing is sent, nobody part way is changed, nothing is deleted,
no permission changes. The comment's Close-only button and removal of the stored file are not built: the first
goes against the PM's working-card rule (Try again), the second waits on a proven remove call
(dec.2026-11-11.a-failed-add-removes-what-it-made).
