---
nebula: 3
slug: "word-addin"
name: "Word add-in"
summary: "The ChargePoint Word add-in rebuilt inside Legal Brain under /word: Ask (copilot with Word tools) and the playbook review, and the orbit entities behind them."
entities: [{"kind":"automation","name":"Legal Document | Word Add-in"},{"kind":"automation","name":"Legal Document | Sync Now"},{"kind":"automation","name":"Chargepoint | Legal Use Case | Sending Agreement for Analysis"},{"kind":"automation","name":"Legal Playbook | Refine With AI"},{"kind":"object","name":"Chargepoint | Document Text"},{"kind":"agent","name":"Legal Brain Word Assistant"}]
planIds: []
updatedAt: "2026-11-10T12:00:00.000Z"
---
The Word add-in is two pages of the Legal Brain app that Word opens in its task pane: `/word` (Ask) and `/word/playbook` (the playbook review). The app code is in `app/src/word`; the scope, the PM questions and a dated log of every orbit change are in `prd-work/word-addin/scope.md`. This page lists the backend pieces on orbit and what is still open.

## The backend pieces

| Piece | Id | Made or changed | Used by |
|---|---|---|---|
| Agent "Legal Brain Word Assistant" | `legal_brain_word_agent` | Made 2026-10-30, a copy of QA's `enterprise_search_agent` settings | Ask (`app/src/data/wordAsk.ts`). JSON: `word-addin/agent-legal-brain-word-agent.json` |
| Automation "Chargepoint \| Legal Use Case \| Sending Agreement for Analysis" | `6a6748003e134e549715ae8c` | Changed 2026-10-31, deployed version 7 (draft 169) | Playbook Run. File: `entities/WORKFLOW_DEFINITION/6a6748003e134e549715ae8c_7.json` |
| Automation "Chargepoint \|\| Refine With AI" | `6ab4da6257877b064e8fe265` | Changed 2026-10-31, deployed version 3 | Edit with AI. File: `entities/WORKFLOW_DEFINITION/6ab4da6257877b064e8fe265_3.json` |
| Object "Chargepoint \| Document Text" | `chargepoint_document_text` | Not changed. Already on orbit with QA's two fields | The one row the analysis reads the open document from |
| Data source "Word add-in \| Analyse document" | `e_6ae4e0ef417713780eed649c` | Made 2026-10-30, on the global page | `ANALYSE_PLAYBOOK_DOCUMENT` in `app/src/data/wordPlaybooks.ts` |
| Data source "Word add-in \| Refine clause" | `e_6ae4e0ef417713780eed649f` | Made 2026-10-30, on the global page | `REFINE_PLAYBOOK_CLAUSE` |
| Data source "Word add-in \| Save document" | `e_6ae539ee417713780ef28e7d` | Made 2026-10-31, on the global page | `SAVE_DOCUMENT`: writes the document's two fields with the object's checks off |
| Test playbook "Word add-in test — Mutual NDA Playbook for Vendor Agreements" | `e_playbook` `e_6ae4f5a67a5baa53a960a743`, artifact `e_6ae4f5a6b4f0d14b27645e7c` | Made 2026-10-30, owned by the tester, shared with no one | Something to run on the Playbook page |

The data source and agent JSON in `word-addin/` were read from orbit on 2026-10-31.

Linked to the "Legal Brain" solution on 2026-10-31: both automations, the object and the agent (link rows `e_6ae54bbb417713780ef39699`, `e_6ae54bbbb4f0d14b276c8e2c`, `e_6ae54bbb417713780ef3969d`, `e_6ae54bbbb4f0d14b276c8e2f`). The data sources belong to the app's global page and cannot be linked. The shared "Simple Call LLM" automation (`66dfd76eb70dad256986b784`) is only used, so it is not linked.

## Live sync with the request page (LB-535, LB-433)

While the pane is open in Word, the document's words and its comment changes cross between Word and
the request page in seconds, not at the next file read (about a minute, since Word for the web
writes the file to SharePoint about once a minute). Book rules:
`legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds`,
`legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open`,
`legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds`.
The backend is Naman Kumar's, deployed on orbit 2026-11-10; the app side is `app/src/word/live`.

| Piece | Id | Made or changed | Used by |
|---|---|---|---|
| Automation "Legal Document \| Word Add-in" | `6af2f21a5fccb60184f194bb` | Made 2026-11-10, version 4 | The pane's live sync (`app/src/word/live/loop.ts`). File: `entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json` |
| Automation "Legal Document \| Sync Now" | `6af2b44dbee3263b44ea6eed` | Made 2026-11-10, version 7 | The request page's 2-second ask while Word is open (`app/src/clavia/intake/LiveDocEditor.tsx`). File: `entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json` |
| Data source `WORD_ADDIN_SYNC` | `e_6af310f658206354bd1b6d84` | Made 2026-11-10 with `create_code_app_data_sources` on code app `app-7d0745e1e831` | `useWordAddinSync` in `app/src/data/wordAddinSync.ts` |
| Data source `SYNC_DOCUMENT_NOW` | `e_6af310f658206354bd1b6d87` | Made 2026-11-10 with `create_code_app_data_sources` on code app `app-7d0745e1e831` | `useSyncDocumentNow` in `app/src/data/wordAddinSync.ts` |

