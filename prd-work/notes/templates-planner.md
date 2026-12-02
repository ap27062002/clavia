# templates-planner

Job: plan the Templates feature (Way 3, one feature added to a book that has a thin part-3), from
the PM request of 2026-11-26. Wrote two files only: `prd-work/plan-templates.md` and this one.
Nothing in `prd/` or `.claude/` was written. Nothing was committed.

## 1. Checked, not taken on trust

| claim | verdict | evidence |
|---|---|---|
| the inventory has no template action and one template control | true | `prd-work/inventory-2026-11-26/inventory.json`: `legal-template` thing; 0 actions with thing `legal-template`; `screen.template-page.open-in-word` (`calls: none: browser only`, `browser_work: [download]`). Same in 2026-11-16 |
| the book's Open in Word control id matches the inventory | **false** | the book has `screen.templates-list.open-in-word`; the inventory has `screen.template-page.open-in-word`. Plan §4.4 renames the book row (old_ids) |
| the book has a question card | false | no `screen.question-card.*` anywhere; part-4 has only `feat.intake-submit.scope.one-question` and `.suggestions-are-answers` |
| the canvas can hold a template | false | `kinds-canvas.md`: playbook and request only; `chat-turn.r.three-card-kinds-leave-the-chat` (status unknown) sends a template card to its own page; `q.canvas-which-card-kinds-open-beside-the-conversation` is open, recommended "both open in the canvas" |
| Intake accepts or rejects tracked changes in the app | false | `legal-document.accept-reject-change.r.changes-are-settled-in-word` (decided); the in-app rules are removed |
| Intake has an Editing vs Reviewing mode | false | nowhere in part-4 |
| conv.messages has a 10-second Undo | false | q.conv-messages-position-and-timing answered "copy the same behaviour as intake"; no number |
| Playbook has one share list | false | two: `obj-lb-playbook.f.shared-with` (viewers, owner only, set-audience) and the chat's Admin/Contributor/Commenter |
| Playbook comments are their own thing | false | `dec.2026-11-02.playbook-comments-are-legal-comments`: `legal_comment` rows with `playbookId`; no action pages yet |
| Playbook versions are their own thing | true | `obj-lb-playbook-version`, written once; publish is `obj-lb-playbook-version.lb-playbook-publish` |
| every plan quote of the request exists once | true | `grep -cF` on each, 2026-11-26 (one, "What most of them agreed (Recommended)", is on two lines: fine) |
| the coverage map covers every request item | true | the build script lists 1,010 item lines from line 36 and maps each; missing 0, extra 0 |

## 2. For the writers

- **Use the ids in plan §16.1 exactly.** They were made from the request, row by row. A writer
  that finds an id it cannot honestly hold (two rows the request says are one fact) writes it in
  its notes; it does not rename it alone.
- **The request wins over the prototype** (plan §9.3). The prototype is newer in places and older
  in others; "Fixes the design" lines always win.
- **Do not cite Playbook where Templates differs on purpose** (plan §4.3, last paragraph).
- **No `today` rule in part-3**, except a conflict row on `legal-template.open-in-editor` that
  says what the browser does now.
- **Quote the request's answer lines for the decisions**, not the earlier decisions' words.
  K85: after carrying the two replacements, search every part-3 page and journeys for
  `dec.2026-10-31.legal-template-is-the-library`, `live`, `kind.legal-template-kind`, and fix each hit.
- **The question card is part-1's.** Template flows cite `chat-turn.r.question-card-*`; the
  template-only words (counts sentence, "Draft It", skip leaves a field) are on
  `conv.template-drafting`.
- **Request references inside B7.5** ("Fields follow §4.", "Details follow §5.") mean B5 and B6
  (Part B numbering); the map points them there.
- **B7.4's numbered list runs 1, 2, 3, 4, 6, 5** in the request. Each item has its own rule; the
  order on the page may follow the request.

## 3. Prototype quotes for the screens writer (checked with grep -F by the helper)

