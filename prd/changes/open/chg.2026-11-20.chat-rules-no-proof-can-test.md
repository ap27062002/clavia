---
id: chg.2026-11-20.chat-rules-no-proof-can-test
kind: change
title: Chat rules no proof row can test go to removed or unknown
status: open
---

# Chat rules no proof row can test go to removed or unknown

## 1. Why
The proof writers of the 4 Chat features (feat.chat-flows, feat.chat-ask, feat.chat-canvas,
feat.chat-threads) found rules that no proof row can test. write-proofs says such a rule is a gap in
the book. So this note marks a rule `removed` when a decided rule already says the opposite, and sets
it to `unknown` with a question when no screen reaches it this phase. P20 then skips both.

- **Removed (6 rules).** Each is still what the code does, and a decided PM rule replaced it. The rule
  text stays, with the words "This is the superseded behaviour", as set-version.md does.
- **Unknown, 5 new questions (24 rules).** No screen reaches them this phase. chat-thread.start is
  removed. chat-thread.seed starts only from Templates and Projects, which are hidden
  (chat-thread.r.a-hidden-section-address-opens-new-chat). Nothing hands out an `rq-ses-` handle since
  LB-99. A `pb-ses-` address draws the agent's chat. Each question is two-way and edge, and recommends
  taking the rules out of the target. The cost rule shows a money figure, but no money moves and the PM
  already handed q.chat-cost-is-invented to the developers as two-way, so its group stays two-way.
- **Decided back to unknown (7 rules).** Each needs the calendar or the inbox beside the chat, and the
  rule that gives the agent a way to open them is unknown: chat-turn.build-a-calendar.r.the-agent-can-open-a-calendar-beside-the-chat
  says "**Today the agent has no such way.**" and "what it is built as waits on q.chat-turn-calendar-and-inbox-are-built-as".
  The inbox rule says the same for the inbox. A rule about what the calendar shows, what it is given,
  how a chat filter drives it, and how it leaves, has nothing to be tested on until that is answered.
  The inbox's 3 rules are the same. They name that same open question. No new question.
- **Meaning cells (3 fields).** write-proofs P30 reads them. They now say the app writes the value and
  no person types it, where the pages show that. chat-thread.rename still types the title.
- **screen.project-page.** The screens index named screen.project-page.open-playbook and
  screen.project-page.chat but had no screen row. It is now a stub, with n/a case rows.

**Not changed, and why.**
- chat-thread.r.when-the-words-are-read-wrongly stays `decided`. Its question is answered by the PM
  (pm:answers.md "ask which they meant before the flow runs, whenever the reading is not plain"). Only
  its example was old. The example now says what the answer says.
- chat-thread.ask still names screen.request-artifact.submit, screen.composer.send and
  screen.bot-turn.suggestion in `started_from`. The code still starts it from them, but no person
  reaches them this phase. ask.md section 1 now says so. The other rules of ask.md (appends-and-runs,
  the pill rules and the rest) sit in the same place and were not asked in this pass.
- chat-thread.ask.t.submitted-is-with-legal now names q.chat-ask-no-screen-reaches-the-chat-store-flows in its rule cell, as no person reaches that text this phase.
- The book has no way to mark a screen control as not reachable this phase, so write-proofs P29 still
  asks a press of screen.project-page.open-playbook while canvas.open-playbook has a rule that needs a
  row. For the same reason screen.thread-screen.artifact-shortcut and screen.bot-turn.artifact-card stay in
  canvas.open-playbook's `started_from`: the code still starts it from them, though only chat-store
  conversations draw them. screen.playbook-chat.reply-card is added there, as its control row already
  says it calls canvas.open-playbook. The stub screen row says why no test can set it up.

Journey journey.lena-reads-drafts-and-hands-over step 3 now follows the decided
obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, and step 4's refused clause edit
is now Raj's, a lawyer the draft is not shared with. canvas.r.one-at-a-time stays `today`: the round 3
review showed New Chat opens a second thing in the canvas, so a proof row can reach it. Journey journey.ben-asks-a-vault-and-tidies-his-chats step 10 now tests canvas.r.escape-answers-nothing:
Escape does nothing, then Exit full screen puts the canvas back. Step 13 says its first rule waits on
q.canvas-open-request-no-screen-reaches-it.

