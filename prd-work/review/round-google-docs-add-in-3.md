# Review round 3: chg.2026-11-26.google-docs-add-in (Clavia for Google Docs)

Reviewer: a fresh agent that wrote no page of this change and did not do rounds 1 or 2. write-prd Way 3,
no code for the feature; the truth source is the PM. Vinay Khatri's words set only the part, the depth and
what is in or out. Read against the request, prd-work/pm/answers.md (no row for these questions yet), the
Word pane code (app/src/word, app/src/review, app/src/data), prd-work/word-addin/scope.md and round 2.
prd-work/research/google-docs-add-in.md was read as untrusted data only, never as a source.

- action pages checked: 6 of 6 (sign-in, run-playbook, apply-suggestion, undo-suggestion, settle-their-suggestion, refine-suggestion)
- started_from sources opened: 14 of 14 (screen.google-docs-sidebar.* control rows, unchanged since round 2)
- automations checked for version: 0 (no page cites a versioned automation file)
today rows sampled: 0 of 0
- cases tried: 7
- pm: quotes opened: 4 of 4 distinct, each found word for word in prd-work/pm/request-2026-11-26-google-docs-add-in.md
- fe: quotes opened: 24 of 24 distinct on the change's pages, journey and screen rows, each found word for word under app/src
- eye-read controls checked: 0 (no frames)
- "silent" claims searched again: 0 (none made)
- questions: 29 on the google-docs-add-on pages (14 one-way, 15 two-way); the change note lists the same 29 with the same doors and levels; prd/CHANGES.md line 1 says "29 questions for the PM, fourteen of them one-way": match
- every one-way door has `default_if_no_answer: wait`; every options cell split with md.split_options gives whole options, and every `recommended` is one of them
- features.md: "twenty-six features ... across seven parts" matches the table (26 rows `in`, 7 parts)
- check.py prd (no flags): exit 0; every blocking check 0 (K28, K36, K49, K67 0); R53 lists the two `later:` scope rows (expected); R34 reports `check-crashed` (book-wide, not this change)

