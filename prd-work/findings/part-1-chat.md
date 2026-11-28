# Findings: part-1-chat

- **gap** F-2026-11-19-chat-threads-rows-that-cannot-run · feat.chat-threads has 16 draft proof rows, none agreed, found by its proof writer on 2026-11-19, on branch `worktree-agent-ad9fc7400a6492e53`, not merged. Review round 2 left 5 blocking findings (each row uses only one conversation, so a build that renames or deletes every conversation would pass).
  - no in-app way back to an earlier chat-store conversation without a reload; part-8-projects is empty, so no setup can make a project to reach one.
  - chat-thread.r.a-hidden-section-address-opens-new-chat is decided, but the screens pages still say a typed `/templates` or project address opens those screens; once it is built, 13 of the 16 setups cannot reach their start.
  - remove.md does not say if a deleted conversation stays gone after a reload, now that conversations are kept; the example chat-thread.rename.x.sets-the-name still says the name is gone after a reload, against chat-thread.r.a-conversation-is-kept.
  - the header after a failed rename is not written, so screen.title's error state is n/a; chat-thread.rename.r.update-waits-for-the-save can only be seen on an agent conversation.
  - the ripple rows chat-thread.remove~chat-turn.l.artifact-thread and chat-thread.remove~obj-lb-playbook.l.chat have no setup that makes their link; 13 setups need a template, which only actor.legal-admin may make (a second test user).
  - next: a write-prd change note for these, then rounds 2 and 3 of the proofs step again on the current book.

- **gap** F-2026-11-19-chat-ask-rules-with-no-proof · 15 rules of feat.chat-ask cannot get a proof row, found by its proof writer on 2026-11-19. Its draft rows are on branch `worktree-agent-aa6f9ec81f23767bc` not merged, with review round 1 fixed and rounds 2 and 3 not run.
  - no person can reach them this phase (no visible control makes a conversation of the chat store, Projects and Templates are hidden, nothing opens an `rq-ses-` conversation): chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches, chat-thread.ask.r.the-fallback-says-it-found-nothing, chat-thread.ask.r.the-pace-is-a-display-decision, chat-thread.ask.r.the-trace-is-written-into-the-code, chat-thread.ask.r.a-project-or-template-conversation-has-no-flow, chat-thread.ask.r.the-intake-flow-renames-the-conversation, chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead, chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever (its example also says the opposite of its rule).
  - nothing on screen shows the result: chat-thread.r.meta-is-the-word-now-for-ever; chat-thread.r.the-asks-gathered-are-only-the-ones-the-person-could-already-read.
  - a decided rule replaced them, so they should be marked removed: chat-thread.ask.r.dispatch-is-by-prefix (by chat-thread.r.how-chat-reaches-the-ai-flows), chat-thread.r.nothing-is-stored (by chat-thread.r.a-conversation-is-kept), chat-thread.r.who-may (by chat-thread.r.only-the-starter-may-read-it).
  - the PM left the outcome to the developers: chat-thread.ask.r.the-model-choice-never-reaches-the-turn (q.chat-model-picker-does-nothing), chat-thread.ask.r.the-apps-menu-connects-nothing (q.chat-apps-toggles-connect-nothing).
  - covered in part: chat-thread.r.pin-unread-and-archive-are-real (Pin and Archive have a row; the book does not say how an unread conversation looks); chat-thread.r.the-history-page-says-what-it-is-waiting-for (the book does not say how a workspace with no case list is made).
  - also: the example of chat-thread.r.when-the-words-are-read-wrongly says "not settled" though its question is answered; a /vault address is said to open New Chat on one page and the Repository list on start.md; journey.ben-edits-through-the-chat steps 3 and 14 and journey.kestrel-msa-from-ask-to-repository step 2 have no rows.
  - next: a write-prd change note turns each into `unknown` with a question or marks it removed, then the proofs step for feat.chat-ask runs again on the current book.