Both automations are linked to the "Legal Brain" solution (`e_6ad809ea14919005cd488483`), linked by
Harshal Kotti through UnifyApps Headless (`entity read automation`) on 2026-11-10; Naman Kumar built them. The data sources belong to the app's global page and cannot be linked.

**The add-in's calls** (`Legal Document | Word Add-in`, one `op` per call, one call in flight):

- `find {url}`: the Clavia document behind Word's file address, `{documentId, readOnly}`. Not a
  Clavia document, or read only: the pane stops.
- `apply {documentId, fileB64, comments?}`: Word's file (Office.js `getFileAsync`, compressed) is
  merged into the live doc, and with `comments: true` Word's comments into the threads. Sent once on
  opening, about 1 s after Word's typing settles, and after the pane writes. `busy` is sent again
  1 s later, up to 10 times.
- `changes {documentId}` every 2 s: the page's edits Word lacks, each `{kind, after, before,
  wordWas, paragraphs[runs]}`, written between the `after` and `before` paragraphs (matched by their
  last 60 letters and digits) as tracked changes; skipped while the cursor is in them or a neighbour
  is gone. `needApply` means send Word's file first. `ooxml` and `skipped` are not used.
- `comments {documentId, word}` every 2 s when Word's comments are unchanged since the last
  `apply`: the ops Word lacks (`resolve`, `reopen`, `reply`, `delete`, `add` with `search` and a
  0-based `occurrence`). When any is made, Word's file goes again with `comments: true`.

**The page's call** (`Legal Document | Sync Now`): `{documentId, source: "page", mergeEveryChange:
true}` every 2 s while the document has a live Word session and the tab is in view, before the
usual `sinceRev` read; failures back off to a minute.

**The manifest.** `TaskpaneId` is `Office.AutoShowTaskpaneWithDocument` and the version is
1.0.1.0, so a file marked by `Legal Document | SharePoint` (v21) opens the pane by itself. The
manifest has to be uploaded again for this to take effect.

**Limits** (Naman Kumar, LB-535 and LB-433, 2026-11-10). What the pane writes is under the Word
user's name: tracked changes, and Clavia comments and replies with "<name>: " in front (asked as
`q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name`). Tables and
paragraphs both sides changed are not live. Desktop Word is untested. A Word without WordApi 1.4
gets no comment sync and untracked deletions; without 1.6 it finds typing on the 2-second round.

## What was changed in the two automations, and why

1. **Prompt.** The 4 clause steps now carry QA's newer provision prompt (12,360 characters); orbit's draft had an older one.
2. **AI models.** The 3 models both automations named exist on neither QA nor orbit, so every AI step failed at once. They now use orbit's "Gemini 3.8 Flash" `e_6a99485e23bc207a6a930872`. The "[Medium Thinking]" version writes `<think>` text before its JSON, which the JSON step cannot read.
3. **TypeSafe connection.** Step "Pick an option" (`n_IQErb`) pointed at a QA-only connection. It now uses orbit's "TypeSafe AI Connection" `6aca7ca9b469d5555acc4b8c`.
4. **Where clause results go.** The 16 Send MQTT steps publish on topic `signalRecommendation` under Legal Brain (`app-7d0745e1e831`), not `chargepoint-legal-plugin`. A run takes about 10 minutes and the request that starts it is cut after about 60 seconds, so the pane reads clauses from this feed (`useClauseStream`).
5. **Each clause's own wording.** The 4 publish steps that send `positions` read them from `items[0]` of the run's shared `issues` list, so every clause after the first carried the first clause's suggested wording. Each now reads its own clause's diff step, as the "Add item to list" step before it does. This bug is in QA's copy too.

## Still open

- **"Which playbook fits?" fails.** Orbit's "TypeSafe AI Connection" has no API credits left ("billing_error"). Credits, or another connection, are needed.
- **One agent is missing.** The analysis's agent branches (`n_kMs9M`, `n_73dJW`, `n_izRVd`, `n_uU3K0`, `n_inv1`–`n_inv4`) call `e_6a6289636454dc4d222a3608`, which exists on neither QA nor orbit. Normal runs did not reach them.
- **Only 4 publish steps carry `artifactsId`.** The pane matches a message to its run by `artifactsId`; the 4 steps on the `n_fan` branch do not send it, so their clauses are ignored.
- **Answer quality.** "Gemini 3.8 Flash" is a stand-in for QA's missing models. Whether its legal reading is good enough is a PM question.
- **Shared document row.** Every run writes the same single `chargepoint_document_text` row, so two people running at once overwrite each other (PM question 3 in the scope).