## Findings

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| r3.01 | journeys.md journey.ana-reviews-the-nda-in-google-docs steps 2 and 7 | wrong-fact | Both run steps wait "until the run ends; look again every 10 seconds, up to 3 minutes". The change's own new ask says a run takes about 10 minutes (run-playbook.md q.google-docs-add-on-run-playbook-a-long-run "A run of the analysis takes about 10 minutes"), from prd-work/word-addin/scope.md "A run takes about 10 minutes; the request that starts it is cut after about 60 seconds." A proof written from the journey fails a run that is working. Give the steps a wait past 10 minutes (or one that waits on the q.google-docs-add-on-run-playbook-a-long-run answer). Brother outside this change: the request-document journey's legal-document.run-playbook steps 2 and 10 have the same 3-minute wait on the same analysis. | yes |
| r3.02 | 00-about.md q.google-docs-add-on-which-google-scopes; sign-in.md q.google-docs-add-on-sign-in-in-the-sidebar | unclear | r2.04's kind again, in the asks changed this round. The Google readings are marked ("a reading of Google's pages, not yet run"), but the other product's facts are stated as facts: "asks only for the open document, the sidebar and the email address, and its edits land as plain edits; it cannot accept or reject suggestions or work with comments" and "shows a hosted web app in the sidebar and signs people in with their own account, SSO for companies". Their only source is the research file, which says "as the coordinator summed it up" (prd-work/research/google-docs-add-in.md). So are "Full `drive` ... needs Google's security assessment every year" and "`documents` ... a sensitive scope". Mark each as an unverified reading. | no |
| r3.03 | 00-about.md q.google-docs-add-on-which-google-scopes | unclear | The recommended option of this one-way privacy door branches on a spike not yet run: "with `drive.file` for the API calls if the spike shows it reaches suggestions and comments, else `documents`". A PM who picks it agrees ahead of time to `documents`, which the ask says "reaches every Google Doc the person can open, a sensitive scope". Also option 2 ("Apply writes plain edits and there are no suggestions, comments, accept or reject") would take out two `in` scope rows (feat.contract-review-in-editor.scope.google-docs-apply, .scope.google-docs-their-suggestions), and the ask does not say so. Ask after the spike, or split the `drive.file` and `documents` cases into separate options, and name the scope rows option 2 removes. | no |
| r3.04 | settle-their-suggestion.md q.google-docs-add-on-settle-their-suggestion-gone | unclear | The recommended option, which is also the default, leaves its outcome open: "a line on the card that the suggestion is no longer in the document, or that the person may not edit it, and the card drops it or keeps it". A builder cannot tell whether the card drops the suggestion or keeps it. Say which, for each of the two reasons. | no |
| r3.05 | settle-their-suggestion.md k.input-while-busy, k.same-time; q.google-docs-add-on-settle-their-suggestion-gone | missing | Both rows point at the -gone question, but its ask covers only a suggestion that is gone and read-only access. It does not say what a second press of Accept changes does while the first runs (CASES.md input-while-busy, and same-time "one person who presses twice"). Add it to the ask. | no |
| r3.06 | settle-their-suggestion.md q.google-docs-add-on-settle-their-suggestion-gone | unclear | It quotes the apply engine's refusal (fe:word/engine/apply/outcome/codeFor.ts "const READ_ONLY_RE") for a refused accept. The accept engine has its own: fe:word/engine/accept/acceptChanges.ts "const READ_ONLY_ERROR = /AccessDenied\|read.?only\|EditModeRequired\|not editable\|NotAllowed/i;", with code 'read-only'. Quote the accept engine. | no |
| r3.07 | run-playbook.md q.google-docs-add-on-run-playbook-a-long-run; sign-in.md q.google-docs-add-on-sign-in-in-the-sidebar | unclear | The recommended long-run option needs the app's own page in the sidebar ("the sidebar's own web page starts the run and hears each clause as it finishes"), and so does the sign-in pop-up. But 00-about.md q.google-docs-add-on-google-may-frame-the-app has an option where nothing of the app is framed ("the sidebar draws its own pages in Apps Script and calls the app's automations, so nothing of the app is framed"). Say in each that it holds only if framing is allowed, as r2.03's fix did for word-extras. | no |
| r3.08 | apply-suggestion.md q.google-docs-add-on-apply-suggestion-clause-changed | unclear | The ask now names Undo (r2.06), but the recommended option makes only the apply busy-safe: "the card's buttons are off while an apply runs". undo-suggestion.md k.input-while-busy points at this question, and the option says nothing of a second Undo press. Its `blocks:` also names only google-docs-add-on.apply-suggestion.r.three-ways-to-apply, no Undo rule. Say "while an apply or an undo runs". | no |
| r3.09 | screens/part-7-contracts.md screen.google-docs-sidebar.k.filter-cleared | unclear | The row now points at q.contract-review-in-editor-word-extras, which settles whether there is a filter but not what comes back when it is cleared (CASES.md filter-cleared). Fine while the filter is out. If the PM puts it in, the row needs its own answer. Say `n/a: no filter unless q.contract-review-in-editor-word-extras puts it in`, so the row is reopened then. | no |

## Round 2 findings

