---
who: Sujal Aggarwal
date: 2026-11-10
kind: request
part: part-4-requests
---

Request from Sujal Aggarwal (developer), Atlas LB-541, written into the book on LB-542. To be confirmed by the PM, Apoorva Ankit (asked on LB-542 on 2026-11-10). Saved word for word below.

On an intake request's Documents tab, the document's side pane gets two working tabs: Playbook and Ask Clavia. Playbook runs a playbook analysis on the request's live document: pick a playbook, run it, see progress, a risk bar, a filter and search, the clause list worst first, and for each clause a suggestion card with a position picker (Starting Position, Fallback 1..N), Edit with AI, Apply as tracked change / Apply without tracking / Apply with comment, Undo, and View playbook clause. Ask Clavia is a chat with Clavia (clavia_agent) that has document tools: it reads the document, answers quoting it, and proposes edits as clause cards the person applies. It is the same UI as the Word add-in's Playbook and Ask tabs. Decisions: 1) only on the request Documents tab for now; 2) Apply writes a tracked change into the request's live document; 3) Ask Clavia is the real agent with document tools; 4) who may run the analysis and apply: the person who created the request, and legal; everyone else sees results read only, checked on the server too; 5) states and versions as the Clavia prototype: not run (with Run the suggested playbook), running in 3 steps, failed with Re-run, playbook changed with Re-run, can't read this document, nothing to change, every clause reviewed, and a new document version marks the last run outdated with Re-run. Open: 6) do the chats from a document show in the app's History? recommended no; 7) may other requesters see the results read only? recommended yes.
