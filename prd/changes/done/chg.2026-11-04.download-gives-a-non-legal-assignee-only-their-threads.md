---
id: chg.2026-11-04.download-gives-a-non-legal-assignee-only-their-threads
kind: change
title: A Word download gives a non-Legal assignee or delegate only the threads that name them
status: done
---

# A Word download gives a non-Legal assignee or delegate only the threads that name them

## 1. Why
LB-330. q.legal-document-download-assignee-reads-all was answered no on 2026-11-01 under dec.2026-11-01.teams-and-roles-decide-visibility, but `Legal Document | Word Comments` (6ae5dd923687116aedc93336) still handed every thread on a version to the request's assignee or delegate when they were not legal (`f.download-hands-a-non-legal-assignee-every-thread`). Version 25, deployed on orbit on 2026-11-04, reads `limited = !legal`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.download.r.the-copy-holds-only-threads-the-person-may-read | changed | part-4-requests/legal-document/download.md | the assignee or delegate carve-out is gone; sources on v25 |
| legal-document.download.x.a-non-legal-assignee-gets-only-their-threads | added | part-4-requests/legal-document/download.md | the case the fix covers |

## 3. New and changed rows in full

```change
id: chg.2026-11-04.download-gives-a-non-legal-assignee-only-their-threads
why: the download was built to the 2026-11-01 answer on who reads every thread
decisions: [dec.2026-11-01.teams-and-roles-decide-visibility]
added: [legal-document.download.x.a-non-legal-assignee-gets-only-their-threads]
changed: [legal-document.download.r.the-copy-holds-only-threads-the-person-may-read]
removed: []
```

The rows are on their pages.
