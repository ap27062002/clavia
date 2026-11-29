---
id: tasks.legal-template-start-extracting
kind: tasks
slice: slice.legal-template-start-extracting
change: chg.2026-11-30.start-extracting-as-built
planned_by: slice-writer agent (Opus 5.5, templates-next-step)
status: draft
---

# Tasks: slice.legal-template-start-extracting

Written after the build. The front end is done on templates-fe with an in-memory backend; the backend tasks are owed.

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-extract | feature-template-extract.md, scope dialog |
| depth | not weighed: written after the build | n/a |
| rows to cover | 7 rules | chg.md |
| proofs | proof.extract-non-legal-is-refused, proof.extract-refused-from-the-open-dialog, proof.extract-dialog-file-types-and-a-scan, proof.extract-renamed-file-and-taken-name, proof.extract-continue-off-cancel-and-first-message, proof.extract-one-signed-contract-acme, proof.extract-msas-plan-and-wording-card | prd/proofs.md |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: Extract dialog | frontend | the dialog and Continue in Chat | fe:clavia/templates/chat/ExtractDialog.tsx "export default function ExtractDialog" | new, searched: Extract in app/src/clavia |
| code-app: startExtracting | frontend (in-memory API) | starts the run | fe:clavia/templates/api/chat.ts "export async function startExtracting(" | new, searched: startExtracting in app/src |
| automation: Extract start | automation | the real start, who may at the server | none yet | new, searched: extract in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on | status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| task:extract-dialog | the Extract from Signed Contracts dialog: files from the computer, the Repository or SharePoint, a Context note, Continue in Chat off until a file is in | frontend | code-app: Extract dialog (chat/ExtractDialog.tsx, chat/FileDialog.tsx) | legal-template.start-extracting.r.only-pdf-doc-docx-scans-included, legal-template.start-extracting.r.continue-in-chat-opens-a-chat | proof.extract-continue-off-cancel-and-first-message, proof.extract-dialog-file-types-and-a-scan | none | frontend | ua:code-app-agent | none: a handful of files | none | done on templates-fe |
| task:extract-refused-in-open-dialog | a Non-Legal viewer is refused at Continue in Chat even with the dialog open | frontend | code-app: Extract dialog | legal-template.start-extracting.r.who-may | proof.extract-refused-from-the-open-dialog | task:extract-dialog | frontend | ua:code-app-agent | none | none | done on templates-fe |
| task:start-extracting-api | startExtracting: allow('describe'), refuse an empty list, start the run | frontend | code-app: startExtracting (api/chat.ts) | legal-template.start-extracting.r.who-may, legal-template.start-extracting.r.continue-in-chat-opens-a-chat | proof.extract-non-legal-is-refused | none | frontend | ua:code-app-agent | none | none | done on templates-fe |
| task:test-start-extracting | vitest named after proof.extract-non-legal-is-refused | test | test: api/chat.test.ts, describe "Extract (LB-1503)" | legal-template.start-extracting.r.who-may | proof.extract-non-legal-is-refused | task:start-extracting-api | test | ua:code-app-agent | none | none | done on templates-fe (written; not run while writing this file) |
| task:extract-rename | settle rename in the Extract dialog (a control, or a rule change) | frontend | code-app: Extract dialog | legal-template.start-extracting.r.renaming-a-file-changes-nothing | proof.extract-renamed-file-and-taken-name | none | frontend | ua:code-app-agent | none | q.slice-start-extracting-rename | owed |
| task:extract-start-automation | the real Extract start automation and agent replace startExtracting: who may at the server, the six steps, the one and many cases | backend | automation: Extract start | legal-template.start-extracting.r.who-may, legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts, legal-template.start-extracting.r.case-one-signed-contract, legal-template.start-extracting.r.case-many-signed-contracts | proof.extract-non-legal-is-refused, proof.extract-msas-plan-and-wording-card, proof.extract-one-signed-contract-acme | none | automation | ua:automation-agent | none: reads only the contracts added | none | owed |

## 4. Rows that need no build
None: written after the build; every row above has a task.

## 5. Read limits
None: Extract reads only the contracts the person added.

## 6. Notes for the person
- The backend task is owed; nothing is stored on a server today.