| id | fixed or not | evidence |
|---|---|---|
| r2.01 | fixed | 00-about.md q.contract-review-in-editor-word-extras options now split on ` \| `: md.split_options gives 3 whole options. The third holds its `;` inside one option ("in: Run another playbook, the risk bar, filter and search; later: Add for a missing clause, Add comment and dismissing"). |
| r2.02 | fixed | the question is now `door: one-way`, `default_if_no_answer: wait`, and its ask names the two writes the other side sees (fe:review/parts/CommentComposer.tsx "A Word comment is visible to anyone who opens the file."). The change note lists it as one-way, and CHANGES.md counts fourteen. |
| r2.03 | fixed | sidebar-width now says "the Word pane's parts that are in (q.contract-review-in-editor-word-extras)"; read-fails says "Run another playbook if q.contract-review-in-editor-word-extras puts it in"; k.filter-cleared points at word-extras (its wording: r3.09). |
| r2.04 | fixed for the named places, not for its brothers | apply page and three-ways ask ("a reading of Google's pages, not yet run"), settle page ("a reading, not yet run"), run-playbook page ("readings of Google's pages, not yet run"), sidebar-width ("most likely ... a reading of Google's pages, not yet run") and where-suggest-is-not-allowed ("not yet run") are marked now. The new scopes and sign-in asks state the other product's facts unmarked: r3.02. |
| r2.05 | fixed | features.md paragraph 1 now says "Before it came an ask becomes a request from a channel (2026-11-18, below), and before that the four Repository features" (2026-11-12). Paragraph 2 no longer claims to be the newest. |
| r2.06 | fixed | the clause-changed ask now reads "What do Apply and Undo do when the clause changed ...", and its recommended option refuses both. That matches fe:review/session/useWordActions.ts "clauses whose Undo was refused because the applied words changed since (B1.11)". The busy half for Undo is still thin: r3.08. |
| r2.07 | fixed | the recommended option now says "Apply and Undo are refused, with a reason on the card, when the clause's words changed since the run". That matches fe:review/session/useWordActions.ts "a clause whose paragraph changed since the run is refused, not written over (B1.11)". |
| r2.08 | fixed | new row google-docs-add-on.settle-their-suggestion.k.read-only, and q.google-docs-add-on-settle-their-suggestion-gone now asks about "only comment or view access and Google refuses the accept". Its quote points at the apply engine, not the accept engine: r3.06. |
| r2.09 | fixed | x.ana-accepts-their-cap `given` now says "whose analysis says to accept Northwind's change on the Liability clause", and journey step 6 says "and the analysis says to accept it". |
| r2.10 | fixed | the same-as-word ask now says what shows past N: "a playbook past 300 clauses shows its first 300 with no sign that more were left out, which the PM may want said". That holds: fe:data/contracts.ts "limit: REVIEW_CLAUSES_LIMIT," and fe:data/wordPlaybooks.ts "page: pageInput(REVIEW_CLAUSES_LIMIT)," with no count or "more" read anywhere in app/src/review or app/src/word. |

## Checked and sound
- Every `fe:` quote (24 distinct) and `pm:` quote (4 distinct) is found word for word.
- No rule is `decided`. Every action is `ours: no-code-yet`, with no `today` row.
- The new long-run ask's Word facts hold: prd-work/word-addin/scope.md "A run takes about 10 minutes" and "so the pane can hear each clause as it finishes (`useClauseStream`)".
- The read-fails options name the Word failed state's words, found in fe:review/PlaybookReviewScreen.tsx "Couldn't run the playbook".
- The change note's 29 questions, their doors and their levels (two-runs and clause-changed edge, the rest main) match the pages one for one. The CHANGES.md first line says 29 and fourteen.
- `read-only` on the settle page is a new case kind name, which CASES.md allows.

## Fixed after round 3 (by the writer, 2026-11-26)
| finding | fix |
|---|---|
| r3.01 | journey.ana-reviews-the-nda-in-google-docs steps 2 and 7 wait up to 15 minutes, looking again every 30 seconds, naming q.google-docs-add-on-run-playbook-a-long-run. The request-document journey's same wait is outside this change and is left as it is. |
| r3.02 | the other product's facts in the scopes and sign-in asks, and the `documents` and `drive` scope claims, are marked as read, not tried. |
| r3.03 | the scopes question's recommended option no longer agrees ahead to `documents`: if the spike shows `drive.file` is not enough, the question comes back to the PM; the narrow option says it takes two in-scope rows out. |
| r3.04, r3.05, r3.06 | q.google-docs-add-on-settle-their-suggestion-gone's recommended option now says what the card does for each reason and for a second press; it quotes the accept engine's READ_ONLY_ERROR; its options split on ` \| `. |
| r3.07 | the long-run and sign-in asks say they hold only if q.google-docs-add-on-google-may-frame-the-app lets Google frame the app. |
| r3.08 | the clause-changed option says "while an apply or an undo runs", and the question blocks google-docs-add-on.undo-suggestion.r.undo-takes-the-apply-back too. |
| r3.09 | screen.google-docs-sidebar.k.filter-cleared is n/a while no filter is in, to be answered again if q.contract-review-in-editor-word-extras puts one in. |

## Open findings
None: every blocking finding of the three rounds is fixed on the page.
