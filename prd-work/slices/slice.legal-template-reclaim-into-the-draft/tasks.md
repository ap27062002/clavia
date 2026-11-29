---
id: tasks.legal-template-reclaim-into-the-draft
kind: tasks
slice: slice.legal-template-reclaim-into-the-draft
change: chg.2026-11-30.legal-template-reclaim-into-the-draft
planned_by: slice-writer-word (Opus 5.5 agent, did not build the code)
status: draft
---

# Tasks: slice.legal-template-reclaim-into-the-draft

Written after the build: the front-end tasks are done on `templates-fe` against the in-memory backend (`app/src/clavia/templates/api/*.ts` on the zustand store). The real automations are owed; each replaces one api function, function for function (OWNERS.md).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.template-word-and-download.scope.back-into-the-draft | the action page front matter |
| depth | n/a: weigh.py not run (written after the build) | features.md |
| rows to cover | 2 | chg.md rules it builds |
| proofs | 4 | prd/proofs.md |
| build items | 3 | section 3 |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: api/word.ts reclaimIntoTheDraft | code-app | the action | fe:clavia/templates/api/word.ts "export async function reclaimIntoTheDraft(id: string, fromWord: FromWord = {}, opts: { keepOpen?: boolean } = {}): Promise<ReclaimResult> {" | new, searched: reclaim in app/src/clavia |
| automation: Reclaim Template Session (owed) | automation | idle timer + connector event | fe:clavia/templates/page/word/WordSessionSim.tsx "const r = await reclaimIntoTheDraft(t.id, { paras: textToParas(text) }, { keepOpen })" | new, searched: reclaim in backend/entities |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | file | status |
|---|---|---|---|---|---|---|---|---|
| task:reclaim-api | a closed session's changes go into the draft, no version, Last updated from Word | UI | code-app: api/word.ts | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | proof.template-a-closed-word-session-goes-into-the-draft-and-makes-no-version, proof.template-two-word-sessions-on-one-file-come-back-once-each | none | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:tracked-as-suggestions | tracked changes come back as their authors' suggestions | UI | code-app: api/word.ts | legal-template.reclaim-into-the-draft.r.tracked-changes-come-back-as-suggestions | proof.template-tracked-changes-come-back-as-their-authors-suggestions | task:reclaim-api | app/src/clavia/templates/api/word.ts | done on templates-fe |
| task:reclaim-automation | the idle timer and the connector call the backend reclaim with the real Word file | BE | automation: Reclaim Template Session | legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | none | backend/entities (new) | owed |

## 4. Rows the code already does
| row | source | input that makes it run | test task |
|---|---|---|---|
| legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft | fe:clavia/templates/api/word.ts "x.editorFile = { ...x.editorFile!, lastSynced: at, ...(closed ? { openedBy: [] } : {}) }" | word.test.ts "proof.template-a-closed-word-session-goes-into-the-draft-and-makes-no-version" | task:reclaim-api |

## 5. Read limits
None: each call reads one template by id; no list read in this slice.

## 6. Proofs
| proof | state |
|---|---|
| proof.template-a-closed-word-session-goes-into-the-draft-and-makes-no-version | not run |
| proof.template-two-word-sessions-on-one-file-come-back-once-each | not run |
| proof.template-tracked-changes-come-back-as-their-authors-suggestions | not run |
| proof.tpl-a-closed-word-session-goes-into-the-draft-and-makes-no-version | not run |
