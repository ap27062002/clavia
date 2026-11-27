# tpl-chat-crosspart (wave 3, Templates book run, 2026-11-27)

Wrote the part-1 rows of plan §10 rows 1 to 11, the two new part-1 action pages of plan §4.1, the
question card's screen and controls, and the ripple row the thing writer asked for on chat-thread.remove.
Nothing in part-3, part-4/6/9, feature or decision pages was edited.

## 1. Files written

| file | what changed |
|---|---|
| prd/part-1-chat/canvas/open-template.md | new page canvas.open-template: 6 rules, 7 examples, ripple, cases, 3 text rows |
| prd/part-1-chat/chat-thread/template-thread.md | new page chat-thread.template-thread: 5 rules, 8 examples, ripple, part-way, cases, 3 text rows, 2 questions |
| prd/part-1-chat/canvas/00-about.md | a template is the third kind; f.kind, f.id, f.vi, states, new link canvas.l.template (deleted and archived cells start `keep` with the library writer's rule ids); canvas.c.kind-opens-beside adds template; `canvas.r.it-takes-two-…` renamed `…-three-…` (and its example), now decided; the precedents rule removed (Q4 b, see extract's rule); Actions and History rows; conflict row and two questions narrowed to the contract card |
| prd/part-1-chat/chat-turn/00-about.md | `chat-turn.r.three-card-kinds-leave-the-chat` renamed `chat-turn.r.two-card-kinds-leave-the-chat` (and its example), now contract and doc only; f.artifact, f.steps, chat-turn.c.card-opens-beside-the-chat; the 13 question card rules and chat-turn.r.a-failed-step-offers-try-again, all decided, with 14 examples; q.chat-turn-question-card-after-a-reload |
| prd/part-1-chat/chat-thread/ask.md | `chat-thread.ask.r.one-typed-message-at-a-time` decided (B1.3: words stay, send off); today's toast refusal kept as the new `chat-thread.ask.r.the-chat-store-refuses-a-second-message` (unknown); started_from adds the three card controls that post answers; part-way row, text row `t.still-answering`, q.chat-thread-ask-send-is-off-in-every-chat |
| prd/part-1-chat/chat-thread/seed.md | started_by legal-template.make-a-draft; started_from loses screen.template-page.create-draft; the template-draft rule decided from the request; its text row removed (the button is part-3's now); question narrowed to Projects; empty-input and deleted-link cases |
| prd/part-1-chat/chat-thread/00-about.md | chat-thread.r.a-hidden-section-address-opens-new-chat: Templates no longer hidden, decision dec.2026-11-26.templates-is-in-the-menu-now |
| prd/part-1-chat/chat-thread/remove.md | ripple row chat-thread.remove~legal-template.l.conversation (unknown, q.legal-template-the-conversation-is-deleted), touches |
| prd/part-1-chat/kinds-chat-artifact.md | kind.chat-artifact.template: "a template, opened beside the conversation", calls canvas.open-template |
| prd/part-1-chat/kinds-canvas.md | new kind.canvas.template (`Template`), calls canvas.open-template, link canvas.l.template |
| prd/part-1-chat/kinds-chat-job.md | template-from-precedents calls legal-template.extract or legal-template.describe; draft-from-a-template calls legal-template.make-a-draft |
| prd/screens/part-1-chat.md | screen.question-card and its 7 controls, its 9 screen cases; screen.trace.try-again (added); screen.bot-turn.artifact-card adds canvas.open-template; screen.composer.send and screen.bot-turn.follow-up add legal-template.describe or legal-template.edit-with-chat; screen.rail and the rail prose: Templates between Playbooks and Intake, everyone; screen.template-page.create-draft row removed (moved to part-3); counts |

`rename_ids.py` was run with four maps (the two rules and their examples). It also rewrote
chg.2026-11-20.chat-rules-no-proof-can-test.md, feature-chat-canvas.md, canvas/close.md,
canvas/open-playbook.md and screens/part-1-chat.md (ids only). **It also rewrote the integrator's
chg.2026-11-26.templates-feature.md; I put that file back exactly as it was** (the script turned its
rename lines into "three -> three"), so the integrator removes the old ids from `changed` as planned.

## 2. Ids added beyond the plan (for the change note)
canvas.open-template.r.{a-template-opens-beside-the-conversation, the-frame-draws-the-template-page,
it-opens-on-the-latest-draft-or-the-published-version, never-from-the-list, who-may-not-see-it-sees-nothing-of-it,
a-gone-template-keeps-the-frame-open}, its 7 `.x.`, `.k.` rows, `.t.card`, `.t.no-access`, `.t.deleted`,
`canvas.open-template~canvas.l.template`; chat-thread.template-thread.r.{the-opening-reply-says-where-the-draft-stands, who-may},
`.t.edit-with-chat`, its 8 `.x.`, `.k.` rows, ripple and part-way rows, q.chat-thread-template-thread-two-first-opens-at-once,
q.chat-thread-template-thread-the-new-chat-is-not-kept; chat-turn `.x.question-card-*` (12) and `.x.a-failed-step-offers-try-again`,
`.x.try-again-runs-from-the-failed-step`, q.chat-turn-question-card-after-a-reload; chat-thread.ask.r.the-chat-store-refuses-a-second-message,
chat-thread.ask.x.{send-comes-back-when-the-reply-ends, the-chat-store-refuses-a-second-message}; chat-thread.seed.k.{empty-input, deleted-link};
chat-thread.remove~legal-template.l.conversation; screen.trace.try-again; screen.question-card.k.* (9, one a new kind `after-a-reload`).
Renamed examples (old_ids on canvas/00-about.md and chat-turn/00-about.md): canvas.x.it-takes-two-… -> canvas.x.it-takes-three-…,
chat-turn.x.three-card-kinds-leave-the-chat -> chat-turn.x.two-card-kinds-leave-the-chat.
Gone: chat-thread.seed.t.create-draft (its button is part-3's; legal-template.make-a-draft.t.create-draft holds the words).

## 3. Requests to other owners
- **tpl-review-writer** (screens/part-3-templates.md): add `screen.template-page.create-draft -> screen.use-template.create-draft`
  to its `old_ids`. The row is gone from part-1, and rename_ids.py cannot run because the new id is already
  defined there. proofs.md (proof.chat-rename-* and proof.chat-delete-*) still names the old id in its setup text;
  with the old_ids entry it passes (R15 lists it).
- **integrator**: take `canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card`, `chat-turn.r.three-card-kinds-leave-the-chat`
  and `screen.template-page.create-draft` out of `changed` (they are renamed); add the ids of §2.
- **tpl-front-pages**: dec.2026-11-26.templates-is-in-the-menu-now now names chat-thread.r.a-hidden-section-address-opens-new-chat
  (its decision) and screen.rail; dec.2026-11-26.part-b-lives-in-two-parts `changes:` can list the 14 chat-turn rules
  of §1 and chat-thread.ask.r.one-typed-message-at-a-time. Feature rows my pages name: feat.template-page.scope.beside-the-chat,
  feat.template-edit-with-chat.scope.open. Journeys (J4, J9): canvas.open-template after describe, extract,
  chat-thread.template-thread; chat-thread.seed after make-a-draft.
- **No owner in this run (part-1 pages outside my list)**, words that now read stale, ids already renamed by the script:
  feature-chat-canvas.md (feat.chat-canvas.scope.two-kinds says the canvas holds two things); canvas/open-playbook.md
  (`canvas.open-playbook.t.shortcut` says a template leaves the conversation); canvas/close.md; chat-turn/press-a-suggestion.md
  says two to six follow-ups, while a template reply has up to three (conv.template-drafting.r.up-to-three-suggestions).

## 4. Choices made alone, and why
- The question card's controls: Skip, Next and the keys call chat-thread.ask (they post the answers on the last
  question); Back, step dots, options and Something else are `no action:`. Plan §4.2: a card answer is the person's message.
- **screen.trace.try-again** added: the request's Try again is a button and needs a control id; it calls the five flow
  actions with `or`. Not in plan §5.1.
- canvas.open-template opens on the latest draft for those who may see it and on the published version for anyone
  else, from "handled exactly as a playbook is" (canvas.open-playbook.r.always-starts-at-the-latest-version).
- chat-thread.ask: the plan says "decided for template chats"; today's toast refusal is kept as its own unknown rule
  so the as-built record is not lost, and q.chat-thread-ask-send-is-off-in-every-chat decides whether it goes.
- q.canvas-which-card-kinds-open-beside-the-conversation stays open, narrowed to the contract card; its template
  half is the request (canvas.r.it-takes-three-…). q.canvas-a-chat-store-card-leaves-the-chat now blocks the chat-turn rule.

## 5. Check state
`check.py prd --changed <my 12 files>`: what blocks is forward references only: K03 (dec.2026-11-26.templates-is-in-the-menu-now,
feat.template-page.scope.beside-the-chat and other feature rows, plus other owners' ids), K08 (decision pages),
K78 (feature pages), J3/J4/J9 (journeys). K42, K24, K47, K13, K14, K44, K20, K76, K80, K109 are 0 on my pages.

## 6. Follow-up (coordinator's ask): the four part-1 pages with stale wording, now fixed
- feature-chat-canvas.md: `feat.chat-canvas.scope.two-kinds` now says playbook and request today, template as the
  third (canvas.open-template, home feat.template-page.scope.beside-the-chat); `.scope.three-kinds-leave` now says a
  contract or document card leaves and names q.canvas-which-card-kinds-open-beside-the-conversation. **Both ids kept**
  (each row says why): action pages and tickets name them. Renaming them to `three-kinds` / `two-kinds-leave` is
  the clean fix if the lead wants it (rename_ids.py, then the action pages' `feature:` follow).
- canvas/open-playbook.md: `canvas.open-playbook.t.shortcut` no longer says a template leaves; a contract does.
- canvas/close.md: the prose under canvas.close.r.any-route-change-closes-it says two kinds leave, and the template
  opens beside; example canvas.close.x.any-route-change-closes-it now uses a contract card.
- chat-turn/press-a-suggestion.md: section 1 says two to six follow-ups, and up to three in a template flow, linking
  conv.template-drafting.r.up-to-three-suggestions and kind.template-suggestion (nothing copied).
- `check.py --changed` on the four: only forward references block (K03, K08: decision pages); K42 0.
