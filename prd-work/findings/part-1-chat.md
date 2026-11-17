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
