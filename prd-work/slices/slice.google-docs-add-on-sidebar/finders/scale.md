---
finder: scale
slice: slice.google-docs-add-on-sidebar
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The erase must take "however many there are". At the load target of 200 runs a day, each writing one review clause row per playbook clause, 90 days of Google runs come to tens of thousands of rows. The only delete in the review automation (_45) takes one page of 500 review clause rows at offset 0. An erase timer built the same way stops at 500 rows a run, and the clause words outlive the GDPR erase. | Erase is the one action of the slice with no code yet. Its first build will copy the pattern next to it, and nothing in the book or the code bounds the count. | be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_45.json "storage_by_unifyapps_delete_records" · target.google-docs-sidebar-load · google-docs-add-on.erase-a-run.r.after-90-days-with-no-run |
| scale.2 | Code.gs refuses any write of more than 200 requests, and the engine never splits one. A word-level rewrite of a long clause (an insertText plus a deleteContentRange for each change, plus heading styles), or Accept changes on a clause with many of the other side's suggestion ids, goes past 200. That Apply is then refused with a 400 that is neither "revision" nor "suggest", so the card shows a plain error. | Word has no such cap, so the Word pane's cards were never sized against one. The limit lives in the add-on, the request count is made in the page, and nothing ties the two. | fe2:Code.gs "var MAX_REQUESTS = 200;" · fe:gdocs/engine/requests/build.ts "for (const edit of edits) {" |
| scale.3 | While the Ask tab is open, the selection is polled every 2 s, one Apps Script call each: 1,800 calls an hour for each open sidebar, or 36,000 an hour at the load target of 20 people. They count against each person's Apps Script quota, and they share the one google.script.run path with reads and writes. A queued apply can then pass its 60 s write limit and end as unconfirmed. | Word reads the selection from an in-process event. Here every poll is a server call on Google's quota, and nothing stops it in a tab left open all day. | fe:gdocs/GoogleDocsPane.tsx "const SELECTION_EVERY_MS = 2000" · fe:gdocs/bridge/postMessageTransport.ts "export const DEFAULT_TIMEOUTS: Timeouts = { hello: 10_000, read: 30_000, write: 60_000 }" |
| scale.4 | Every Ask tool call reads the whole Google Doc (`docs.get(INLINE)`, every tab, with suggestions inline), and asks once more on failure. One apply reads it twice (to find the clause and to verify), and again after a revision clash. Each read goes through Apps Script and postMessage under a 30 s limit. For a long contract with many tabs and suggestions, a turn with several tool calls is several full reads, and one slow read fails the tool or the apply. | Word reads ranges in the open file, while the sidebar pulls the full Docs JSON over a relay for each step. The cost grows with the document's size and the number of tool calls, which no target sets. | fe:gdocs/ask/googleAskAccess.ts "const document = await docs.get(INLINE).catch(() => docs.get(INLINE))" · fe:gdocs/engine/apply.ts "model = readModel(await run.docs.get(INLINE));" |

The other limits.md rows do not decide anything here. fe:data/wordAsk.ts:81 (50) reads the model list. _45 line 1329 (500) reads one playbook's clause keys, and a playbook has far fewer than 500 clauses.
