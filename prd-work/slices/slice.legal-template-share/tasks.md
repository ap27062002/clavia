---
id: tasks.legal-template-share
kind: tasks
slice: slice.legal-template-share
change: chg.2026-11-30.legal-template-share
planned_by: slice-writer (Opus 5.5 agent, after the build)
status: draft
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Tasks: slice.legal-template-share

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-review | the action pages' feature: front matter |
| rows to cover | 9 | the gap rows and the action's rules this slice builds |
| proofs | 13 | prd/proofs.md rows whose proves cell names these rules |
| build items | 2 | section 2 |

weigh.py was not run: the tasks were written after the build, as the record of what was done and what is owed.

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: app/src/clavia/templates | code-app | the screens and the in-memory API | fe:clavia/templates/api/review.ts "export async function shareTemplate(templateId: string, userId: string, role: ShareRole | null)" | app |
| automation: Share Template | automation | the real backend for legal-template.share | none yet | new, searched: legal-template in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:api-sharetemplate | `shareTemplate` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template.share, legal-template.share.r.who-may, legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.share.r.the-owner-is-first-and-stays | proof.template-share-who-may-share, proof.template-share-anyone-in-the-company-with-a-role | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:api-samechattemplates | `sameChatTemplates` in the in-memory backend does what its rules say | frontend | code-app: clavia/templates/api/review.ts | legal-template.share, legal-template.share.r.who-may, legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.share.r.the-owner-is-first-and-stays | proof.template-share-who-may-share, proof.template-share-anyone-in-the-company-with-a-role | none | code-app | ua:code-app-agent | none: one template in memory | none | done on templates-fe |
| task:screen-sharedialog | `clavia/templates/page/review/ShareDialog.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/ShareDialog.tsx | legal-template.share, legal-template.share.r.who-may, legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.share.r.the-owner-is-first-and-stays | proof.template-share-who-may-share, proof.template-share-anyone-in-the-company-with-a-role | task:api-sharetemplate | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:screen-sharebutton | `clavia/templates/page/review/ShareButton.tsx` offers the controls and shows the states | frontend | code-app: clavia/templates/page/review/ShareButton.tsx | legal-template.share, legal-template.share.r.who-may, legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.share.r.the-owner-is-first-and-stays | proof.template-share-who-may-share, proof.template-share-anyone-in-the-company-with-a-role | task:api-sharetemplate | code-app | ua:code-app-agent | none: one template's threads | none | done on templates-fe |
| task:test-1 | a unit test, "anyone in the company is added as Editor or Commenter", in `clavia/templates/api/review.test.ts` | test | test: anyone in the company is added as Editor or Commenter | legal-template.share, legal-template.share.r.who-may | proof.template-share-who-may-share | task:api-sharetemplate | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:test-2 | a unit test, "proof: the owner is listed first with no role choice", in `clavia/templates/page/review/review.dom.test.ts` | test | test: proof: the owner is listed first with no role choice | legal-template.share, legal-template.share.r.who-may | proof.template-share-who-may-share | task:api-sharetemplate | test | ua:test-author-agent | none | none | written on templates-fe (run status: see the PR's test run) |
| task:backend-share | the real automation: Share Template (new, searched: share in backend/entities for legal_template) replaces the in-memory function, linked to the Legal Brain solution | backend | automation: Share Template | legal-template.share, legal-template.share.r.who-may, legal-template.share.r.anyone-in-the-company-with-a-role, legal-template.share.r.the-owner-is-first-and-stays | proof.template-share-who-may-share, proof.template-share-anyone-in-the-company-with-a-role | task:api-sharetemplate | automation | ua:automation-agent | none: one template per call | none | owed |
| task:prove-share | the agreed proof rows run on QA against the real backend, with evidence | test | test: proof.template-share-who-may-share, proof.template-share-anyone-in-the-company-with-a-role | legal-template.share, legal-template.share.r.who-may | proof.template-share-who-may-share, proof.template-share-anyone-in-the-company-with-a-role, proof.template-share-the-people-picker-finds-no-one, proof.tpl-share-one-template-of-a-shared-chat-warns-and-adds-changes-and-removes-on-both, proof.template-share-the-owner-is-first-and-stays, proof.template-share-dialog-long-content, proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths, proof.template-share-a-removal-takes-access-at-once, proof.template-share-a-share-that-is-not-saved, proof.template-share-changes-only-the-list, proof.template-share-the-shared-chat-warning, proof.template-share-a-chat-admin-shares-the-templates-chat, proof.template-share-a-chat-contributor-shares-only-from-the-list | task:backend-share | test | ua:test-author-agent | none | none | owed |

Proof rows for these rules: proof.template-share-who-may-share, proof.template-share-anyone-in-the-company-with-a-role, proof.template-share-the-people-picker-finds-no-one, proof.tpl-share-one-template-of-a-shared-chat-warns-and-adds-changes-and-removes-on-both, proof.template-share-the-owner-is-first-and-stays, proof.template-share-dialog-long-content, proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths, proof.template-share-a-removal-takes-access-at-once, proof.template-share-a-share-that-is-not-saved, proof.template-share-changes-only-the-list, proof.template-share-the-shared-chat-warning, proof.template-share-a-chat-admin-shares-the-templates-chat, proof.template-share-a-chat-contributor-shares-only-from-the-list. A unit test passing in vitest is not a proof run: every proof row is still `not run` in prd/proofs.md.

## 4. Rows that need no build
None: every row is built in the front end; every row still needs its backend (task:backend-*).

## 5. Read limits
None: the in-memory API reads one template's threads and suggestions whole.

## 6. Notes for the person
- The backend task waits on nothing in the book, but it is a stored-data shape (a new object), so the object's shape is a one-way door for a person to confirm before it is built.
- A code-vs-book difference is recorded in today.md section 6; the build did not fix it.