Words only; never a behaviour rule alone (K67).

| control | quote |
|---|---|
| rail item | proto:prototype/src/app.js "{ id: 'templates', label: 'Templates'" |
| New Template | proto:prototype/src/modules.js "return mxListPage('Templates', mxCta('New Template'" |
| Describe a template | proto:prototype/src/modules.js "name: 'Describe a template'" |
| Upload templates | proto:prototype/src/modules.js "name: 'Upload templates'" |
| Extract from signed contracts | proto:prototype/src/modules.js "name: 'Extract from signed contracts'" |
| All Status | proto:prototype/src/modules.js "allLabel: 'All Status', viewCount: false, viewFind: true, counts: false" (no counts: the request wins) |
| Type, Owner, Language | proto:prototype/src/modules.js "drops: ['kind', 'owner', 'language']" |
| + Add items | proto:prototype/src/modules.js "more: ['jurisdiction', 'updated']" |
| Last updated buckets | proto:prototype/src/modules.js "const MX_WHEN_BUCKETS = ['This week', 'This month', 'Past 3 months', 'Older'];" |
| Custom range | proto:prototype/src/modules.js "h('span', { class: 'mx-fpop-t' }, 'Custom range…')" |
| Pick a start date | proto:prototype/src/modules.js "const say = !a ? 'Pick a start date'" |
| Group By | proto:prototype/src/modules.js "'aria-label': 'Group By', 'data-tip': 'Group By'" |
| No grouping | proto:prototype/src/modules.js "{ key: null, label: 'No grouping' }" |
| Columns | proto:prototype/src/modules.js "'aria-label': 'Columns', 'data-tip': 'Columns'" |
| Add a column | proto:prototype/src/modules.js "h('div', { class: 'mx-cols-h' }, 'Add a column')" |
| Reset to default | proto:prototype/src/modules.js "'Reset to default'" |
| Drafts made column | proto:prototype/src/modules.js "{ key: 'used', label: 'Drafts made', num: true, off: true" |
| Use Template (row) | proto:prototype/src/modules.js "{ label: 'Use Template', icon: 'fillin'" |
| Clone (row) | proto:prototype/src/modules.js "{ label: 'Clone', icon: 'copy'" |
| Change Status | proto:prototype/src/modules.js "'data-tip': 'Change Status'" |
| No templates yet. | proto:prototype/src/modules.js "empty: 'No templates yet.'" |
| Back to Templates | proto:prototype/src/template-chat.js "'aria-label': 'Back to Templates', 'data-tip': 'Back to Templates'" |
| Rename / Versions | proto:prototype/src/artifacts.js "row('Rename', { icon: 'rename', run: startRename })" · proto:prototype/src/artifacts.js "row('Versions', { icon: 'files', sub: versionsSub })" |
| Edit with Chat | proto:prototype/src/artifacts.js "'Edit with Chat');" |
| Comments | proto:prototype/src/template-chat.js "'aria-label': 'Comments', 'data-tip': 'Comments'" |
| Publish hover | proto:prototype/src/template-chat.js "title: 'Publish this template so people can create documents from it'" |
| Back to latest / Restore this version | proto:prototype/src/artifacts.js "}, 'Back to latest')," · proto:prototype/src/artifacts.js "}, 'Restore this version'))," |
| tabs | proto:prototype/src/modules.js "tabBtn('fields', 'Fields'), tabBtn('details', 'Details'), tabBtn('activity', 'Activity')" |
| side panel knob | proto:prototype/src/modules.js "knob.dataset.tip = on ? 'Hide Side Panel' : 'Show Side Panel';" |
| resize | proto:prototype/src/modules.js "title: 'Drag to resize · double-click to reset'" |
| field uses | proto:prototype/src/modules.js "n === 0 ? 'Not in the document yet' : n === 1 ? 'Used once' : `Used in ${n} places`" |
| Placeholder Style | proto:prototype/src/modules.js "h('span', { class: 'mx-blank-lab' }, 'Placeholder Style')" |
| styles | proto:prototype/src/modules.js "square: { label: 'Square brackets', l: '[', r: ']' }," (and round, curly, double, merge on their own lines) |
| hint | proto:prototype/src/modules.js "const hintTip = () => ['Type ', hintChip, ' anywhere to add a placeholder.'," |
| Delete Placeholder | proto:prototype/src/modules.js "'aria-label': 'Delete placeholder', 'data-tip': 'Delete Placeholder'" |
| Create "…" | proto:prototype/src/modules.js "h('span', {}, 'Create ', h('b', {}, '“' + row.label + '”'))" |
| k of N / Done (Esc) | proto:prototype/src/modules.js "h('span', { class: 'mx-nav-n' }, `${curAt + 1} of ${n}`)" · proto:prototype/src/modules.js "'aria-label': 'Done', 'data-tip': 'Done  (Esc)'" |
| comments tabs, thread menu | proto:prototype/src/template-chat.js "{ label: 'Resolve thread', icon: 'use'" (and Reopen thread, Delete thread) |
| comments empty | proto:prototype/src/template-chat.js "'Select any words in the template and choose Comment.'" |
| Clone template | proto:prototype/src/template-chat.js "h('h2', { class: 'pb-dlg-t' }, 'Clone template')" |
| Use Template | proto:prototype/src/modules.js "placeholder: 'Describe the deal, or attach a document'" · proto:prototype/src/modules.js "`${filled()} of ${t.fields.length} filled`" · proto:prototype/src/modules.js "onclick: draft }, 'Create Draft')" |
| Create New Template | proto:prototype/src/modules.js "title: 'Create New Template'," · proto:prototype/src/modules.js "Describe the document you want a template for, or add one of your own" |
| dialogs | proto:prototype/src/template-new.js "h('h2', { class: 'pb-dlg-t' }, up ? 'Upload Templates' : 'Extract from Signed Contracts')" · proto:prototype/src/template-new.js "up ? 'Drop your templates here' : 'Drop your signed contracts here'" · proto:prototype/src/template-new.js "choose(); } }, 'Choose Files')," · proto:prototype/src/template-new.js "onclick: fromMenu }, 'Add From'," |
| question card | proto:prototype/src/template-new.js "h('span', { class: 'tpn-rec' }, 'Recommended')" · proto:prototype/src/template-new.js "placeholder: 'Something else'" · proto:prototype/src/template-new.js "last ? (s.go \|\| 'Draft It') : 'Next'" |
| blanks card | proto:prototype/src/template-new.js "paint(); }, 'Select all')" · proto:prototype/src/template-new.js "h('span', {}, 'In the document'), h('span', {}, 'Placeholder')" · proto:prototype/src/template-new.js "placeholder: 'Text as it reads, e.g. 30 days'" |
| Edit with Chat opener | proto:prototype/src/template-chat.js "`Let's work on the ${t.name \|\| 'untitled'} template.`" |