- **gap** F-2026-11-17-chat-role-view · the platform's app-wide "everyone" role grants VIEW
  (+CREATE/EDIT/COMMENT) on every `service_hub_case` record, chat or not, to every signed-in
  person, whatever the chat's own grants say (chat-thread.r.only-the-starter-may-read-it). Found
  chasing the UI fix for bug:chat-link-needs-a-grant (verified on QA 17 Nov by the coordinator): a
  chat link opened in full for a person it was never shared with, because the record read always
  answers with an owner and with VIEW, whoever asks.
  - the UI no longer trusts those merged rights for `canRead` (`fe:data/chatShare.ts`
    `caseAccessOf`), so the screens are fixed: a stranger's link now opens a fresh new chat.
  - not fixed: the same chat is still readable, in full, by a direct, hand-crafted call to the
    platform's own data source (`storage_by_unifyapps_get_record_by_id`) that skips this app's
    screens — the role itself still answers VIEW for anyone.
  - by the person's own decision (Sujal Aggarwal, this piece of work): fixed in the UI only; the
    role/automation change is deliberately deferred, not forgotten. Needs a backend owner to
    scope narrowing the app-wide role's VIEW on `service_hub_case` to the chat's own grants
    (mirroring what the UI now does), without breaking the owner's and every sharer's own reads.

- **mismatch** F-2026-11-16-680123 · proof.ana-opens-the-skill-library-in-new-chat expects no default highlight on bare '/', disagreeing with the already-agreed sibling proof.ana-opens-the-skill-library for the same, 'same as Word'-sourced rule sentence (legal-document.ask-in-pane.r.slash-opens-the-skill-library), and with Composer.tsx's shipped act: 0 default.
  - legal-document.ask-in-pane's agreed row highlights the first row immediately on bare '/'; chat-thread.ask's draft row for New Chat demands none until narrowing to one row.
  - a PM reading is needed on whether New Chat's menu should match Word's (default-highlighted) or truly differ.
  - Fixed: the row now expects the first row the menu lists highlighted with its card on "/", as the Word row does, naming no skill as first; agreed 2026-11-16 after a clean round-2 review
- **mismatch** F-2026-11-16-606764 · proof.new-chat-skill-library-lists-live-and-not-capped's 3rd-open check cannot be forced by its own setup: useAgentSkills caches for 5 minutes in the app's one shared QueryClient, and the setup never reloads between the 2nd and 3rd opens.
  - a build that never re-reads at all would answer this exact check identically to the real, correctly-caching build, within one test run.
  - fix: force a fresh read (reload, or invalidate the query) immediately before the 3rd and 4th opens.
  - Fixed: the setup reloads the page before the 3rd and 4th opens; agreed 2026-11-16 after a clean round-2 review
- **mismatch** F-2026-11-16-434390 · proof.new-chat-refuses-a-second-typed-message-while-a-reply-runs assumes a pressable Send button and a 'Clavia is still answering' toast on New Chat; the shipped CopilotDock/Composer swap Send for Stop while generating and show no toast at all.
  - the toast is ThreadScreen.tsx's own wording, reached only at /chat/:threadId, never from the home screen's ClaviaCopilot surface.
  - fix: rewrite the row for New Chat's real refusal, or move the setup to a ThreadScreen conversation.
  - Fixed: renamed proof.refuses-a-second-typed-message-while-a-reply-runs and set on a chat-store conversation at /chat/:threadId (not a pb-ses- playbook one); what the copilot kinds do is F-2026-11-16-954047; agreed 2026-11-16
- **mismatch** F-2026-11-16-675200 · proof.a-suggestion-is-taken-even-while-a-newer-reply-runs names 'New Chat' and screen.bot-turn.suggestion, a control drawn only by ThreadScreen.tsx's mock written planner, which New Chat's real ClaviaCopilot/CopilotDock surface never mounts or references.
  - brother of the New Chat vs ThreadScreen conflation in proof.new-chat-refuses-a-second-typed-message-while-a-reply-runs.
  - fix: move the row to a ThreadScreen conversation, or write it against the real copilot's own suggestion control if one exists.
  - Fixed: the row is set on a chat-store conversation at /chat/:threadId, where screen.bot-turn.suggestion is drawn; agreed 2026-11-16
