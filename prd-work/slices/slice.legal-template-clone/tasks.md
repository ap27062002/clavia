---
id: tasks.legal-template-clone
kind: tasks
slice: slice.legal-template-clone
change: chg.2026-11-30.legal-template-clone
planned_by: slice-writer (templates-next-step, Opus 5.5)
status: draft
---

# Tasks: slice.legal-template-clone

Written after the build. The front-end tasks are done on templates-fe; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.templates-list | features.md row whose part holds the touched action |
| rows to cover | 6 | the rules this slice builds |
| proofs | 7 | prd/proofs.md |
| build items | 4 | section 2 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: clavia/templates/api/list.ts | code-app | cloneNameFor and cloneTemplate make a Draft owned by the cloner with the right version copied | fe:clavia/templates/api/list.ts | n/a: front-end file |
| code-app: clavia/templates/list/CloneDialog.tsx | code-app | the Clone template dialog with the copy name, empty off, Enter and Escape, the copy under the original | fe:clavia/templates/list/CloneDialog.tsx | n/a: front-end file |
| automation: Template Clone (new) | automation | a QA automation clones legal_template, setting owner and version itself | n/a | new, searched: legal_template writers in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:api-clone | cloneNameFor and cloneTemplate make a Draft owned by the cloner with the right version copied — done on templates-fe | frontend | code-app: clavia/templates/api/list.ts | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner, legal-template.clone.r.someone-else-copies-the-published-version, legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | proof.clone-by-someone-else-is-a-draft-v1-of-the-published-version, proof.clone-the-server-sets-the-owner-and-the-version-copied-whatever-the-call-says | none | frontend | n/a: built | none: one template at a time | none |
| task:screen-clone-dialog | the Clone template dialog with the copy name, empty off, Enter and Escape, the copy under the original — done on templates-fe | frontend | code-app: clavia/templates/list/CloneDialog.tsx | legal-template.clone.r.the-name-starts-as-a-copy, legal-template.clone.r.the-copy-sits-under-the-original-highlighted | proof.clone-the-name-starts-as-a-copy-then-copy-2-empty-is-off-and-escape-makes-nothing | none | frontend | n/a: built | none: one template at a time | none |
| task:test-clone | list.test.ts names the clone proofs — done on templates-fe | test | test: clone by owner and by others | legal-template.clone.r.who-may | proof.clone-a-non-legal-person-is-not-offered-clone-and-the-server-refuses, proof.clone-by-the-owner-copies-the-draft-and-keeps-a-typed-64-character-name | none | test | n/a: built | none: one template at a time | none |
| task:be-clone-automation | a QA automation clones legal_template, setting owner and version itself — owed | backend | automation: Template Clone (new) | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner, legal-template.clone.r.someone-else-copies-the-published-version | proof.clone-the-server-sets-the-owner-and-the-version-copied-whatever-the-call-says | none | backend | ua:automation-agent | none: one template at a time | none |
| task:test-clone-long-name-and-word | screen tests for a 120-character name at two widths and the original's Word session (no test on this branch yet) — owed | test | test: long name, Word session | legal-template.clone.r.the-copy-sits-under-the-original-highlighted, legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | proof.clone-a-120-character-name-fits-the-dialog-and-the-list-at-two-widths, proof.clone-leaves-the-originals-word-session-open-and-the-copy-has-no-word-file | none | test | ua:test-author-agent | none: one template at a time | none |
| task:book-fix-clone-rule-differs | write-prd fixes d.01 and d.02 in the book — owed | book | book: legal-template.r.a-dialog-while-its-call-runs, screen.template-clone-dialog.k.speed | legal-template.r.a-dialog-while-its-call-runs | proof.clone-the-name-starts-as-a-copy-then-copy-2-empty-is-off-and-escape-makes-nothing | none | book | write-prd | none: one template at a time | none |

## 4. Rows that need no build
None: every rule of this slice needed front-end code, and still needs its backend.

## 5. Read limits
None: the in-memory api reads the whole store; the automations set their own limits when built.

## 6. Notes for the person
- The front end runs on an in-memory backend; every "owed" backend task above must land before the proofs can pass on QA.
