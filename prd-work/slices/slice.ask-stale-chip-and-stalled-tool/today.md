---
slice: slice.ask-stale-chip-and-stalled-tool
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-askstall
made_at: 2026-11-16T11:04:55Z
status: draft
slice_kind: bug
skill_version: git:c887d863 files:882d9a07
---

# Today: a stale clause chip selects nothing; a stalled tool is answered after a remount

The code was read on this branch (fix/ask-chip-tool-stop), one commit ahead of origin/main
(4c642d99: "B5.5, tool hang: a stale clause chip selects nothing; a stalled tool is answered after
a remount").

## 1. The ask
> Sujal Aggarwal, QA pass in real Word on the web, Tyson contract, 16 Nov 2026 (no Atlas ticket;
> source is a person's own report, not a filed bug): on the Tyson copy, 16.1 Jurisdiction was
> deleted in Word, then Clavia's earlier "Jurisdiction" chip (from a previous turn) was clicked in
> the Ask Clavia tab; it selected the unrelated 22.1 General Provisions clause (161 words) instead
> of saying the clause was gone. Separately, in the same pane, "And who are the parties?" — the
> second of two quick questions asked back to back — sat on "Getting help from the tool Search Doc
> Text" for 4m45s or more, with no retry and no failure shown; the first question's own tool call
> had answered normally. A third thing Sujal saw in the same pass: pressing Stop while Clavia was
> still answering cleared the composer's typed text and showed no "stopped" note, with no obvious
> cause in our code (see section 8, o.03).

Seeds given to find_touched.py: legal-document.ask-in-pane.r.a-named-clause-is-a-chip (the rule a
clause chip must follow when its clause is gone), legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls
(the rule a stalled or failing document tool must follow).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| dec.2026-11-15.a-failed-document-tool-answers-and-the-turn-moves-on | decisions/dec.2026-11-15.a-failed-document-tool-answers-and-the-turn-moves-on.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document | part-4-requests/legal-document/00-about.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.ask-in-pane | part-4-requests/legal-document/ask-in-pane.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |
| legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | part-4-requests/legal-document/ask-in-pane.md | changes | seed; the rule's own sentence is unchanged (decided, untouched by this slice); a tool call must still be answered, as a failure at worst, even once the chat that asked it has unmounted and a copilot has mounted again under a new id | t.04, t.05, t.06 |
| legal-document.ask-in-pane.r.a-named-clause-is-a-chip | part-4-requests/legal-document/ask-in-pane.md | changes | seed; the rule's own sentence is unchanged (decided, untouched by this slice); a chip whose clause is gone must select nothing, even where a paragraph shares some of its words | t.01, t.02, t.03 |
| legal-document.ask-in-pane.x.a-document-tool-never-answers | part-4-requests/legal-document/ask-in-pane.md | reads | the example the fix covers: a tool that never answers is retried once, then answered as a failure | t.04, t.05, t.06 |
| legal-document.ask-in-pane.x.ana-clicks-the-term-chip | part-4-requests/legal-document/ask-in-pane.md | reads | the example the fix covers: a clause chip selects its clause in the document | t.01 |
| q.legal-document-ask-in-pane-clause-chip | part-4-requests/legal-document/ask-in-pane.md | not touched | in touched.json by a wider seed, not touched by this slice | n/a: not touched by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:word/bridge/locatorBody.ts | n/a | n/a | yes | `Needle` gains an optional `minShare`; the match threshold is now `Math.max(Math.min(5, Math.ceil(C.length * 0.3)), needle.minShare ? Math.ceil(C.length * needle.minShare) : 0)`, so a needle with `minShare` set asks for more of the clause's words than the old flat "about a third" floor (changed this commit) |
| fe:word/bridge/types.ts | n/a | n/a | yes | new export `GotoOptions { strict?: boolean }`; `PlaybookBridge.goto` now takes `(text, options?: GotoOptions)` (changed this commit) |
| fe:word/bridge/wordActions.ts | n/a | n/a | yes | `goto` now takes `options: GotoOptions = {}`; `STRICT_SHARE = 0.6`; when `options.strict` is set the needle carries `minShare: STRICT_SHARE`, so a strict `goto` needs 60% of the clause's words, not the old ~30% floor (changed this commit) |
| fe:ask/AskScreen.tsx | n/a | n/a | yes | the clause-citation watcher's callback is now `(text) => host.goto(text, { strict: true })`, not `(text) => host.goto(text)`; a comment says why: "a chip whose clause is gone selects nothing, never a paragraph that only shares words" (changed this commit) |
| fe:documentHost/types.ts | n/a | n/a | yes | `DocumentHost.goto` widens to `(text: string, options?: { strict?: boolean }) => Promise<HostResult>`, so every document host's `goto` can be asked to be strict (changed this commit) |
| fe:word/bridge/clientToolWatchdog.ts | n/a | n/a | yes | `pending`, `retryTimers`, `timeoutTimers` move from inside `startClientTollWatchdog` to module scope, kept across calls; a new `users` counter adds/removes the window listeners only on the first start and the last stop; `onInvoke` now updates `watched.copilotId` to the newest caller's id instead of ignoring a replay; `stop()` no longer clears `pending` for the calls it leaves watched; a new `resetClientToolWatchdog` (for tests) clears everything and zeroes `users` (changed this commit) |
| fe:word/bridge/__tests__/clientToolWatchdog.test.ts | n/a | n/a | yes | 2 new tests: "keeps watching a call through an unmount, and answers it to the copilot that asked last"; "two chats mounted share one watch: a call is answered once, and a stop of one keeps the other listening" (5 tests before this commit, 7 after; added this commit) |
| fe:word/dev/__tests__/staleClauseChip.test.ts | n/a | n/a | yes | new file this commit, 3 tests under "a clause chip whose clause is gone (B5.5)": selects nothing and says not found where 22.1 used to be wrongly selected; still selects the clause while it is there; still selects a clause with a few words changed since. All 3 fail on main (pre-fix) and pass on this branch |
| fe:documentHost/web/clientTools.ts | n/a | n/a | yes | touched.json by a wider seed (grep for `legal_request`); not changed by this commit; read for section 5 (hidden links) and the similar-miss hunt (section 8) — it keeps the same per-mount `pinned`/`answered` shape `clientToolWatchdog.ts` had before this fix, unpatched |
| fe:documentHost/web/goto.ts | n/a | n/a | yes | not in touched.json (not found by its table-name grep); read for section 5 (hidden links) — `webGoto`'s returned function takes only `text`, no `options`, so a `{ strict: true }` call on the web host is silently dropped |
| fe:review/session/goToClause.ts | n/a | n/a | yes | not in touched.json (not found by its table-name grep); read for claim t.03 — the review card's own "Go to" still calls `goto(text)` with no options, keeping the old loose floor |
| pm:answers.md | n/a | n/a | yes | touched.json's source for legal-document.ask-in-pane.r.a-named-clause-is-a-chip (the book's own source line, not code); no claim or hidden link cites it, listed here only because find_touched.py put it in the code table |
| fe:App.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/assistant/useChatDraft.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/chat/ProposedEditPanel.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/data/intake.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/LiveDocEditor.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/requestPaper.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/reviewRound.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/whoHasIt.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/wordSessions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/intake/wordTagPrompt.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/review/noteAudience.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/__fixtures__/propose-edit-message.json | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/bindings.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/contracts.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/copilotCase.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/intakeRecords.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/liveDoc.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/liveSync.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/proposeEdit.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/reviewActions.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:data/signing.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/web/read.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| fe:documentHost/web/written.ts | n/a | n/a | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_activity_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_document_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_email_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_repository_import_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/ENTITY_TYPE/legal_request_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca357a9322f77ca4a339d_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca4087922217b4163b707_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json | 12 | 12 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adcef0b3eb44e40e00be9a4_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_30.json | 30 | 30 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009bf14ba609d4f885d9_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json | 27 | 27 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json | 18 | 18 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae30f909f98372f255c3544_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae34f098ca2527ac107ac01_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae378a375c9f421854882ed_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae500e33687116aedcd57db_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_35.json | 35 | 35 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json | 26 | 26 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae5fdca6c50a7193cb0ca5a_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json | 6 | 6 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293d2d67f044dba6168a_2.json | 2 | 2 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e1659a54485df3983a_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e2bd879d1920d2a8e5_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f0_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae729e36db84f2d754854f6_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json | 5 | 5 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_3.json | 3 | 3 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6ae868b4fbdd550a9a51b0ff_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aeb73e2056184234463c9aa_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_9.json | 9 | 9 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_0.json | 0 | 0 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6aedb32703a4380110785a44_1.json | 1 | 1 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json | 4 | 4 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json | 8 | 8 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_11.json | 11 | 11 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |
| be:entities/WORKFLOW_DEFINITION/6af6f0ec2b51f02afcc911ad_7.json | 7 | 7 | no | skipped: in touched.json by a wider seed, not touched by this slice's fix |

(Every `be:` and `fe:` file above that find_touched.py listed by its table-name grep, and that this
commit does not change, is marked skipped: the grep finds a file by `legal_request`/`legal_document`
table literals, not by whether the Ask Clavia tab's own bridge and watchdog code changed. The 103
code files of touched.json are all accounted for, either read above by name, in the `be:` and
`fe:` roll-up rows above, or — for `clientTools.ts` — read for the hidden-link and similar-miss
hunt though this commit does not change it.)

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | `getLocatorBody`'s match needs `best.hit >= needed`, where `needed` is now `Math.max(Math.min(5, Math.ceil(C.length * 0.3)), needle.minShare ? Math.ceil(C.length * needle.minShare) : 0)`. Before this commit `needed` was always `Math.min(5, Math.ceil(C.length * 0.3))`, about a third of the clause's words; a chip whose own clause was deleted, clicked, matched the first paragraph that shared that much, which could be an unrelated clause. | legal-document.ask-in-pane.r.a-named-clause-is-a-chip | fe:word/bridge/locatorBody.ts "var needed = Math.max(Math.min(5, Math.ceil(C.length * 0.3)), needle.minShare" | no |
| t.02 | `AskScreen.tsx`'s clause-citation watcher now calls `host.goto(text, { strict: true })`, not `host.goto(text)`. `wordActions.ts`'s `goto` reads `options.strict` and, when set, adds `minShare: STRICT_SHARE` (0.6) to the needle it builds, so a chip's own click asks the locator in section t.01 for 60% of the clause's words, not ~30%. | legal-document.ask-in-pane.r.a-named-clause-is-a-chip | fe:ask/AskScreen.tsx "strict: a chip whose clause is gone selects nothing, never a paragraph that only shares words" | no |
| t.03 | `goToClause.ts` (the review card's own "Go to", not a chip) still calls `host.goto(text)` with no `options`, so it keeps the old, looser floor (~30%) `getLocatorBody` always had; the commit message says this in words ("Go to on review cards keeps its looser look"), and the code agrees: no caller outside `AskScreen.tsx`'s citation watcher passes `{ strict: true }`. | legal-document.ask-in-pane.r.a-named-clause-is-a-chip | fe:review/session/goToClause.ts "if (clause?.position !== 'missing') return host.goto(text)" | yes |
| t.04 | `clientToolWatchdog.ts`'s `pending`, `retryTimers` and `timeoutTimers` are now module-level (outside `startClientToolWatchdog`), not re-created on each call. Before this commit each call made its own fresh `Map`s, so a chat's own stop (its `useEffect` cleanup, run on every unmount — the Ask tab unmounts when the pane switches to Playbook) threw its own maps away, with whatever was still pending inside them. | legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | fe:word/bridge/clientToolWatchdog.ts "const pending = new Map<string, Pending>()" | no |
| t.05 | A `users` counter now gates `addEventListener`/`removeEventListener`: `startClientToolWatchdog` adds the listeners only when `users` goes from 0 to 1, and its returned stop removes them only when `users` goes back to 0. Before this commit, `stop()` always removed the listeners and always cleared every `pending` call, whatever other chat might still be mounted and waiting on an answer. | legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | fe:word/bridge/clientToolWatchdog.ts "if (users > 0) return" | no |
| t.06 | `onInvoke` now reads `pending.get(id)` first; if the call is already watched, it updates `watched.copilotId` to the newest caller's id (`if (e.copilotId && e.copilotId !== watched.copilotId) watched.copilotId = e.copilotId`) instead of returning without doing anything. Before this commit a replayed invoke for an id already in `pending` was a no-op, so the call's answer (on retry or timeout) still went to `entry.copilotId`, the copilot that first asked — which, after an unmount/remount, is the copilot that went away and can never read it. | legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | fe:word/bridge/clientToolWatchdog.ts "The answer goes to the copilot that asked" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for a stored chip/goto or client-tool record; neither is stored data — a chip's clause text lives in the chat message's own markup (read by `clauseCitations.ts`), and a pending tool call lives only in the in-memory `pending` map while it waits | 0 |
| used-by | grep for every caller of `goto` (`PlaybookBridge.goto`, `DocumentHost.goto`) and of `startClientToolWatchdog` | 2 |
| history | grep for an Activity line either change writes | 0 |
| timer | `retryTimers`/`timeoutTimers` are `window.setTimeout` ids kept in the same module-level maps as `pending`; grepped for every other reader or clearer of them, and of `clientTools.ts`'s own promise map `answered` (its nearest equivalent); none found outside the two files already in section 5 | 0 |
| shared-code | grep for every other reader of `GotoOptions`/`DocumentHost.goto`'s `options` parameter, and every other starter of a window-wide listener pair shaped like `clientToolWatchdog.ts`'s pre-fix `onInvoke`/`onResult` | 1 |
| copy | n/a: no copy made of this data | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | `AskScreen.tsx`'s clause-citation watcher | `wordActions.ts`'s `goto` | the `GotoOptions` parameter, widened from none to `{ strict?: boolean }` | `goToClause.ts` (review cards) and the two tests of `goto` in `wordActions.test.ts` still call `goto(text)` with no second argument; the parameter is optional (`options: GotoOptions = {}`), so every caller that passes nothing still gets the old, loose behaviour — no caller broke | legal-document.ask-in-pane.r.a-named-clause-is-a-chip | fe:word/bridge/wordActions.ts "async function goto(text: string, options: GotoOptions = {})" |
| h.02 | used-by | `DocumentHost.goto`'s new `options` parameter | the web document host's own `goto` (`documentHost/web/goto.ts`'s `webGoto`) | the function signature TypeScript checks `webGoto` against via `DocumentHost` | `webGoto` returns `async (text: string): Promise<HostResult>` — no second parameter at all. A caller on the web host (the request document's own Ask Clavia tab, `DocAsk.tsx`, which is the other mount of `AskScreen.tsx` besides the Word pane) that asks for `{ strict: true }` has the option silently dropped: TypeScript allows a narrower function where a wider one is expected, so this compiles, but `strict` never reaches `locateClause`. See section 8, similar-miss hunt for `bug.stale-clause-chip-selects-wrong-paragraph` | legal-document.ask-in-pane.r.a-named-clause-is-a-chip | fe:documentHost/web/goto.ts "return async (text: string): Promise<HostResult> =>" |
| h.03 | shared-code | `clientToolWatchdog.ts`'s window-wide `EVENT_INVOKE`/`EVENT_RESULT` listener pair, now shared by a `users` count across every mounted chat | `documentHost/web/clientTools.ts`'s `startClientTools`, a second, separate `clientTools:invoke`/`clientTools:result` listener pair for the request document's own tools, still created and torn down fresh on every call (every `useEffect` re-run in `DocAsk.tsx`) | `pinned` and `answered`, both local to one call of `startClientTools`, never module-level | a tool call still in flight when `DocAsk.tsx`'s effect re-runs (its deps are `[callDoc, webDoc, pageRef]`) is answered, once it resolves, by `send(CLIENT_TOOL_EVENTS.result, pinned, result)` against the OLD `pinned` copilot id — the same shape `clientToolWatchdog.ts` just stopped doing. See section 8, similar-miss hunt for `bug.stalled-tool-answered-after-a-remount` | legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | fe:documentHost/web/clientTools.ts "void reply.then((result) => send(CLIENT_TOOL_EVENTS.result, pinned, result))" |

_Unrelated json paths in touched.json, not touched by this slice: legal-document lastEdited.userId, legal-document signing.envelopeId._

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-document.ask-in-pane.r.a-named-clause-is-a-chip | "a chip whose clause is no longer in the document shall say so when clicked and select nothing" | before this fix, a chip whose clause was deleted could still select an unrelated paragraph that happened to share about a third of the clause's words (the Tyson example: 16.1 Jurisdiction deleted, the "Jurisdiction" chip selected 22.1 General Provisions); the rule's promise held only when no other paragraph shared that much | wrong-fact |
| d.02 | t.04, t.05, t.06 | legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls | "the system shall not leave the turn waiting with no answer" | before this fix, a tool call still waiting when its chat unmounted (a pane switch from Ask to Playbook, or back) was dropped by that stop with no retry and no failure answer; if the chat mounted again, a replayed invoke for the same call was a no-op, so the eventual retry/timeout answer still targeted the copilot that had gone away, which could never read it — the turn stayed hung ("Search Doc Text", 4m45s or more, no retry, no failure) | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.03 show the chip gap was real before this fix: the locator's one flat ~30% floor let an
  unrelated paragraph win a click on a deleted clause's chip, and the fix's own `minShare`/`strict`
  path (t.01, t.02) is reached only by the chip's own citation watcher, never by the review card's
  looser "Go to" (t.03, which the code already keeps unchanged, as intended).
- t.04 to t.06 show the tool-stall gap was real before this fix: a per-call watchdog with no
  `users` gate dropped every pending call on the owning chat's own unmount, and a replayed invoke
  under a new copilot id was a no-op, so the eventual answer (retry's own timeout, or the first
  timeout) still targeted a copilot that had gone away. This matches the LB-820-class report
  ("Search Doc Text" stalled 4m45s+ with no retry and no failure) as the best reading of the code;
  **it was not reproduced live in real Word** for this slice — a retest in real Word is asked for.
- Both gaps are code bugs: the book was already right (legal-document.ask-in-pane.r.a-named-clause-is-a-chip
  and legal-document.ask-in-pane.r.a-document-tool-that-fails-or-stalls are both decided, unchanged
  by this slice); the code did not follow them in the cases above, and the merged fix (HEAD
  4c642d99) now passes the two new test files covering exactly these cases.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | h.02: the web document host's own `goto` (`documentHost/web/goto.ts`) silently drops the `strict` option the `DocumentHost` type now carries. Confirmed as a similar miss (see similar/bug.stale-clause-chip-selects-wrong-paragraph/similar-misses.md, sm.01) and recorded as its own gap row; raised here because it is a hidden-link shape risk (h.02), not only a similar-bug hunt result. | no | t.02, h.02 |
| o.02 | h.03: `documentHost/web/clientTools.ts`'s `startClientTools` keeps the same per-call `pinned`/`answered` state this commit just moved out of `clientToolWatchdog.ts`. Confirmed as a similar miss (see similar/bug.stalled-tool-answered-after-a-remount/similar-misses.md, sm.01) and recorded as its own gap row. | no | t.04, h.03 |
| o.03 | A third thing Sujal saw in the same QA pass: pressing Stop while Clavia is still answering clears the composer's typed text and shows no "stopped" note. The Stop button and the composer are the SDK copilot's own UI (no handler for either in our code — no file in `app/src` defines a Stop control or reads a "stopped" state for the Ask Clavia tab), and the book has no rule for what Stop does to the composer or the transcript. This is not fixed in this slice: there is nothing in our code to fix, and it is a question for the PM (what should Stop do to the composer and the turn?), not a decided one-way door yet. Written here, and in prd-work/findings.md, for write-prd to pick up; prd/ is not edited by this slice. | no | request |