- **gap** F-2026-11-16-954047 · chat-thread.ask.r.one-typed-message-at-a-time describes the chat store's refusal (a 'still answering' message), but its journey (journey.ben-edits-through-the-chat, steps 3 and 14) is a playbook conversation (pb-ses-), which runs on the platform copilot: Send turns into Stop while a reply runs and no message shows. No rule says what a playbook chat or New Chat does with a second typed message while a reply runs.
  - found by the LB-870 proof review (slice.chat-thread-ask-skill-library); the row proof.refuses-a-second-typed-message-while-a-reply-runs now names the chat-store kind only
  - needs write-prd: either a rule for the copilot kinds (New Chat, playbook chat), or the journey points at a chat-store conversation

## From the Chat PRD's own prototype run (2026-11-18, the PM)

The PM ran all sixteen flows of the Clavia Playbook Redline prototype (contract 0.2.92) end to end
and listed what she found at the foot of her Chat PRD
(`prd-work/pm/request-2026-11-18-chat-prd.md`, "Issues found while testing the prototype"). Her
nine are here as findings, each with the reproduction she gave. Four of them already have a rule
written the way it should be, in the waves that carried R-1 to R-10; a rule says what is wanted and
a finding says what the build does, so both are needed.

| id | kind | what | evidence | what it blocks |
|---|---|---|---|---|
| f.chat-suggestions-act-on-whatever-is-open | code | **A follow-up acts on whatever the panel is showing, not on the artifact it belongs to.** In flow 13, opening the redline card and then pressing the memo's "Make it shorter" answered with redline Change 1. In flow 14, "Add owner and due date columns" did the same. After "Turn this redline into a template", "What does the playbook say about non-solicit?" answered about the template's only placeholder. | the PM's run of flows 13, 14 and the template follow-up, 2026-11-18 | the rule chat-turn.r.a-suggestion-carries-the-thing-it-is-about, which says a suggestion carries its target document. Nothing in the build does yet |
| f.redline-to-template-is-thin | doubt | **Turning a redline into a template produced one tracked change where the precedents route produced nine.** On the sample NDA it changed the title only, and the reply named one placeholder, the counterparty title. | the PM's run of the template follow-up against flow 16, 2026-11-18 | whether the job is right and the run was poor, or the job needs more than one document to work from. A dev or the PM has to say which before canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording can be built to a standard |
| f.proposals-hidden-until-show-changes-is-turned-on | code | **Proposals are invisible until the person turns on Show changes**, so the reply has to tell them where its own work went. | the PM's run of flow 7, 2026-11-18 | the rule canvas.r.the-change-column-opens-itself-when-proposals-are-waiting, which is the fix she wrote herself |
| f.summary-and-memo-claim-a-review-that-never-happened | code | **A summary and a memo both show a change column saying there are no changes and the document matches the playbook, when neither was ever reviewed.** A lawyer reading it has been told their contract is on-playbook by a product that never looked. | the PM's run of flows 11 to 13, 2026-11-18 | the rule canvas.r.a-document-that-was-never-reviewed-says-nothing-about-changes. This is the one on the list that can mislead a lawyer about a contract rather than waste their time |
| f.intake-tag-picker-cannot-tell-two-requests-apart | code | **The tag picker offered two requests with the same title and nothing to choose between them.** Tagging to the Northwind request offered RQ-1054 and RQ-1053, both titled Northwind Ltd — NDA. She asked for a date, an owner or a status on the row. | the PM's run of the tag follow-up from flow 1, 2026-11-18 | nothing in the book: canvas.r.a-redline-leaves-as-word-pdf-or-a-tag-on-a-request says the list offers the likely matches first and does not say what a row shows. The differentiator is a screen decision for whoever builds the picker |
| f.card-toggle-reads-close | code | **An open card's button reads Close**, which reads like dismissing the card rather than closing the panel. | the PM's run, 2026-11-18 | nothing. A wording fix on the card, with no rule behind it either way |
| f.not-found-positions-cannot-be-seen | code | **A review reported that one playbook position was not found, with no way to see which, and no way to put our clause in.** | the PM's run of the review-v2 follow-up from flow 15, 2026-11-18 | half of it is answered: canvas.r.the-editor-says-what-every-playbook-position-did makes the list of positions and their states, so which one is missing becomes visible. What a person may then do about a missing clause is not written anywhere, and is a question for the PM when somebody reaches it |
| f.chat-integrations-are-simulated | product | **Email opens the mail app with no attachment, Slack replies are copied rather than posted, and tags stay on the page.** | the PM's run, 2026-11-18; and her own non-goal for v1, which keeps real sending, posting and writing to the front door out | nothing yet, by her own choice. Two rules name the cost where it falls: canvas.r.the-packs-email-says-the-high-risk-points-plainly carries the reminder to attach the redline by hand, and canvas.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask says marking an ask done and answering it are two acts until posting is real |
| f.upload-flow-asks-which-playbook-when-only-one-runs | doubt | **Flow 3 asks which playbook even when the prompt names one and only one can run.** Listed by the PM as an issue on 2026-11-18. | the PM's run of flow 3, 2026-11-18 | **nothing: she settled it the other way the same day.** Asked how a playbook is chosen she answered that Clavia never picks one by itself and asks in the chat when the person has not said, so the asking is right and this row is kept only so nobody fixes the issue as written. See chat-thread.r.a-file-with-no-playbook-is-asked-about |

