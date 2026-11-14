---
finder: findings
slice: slice.legal-document-view-only-docx-preview
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | when writing comes back, whether Track changes is always on is not decided | the view draws every tracked change, older versions and requesters included, where main drew none on an older version | fe:clavia/shared/docxView/render.ts "renderChanges: true," |
