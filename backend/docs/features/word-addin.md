---
nebula: 3
slug: "word-addin"
name: "Word add-in"
summary: "The ChargePoint Word add-in rebuilt inside Legal Brain under /word: Ask (copilot with Word tools) and the playbook review, and the orbit entities behind them."
entities: [{"kind":"automation","name":"Chargepoint | Legal Use Case | Sending Agreement for Analysis"},{"kind":"automation","name":"Legal Playbook | Refine With AI"},{"kind":"object","name":"Chargepoint | Document Text"},{"kind":"agent","name":"Legal Brain Word Assistant"}]
planIds: []
updatedAt: "2026-10-31T02:00:00.000Z"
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