**What is not here.** Her prototype ran against a prototype, not against this app: none of the nine
is a defect in Legal Brain's own code, because none of these surfaces exists in it yet. They are
what the build has to avoid repeating, which is why each one names the rule that says what should
happen instead.

- **bug** F-2026-11-19-709905 · screen.composer.box: only the box docked under a conversation grows with what is typed; New Chat's greeting box, Projects and a new playbook keep their height (88 or 56 pixels) and scroll from the first extra line, where the book says every box grows with each line to 168 pixels, then scrolls (Atlas LB-920; fe:clavia/chat/Composer.tsx on main: if (!mini || !el) return)
- **gap** F-2026-11-19-760704 · Proof row proof.pack-stays-as-built-when-two-more-changes-are-accepted presses the cards right after the two accepts, so a rebuild that runs later in the background still passes (proof review round 3, pr3.01).
  - Fix: wait, send a message, wait for its reply to end, then press the cards, as journey.ana-runs-the-chat-jobs-on-one-nda steps 7 and 8 do. Evidence: prd-work/proofs/feat.chat-flows-review.md pr3.01.
- **gap** F-2026-11-19-100547 · Proof row proof.pack-reply-holds-four-things-that-agree ties only the 6 accepted table rows to clauses; the rejected and open rows are only counted, so swapped statuses pass (proof review round 3, pr3.02).
  - Fix: tie the rejected change and each open change to its clause and status. Evidence: prd-work/proofs/feat.chat-flows-review.md pr3.02.
- **gap** F-2026-11-19-587728 · Proof row proof.pack-table-has-one-row-per-change-with-the-issues-list-columns counts statuses but never ties them to clauses, so swapped statuses pass (proof review round 3, pr3.03).
  - Fix: each table row's status equals the panel's state for that clause. Evidence: prd-work/proofs/feat.chat-flows-review.md pr3.03.
- **gap** F-2026-11-19-702756 · Proof row proof.pack-table-has-one-row-per-change-with-the-issues-list-columns checks only headers and severity, so blank issue, position and wording cells pass (proof review round 3, pr3.04).
  - Fix: every row's issue, playbook position and proposed wording cells are not empty, per example chat-turn.build-a-table.x.a-pack-gets-its-table. Evidence: prd-work/proofs/feat.chat-flows-review.md pr3.04.
- **gap** F-2026-11-19-311207 · The two template jobs of the Chat PRD, template from precedents (flow 16) and draft from a template (flows 5 and 6), have no action page. Their seven rules sit on canvas/00-about.md (canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took and the six after it), so no ticket is made from them.
  - Fix: write-prd Way 3: one chat-thread action per job on feat.chat-flows, with the seven rules moved by rename_ids.py. Evidence: chg.2026-11-19.chat-panel-actions.