(`\|` in the table stands for a plain `|` in the file.)

**Not in the prototype** (the request names them; no proto quote exists): Clear filters on
Templates, status-view counts, the Share dialog, the Delete dialog, Archive/Restore in Name ▾,
Build these / Use it / Use it anyway / Choose contract, "Template · Draft", "Upload N Files",
tracked-change marks.

## 4. Ids the helpers found that the plan relies on

- part-1: `kind.chat-artifact.template` ("a template, on its own page"), `kind.canvas.playbook`,
  `.request`, `canvas.c.kind-opens-beside`, `chat-turn.c.card-opens-beside-the-chat`,
  `canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card`, `canvas.conflict.five-card-kinds-two-canvas-kinds`,
  `q.chat-three-card-kinds-leave-the-chat` (answered in part), `q.canvas-which-card-kinds-open-beside-the-conversation` (open),
  `chat-thread.ask.r.one-typed-message-at-a-time` + `.t.still-answering`, `chat-turn.f.steps`,
  `kind.trace-source.template`, `chat-turn.press-a-suggestion`, `screen.bot-turn.follow-up` (2–6,
  not built), `chat-thread.playbook-thread`, `chat-thread.seed` (started from
  `screen.template-page.create-draft`, a part-1 screens row marked other part: part-3),
  `kind.chat-job.draft-from-a-template`, `kind.chat-job.template-from-precedents`, the eight
  decided template rules on canvas/00-about.md §9 (R-3.x, R-6.x).
