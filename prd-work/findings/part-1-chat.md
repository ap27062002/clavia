# Findings: part-1-chat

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