- **gap** F-2026-11-20-942219 · 6 of the 9 feat.chat-threads proof rows (the 4 chat-store rename rows and the 2 delete rows; the long-name rename row was moved to New Chat) make their conversation with Create Draft on a template page, but decided chat-thread.r.a-hidden-section-address-opens-new-chat hides Templates this phase, so no row can make a chat-store conversation and these rows cannot run.
  - A person decides one of: (a) wait for Templates to come back, rows stay as they are until then; (b) bring Create Draft, or another way to make a chat-store conversation, back into this phase; (c) move the rename and delete rules onto agent conversations made from New Chat, after the book says what Delete does to an agent conversation and to a reply still running in it.
  - Found in round 3 of the feat.chat-threads proof review (pr3.01), 2026-11-20.
- **mismatch** F-2026-11-20-896695 · rename.md and the row of screen.rename-chat.update say renaming an agent's chat is not chat-thread.rename, but chat-thread.rename.r.update-waits-for-the-save and its example are only about an agent's chat. Found by the feat.chat-threads proof writer; the book is not fixed.
- **mismatch** F-2026-11-20-155440 · The book says two things about the rail. chat-thread/00-about.md, chat-thread.f.title and chat-thread.r.meta-is-the-word-now-for-ever say the rail stopped listing chat-store conversations on 2026-10-31, but playbook-thread.md and the code list them by name again (fe:clavia/Shell.tsx "{threads.map((t) => (").
  - So remove.md's read back "the rail's History has no row for it" can be right. The pages that say the rail lists none need the fix.
- **gap** F-2026-11-20-335620 · The ripple row chat-thread.remove~chat-turn.l.artifact-thread has no case to prove it on. The card that points back at a conversation comes from the intake flow card, and no screen reaches the intake flow this phase (no rq-ses- handle since LB-99).
- **mismatch** F-2026-11-20-148114 · The example of canvas.r.the-chat-and-the-panel-must-work-on-the-same-records says a chat turn makes a new version, but the example of canvas.set-version.r.the-chat-puts-it-back-to-the-latest says the turn makes no version and the tag still reads v5.
- **mismatch** F-2026-11-20-755729 · canvas.r.nothing-stores-it says nothing keeps the canvas, but the Edit with chat example says a reload of /chat/pb-ses-<playbook> puts the playbook beside the chat again.
  - The address may be what reopens it, not a stored canvas. The two pages should say which.
