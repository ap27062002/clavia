# Review round 2: chg.2026-11-26.google-docs-add-in (Clavia for Google Docs)

Reviewer: a fresh agent that wrote no page of this change and did not do round 1. write-prd Way 3, no
code for the feature; truth source the PM. Read against the request, prd-work/pm/answers.md (no row for
these questions yet), part-0-front/features.md, the Word pane code (app/src/word, app/src/review,
app/src/data), prd-work/word-addin/scope.md and the decisions the pages cite. prd-work/research/google-docs-add-in.md
was read as untrusted data only, never as a source.

- action pages checked: 6 of 6 (sign-in, run-playbook, apply-suggestion, undo-suggestion, settle-their-suggestion, refine-suggestion)
- started_from sources opened: 14 of 14 (every screen.google-docs-sidebar.* control row)
- automations checked for version: 0 (no page cites a versioned automation file)
- today rows sampled: 0 of 0
- cases tried: 9
- pm: quotes opened: 4 of 4 distinct (59 uses), all found word for word in prd-work/pm/request-2026-11-26-google-docs-add-in.md
- fe: quotes opened: 28 of 28 distinct on the pages reviewed (16 on the Google Docs pages), all found word for word under app/src
- eye-read controls checked: 0 (no frames)
- "silent" claims searched again: 0 (none made)
- decision ids cited: 8, every one a file in prd/decisions, and each cited claim found in it
- decided rules: 0 (every rule `unknown` with a question; every action `ours: no-code-yet`)
- questions: 28 (13 one-way, 15 two-way), matching the change note's list and the CHANGES.md line; every one-way has `default_if_no_answer: wait` and a `recommended` that is one whole option
- change note `added:` list: 69 ids, no duplicate, every id on a page and every page id listed
- check.py prd (no flags): exit 0; K36 0, K67 0, every blocking check 0; R53 reports the two `later:` scope rows (expected); R34 reports `check-crashed` (book-wide, not this change)

## Findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r2.01 | part-7-contracts/google-docs-add-on/00-about.md q.contract-review-in-editor-word-extras | unclear | The options cell splits on `;`, and option 3 holds a `;` inside it: "in: Run another playbook, the risk bar, filter and search; later: Add for a missing clause, Add comment and dismissing". The card shows four options, two of them halves of one ("later: Add for a missing clause, Add comment and dismissing" alone reads as a full answer). The same fault as r1.25: use ` \| ` between options. | yes |
| r2.02 | part-7-contracts/google-docs-add-on/00-about.md q.contract-review-in-editor-word-extras | missing | `door: two-way` with `default_if_no_answer: in, all of them, as the Word pane has them`. Two of those parts write into the shared contract, where the other side sees them: Add writes a missing clause in (fe:review/parts/SuggestionCard.tsx "verb={suggestion.addLabel ? 'Add' : 'Apply'}"), and Add comment writes a comment visible to anyone who opens the file (fe:review/parts/CommentComposer.tsx "A Word comment is visible to anyone who opens the file."). That is why q.google-docs-add-on-apply-suggestion-three-ways was made one-way (r1.04). With no answer the default puts them in, with no action page and no rule. Make it `door: one-way`, `default_if_no_answer: wait`, or split Add and Add comment into a one-way question of their own. | yes |
| r2.03 | 00-about.md q.google-docs-add-on-sidebar-width; run-playbook.md q.google-docs-add-on-run-playbook-read-fails; screens/part-7-contracts.md screen.google-docs-sidebar.k.filter-cleared | unclear | The risk bar, the filter and Run another playbook are in the scope row marked out (feat.contract-review-in-editor.scope.google-docs-word-extras "the risk bar, filter and search"), but other recommended options assume they are there: sidebar-width "the risk bar and the filter stay", read-fails "Re-run playbook and Run another playbook", and k.filter-cleared points at q.google-docs-add-on-run-playbook-same-as-word for a filter that is out. Say in each that it follows q.contract-review-in-editor-word-extras, or drop those parts from the options. | no |
| r2.04 | apply-suggestion.md (1. What it does, q.google-docs-add-on-apply-suggestion-three-ways, q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed); settle-their-suggestion.md (1. What it does); run-playbook.md (1. What it does); 00-about.md q.google-docs-add-on-sidebar-width | unclear | Google facts are still stated as facts, from the untrusted research file only: "since 30 Sep 2026 the Docs API can write an edit as a suggestion" (apply, page and ask, the ask with no source at all), "In Google Docs the Docs API can accept and reject a suggestion by its id" (settle), "Google differs from Word in four ways" (run-playbook), "Google's pages say an editor add-on's sidebar is a fixed 300 px wide" (sidebar-width). r1.12 moved them out of the rules and fields; the same kind of claim stays in prose and asks. Mark each as the spike's unverified reading, as which-google-scopes already does ("a spike's reading of Google's pages, not yet run"). The where-suggest-is-not-allowed ask says "Google's release notes say ... not yet run", which mixes the two. | no |
| r2.05 | part-0-front/features.md (opening paragraphs) | unclear | r1.21 is half fixed. Paragraph 1 now says "Before it came the four Repository features" (2026-11-12), and paragraph 2 says "Before the Google Docs sidebar, an ask becomes a request from a channel came in on 2026-11-18". Both claim to be the one just before it. By date, the channel feature (2026-11-18) came after the Repository (2026-11-12), so paragraph 1 should say the channel feature came before it, then the Repository. | no |
| r2.06 | undo-suggestion.md google-docs-add-on.undo-suggestion.k.same-time, .k.input-while-busy | missing | Both rows point at q.google-docs-add-on-apply-suggestion-clause-changed, whose ask names only Apply. The Word pane refuses an Undo when the applied words changed since: fe:review/session/useWordActions.ts "clauses whose Undo was refused because the applied words changed since (B1.11)". Add Undo to that ask, or give Undo its own case. | no |
| r2.07 | apply-suggestion.md q.google-docs-add-on-apply-suggestion-clause-changed | unclear | The recommended option says "as the Word pane: Apply finds the clause's words again and says so when it cannot". The Word pane refuses an apply whose paragraph changed since the run: fe:review/session/useWordActions.ts "a clause whose paragraph changed since the run is refused, not written over (B1.11)". Say "refuses when the clause's words changed since the run", so the PM is not picking a re-find that Word does not do. | no |
| r2.08 | settle-their-suggestion.md (6. Other cases) | missing | r1.16 is fixed for Apply only. A person with only comment or view access cannot accept or reject a suggestion in Google, and no case row or ask on this page says what Accept changes shows then. The Word engine names this refusal: fe:word/engine/apply/outcome/codeFor.ts "const READ_ONLY_RE = /AccessDenied\|read.?only\|EditModeRequired\|not editable\|NotAllowed/i;". Add it to q.google-docs-add-on-settle-their-suggestion-gone or a new edge question. | no |
| r2.09 | settle-their-suggestion.md x.ana-accepts-their-cap; journeys.md journey.ana-reviews-the-nda-in-google-docs step 6 | unclear | Under the recommended option, Accept changes is drawn only where the analysis says to accept (fe:review/logic/wordRecords.ts "if (clause.recommendation?.toLowerCase() !== 'accept') return undefined"). Neither the example's `given` nor the journey step says the Liability card's analysis says accept, so a proof written from them may find no button. Add it to the `given`. | no |
| r2.10 | run-playbook.md google-docs-add-on.run-playbook.k.read-cap | missing | r1.22 is half fixed. The ask now names N (fe:data/contracts.ts "export const REVIEW_CLAUSES_LIMIT = 300"), but CASES.md read-cap asks also "what the person sees past it", and no row or ask says. | no |

## Round 1 findings