The clashes found on the way are findings in prd-work/findings/part-1-chat.md, dated 2026-11-20.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| q.chat-ask-no-screen-reaches-the-chat-store-flows | added | part-1-chat/chat-thread/ask.md | new: 12 rules of a chat-store conversation; edge, two-way, recommended: take them out of the target |
| q.canvas-open-request-no-screen-reaches-it | added | part-1-chat/canvas/open-request.md | new: 4 rules of the request canvas; edge, two-way, recommended: take them out of the target |
| q.chat-thread-seed-waits-for-templates-and-projects | added | part-1-chat/chat-thread/seed.md | new: the 3 seed rules; edge, two-way, recommended: take them out of the target now |
| q.chat-turn-no-ask-makes-these-replies | added | part-1-chat/chat-turn/00-about.md | new: 4 rules of a chat-store reply; edge, two-way, recommended: take them out of the target |
| screen.project-page | added | screens/part-1-chat.md | new stub screen row of part-8-projects; says no person reaches it this phase and no page says how a project gets a playbook |
| screen.project-page.k.figures | added | screens/part-1-chat.md | n/a: a stub of part-8-projects |
| screen.project-page.k.before-first-answer | added | screens/part-1-chat.md | n/a: a stub of part-8-projects |
| screen.project-page.k.loads-in-pieces | added | screens/part-1-chat.md | n/a: a stub of part-8-projects |
| screen.project-page.k.speed | added | screens/part-1-chat.md | n/a: a stub of part-8-projects |
| screen.project-page.k.how-records-open | added | screens/part-1-chat.md | n/a: a stub of part-8-projects |
| screen.project-page.k.where-items-show | added | screens/part-1-chat.md | n/a: a stub of part-8-projects |
| screen.project-page.k.keyboard | added | screens/part-1-chat.md | n/a: a stub of part-8-projects |
| screen.project-page.k.dialogs | added | screens/part-1-chat.md | n/a: a stub of part-8-projects |
| canvas.close.r.escape-closes-only-a-playbook | changed | part-1-chat/canvas/close.md | today to removed; replaced by canvas.r.escape-answers-nothing |
| canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook | changed | part-1-chat/canvas/set-expanded.md | today to removed; replaced by canvas.r.escape-answers-nothing |
| canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it | changed | part-1-chat/canvas/set-width.md | today to removed; replaced by canvas.set-width.r.the-keyboard-moves-the-line |
| chat-thread.r.nothing-is-stored | changed | part-1-chat/chat-thread/00-about.md | today to removed; replaced by chat-thread.r.a-conversation-is-kept (PM answer to q.chat-is-not-stored) |
| chat-thread.r.who-may | changed | part-1-chat/chat-thread/00-about.md | today to removed; replaced by chat-thread.r.only-the-starter-may-read-it (PM answer to q.chat-conversation-ownership) |
| chat-thread.ask.r.dispatch-is-by-prefix | changed | part-1-chat/chat-thread/ask.md | today to removed; replaced by chat-thread.r.how-chat-reaches-the-ai-flows, which says it replaces it |
| canvas.close.t.escape | changed | part-1-chat/canvas/close.md | rule cell now canvas.r.escape-answers-nothing |
| canvas.set-width.t.separator | changed | part-1-chat/canvas/set-width.md | rule cell now canvas.set-width.r.the-keyboard-moves-the-line |
| chat-thread.ask.t.submitted-is-with-legal | changed | part-1-chat/chat-thread/ask.md | rule cell now chat-thread.r.a-conversation-is-kept |
| chat-thread.request-thread.t.submit-with-ai | changed | part-1-chat/chat-thread/request-thread.md | rule cell now chat-thread.r.a-conversation-is-kept (removed page) |
| chat-thread.ask.k.who-may | changed | part-1-chat/chat-thread/ask.md | now names chat-thread.r.only-the-starter-may-read-it |
| chat-thread.seed.k.who-may | changed | part-1-chat/chat-thread/seed.md | now names chat-thread.r.only-the-starter-may-read-it |
| chat-thread.playbook-thread.k.who-may | changed | part-1-chat/chat-thread/playbook-thread.md | now names chat-thread.r.only-the-starter-may-read-it |
| chat-thread.rename.k.who-may | changed | part-1-chat/chat-thread/rename.md | now names chat-thread.r.only-the-starter-may-read-it |
| chat-thread.start.k.who-may | changed | part-1-chat/chat-thread/start.md | now names chat-thread.r.only-the-starter-may-read-it |
| chat-thread.request-thread.k.who-may | changed | part-1-chat/chat-thread/request-thread.md | now names chat-thread.r.only-the-starter-may-read-it |
| chat-thread.rename.x.sets-the-name | changed | part-1-chat/chat-thread/rename.md | no longer says the name is gone after a reload; points at chat-thread.r.a-conversation-is-kept |
| chat-thread.remove.x.nothing-asks-first | changed | part-1-chat/chat-thread/remove.md | no longer says nothing is back at the next reload; reads back the old address |
| chat-thread.x.the-words-are-taken-for-the-wrong-flow | changed | part-1-chat/chat-thread/00-about.md | says the PM's answer (Clavia asks first, nothing is made) in place of "not settled" |
| chat-thread.ask.r.a-project-or-template-conversation-has-no-flow | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.ask.r.the-intake-flow-renames-the-conversation | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.ask.r.the-fallback-says-it-found-nothing | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.ask.r.the-pace-is-a-display-decision | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.ask.r.the-trace-is-written-into-the-code | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| chat-thread.r.meta-is-the-word-now-for-ever | changed | part-1-chat/chat-thread/00-about.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows |
| canvas.open-request.r.a-request-conversation-opens-its-own-draft | changed | part-1-chat/canvas/open-request.md | today to unknown; q.canvas-open-request-no-screen-reaches-it |
| canvas.open-request.r.never-full-screen-and-never-from-a-list | changed | part-1-chat/canvas/open-request.md | today to unknown; q.canvas-open-request-no-screen-reaches-it |
| canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version | changed | part-1-chat/canvas/set-version.md | today to unknown; q.canvas-open-request-no-screen-reaches-it (its test needs a request canvas) |
| chat-thread.seed.r.takes-what-it-is-given | changed | part-1-chat/chat-thread/seed.md | today to unknown; q.chat-thread-seed-waits-for-templates-and-projects |
| chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone | changed | part-1-chat/chat-thread/seed.md | today to unknown; q.chat-thread-seed-waits-for-templates-and-projects |
| chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time | changed | part-1-chat/chat-thread/seed.md | today to unknown; q.chat-thread-seed-waits-for-templates-and-projects |
| chat-turn.r.a-citation-is-counted-off-the-list | changed | part-1-chat/chat-turn/00-about.md | today to unknown; q.chat-turn-no-ask-makes-these-replies |
| chat-turn.r.a-step-counts-its-own-results | changed | part-1-chat/chat-turn/00-about.md | today to unknown; q.chat-turn-no-ask-makes-these-replies |
| chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer | changed | part-1-chat/chat-turn/00-about.md | today to unknown; q.chat-turn-no-ask-makes-these-replies |
| chat-turn.r.two-card-kinds-leave-the-chat | changed | part-1-chat/chat-turn/00-about.md | today to unknown; q.chat-turn-no-ask-makes-these-replies |
| chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date | changed | part-1-chat/chat-turn/build-a-calendar.md | decided to unknown; q.chat-turn-calendar-and-inbox-are-built-as |
| chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause | changed | part-1-chat/chat-turn/build-a-calendar.md | decided to unknown; q.chat-turn-calendar-and-inbox-are-built-as |
| chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar | changed | part-1-chat/chat-turn/build-a-calendar.md | decided to unknown; q.chat-turn-calendar-and-inbox-are-built-as |
| chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners | changed | part-1-chat/chat-turn/build-a-calendar.md | decided to unknown; q.chat-turn-calendar-and-inbox-are-built-as |
| chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | decided to unknown; q.chat-turn-calendar-and-inbox-are-built-as |
| chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | decided to unknown; q.chat-turn-calendar-and-inbox-are-built-as |
| chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask | changed | part-1-chat/chat-turn/build-an-actionables-inbox.md | decided to unknown; q.chat-turn-calendar-and-inbox-are-built-as |
| q.chat-turn-calendar-and-inbox-are-built-as | changed | part-1-chat/chat-turn/build-a-calendar.md | blocks: now also names the 7 rules above; still open, two-way |
| canvas.f.route | changed | part-1-chat/canvas/00-about.md | meaning says the app sets it and no person types it |
| chat-thread.f.title | changed | part-1-chat/chat-thread/00-about.md | meaning gives seed and playbook-thread each a clause that says the app writes the name there; the rename clause still says a person types it |
| chat-thread.f.meta | changed | part-1-chat/chat-thread/00-about.md | meaning says the app sets it and no person types it |
| chat-thread.ask.r.one-typed-message-at-a-time | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows (only a chat-store conversation draws this box; the page cannot say what an agent chat does) |
| chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs | changed | part-1-chat/chat-thread/ask.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows (same reason) |
| canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here | changed | part-1-chat/canvas/open-request.md | today to unknown; q.canvas-open-request-no-screen-reaches-it (its only source is the request canvas nothing opens) |
| chat-thread.f.id | changed | part-1-chat/chat-thread/00-about.md | meaning no longer names the removed handle rule as the live answer |
| feat.chat-flows.scope.three-flows | changed | part-1-chat/feature-chat-flows.md | reason cell says the handle rule is removed and the three flows wait on q.chat-ask-no-screen-reaches-the-chat-store-flows |
| canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card | changed | part-1-chat/canvas/00-about.md | today to unknown; q.canvas-a-chat-store-card-leaves-the-chat (only a chat-store reply draws the card that navigates away). Its count of canvas kinds is finding F-2026-11-20-360423 |
| canvas.r.nothing-stores-it | changed | part-1-chat/canvas/00-about.md | stays today (round 3 showed New Chat reaches it); its note now names /chat/pb-ses-<id> as a second address that puts the playbook back, and points at finding F-2026-11-20-764655 |
| canvas.set-version.r.with-nothing-open-it-changes-nothing | changed | part-1-chat/canvas/set-version.md | today to unknown; q.chat-ask-no-screen-reaches-the-chat-store-flows (its only caller is the store's playbook turn) |
| canvas.open-playbook.r.a-list-opens-it-full-screen | changed | part-1-chat/canvas/open-playbook.md | the deleted-playbook clause no longer speaks of an Undo, which feat.playbooks-archive-and-delete.scope.undo took out |
| canvas.open-playbook.t.gone | changed | part-1-chat/canvas/open-playbook.md | its control is now screen.playbooks-list-screen.open-playbook, the way a person meets the text this phase |
| canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen | changed | part-1-chat/canvas/set-expanded.md | the Escape line now follows canvas.r.escape-answers-nothing |
| feat.chat-flows.scope.dispatch-by-prefix | changed | part-1-chat/feature-chat-flows.md | what and reason cells name the PM's rule; the handle rule is removed |
| q.canvas-a-chat-store-card-leaves-the-chat | added | part-1-chat/canvas/00-about.md | new: the one canvas rule about a chat-store card; edge, two-way, recommended: mark it removed |

## 3. New and changed rows in full

```change
id: chg.2026-11-20.chat-rules-no-proof-can-test
why: proof writers found Chat rules no proof row can test; each is removed (a decided rule replaced it) or unknown with a question (nothing reaches it this phase)
decisions: []
added: [q.canvas-a-chat-store-card-leaves-the-chat, q.chat-ask-no-screen-reaches-the-chat-store-flows, q.canvas-open-request-no-screen-reaches-it, q.chat-thread-seed-waits-for-templates-and-projects, q.chat-turn-no-ask-makes-these-replies, screen.project-page, screen.project-page.k.figures, screen.project-page.k.before-first-answer, screen.project-page.k.loads-in-pieces, screen.project-page.k.speed, screen.project-page.k.how-records-open, screen.project-page.k.where-items-show, screen.project-page.k.keyboard, screen.project-page.k.dialogs]
changed: [canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card, canvas.r.nothing-stores-it, canvas.set-version.r.with-nothing-open-it-changes-nothing, canvas.open-playbook.r.a-list-opens-it-full-screen, canvas.open-playbook.t.gone, canvas.set-expanded.x.a-playbook-opened-from-a-list-can-never-leave-full-screen, feat.chat-flows.scope.dispatch-by-prefix, chat-thread.ask.r.one-typed-message-at-a-time, chat-thread.ask.r.a-suggestion-is-not-refused-while-a-reply-runs, canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here, chat-thread.f.id, feat.chat-flows.scope.three-flows, canvas.close.r.escape-closes-only-a-playbook, canvas.set-expanded.r.escape-leaves-full-screen-on-a-playbook, canvas.set-width.r.the-line-can-be-reached-by-the-keyboard-and-not-used-by-it, chat-thread.r.nothing-is-stored, chat-thread.r.who-may, chat-thread.ask.r.dispatch-is-by-prefix, canvas.close.t.escape, canvas.set-width.t.separator, chat-thread.ask.t.submitted-is-with-legal, chat-thread.request-thread.t.submit-with-ai, chat-thread.ask.k.who-may, chat-thread.seed.k.who-may, chat-thread.playbook-thread.k.who-may, chat-thread.rename.k.who-may, chat-thread.start.k.who-may, chat-thread.request-thread.k.who-may, chat-thread.rename.x.sets-the-name, chat-thread.remove.x.nothing-asks-first, chat-thread.x.the-words-are-taken-for-the-wrong-flow, chat-thread.ask.r.a-project-or-template-conversation-has-no-flow, chat-thread.ask.r.the-intake-flow-renames-the-conversation, chat-thread.ask.r.a-suggestion-that-names-a-request-opens-it-instead, chat-thread.ask.r.the-fallback-says-it-found-nothing, chat-thread.ask.r.the-pace-is-a-display-decision, chat-thread.ask.r.the-plan-is-the-first-written-one-that-matches, chat-thread.ask.r.the-trace-is-written-into-the-code, chat-thread.ask.r.a-playbook-turn-with-no-playbook-leaves-the-reply-running-for-ever, chat-thread.r.meta-is-the-word-now-for-ever, canvas.open-request.r.a-request-conversation-opens-its-own-draft, canvas.open-request.r.never-full-screen-and-never-from-a-list, canvas.set-version.r.only-a-playbook-canvas-ever-reads-a-version, chat-thread.seed.r.takes-what-it-is-given, chat-thread.seed.r.a-handle-already-in-the-list-is-left-alone, chat-thread.seed.r.a-template-draft-is-a-new-conversation-every-time, chat-turn.r.a-citation-is-counted-off-the-list, chat-turn.r.a-step-counts-its-own-results, chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer, chat-turn.r.two-card-kinds-leave-the-chat, chat-turn.build-a-calendar.r.the-calendar-shows-tiles-a-grid-and-the-clause-behind-every-date, chat-turn.build-a-calendar.r.the-calendar-is-given-each-date-with-its-clause, chat-turn.build-a-calendar.r.a-filter-asked-for-in-the-chat-drives-the-calendar, chat-turn.build-a-calendar.r.a-calendar-leaves-as-a-feed-or-a-sheet-and-can-tell-the-owners, chat-turn.build-an-actionables-inbox.r.the-inbox-is-given-each-ask-with-where-it-came-from, chat-turn.build-an-actionables-inbox.r.the-inbox-groups-by-when-it-is-due-and-says-where-each-ask-came-from, chat-turn.build-an-actionables-inbox.r.a-reply-from-the-inbox-is-grounded-and-closes-the-ask, q.chat-turn-calendar-and-inbox-are-built-as, canvas.f.route, chat-thread.f.title, chat-thread.f.meta]
removed: []
```

The rows are written in full on their pages.