- **mismatch** F-2026-11-20-530899 · canvas.open-request.r.building-the-request-shows-the-working-card sits on the canvas page, but it is about the request card of /assistant, which belongs to part-4-requests.
- **mismatch** F-2026-11-20-752776 · The screens page says the greeting no longer draws screen.composer (New Chat is the agent's copilot, with a box of its own), but the ask box section still names New Chat's greeting box as one of its hosts.
- **mismatch** F-2026-11-20-214407 · chat-thread.playbook-thread.r.today-each-browser-finds-the-chat (each browser finds the playbook's chat for itself) disagrees with the decided chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat (the playbook keeps its chat's id). Only one branch of the first rule agrees: the chat named in the address.
- **gap** F-2026-11-20-502454 · The chat-store proof rows need a template already on the tenant as their setup. Only actor.legal-admin may add a template, and that action is not built, so no proof row can make its own setup.
- **gap** F-2026-11-20-371971 · proof.inbox-reply-counts-merges-and-groups-by-due cannot check the inbox reply's for-information count, the merge of one ask that arrives twice, or what overdue and today mean, because the book gives those meanings only in an unknown inbox rule.
  - A person decides: what makes an ask only for information; what overdue and falls today mean (whose day, which time zone); when two asks are the same thing. That is answering q.chat-thread-gather-my-actionables-what-each-due-group-holds and q.chat-thread-gather-my-actionables-an-ask-that-became-a-request, or writing these meanings into the decided reply rule.
  - Round 3 of the feat.chat-flows proof review (pr3.01), 2026-11-20.
- **gap** F-2026-11-20-770024 · proof.calendar-tiles-grid-and-the-clause-behind-a-date passes a reply that gives a date past day 30 (cal-c3's end on day 200, cal-c2's renewal on day 83) as due within thirty days; the fix is one more fail-if part.
  - Found in the last review round, so it is not fixed unreviewed. The next review of feat.chat-flows adds the part; no behaviour is open.
  - Round 3 of the feat.chat-flows proof review (pr3.02), 2026-11-20.
- **gap** F-2026-11-20-611217 · proof.submit-the-request-sends-it-as-a-typed-message uses RQ-1750, a key nothing makes, and no person can reach Submit on a request conversation this phase.
  - A person decides if the request conversation is part of this phase. If no, write-prd takes screen.request-artifact.submit out of chat-thread.ask's started_from and the row is removed. If yes, the PM names the screen that makes a request conversation.
  - Round 3 of the feat.chat-ask proof review (pr3.01), 2026-11-20.
- **gap** F-2026-11-20-622558 · proof.refuses-a-second-typed-message-while-a-reply-runs proves only chat-thread.ask.r.one-typed-message-at-a-time, now unknown, and needs a chat-store conversation nothing makes; the row is still marked agreed.
  - The PM answers q.chat-ask-no-screen-reaches-the-chat-store-flows. If the rules leave the book's target (the recommended answer), the row is removed; if they stay, the PM names the screen that makes a chat-store conversation.
  - Round 3 of the feat.chat-ask proof review (pr3.02), 2026-11-20.
- **gap** F-2026-11-20-206655 · proof.a-suggestion-is-taken-even-while-a-newer-reply-runs proves a rule now unknown, needs a chat-store conversation nothing makes, and is the only row that presses screen.bot-turn.suggestion.
  - Same PM answer as q.chat-ask-no-screen-reaches-the-chat-store-flows, and the same started_from choice for screen.bot-turn.suggestion as for Submit.
  - Round 3 of the feat.chat-ask proof review (pr3.03), 2026-11-20.
- **gap** F-2026-11-20-767578 · chat-thread.r.when-the-words-are-read-wrongly has no proof row (P20), so feat.chat-ask cannot be agreed.
  - If the rule is decided, a row must be written and reviewed, which needs a new review round after the 3 this feature had; if it is not settled, write-prd sets it unknown with a question and P20 skips it.
  - Round 3 of the feat.chat-ask proof review (pr3.04), 2026-11-20.
- **mismatch** F-2026-11-20-764655 · canvas.r.nothing-stores-it says a reload leaves no canvas open, but a reload of a New Chat conversation that holds a proposed edit opens the document again (fe:clavia/chat/ProposedEditPanel.tsx "openDocument(last)"), and /playbooks/<id> and /chat/pb-ses-<id> put the playbook back from the address. The rule stays today; its sentence needs a person to settle what a reload keeps.
  - Found by the round 3 review of chg.2026-11-20.chat-rules-no-proof-can-test (r3.02).
- **mismatch** F-2026-11-20-360423 · The code has 5 canvas kinds (fe:clavia/artifact/types.ts also lists ChatRequest, RequestDocument and PlaybookIncoming, each with a viewer), but canvas.f.kind and canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card say the canvas takes two kinds.
  - Found by the round 3 review of chg.2026-11-20.chat-rules-no-proof-can-test (r3.03).
- **gap** F-2026-11-20-423090 · proof.canvas-with-no-canvas-open-a-turn-changes-nothing proves only a rule that is now unknown.
  - The PM answers q.chat-ask-no-screen-reaches-the-chat-store-flows: remove the closed-canvas turn rule (the row goes), or say what the agent's playbook chat does when its canvas is closed.
  - Round 3 of the feat.chat-canvas proof review (pr3.01), 2026-11-20.
- **gap** F-2026-11-20-568920 · proof.canvas-a-reload-keeps-no-width-and-no-hidden-clause-list proves only canvas.r.nothing-stores-it, now unknown.
  - The PM answers q.canvas-the-playbook-chat-cards-only-its-own-playbook: remove the rule (the row goes), or name a canvas page that a reload leaves empty.
  - Round 3 of the feat.chat-canvas proof review (pr3.02), 2026-11-20.
- **gap** F-2026-11-20-630110 · proof.canvas-a-second-playbook-replaces-the-first-at-its-latest presses a card that never comes, and canvas.r.one-at-a-time is unknown; it is also the only row for canvas.open-playbook.r.always-starts-at-the-latest-version.
  - The PM answers the same question for one-at-a-time. The next review can keep the latest-version rule with no person: Ana picks v3 after a reply ends, then presses that reply's card, and the tag reads v5.
  - Round 3 of the feat.chat-canvas proof review (pr3.03), 2026-11-20.
- **gap** F-2026-11-20-101459 · proof.request-submit-with-ai-shows-the-working-card-then-the-draft: its empty-draft parts rest on a rule now unknown (q.canvas-open-request-no-screen-reaches-it); its working-card parts rest on a decided rule.
  - The PM answers q.canvas-open-request-no-screen-reaches-it, knowing the decided working-card rule says Submit with AI (/assistant) shows a draft beside its chat, so a screen may reach a request canvas after all.
  - Round 3 of the feat.chat-canvas proof review (pr3.04), 2026-11-20.
- **gap** F-2026-11-20-745786 · proof.editor-copy-clean-draft-and-issues-summary accepts 1 change first, then expects the issues summary to name §3, §5 and §8; the book does not say an accepted change stays in the summary.
  - A person decides if Copy issues summary lists a change already accepted; or the next review loosens the row to every clause with an open change and no clause with no change.
  - Round 3 of the feat.chat-canvas proof review (pr3.05), 2026-11-20.
- **gap** F-2026-11-20-720629 · feat.chat-canvas P29 stays at 3: screen.thread-screen.artifact-shortcut, screen.project-page.open-playbook and screen.thread-screen.request-canvas are in started_from but no person can reach them this phase, so agree cannot pass.
  - A person decides, with the questions above: take them out of started_from of canvas.open-playbook and canvas.open-request this phase, or name a screen that reaches them.
  - Round 3 of the feat.chat-canvas proof review (pr3.14), 2026-11-20.
- **stale** F-2026-11-20-540919 · proof.chat-delete-while-a-reply-runs tells its two replies apart with the written planner's trace and fallback answers, but chat-thread.ask.r.the-trace-is-written-into-the-code and chat-thread.ask.r.the-fallback-says-it-found-nothing are now unknown (q.chat-ask-no-screen-reaches-the-chat-store-flows); the row is set back to draft.
  - Round 3 of the feat.chat-threads review (pr3.02) said it becomes blocking once those rules go unknown; the book change did that before agree. The PM's answer to that question decides what answers a message in a chat-store conversation; then the row is written again and reviewed.
  - proof.refuses-a-second-typed-message-while-a-reply-runs is also back to draft: its only rule is now unknown (F-2026-11-20-622558).
- **gap** f.2026-11-28-the-prompt-thing-page-is-owed · dec.2026-11-28.a-prompt-is-one-record-with-an-audience makes a saved prompt its own stored thing — one record with an owner, a scope, a people list for Restricted, a pinned mark per person, and a mark telling the firm's house prompts from a person's own. None of it has a store: the prototype the PRD describes keeps nothing, so no field could be given a stored name without inventing one, and feat.chat-composer therefore has a feature page and an action page but no thing page. That page is owed, and with it the create, update, delete, share and pin actions a prompt needs. Until it exists no slice of the library, the pinning or the sharing can be built past its screens.
- **gap** f.2026-11-28-the-composer-owes-full-depth · The PM chose full depth for feat.chat-composer on 2026-11-28 (q.chat-composer-depth) and the page is written at medium, the same debt Ask, Threads and Canvas carry. What full depth adds here: what each picker does when its read fails or returns nothing; two people sharing one prompt at the same moment, now that a prompt is one record rather than a copy each; a prompt that names a document which has since been deleted; and what the Repository picker does when a group is larger than one read returns.