- part-2: `obj-lb-playbook-version`, `.lb-playbook-publish` and its rules, `obj-lb-playbook.lb-playbook-restore-version`,
  `.lb-playbook-archive-*`, `.lb-playbook-duplicate`, `.set-audience`, `.save-chat-id`,
  `obj-lb-playbook.c.may-*`, `screen.share-playbook-dialog`, `kinds-playbook-history.md`.
- part-4: `legal-request.l.templates` (end-of-life cells say templates have no archive or delete),
  `legal-request.f.template-ids`, `screen.request-form.pick-templates` and its picker rows,
  `legal-request.r.the-request-form-counts-the-templates-it-holds` (counts `status==='live'` from the
  browser seed), `legal-request.open-slack-form.r.which-templates-are-offered`,
  `legal-request.submit-slack-form.r.a-template-gone-by-submit`, `legal-document.add` rules,
  `legal-document.open-in-editor.r.*`, `legal-document.track-changes.r.*`.
- part-6: `kind.legal-repository-type.*` (eight), `dec.2026-11-12.type-is-one-of-seven-or-other`.
- part-9: `legal-intake-settings.f.template-library-folder`.
- part-4's `kinds-legal-request-type.md` says a template names the seven *request* types in
  `requestType`: a different list from the contract types. `legal-template.f.request-type` goes
  (already decided to come off); the reviewer checks no page reads the two lists as one.

## 5. Choices I made alone (planner §7), and why

- **Ten features**, not four: the request has ten jobs with their own entry points; a feature per
  job keeps each slice small. `feat.templates-library` keeps its id and becomes the library job.
- **`conv.template-drafting`** for the shared Clavia rules. The alternative, the thing page, would
  hold about 210 rules; a reader looking up Publish would wade through drafting law.
- **Kinds pages for the closed lists** even where nothing stores the value (`of:` says what holds
  it, as kinds-playbook-history and kinds-chat-job already do). It gives every table row an id.
- **Splitting `legal-template/` by named file** between two writers, `00-about.md` owned by one.
  The card says owners hold whole folders; one folder with 21 pages cannot be split that way, and
  21 pages of which six are the heaviest in the book is too much for one agent.
- **Undo as "held until the message goes"** is a recommendation, not a decision (a question).
- **`reclaim-as-version` renamed** rather than removed: same trigger, new outcome.

## 6. Skill notes (not filed; the lead decides)

- planner.md step 7 has no answer for one thing folder with more than 20 actions. "Each agent owns
  whole folders" then forces one writer. A line allowing a split by named file, with `00-about.md`
  owned by one writer, would cover it.
- planner.md has no place for a request coverage map. The person asked for one; a short step
  ("from a request: one row per request item, with its home id") would make it standard.
- STRUCTURE.md's conventions pages are "rules that hold on every screen". A part whose agent
  behaviour holds across several actions of one thing has no named home; this plan used a
  conventions page. Worth a sentence either way.
- The request numbers Part B sections "§4", "§5" inside B7.5 meaning B5 and B6. A request template
  line ("use B-numbers inside Part B") would stop it.

## 7. Could not place

Nothing in the request is without a home. Three rows are homes that wait: Q4's three conflicts
(rows written `conflict` until answered), and the accept/reject rules (`unknown`, waiting on
Intake by the request's own words). Answers 1 and 6 ("Pull Templates from the build", two PRs) are
about the prototype PR and the PR split, not the book: n/a rows.