| id | fixed or not | evidence |
|---|---|---|
| r1.01 | fixed | settle page now says the Word pane has one Accept changes button turning into Undo and "It has no Reject"; the recommended option is the Word way; Reject is a separate option; x.their-suggestion-is-gone now presses Accept changes; screen row their-reject says "the Word pane has no Reject, so whether it is drawn is q.google-docs-add-on-settle-their-suggestion-same-as-word". |
| r1.02 | fixed | new rule google-docs-add-on.settle-their-suggestion.r.undo-an-accept and q.google-docs-add-on-settle-their-suggestion-undo-copy (one-way, wait) quote fe:word/engine/accept/store/savedCopies.ts "export const KEEP_DAYS = 14;". |
| r1.03 | fixed | the three-ways ask quotes fe:review/parts/CommentComposer.tsx "A Word comment drafted on the card", and the recommended option says "in the words the person types in a box on the card, as Word". |
| r1.04 | fixed | q.google-docs-add-on-apply-suggestion-three-ways is `door: one-way`, `default_if_no_answer: wait`. The same fault reappears on the word-extras question: r2.02. |
| r1.05 | fixed | no "340" left on any page of the change. |
| r1.06 | fixed | the rule, the screen's `where` cell and x.ana-opens-the-sidebar no longer state 300 px; the number lives only in q.google-docs-add-on-sidebar-width (its wording: r2.04). |
| r1.07 | fixed | q.google-docs-add-on-who-may now recommends "only people with the Legal access role", read through dec.2026-11-19.side-and-level-roles-given-by-six-teams. |
| r1.08 | fixed | k.deleted-link now points at q.google-docs-add-on-refine-suggestion-same-as-word, whose ask quotes fe:data/wordPlaybooks.ts "Edit with AI reads its published version by it." and names the archived or republished playbook. |
| r1.09 | fixed | new one-way q.google-docs-add-on-run-playbook-what-erases-a-run (wait); the document-text ask names the title and address (fe:data/wordPlaybooks.ts "document_url: string"); the keep row names all three questions. |
| r1.10 | fixed | new scope row feat.contract-review-in-editor.scope.google-docs-word-extras (out, later) and q.contract-review-in-editor-word-extras list Add, Add comment, dismiss and restore, Run another playbook, risk bar, filter and search. New faults on that question: r2.01, r2.02, r2.03. |
| r1.11 | fixed | check.py prd: K36 block 0, exit 0. |
| r1.12 | fixed | the where-a-suggestion-is-not-allowed rule no longer lists Google's places; the two fields no longer say `oauthScopes`. The same kind of claim stays in prose and asks: r2.04. |
| r1.13 | fixed | the writer's notes moved into the request's front matter (`source`, `authority`, `research`); the body holds only his lines. |
| r1.14 | fixed | the framing ask says the Office setting "is planned for the Word pane and not yet in place (prd-work/word-addin/scope.md, task 12)", and scope.md task 12 is that row. |
| r1.15 | fixed | the history-row ask now says "an apply or an undo is an edit of the document that writes what typing writes, one Activity line per burst naming the editor", found in dec.2026-11-10.a-run-writes-no-activity-line. |
| r1.16 | fixed for Apply, not for settle | q.google-docs-add-on-apply-suggestion-clause-changed now asks about comment or view access; settle has no such case: r2.08. |
| r1.17 | fixed | 00-about.md: "Each action page's `who_may` holds the recommended answer until the PM answers." |
| r1.18 | fixed | new example google-docs-add-on.refine-suggestion.x.a-blank-instruction (empty-input), and k.empty-input points at it; the refine ask says "Send stays off while the instruction is blank". |
| r1.19 | fixed | the example is now x.no-password, case empty-input; the sign-in ask now covers two presses at once and how long a sign-in lasts; screen k.dialogs points at q.google-docs-add-on-run-playbook-same-as-word, whose ask now covers the Apply menu, comment box and Edit with AI box while their call runs and after a refusal. |
| r1.20 | fixed | the change note says "eight questions" for 00-about (8 on the page); the `added:` list has 69 ids and no duplicate. |
| r1.21 | half fixed | the second paragraph no longer says "The newest"; the order of the two earlier features is still wrong: r2.05. |
| r1.22 | half fixed | N is named (300); what shows past it is not: r2.10. |
| r1.23 | fixed | the example is now x.a-clause-in-a-table-column, matching its `given`. |
| r1.24 | fixed | every question block has `who: [product]`, and sign-in-in-the-sidebar and google-may-frame-the-app have `who: [product, engineering]`. |
| r1.25 | fixed | q.google-docs-add-on-run-playbook-document-text now splits on ` \| `, giving 3 options, and `recommended` is option 1 whole. |

## Checked and sound
- Every `fe:` quote (28 distinct) and `pm:` quote (4 distinct) is found word for word in its file.
- No rule is `decided`. Every action is `ours: no-code-yet`, with no `today` row.
- All 13 one-way questions have `default_if_no_answer: wait` and a `recommended` that is one whole option; every options cell splits correctly except r2.01.
- The change note's counts (four scope rows in, six always-true rules, two fields, eight questions on 00-about, twelve steps, fourteen controls, 28 questions, 13 one-way) match the pages, and the CHANGES.md line says 28 and thirteen.
- The features.md count ("twenty-six ... across seven parts") matches the table: 26 rows `in`, 7 parts.
- The Word facts newly added in the recommended options hold in the code: the pane does not reopen a run after a reload (fe:review/PlaybookReviewScreen.tsx "has one per document (LB-551). Neither survives a"), Run is off while a run goes (review/parts/__tests__/oneRunAtATime.test.ts), and the failed state shows "Re-run playbook" and "Run another playbook" (review/PlaybookReviewScreen.tsx).
