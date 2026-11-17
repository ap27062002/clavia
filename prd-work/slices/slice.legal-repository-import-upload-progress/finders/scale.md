---
finder: scale
slice: slice.legal-repository-import-upload-progress
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | Upload details lists every file still in process | one choice may hold 1200 files (proof.repository-upload-1200-files-past-2-gib-in-one-choice); the dialog draws one row per file | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "\"limit\": 5000," |
