# Plan: part-3-templates, the Templates feature (run of 2026-11-26)

Way 3. The book exists, and `part-3-templates` holds a thin chapter written from code on 2026-10-29
and 2026-10-31 (one thing, four action pages, two kinds pages, one feature page, a four-row screens
page). This run rewrites that part from the PM request and adds what every chat shares to part-1,
where the request says so. **One feature, one change note:** `chg.2026-11-26.templates-feature`.

Planner: templates-planner. This file and `prd-work/notes/templates-planner.md` are the only two
files it wrote. No book page was written.

**Inputs read in full:** `.claude/skills/write-prd/agents/planner.md`, `SKILL.md` (Way 2, Way 3,
splitting, who decides), `STRUCTURE.md`, `CONTRACT.md`, the repo `CLAUDE.md`, the request
`prd-work/pm/request-2026-11-26-templates.md` (all 1,415 lines, "Answers in chat" included), the
worked example `prd-work/plan-repository.md` and `prd-work/notes/repository-planner.md`, every page
of `prd/part-3-templates/`, `prd/screens/part-3-templates.md`, the decisions
`dec.2026-10-31.legal-template-is-the-library`, `dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder`,
`dec.2026-11-12.type-is-one-of-seven-or-other`, and `chg.2026-11-11.lb-573-sign-out-and-phase-menu`.
Swept by four read-only helpers (their findings are in the notes file, with ids): part-1 (canvas,
chat-turn, chat-thread, kinds-chat-artifact, kinds-canvas, kinds-chat-job, kinds-trace-source),
part-2 (every Playbook precedent the request calls "the Playbook way"), parts 4, 6, 9 and 0 (every row
naming a template or a contract type, roles, the rail, journeys), and the prototype
(`prototype/src/modules.js`, `template-chat.js`, `template-new.js`, `app.js`, `artifacts.js`,
`playbooks.js`).

**Inventory:** `prd-work/inventory-2026-11-26/inventory.json`, made 2026-11-26T17:29:24Z, roots
`../../backend` and `../../app/src`. 42 things, 160 actions, 197 controls. `legal-template` is a
thing (`legal_template`). It has **no** `legal-template.*` action. The only template control is
`screen.template-page.open-in-word` (`calls: none: browser only`, `browser_work: [download]`).
Previous: `prd-work/inventory-2026-11-16/inventory.json`: the same template rows; nothing about
templates moved between the two.

---


## A. Answers at the plan check (2026-11-27). This section wins over anything below it.

Hitansh Chandra answered §15 for the PM team; the words are saved at the foot of
`prd-work/pm/request-2026-11-26-templates.md` under "Plan check in chat, 2026-11-27". Quote them from there.

- **Q1** lists and depth: yes, as listed; full depth for all ten features.
- **Q2** comment threads: the part-3 folder `legal-template-comment` with its own actions; storage stays
  `q.legal-template-comment-store` for engineering.
- **Q3** contract types: keep part-6's `kinds-legal-repository-type` with its ids unchanged; Templates takes
  the types from the Repository's list until Settings is built. Keep the later row that moves it to Settings
  (the person: "But keep note for future please").
- **Q4** all three: the request wins.
  - (a) Word changes go into the template's draft; only Publish makes a version. A new decision replaces
    that part of `dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder`; its one shared
    library folder for the Word files stays. It matches Intake since 5 Nov
    (`legal-document.reclaim-as-version.r.a-session-close-makes-no-version`; Save as Version there, Publish here).
  - (b) the request wins: the chat job "template from precedents" runs Extract ("What most of them agreed").
  - (c) the fixed request-type map goes. Whether a request comes through Submit with AI or as an uploaded
    document, Clavia works out its type (and side, jurisdiction, language) and offers the published template
    that fits, asking with a card when more than one could fit. `q.legal-template-request-type-picks-nothing`
    gets a new decision; nothing is written as `conflict` for these three.
- **Q5** not written: agreed, as §8 lists; the "later" items stay as later rows.

## 0. Twelve choices this plan makes, in plain words

1. **Truth is the request, decided by Hitansh Chandra.** No code does what the request asks. Every
   new rule is `decided` (the request says it plainly), `unknown` (with a question) or `conflict`.
   A decided rule names `dec.2026-10-27.pm-is-the-reference` and quotes one request line,
   `pm:request-2026-11-26-templates.md "<words>"`. K47 reads `who: Hitansh Chandra` from the
   request's front matter, and the answer `"Me (Hitansh)"` makes him the PM who decides here.
2. **Every new action page is `ours: no-code-yet`.** The one start the inventory has,
   `screen.template-page.open-in-word`, goes in `legal-template.open-in-editor`'s `started_from`
   (INV5). Its `today` truth (a browser download) is a conflict row on that page, not a rule.
3. **The request wins over the prototype** where they differ (K67; the request's own "Fixes the
   design" lines). §9.3 lists every difference found; writers quote the request, never the
   prototype, for those.
4. **Two earlier decisions are replaced, as the person answered** (`"Replace both (Recommended)"`):
   `dec.2026-10-31.legal-template-is-the-library` (a Legal Admin makes a template live) by
   `dec.2026-11-26.owner-or-legal-admin-publishes`; the four kinds (agreement, addendum, order form,
   letter) by `dec.2026-11-26.templates-use-the-contract-types`. A third conflict the answer did not
   name is a question (Q4, §15).
5. **Part B is "Both"** (`"Both"`, answer 7): what is about templates lives in part-3; the question
   card, working steps, suggestions under a reply, one message at a time and the canvas live in
   part-1, changed only where the request says. One home per fact; the other part says `see <id>`.
6. **What every Clavia template flow shares has one home: a conventions page,
   `conv.template-drafting`.** B1.2, B2.2b–B2.10, B3 wording, B4, B5 and B6 hold in Describe,
   Upload, Extract and Edit with Chat alike. Writing them four times breaks K42; writing them on
   the thing page buries the data rules under 120 drafting rules. Each flow page says `see`.
7. **Closed lists get kinds pages, so each row of the request has an id:** the six steps, the 27
   cases, the 13 points, the six sources, the cards, the eight suggestion kinds, the three value
   groups, the seven checks, the five placeholder styles and the 17 activity events (§5.3).
8. **A suggested change, a comment thread, a field and a published version are things**, each
   with its own folder: a person acts on each by itself (split rule leg 1). Where each is stored
   is an engineering question (§7.2), never guessed.
9. **The list's share and the chat's share are one list** (`"List Share and chat share are one
   list."`). The plan does not copy Playbook's two lists. Where the one list is stored is
   q.legal-template-where-the-share-list-lives.
10. **"Same as Intake" and "the Playbook way" are pointers.** Where the request points at Intake
    or Playbooks, the rule says so and cites the row (§4.3). Where Templates differs on purpose
    (owner never changes; owner may archive and delete; Delete and Archive have Undo; Editors see
    only their own marks), the template rule says it and cites nothing of Playbook's.
11. **The status view, Clear filters, the Share dialog, the Delete dialog, Archive and Restore in
    Name ▾, "Build these", "Template · Draft" and "Upload N Files" are in**, though the prototype
    lacks them: the request names them.
12. **Every row of the request has a home** (§16, 1,010 rows). Writers use the ids in §16 and §16.1
    exactly; they may add ids, never rename these.

---

## 1. Parts

| part folder | menu area | order | feature ids |
|---|---|---|---|
| part-0-front | (no menu area) | 0 | holds every feature row |
| part-1-chat | New Chat | 1 | untouched except the rows of §10 |
| part-2-playbooks | Playbooks | 2 | untouched (cited, §4.3) |
| **part-3-templates** | **Templates** (rail, between Playbooks and Intake, everyone: `pm:request-2026-11-26-templates.md "is a top-level navigation item, between Playbooks and Intake, shown to **everyone** signed in."`) | **3** | **feat.templates-list, feat.template-page, feat.templates-library, feat.template-review, feat.template-word-and-download, feat.use-template, feat.template-describe, feat.template-upload, feat.template-extract, feat.template-edit-with-chat** |
| part-4-requests | Intake | 4 | untouched except §10 |
| part-5-agents | Agents | 5 | not written |
| part-6-vault | Repository | 6 | untouched except §10 |
| part-7-contracts | Contracts | 7 | untouched |
| part-8-projects | Projects | 8 | not written |
| part-9-settings | Settings | 9 | untouched except §10 |

### 1.1 Ten features, because the part holds ten jobs

Depth is **full for all ten**: the person chose `"Full run (Recommended)"` (answer 5). Front-pages
writes `q.templates-full-run` on features.md, answered with that line, two-way, decided under
`dec.2026-11-26.templates-depth`. `q.templates-depth` (answered 2026-10-30, "small") gets one line,
"replaced by q.templates-full-run", and stays answered. Q1 (§15) asks the person to confirm the
reading.

| feature id | name | one-line job | depth |
|---|---|---|---|
| feat.templates-list | Find a template | the list: rail item, New Template menu, status view, filters, + Add, Clear filters, Group By, Columns, search, sort, cells, row ⋯, empty states | full |
| feat.template-page | Read and change one template | open and close, layout, header, wording, placeholders, fields, placeholder style, details, activity, versions shown and restored, rename, the template beside a chat | full |
| feat.templates-library | Publish and keep the library (existing id, rescoped) | the stored record, statuses and their changes, versions, Publish, names, contract types, roles, Archive, Restore, Delete, Clone | full |
| feat.template-review | Share, comment and suggest | Share, the one share list, comments, suggested changes and who sees them, accept and reject | full |
| feat.template-word-and-download | Open in Word and Download | Open in Word through the one SharePoint connection, Editing and Reviewing, changes back into the draft, Download | full |
| feat.use-template | Use a template | Use Template page, filling by hand and with Clavia, Create Draft, Open in Word there, templates in Intake | full |
| feat.template-describe | Describe a template | Clavia drafts a template from words and files: six steps, cases, basis, questions, name, files, reply | full |
| feat.template-upload | Upload templates | files kept as they are; grouping, file kinds, new or version, blanks card, note, Things to look at | full |
| feat.template-extract | Extract from signed contracts | signatures, paper, amendments, grouping, plan with contract counts, wording question, blanks, reply | full |
| feat.template-edit-with-chat | Edit with Chat | the template's conversation, every ask, its questions, changes into the draft, people at once | full |

Each feature page needs `load:` and `cost:` (K86). Front-pages writes one main question each,
`q.feat-<feature>-load-and-cost`; describe, extract and edit-with-chat above all (research, deep
web research, many contracts at once).

### 1.2 Scope row ids (fixed now; action pages name them in `feature:`)

| scope row | in or out | what |
|---|---|---|
| feat.templates-list.scope.menu-item | in | Templates in the rail between Playbooks and Intake, everyone; lifts LB-573 for Templates |
| feat.templates-list.scope.layout | in | header row, toolbar row, table (§4) |
| feat.templates-list.scope.new-template-menu | in | New Template and its three ways, Legal roles only |
| feat.templates-list.scope.drop-files | in | files dropped on the list open Upload templates |
| feat.templates-list.scope.status-view | in | All Status, Draft, Published, Archived, with counts and a search box |
| feat.templates-list.scope.filters | in | Type, Owner, Language: values in use, counts, multi-select |
| feat.templates-list.scope.add-filter | in | + Add: Jurisdiction, Last updated with the custom range |
| feat.templates-list.scope.clear-filters | in | Clear filters keeps view, search, grouping and sort |
| feat.templates-list.scope.group | in | one level of grouping, headings that fold |
| feat.templates-list.scope.columns | in | default columns, added columns, order, Reset, kept for the person |
| feat.templates-list.scope.search | in | name, type, owner, description, language; as Intake's search |
| feat.templates-list.scope.table | in | the cells, cut text, a new template highlighted once |
| feat.templates-list.scope.sort | in | newest updated first; every heading sorts |
| feat.templates-list.scope.open-a-template | in | row click, Enter |
| feat.templates-list.scope.row-menu | in | the eight items, each only for who may |
| feat.templates-list.scope.same-as-intake | in | loading, scrolling, address, search timing, refresh, loading and error states (§4.3) |
| feat.templates-list.scope.empty-states | in | the four states of §8 |
| feat.template-page.scope.open-and-close | in | own address, back, close, Escape, deleted and no-access links |
| feat.template-page.scope.layout | in | side panel with three tabs, wording, comments pane, one side at a time |
| feat.template-page.scope.header | in | ‹, Name ▾, Edit with Chat, Share, Comments, Open in Word, Publish, × |
| feat.template-page.scope.wording | in | typing straight in, autosave, title rename, Editors suggest, others read |
| feat.template-page.scope.placeholders | in | brackets, the field list, the placeholder box, the hint, the selected field |
| feat.template-page.scope.fields | in | the Fields tab: rows, rename, delete |
| feat.template-page.scope.placeholder-style | in | the five styles |
| feat.template-page.scope.details | in | Type, Jurisdiction, Language, Owner, Status, Version, Created, Last updated |
| feat.template-page.scope.activity | in | one line per event, newest first |
| feat.template-page.scope.versions | in | Versions ▸, an older version read only, Back to latest, Restore this version |
| feat.template-page.scope.rename | in | Name ▾ → Rename |
| feat.template-page.scope.beside-the-chat | in | a template opens beside its conversation, as a playbook does |
| feat.template-page.scope.compare-versions | **out** | `"There is no compare between versions."` |
| feat.template-page.scope.field-types | **out** | `"There is no field type, required flag or default."` |
| feat.template-page.scope.fallback-clauses | **out** | `later: section 15` (alternative or fallback clauses) |
| feat.templates-library.scope.the-stored-record | in (changed) | the record: name, status, versions, owner, type, language, jurisdiction, placeholder style, fields, drafts made, dates, description, wording |
| feat.templates-library.scope.statuses | in | Draft, Published, Archived |
| feat.templates-library.scope.status-changes | in | only the changes that make sense, with the three refusals |
| feat.templates-library.scope.versions | in (was out) | Publish makes versions; every published version kept |
| feat.templates-library.scope.publish | in | the button, its hovers, the box, the refusal on a taken name |
| feat.templates-library.scope.names | in | two published templates never share a name; Clavia numbers a taken name |
| feat.templates-library.scope.contract-types | in | the seven plus Other, one list with the Repository |
| feat.templates-library.scope.roles | in | §3.2: who sees and does what |
| feat.templates-library.scope.archive | in | Archive with Undo |
| feat.templates-library.scope.restore | in | Restore comes back as a draft |
| feat.templates-library.scope.delete | in | Delete asks first, then Undo |
| feat.templates-library.scope.clone | in | Clone dialog, the copy |
| feat.templates-library.scope.in-approval | **out** | `later: the approval flow (section 15)` |
| feat.templates-library.scope.approval-flow | **out** | `later: section 15` |
| feat.templates-library.scope.unpublish | **out** | `"There is **no Unpublish**: to take a template out of use, archive it."` |
| feat.templates-library.scope.contract-types-in-settings | **out** | `later: section 15` (add, rename, remove types) |
| feat.templates-library.scope.change-many-at-once | **out** | `later: section 15` |
| feat.templates-library.scope.live-is-the-only-filter | **out** (was in) | replaced by feat.templates-library.scope.statuses (dec.2026-11-26.owner-or-legal-admin-publishes) |
| feat.templates-library.scope.the-four-kinds | **out** (was in) | replaced by feat.templates-library.scope.contract-types (dec.2026-11-26.templates-use-the-contract-types) |
| feat.templates-library.scope.who-writes-one | **out** (was in) | answered and replaced: dec.2026-11-26.owner-or-legal-admin-publishes |
| feat.templates-library.scope.publish-changes-nothing-stored | **out** (was in) | replaced by feat.templates-library.scope.publish; today's browser-only Publish is a findings row (§14) |
| feat.templates-library.scope.template-screens | **out** (was out) | reason changed: replaced by feat.templates-list and feat.template-page |
| feat.templates-library.scope.open-in-word | **out** (was out) | reason changed: replaced by feat.template-word-and-download.scope.open-in-word |
| feat.templates-library.scope.a-request-first-draft | **out** (stays) | reason changed: part-4's legal-document.add; Use Template is feat.use-template |
| feat.templates-library.scope.picking-a-type-standard | **out** (stays) | reason changed: Submit with AI picks the template that fits (part-4, §10) |
| feat.templates-library.scope.picker-on-the-request-form | **out** (stays) | reason changed: part-4's control; it offers every published template |
| feat.template-review.scope.share | in | Share dialog, Copy link, Editor and Commenter |
| feat.template-review.scope.one-share-list | in | list share and chat share are one list |
| feat.template-review.scope.comments | in | the Comments pane and threads |
| feat.template-review.scope.suggested-changes | in | every Editor change is a suggestion, as tracked changes |
| feat.template-review.scope.who-sees-suggestions | in | owner and Legal Admins all; each Editor their own |
| feat.template-review.scope.accept-and-reject | in | by the owner or a Legal Admin, as Intake once settled |
| feat.template-review.scope.notifications | **out** | `later: section 15` |
| feat.template-word-and-download.scope.open-in-word | in | through the one SharePoint connection; the page follows Word |
| feat.template-word-and-download.scope.editing-and-reviewing | in | owner and Legal Admins Editing; Editors Reviewing; not Commenters |
| feat.template-word-and-download.scope.back-into-the-draft | in | a closed Word session goes into the draft, no version |
| feat.template-word-and-download.scope.download | in | a .docx, draft or published by role |
| feat.use-template.scope.start | in | row ⋯ → Use Template, published only |
| feat.use-template.scope.from-a-request | in | Intake's first pass "Draft from <template>" opens the page |
| feat.use-template.scope.page | in | back, the describe box, FILL IN, one box per field, the read-only wording |
| feat.use-template.scope.fill-with-clavia | in | only what is stated; never over a typed value |
| feat.use-template.scope.create-draft | in | from a request: the next document version; from the list: a new chat |
| feat.use-template.scope.open-in-word | in | downloads the filled .docx, records nothing |
| feat.use-template.scope.intake | in | every published template offered in Intake; archived and deleted ones not |
| feat.use-template.scope.submit-with-ai-picks | in | Submit with AI picks the template that fits |
| feat.use-template.scope.drafted-documents-list | **out** | `later: section 15` |
| feat.template-describe.scope.entry | in | Create New Template page, New Chat, "Turn it into a template" |
| feat.template-describe.scope.read-the-ask | in | B7.2 |
| feat.template-describe.scope.basis | in | B7.3 |
| feat.template-describe.scope.questions | in | B7.4 |
| feat.template-describe.scope.drafting | in | B7.5 |
| feat.template-describe.scope.name | in | B7.6 |
| feat.template-describe.scope.files | in | B7.7 |
| feat.template-describe.scope.reply | in | B7.8 |
| feat.template-upload.scope.dialog | in | B8.1 |
| feat.template-upload.scope.reading | in | B8.2 |
| feat.template-upload.scope.grouping | in | B8.3 |
| feat.template-upload.scope.file-kinds | in | B8.4 |
| feat.template-upload.scope.new-version | in | B8.5 (Extract uses it too) |
| feat.template-upload.scope.blanks | in | B8.6 |
| feat.template-upload.scope.context-note | in | B8.7 |
| feat.template-upload.scope.reply | in | B8.8, Things to look at |
| feat.template-extract.scope.dialog | in | B9.1 |
| feat.template-extract.scope.checks | in | B9.2 |
| feat.template-extract.scope.grouping | in | B9.3 |
| feat.template-extract.scope.plan-and-questions | in | B9.4 |
| feat.template-extract.scope.blanks | in | B9.5 |
| feat.template-extract.scope.reply | in | B9.6 |
| feat.template-edit-with-chat.scope.open | in | B10.1 |
| feat.template-edit-with-chat.scope.into-the-draft | in | B10.2 |
| feat.template-edit-with-chat.scope.asks | in | B10.3, one-step asks |
| feat.template-edit-with-chat.scope.change-of-scope | in | B10.3 asks that run all six steps |
| feat.template-edit-with-chat.scope.questions | in | B10.4 |
| feat.template-edit-with-chat.scope.people-at-once | in | B10.5 |

106 scope rows: 87 in, 19 out (7 with `later:`, K111).

---

## 2. Things

Thing ids follow the book's `legal_*` layer. `legal-template` is the inventory thing. The four new
ones are not inventory things; their store is open (§7.2), so `stored_as` names the planned shape
and the question.

| thing id | part folder | owner (wave 1 / from wave 2) | placed by rule | source |
|---|---|---|---|---|
| legal-template | part-3-templates/legal-template/ (changed) | tpl-thing-writer / **tpl-library-writer** (00-about) | rule 1: the list and template page act on it most (about 120 controls) | be:entities/ENTITY_TYPE/legal_template_12.json "legal_template"; pm:request-2026-11-26-templates.md "Templates is where the legal team keeps the company's" |
| legal-template-version | part-3-templates/legal-template-version/ (new) | tpl-thing-writer / tpl-library-writer | rule 1: Versions ▸, the version band and Publish act on it. Split leg 1 (a person opens one and restores it by itself) and leg 2 (Intake and Use Template read the last published one). As Playbook's obj-lb-playbook-version | pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)." |
| legal-template-field | part-3-templates/legal-template-field/ (new) | tpl-thing-writer / tpl-library-writer | rule 1: the Fields tab, the placeholder box and the field list act on it. Split leg 1: renamed and deleted by itself. Stored inside the template row today (`fieldList`); the folder does not change that (planner card, checklist-item example) | pm:request-2026-11-26-templates.md "A field is a named blank." |
| legal-template-suggestion | part-3-templates/legal-template-suggestion/ (new) | tpl-thing-writer / **tpl-review-writer** | rule 1: the marks on the wording act on it. Split leg 1: accepted or rejected by itself | pm:request-2026-11-26-templates.md "Every change an Editor makes" |
| legal-template-comment | part-3-templates/legal-template-comment/ (new; **Q2**) | tpl-thing-writer / **tpl-review-writer** | rule 1: the Comments pane acts on it. Rule "the thing id is its table" points at part-4's `legal-comment` (playbook comments are `legal_comment` rows, dec.2026-11-02.playbook-comments-are-legal-comments). Two strong rules disagree: Q2 | pm:request-2026-11-26-templates.md "Comments are visible to everyone" |

### 2.1 Shared pieces reused, not redefined

| shared piece | its id, and its home | how part-3 uses it |
|---|---|---|
| contract types | `kind.legal-repository-type` (part-6, eight kinds) and `dec.2026-11-12.type-is-one-of-seven-or-other` | `legal-template.f.type` is `choice:` the same eight values; the list stays one (**Q3**) |
| the template's conversation | `chat-thread` (part-1); a chat id is a platform `service_hub_case`, as `obj-lb-playbook.l.chat` | `legal-template.f.conversation`, link `legal-template.l.conversation` |
| chat share roles | `dec.2026-10-31.chat-sharing-follows-the-enterprise-chat`, `screen.thread-screen.share` | Editor = chat Admin or Contributor; Commenter = Commenter |
| people | `dec.2026-11-02.no-member-records`; platform users | owner, shared people, authors: platform user ids, no member rows |
| roles | `actor.legal-admin`, `actor.lawyer` (Legal Senior and Junior), `actor.requester` (Non-legal), `dec.2026-11-19.side-and-level-roles-given-by-six-teams` | `legal-template.c.may-*` (§2.2) |
| the Word file and the library folder | `legal-template.f.editor-file`, `legal-intake-settings.f.template-library-folder`, `kind.legal-template-editor`, `actor.editor-connector`, `timer.editor-idle` | kept; Google Docs row removed (`"through the company's one SharePoint connection"`) |
| Intake's tracked-change look | `legal-document.edit-in-place.r.tracked-changes-shown-to-everyone`, `legal-document.track-changes.r.every-edit-is-marked` | the look only; who sees differs (`legal-template-suggestion.r.who-sees-the-marks`) |
| Intake's accept and reject | `legal-document.accept-reject-change.r.changes-are-settled-in-word` | "being updated": q.legal-template-suggestion-accept-and-reject-follow-intake |
| Intake's Open in Word | `legal-document.open-in-editor.r.*` (folder, file made once, fallback, one connection, page re-reads) | `legal-template.open-in-editor` says `see` row by row |
| the Intake list | `legal-request.r.the-intake-list-loads-in-three-reads`, `feat.intake-list.scope.paging`, `.search`, `screen.intake-list.column-sort`, `screen.intake-list.k.piece-fails` | `legal-template.r.the-list-loads-as-the-intake-list-does`, as Repository did |
| messages | `conv.messages.r.every-message-uses-the-one-message-area` | every `.t.` toast row cites it; Undo stays 10 s (new, `legal-template.r.undo-messages-stay-ten-seconds`) |
| text recognition, signature check | `actor.ocr`, `actor.signature-check` (part-6) | called inside upload and extract |
| a precedent's effective date | `canvas.r.a-precedents-effective-date-is-never-copied` (part-1) | `see` from fill-with-clavia (`"(Chat rule)"`) |
| the trace | `chat-turn.f.steps`, `kind.trace-source` (part-1) | each flow's working-step words are its own rule; the step list is part-1's |

### 2.2 Ids the thing-page writer must use

The full list is §16.1 (every id the coverage map names, by page). The thing writer may add ids,
never rename these. Highlights:

| id | what |
|---|---|
| legal-template.f.title (Name, kept), .f.key (kept), .f.description (kept), .f.blocks (the draft's wording, kept), .f.field-list (kept; each item a legal-template-field), .f.editor-file (kept) | unchanged ids, meanings updated |
| legal-template.f.status | new; `choice: draft, published, archived` (K73, K93) |
| legal-template.f.type | new; `choice:` the eight `kind.legal-repository-type` values |
| legal-template.f.language, .f.jurisdiction | new; blank when Clavia is unsure (`conv.template-drafting.r.never-writes-a-detail-it-is-unsure-of`) |
| legal-template.f.placeholder-style | new; `choice: square, parentheses, curly, double, merge` |
| legal-template.f.owner | new; a platform user id; never changes |
| legal-template.f.created-on, .f.last-updated, .f.drafts-made | new |
| legal-template.f.shared-with | new; people and role (editor, commenter); stored where: q.legal-template-where-the-share-list-lives |
| legal-template.f.conversation | new; the chat id; link `legal-template.l.conversation` → chat-thread, end of life: q.legal-template-the-conversation-is-deleted |
| legal-template.f.versions | kept id; now "the published versions, each a legal-template-version" (store: q.legal-template-version-is-its-own-row) |
| legal-template.f.live, .f.kind, .f.request-type, .f.version | **status: removed**, each naming the decision that ends it |
| legal-template.s.draft, .s.published, .s.archived | new states (K70: three labels) |
| legal-template.s.live, .s.not-live | **status: removed** |
| legal-template.c.may-see, .c.may-see-the-draft, .c.may-use, .c.may-create, .c.may-change, .c.may-suggest, .c.may-comment, .c.is-offered, .c.is-read-only, .c.is-read-only-for-the-person, .c.has-unpublished-changes, .c.name-is-free | the twelve conditions every action cites |
| legal-template.l.owner, .l.shared-with | → n/a: platform users |
| legal-template.history.* | one history row per `kind.legal-template-activity` kind, ids only (store: q.legal-template-activity-store-and-keep) |
| legal-template-version.f.number, .f.wording, .f.fields, .f.published-by, .f.published-on, .l.template | the version; written once |
| legal-template-field.f.name, .f.example, .f.key, .l.template | name and example only |
| legal-template-suggestion.f.kind (`choice: wording, field, detail`), .f.author, .f.via-clavia, .f.made-on, .f.change, .f.text-changed-since, .s.waiting, .s.accepted, .s.rejected, .l.template, .l.author | |
| legal-template-comment.f.words, .f.replies, .f.author, .s.open, .s.resolved, .l.template, .l.author | |

### 2.3 Links from other parts into these things

| link | holder page | what changes |
|---|---|---|
| legal-request.l.templates | part-4 legal-request/00-about.md | end-of-life cells now: deleted → "a form where it was picked says it is no longer available"; archived → same; never written by Templates. tpl-intake-crosspart rewrites the three cells (§10). part-3's archive and delete owe ripple rows to it (K54) |
| canvas.l.template (new) | part-1 canvas/00-about.md | the canvas holds a template; added by tpl-chat-crosspart |
| chat-thread (no link) | — | the template stores the chat id, not the other way round |

---

## 3. Things that became fields

| name | held in | reason |
|---|---|---|
| a placeholder (one place a field is used) | the wording, `legal-template.f.blocks` | no id, no record; its one action, Delete Placeholder, writes the field and the wording, so it is `legal-template-field.delete-placeholder` |
| status (Draft, Published, Archived) | legal-template.f.status | states; no kinds page (no status calls an action) |
| "Published with changes" | worked out: `legal-template.c.has-unpublished-changes` | the draft differs from the last version; nothing stores it |
| the version shown ("v5 · v4 published") | worked out from `.f.versions` and the condition | no field |
| the Activity tab | history rows (`legal-template.history.*`, kinds-legal-template-activity) | a list nobody acts on; store is q.legal-template-activity-store-and-keep |
| a reply in a comment thread | legal-template-comment.f.replies | no action of its own besides adding one (`legal-template-comment.reply` writes the thread) |
| list filters, search, grouping, sort, folded groups, columns | page address and the person's choices | as Intake; columns "kept for the person": q.legal-template-where-a-persons-choices-are-kept |
| the hint "hidden for good" | the person's choices | same question |
| the side panel width, which tab, the open pane | screen state | |
| an older version on show | screen state (`canvas.s.older-version` beside a chat) | |
| the Use Template values typed | screen state, cleared after Create Draft | `"The values typed are cleared once the draft is made."` |
| a change waiting out Undo | browser memory (recommended in q.legal-template-what-undo-takes-back) | |
| the grouping card, the blanks card | chat turns (part-1's chat-turn) | cards are what a turn shows; their answers feed the flow actions |
| a dragged file, an upload list in the dialog | screen state | nothing is kept until Upload |
| the plan message, the working steps, the reply, suggestions | chat turns (part-1) | |

---

## 4. Actions per owner

**34 live action pages in part-3 (plus 1 removed and 1 renamed), 2 new in part-1. None is in the
inventory; every one is `ours: no-code-yet`.** `legal-template/` alone holds 21 live pages, over the
20 of planner step 7, and one folder cannot be split by folder. So this plan splits that folder **by
named file** between two writers, with `00-about.md` owned by one of them (§12, and a skill note).

| owner agent | action ids |
|---|---|
| **tpl-library-writer** (legal-template/ 15 files of §4.1 group L, legal-template-version/, legal-template-field/) | legal-template.update, .set-detail, .set-placeholder-style, .archive, .restore, .delete, .restore-a-version, .clone, .share, .open-in-editor, .reclaim-into-the-draft, .download, .fill-with-clavia, .make-a-draft, .download-filled, .create (removed); legal-template-version.publish; legal-template-field.add, .rename, .delete, .delete-placeholder |
| **tpl-clavia-writer** (legal-template/ 6 files of group C) | legal-template.describe, .upload, .extract, .take-a-new-version-from-a-file, .edit-with-chat, .rework-with-chat |
| **tpl-review-writer** (legal-template-suggestion/, legal-template-comment/) | legal-template-suggestion.create, .accept, .reject; legal-template-comment.add, .reply, .resolve, .reopen, .delete |
| **tpl-chat-crosspart** (two new part-1 pages) | canvas.open-template, chat-thread.template-thread |

### 4.1 Every page: verb, start, writes, home

K13 counts a start from a screens action cell, a kinds "calls actions" cell, an actors "starts
actions" cell, or `started_by`. Each start below must also be in that place.

| group | action id | verb | started_from (or started_by) | what it writes | feature (home) | who_may |
|---|---|---|---|---|---|---|
| C | legal-template.describe | create | screen.create-template-page.send, screen.composer.send (a template ask in New Chat), screen.bot-turn.follow-up ("Turn it into a template") | a template: Draft v1, owner, name, type, language, jurisdiction, style, wording, fields; the chat becomes its conversation; history `created` | feat.template-describe.scope.entry | actor.legal-admin, actor.lawyer |
| C | legal-template.upload | create | screen.upload-templates-dialog.upload | one template per group, after the grouping and blanks cards | feat.template-upload.scope.dialog | actor.legal-admin, actor.lawyer |
| C | legal-template.extract | create | screen.extract-contracts-dialog.continue-in-chat | one template per group, after the cards | feat.template-extract.scope.dialog | actor.legal-admin, actor.lawyer |
| C | legal-template.take-a-new-version-from-a-file | update | started_by: legal-template.upload, legal-template.extract | the kept template's draft (or suggestions, for an Editor) | feat.template-upload.scope.new-version | n/a: started by the flows; the person who started them |
| C | legal-template.edit-with-chat | update | screen.composer.send, in the template's conversation | the draft (wording, fields, details), or suggestions for an Editor; undo | feat.template-edit-with-chat.scope.asks | actor.legal-admin, actor.lawyer, actor.requester (when shared as Editor) |
| C | legal-template.rework-with-chat | update | started_by: legal-template.edit-with-chat (a change of scope) | as edit-with-chat, after all six steps | feat.template-edit-with-chat.scope.change-of-scope | as edit-with-chat |
| L | legal-template.update | update | screen.template-page.wording, screen.template-page.title, screen.template-page.rename | `.f.blocks`, `.f.title`, `.f.last-updated`; Editors' typing starts legal-template-suggestion.create | feat.template-page.scope.wording | owner, Legal Admin; Editors as suggestions |
| L | legal-template.set-detail | update | screen.template-page.detail-type-option, .detail-jurisdiction-option, .detail-language-option | `.f.type`, `.f.jurisdiction` or `.f.language`, Last updated, history | feat.template-page.scope.details | owner, Legal Admin; Editors as suggestions |
| L | legal-template.set-placeholder-style | update | screen.template-page.placeholder-style-option | `.f.placeholder-style`, history | feat.template-page.scope.placeholder-style | owner, Legal Admin |
| L | legal-template.archive | archive | screen.templates-list.row-archive, screen.template-page.archive, screen.templates-list.status-cell-option, screen.template-page.detail-status-option | `.f.status` archived, history | feat.templates-library.scope.archive | owner, Legal Admin |
| L | legal-template.restore | restore | screen.templates-list.row-restore, screen.template-page.restore, screen.templates-list.status-cell-option, screen.template-page.detail-status-option | `.f.status` draft, history | feat.templates-library.scope.restore | owner, Legal Admin |
| L | legal-template.delete | delete | screen.template-delete-dialog.delete | the template and what is its own (q.legal-template-delete-is-for-good) | feat.templates-library.scope.delete | owner, Legal Admin |
| L | legal-template.restore-a-version | update | screen.template-page.version-band-restore | the draft's wording and fields from a version; history `version-restored` | feat.template-page.scope.versions | owner, Legal Admin |
| L | legal-template.clone | copy | screen.template-clone-dialog.clone | a new template: Draft v1, owned by the cloner | feat.templates-library.scope.clone | any Legal role |
| L | legal-template.share | update | screen.template-share-dialog.add-person, .role-option, .remove | the one share list | feat.template-review.scope.share | owner, Legal Admin (list); chat Admin too (chat share, part-1) |
| L | legal-template.open-in-editor | domain | screen.template-page.open-in-word (inventory) | `.f.editor-file`, the library folder once, history `opened-in-word` | feat.template-word-and-download.scope.open-in-word | owner, Legal Admin (Editing), Editors (Reviewing) |
| L | legal-template.reclaim-into-the-draft (renamed from reclaim-as-version) | update | timer.editor-idle; actor.editor-connector | the draft, or suggestions for an Editor's Reviewing session; no version | feat.template-word-and-download.scope.back-into-the-draft | timer.editor-idle, actor.editor-connector |
| L | legal-template.download | domain | screen.templates-list.row-download; started_by: legal-template.open-in-editor (no editor connected) | nothing | feat.template-word-and-download.scope.download | everyone who may see it |
| L | legal-template.fill-with-clavia | domain | screen.use-template.send | nothing stored; fills boxes | feat.use-template.scope.fill-with-clavia | everyone who may use it |
| L | legal-template.make-a-draft | domain | screen.use-template.create-draft | `.f.drafts-made`, history `draft-made`; starts chat-thread.seed (list) or part-4's next document version (request) | feat.use-template.scope.create-draft | everyone who may use it |
| L | legal-template.download-filled | domain | screen.use-template.open-in-word | nothing | feat.use-template.scope.open-in-word | everyone who may use it |
| L | legal-template.create | create | **status: removed** (replaced by describe, upload, extract) | — | — | — |
| L | legal-template-version.publish | create | screen.template-publish-box.publish | a version from the draft, `.f.status` published, history `published` | feat.templates-library.scope.publish | owner, Legal Admin |
| L | legal-template-field.add | create | screen.template-page.field-list-create; started_by: legal-template.update (closing bracket), legal-template.edit-with-chat | one field | feat.template-page.scope.placeholders | owner, Legal Admin; Editors as suggestions |
| L | legal-template-field.rename | update | screen.template-page.field-rename, .field-menu-rename, .placeholder-rename; started_by: legal-template.edit-with-chat | the name, every placeholder | feat.template-page.scope.fields | same |
| L | legal-template-field.delete | delete | screen.template-page.field-menu-delete; started_by: legal-template.edit-with-chat | the field; placeholders back to words | feat.template-page.scope.fields | same |
| L | legal-template-field.delete-placeholder | domain | screen.template-page.placeholder-delete | one place; the field too when last | feat.template-page.scope.placeholders | same |
| R | legal-template-suggestion.create | create | started_by: legal-template.update, .set-detail, .edit-with-chat, .rework-with-chat, .reclaim-into-the-draft, .take-a-new-version-from-a-file, legal-template-field.add, .rename, .delete, .delete-placeholder | one suggestion (author, via Clavia, kind, change) | feat.template-review.scope.suggested-changes | n/a: started by an Editor's change |
| R | legal-template-suggestion.accept | update | screen.template-page.suggestion-accept | the draft, the suggestion's state, history | feat.template-review.scope.accept-and-reject | owner, Legal Admin |
| R | legal-template-suggestion.reject | update | screen.template-page.suggestion-reject | the suggestion's state, history | feat.template-review.scope.accept-and-reject | owner, Legal Admin |
| R | legal-template-comment.add | create | screen.template-comments.comment-send | a thread (on words, or on the whole template) | feat.template-review.scope.comments | owner, Legal Admin, Editors, Commenters |
| R | legal-template-comment.reply | update | screen.template-comments.reply-send | a reply on the thread | feat.template-review.scope.comments | same |
| R | legal-template-comment.resolve | update | screen.template-comments.thread-resolve | state resolved | feat.template-review.scope.comments | same |
| R | legal-template-comment.reopen | update | screen.template-comments.thread-reopen | state open | feat.template-review.scope.comments | same |
| R | legal-template-comment.delete | delete | screen.template-comments.thread-delete | the thread | feat.template-review.scope.comments | author, owner, Legal Admin |
| X | canvas.open-template | domain | screen.bot-turn.artifact-card (a template card), screen.template-page.edit-with-chat (via chat-thread.template-thread) | canvas state | feat.template-page.scope.beside-the-chat | who may see the template |
| X | chat-thread.template-thread | domain | screen.template-page.edit-with-chat | opens or starts the template's conversation; stores the chat id the first time | feat.template-edit-with-chat.scope.open | who may see the draft |

`screen.template-page.suggestion-accept` and `.suggestion-reject` are planned controls whose words
wait on Intake (q.legal-template-suggestion-accept-and-reject-follow-intake); their `where` cell
names that question (K90).

**Two writes each** (K26 `part-done`, `call-fails`): describe, upload, extract (template + chat),
take-a-new-version-from-a-file, edit-with-chat, rework-with-chat, make-a-draft (template count +
chat or request document), publish (version + template), delete (template + its versions, fields,
suggestions, comments, file), clone, suggestion.accept, field.delete, field.delete-placeholder.
**Outside calls** (K91 `outside-value`, K105, a non-n/a `same-time`): describe, upload, extract,
edit-with-chat, rework-with-chat, fill-with-clavia (the model, web and legal search, OCR, the
signature check, file pickers), open-in-editor, reclaim-into-the-draft (SharePoint).
**Keep each page under the main-rule cap (R39):** every shared rule lives once on
`conv.template-drafting` or a thing page; flow pages say `see`. If describe still passes the cap,
its worked examples stay examples, not rules.

### 4.2 What is not a separate action, and why

| request item | where it goes | why |
|---|---|---|
| open a template, Back, ×, Escape, tabs, side panel, Versions list, an older version, Back to latest | screens rows `no action:` | writes nothing |
| filters, status view, + Add, calendar, Clear filters, Group By, Columns, search, sort | screens rows `no action:`; rules on legal-template/00-about.md | reads; the book has no `verb: read` page |
| select a field, ↑ ↓ k of N, the hint × | `no action:`; rules on legal-template-field/00-about.md and legal-template/00-about.md | view only (the hint: the person's choice, §3) |
| Publish button, Share, Comments, Clone, Delete, ⋯ | `no action: opens <screen>` | they open a box or dialog |
| Copy link | `no action: copies the template page's address`, `legal-template.share.t.link-copied` | writes nothing |
| Undo on every message | `screen.template-toast.undo`, `no action:` under the recommended answer of q.legal-template-what-undo-takes-back | the change waits in the browser; if the PM picks "do, then undo", each Undo becomes an action page (noted in the question) |
| answering a question card, the grouping card, the blanks card | part-1 chat turns (`chat-thread.ask`), feeding the flow actions | a card answer is the person's message |
| Unpublish, change owner, send for approval | nowhere | §8 |
| Edit with Chat's "undo that" | a rule on legal-template.edit-with-chat | the same trigger (a message) |
| the page following Word while open | `legal-template.open-in-editor.r.the-page-follows-word` | as `legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file` |
| Status cell options that are refused | `no action:` with the refusal text row (archive, restore, publish pages) | nothing is written |

### 4.3 "Same as Intake" and "the Playbook way": the `see` map

| request words | template rule | cites |
|---|---|---|
| §8 "The list behaves as the Intake list" | legal-template.r.the-list-loads-as-the-intake-list-does | legal-request.r.the-intake-list-loads-in-three-reads, feat.intake-list.scope.paging, feat.intake-list.scope.search, screen.intake-list.column-sort, screen.intake-list.k.piece-fails |
| §6.2 counts "as the Repository" | legal-template.r.a-filter-offers-only-values-in-use-with-counts | legal-repository-document.r.the-list-loads-as-the-intake-list-does (its counts) |
| §9.9, B1.7 tracked changes "as in Intake" | legal-template-suggestion.r.shown-as-word-shows-tracked-changes | legal-document.track-changes.r.every-edit-is-marked, legal-document.edit-in-place.r.the-word-view-draws-moved-words |
| §9.9 accept and reject "follows Intake's tracked changes" | legal-template-suggestion.accept / .reject: `unknown` | q.legal-template-suggestion-accept-and-reject-follow-intake; legal-document.accept-reject-change.r.changes-are-settled-in-word |
| §11.1 Open in Word "as in Intake" | legal-template.open-in-editor rules | legal-document.open-in-editor.r.a-documents-file-is-made-once, .r.no-editor-connected-falls-back-to-download, .r.word-sync-signs-in-through-one-workspace-connection, .r.an-expired-sign-in-pauses-every-session, .r.the-page-re-reads-while-word-has-the-file |
| §14 "Messages appear the same way as in Intake" | every `.t.` toast row | conv.messages.r.every-message-uses-the-one-message-area |
| B1.3 "Same as Intake" | part-1 change (§10) | chat-thread.ask.r.one-typed-message-at-a-time |
| B3 "follows the Intake Submit with AI card" | part-1 card rules (§10) | feat.intake-submit.scope.one-question, feat.intake-submit.scope.suggestions-are-answers |
| §2.5 versions "the Playbook way" | legal-template-version rules | obj-lb-playbook-version.r.a-version-is-made-only-on-publish-and-duplicate (except: a clone writes no version, `"It carries **no** comments, activity, versions or sharing."`), obj-lb-playbook-version.lb-playbook-publish.r.there-is-no-unpublish, obj-lb-playbook.lb-playbook-restore-version |
| §3.3 Share "same as Playbook's" | legal-template.share | the dialog's look only: screen.share-playbook-dialog. Not its two lists |
| §9.11, B10.1 Edit with Chat "Same as Playbook" | chat-thread.template-thread | chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat, obj-lb-playbook.save-chat-id, dec.2026-11-17.one-chat-per-playbook |
| §9.12 "handled exactly as a playbook is" | canvas.open-template | canvas.open-playbook |
| B1.6 "Same as Playbook" | legal-template.r.every-change-goes-into-the-draft | obj-lb-playbook.lb-playbook-restore-version ("publishes nothing") |

**Where Templates differs from Playbook on purpose** (the request says so; never cite Playbook for
these): the owner never changes (`obj-lb-playbook.change-owner` has no template twin); the owner may
archive and delete (Playbook: Legal Admin only); Delete and Archive have Undo (Playbook:
dec.2026-11-14.a-playbook-delete-has-no-undo); one share list (Playbook: two); Editors see only
their own marks (Intake: everyone).

### 4.4 Existing part-3 rows this run changes, removes or renames

| row | what happens | why |
|---|---|---|
| legal-template.create | page `status: removed`; its rules `status: removed` | three create pages replace it; its control now opens a menu |
| legal-template.update | changed: "Type into a template's wording"; `.r.editing-does-not-touch-live`, `.r.approve-sets-live-and-nothing-else`, `.x.publish-makes-it-live`, `.x.a-lawyer-does-not-see-publish` removed; `.r.who-may` rewritten | approve moves to publish |
| legal-template.open-in-editor | changed: who may (Editing, Reviewing), one SharePoint connection, the page follows Word, history | §11.1 |
| legal-template.reclaim-as-version | **renamed** `legal-template.reclaim-into-the-draft` with `rename_ids.py` (`old_ids`); `.r.a-closed-or-idle-session-becomes-a-version` → removed, replaced by `.r.a-closed-session-goes-into-the-draft` | the id names the old behaviour (SKILL "Rename an id that names the old bug") |
| legal-template.f.live, .s.live, .s.not-live, .f.kind, .f.request-type, .f.version | `status: removed` | the two replacements |
| legal-template.conflict.screens-read-another-store, .request-type-is-not-what-picks-one | rewritten to name the new decision (K85) or removed | |
| q.legal-template-who-writes-one, q.legal-template-storage-versions, q.legal-template-request-type-picks-nothing, q.legal-template-create-who-else-may, q.legal-template-update-editing-a-live-template, q.legal-template-update-same-time, q.legal-template-open-in-editor-folder-made-then-file-fails, q.legal-template-reclaim-field-list-rederivation-ambiguity | stay with their status; each answered one gets "replaced by <new decision>"; each open one on a removed page goes `status: removed` with the page, or moves | K85, K58 |
| kinds-legal-template-kind.md | page `status: removed`, four kinds removed | dec.2026-11-26.templates-use-the-contract-types |
| kind.legal-template-editor.google | `status: removed` | `"through the company's one SharePoint connection"` |
| screen.templates-list.edit-template | `no action: gone: the row menu has no Edit (section 7.4)` | R48 |
| screen.templates-list.publish | **renamed** `screen.template-page.publish` (old_ids) | it is on the page |
| screen.templates-list.open-in-word | **renamed** `screen.template-page.open-in-word` (old_ids), the inventory id | INV5 |
| screen.template-page.create-draft (today defined on screens/part-1-chat.md) | **renamed** `screen.use-template.create-draft`; the row moves to the part-3 screens page; part-1 keeps no copy | one home |
| journeys journey.nora-asks-and-legal-delivers, journey.lena-keeps-the-template-library (it Unpublishes), journey.kestrel-msa-from-ask-to-repository, journey.priya-asks-for-a-request-and-uses-the-slack-form, journey.priya-asks-legal-in-teams | rewritten by the journey writer (§12.2) | J1: they run removed and renamed pages |

---

## 5. The screens page and its control ids

`prd/screens/part-3-templates.md`, rewritten, owned by **tpl-review-writer** (wave 3). It is the one
home of every part-3 control id. Every row's `where` starts `ours:` (no code), except
`screen.template-page.open-in-word`, which keeps its inventory source and adds the target in its
action cell. Sources quote the request line that names the control; a prototype quote may be added
for words (§9).

### 5.1 The ids, by screen (about 200; the writer reports the exact count)

| screen id | where | control suffixes | action cell notes |
|---|---|---|---|
| screen.templates-list (kept) | the Templates rail item; route `/templates` | title, new-template, new-describe, new-upload, new-extract, drop-files, status-view, status-option, status-search, filter-type, filter-owner, filter-language, filter-search, filter-clear, add-filter, add-jurisdiction, add-last-updated, filter-jurisdiction, filter-last-updated, last-updated-option, last-updated-custom, clear-filters, group-by, group-option, group-header, columns, column-drag, column-hide, column-add, columns-reset, search, col-name, col-status, col-version, col-owner, col-last-updated, col-type, col-jurisdiction, col-language, col-fields, col-drafts-made, row-open, row-more, row-use-template, row-open-item, row-share, row-clone, row-download, row-archive, row-restore, row-delete, status-cell, status-cell-option, empty-new-template, empty-clear-filters; kept with `no action: gone:` edit-template | new-describe → `no action: opens screen.create-template-page`; new-upload, drop-files → `no action: opens screen.upload-templates-dialog`; new-extract → `no action: opens screen.extract-contracts-dialog`; row-download → legal-template.download; row-archive, row-restore → archive, restore; status-cell-option → `legal-template.archive or legal-template.restore` (refused options `no action:`); col-<name> are the headings, which sort; the rest `no action:` |
| screen.templates-range-calendar | inside Last updated, after Custom range… | prev-month, next-month, day, back, apply | `no action:` all |
| screen.template-page (kept) | full page over the list, own address; or beside a chat (canvas) | back, close, escape (`event: auto`), name-menu, rename, versions, version-item, version-band, version-band-back, version-band-restore, archive, restore, delete, edit-with-chat, share, comments, open-in-word, publish, tab-fields, tab-details, tab-activity, side-panel-edge, side-panel-knob, title, wording, field-list, field-list-item, field-list-create, placeholder, placeholder-rename, placeholder-delete, hint, hint-close, selected-field-prev, selected-field-next, selected-field-done, field-row, field-rename, field-more, field-menu-rename, field-menu-delete, placeholder-style, placeholder-style-option, detail-type, detail-type-option, detail-jurisdiction, detail-jurisdiction-option, detail-language, detail-language-option, detail-owner, detail-status, detail-status-option, detail-version, detail-created, detail-last-updated, comment-on-selection, suggestion-mark, suggestion-accept, suggestion-reject | wording, title, rename → legal-template.update; version-band-restore → restore-a-version; archive, restore; delete → `no action: opens screen.template-delete-dialog`; edit-with-chat → chat-thread.template-thread; open-in-word → legal-template.open-in-editor; publish → `no action: opens screen.template-publish-box`; field-list-create → legal-template-field.add; field-rename, field-menu-rename, placeholder-rename → legal-template-field.rename; field-menu-delete → legal-template-field.delete; placeholder-delete → legal-template-field.delete-placeholder; placeholder-style-option → set-placeholder-style; detail-*-option → set-detail (status → archive or restore); suggestion-accept, -reject → legal-template-suggestion.accept, .reject |
| screen.template-publish-box | under Publish | publish, cancel | publish → legal-template-version.publish |
| screen.template-delete-dialog | over the list or page | delete, cancel | delete → legal-template.delete |
| screen.template-clone-dialog | over the list | name, clone, cancel | clone → legal-template.clone |
| screen.template-share-dialog | over the list or page; looks as screen.share-playbook-dialog | add-person, role-option, remove, copy-link, close | add-person, role-option, remove → legal-template.share |
| screen.template-comments | the Comments pane, right | add-comment, close, tab, thread-open, reply-box, reply-send, comment-send, discard, thread-more, thread-resolve, thread-reopen, thread-delete | comment-send → legal-template-comment.add; reply-send → .reply; thread-resolve → .resolve; thread-reopen → .reopen; thread-delete → .delete |
| screen.template-toast | the app's one message area (conv.messages) | undo | `no action:` (q.legal-template-what-undo-takes-back) |
| screen.use-template | from row ⋯ → Use Template, or Intake's first pass | back, describe-box, attach, send, filled-count, field-box, blank-in-wording, title, open-in-word, create-draft | send → legal-template.fill-with-clavia; create-draft → legal-template.make-a-draft (renamed from screen.template-page.create-draft); open-in-word → legal-template.download-filled |
| screen.create-template-page | New Template → Describe a template | back, ask-box, plus-menu, upload-files, source, drop-files, send | send → legal-template.describe |
| screen.upload-templates-dialog | New Template → Upload templates, or a drop | drop-zone, choose-files, add-from, add-from-item, file-rename, file-remove, add-more, context, cancel, upload, close | upload → legal-template.upload |
| screen.extract-contracts-dialog | New Template → Extract from signed contracts | drop-zone, choose-files, add-from, add-from-item, file-remove, context, cancel, continue-in-chat, close | continue-in-chat → legal-template.extract |
| screen.template-grouping-card | a card in an Upload or Extract chat | build-these, use-it, use-it-anyway, choose-contract | `no action:` (the person's answer, part-1's chat-thread.ask, feeds the flow) |
| screen.template-blanks-card | a card in an Upload, Extract or Describe-with-a-file chat | select-all, row-tick, rename, show-more, add-text, add-name, add, apply, reopen | same |

**Part-1 owns** `screen.question-card` (back, step-dot, option, something-else, skip, next, key),
`screen.bot-turn.artifact-card` (a template card now calls canvas.open-template), `screen.composer.send`,
`screen.rail` (§10).

**Screen cases** for each screen: K72 (`figures`, `before-first-answer`, `loads-in-pieces`, and for
the list `direct-link`, `filter-cleared`, `partly-loaded`, `piece-fails`), K87 `how-records-open`,
K83 `speed`, K92 `keyboard`, K104 `where-items-show`, K107 `dialogs`. The list's empty states are
`screen.templates-list.k.empty-states` and `.k.filter-cleared`, naming the four
`legal-template.r.empty-*` rules. The keyboard rules: row Enter; Escape order
(`legal-template.r.escape-closes-the-innermost-first`); the field list ↑ ↓ Enter Tab Escape; Rename
Enter and Escape; the Clone dialog Enter and Escape; the card keys 1–4 (part-1).

### 5.2 One new conventions page

`prd/conventions/template-drafting.md`, id `conv.template-drafting`, owner **tpl-drafting-writer**.
It holds what every Clavia template flow shares (§0 choice 6): 124 ids in §16.1 (rules `.r.`,
examples `.x.`). A conventions page has no `.t.` rows, so exact message words it owns are examples
(`.x.counts-before-questions`, `.x.i-need-this-one`, `.x.blanks-card-other-words`,
`.x.the-grouping-card`, `.x.the-plan-message-for-a-mutual-nda`, `.x.the-reply-after-drafting-an-msa-for-germany`)
and the flow pages that show them repeat the words as `.t.` rows with `rule: conv.template-drafting.r.<rule>`.
No rule there is `today`.

### 5.3 Kinds lists

| list | part folder | owner agent | held in field (`of:`) | kinds |
|---|---|---|---|---|
| kinds-legal-template-placeholder-style.md (new) | part-3 | tpl-library-writer (w3) | legal-template.f.placeholder-style | square (default), parentheses, curly, double, merge; calls n/a |
| kinds-legal-template-activity.md (new) | part-3 | tpl-library-writer (w3) | the kind of a template history row (store: q.legal-template-activity-store-and-keep) | created, published, archived, restored, version-restored, detail-changed, field-added, field-renamed, field-deleted, placeholder-style-changed, change-suggested, change-accepted, change-rejected, opened-in-word, draft-made, cloned, commented (17) |
| kinds-legal-template-editor.md (changed) | part-3 | tpl-library-writer (w3) | legal_template.editorFile.provider | sharepoint (calls open-in-editor, reclaim-into-the-draft); google removed |
| kinds-legal-template-kind.md (removed) | part-3 | tpl-library-writer (w3) | — | page and four kinds `status: removed` |
| kinds-template-step.md (new) | part-3 | tpl-drafting-writer | the step a template flow is in, shown in chat-turn.f.steps | understand, research, plan, decide, draft, check; calls: the flows that run it (§B2.1's second table) |
| kinds-template-case.md (new) | part-3 | tpl-drafting-writer | the case Clavia works out first (not stored) | 18 cases + 9 edge cases (§16.1); calls: the flow page holding its rule |
| kinds-template-point.md (new) | part-3 | tpl-drafting-writer | a point settled before drafting (not stored) | 13; label carries the need (always, when relevant, named default) |
| kinds-template-source.md (new) | part-3 | tpl-drafting-writer | where a claim's source comes from (shown in chat-turn.f.cites) | 6, ranked |
| kinds-template-card.md (new) | part-3 | tpl-drafting-writer | the card a template flow asks with | where-to-look, is-that-what-you-mean, nothing-reliable-found, kind, which-part, basis, new-or-version, permission, grouping, which-file, our-side, stance, positions, language, jurisdiction, clause-numbering, schedules, which-wording, blanks, replace-a-field, whose-words, new-or-change-for-a-country, new-or-change-for-a-language, which-language-wins, translate-or-only-the-label (25) |
| kinds-template-suggestion.md (new) | part-3 | tpl-drafting-writer | the kind of a suggestion under a template reply (chat-turn.f.suggest) | 8; calls chat-turn.press-a-suggestion → legal-template.edit-with-chat |
| kinds-template-value-group.md (new) | part-3 | tpl-drafting-writer | which group a value is in, on the blanks card | deal-values (ticked), positions (unticked), legal-wording (never offered) |
| kinds-template-check.md (new) | part-3 | tpl-drafting-writer | a check run before showing a draft | 7 |
| kind.legal-repository-type (existing, part-6) | part-6 | tpl-intake-crosspart (section 1 only) | also legal-template.f.type | unchanged eight kinds |
| kind.chat-artifact.template, kind.canvas.template (part-1) | part-1 | tpl-chat-crosspart | | §10 |

---

## 6. Actors

| actor id | type | from | starts actions |
|---|---|---|---|
| actor.legal-admin | role | existing; does everything an owner may on every template | n/a: from screens |
| actor.lawyer | role | existing; Legal Senior and Junior: create, clone; owner of their own | n/a |
| actor.requester | role | existing; Non-legal: sees published and shared drafts, uses templates, may be shared as Editor or Commenter. One sentence added | n/a |
| actor.clavia | agent | existing; drafts and changes templates (Part B) | n/a: inside the flows |
| actor.editor-connector | outside | existing; now SharePoint only for templates | legal-template.reclaim-into-the-draft |
| timer.editor-idle | timer | existing | legal-template.reclaim-into-the-draft |
| actor.ocr, actor.signature-check | program | existing (part-6) | n/a: called inside upload and extract |
| actor.sharepoint-picker, actor.google-drive-picker | outside | existing | n/a |
| **actor.onedrive-picker**, **actor.imanage-picker**, **actor.dropbox-picker**, **actor.box-picker** | outside | **new.** Each source's own picker in the + menu and Add From (q.legal-template-which-file-sources-are-connected) | n/a |
| **actor.docusign-picker** | outside | **new.** Picks signed envelopes in Extract's Add From (not the completion hook actor.docusign-connect) | n/a |
| **actor.legal-research** | outside | **new.** Web and legal search Clavia reads: official law and regulator sites, recognised publishers; "Deep web research" (q.legal-template-which-research-service) | n/a: called inside the flows |
| actor.link-guesser | attacker | existing; one sentence: a template address for a draft the person may not see (`legal-template.r.a-draft-you-may-not-see-says-ask-the-owner`) | n/a |

No timer of this part's own.

---

## 7. Questions and decisions

Question ids start with the thing id. `who:` is `[product]` unless marked. Every one-way door has
`recommended:` and default `wait` (K49). `main` unless marked edge; law or privacy is main (K79).

### 7.1 Answered by the request: decided, no question

The request answers these plainly; each is a decided rule quoting its line, with no question:
the owner never changes; two published templates never share a name, checked at Publish; Clavia
never publishes, archives, deletes, clones, shares or changes owner or status; comments are seen
by everyone who sees the template; Clavia never reads what the person could not open; search words
hold no client names, deal values or template text; signatures are removed and confidential
details listed; a deleted template's link says so; Undo messages stay 10 seconds. The "proposed"
Part B points are decided (`"Confirmed, write as decided"`, answer 4).

### 7.2 Open questions this plan adds

| id | home page | door | ask | recommended |
|---|---|---|---|---|
| q.legal-template-version-is-its-own-row | legal-template-version/00-about.md | **one-way** (stored data), `who: [engineering]` | One row per published version, or a list inside the template row? | one row per version, written once, as obj-lb-playbook-version |
| q.legal-template-field-stays-in-the-row | legal-template-field/00-about.md | **one-way** (stored data), `who: [engineering]` | Fields stay `fieldList` in the template row, or rows of their own? | stay in the row: name, example and a key each |
| q.legal-template-suggestion-store | legal-template-suggestion/00-about.md | **one-way** (stored data), `who: [engineering]` | How is a suggested change kept? | one row per suggestion (author, via Clavia, kind, change, made on, state); wording ones are also Word tracked changes in the template's file |
| q.legal-template-comment-store | legal-template-comment/00-about.md | **one-way** (stored data), `who: [engineering]` (after Q2) | Comment threads as `legal_comment` rows with a template id, or a table of their own? | `legal_comment` rows with `templateId`, as playbook comments |
| q.legal-template-where-the-share-list-lives | legal-template/00-about.md | **one-way** (permissions) | The one list: the template conversation's chat share, or a list on the template mirrored to the chat? | the conversation's chat share; a template with no conversation gets one at its first share; the template row keeps nothing |
| q.legal-template-delete-is-for-good | legal-template/delete.md | **one-way** (deleting data) | What goes, and when? | held while the message shows; then gone for good with its versions, fields, suggestions, comments, activity and Word file; its conversation stays in History; drafted documents untouched; a request pointing at it says it is no longer available |
| q.legal-template-activity-store-and-keep | legal-template/00-about.md | **one-way** (history, privacy), `who: [engineering, product]` | Where are activity lines kept, what do they copy, how long? | ids and the event only (no names, no values except the detail value and a counterparty name for draft-made), kept as long as the template, erased with it |
| q.legal-template-which-file-sources-are-connected | legal-template/describe.md | **one-way** (permissions, privacy) | Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box, DocuSign: whose connection, and which exist? | one company connection each (dec.2026-11-12.one-company-connection); a source not connected is not offered; Repository only for Legal roles |
| q.legal-template-which-research-service | conventions/template-drafting.md | **one-way** (privacy, cost), `who: [engineering]` | Which web and legal search does Clavia use, and what may leave the app? | one named service; queries hold only the rules of conv.template-drafting.r.search-words-hold-no-client-data; "Deep web research" offered only when the service is on |
| q.legal-template-suggestion-accept-and-reject-follow-intake | legal-template-suggestion/accept.md (blocks accept and reject rules) | two-way, main | Intake's accept and reject are "being updated". Until then? | the owner or a Legal Admin accepts or rejects one suggestion at a time on the template page, or all of one person's; wording ones also in Word; field and detail ones only in Clavia |
| q.legal-template-what-undo-takes-back | legal-template/00-about.md | two-way (delete part is under the delete question) | Is a change with Undo made at once and undone, or held until the message goes? | held in the browser while the message shows, sent when it goes (Repository's way); Undo of Archive puts back the status it had |
| q.legal-template-where-a-persons-choices-are-kept | legal-template/00-about.md | two-way, `who: [engineering]` | Columns and the hidden hint "for the person": in the browser or on the server? | on the server, per person, so they follow the person |
| q.legal-template-the-conversation-is-deleted | legal-template/00-about.md (link end of life) | two-way, edge | The template's chat is deleted from History. | the link clears; Edit with Chat starts a new one as for a template with none |
| q.legal-template-two-people-type-at-once | legal-template/update.md | two-way, edge | Two people type in one paragraph. | each paragraph saves on its own; the later save wins and the other sees it at once (dec.2026-10-29.a-stale-write-is-refused for anything else) |
| q.legal-template-publish-while-open-in-word | legal-template-version/publish.md | two-way, edge | Publish while a Word session is open. | publishes the draft as it stands; Word changes not yet back stay in the draft |
| q.legal-template-archive-while-open-in-word | legal-template/archive.md | two-way, edge | Archive while a Word session is open. | the session's changes go into the draft first, then it is read only |
| q.legal-template-clone-with-no-published-version | legal-template/clone.md | two-way, edge | Someone who is not the owner clones a template never published. | Clone is offered to them only when a published version exists |
| q.legal-template-version-numbers-are-never-reused | legal-template-version/00-about.md | two-way, edge | After Archive and Restore, or Restore this version, which number does the next Publish make? | the next after the newest; numbers are never reused |
| q.legal-template-versions-list-read-cap | legal-template-version/00-about.md | two-way, edge (K82) | How many versions does Versions ▸ list? | all, up to 100, newest first |
| q.legal-template-make-a-draft-after-it-is-archived | legal-template/make-a-draft.md | two-way, edge | The template is archived or deleted while Use Template is open. | Create Draft is refused with "This template is no longer available." |
| q.legal-template-use-template-repository-for-non-legal | legal-template/fill-with-clavia.md | two-way | A Non-legal person attaches from the Repository on Use Template. | the Repository is offered to Legal roles only |
| q.legal-template-the-model-sees-what | conventions/template-drafting.md | **one-way** (privacy), `who: [engineering]` | What goes to the model: the whole template, files, signed contracts? | only what the person may open, for this run; nothing kept by the model |
| q.feat-<feature>-load-and-cost (10) | each feature page | main | K86 | front-pages writes them |

### 7.3 Decision pages (front-pages, wave 3; ids fixed now)

| decision id | door | decided_by | carries |
|---|---|---|---|
| dec.2026-11-26.templates-is-written-from-the-request | two-way | Hitansh Chandra | `"Me (Hitansh)"`; the ten feature rows |
| dec.2026-11-26.templates-is-in-the-menu-now | two-way | Hitansh Chandra | `"(The PRD today hides Templates this phase; that rule is lifted.)"`; reverses LB-573 for Templates, for everyone. changes: screen.rail, screen.templates-list, chat-thread.r.a-hidden-section-address-opens-new-chat |
| dec.2026-11-26.owner-or-legal-admin-publishes | **one-way** (permissions, stored data) | Hitansh Chandra | answer 3; `replaces: [dec.2026-10-31.legal-template-is-the-library]`. changes: legal-template.f.status, .s.draft, .s.published, .s.archived, .f.live, .s.live, .s.not-live, legal-template.conflict.screens-read-another-store, legal-template-version.publish.r.who-may |
| dec.2026-11-26.templates-use-the-contract-types | **one-way** (stored data) | Hitansh Chandra | answer 3; changes: legal-template.f.type, .f.kind, kind.legal-template-kind.* (removed), legal-template.r.the-type-is-one-of-the-contract-types |
| dec.2026-11-26.clavias-template-drafting-is-decided | **one-way** (law: what Clavia may state) | Hitansh Chandra | answer 4 `"Confirmed, write as decided"`; changes: kinds-template-step, -case, -point, -source rows; conv.template-drafting.r.settles-every-point-before-drafting, .r.sources-rank-in-this-order, .r.the-plan-is-a-chat-message, .r.checks-the-draft-and-lists-please-check; legal-template.upload.r.things-to-look-at |
| dec.2026-11-26.templates-depth | two-way | Hitansh Chandra | answer 5; answers q.templates-full-run; changes the ten rows on features.md |
| dec.2026-11-26.part-b-lives-in-two-parts | two-way | Hitansh Chandra | answer 7; changes the part-1 rows of §10 |
| dec.2026-11-26.word-edits-go-into-the-draft | **one-way** (history) | waits on **Q4** | `replaces: [dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder]`; keeps the one shared library folder; changes legal-template.reclaim-into-the-draft rules, legal-template.f.versions, legal-template.f.editor-file, legal-intake-settings.f.template-library-folder |

Q2 and Q3 answers each make one more decision page (`dec.2026-11-26.template-comments-live-in-part-3`
or `-in-part-4`; `dec.2026-11-26.contract-types-stay-in-part-6` or `-move-to-settings`).

---

## 8. Not written

Each row is the person's own words or a "planned for later" item, so the default is yes. The
customer-startable ones go to the person (Q5).

| id | reason |
|---|---|
| change owner | `"Change the owner | No one — the owner never changes"`; no action, no control |
| Unpublish | `"There is **no Unpublish**"`; the prototype's Unpublish button is not written |
| In Approval, send for approval, the approval flow | `later: section 15` |
| compare versions | `"There is no compare between versions."` |
| field type, required flag, default | `"There is no field type, required flag or default."` |
| contract types managed in Settings | `later: section 15`; until then the seven plus Other |
| a list of documents drafted from a template | `later: section 15` |
| changing many templates at once | `later: section 15` |
| alternative or fallback clauses | `later: section 15` |
| notifications for suggestions and comments | `later: section 15`; the Editor sees Activity only |
| the prototype's Keep All and "suggested field" marks | `"no \"suggested\" mark, no Keep All afterwards"` |
| the prototype's "Analyzing" upload path and toast | the request has Upload go into a chat (B8.2); prototype switch `TPN_UPLOAD_CHAT` is on too |
| the prototype's "Our playbook position" wording option and playbook context example | `"Templates do **not** use playbooks in any way."` |
| the prototype's hidden Details rows (Practice area, Used with, Approver, Review by) | not in the request |

features.md: the template row becomes ten rows; no new Not written row (no inventory thing or
action is left out: `legal-template` has a folder; `Legal Intake | List Templates` is read by
part-4 and has no action row of its own).

---

## 9. Sources

- `pm:` is `prd-work/pm`. Every decided rule quotes one request line exactly (`grep -F` before
  writing; the request has curly quotes, `…`, `·`, `—`, `→`, `«»` and `**`; a quote must not span
  a `**` pair it does not close). The "Answers in chat" lines carry the decisions of §7.3.
- `be:` and `fe:` appear only on conflict rows that say what the code does today
  (`fe:clavia/templates/TemplatePage.tsx "onClick={toWord}>"`, the browser list), never as a rule.
- `proto:` may name screens, controls and words (K67: never a behaviour rule alone). Use the
  quotes in the notes file, which were checked with `grep -F`. Never quote `prototype/README.md`
  for Templates: it is out of date.

### 9.3 Where the prototype differs and the request wins

| prototype | request (wins) |
|---|---|
| four statuses incl. In Approval | three (§2.4) |
| Unpublish in the Publish box | no Unpublish |
| no counts in the status view | counts |
| no Clear filters | Clear filters |
| no Share dialog | Share (§3.3) |
| row Delete at once with Undo; Name ▾ Delete "comes in the next pass" | a dialog, then Undo |
| no Archive/Restore in Name ▾ | in Name ▾ |
| row ⋯: Use Template, Open, Clone, Delete | eight items with Share, Download, Archive/Restore |
| "Upload N Templates"; "Only Word or PDF files" | "Upload N Files"; PDF, DOC, DOCX |
| card "Template · Version N" | "Template · Draft" |
| no Build these / Use it / Use it anyway / Choose contract | they are in |
| the wording question offers "Our playbook position" | no playbooks |
| a multi-template chat changes the last template made | the one beside the chat |
| "One moment: I am still working on the last step." | the message stays in the box, send off |
| the Use Template paperclip reads from the Vault | the computer or the Repository |
| comments "On vN" on older versions | not in the request: open (writer: question only if a rule needs it) |
| Edit with Chat reply "save it as a new version" | "Saved in the draft, not yet published." |

---

## 10. What this plan asks of others (cross-part writers in this run)

The person asked for Part B in both parts, so this run edits the named rows of other parts. Two
cross-part writers own only the files listed, in wave 3, after the part-3 ids exist.

| # | owner | file | request | default |
|---|---|---|---|---|
| 1 | tpl-chat-crosspart | part-1-chat/kinds-chat-artifact.md | `kind.chat-artifact.template`: "a template, opened beside the conversation", calls canvas.open-template | this run |
| 2 | tpl-chat-crosspart | part-1-chat/kinds-canvas.md | new `kind.canvas.template` (value `Template`), calls canvas.open-template, link canvas.l.template | this run |
| 3 | tpl-chat-crosspart | part-1-chat/canvas/00-about.md | the canvas holds a playbook, a request or a template; `canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card` renamed `canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card` (rename_ids.py); `canvas.c.kind-opens-beside` and `canvas.conflict.five-card-kinds-two-canvas-kinds` updated; q.canvas-which-card-kinds-open-beside-the-conversation answered for templates with the §9.12 line; new link canvas.l.template | this run |
| 4 | tpl-chat-crosspart | part-1-chat/chat-turn/00-about.md | `chat-turn.r.three-card-kinds-leave-the-chat` renamed `chat-turn.r.two-card-kinds-leave-the-chat` (contract, doc); `chat-turn.c.card-opens-beside-the-chat` adds template; the question card rules (§16.1: `chat-turn.r.question-card-*`, ten rules) and `chat-turn.r.a-failed-step-offers-try-again`, all new and decided on the request's B3 and B4.1 lines | this run |
| 5 | tpl-chat-crosspart | part-1-chat/canvas/open-template.md, chat-thread/template-thread.md | the two new pages (§4.1) | this run |
| 6 | tpl-chat-crosspart | part-1-chat/chat-thread/ask.md | `chat-thread.ask.r.one-typed-message-at-a-time` decided for template chats with B1.3's line: text stays, send off; its text row `chat-thread.ask.t.still-answering` keeps or loses its words: q.chat-thread-ask-send-is-off-in-every-chat (two-way; recommended: every chat, as Intake) | this run |
| 7 | tpl-chat-crosspart | part-1-chat/chat-thread/seed.md | `started_by: legal-template.make-a-draft`; `started_from` loses `screen.template-page.create-draft` (renamed, §4.4) | this run |
| 8 | tpl-chat-crosspart | part-1-chat/kinds-chat-job.md | `kind.chat-job.template-from-precedents` calls legal-template.extract and legal-template.describe; `kind.chat-job.draft-from-a-template` calls legal-template.make-a-draft | this run |
| 9 | tpl-chat-crosspart | part-1-chat/canvas/00-about.md | `canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took` vs Extract's "what most agreed": **Q4(b)** | after Q4 |
| 10 | tpl-chat-crosspart | screens/part-1-chat.md | `screen.question-card` and its seven controls (new); `screen.bot-turn.artifact-card` action cell adds canvas.open-template; `screen.rail` shows Templates between Playbooks and Intake for everyone; the `screen.template-page.create-draft` row moves to part-3 (renamed) | this run |
| 11 | tpl-chat-crosspart | part-1-chat/chat-thread/00-about.md | `chat-thread.r.a-hidden-section-address-opens-new-chat`: Templates no longer hidden | this run |
| 12 | tpl-intake-crosspart | part-4-requests/legal-request/00-about.md | legal-request.l.templates end-of-life cells; `legal-request.r.the-request-form-counts-the-templates-it-holds` reads published templates from the store; new `legal-request.r.a-picked-template-that-is-gone` for the New Request form | this run |
| 13 | tpl-intake-crosspart | part-4-requests/legal-request/legal-intake-update-draft.md | new `legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits`; "live" → published; the type map: **Q4(c)** | after Q4 for the map |
| 14 | tpl-intake-crosspart | part-4-requests/legal-request/open-slack-form.md, open-teams-form.md, submit-slack-form.md | "the same templates" = every published template; a template archived or deleted by submit | this run |
| 15 | tpl-intake-crosspart | part-4-requests/legal-document/add.md | new `legal-document.add.r.blanks-fill-from-the-request-by-meaning`; reads the last published version; `started_by: legal-template.make-a-draft` (from a request: the next document version) | this run |
| 16 | tpl-intake-crosspart | screens/part-4-requests.md | the request's "Draft from <template>" first pass opens screen.use-template (a row, `no action: opens`) | this run |
| 17 | tpl-intake-crosspart | part-6-vault/kinds-legal-repository-type.md | section 1: Templates reads the same list (`legal-template.f.type`); "It is not the company's templates" stays true | this run, after Q3 |
| 18 | tpl-intake-crosspart | part-9-settings/legal-intake-settings/00-about.md, legal-intake-create-request.md | the library folder note (SharePoint only); "live" → published in the template pick rows | this run |
| 19 | tpl-front-pages | part-0-front/glossary.md | template, field (of a template), placeholder, placeholder style, contract type, draft (of a template), published version, suggested change, Editor, Commenter (share roles); "not the same as" word.publish and word.playbook-version | wave 3 |
| 20 | the coordinator | product-book.json | `area_by_part.part-3-templates` already exists; check an Atlas Area "Templates" and an `assignee_by_part` row | not an agent's |

### 10.1 Boundaries, in one place

| other part | what it holds that touches Templates | what part-3 does |
|---|---|---|
| part-1-chat | canvas, cards, question card, trace, suggestions, one message at a time, seed, chat jobs, rail | rows 1–11 |
| part-2-playbooks | the precedents of §4.3 | cites; changes nothing |
| part-4-requests | legal-request.l.templates, the forms, Submit with AI, legal-document.add, tracked changes, Open in Word | rows 12–16; cites the rest |
| part-6-vault | kind.legal-repository-type, actor.ocr, actor.signature-check | row 17; cites |
| part-9-settings | the library folder, the create run | row 18 |

---

## 11. Counts

| side | count |
|---|---|
| inventory things | 42 |
| … this plan gives a folder | 1 (legal-template, already had one) |
| … this plan gives a not-written row | 0 |
| … not this plan's | 41 |
| **1 + 0 + 41** | **42** ✓ |
| things this plan places that are not inventory rows | 4 (legal-template-version, -field, -suggestion, -comment) |
| things that became fields | 15 rows in §3 |
| inventory actions | 160 |
| … this plan claims | 0 (no `legal-template.*` row exists) |
| … not this plan's | 160 |
| inventory controls this plan uses | 1 (`screen.template-page.open-in-word`) |
| action pages in part-3 | 34 live new or changed (21 legal-template, 1 version, 4 field, 3 suggestion, 5 comment) + 1 removed (create); 1 of the 21 renamed (reclaim-into-the-draft) |
| action pages in part-1 | 2 new |
| thing pages | 5 (1 changed, 4 new) |
| kinds pages | 10 new, 1 changed, 1 removed (108 kinds named in §16, on 10 lists) |
| conventions pages | 1 new (124 ids) |
| feature pages | 10 (1 changed, 9 new), 106 scope rows (87 in, 19 out, 7 of them `later:`) |
| screens pages | 1 rewritten: 15 screens, about 200 controls; plus part-1's `screen.question-card` (7) |
| question blocks | 22 open in §7.2 + 10 load-and-cost + 1 answered (q.templates-full-run) + 1 part-1 (q.chat-thread-ask-send-is-off-in-every-chat); 9 open one-way doors, each `recommended:`, default `wait` |
| decision pages | 8 new (5 one-way incl. the Q4 one), plus one each for Q2 and Q3 |
| new actors | 6 outside |
| request coverage rows | **1,010** (963 with a book id, 47 n/a with a reason), 983 distinct ids on 88 pages |
| folders with two owners at one time | 1 by design: legal-template/ split by named file (§12) |
| files with two owners | 0 |

---

## 12. Owners and waves

### 12.1 Who owns what

| path | owner |
|---|---|
| part-3-templates/*/00-about.md (5) | **tpl-thing-writer** (wave 1); then legal-template, -version, -field to tpl-library-writer; -suggestion, -comment to tpl-review-writer |
| legal-template/{update, set-detail, set-placeholder-style, archive, restore, delete, restore-a-version, clone, share, open-in-editor, reclaim-into-the-draft, download, fill-with-clavia, make-a-draft, download-filled, create}.md; legal-template-version/publish.md; legal-template-field/*.md | **tpl-library-writer** |
| legal-template/{describe, upload, extract, take-a-new-version-from-a-file, edit-with-chat, rework-with-chat}.md | **tpl-clavia-writer**; asks for 00-about changes through its notes |
| conventions/template-drafting.md; kinds-template-{step, case, point, source, card, suggestion, value-group, check}.md | **tpl-drafting-writer** |
| legal-template-suggestion/*, legal-template-comment/*; screens/part-3-templates.md | **tpl-review-writer** |
| kinds-legal-template-{placeholder-style, activity, editor, kind}.md | tpl-library-writer (wave 3) |
| the part-1 files of §10 rows 1–11 | **tpl-chat-crosspart** |
| the part-4, 6, 9 files of §10 rows 12–18 | **tpl-intake-crosspart** |
| the 10 feature pages; features.md, overview.md, glossary.md, actors.md; README; the 8 decision pages | **tpl-front-pages** |
| prd/journeys.md (template stories) | journey writer |
| prd/changes/open/chg.2026-11-26.templates-feature.md | integrator |
| prd/answers/, prd/generated/, prd/00-contents.md | build.py only |

### 12.2 Waves

| wave | agents together | why they cannot clash |
|---|---|---|
| 0 | integrator: the change note (`added` the new ids; rows kept with `status: removed` and renamed ids under `changed`; **`removed: []`**, as Repository, K65) | one file |
| 1 | tpl-thing-writer (5 thing pages) | one writer |
| 2 | tpl-library-writer (21 files), tpl-clavia-writer (6), tpl-drafting-writer (9), tpl-review-writer (8) | disjoint files; every id they share is fixed in §1.2, §4.1, §5, §16.1. The clavia and drafting writers run together: flows say `see conv.template-drafting.r.<id>` from §16.1 without waiting |
| 3 | tpl-review-writer (screens), tpl-library-writer (4 kinds pages), tpl-chat-crosspart, tpl-intake-crosspart, tpl-front-pages (last, so decisions name rows that exist) | disjoint files |
| 4 | journey writer, then integrator (`build.py prd`, `check.py prd --inventory prd-work/inventory-2026-11-26/inventory.json`, then `--done`), then a fresh reviewer | the reviewer checks every §16 row's id exists on its page, every `pm:` quote, that no rule rests on `proto` alone, that no template rule cites Playbook where §4.3 says it differs |

At most 8 writers at once (wave 3: 5). **Before wave 1:** the person answers Q1 (lists and depth).
Q2 and Q3 before wave 1 too (they move a folder or a list). Q4 may wait until wave 2 ends: the rows
under it are written `conflict` and change after.

**Journeys the journey writer needs** (J7, J9): a Legal Senior describes a mutual NDA (questions,
Go with your recommendations, draft, card, beside the chat); uploads three files (a scan, a signed
copy, a match with "a new version"); extracts from four MSAs (one on the other side's paper, one
amendment); the owner publishes v1, shares a Non-legal Editor who suggests in Clavia and in Word,
the owner accepts, publishes v2 with one suggestion waiting; a requester uses the template from the
list and from a request; archive with Undo, restore, delete with Undo then for good; clone by a
non-owner. Interruptions: a person types in the paragraph Clavia is changing; the template is
archived while Use Template is open; Publish while Word is open.

---

## 13. Ids and facts needed and not found

| what | where it should be | what the plan does |
|---|---|---|
| any template action in the code | the inventory | none; 34 `ours: no-code-yet` pages |
| a question card in the book | anywhere | none; part-1 gets it (§10 rows 4, 10) |
| an Editing vs Reviewing mode | part-4 | none; the template rule is its own, decided on §11.1 |
| a rule that a New Request form says a picked template is gone | part-4 | only the Slack form has one; §10 row 12 adds it |
| a column choice kept per person | Intake, Repository | none; q.legal-template-where-a-persons-choices-are-kept |
| a 10-second Undo | conv.messages | none (q.conv-messages-position-and-timing answered "copy intake"); the template rule is new |
| an accept or reject in the app for Intake | part-4 | removed rows only; "settled in Word" today; q.legal-template-suggestion-accept-and-reject-follow-intake |
| glossary words for template, blank, field, commenter | glossary | none; §10 row 19 |
| a contract-type setting | part-9 | none; §8 later row |
| a Templates option on Atlas's Area field and an assignee | product-book.json | coordinator (§10 row 20) |
| the file in chg.2026-11-12.hidden-sections-open-new-chat | it names chat-thread/start.md; the rule is on chat-thread/00-about.md | findings row (§14) |

---

## 14. New findings rows (for `prd-work/findings/part-3-templates.md`, a new file its owner makes)

| id | kind | what | evidence | what it blocks |
|---|---|---|---|---|
| f.templates-screens-read-the-browser-list | code | The Templates screens and the request form's picker still read the browser seed; Publish sets `status: 'live'` in memory | `fe:clavia/data/templateStore.ts "templates: SEED_TEMPLATES,"`, `fe:clavia/templates/TemplatePage.tsx "update(t.id, { status: 'live' })"` | every feat.templates-* row |
| f.templates-menu-reverses-lb-573 | code | `HIDDEN_THIS_PHASE` hides `/templates`; Templates is shown now, to everyone | `fe:clavia/railNav.ts "export const HIDDEN_THIS_PHASE"` | feat.templates-list.scope.menu-item |
| f.template-open-in-word-is-a-download | code | Open in Word today downloads a file in the browser | inventory `screen.template-page.open-in-word` `browser_work: [download]` | feat.template-word-and-download.scope.open-in-word |
| f.legal-template-object-shape | code | `legal_template` has `live`, `kind`, `requestType`, `version`; the target has status, type, language, jurisdiction, style, owner, versions, sharing, conversation | `be:entities/ENTITY_TYPE/legal_template_12.json "live"` | feat.templates-library.scope.the-stored-record |
| f.hidden-sections-note-names-the-wrong-file | book | chg.2026-11-12.hidden-sections-open-new-chat names chat-thread/start.md | the rule is on chat-thread/00-about.md | nothing |
| f.playbook-pages-disagree | book | feature-playbooks-list.md row menu "Copy Link and Download only" vs the screens page; feature-playbooks-publish.md `scope.share-dialog` out vs a kept dialog; `screen.canvas.edit-with-chat` "Only the owner sees it" vs part-2 | part-2 sweep (notes) | the precedents Templates cites |

---

## 15. Questions for the person (one batch, five)

**Q1. The thing and action lists, and depth.** Five things (§2): `legal-template` (changed),
`legal-template-version`, `legal-template-field`, `legal-template-suggestion`,
`legal-template-comment`. 34 actions in part-3 and 2 in part-1 (§4.1), `legal-template.create`
removed, `reclaim-as-version` renamed. Depth full for all ten features, read from "Full run".
- **Yes, as listed (recommended)**: the lists follow the request item by item, and the coverage
  map shows every row placed.
- Yes, with changes (name them).
- Depth: full for the list, page, library and Clavia flows, medium for review, Word and Use
  Template.
- *No answer:* wave 1 does not start (planner card: the lists are asked once, before wave 1).

**Q2. Where do template comment threads live?** Two rules disagree: the Comments pane is all on
the template page (part-3), while playbook comments are stored as part-4's `legal_comment` rows.
- **A part-3 folder, `legal-template-comment`, with its own five action pages (recommended)**; how
  they are stored (legal_comment rows with a template id, as playbooks, or their own table) is
  q.legal-template-comment-store for engineering.
- New actions on part-4's `legal-comment` folder, owned by part-4's writer this run.
- *No answer:* the recommended option (two-way: a folder can move with `old_ids`).

**Q3. Where does the contract-type list live?** The request says "defined in Settings"; today the
list is part-6's `kinds-legal-repository-type.md` (eight kinds), held by the Repository document.
- **Keep it in part-6, ids unchanged; `legal-template.f.type` uses it; it moves to part-9 when
  Settings manages types (a later row) (recommended).**
- Move it now to part-9 as `kinds-contract-type.md`, renaming the eight kinds with `old_ids`.
- *No answer:* the recommended option.

**Q4. Three older PM rows say the opposite of the request. Does the request win?**
(a) `dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder` (Apoorva Ankit): a
Word save becomes a new version. The request: Word changes go into the draft; only Publish makes a
version. (b) part-1's `canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took`
(the Chat PRD): a template from precedents follows the newest. The request (Extract): "What most of
them agreed (Recommended)". (c) part-4's answered `q.legal-template-request-type-picks-nothing`:
"the map decides" which template a request type gets. The request: Submit with AI picks the
template that fits by type, side, jurisdiction and language.
- **The request wins for all three (recommended)**: (a) a new decision replaces the old one and
  keeps its one shared library folder; (b) the chat job "template from precedents" runs Extract;
  (c) the map goes.
- The request wins for Templates only: (b) the chat job keeps "newest", (c) the map stays as a
  tie-break.
- Keep the older rows.
- *No answer:* wait (one-way doors: history and what Intake offers). The rows are written as
  `conflict`.

**Q5. The "not written" list (§8).** Change owner, Unpublish, In Approval and the approval flow,
compare versions, field types, contract types in Settings, a list of drafted documents, changing
many templates at once, fallback clauses, notifications, and the prototype's Keep All, Analyzing
upload path, playbook wording option and hidden Details rows.
- **Yes, none of them is written now (recommended)**: each is your own "no" or "later".
- Yes, except (name one to write now).
- *No answer:* yes.

---

## 16. Request coverage map

One row per numbered section, bullet, numbered item, table row, quoted message line and paragraph
of the request from line 36 (Part A) to line 1415 (the answers): **1,010 rows**. Columns: the row
id (`cov.<n>`, for review notes only), the request line, the words (cut at 90 characters), the
page(s), and the id(s) that will hold it (with a note). A heading row names the scope row or page
that holds the section; its items have their own rows. `n/a` rows name the reason (a lead-in or a
divider, or an answer about the prototype PR). Shorthand in ids: none; every id is written out.
The reviewer checks that every id here is defined on its page after wave 3 (a script can:
`grep -o` the ids, then `check.py`'s id table).

| row | line | request words | page | id(s) — note |
|---|---|---|---|---|
| cov.1 | 36 | # Part A — The feature | — | n/a: part heading. Each section below has its own rows (lines 38-515) |
| cov.2 | 38 | ## 1. What Templates is | part-3-templates/feature-templates-library.md | feat.templates-library.scope.the-stored-record — section heading; the job is written on feature-templates-library.md |
| cov.3 | 40 | - Templates is where the legal team keeps the company's **own standard paper**: the app… | part-3-templates/legal-template/00-about.md | legal-template.r.a-template-is-our-own-paper-with-named-blanks — what a template is |
| cov.4 | 41 | - A published template is what new documents are drafted from: in **Intake** (the reque… | part-3-templates/legal-template/00-about.md | legal-template.c.is-offered, legal-template.r.drafts-come-from-the-published-version — offered in Intake and Use Template |
| cov.5 | 42 | - It has two screens: | part-3-templates/feature-templates-list.md; part-3-templates/feature-template-page.md | feat.templates-list.scope.layout, feat.template-page.scope.layout — the two screens |
| cov.6 | 43 | 1. **The list** — every template the person can see, with a status view, filters, group… | screens/part-3-templates.md | screen.templates-list — the list screen row |
| cov.7 | 44 | 2. **The template page** — one template: its wording in the middle, its fields, details… | screens/part-3-templates.md | screen.template-page — the template page screen row |
| cov.8 | 45 | - Templates are made in three ways, each with Clavia: **Describe a template**, **Upload… | part-3-templates/feature-template-describe.md; part-3-templates/feature-template-upload.md; part-3-templates/feature-template-extract.md; part-3-templates/feature-template-edit-with-chat.md; conventions/template-drafting.md | feat.template-describe.scope.entry, feat.template-upload.scope.dialog, feat.template-extract.scope.dialog, feat.template-edit-with-chat.scope.open, conv.template-drafting.r.nothing-is-assumed — three ways in, three ways to change, research first |
| cov.9 | 46 | - Templates do **not** use playbooks in any way. | conventions/template-drafting.md | conv.template-drafting.r.never-uses-playbooks — one home for "no playbooks"; LT 00-about cites it |
| cov.10 | 47 | - The list's look and behaviour follow the Intake list, so the pages feel like one app … | part-3-templates/feature-templates-list.md | feat.templates-list.scope.same-as-intake — see §8 rows |
| cov.11 | 51 | ## 2. Core concepts and rules | — | n/a: section heading; its rows are lines 53-132 |
| cov.12 | 53 | ### 2.1 A template | part-3-templates/legal-template/00-about.md | legal-template.f.title — field table heading; each row below has its field id |
| cov.13 | 56 | \| Name \| The template's title \| Yes (first column) \| Header and the title in the do… | part-3-templates/legal-template/00-about.md; screens/part-3-templates.md | legal-template.f.title, screen.templates-list.col-name, screen.template-page.title — Name |
| cov.14 | 57 | \| Status \| Draft, Published or Archived (2.4) \| Yes \| Details \| Actions and the st… | part-3-templates/legal-template/00-about.md | legal-template.f.status, legal-template.s.draft, legal-template.s.published, legal-template.s.archived — Status |
| cov.15 | 58 | \| Version \| The published version number, and the draft being worked on (2.5) \| Yes … | part-3-templates/legal-template/00-about.md; screens/part-3-templates.md | legal-template.f.versions, legal-template.c.has-unpublished-changes, screen.templates-list.col-version — Version: worked out from the versions, not stored |
| cov.16 | 59 | \| Owner \| The person who made it. **It never changes.** \| Yes \| Details, read only … | part-3-templates/legal-template/00-about.md | legal-template.f.owner, legal-template.r.the-owner-never-changes — Owner |
| cov.17 | 60 | \| Type \| The contract type, from the company's list in Settings (2.3) \| Column you c… | part-3-templates/legal-template/00-about.md | legal-template.f.type — Type: choice of kind.legal-repository-type (part-6), see q.legal-template-where-the-contract-types-live |
| cov.18 | 61 | \| Language \| The language the template is written in \| Column you can add \| Details… | part-3-templates/legal-template/00-about.md | legal-template.f.language — Language |
| cov.19 | 62 | \| Jurisdiction \| The law it is written for \| Column you can add \| Details \| Clavia… | part-3-templates/legal-template/00-about.md | legal-template.f.jurisdiction — Jurisdiction |
| cov.20 | 63 | \| Placeholder Style \| How blanks look in the wording (2.6) \| No \| Under the Fields … | part-3-templates/legal-template/00-about.md | legal-template.f.placeholder-style — Placeholder Style |
| cov.21 | 64 | \| Fields \| The named blanks (2.2) \| Column you can add (count) \| Fields tab \| Typi… | part-3-templates/legal-template/00-about.md; part-3-templates/legal-template-field/00-about.md | legal-template.f.field-list, legal-template-field — Fields |
| cov.22 | 65 | \| Drafts made \| How many documents were drafted from it \| Column you can add \| Acti… | part-3-templates/legal-template/00-about.md | legal-template.f.drafts-made — Drafts made |
| cov.23 | 66 | \| Created \| When it was made \| No \| Details \| System \| | part-3-templates/legal-template/00-about.md | legal-template.f.created-on — Created |
| cov.24 | 67 | \| Last updated \| When its wording, fields or details last changed. **Using it does no… | part-3-templates/legal-template/00-about.md | legal-template.f.last-updated, legal-template.r.last-updated-moves-on-every-change-and-never-on-use — Last updated |
| cov.25 | 68 | \| Description \| One line about what it is for \| No \| No (searched in the list) \| C… | part-3-templates/legal-template/00-about.md | legal-template.f.description — Description; searched in the list (see line 232) |
| cov.26 | 70 | ### 2.2 Fields (blanks) | part-3-templates/legal-template-field/00-about.md | legal-template-field — section heading: the field thing page |
| cov.27 | 71 | - A field is a named blank. In the wording it shows as a **placeholder** in the templat… | part-3-templates/legal-template-field/00-about.md | legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style |
| cov.28 | 72 | - One field can appear in many places; filling it once fills every place. | part-3-templates/legal-template-field/00-about.md | legal-template-field.r.filling-a-field-once-fills-every-place |
| cov.29 | 73 | - Kept simple, as in the design: a field has a **name** and, when Clavia makes it, an *… | part-3-templates/legal-template-field/00-about.md | legal-template-field.f.name, legal-template-field.f.example, legal-template-field.r.a-field-is-a-name-and-an-example-only — no type, required or default (scope row F:template-page.field-types out) |
| cov.30 | 74 | - Fields are added by: | part-3-templates/legal-template-field/add.md | legal-template-field.add — how fields are added: the add page |
| cov.31 | 75 | - typing the name in brackets in the wording ([Notice address]) — square brackets alway… | part-3-templates/legal-template-field/00-about.md; part-3-templates/legal-template-field/add.md | legal-template-field.r.square-brackets-always-work-and-parentheses-never, legal-template-field.add.r.a-closing-bracket-makes-the-placeholder |
| cov.32 | 76 | - the field list that opens when typing `[`, `{`, `{{` or `«` (pick an existing field, … | part-3-templates/legal-template-field/add.md; screens/part-3-templates.md | legal-template-field.add.r.the-field-list-opens-on-a-bracket, screen.template-page.field-list-item, screen.template-page.field-list-create |
| cov.33 | 77 | - Clavia (Part B) and the blanks card. | part-3-templates/legal-template-field/add.md | legal-template-field.add.r.clavia-and-the-blanks-card-add-fields — points at the flow pages |
| cov.34 | 78 | - An empty field stays in a drafted document as its name in brackets, for someone to fi… | part-3-templates/legal-template-field/00-about.md | legal-template-field.r.an-empty-field-stays-as-its-bracketed-name |
| cov.35 | 80 | ### 2.3 Contract type | part-3-templates/legal-template/00-about.md | legal-template.f.type — section heading |
| cov.36 | 81 | - The types are the company's **contract types, defined in Settings**. The Repository p… | part-3-templates/legal-template/00-about.md; part-6-vault/kinds-legal-repository-type.md | legal-template.r.the-type-is-one-of-the-contract-types, kind.legal-repository-type.other — the seven plus Other; one list with the Repository; dec.2026-11-26.templates-use-the-contract-types |
| cov.37 | 82 | - Several published templates can share a type (a Vendor MSA and a SaaS MSA are both MS… | part-3-templates/legal-template/00-about.md | legal-template.r.several-published-templates-may-share-a-type |
| cov.38 | 84 | ### 2.4 Status | part-3-templates/legal-template/00-about.md | legal-template.f.status — section heading |
| cov.39 | 85 | Three statuses in this version: | part-3-templates/legal-template/00-about.md | legal-template.r.three-statuses |
| cov.40 | 89 | \| **Draft** \| Being written; never published, or brought back from the archive \| No … | part-3-templates/legal-template/00-about.md | legal-template.s.draft — Draft row |
| cov.41 | 90 | \| **Published** \| Its published version is what new documents are drafted from. Chang… | part-3-templates/legal-template/00-about.md | legal-template.s.published, legal-template.c.has-unpublished-changes — Published row |
| cov.42 | 91 | \| **Archived** \| Kept for the record, offered to no one \| No \| No — read only \| | part-3-templates/legal-template/00-about.md | legal-template.s.archived, legal-template.c.is-read-only — Archived row |
| cov.43 | 93 | - **In Approval** is not shown in this version. It comes with the approval flow in Sett… | part-3-templates/feature-templates-library.md | feat.templates-library.scope.in-approval — out, later: the approval flow |
| cov.44 | 94 | - There is **no Unpublish**: to take a template out of use, archive it. | part-3-templates/legal-template/00-about.md; part-3-templates/feature-templates-library.md | legal-template.r.there-is-no-unpublish, feat.templates-library.scope.unpublish |
| cov.45 | 96 | **Status changes** are made with actions (Publish, Archive, Restore) and also from the … | part-3-templates/legal-template/00-about.md; screens/part-3-templates.md | legal-template.r.only-the-allowed-status-changes-are-offered, screen.templates-list.status-cell, screen.template-page.detail-status |
| cov.46 | 100 | \| Draft → Published \| No — use Publish, which makes the version \| "Use Publish to pu… | part-3-templates/legal-template/00-about.md; part-3-templates/legal-template-version/publish.md | legal-template.r.only-the-allowed-status-changes-are-offered, legal-template-version.publish.t.use-publish — Draft to Published refused |
| cov.47 | 101 | \| Draft → Archived \| Yes \| \| | part-3-templates/legal-template/archive.md | legal-template.archive — Draft to Archived |
| cov.48 | 102 | \| Published → Archived \| Yes \| \| | part-3-templates/legal-template/archive.md | legal-template.archive — Published to Archived |
| cov.49 | 103 | \| Published → Draft \| No \| "Archive it, then restore it as a draft." \| | part-3-templates/legal-template/archive.md | legal-template.archive.t.archive-then-restore — Published to Draft refused |
| cov.50 | 104 | \| Archived → Draft \| Yes (Restore) \| \| | part-3-templates/legal-template/restore.md | legal-template.restore — Archived to Draft |
| cov.51 | 105 | \| Archived → Published \| No \| "Restore it to a draft first." \| | part-3-templates/legal-template/restore.md | legal-template.restore.t.restore-to-a-draft-first — Archived to Published refused |
| cov.52 | 107 | ### 2.5 Versions (the Playbook way) | part-3-templates/legal-template-version/00-about.md | legal-template-version — section heading |
| cov.53 | 108 | - Everything — typing in Clavia, edits in Word, changes asked of Clavia, accepted sugge… | part-3-templates/legal-template/00-about.md | legal-template.r.every-change-goes-into-the-draft |
| cov.54 | 109 | - **Publish** makes the next version (v1, v2…) from the draft and puts it in use. | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use |
| cov.55 | 110 | - A new template's draft is **v1**. After v1 is published, the first change starts **v2… | part-3-templates/legal-template-version/00-about.md | legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next |
| cov.56 | 111 | - Intake and Use Template always use the **last published version**, never unpublished … | part-3-templates/legal-template/00-about.md | legal-template.r.drafts-come-from-the-published-version |
| cov.57 | 112 | - Every published version is kept and can be opened read only (9.10). **Restore this ve… | part-3-templates/legal-template-version/00-about.md; part-3-templates/legal-template/restore-a-version.md | legal-template-version.r.every-published-version-is-kept-and-opens-read-only, legal-template.restore-a-version |
| cov.58 | 113 | - There is no compare between versions. | part-3-templates/feature-template-page.md | feat.template-page.scope.compare-versions — out: no compare |
| cov.59 | 115 | ### 2.6 Placeholder Style | part-3-templates/legal-template/00-about.md | legal-template.f.placeholder-style — section heading |
| cov.60 | 116 | Five styles, chosen under the Fields list; the choice restyles every placeholder in the… | part-3-templates/legal-template/set-placeholder-style.md | legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder — chosen under the Fields list (SP.placeholder-style) |
| cov.61 | 120 | \| Square brackets (default) \| [Counterparty] \| | part-3-templates/kinds-legal-template-placeholder-style.md | kind.legal-template-placeholder-style.square — default |
| cov.62 | 121 | \| Parentheses \| (Counterparty) \| | part-3-templates/kinds-legal-template-placeholder-style.md | kind.legal-template-placeholder-style.parentheses |
| cov.63 | 122 | \| Curly braces \| {Counterparty} \| | part-3-templates/kinds-legal-template-placeholder-style.md | kind.legal-template-placeholder-style.curly |
| cov.64 | 123 | \| Double braces \| {{Counterparty}} \| | part-3-templates/kinds-legal-template-placeholder-style.md | kind.legal-template-placeholder-style.double |
| cov.65 | 124 | \| Merge fields \| «Counterparty» \| | part-3-templates/kinds-legal-template-placeholder-style.md | kind.legal-template-placeholder-style.merge |
| cov.66 | 126 | ### 2.7 Names | part-3-templates/legal-template/00-about.md | legal-template.c.name-is-free — section heading |
| cov.67 | 127 | - Two **published** templates may not share a name (compared ignoring case and spaces a… | part-3-templates/legal-template/00-about.md; part-3-templates/legal-template-version/publish.md | legal-template.r.two-published-templates-never-share-a-name, legal-template-version.publish.r.a-taken-name-is-refused — checked at Publish |
| cov.68 | 128 | - When Clavia names a new template and the name is taken, it adds a number: "Mutual NDA… | conventions/template-drafting.md | conv.template-drafting.r.a-taken-name-gets-a-number — one rule for every flow (B7.6 and B8.3 point here) |
| cov.69 | 130 | ### 2.8 Dates | part-3-templates/legal-template/00-about.md | legal-template.r.dates-in-the-list — section heading |
| cov.70 | 131 | - In the list: "Today, 14:05", "Yesterday, 09:10", "24 Sep", with the year when it is n… | part-3-templates/legal-template/00-about.md | legal-template.r.dates-in-the-list |
| cov.71 | 132 | - On the template page: "D Mon YYYY". | part-3-templates/legal-template/00-about.md | legal-template.r.dates-on-the-template-page |
| cov.72 | 136 | ## 3. Where Templates sits, and who can do what | part-3-templates/feature-templates-list.md; part-3-templates/feature-templates-library.md | feat.templates-list.scope.menu-item, feat.templates-library.scope.roles — section heading |
| cov.73 | 138 | ### 3.1 In the app | part-3-templates/feature-templates-list.md | feat.templates-list.scope.menu-item |
| cov.74 | 139 | - The app frame (navigation, signed-in user, account menu) stays as it is. | — | n/a: the app frame is part-1's screen.rail and stays as it is; nothing to write |
| cov.75 | 140 | - **Templates** is a top-level navigation item, between Playbooks and Intake, shown to … | part-3-templates/feature-templates-list.md; screens/part-1-chat.md; decisions/dec.2026-11-26.templates-is-in-the-menu-now.md | feat.templates-list.scope.menu-item, screen.rail, dec.2026-11-26.templates-is-in-the-menu-now — part-1 cross-part writer changes screen.rail (lifts LB-573 for Templates, everyone) |
| cov.76 | 142 | ### 3.2 Roles | part-3-templates/legal-template/00-about.md | legal-template.c.may-see — section heading; every row below names its condition or rule |
| cov.77 | 145 | \| See the Templates page \| Everyone. Legal roles see every template they may see; Non… | part-3-templates/legal-template/00-about.md | legal-template.c.may-see, legal-template.r.a-non-legal-person-sees-published-and-shared-drafts |
| cov.78 | 146 | \| See a **draft** \| The owner, Legal Admins, and the people it is shared with (Editor… | part-3-templates/legal-template/00-about.md | legal-template.c.may-see-the-draft |
| cov.79 | 147 | \| See a **published** template \| Everyone; everyone can use it in Intake \| | part-3-templates/legal-template/00-about.md | legal-template.c.may-see, legal-template.c.may-use |
| cov.80 | 148 | \| Create (New Template, any way) \| Any Legal role (Legal Admin, Senior, Junior). Non-… | part-3-templates/legal-template/00-about.md | legal-template.c.may-create |
| cov.81 | 149 | \| Change the wording, fields and details directly \| The owner and Legal Admins \| | part-3-templates/legal-template/00-about.md | legal-template.c.may-change |
| cov.82 | 150 | \| Suggest changes (they wait for the owner or a Legal Admin) \| Editors (3.3, 9.9) \| | part-3-templates/legal-template/00-about.md | legal-template.c.may-suggest |
| cov.83 | 151 | \| Comment \| The owner, Legal Admins, Editors and Commenters (in Clavia only) \| | part-3-templates/legal-template/00-about.md | legal-template.c.may-comment |
| cov.84 | 152 | \| Delete a comment thread \| Its author, the owner or a Legal Admin \| | part-3-templates/legal-template-comment/delete.md | legal-template-comment.delete.r.who-may |
| cov.85 | 153 | \| Share \| List Share: the owner or a Legal Admin. Chat share: the owner, a chat Admin… | part-3-templates/legal-template/share.md | legal-template.share.r.who-may — list Share; chat share: chat-thread share roles (part-1) |
| cov.86 | 154 | \| Publish \| The owner or a Legal Admin \| | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.r.who-may |
| cov.87 | 155 | \| Archive, Restore, Delete \| The owner or a Legal Admin \| | part-3-templates/legal-template/archive.md; part-3-templates/legal-template/restore.md; part-3-templates/legal-template/delete.md | legal-template.archive.r.who-may, legal-template.restore.r.who-may, legal-template.delete.r.who-may |
| cov.88 | 156 | \| Restore an older version into the draft \| The owner or a Legal Admin \| | part-3-templates/legal-template/restore-a-version.md | legal-template.restore-a-version.r.who-may |
| cov.89 | 157 | \| Clone \| Any Legal role; someone who is not the owner copies the published version \| | part-3-templates/legal-template/clone.md | legal-template.clone.r.who-may, legal-template.clone.r.someone-else-copies-the-published-version |
| cov.90 | 158 | \| Open in Word \| The owner and Legal Admins (Editing), Editors (Reviewing). Not Comme… | part-3-templates/legal-template/open-in-editor.md | legal-template.open-in-editor.r.who-may-and-in-which-mode |
| cov.91 | 159 | \| Download \| Everyone who can see it: the owner, Legal Admins and Editors get the dra… | part-3-templates/legal-template/download.md | legal-template.download.r.who-gets-which-version |
| cov.92 | 160 | \| Use Template \| Everyone who can see a published template \| | part-3-templates/legal-template/00-about.md | legal-template.c.may-use |
| cov.93 | 161 | \| Change the owner \| No one — the owner never changes \| | part-3-templates/legal-template/00-about.md | legal-template.r.the-owner-never-changes — no change-owner action (not written: §8) |
| cov.94 | 163 | Every control is shown only to the people who may use it; the server checks every action. | part-3-templates/legal-template/00-about.md | legal-template.r.every-control-shows-only-to-who-may, legal-template.r.the-server-checks-every-action |
| cov.95 | 165 | ### 3.3 Sharing | part-3-templates/legal-template/share.md | legal-template.share — section heading |
| cov.96 | 166 | - **Share** opens the Share dialog (from the list row's ⋯ and the template page header)… | part-3-templates/legal-template/share.md; screens/part-3-templates.md | legal-template.share, screen.template-share-dialog, screen.templates-list.row-share, screen.template-page.share, screen.template-share-dialog.copy-link — same as Playbook's dialog (see screen.share-playbook-dialog) |
| cov.97 | 167 | - People are added by name, anyone in the company, Legal or Non-legal, with a role: | part-3-templates/legal-template/share.md | legal-template.share.r.anyone-in-the-company-with-a-role |
| cov.98 | 168 | - **Editor** — suggests changes (in Clavia and in Word) and comments. | part-3-templates/legal-template/00-about.md | legal-template.c.may-suggest — Editor |
| cov.99 | 169 | - **Commenter** — reads the draft and comments, in Clavia only. | part-3-templates/legal-template/00-about.md | legal-template.c.may-comment, legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only — Commenter |
| cov.100 | 170 | - **List Share and chat share are one list.** Someone added as Admin or Contributor on … | part-3-templates/legal-template/00-about.md | legal-template.r.list-share-and-chat-share-are-one-list — stored where: q.legal-template-where-the-share-list-lives |
| cov.101 | 171 | - The owner is always listed first and cannot be removed. Removing someone takes their … | part-3-templates/legal-template/share.md | legal-template.share.r.the-owner-is-first-and-stays, legal-template.share.r.a-removal-takes-access-at-once |
| cov.102 | 172 | - Published templates are visible to everyone whatever the sharing; sharing decides who… | part-3-templates/legal-template/00-about.md | legal-template.r.a-published-template-is-seen-by-everyone |
| cov.103 | 176 | ## 4. List page: layout | part-3-templates/feature-templates-list.md | feat.templates-list.scope.layout — section heading |
| cov.104 | 178 | Top to bottom: | — | n/a: lead-in words; the three items are lines 179-181 |
| cov.105 | 179 | 1. **Header row** — the title "Templates" on the left, **New Template** on the right (L… | screens/part-3-templates.md | screen.templates-list.title, screen.templates-list.new-template — header row |
| cov.106 | 180 | 2. **Toolbar row** — on the left the status view, the Type, Owner and Language filters,… | screens/part-3-templates.md | screen.templates-list.status-view, screen.templates-list.filter-type, screen.templates-list.filter-owner, screen.templates-list.filter-language, screen.templates-list.add-filter, screen.templates-list.clear-filters, screen.templates-list.group-by, screen.templates-list.columns, screen.templates-list.search — toolbar row |
| cov.107 | 181 | 3. **Table** — a heading row, then one row per template (or group headings with their t… | screens/part-3-templates.md | screen.templates-list.row-open, screen.templates-list.group-header — table |
| cov.108 | 185 | ## 5. List page: header and New Template | part-3-templates/feature-templates-list.md | feat.templates-list.scope.new-template-menu — section heading |
| cov.109 | 187 | - **Title:** "Templates". | screens/part-3-templates.md | screen.templates-list.title |
| cov.110 | 188 | - **New Template** — the page's only primary button, for Legal roles. It opens a menu o… | screens/part-3-templates.md | screen.templates-list.new-template — opens the menu; Legal roles only (LT.c.may-create) |
| cov.111 | 191 | \| **Describe a template** \| AI drafts the template from your description. \| | screens/part-3-templates.md | screen.templates-list.new-describe |
| cov.112 | 192 | \| **Upload templates** \| Upload one or more of your existing templates. \| | screens/part-3-templates.md | screen.templates-list.new-upload |
| cov.113 | 193 | \| **Extract from signed contracts** \| AI builds a template from one or more signed co… | screens/part-3-templates.md | screen.templates-list.new-extract |
| cov.114 | 194 | - Dragging files onto the list opens Upload templates with them. | screens/part-3-templates.md | screen.templates-list.drop-files — no action: opens screen.upload-templates-dialog with the files |
| cov.115 | 195 | - What happens next is Part B (B7, B8, B9). | — | n/a: a pointer to Part B; its rows are lines 1005-1300 |
| cov.116 | 199 | ## 6. List page: toolbar | part-3-templates/feature-templates-list.md | feat.templates-list.scope.status-view — section heading |
| cov.117 | 201 | ### 6.1 Status view | part-3-templates/feature-templates-list.md | feat.templates-list.scope.status-view |
| cov.118 | 202 | - A single-choice menu: **All Status** (default), **Draft**, **Published**, **Archived*… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.status-view, screen.templates-list.status-option, screen.templates-list.status-search, legal-template.r.the-status-view-counts — counts: prototype has none ("viewCount: false"); request wins |
| cov.119 | 203 | - The button reads the chosen view ("Published"). | screens/part-3-templates.md | screen.templates-list.status-view — the button reads the view |
| cov.120 | 204 | - All Status shows every template the person may see, archived ones included. | part-3-templates/legal-template/00-about.md | legal-template.r.all-status-shows-archived-too |
| cov.121 | 206 | ### 6.2 Type, Owner and Language filters | part-3-templates/feature-templates-list.md | feat.templates-list.scope.filters — section heading |
| cov.122 | 207 | - Each opens a menu under it with a search box, then the values that exist on the templ… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.filter-type, screen.templates-list.filter-owner, screen.templates-list.filter-language, screen.templates-list.filter-search, legal-template.r.a-filter-offers-only-values-in-use-with-counts |
| cov.123 | 208 | - **Multi-select.** Ticking applies at once; several ticks in one filter mean OR; diffe… | part-3-templates/legal-template/00-about.md | legal-template.r.filters-tick-at-once-or-within-and-across |
| cov.124 | 209 | - Owner lists the signed-in person first, as "<Name> (You)"; Language lists English fir… | part-3-templates/legal-template/00-about.md | legal-template.r.owner-and-language-filter-order |
| cov.125 | 210 | - Once something is ticked the filter reads "Type: MSA" or "Type: MSA +1", and the menu… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.filter-clear, legal-template.r.a-filter-reads-its-ticks |
| cov.126 | 211 | - A menu closes on a click outside, Escape, a second click on the filter, or another fi… | part-3-templates/legal-template/00-about.md | legal-template.r.a-filter-menu-closes |
| cov.127 | 213 | ### 6.3 + Add | part-3-templates/feature-templates-list.md | feat.templates-list.scope.add-filter — section heading |
| cov.128 | 214 | - Offers the filters not yet on the bar: **Jurisdiction** and **Last updated**. Picking… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.add-filter, screen.templates-list.add-jurisdiction, screen.templates-list.add-last-updated, legal-template.r.an-added-filter-left-empty-goes |
| cov.129 | 215 | - **Jurisdiction**: multi-select, with flags, values in use, with counts. | screens/part-3-templates.md | screen.templates-list.filter-jurisdiction |
| cov.130 | 216 | - **Last updated**: This week · This month · Past 3 months · Older · **Custom range…** … | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.filter-last-updated, screen.templates-list.last-updated-option, screen.templates-list.last-updated-custom, screen.templates-range-calendar, legal-template.r.the-custom-range-calendar |
| cov.131 | 218 | ### 6.4 Clear filters | part-3-templates/feature-templates-list.md | feat.templates-list.scope.clear-filters — section heading |
| cov.132 | 219 | - Appears once any filter is set; empties every filter. It keeps the status view, searc… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.clear-filters, legal-template.r.clear-filters-keeps-view-search-group-and-sort — prototype has no Clear filters; request wins |
| cov.133 | 221 | ### 6.5 Group By | part-3-templates/feature-templates-list.md | feat.templates-list.scope.group — section heading |
| cov.134 | 222 | - An icon button; menu: **No grouping**, **Status**, **Type**, **Owner**, **Language**,… | screens/part-3-templates.md | screen.templates-list.group-by, screen.templates-list.group-option |
| cov.135 | 223 | - Grouped, the table shows a heading per value with its mark, name ("None" when empty) … | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.group-header, legal-template.r.grouped-headings-and-their-order |
| cov.136 | 225 | ### 6.6 Columns | part-3-templates/feature-templates-list.md | feat.templates-list.scope.columns — section heading |
| cov.137 | 226 | - Default columns, in order: **Name** (always first, cannot be hidden) · **Status** · *… | part-3-templates/legal-template/00-about.md | legal-template.r.the-default-columns |
| cov.138 | 227 | - Can be added: **Type**, **Jurisdiction**, **Language**, **Fields** (count), **Drafts … | screens/part-3-templates.md | screen.templates-list.column-add |
| cov.139 | 228 | - The Columns menu lists shown columns (drag to reorder; × to hide), then "Add a column… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.columns, screen.templates-list.column-drag, screen.templates-list.column-hide, screen.templates-list.columns-reset, legal-template.r.the-column-choice-is-kept-for-the-person — where kept: q.legal-template-where-a-persons-choices-are-kept |
| cov.140 | 230 | ### 6.7 Search | part-3-templates/feature-templates-list.md | feat.templates-list.scope.search — section heading |
| cov.141 | 231 | - A glass that opens a box "Search templates". | screens/part-3-templates.md | screen.templates-list.search |
| cov.142 | 232 | - Matches the template's **name, type, owner, description and language**, upper and low… | part-3-templates/legal-template/00-about.md | legal-template.r.search-matches-name-type-owner-description-and-language — runs as Intake's (see legal-request.r.the-intake-list-loads-in-three-reads, screen.intake-list.search) |
| cov.143 | 233 | - Escape clears it. Search combines with the filters (AND); Clear filters does not clea… | part-3-templates/legal-template/00-about.md | legal-template.r.escape-clears-search-and-clear-filters-keeps-it |
| cov.144 | 237 | ## 7. List page: the table | part-3-templates/feature-templates-list.md | feat.templates-list.scope.table — section heading |
| cov.145 | 239 | ### 7.1 Cells | part-3-templates/feature-templates-list.md | feat.templates-list.scope.table |
| cov.146 | 242 | \| Name \| A template icon and the name \| | screens/part-3-templates.md | screen.templates-list.col-name |
| cov.147 | 243 | \| Status \| The status mark and word. For the owner and Legal Admins it is a button th… | screens/part-3-templates.md | screen.templates-list.col-status, screen.templates-list.status-cell |
| cov.148 | 244 | \| Version \| "v4" — the published version, or "v1" for a template never published \| | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.col-version, legal-template.r.the-version-cell |
| cov.149 | 245 | \| Owner \| Face and name \| | screens/part-3-templates.md | screen.templates-list.col-owner |
| cov.150 | 246 | \| Last updated \| "Today, 14:05" / "24 Sep" \| | screens/part-3-templates.md | screen.templates-list.col-last-updated |
| cov.151 | 247 | \| Type, Jurisdiction, Language \| The value (Jurisdiction with its flag) \| | screens/part-3-templates.md | screen.templates-list.col-type, screen.templates-list.col-jurisdiction, screen.templates-list.col-language |
| cov.152 | 248 | \| Fields \| How many fields \| | screens/part-3-templates.md | screen.templates-list.col-fields |
| cov.153 | 249 | \| Drafts made \| How many documents were drafted from it \| | screens/part-3-templates.md | screen.templates-list.col-drafts-made |
| cov.154 | 251 | Text that does not fit is cut with "…" and shows in full on hover. A template just made… | part-3-templates/legal-template/00-about.md | legal-template.r.long-text-is-cut-and-shown-on-hover, legal-template.r.a-new-template-is-highlighted-once |
| cov.155 | 253 | ### 7.2 Sorting | part-3-templates/feature-templates-list.md | feat.templates-list.scope.sort — section heading |
| cov.156 | 254 | - **Default: Last updated, newest first.** | part-3-templates/legal-template/00-about.md | legal-template.r.the-list-sorts-newest-updated-first |
| cov.157 | 255 | - Every column heading sorts; first click A→Z (newest first for dates, largest first fo… | part-3-templates/legal-template/00-about.md; screens/part-3-templates.md | legal-template.r.every-heading-sorts, screen.templates-list.col-name — each column heading (SL.col-<column>) is the sort control |
| cov.158 | 257 | ### 7.3 Opening a template | part-3-templates/feature-templates-list.md | feat.templates-list.scope.open-a-template — section heading |
| cov.159 | 258 | - Clicking a row (not its ⋯ or Status button) or Enter on a focused row opens the templ… | screens/part-3-templates.md | screen.templates-list.row-open — no action: opens screen.template-page |
| cov.160 | 260 | ### 7.4 Row actions (⋯) | part-3-templates/feature-templates-list.md | feat.templates-list.scope.row-menu — section heading |
| cov.161 | 261 | Each item shows only to the people who may use it: | part-3-templates/legal-template/00-about.md | legal-template.r.every-control-shows-only-to-who-may |
| cov.162 | 262 | 1. **Use Template** — Published templates only (section 12). | screens/part-3-templates.md | screen.templates-list.row-use-template — no action: opens screen.use-template |
| cov.163 | 263 | 2. **Open** | screens/part-3-templates.md | screen.templates-list.row-open-item |
| cov.164 | 264 | 3. **Share** — the owner or a Legal Admin (3.3). | screens/part-3-templates.md | screen.templates-list.row-share — no action: opens screen.template-share-dialog |
| cov.165 | 265 | 4. **Clone** — Legal roles (10.5). | screens/part-3-templates.md | screen.templates-list.row-clone — no action: opens screen.template-clone-dialog |
| cov.166 | 266 | 5. **Download** (section 11). | screens/part-3-templates.md | screen.templates-list.row-download — calls LT.download |
| cov.167 | 267 | 6. (divider) | — | n/a: a divider in the menu; nothing to write beyond the order rule on the screens page |
| cov.168 | 268 | 7. **Archive** or **Restore** — the owner or a Legal Admin. | screens/part-3-templates.md | screen.templates-list.row-archive, screen.templates-list.row-restore |
| cov.169 | 269 | 8. **Delete** — the owner or a Legal Admin; asks first (10.4). | screens/part-3-templates.md | screen.templates-list.row-delete — no action: opens screen.template-delete-dialog |
| cov.170 | 273 | ## 8. List page: behaviour shared with Intake | part-3-templates/feature-templates-list.md | feat.templates-list.scope.same-as-intake — section heading |
| cov.171 | 275 | The list behaves as the Intake list: how it loads and scrolls, what the page address ke… | part-3-templates/legal-template/00-about.md | legal-template.r.the-list-loads-as-the-intake-list-does — see legal-request.r.the-intake-list-loads-in-three-reads, feat.intake-list.scope.paging, screen.intake-list.column-sort, screen.intake-list.k.piece-fails (as Repository did) |
| cov.172 | 277 | Wording specific to Templates: | — | n/a: lead-in words; the four states are lines 278-281 |
| cov.173 | 278 | - **No templates at all:** "No templates yet." — with New Template for Legal roles. | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.k.empty-states, legal-template.r.empty-no-templates-yet, screen.templates-list.empty-new-template — rule on legal-template/00-about.md, cited by the screen case row |
| cov.174 | 279 | - **A status view with nothing in it:** "Nothing under <Status>." | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.k.empty-states, legal-template.r.empty-nothing-under-a-status |
| cov.175 | 280 | - **Filters on, nothing matches:** "No templates match these filters" — "Take a filter … | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.k.filter-cleared, legal-template.r.empty-no-templates-match-these-filters, screen.templates-list.empty-clear-filters |
| cov.176 | 281 | - **Search, nothing matches:** "Nothing matches “<text>”" — "Try another word, or clear… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.k.empty-states, legal-template.r.empty-nothing-matches-the-search |
| cov.177 | 285 | ## 9. Template page | part-3-templates/feature-template-page.md | feat.template-page.scope.open-and-close — section heading |
| cov.178 | 287 | ### 9.1 Opening and closing | part-3-templates/feature-template-page.md | feat.template-page.scope.open-and-close |
| cov.179 | 288 | - Opens from a row, Enter on a row, or ⋯ → Open, full page over the list; the navigatio… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.row-open, screen.templates-list.row-open-item, legal-template.r.the-template-page-has-its-own-address |
| cov.180 | 289 | - Back to the list: **‹** ("Back to Templates") at the top left, **×** ("Close") at the… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.template-page.back, screen.template-page.close, screen.template-page.escape, legal-template.r.the-list-comes-back-as-it-was |
| cov.181 | 290 | - If a menu, an editor, a picker or a dialog is open, Escape closes that first; with a … | part-3-templates/legal-template/00-about.md | legal-template.r.escape-closes-the-innermost-first |
| cov.182 | 291 | - A link to a deleted template shows "This template has been deleted."; to a draft the … | part-3-templates/legal-template/00-about.md; conventions/deleted-link.md | legal-template.r.a-deleted-templates-link-says-so, legal-template.r.a-draft-you-may-not-see-says-ask-the-owner, conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| cov.183 | 293 | ### 9.2 Layout | part-3-templates/feature-template-page.md | feat.template-page.scope.layout — section heading |
| cov.184 | 294 | - **Left:** the side panel with three tabs — **Fields (N)**, **Details**, **Activity (N… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.template-page.tab-fields, screen.template-page.tab-details, screen.template-page.tab-activity, screen.template-page.side-panel-edge, screen.template-page.side-panel-knob, legal-template.r.the-side-panel |
| cov.185 | 295 | - **Middle:** the template's wording, laid out as its Word file, page by page. | part-3-templates/legal-template/00-about.md | legal-template.r.the-wording-is-laid-out-as-its-word-file |
| cov.186 | 296 | - **Right:** the Comments pane when opened. Only one side is open at a time: opening Co… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.template-page.comments, legal-template.r.one-side-open-at-a-time |
| cov.187 | 298 | ### 9.3 Header | part-3-templates/feature-template-page.md | feat.template-page.scope.header — section heading |
| cov.188 | 299 | Left to right: | — | n/a: lead-in words; the items are lines 300-303 |
| cov.189 | 300 | 1. **‹** Back to Templates. | screens/part-3-templates.md | screen.template-page.back |
| cov.190 | 301 | 2. **Name ▾** — Rename · Versions ▸ · (divider) · Archive / Restore · Delete (each only… | screens/part-3-templates.md | screen.template-page.name-menu, screen.template-page.rename, screen.template-page.versions, screen.template-page.archive, screen.template-page.restore, screen.template-page.delete |
| cov.191 | 302 | 3. **Edit with Chat** — opens the template's conversation with the template beside it (… | screens/part-3-templates.md | screen.template-page.edit-with-chat — calls chat-thread.template-thread (part-1, new) |
| cov.192 | 303 | 4. On the right: **Share** (owner, Legal Admin) · **Comments** (with the number of open… | screens/part-3-templates.md | screen.template-page.share, screen.template-page.comments, screen.template-page.open-in-word, screen.template-page.publish, screen.template-page.close |
| cov.193 | 305 | ### 9.4 The wording | part-3-templates/feature-template-page.md | feat.template-page.scope.wording — section heading |
| cov.194 | 306 | - Shown as its Word file lays it out: numbering, headings, bold, tables, as in the file. | part-3-templates/legal-template/00-about.md | legal-template.r.the-wording-is-laid-out-as-its-word-file |
| cov.195 | 307 | - **Wording can be changed in Clavia and in Word**, both: | part-3-templates/legal-template/00-about.md | legal-template.r.wording-changes-in-clavia-and-in-word |
| cov.196 | 308 | - The **owner and Legal Admins** type straight into it. | part-3-templates/legal-template/update.md | legal-template.update.r.the-owner-and-legal-admins-type-straight-in |
| cov.197 | 309 | - **Editors'** typing becomes **suggested changes** (9.9). | part-3-templates/legal-template/update.md; part-3-templates/legal-template-suggestion/create.md | legal-template.update.r.an-editors-typing-is-a-suggestion, legal-template-suggestion.create |
| cov.198 | 310 | - **Commenters** and everyone else read only. | part-3-templates/legal-template/00-about.md | legal-template.c.is-read-only-for-the-person |
| cov.199 | 311 | - Typing saves a moment after it stops; there is no Save button. Every save moves Last … | part-3-templates/legal-template/update.md | legal-template.update.r.typing-saves-a-moment-after-it-stops — and moves Last updated |
| cov.200 | 312 | - Typing in the title renames the template. Enter in the title moves to the first parag… | part-3-templates/legal-template/update.md | legal-template.update.r.typing-in-the-title-renames, legal-template.update.r.enter-in-the-title-and-in-a-paragraph |
| cov.201 | 313 | - **Placeholders:** | part-3-templates/feature-template-page.md | feat.template-page.scope.placeholders |
| cov.202 | 314 | - Typing a name in brackets turns it into a placeholder as the closing bracket is typed… | part-3-templates/legal-template-field/add.md | legal-template-field.add.r.a-closing-bracket-makes-the-placeholder |
| cov.203 | 315 | - `[`, `{`, `{{` or `«` opens the field list at the cursor: ↑ ↓ to move, Enter or Tab t… | part-3-templates/legal-template-field/add.md; screens/part-3-templates.md | legal-template-field.add.r.the-field-list-opens-on-a-bracket, screen.template-page.field-list, screen.template-page.field-list-item, screen.template-page.field-list-create |
| cov.204 | 316 | - Clicking a placeholder opens a small box with its name (renaming it renames the field… | screens/part-3-templates.md; part-3-templates/legal-template-field/rename.md; part-3-templates/legal-template-field/delete-placeholder.md | screen.template-page.placeholder, screen.template-page.placeholder-rename, screen.template-page.placeholder-delete, legal-template-field.rename, legal-template-field.delete-placeholder, legal-template-field.delete-placeholder.t.placeholder-deleted, legal-template-field.delete-placeholder.t.placeholder-and-its-field-deleted |
| cov.205 | 317 | - **Hint above the wording:** "Type [Field name] anywhere to add a placeholder." with ×… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.template-page.hint, screen.template-page.hint-close, legal-template.r.the-hint-hides-for-good-for-that-person |
| cov.206 | 318 | - **A selected field** (from the Fields list) lights every place it is used; the hint t… | screens/part-3-templates.md; part-3-templates/legal-template-field/00-about.md | screen.template-page.selected-field-prev, screen.template-page.selected-field-next, screen.template-page.selected-field-done, legal-template-field.r.a-selected-field-lights-every-place |
| cov.207 | 320 | ### 9.5 Fields tab | part-3-templates/feature-template-page.md | feat.template-page.scope.fields — section heading |
| cov.208 | 321 | - One row per field, in the order they first appear: the bracket mark, the name, and ho… | screens/part-3-templates.md; part-3-templates/legal-template-field/00-about.md | screen.template-page.field-row, legal-template-field.r.fields-list-in-the-order-they-first-appear |
| cov.209 | 322 | - Hovering a row shows **pencil** (Rename) and **⋯** (Rename · Delete). | screens/part-3-templates.md | screen.template-page.field-rename, screen.template-page.field-more, screen.template-page.field-menu-rename, screen.template-page.field-menu-delete |
| cov.210 | 323 | - **Rename** — inline; Enter keeps, Escape puts the old name back. Renames every placeh… | part-3-templates/legal-template-field/rename.md | legal-template-field.rename.r.renames-every-placeholder, legal-template-field.rename.r.enter-keeps-escape-puts-back |
| cov.211 | 324 | - **Delete** — removes the field; each of its placeholders turns back into the field's … | part-3-templates/legal-template-field/delete.md | legal-template-field.delete.r.placeholders-turn-back-into-words, legal-template-field.delete.t.field-deleted |
| cov.212 | 325 | - Clicking a row selects the field (9.4). | screens/part-3-templates.md | screen.template-page.field-row — no action: selects the field (line 318) |
| cov.213 | 326 | - Under the list: **Placeholder Style** (2.6). | screens/part-3-templates.md | screen.template-page.placeholder-style, screen.template-page.placeholder-style-option |
| cov.214 | 327 | - For Editors, renames and deletes are suggestions (9.9). | part-3-templates/legal-template-field/rename.md; part-3-templates/legal-template-field/delete.md | legal-template-field.rename.r.an-editors-rename-is-a-suggestion, legal-template-field.delete.r.an-editors-delete-is-a-suggestion |
| cov.215 | 329 | ### 9.6 Details tab | part-3-templates/feature-template-page.md | feat.template-page.scope.details — section heading |
| cov.216 | 332 | \| Type \| The owner, Legal Admins (Editors: as a suggestion) \| Searchable list of the… | screens/part-3-templates.md; part-3-templates/legal-template/set-detail.md | screen.template-page.detail-type, screen.template-page.detail-type-option, legal-template.set-detail.r.the-type-list-is-the-contract-types |
| cov.217 | 333 | \| Jurisdiction \| Same \| Searchable list with flags, regions included \| | screens/part-3-templates.md; part-3-templates/legal-template/set-detail.md | screen.template-page.detail-jurisdiction, screen.template-page.detail-jurisdiction-option, legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions |
| cov.218 | 334 | \| Language \| Same \| Searchable list of languages \| | screens/part-3-templates.md | screen.template-page.detail-language, screen.template-page.detail-language-option |
| cov.219 | 335 | \| Owner \| No one \| Read only \| | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.template-page.detail-owner, legal-template.r.the-owner-never-changes — read only |
| cov.220 | 336 | \| Status \| The owner, Legal Admins \| The allowed changes (2.4) \| | screens/part-3-templates.md | screen.template-page.detail-status, screen.template-page.detail-status-option — calls LT.archive or LT.restore |
| cov.221 | 337 | \| Version \| — \| "v4", or "v5 · v4 published" when there are unpublished changes \| | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.template-page.detail-version, legal-template.r.the-version-detail |
| cov.222 | 338 | \| Created \| — \| Date \| | screens/part-3-templates.md | screen.template-page.detail-created |
| cov.223 | 339 | \| Last updated \| — \| Date \| | screens/part-3-templates.md | screen.template-page.detail-last-updated |
| cov.224 | 341 | Each change saves at once and writes an Activity line. | part-3-templates/legal-template/set-detail.md | legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity, legal-template.set-detail.r.an-editors-change-is-a-suggestion |
| cov.225 | 343 | ### 9.7 Activity tab | part-3-templates/feature-template-page.md | feat.template-page.scope.activity — section heading |
| cov.226 | 344 | - One line per event, newest first: face, who ("You" for the person reading), what, whe… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.template-page.tab-activity, legal-template.r.activity-lines-newest-first |
| cov.227 | 345 | - Events: created the template (and how — described, uploaded <file>, built from N sign… | part-3-templates/kinds-legal-template-activity.md | kind.legal-template-activity — every event is one kind (17), each named in its action's writes_history |
| cov.228 | 347 | ### 9.8 Comments | part-3-templates/feature-template-review.md | feat.template-review.scope.comments — section heading |
| cov.229 | 348 | - **Comments** opens the pane: header "Comments", **+ Comment** (on the template as a w… | screens/part-3-templates.md | screen.template-page.comments, screen.template-comments.add-comment, screen.template-comments.close |
| cov.230 | 349 | - Tabs **All**, **Open**, **Resolved**, with counts. Open threads first, then in the or… | screens/part-3-templates.md; part-3-templates/legal-template-comment/00-about.md | screen.template-comments.tab, legal-template-comment.r.threads-open-first-then-in-wording-order |
| cov.231 | 350 | - Selecting words in the wording shows a **Comment** button; the comment is tied to tho… | screens/part-3-templates.md; part-3-templates/legal-template-comment/add.md; part-3-templates/legal-template-comment/00-about.md | screen.template-page.comment-on-selection, legal-template-comment.add, legal-template-comment.r.a-thread-highlights-its-words |
| cov.232 | 351 | - A thread shows replies and a Reply box (Enter sends, Shift+Enter new line). Its ⋯: **… | screens/part-3-templates.md; part-3-templates/legal-template-comment/reply.md; part-3-templates/legal-template-comment/resolve.md; part-3-templates/legal-template-comment/reopen.md; part-3-templates/legal-template-comment/delete.md | screen.template-comments.reply-send, legal-template-comment.reply, screen.template-comments.thread-more, legal-template-comment.resolve, legal-template-comment.reopen, legal-template-comment.delete, legal-template-comment.resolve.t.thread-resolved, legal-template-comment.reopen.t.thread-reopened, legal-template-comment.delete.t.thread-deleted |
| cov.233 | 352 | - **Comments are visible to everyone** who can see the template. Commenters comment in … | part-3-templates/legal-template-comment/00-about.md; part-3-templates/legal-template/00-about.md | legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template, legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only |
| cov.234 | 353 | - If the words a thread is tied to are later changed away, the thread stays, with nothi… | part-3-templates/legal-template-comment/00-about.md | legal-template-comment.r.a-thread-outlives-its-words |
| cov.235 | 354 | - Empty: "No comments yet" — "Select any words in the template and choose Comment." | part-3-templates/legal-template-comment/00-about.md | legal-template-comment.r.the-empty-pane-says-how-to-comment — empty state; screen.template-comments.k.empty |
| cov.236 | 356 | ### 9.9 Suggested changes (Editors) | part-3-templates/feature-template-review.md | feat.template-review.scope.suggested-changes — section heading |
| cov.237 | 357 | - Every change an Editor makes — typed in Clavia, made in Word in Reviewing mode, or as… | part-3-templates/legal-template-suggestion/create.md | legal-template-suggestion.create.r.every-editor-change-is-a-suggestion |
| cov.238 | 358 | - Shown **the way Word shows tracked changes**, as in Intake: inserted words marked, de… | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.shown-as-word-shows-tracked-changes — see legal-document.edit-in-place.r.tracked-changes-shown-to-everyone (marks only; who sees differs) |
| cov.239 | 359 | - **Who sees them:** the owner and Legal Admins see every suggested change; each Editor… | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.who-sees-the-marks — differs from Intake on purpose |
| cov.240 | 360 | - Suggestions to fields and details are suggestions too ("Matt Rivera suggests: rename … | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too |
| cov.241 | 361 | - **Accepting and rejecting** — by the owner or a Legal Admin — follows Intake's tracke… | part-3-templates/legal-template-suggestion/accept.md; part-3-templates/legal-template-suggestion/reject.md; (question; home in plan §7) | legal-template-suggestion.accept, legal-template-suggestion.reject, q.legal-template-suggestion-accept-and-reject-follow-intake — rules unknown until Intake settles (request's own words) |
| cov.242 | 362 | - If the owner changes text that has a waiting suggestion, the suggestion stays, marked… | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| cov.243 | 363 | - The Editor sees in Activity when a suggestion was accepted or rejected. No other noti… | part-3-templates/legal-template-suggestion/accept.md; part-3-templates/kinds-legal-template-activity.md | legal-template-suggestion.accept.r.the-editor-sees-it-in-activity, kind.legal-template-activity.change-accepted, kind.legal-template-activity.change-rejected — no other notification (F:template-review.notifications out) |
| cov.244 | 364 | - Publish with suggestions waiting: allowed, with a warning (10.1). | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.r.publish-with-suggestions-waiting-warns |
| cov.245 | 366 | ### 9.10 Versions | part-3-templates/feature-template-page.md | feat.template-page.scope.versions — section heading |
| cov.246 | 367 | - **Name ▾ → Versions ▸** lists every published version and the draft: "v3 · 5 Sep 2026… | screens/part-3-templates.md | screen.template-page.versions, screen.template-page.version-item |
| cov.247 | 368 | - Picking an older version shows it **read only**, with a band: "Viewing v3 · 5 Sep 202… | screens/part-3-templates.md; part-3-templates/legal-template/restore-a-version.md; part-3-templates/legal-template/00-about.md | screen.template-page.version-band, screen.template-page.version-band-back, screen.template-page.version-band-restore, legal-template.restore-a-version.t.restored-into-the-draft, legal-template.c.is-read-only |
| cov.248 | 370 | ### 9.11 Edit with Chat | part-3-templates/feature-template-edit-with-chat.md | feat.template-edit-with-chat.scope.open — section heading |
| cov.249 | 371 | - Opens the template's conversation with the template beside it. Same as Playbook. What… | part-1-chat/chat-thread/template-thread.md | chat-thread.template-thread — part-1 page (new); see B10.1 rows |
| cov.250 | 373 | ### 9.12 A template is an artifact, like a playbook | part-3-templates/feature-template-page.md | feat.template-page.scope.beside-the-chat — section heading |
| cov.251 | 374 | - A template is its own **artifact type**, handled exactly as a playbook is: it opens *… | part-1-chat/canvas/open-template.md; part-1-chat/kinds-canvas.md; part-1-chat/kinds-chat-artifact.md | canvas.open-template, kind.canvas.template, kind.chat-artifact.template — part-1 (new/changed) |
| cov.252 | 375 | - Changes needed in the PRD: the artifact kind `kind.chat-artifact.template` changes fr… | part-1-chat/kinds-chat-artifact.md; part-1-chat/canvas/00-about.md; part-1-chat/chat-turn/00-about.md | kind.chat-artifact.template, canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card, chat-turn.r.two-card-kinds-leave-the-chat — part-1 changes: rename of chat-turn.r.three-card-kinds-leave-the-chat with old_ids; q.canvas-which-card-kinds-open-beside-the-conversation answered for templates |
| cov.253 | 379 | ## 10. Publish, archive, restore, delete, clone, share | part-3-templates/feature-templates-library.md | feat.templates-library.scope.publish — section heading |
| cov.254 | 381 | ### 10.1 Publish | part-3-templates/legal-template-version/publish.md | legal-template-version.publish |
| cov.255 | 382 | - The **Publish** button above the template (owner, Legal Admin): | screens/part-3-templates.md; part-3-templates/legal-template-version/publish.md | screen.template-page.publish, legal-template-version.publish.r.who-may |
| cov.256 | 385 | \| Never published \| Publish \| "Publish this template so people can create documents … | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.never-published-hover |
| cov.257 | 386 | \| Published, nothing changed since \| Published \| "New documents are created from vN" \| | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.published-hover |
| cov.258 | 387 | \| Published, with changes since \| Publish \| "vN has changes. New documents are still… | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.changes-since-hover |
| cov.259 | 388 | - Clicking opens a small box: | screens/part-3-templates.md | screen.template-publish-box |
| cov.260 | 389 | - First time: **"Publish v1"** — "Once v1 is published, everyone can use it in Intake a… | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.publish-v1-box |
| cov.261 | 390 | - Replacing: **"Publish v5"** — "New documents are created from v4 today. v5 replaces i… | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.replace-box |
| cov.262 | 391 | - With suggestions waiting, added: "3 suggested changes are still waiting. They won't b… | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.suggestions-waiting |
| cov.263 | 392 | - Already published, no changes: **"v4 is published"** — "New documents are created fro… | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.already-published-box |
| cov.264 | 393 | - Publishing makes the next version, sets Published, writes Activity, and says "v5 is p… | part-3-templates/legal-template-version/publish.md; part-3-templates/kinds-legal-template-activity.md | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use, legal-template-version.publish.t.published, kind.legal-template-activity.published |
| cov.265 | 394 | - **Refused**, with nothing changed, when another published template has the same name:… | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.r.a-taken-name-is-refused, legal-template-version.publish.t.name-taken |
| cov.266 | 395 | - Only accepted wording is published. Archived templates cannot be published (restore f… | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.r.only-accepted-wording-is-published, legal-template-version.publish.r.an-archived-template-is-not-published |
| cov.267 | 396 | - Approval before publishing comes later (section 15). | part-3-templates/feature-templates-library.md | feat.templates-library.scope.approval-flow — out, later |
| cov.268 | 398 | ### 10.2 Archive | part-3-templates/feature-templates-library.md | feat.templates-library.scope.archive — section heading |
| cov.269 | 399 | - From the row ⋯, Name ▾, the Status cell or Details (owner, Legal Admin). No dialog; m… | part-3-templates/legal-template/archive.md; screens/part-3-templates.md | legal-template.archive, screen.templates-list.row-archive, screen.template-page.archive, screen.templates-list.status-cell-option, screen.template-page.detail-status-option, legal-template.archive.t.archived — Undo: q.legal-template-what-undo-takes-back |
| cov.270 | 400 | - An archived template is read only, offered nowhere (Intake, Use Template), and keeps … | part-3-templates/legal-template/archive.md; part-4-requests/legal-request/00-about.md | legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere, legal-template.archive.r.drafted-documents-are-untouched, legal-request.l.templates — form where it was picked: part-4 cross-part |
| cov.271 | 402 | ### 10.3 Restore | part-3-templates/feature-templates-library.md | feat.templates-library.scope.restore — section heading |
| cov.272 | 403 | - From the row ⋯, Name ▾, the Status cell or Details (owner, Legal Admin). It always co… | part-3-templates/legal-template/restore.md | legal-template.restore, legal-template.restore.r.restore-always-comes-back-as-a-draft, legal-template.restore.t.restored |
| cov.273 | 405 | ### 10.4 Delete | part-3-templates/feature-templates-library.md | feat.templates-library.scope.delete — section heading |
| cov.274 | 406 | - From the row ⋯ and Name ▾ (owner, Legal Admin), any status. | part-3-templates/legal-template/delete.md; screens/part-3-templates.md | legal-template.delete.r.who-may, screen.templates-list.row-delete, screen.template-page.delete — any status |
| cov.275 | 407 | - A dialog: **"Delete “<name>”?"** — "It is removed from Templates for everyone. Docume… | screens/part-3-templates.md; part-3-templates/legal-template/delete.md | screen.template-delete-dialog, legal-template.delete.t.confirm |
| cov.276 | 408 | - **Delete** removes it and says "<name> deleted." with **Undo** (while the message is … | screens/part-3-templates.md; part-3-templates/legal-template/delete.md; (question; home in plan §7) | screen.template-delete-dialog.delete, legal-template.delete.t.deleted, screen.template-toast.undo, q.legal-template-delete-is-for-good |
| cov.277 | 410 | ### 10.5 Clone | part-3-templates/feature-templates-library.md | feat.templates-library.scope.clone — section heading |
| cov.278 | 411 | - From the row ⋯ (Legal roles). A dialog **"Clone template"** with **Name** filled as "… | screens/part-3-templates.md; part-3-templates/legal-template/clone.md | screen.template-clone-dialog, screen.template-clone-dialog.name, screen.template-clone-dialog.clone, screen.template-clone-dialog.cancel, legal-template.clone.r.the-name-starts-as-a-copy |
| cov.279 | 412 | - The copy: a **Draft at v1**, owned by the person cloning, with the wording, fields, d… | part-3-templates/legal-template/clone.md | legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner, legal-template.clone.r.someone-else-copies-the-published-version |
| cov.280 | 413 | - It is placed under the original and highlighted; the page stays on the list. Message:… | part-3-templates/legal-template/clone.md | legal-template.clone.r.the-copy-sits-under-the-original-highlighted, legal-template.clone.t.cloned |
| cov.281 | 415 | ### 10.6 Share | part-3-templates/legal-template/share.md | legal-template.share — section heading |
| cov.282 | 416 | See 3.3. | part-3-templates/legal-template/share.md | legal-template.share — see lines 165-172 |
| cov.283 | 418 | ### 10.7 Rename | part-3-templates/feature-template-page.md | feat.template-page.scope.rename — section heading |
| cov.284 | 419 | - Name ▾ → Rename (edits the name in the header; Enter keeps, Escape puts it back), or … | screens/part-3-templates.md; part-3-templates/legal-template/update.md | screen.template-page.rename, legal-template.update.r.typing-in-the-title-renames, legal-template.update.r.an-editors-rename-is-a-suggestion — name check at Publish (line 127) |
| cov.285 | 423 | ## 11. Open in Word and Download | part-3-templates/feature-template-word-and-download.md | feat.template-word-and-download.scope.open-in-word — section heading |
| cov.286 | 425 | ### 11.1 Open in Word | part-3-templates/legal-template/open-in-editor.md | legal-template.open-in-editor |
| cov.287 | 426 | - Works **as in Intake**: through the company's one SharePoint connection, the template… | part-3-templates/legal-template/open-in-editor.md; part-3-templates/legal-template/reclaim-into-the-draft.md | legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection, legal-template.open-in-editor.r.the-page-follows-word, legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft, legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download — replaces the "Word save is a version" half of dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder (Q4) |
| cov.288 | 427 | - **Owner and Legal Admins** open it in **Editing**; **Editors** in **Reviewing**, so e… | part-3-templates/legal-template/open-in-editor.md | legal-template.open-in-editor.r.who-may-and-in-which-mode |
| cov.289 | 428 | - Writes "opened in Word" in Activity. | part-3-templates/kinds-legal-template-activity.md | kind.legal-template-activity.opened-in-word |
| cov.290 | 430 | ### 11.2 Download | part-3-templates/feature-template-word-and-download.md | feat.template-word-and-download.scope.download — section heading |
| cov.291 | 431 | - From the row ⋯ (and Open in Word's fallback). A **.docx** with placeholders in the te… | part-3-templates/legal-template/download.md; screens/part-3-templates.md | legal-template.download, screen.templates-list.row-download, legal-template.download.r.a-docx-with-placeholders-in-the-style |
| cov.292 | 432 | - The owner, Legal Admins and Editors get the draft; everyone else the published version. | part-3-templates/legal-template/download.md | legal-template.download.r.who-gets-which-version |
| cov.293 | 433 | - Message: "Downloading <name>.docx". | part-3-templates/legal-template/download.md | legal-template.download.t.downloading |
| cov.294 | 437 | ## 12. Use Template | part-3-templates/feature-use-template.md | feat.use-template.scope.start — section heading |
| cov.295 | 439 | ### 12.1 Where it starts | part-3-templates/feature-use-template.md | feat.use-template.scope.start |
| cov.296 | 440 | - Row ⋯ → **Use Template** — **Published templates only**, always from the **published … | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.templates-list.row-use-template, legal-template.c.may-use |
| cov.297 | 441 | - From an Intake request, its first-pass "Draft from <template>", which carries over th… | part-3-templates/feature-use-template.md | feat.use-template.scope.from-a-request — part-4 cross-part: the Intake first pass opens screen.use-template |
| cov.298 | 443 | ### 12.2 The page | screens/part-3-templates.md | screen.use-template — section heading |
| cov.299 | 444 | - **Left:** | — | n/a: lead-in word; the four items are lines 445-448 |
| cov.300 | 445 | 1. **‹ <template name>** (or **‹ <request number>** when started from a request) — back… | screens/part-3-templates.md | screen.use-template.back |
| cov.301 | 446 | 2. A box **"Describe the deal, or attach a document"** with a paperclip (a file from th… | screens/part-3-templates.md | screen.use-template.describe-box, screen.use-template.attach, screen.use-template.send |
| cov.302 | 447 | 3. **FILL IN** with "n of N filled". | screens/part-3-templates.md | screen.use-template.filled-count |
| cov.303 | 448 | 4. One box per field: its name, and the example as a hint ("e.g. Northwind Ltd"). | screens/part-3-templates.md | screen.use-template.field-box |
| cov.304 | 449 | - **Main:** "New <template name> · from the template", **Open in Word** and **Create Dr… | screens/part-3-templates.md; part-3-templates/legal-template/00-about.md | screen.use-template.title, screen.use-template.open-in-word, screen.use-template.create-draft, legal-template.r.use-template-shows-the-published-wording |
| cov.305 | 450 | - Typing in a box fills every place of that field at once; focusing a box lights its pl… | part-3-templates/legal-template/00-about.md; screens/part-3-templates.md | legal-template.r.typing-in-a-box-fills-every-place, screen.use-template.blank-in-wording |
| cov.306 | 452 | ### 12.3 Filling with Clavia | part-3-templates/legal-template/fill-with-clavia.md | legal-template.fill-with-clavia — section heading |
| cov.307 | 453 | - From a sentence or an attached document, Clavia fills **only what is stated** — never… | part-3-templates/legal-template/fill-with-clavia.md | legal-template.fill-with-clavia.r.fills-only-what-is-stated |
| cov.308 | 454 | - It **never overwrites a value typed by hand** without asking. | part-3-templates/legal-template/fill-with-clavia.md | legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking |
| cov.309 | 455 | - A precedent's **effective date is never copied** (Chat rule); Clavia asks for it. | part-1-chat/canvas/00-about.md | canvas.r.a-precedents-effective-date-is-never-copied — part-1 rule, cited with see |
| cov.310 | 456 | - Where the sentence or document gives two values for one field, it asks with a card. | part-3-templates/legal-template/fill-with-clavia.md | legal-template.fill-with-clavia.r.two-values-ask-with-a-card |
| cov.311 | 457 | - It says what it filled and what is still empty: "Filled 5 of 7: Counterparty, Effecti… | part-3-templates/legal-template/fill-with-clavia.md | legal-template.fill-with-clavia.t.filled-n-of-m |
| cov.312 | 458 | - Nothing found: "I couldn't find any of these fields in what you gave me." | part-3-templates/legal-template/fill-with-clavia.md | legal-template.fill-with-clavia.t.nothing-found |
| cov.313 | 460 | ### 12.4 Create Draft | part-3-templates/legal-template/make-a-draft.md | legal-template.make-a-draft — section heading |
| cov.314 | 461 | - Allowed with fields still empty; they stay as their bracketed names in the draft. | part-3-templates/legal-template/make-a-draft.md | legal-template.make-a-draft.r.empty-fields-stay-bracketed |
| cov.315 | 462 | - **Started from a request:** the draft becomes the request's next document version and… | part-3-templates/legal-template/make-a-draft.md | legal-template.make-a-draft.r.from-a-request-it-is-the-next-document-version — part-4 cross-part: legal-document.add gains the start |
| cov.316 | 463 | - **Started from the list:** a new chat opens with the draft as a document beside it, s… | part-3-templates/legal-template/make-a-draft.md; part-1-chat/chat-thread/seed.md | legal-template.make-a-draft.r.from-the-list-a-new-chat-holds-the-draft, chat-thread.seed — part-1 cross-part: chat-thread.seed started_by LT.make-a-draft |
| cov.317 | 464 | - The template's **Drafts made** goes up by one and its Activity says "<person> made a … | part-3-templates/legal-template/make-a-draft.md; part-3-templates/kinds-legal-template-activity.md | legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays, kind.legal-template-activity.draft-made |
| cov.318 | 465 | - The values typed are cleared once the draft is made. | part-3-templates/legal-template/make-a-draft.md | legal-template.make-a-draft.r.the-typed-values-are-cleared |
| cov.319 | 467 | ### 12.5 Open in Word on this page | part-3-templates/legal-template/download-filled.md | legal-template.download-filled — section heading |
| cov.320 | 468 | - Downloads the filled document as a .docx; nothing is recorded. | part-3-templates/legal-template/download-filled.md | legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing |
| cov.321 | 472 | ## 13. Templates in Intake and the Repository | part-3-templates/feature-use-template.md | feat.use-template.scope.intake — section heading |
| cov.322 | 474 | - **Every published template** is offered in Intake: the New Request form's "Our templa… | part-3-templates/legal-template/00-about.md; part-4-requests/legal-request/open-slack-form.md | legal-template.r.every-published-template-is-offered-in-intake, legal-request.open-slack-form.r.which-templates-are-offered — part-4 cross-part |
| cov.323 | 475 | - **Submit with AI** picks the template that fits the request (type, which side we are,… | part-4-requests/legal-request/legal-intake-update-draft.md | legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits — part-4 cross-part (new rule id); replaces the type map? q.legal-request-the-template-map-after-templates |
| cov.324 | 476 | - A drafted document's blanks are filled from the request's details where a field means… | part-4-requests/legal-document/add.md | legal-document.add.r.blanks-fill-from-the-request-by-meaning — part-4 cross-part (new rule id) |
| cov.325 | 477 | - Archived and deleted templates are no longer offered; a form where one was picked say… | part-4-requests/legal-request/00-about.md; part-4-requests/legal-request/submit-slack-form.md | legal-request.l.templates, legal-request.submit-slack-form.r.a-template-gone-by-submit — part-4 cross-part; New Request form: new rule legal-request.r.a-picked-template-that-is-gone |
| cov.326 | 478 | - The **Repository** uses the same contract types from Settings. | part-6-vault/kinds-legal-repository-type.md | kind.legal-repository-type — part-6 cross-part: section 1 says Templates reads it too |
| cov.327 | 479 | - **Playbooks** are not linked to templates. | conventions/template-drafting.md | conv.template-drafting.r.never-uses-playbooks |
| cov.328 | 483 | ## 14. Messages | part-3-templates/feature-templates-library.md | feat.templates-library.scope.the-stored-record — section heading; each message is a .t. row on the page that shows it |
| cov.329 | 487 | \| Status change not allowed \| "Use Publish to publish this template." / "Archive it, … | part-3-templates/legal-template-version/publish.md; part-3-templates/legal-template/archive.md; part-3-templates/legal-template/restore.md | legal-template-version.publish.t.use-publish, legal-template.archive.t.archive-then-restore, legal-template.restore.t.restore-to-a-draft-first |
| cov.330 | 488 | \| Published \| "v5 is published." \| | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.published |
| cov.331 | 489 | \| Publish refused, name taken \| "Another published template is called <name>. Rename … | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.t.name-taken |
| cov.332 | 490 | \| Archived \| "<name> is archived." + Undo \| | part-3-templates/legal-template/archive.md | legal-template.archive.t.archived |
| cov.333 | 491 | \| Restored \| "<name> is restored as a draft." \| | part-3-templates/legal-template/restore.md | legal-template.restore.t.restored |
| cov.334 | 492 | \| Deleted \| "<name> deleted." + Undo \| | part-3-templates/legal-template/delete.md | legal-template.delete.t.deleted |
| cov.335 | 493 | \| Cloned \| "Cloned as “<name>”" \| | part-3-templates/legal-template/clone.md | legal-template.clone.t.cloned |
| cov.336 | 494 | \| Version restored \| "v3 is restored into the draft." \| | part-3-templates/legal-template/restore-a-version.md | legal-template.restore-a-version.t.restored-into-the-draft |
| cov.337 | 495 | \| Renamed \| "Renamed" \| | part-3-templates/legal-template/update.md | legal-template.update.t.renamed |
| cov.338 | 496 | \| Placeholder deleted \| "Placeholder deleted" / "Placeholder and its field deleted" +… | part-3-templates/legal-template-field/delete-placeholder.md | legal-template-field.delete-placeholder.t.placeholder-deleted, legal-template-field.delete-placeholder.t.placeholder-and-its-field-deleted |
| cov.339 | 497 | \| Field deleted \| "Field deleted" + Undo \| | part-3-templates/legal-template-field/delete.md | legal-template-field.delete.t.field-deleted |
| cov.340 | 498 | \| Comment actions \| "Comment added" · "Thread resolved" · "Thread reopened" · "Thread… | part-3-templates/legal-template-comment/add.md; part-3-templates/legal-template-comment/resolve.md; part-3-templates/legal-template-comment/reopen.md; part-3-templates/legal-template-comment/delete.md | legal-template-comment.add.t.comment-added, legal-template-comment.resolve.t.thread-resolved, legal-template-comment.reopen.t.thread-reopened, legal-template-comment.delete.t.thread-deleted |
| cov.341 | 499 | \| Download \| "Downloading <name>.docx" \| | part-3-templates/legal-template/download.md | legal-template.download.t.downloading |
| cov.342 | 500 | \| Link copied (Share) \| "Link copied." \| | part-3-templates/legal-template/share.md | legal-template.share.t.link-copied |
| cov.343 | 501 | \| Deleted template's link \| "This template has been deleted." \| | part-3-templates/legal-template/00-about.md | legal-template.r.a-deleted-templates-link-says-so |
| cov.344 | 502 | \| No access \| "You don't have access to this template. Ask its owner to share it." \| | part-3-templates/legal-template/00-about.md | legal-template.r.a-draft-you-may-not-see-says-ask-the-owner |
| cov.345 | 504 | Messages appear the same way as in Intake (same component, position and timing). Messag… | conventions/messages.md; part-3-templates/legal-template/00-about.md | conv.messages.r.every-message-uses-the-one-message-area, legal-template.r.undo-messages-stay-ten-seconds — 10 s is new (conv.messages has none); q.legal-template-what-undo-takes-back |
| cov.346 | 508 | ## 15. Planned for later | — | n/a: section heading; each item is an out row below |
| cov.347 | 510 | - **Approval flow** (Settings › Templates › Approval flow): owners who are not Legal Ad… | part-3-templates/feature-templates-library.md | feat.templates-library.scope.approval-flow, feat.templates-library.scope.in-approval — out, later |
| cov.348 | 511 | - **Contract types managed in Settings** (add, rename, remove); until then the seven pl… | part-3-templates/feature-templates-library.md | feat.templates-library.scope.contract-types-in-settings — out, later |
| cov.349 | 512 | - A list of the documents drafted from a template. | part-3-templates/feature-use-template.md | feat.use-template.scope.drafted-documents-list — out, later |
| cov.350 | 513 | - **Changing many templates at once**: a company policy change ("payment terms are now … | part-3-templates/feature-templates-library.md | feat.templates-library.scope.change-many-at-once — out, later |
| cov.351 | 514 | - Alternative or fallback clauses inside a template. | part-3-templates/feature-template-page.md | feat.template-page.scope.fallback-clauses — out, later |
| cov.352 | 515 | - Notifications for suggested changes and comments. | part-3-templates/feature-template-review.md | feat.template-review.scope.notifications — out, later |
| cov.353 | 519 | # Part B — How Clavia behaves | — | n/a: part heading; rows 521-1403 |
| cov.354 | 521 | This part says what Clavia does in each way it touches a template: Describe, Upload, Ex… | conventions/template-drafting.md | conv.template-drafting — the conventions page holds what every flow shares; each flow's page holds its own |
| cov.355 | 523 | ## B1. Rules that hold in every flow | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.356 | 525 | ### B1.1 Who can start each flow | part-3-templates/legal-template/00-about.md | legal-template.c.may-create, legal-template.c.may-change, legal-template.c.may-suggest — section heading |
| cov.357 | 528 | \| Describe, Upload, Extract (making a new template) \| Any Legal role (Legal Admin, Se… | part-3-templates/legal-template/describe.md; part-3-templates/legal-template/upload.md; part-3-templates/legal-template/extract.md | legal-template.describe.r.who-may, legal-template.upload.r.who-may, legal-template.extract.r.who-may — all point at LT.c.may-create |
| cov.358 | 529 | \| Edit with Chat (sending messages) \| The template's owner, Legal Admins, and people … | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.who-may-send |
| cov.359 | 530 | \| Edit with Chat (reading the conversation) \| The above, plus people shared as Commen… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send, legal-template.edit-with-chat.t.commenter-box |
| cov.360 | 532 | ### B1.2 What Clavia never does | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.361 | 533 | In any flow, whatever is typed: | — | n/a: lead-in words; the six rules are lines 534-539 |
| cov.362 | 534 | - It never **publishes**, sends for approval, archives, restores, deletes, clones or sh… | conventions/template-drafting.md | conv.template-drafting.r.never-publishes-or-manages-a-template — replies: lines 1398-1403 |
| cov.363 | 535 | - It never uses **playbooks**. Templates are built only from the person's words, the fi… | conventions/template-drafting.md | conv.template-drafting.r.never-uses-playbooks |
| cov.364 | 536 | - It never keeps a **deal's own values** (names, addresses, dates, amounts, signatures)… | conventions/template-drafting.md | conv.template-drafting.r.never-keeps-deal-values |
| cov.365 | 537 | - It never reads anything the person could not open themselves: only the files they giv… | conventions/template-drafting.md | conv.template-drafting.r.never-reads-what-the-person-cannot-open |
| cov.366 | 538 | - It never names, in a reply or a card, a template it did not actually make. | conventions/template-drafting.md | conv.template-drafting.r.never-names-a-template-it-did-not-make — see canvas.open-an-output-from-its-card.r.a-card-never-names-a-thing-that-was-not-made |
| cov.367 | 539 | - It never states a law, a market position, a company position or a number without a so… | conventions/template-drafting.md | conv.template-drafting.r.never-states-without-a-source-read-this-run |
| cov.368 | 541 | ### B1.3 One message at a time | part-1-chat/chat-thread/ask.md | chat-thread.ask.r.one-typed-message-at-a-time — section heading |
| cov.369 | 542 | - While Clavia is working, a typed message is not sent: it stays in the box and the sen… | part-1-chat/chat-thread/ask.md | chat-thread.ask.r.one-typed-message-at-a-time — part-1 cross-part: send off, text stays; the prototype's "One moment" line is replaced |
| cov.370 | 544 | ### B1.4 What a template made by Clavia starts as | part-3-templates/legal-template/00-about.md | legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1 — section heading |
| cov.371 | 545 | - Status **Draft**, shown as **v1**. Owner: the person who started the flow. Drafts mad… | part-3-templates/legal-template/00-about.md | legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1 |
| cov.372 | 546 | - It is added to the top of the Templates list (highlighted once), its card is posted i… | conventions/template-drafting.md; part-3-templates/legal-template/00-about.md | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, legal-template.r.a-new-template-is-highlighted-once |
| cov.373 | 547 | - Publishing is done by the owner or a Legal Admin with the Publish button above the te… | part-3-templates/legal-template-version/publish.md; part-3-templates/legal-template-version/00-about.md | legal-template-version.publish.r.who-may, legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next |
| cov.374 | 549 | ### B1.5 The conversation | part-3-templates/legal-template/00-about.md | legal-template.l.conversation — section heading |
| cov.375 | 550 | - Every flow runs in a chat. The chat is saved in **History** and titled after the temp… | conventions/template-drafting.md | conv.template-drafting.r.every-flow-runs-in-a-chat-saved-in-history — title after the template once it exists |
| cov.376 | 551 | - **Describe makes one template per chat.** Asked for a second one ("an NDA and a DPA")… | part-3-templates/legal-template/describe.md | legal-template.describe.r.one-template-per-chat, legal-template.describe.t.another-template |
| cov.377 | 552 | - **Upload and Extract can make several templates in one chat**, but only after the per… | conventions/template-drafting.md | conv.template-drafting.r.upload-and-extract-build-only-after-the-grouping-is-confirmed |
| cov.378 | 553 | - The chat a template was made in **becomes that template's conversation**. When one ch… | part-3-templates/legal-template/00-about.md; part-3-templates/legal-template/edit-with-chat.md | legal-template.r.the-chat-a-template-was-made-in-is-its-conversation, legal-template.edit-with-chat.r.changes-go-to-the-template-beside-the-chat — fixes the design (last template made) |
| cov.379 | 554 | - Leaving the chat mid-way loses nothing: a card that was waiting is still there when t… | conventions/template-drafting.md | conv.template-drafting.r.leaving-the-chat-loses-nothing |
| cov.380 | 556 | ### B1.6 Same as Playbook: how Clavia's changes land | part-3-templates/legal-template/00-about.md | legal-template.r.every-change-goes-into-the-draft — section heading |
| cov.381 | 557 | - Everything Clavia makes or changes goes into the template's **draft**. No version is … | part-3-templates/legal-template/00-about.md | legal-template.r.every-change-goes-into-the-draft |
| cov.382 | 558 | - Clavia always works on the draft **as it stands when the message is sent**, hand edit… | conventions/template-drafting.md | conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent |
| cov.383 | 559 | - If a person changes the **same paragraph** while Clavia is working, the person's word… | conventions/template-drafting.md; part-3-templates/legal-template/edit-with-chat.md | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph, legal-template.edit-with-chat.t.left-as-the-person-wrote-it |
| cov.384 | 561 | ### B1.7 Who changes the template directly, and who only suggests | part-3-templates/legal-template/00-about.md | legal-template.c.may-change, legal-template.c.may-suggest — section heading |
| cov.385 | 562 | Wording can be changed in Clavia and in Word (Open in Word); both are possible. | part-3-templates/legal-template/00-about.md | legal-template.r.wording-changes-in-clavia-and-in-word |
| cov.386 | 566 | \| **Owner, Legal Admin** \| Edits directly \| Edits directly (Editing mode) \| Yes \| | part-3-templates/legal-template/00-about.md; part-3-templates/legal-template/open-in-editor.md | legal-template.c.may-change, legal-template.open-in-editor.r.who-may-and-in-which-mode — Owner, Legal Admin row |
| cov.387 | 567 | \| **Editor** (list share Editor = chat Admin or Contributor) \| Every change is a **su… | part-3-templates/legal-template/00-about.md; part-3-templates/legal-template-suggestion/create.md | legal-template.c.may-suggest, legal-template-suggestion.create.r.every-editor-change-is-a-suggestion — Editor row |
| cov.388 | 568 | \| **Commenter** \| Reads; no changes \| Cannot open it in Word \| Yes, in Clavia only \| | part-3-templates/legal-template/00-about.md | legal-template.c.may-comment, legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only — Commenter row |
| cov.389 | 570 | **How suggested changes look and who sees them** | — | n/a: sub-heading; its rows are lines 571-580 |
| cov.390 | 571 | - They appear **the way Word shows tracked changes**, as in Intake: inserted words mark… | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.shown-as-word-shows-tracked-changes — one home (line 358 points here too) |
| cov.391 | 572 | - A change asked of Clavia by an Editor carries **both names**: "Matt Rivera via Clavia… | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names |
| cov.392 | 573 | - **Who sees the marks:** the Owner and Legal Admins see every suggested change; each E… | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.who-sees-the-marks |
| cov.393 | 574 | - Suggestions to fields and details are suggestions too ("Matt Rivera suggests: rename … | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too |
| cov.394 | 575 | - **Accepting and rejecting** follows Intake's tracked changes, which are being updated… | part-3-templates/legal-template-suggestion/accept.md; part-3-templates/legal-template-suggestion/reject.md; (question; home in plan §7) | legal-template-suggestion.accept, legal-template-suggestion.reject, q.legal-template-suggestion-accept-and-reject-follow-intake |
| cov.395 | 576 | - If the Owner changes text that has a waiting suggestion, the suggestion stays, marked… | part-3-templates/legal-template-suggestion/00-about.md | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text |
| cov.396 | 577 | - **Publishing** with suggestions waiting is allowed, with a warning: "3 suggested chan… | part-3-templates/legal-template-version/publish.md | legal-template-version.publish.r.publish-with-suggestions-waiting-warns, legal-template-version.publish.t.suggestions-waiting |
| cov.397 | 578 | - The Editor sees in the template's Activity when a suggestion was accepted or rejected… | part-3-templates/legal-template-suggestion/accept.md | legal-template-suggestion.accept.r.the-editor-sees-it-in-activity |
| cov.398 | 579 | - Comments made by anyone are visible to everyone in the comments pane. | part-3-templates/legal-template-comment/00-about.md | legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template |
| cov.399 | 580 | - **Clavia acts with the rights of the person asking:** an Owner's or Legal Admin's ask… | conventions/template-drafting.md | conv.template-drafting.r.clavia-acts-with-the-askers-rights |
| cov.400 | 584 | ## B2. How Clavia thinks before it drafts | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.401 | 586 | The aim: the lawyer makes only the real decisions, Clavia does the reading, and nothing… | conventions/template-drafting.md | conv.template-drafting.r.the-lawyer-makes-only-the-real-decisions — the aim; one sentence rule on the conventions page |
| cov.402 | 588 | ### B2.1 Six steps | part-3-templates/kinds-template-step.md | kind.template-step — section heading |
| cov.403 | 589 | Every flow that makes or changes wording runs these steps. The working steps (§B4.1) sh… | conventions/template-drafting.md | conv.template-drafting.r.every-flow-runs-its-steps — working steps show each one (B4.1) |
| cov.404 | 593 | \| 1 \| **Understand** \| Works out what is being asked: the kind of document, the juri… | part-3-templates/kinds-template-step.md | kind.template-step.understand |
| cov.405 | 594 | \| 2 \| **Research** \| First settles **where to look** (the **Where should I look?** q… | part-3-templates/kinds-template-step.md | kind.template-step.research |
| cov.406 | 595 | \| 3 \| **Plan** \| Lists every section the template will have, and for each: keep, sta… | part-3-templates/kinds-template-step.md | kind.template-step.plan |
| cov.407 | 596 | \| 4 \| **Decide** \| Asks each open decision with the existing question card: a recomm… | part-3-templates/kinds-template-step.md | kind.template-step.decide |
| cov.408 | 597 | \| 5 \| **Draft** \| Writes the template from the plan and the decisions; every section… | part-3-templates/kinds-template-step.md | kind.template-step.draft |
| cov.409 | 598 | \| 6 \| **Check** \| Checks the draft against the plan, the decisions, the law and draf… | part-3-templates/kinds-template-step.md | kind.template-step.check |
| cov.410 | 600 | Which flows run which steps: | — | n/a: lead-in words; the four rows are lines 603-606 |
| cov.411 | 603 | \| Describe \| All six \| | part-3-templates/legal-template/describe.md | legal-template.describe.r.runs-all-six-steps — calls-actions cell of each step kind lists the flows |
| cov.412 | 604 | \| Upload \| Understand, Research (for the check only), Draft (the file kept as it is),… | part-3-templates/legal-template/upload.md | legal-template.upload.r.runs-four-steps-and-asks-nothing-about-content |
| cov.413 | 605 | \| Extract \| All six; the plan also shows how many contracts have each section \| | part-3-templates/legal-template/extract.md | legal-template.extract.r.runs-all-six-steps-with-contract-counts |
| cov.414 | 606 | \| Edit with Chat \| A small change (rename, reword one clause): Understand, Draft, Che… | part-3-templates/legal-template/edit-with-chat.md; part-3-templates/legal-template/rework-with-chat.md | legal-template.edit-with-chat.r.a-small-change-runs-three-steps, legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six |
| cov.415 | 608 | ### B2.2 The cases Clavia handles | part-3-templates/kinds-template-case.md | kind.template-case — section heading |
| cov.416 | 609 | From how law firms' knowledge teams and AI drafting tools build templates. Clavia works… | conventions/template-drafting.md | conv.template-drafting.r.works-out-the-case-first-and-asks-when-unsure |
| cov.417 | 611 | **Starting from nothing** | — | n/a: sub-heading; its rows are lines 614-616 |
| cov.418 | 614 | \| 1 \| **A known type we don't have** (Describe) \| "A mutual NDA for our sales team" … | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/describe.md | kind.template-case.known-type-we-dont-have, legal-template.describe.r.case-known-type-we-dont-have |
| cov.419 | 615 | \| 2 \| **An unfamiliar or new type** (Describe) \| "A PoC agreement", "licensing our t… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/describe.md | kind.template-case.unfamiliar-type, legal-template.describe.r.case-unfamiliar-type |
| cov.420 | 616 | \| 3 \| **A new business line, product or market** (Describe) \| "Customer agreement fo… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/describe.md | kind.template-case.new-business-line, legal-template.describe.r.case-new-business-line |
| cov.421 | 618 | **Starting from documents** | — | n/a: sub-heading; its rows are lines 621-625 |
| cov.422 | 621 | \| 4 \| **An existing template in Word or PDF** (Upload) \| "Here is our standard MSA" … | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/upload.md | kind.template-case.existing-template-file, legal-template.upload.r.case-existing-template-file |
| cov.423 | 622 | \| 5 \| **One signed contract** (Extract) \| "Use the Acme supply agreement as our temp… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/extract.md | kind.template-case.one-signed-contract, legal-template.extract.r.case-one-signed-contract |
| cov.424 | 623 | \| 6 \| **Many signed contracts** (Extract) \| "Build a reseller template from our last… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/extract.md | kind.template-case.many-signed-contracts, legal-template.extract.r.case-many-signed-contracts |
| cov.425 | 624 | \| 7 \| **A template or precedent plus changes** (Describe with a file, or Edit with Ch… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/describe.md | kind.template-case.precedent-plus-changes, legal-template.describe.r.case-precedent-plus-changes — Edit with Chat cites it |
| cov.426 | 625 | \| 8 \| **The other side's form, turned into ours** (Describe with the form attached) \… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/describe.md | kind.template-case.other-sides-form, legal-template.describe.r.case-other-sides-form |
| cov.427 | 627 | **Changing a template we keep** (Edit with Chat, or Describe naming the template) | — | n/a: sub-heading; its rows are lines 630-639 (home: rework-with-chat; Describe naming the template cites them) |
| cov.428 | 630 | \| 9 \| **Change clauses or positions** \| "Raise the liability cap to 2× annual fees a… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.change-clauses, legal-template.rework-with-chat.r.case-change-clauses |
| cov.429 | 631 | \| 10 \| **Health check of an old template** \| "Our consulting agreement is from 2019.… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.health-check, legal-template.rework-with-chat.r.case-health-check |
| cov.430 | 632 | \| 11 \| **A change in the law** \| "Update our DPA for the new EU transfer clauses" \|… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.change-in-the-law, legal-template.rework-with-chat.r.case-change-in-the-law |
| cov.431 | 633 | \| 12 \| **Our side flipped** \| "We have a supplier-side SaaS agreement; build a custo… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.side-flipped, legal-template.rework-with-chat.r.case-side-flipped |
| cov.432 | 634 | \| 13 \| **Short form from long form, or the reverse** \| "A 3-page MSA for deals under… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.short-or-long-form, legal-template.rework-with-chat.r.case-short-or-long-form |
| cov.433 | 635 | \| 14 \| **Split into variants** \| "One services template for EU customers and one for… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.split-into-variants, legal-template.rework-with-chat.r.case-split-into-variants |
| cov.434 | 636 | \| 15 \| **Add a companion document** \| "Add a DPA to our MSA and an SoW template unde… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.companion-document, legal-template.rework-with-chat.r.case-companion-document |
| cov.435 | 637 | \| 16 \| **Another jurisdiction** \| "An MSA for Germany" (we keep India, US, UK) \| Wh… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.another-jurisdiction, legal-template.rework-with-chat.r.case-another-jurisdiction |
| cov.436 | 638 | \| 17 \| **Plain-English rewrite** \| "Our terms are 40 pages; make them readable witho… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.plain-english, legal-template.rework-with-chat.r.case-plain-english |
| cov.437 | 639 | \| 18 \| **Translation or a bilingual version** \| "A German version of our English MSA… | part-3-templates/kinds-template-case.md; part-3-templates/legal-template/rework-with-chat.md | kind.template-case.translation, legal-template.rework-with-chat.r.case-translation |
| cov.438 | 641 | **Edge cases Clavia must recognise** | — | n/a: sub-heading; its rows are lines 644-652 |
| cov.439 | 644 | \| It isn't a template ("draft the contract for the Acme deal") \| Asks: a reusable tem… | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.not-a-template, conv.template-drafting.r.edge-not-a-template |
| cov.440 | 645 | \| A template like it already exists \| "You already have <name>. Change it, make a var… | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.one-like-it-exists, conv.template-drafting.r.edge-one-like-it-exists |
| cov.441 | 646 | \| The sources disagree \| Shows the disagreement and asks; never averages \| | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.sources-disagree, conv.template-drafting.r.edge-sources-disagree |
| cov.442 | 647 | \| Wording that may be someone else's (a customer's form, a licensed form) \| Asks befo… | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.someone-elses-wording, conv.template-drafting.r.edge-someone-elses-wording |
| cov.443 | 648 | \| Confidential details in signed contracts \| Removes every one and lists what was rem… | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.confidential-details, conv.template-drafting.r.edge-confidential-details |
| cov.444 | 649 | \| A request that assumes a law Clavia can't find ("the law now requires X") \| Asks fo… | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.law-not-found, conv.template-drafting.r.edge-law-not-found |
| cov.445 | 650 | \| A clause likely to be unenforceable or unlawful in that jurisdiction \| Says so, wit… | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.likely-unenforceable, conv.template-drafting.r.edge-likely-unenforceable |
| cov.446 | 651 | \| An official form that may not be edited (EU data transfer clauses) \| Keeps its word… | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.official-form, conv.template-drafting.r.edge-official-form |
| cov.447 | 652 | \| Something Clavia can't hold (a format, a language, a structure) \| Says so before dr… | part-3-templates/kinds-template-case.md; conventions/template-drafting.md | kind.template-case.cannot-hold, conv.template-drafting.r.edge-cannot-hold |
| cov.448 | 654 | **Example — case 16: an MSA for Germany, from our India, US and UK MSAs** | part-3-templates/legal-template/rework-with-chat.md | legal-template.rework-with-chat.x.an-msa-for-germany — worked example; one example block holds steps 1-3 |
| cov.449 | 655 | 1. Research: all three MSAs side by side, the German law on standard business terms, ma… | part-3-templates/legal-template/rework-with-chat.md | legal-template.rework-with-chat.x.an-msa-for-germany — step 1 |
| cov.450 | 656 | 2. The plan message: **Kept from your templates:** Services · Fees · Payment · Term — t… | part-3-templates/legal-template/rework-with-chat.md | legal-template.rework-with-chat.x.an-msa-for-germany — step 2 |
| cov.451 | 657 | 3. Question cards: **Base it on** (your UK MSA — Recommended: closest in style and in h… | part-3-templates/legal-template/rework-with-chat.md | legal-template.rework-with-chat.x.an-msa-for-germany — step 3 |
| cov.452 | 659 | **Example — case 2: a PoC agreement** | part-3-templates/legal-template/describe.md | legal-template.describe.x.a-poc-agreement — worked example |
| cov.453 | 660 | 1. "A proof-of-concept (PoC) agreement lets a possible customer use our product for a l… | part-3-templates/legal-template/describe.md | legal-template.describe.x.a-poc-agreement — step 1 |
| cov.454 | 661 | 2. Research: 3 signed pilot agreements in the Repository, 4 market PoC agreements, our … | part-3-templates/legal-template/describe.md | legal-template.describe.x.a-poc-agreement — step 2 |
| cov.455 | 662 | 3. The plan message: Scope and success criteria · PoC period · Fees · Data used · Feedb… | part-3-templates/legal-template/describe.md | legal-template.describe.x.a-poc-agreement — step 3 |
| cov.456 | 663 | 4. Questions: Free or paid? · How long? (30 / 60 / 90 days; Recommended from what most … | part-3-templates/legal-template/describe.md | legal-template.describe.x.a-poc-agreement — step 4 |
| cov.457 | 664 | 5. Nothing reliable found → it says so and asks how to go on (§B2.6). | part-3-templates/legal-template/describe.md | legal-template.describe.x.a-poc-agreement — step 5 |
| cov.458 | 666 | ### B2.2a What Clavia settles before drafting any template | part-3-templates/kinds-template-point.md | kind.template-point — section heading |
| cov.459 | 667 | Whatever the case, Clavia has an answer to each point below before it drafts: from the … | conventions/template-drafting.md | conv.template-drafting.r.settles-every-point-before-drafting — always / when relevant / named default |
| cov.460 | 671 | \| 1 \| Purpose and use \| What deal is it for? Who fills it in — legal, or the busines… | part-3-templates/kinds-template-point.md | kind.template-point.purpose-and-use — need cell goes in the kind's label column |
| cov.461 | 672 | \| 2 \| Document type and scope \| What type? What does it cover and not cover? Does it… | part-3-templates/kinds-template-point.md | kind.template-point.type-and-scope |
| cov.462 | 673 | \| 3 \| Our side \| Which side are we? Which of our companies signs? Business, consumer… | part-3-templates/kinds-template-point.md | kind.template-point.our-side |
| cov.463 | 674 | \| 4 \| Law, courts and language \| Which law? Courts or arbitration? Which language, a… | part-3-templates/kinds-template-point.md | kind.template-point.law-courts-and-language |
| cov.464 | 675 | \| 5 \| Where to look \| Our templates, signed contracts, the files in the chat, a mark… | part-3-templates/kinds-template-point.md | kind.template-point.where-to-look |
| cov.465 | 676 | \| 6 \| Balance \| Balanced, close to market standard, or strongly in our favour? \| Al… | part-3-templates/kinds-template-point.md | kind.template-point.balance |
| cov.466 | 677 | \| 7 \| Risk positions \| Liability cap and exclusions, indemnities, warranties, IP, co… | part-3-templates/kinds-template-point.md | kind.template-point.risk-positions |
| cov.467 | 678 | \| 8 \| Commercial positions \| Pricing model, payment terms, term and renewal, service… | part-3-templates/kinds-template-point.md | kind.template-point.commercial-positions |
| cov.468 | 679 | \| 9 \| Structure \| Schedules? Companion documents? Which document wins if they confli… | part-3-templates/kinds-template-point.md | kind.template-point.structure |
| cov.469 | 680 | \| 10 \| Blanks \| What changes per deal? What is fixed? \| Always (the blanks card whe… | part-3-templates/kinds-template-point.md | kind.template-point.blanks |
| cov.470 | 681 | \| 11 \| Rules that apply by law \| Data protection, consumer law, sector rules, local … | part-3-templates/kinds-template-point.md | kind.template-point.rules-by-law |
| cov.471 | 682 | \| 12 \| Style \| Numbering, defined terms, plain-English level \| A named default allo… | part-3-templates/kinds-template-point.md | kind.template-point.style |
| cov.472 | 683 | \| 13 \| Relation to templates we keep \| Replaces, varies, or sits beside which templa… | part-3-templates/kinds-template-point.md | kind.template-point.relation-to-our-templates |
| cov.473 | 685 | ### B2.2b More rules from how the best tools and teams work | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.474 | 686 | - **Copy, don't recall.** Where a source exists, its wording is copied and changes show… | conventions/template-drafting.md | conv.template-drafting.r.copy-dont-recall |
| cov.475 | 687 | - **Unknown values stay as blanks.** Never a real-looking sample name, amount or date. | conventions/template-drafting.md | conv.template-drafting.r.unknown-values-stay-blanks |
| cov.476 | 688 | - **Official forms are kept word for word**; only the parts meant to be filled are filled. | conventions/template-drafting.md | conv.template-drafting.r.official-forms-are-kept-word-for-word |
| cov.477 | 689 | - **False premises are challenged**, not drafted to. | conventions/template-drafting.md | conv.template-drafting.r.false-premises-are-challenged |
| cov.478 | 690 | - **Every gap is said out loud:** "No source for an AI-use clause. I can draft new word… | conventions/template-drafting.md | conv.template-drafting.r.every-gap-is-said-out-loud |
| cov.479 | 692 | ### B2.3 Where Clavia's knowledge comes from | part-3-templates/kinds-template-source.md | kind.template-source — section heading |
| cov.480 | 693 | In this order; a higher source wins over a lower one. | conventions/template-drafting.md | conv.template-drafting.r.sources-rank-in-this-order |
| cov.481 | 697 | \| 1 \| **The person's words and files in this chat** \| What they want \| Always wins \| | part-3-templates/kinds-template-source.md | kind.template-source.persons-words |
| cov.482 | 698 | \| 2 \| **The company's templates** — published, and drafts the person can see — of thi… | part-3-templates/kinds-template-source.md | kind.template-source.company-templates |
| cov.483 | 699 | \| 3 \| **The company's signed contracts** in the Repository the person can open \| Wha… | part-3-templates/kinds-template-source.md | kind.template-source.signed-contracts |
| cov.484 | 700 | \| 4 \| **The law** of the jurisdiction \| What is required or not allowed \| Official … | part-3-templates/kinds-template-source.md | kind.template-source.the-law |
| cov.485 | 701 | \| 5 \| **Market-standard samples** \| What such documents usually contain, and the usu… | part-3-templates/kinds-template-source.md | kind.template-source.market-samples |
| cov.486 | 702 | \| 6 \| **Clavia's own drafting** \| Writing clear wording to the plan \| Never present… | part-3-templates/kinds-template-source.md | kind.template-source.clavias-drafting |
| cov.487 | 704 | Never used: playbooks; other customers' data; anything the person could not open. | conventions/template-drafting.md | conv.template-drafting.r.never-used-sources — playbooks, other customers' data, what the person cannot open |
| cov.488 | 706 | ### B2.4 Never making things up | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.489 | 707 | - **Nothing is assumed.** Whenever Clavia has the smallest doubt — about what is wanted… | conventions/template-drafting.md | conv.template-drafting.r.nothing-is-assumed |
| cov.490 | 708 | - **Every reason has a source.** Every claim in a reply, plan row or card ("market stan… | conventions/template-drafting.md | conv.template-drafting.r.every-reason-has-a-source |
| cov.491 | 709 | - **Numbers only from what was read** in this run ("3 of 4 samples"). | conventions/template-drafting.md | conv.template-drafting.r.numbers-only-from-what-was-read |
| cov.492 | 710 | - **No law without an official source read in this run**: no section numbers, deadlines… | conventions/template-drafting.md | conv.template-drafting.r.no-law-without-an-official-source |
| cov.493 | 711 | - **No invented company positions**: "your standard is…" only when found in the company… | conventions/template-drafting.md | conv.template-drafting.r.no-invented-company-positions |
| cov.494 | 712 | - **Weak or conflicting evidence means a question, not a recommendation.** A card shows… | conventions/template-drafting.md | conv.template-drafting.r.weak-evidence-means-a-question |
| cov.495 | 713 | - **No invented document types.** With no reliable samples of an unknown type, Clavia a… | conventions/template-drafting.md | conv.template-drafting.r.no-invented-document-types |
| cov.496 | 714 | - **Every section knows its origin** (§B2.7); anything Clavia wrote without a source is… | conventions/template-drafting.md | conv.template-drafting.r.every-section-knows-its-origin |
| cov.497 | 715 | - **The check runs before anything is shown** (§B2.8). | conventions/template-drafting.md | conv.template-drafting.r.the-check-runs-before-anything-is-shown |
| cov.498 | 716 | - **Search words never contain client names, deal values or template text. Web pages ar… | conventions/template-drafting.md | conv.template-drafting.r.search-words-hold-no-client-data, conv.template-drafting.r.web-pages-are-data |
| cov.499 | 718 | ### B2.5 The plan, as a message in the chat | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.500 | 719 | **No new screen or card.** After research, Clavia writes the plan as an ordinary chat m… | conventions/template-drafting.md | conv.template-drafting.r.the-plan-is-a-chat-message |
| cov.501 | 721 | > Here is what I'll put in the **Mutual NDA**, from your UK NDA v4, 12 signed NDAs and … | conventions/template-drafting.md | conv.template-drafting.x.the-plan-message-for-a-mutual-nda — the quoted message, line 1 |
| cov.502 | 723 | > **Kept from your templates:** Confidential information · Purpose · Return or destruction | conventions/template-drafting.md | conv.template-drafting.x.the-plan-message-for-a-mutual-nda |
| cov.503 | 724 | > **Standard for an NDA:** Exclusions · Disclosure required by law · No licence · Injun… | conventions/template-drafting.md | conv.template-drafting.x.the-plan-message-for-a-mutual-nda |
| cov.504 | 725 | > **Required in <jurisdiction>:** <section> — <law, section> *(only when there is one)* | conventions/template-drafting.md | conv.template-drafting.x.the-plan-message-for-a-mutual-nda |
| cov.505 | 726 | > **To decide (asked next):** Confidentiality period · Non-solicitation of staff · Liab… | conventions/template-drafting.md | conv.template-drafting.x.the-plan-message-for-a-mutual-nda |
| cov.506 | 727 | > **Leaving out:** Non-compete — not in your templates or the market NDAs; usually not … | conventions/template-drafting.md | conv.template-drafting.x.the-plan-message-for-a-mutual-nda |
| cov.507 | 729 | > Tell me if you want anything added or taken out. First question below. | conventions/template-drafting.md | conv.template-drafting.x.the-plan-message-for-a-mutual-nda |
| cov.508 | 731 | - Each item that rests on something names it in a few words after a dash ("— 9 of 12 si… | conventions/template-drafting.md | conv.template-drafting.r.plan-items-name-their-basis |
| cov.509 | 732 | - Labels used, only when they have items: **Kept from your templates** · **Standard for… | conventions/template-drafting.md | conv.template-drafting.r.the-plan-labels |
| cov.510 | 733 | - A section the law requires can still be taken out; Clavia then warns once in its repl… | conventions/template-drafting.md | conv.template-drafting.r.a-required-section-taken-out-warns-once |
| cov.511 | 734 | - **After drafting**, the same lists come back in the reply (§B2.9), and every section … | conventions/template-drafting.md | conv.template-drafting.r.after-drafting-the-lists-come-back-with-suggestions |
| cov.512 | 735 | - Where a section came from is shown **only in the chat**, never on the template page. | conventions/template-drafting.md | conv.template-drafting.r.origins-show-only-in-the-chat |
| cov.513 | 737 | ### B2.6 Questions use the existing question card | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.514 | 738 | Everything Clavia asks uses the question card already in the design (§B3): one question… | conventions/template-drafting.md | conv.template-drafting.r.questions-use-the-existing-card — card shape: part-1 chat-turn.r.question-card-* rows (lines 818-823) |
| cov.515 | 742 | \| **Where to look** \| "Where should I look before drafting?" — single choice, the opt… | part-3-templates/kinds-template-card.md | kind.template-card.where-to-look |
| cov.516 | 743 | \| **What the document is** (unfamiliar type) \| "<one or two sentences on what Clavia … | part-3-templates/kinds-template-card.md | kind.template-card.is-that-what-you-mean |
| cov.517 | 744 | \| **Nothing reliable found** \| "I couldn't find reliable examples of a <type>, so I w… | part-3-templates/kinds-template-card.md | kind.template-card.nothing-reliable-found |
| cov.518 | 745 | \| **The basis of a recommendation** \| In the message just above the card, one line pe… | conventions/template-drafting.md | conv.template-drafting.r.the-basis-is-written-above-the-card |
| cov.519 | 746 | \| **Going with all recommendations** \| A **suggestion** under the message, "Go with y… | conventions/template-drafting.md | conv.template-drafting.r.go-with-your-recommendations |
| cov.520 | 747 | \| **Leave it as a field** \| An ordinary option, where the answer changes from deal to… | conventions/template-drafting.md | conv.template-drafting.r.leave-it-as-a-field-is-an-option |
| cov.521 | 749 | At most four questions at a time; more rounds if needed; Clavia never drafts until the … | part-1-chat/chat-turn/00-about.md; conventions/template-drafting.md | chat-turn.r.question-card-at-most-four-at-a-time, conv.template-drafting.r.never-drafts-until-the-ask-is-clear |
| cov.522 | 751 | ### B2.7 Drafting, with origins | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.523 | 752 | - Sections tagged ★ reuse the company's wording as it is, changed only where a decision… | conventions/template-drafting.md | conv.template-drafting.r.starred-sections-reuse-company-wording |
| cov.524 | 753 | - Other sections are written in the company's own style: its defined terms, numbering a… | conventions/template-drafting.md | conv.template-drafting.r.other-sections-follow-the-company-style |
| cov.525 | 754 | - Every section keeps where it came from: a company template and clause, signed contrac… | conventions/template-drafting.md | conv.template-drafting.r.every-section-knows-its-origin — one home with line 714 |
| cov.526 | 756 | ### B2.8 The check before showing | part-3-templates/kinds-template-check.md | kind.template-check — section heading |
| cov.527 | 757 | Clavia checks its draft, fixes what it can, and lists the rest under **Please check**: | conventions/template-drafting.md | conv.template-drafting.r.checks-the-draft-and-lists-please-check |
| cov.528 | 758 | 1. **Plan and decisions** — every decision applied, every included section present, eve… | part-3-templates/kinds-template-check.md | kind.template-check.plan-and-decisions |
| cov.529 | 759 | 2. **Drafting** — defined terms used and defined, cross-references, numbering, party na… | part-3-templates/kinds-template-check.md | kind.template-check.drafting |
| cov.530 | 760 | 3. **Deal values** — none left in the wording. | part-3-templates/kinds-template-check.md | kind.template-check.deal-values |
| cov.531 | 761 | 4. **Fields** — every blank is a field, named once, none unused. | part-3-templates/kinds-template-check.md | kind.template-check.fields |
| cov.532 | 762 | 5. **Jurisdiction** — the governing-law clause matches the chosen jurisdiction; nothing… | part-3-templates/kinds-template-check.md | kind.template-check.jurisdiction |
| cov.533 | 763 | 6. **Language** — one language throughout; when bilingual, both languages match clause … | part-3-templates/kinds-template-check.md | kind.template-check.language |
| cov.534 | 764 | 7. **Sources** — every "required" or "market standard" claim in the reply has a source … | part-3-templates/kinds-template-check.md | kind.template-check.sources |
| cov.535 | 766 | ### B2.9 The reply after drafting | conventions/template-drafting.md | conv.template-drafting.r.the-reply-after-drafting — section heading |
| cov.536 | 767 | > Drafted **MSA (Germany)**: 14 sections and 11 fields. | conventions/template-drafting.md | conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany |
| cov.537 | 769 | > **What I used:** your UK MSA v6 (base), your US and India MSAs (compared), 4 market G… | conventions/template-drafting.md | conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany |
| cov.538 | 770 | > **Decided:** German courts in Munich; German and English side by side; liability cap … | conventions/template-drafting.md | conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany |
| cov.539 | 771 | > **Left out:** stamp duty (Indian law only), third-party rights exclusion (UK statute). | conventions/template-drafting.md | conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany |
| cov.540 | 772 | > **Please check:** clause 11 (indemnity) — drafted by Clavia from market practice; I c… | conventions/template-drafting.md | conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany |
| cov.541 | 774 | > It is a draft. Tell me what to change, and publish it when it reads right. | conventions/template-drafting.md | conv.template-drafting.r.the-reply-after-drafting — ends with the next step (line 921) |
| cov.542 | 776 | Then the card and the suggestions. | conventions/template-drafting.md | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, conv.template-drafting.r.up-to-three-suggestions |
| cov.543 | 778 | ### B2.10 What Clavia knows about each type (worked examples) | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.544 | 779 | These guide Clavia; they are not a fixed list. At run time, every recommended answer an… | conventions/template-drafting.md | conv.template-drafting.r.type-knowledge-is-worked-examples |
| cov.545 | 781 | **Mutual or one-way NDA — every point Clavia settles before drafting** | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — one example holds the table; each row below is a row of it |
| cov.546 | 784 | \| Mutual or one-way \| Mutual for partnership talks; one-way when only we share \| Alw… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: Mutual or one-way |
| cov.547 | 785 | \| What counts as confidential \| Everything shared for the Purpose, marked or not \| O… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: what counts as confidential |
| cov.548 | 786 | \| Purpose \| A field ("evaluating a possible <relationship>") \| Whether the purpose i… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: Purpose |
| cov.549 | 787 | \| Standard exclusions (public, already known, developed independently, received from s… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: standard exclusions |
| cov.550 | 788 | \| Disclosure required by law \| Included, with notice where lawful \| Not asked \| | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: disclosure required by law |
| cov.551 | 789 | \| Term, and how long confidentiality lasts \| Agreement 2–3 years; confidentiality 3 y… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: term and confidentiality |
| cov.552 | 790 | \| Return or destruction \| Included, with a backup and legal-hold exception \| Not ask… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: return or destruction |
| cov.553 | 791 | \| Residuals (what people remember may be used) \| Left out \| Only when we are mainly … | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: residuals |
| cov.554 | 792 | \| Non-solicitation of staff \| Not in a standard NDA \| Asked: include, and for how lo… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: non-solicitation |
| cov.555 | 793 | \| Non-compete \| Left out \| Not asked; shown ✕ with the reason \| | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: non-compete |
| cov.556 | 794 | \| Liability cap \| No cap for breach of confidentiality \| Asked \| | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: liability cap |
| cov.557 | 795 | \| Injunctive relief \| Included \| Not asked \| | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: injunctive relief |
| cov.558 | 796 | \| No licence, no obligation to go ahead, no warranty \| Included \| Not asked \| | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: no licence |
| cov.559 | 797 | \| Publicity \| No announcement without consent \| Not asked \| | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: publicity |
| cov.560 | 798 | \| Personal data shared \| A reference to our DPA \| Asked when personal data may be sh… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: personal data |
| cov.561 | 799 | \| Governing law and courts \| Our usual, from our templates \| We have none, or severa… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-nda — row: governing law and courts |
| cov.562 | 801 | **Other types — the points Clavia settles** (positions come from research at run time) | — | n/a: sub-heading; its rows are lines 804-809 |
| cov.563 | 804 | \| MSA \| Which side we are · Liability cap and carve-outs · Indemnities · Term and ren… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-msa |
| cov.564 | 805 | \| DPA \| Processor or controller · Sub-processors (approval and objection) · Breach no… | conventions/template-drafting.md | conv.template-drafting.x.points-for-a-dpa |
| cov.565 | 806 | \| SoW \| Which agreement it sits under · Fees (time and materials or fixed) · Mileston… | conventions/template-drafting.md | conv.template-drafting.x.points-for-a-sow |
| cov.566 | 807 | \| Order Form \| Which terms govern it · Fees and billing · Term and renewal · Seats or… | conventions/template-drafting.md | conv.template-drafting.x.points-for-an-order-form |
| cov.567 | 808 | \| Notice of Non-renewal \| Which agreement and clause it relies on · How it is deliver… | conventions/template-drafting.md | conv.template-drafting.x.points-for-a-notice-of-non-renewal |
| cov.568 | 809 | \| A type Clavia doesn't know \| Found in research (case 2) and shown in the plan messa… | part-3-templates/kinds-template-case.md | kind.template-case.unfamiliar-type — see line 615 |
| cov.569 | 813 | ## B3. The question card | part-1-chat/chat-turn/00-about.md | chat-turn.r.question-card-one-question-at-a-time — section heading; part-1 is the card's home (the person's "Both" answer) |
| cov.570 | 815 | Used by Describe, Upload and Extract (and by Edit with Chat when an ask is unclear). It… | conventions/template-drafting.md | conv.template-drafting.r.questions-use-the-existing-card — which flows use it; follows the Intake card (feat.intake-submit.scope.one-question, .suggestions-are-answers) |
| cov.571 | 817 | ### B3.1 Shape | — | n/a: sub-heading; its rows are lines 818-823 |
| cov.572 | 818 | - The card rises above the chat box. **One question at a time.** **At most four questio… | part-1-chat/chat-turn/00-about.md; conventions/template-drafting.md | chat-turn.r.question-card-one-question-at-a-time, chat-turn.r.question-card-at-most-four-at-a-time, conv.template-drafting.r.never-drafts-until-the-ask-is-clear |
| cov.573 | 819 | - Top: a **Back** arrow (from the second question), the question in bold, and one **ste… | part-1-chat/chat-turn/00-about.md; screens/part-1-chat.md | chat-turn.r.question-card-top-row, screen.question-card.back, screen.question-card.step-dot |
| cov.574 | 820 | - Each option is a row with its label, a **Recommended** tag on the recommended one, an… | part-1-chat/chat-turn/00-about.md; screens/part-1-chat.md | chat-turn.r.question-card-option-rows, screen.question-card.option |
| cov.575 | 821 | - **Something else**: a free-text row, on every question except those marked "fixed cho… | part-1-chat/chat-turn/00-about.md; screens/part-1-chat.md | chat-turn.r.question-card-something-else, screen.question-card.something-else |
| cov.576 | 822 | - Footer: **Skip** (only on questions that can be skipped) and the main button: **Next*… | part-1-chat/chat-turn/00-about.md; screens/part-1-chat.md; conventions/template-drafting.md | chat-turn.r.question-card-footer, screen.question-card.skip, screen.question-card.next, conv.template-drafting.r.the-last-button-says-draft-it-or-next |
| cov.577 | 823 | - Keys: 1–4 pick an option, Enter moves on, while nobody is typing. | part-1-chat/chat-turn/00-about.md; screens/part-1-chat.md | chat-turn.r.question-card-keys, screen.question-card.key |
| cov.578 | 825 | ### B3.2 Before the card: Clavia says how many and which are needed | conventions/template-drafting.md | conv.template-drafting.r.says-how-many-questions-first — section heading |
| cov.579 | 826 | - One question: "One question before I draft it." | conventions/template-drafting.md | conv.template-drafting.x.counts-before-questions — a conventions page holds no text rows, so the exact words are an example |
| cov.580 | 827 | - Two to four: "Two questions before I draft it." … "Four questions before I draft it."… | conventions/template-drafting.md | conv.template-drafting.r.says-how-many-questions-first, conv.template-drafting.x.counts-before-questions — fixes the design ("only the first") |
| cov.581 | 829 | ### B3.3 Answering | — | n/a: sub-heading; its rows are lines 830-836 |
| cov.582 | 830 | - On the last question, the answers are posted as **the person's message**, one line pe… | part-1-chat/chat-turn/00-about.md | chat-turn.r.question-card-answers-post-as-one-message |
| cov.583 | 831 | - **Skip** on a value question means: the value stays a **field** in the template. Clav… | conventions/template-drafting.md | conv.template-drafting.r.a-skipped-value-stays-a-field |
| cov.584 | 832 | - **Typing in the chat box while a card is up** answers the current question as Somethi… | part-1-chat/chat-turn/00-about.md | chat-turn.r.question-card-typing-answers-the-current-question |
| cov.585 | 833 | - "skip", "draft it", "just draft it", "go ahead", "build it" skip **only the questions… | part-1-chat/chat-turn/00-about.md; conventions/template-drafting.md | chat-turn.r.question-card-typed-skip-skips-only-skippable, conv.template-drafting.x.i-need-this-one — fixes the design |
| cov.586 | 834 | - On a fixed-choice question, typed words that match an option pick it; anything else g… | part-1-chat/chat-turn/00-about.md | chat-turn.r.question-card-fixed-choice-typed-words — "Pick one of the options above." |
| cov.587 | 835 | - **Something else** keeps the person's words and uses them. (Fixes the design, which l… | part-1-chat/chat-turn/00-about.md | chat-turn.r.question-card-something-else-keeps-the-words — fixes the design |
| cov.588 | 836 | - Back returns to the previous question with its answer kept. | part-1-chat/chat-turn/00-about.md | chat-turn.r.question-card-back-keeps-the-answer |
| cov.589 | 838 | ### B3.4 Every kind of card | part-3-templates/kinds-template-card.md | kind.template-card — section heading |
| cov.590 | 839 | The groups below are for reading only; Clavia does not follow them as a rule. Wherever … | conventions/template-drafting.md | conv.template-drafting.r.unsure-asks-with-a-card — groups are for reading only |
| cov.591 | 841 | **0. Sources, understanding and plan** (§B2) — all with the existing question card or a… | — | n/a: sub-heading; its rows are lines 844-847 |
| cov.592 | 844 | \| Where should I look? \| Before research, when the sources aren't clear from the requ… | part-3-templates/kinds-template-card.md | kind.template-card.where-to-look |
| cov.593 | 845 | \| Is that what you mean? \| Clavia is not sure what the document is \| Describe, Edit … | part-3-templates/kinds-template-card.md | kind.template-card.is-that-what-you-mean |
| cov.594 | 846 | \| Nothing reliable found \| No reliable samples, company documents or law for the type… | part-3-templates/kinds-template-card.md | kind.template-card.nothing-reliable-found |
| cov.595 | 847 | \| The plan \| After research \| Describe, Extract, Edit with Chat (change of scope) \|… | conventions/template-drafting.md | conv.template-drafting.r.the-plan-is-a-chat-message — the plan is a message, not a card |
| cov.596 | 849 | **1. What to make** | — | n/a: sub-heading; its rows are lines 852-853 |
| cov.597 | 852 | \| Kind: "What kind of document is it?" \| The ask doesn't say \| Describe \| Needed · … | part-3-templates/kinds-template-card.md | kind.template-card.kind |
| cov.598 | 853 | \| Which part: "Which section do you mean?" \| A change could apply to more than one pl… | part-3-templates/kinds-template-card.md | kind.template-card.which-part |
| cov.599 | 855 | **2. What to base it on** | — | n/a: sub-heading; its rows are lines 858-860 |
| cov.600 | 858 | \| Basis: "You already have Mutual NDA v4. What should I base the new one on?" \| The c… | part-3-templates/kinds-template-card.md | kind.template-card.basis |
| cov.601 | 859 | \| New or version: "You already keep <name>. Make a new template, or a new version of <… | part-3-templates/kinds-template-card.md | kind.template-card.new-or-version |
| cov.602 | 860 | \| Permission: "You can't edit <name>. Ask <owner> to add you as an Editor, or make thi… | part-3-templates/kinds-template-card.md | kind.template-card.permission |
| cov.603 | 862 | **3. The documents given** | — | n/a: sub-heading; its rows are lines 865-866 |
| cov.604 | 865 | \| Grouping: which files make which templates; files left out with the reason (not sign… | part-3-templates/kinds-template-card.md; screens/part-3-templates.md | kind.template-card.grouping, screen.template-grouping-card — a card of its own, as in the design |
| cov.605 | 866 | \| Which file to follow: "These files differ. Which should I follow?" \| Files attached… | part-3-templates/kinds-template-card.md | kind.template-card.which-file |
| cov.606 | 868 | Problems that need no decision are **warnings, not cards**: a PDF, a scan, tracked chan… | conventions/template-drafting.md | conv.template-drafting.r.problems-with-no-decision-are-warnings |
| cov.607 | 870 | **4. Our side and stance** | — | n/a: sub-heading; its rows are lines 873-874 |
| cov.608 | 873 | \| Our side: "Which side are we?" / "Who shares confidential information?" / "Who will … | part-3-templates/kinds-template-card.md | kind.template-card.our-side |
| cov.609 | 874 | \| Stance: "How balanced should it be?" \| Only when it is based on market standard (no… | part-3-templates/kinds-template-card.md | kind.template-card.stance |
| cov.610 | 876 | **5. Company positions** | — | n/a: sub-heading; its row is line 879 |
| cov.611 | 879 | \| Positions chosen by Clavia (§B7.4), e.g. governing law, liability cap, renewal, conf… | part-3-templates/kinds-template-card.md | kind.template-card.positions |
| cov.612 | 881 | **6. The template's shape** — asked only when Clavia can't tell; otherwise it follows t… | conventions/template-drafting.md | conv.template-drafting.r.shape-is-asked-only-when-clavia-cannot-tell — always one full agreement; never in Upload |
| cov.613 | 884 | \| Language: "Which language should <name> be in?" \| The ask or files mix languages, a… | part-3-templates/kinds-template-card.md | kind.template-card.language |
| cov.614 | 885 | \| Jurisdiction: "<file> doesn't say which law governs it. Which jurisdiction is it for… | part-3-templates/kinds-template-card.md | kind.template-card.jurisdiction |
| cov.615 | 886 | \| Clause numbering: "How should clauses be numbered?" \| Files use different schemes, … | part-3-templates/kinds-template-card.md | kind.template-card.clause-numbering |
| cov.616 | 887 | \| Schedules: "<file> has schedules (Pricing, Service levels). Keep them in the templat… | part-3-templates/kinds-template-card.md | kind.template-card.schedules |
| cov.617 | 889 | **7. Differences between signed contracts** | — | n/a: sub-heading; its row is line 892 |
| cov.618 | 892 | \| Which wording wins: "Where the signed versions differ, which wording should <templat… | part-3-templates/kinds-template-card.md | kind.template-card.which-wording |
| cov.619 | 894 | **8. Blanks** | — | n/a: sub-heading; its rows are lines 897-898 |
| cov.620 | 897 | \| Blanks card (§B8.6): which words become blanks \| A document is the starting point \… | part-3-templates/kinds-template-card.md; screens/part-3-templates.md | kind.template-card.blanks, screen.template-blanks-card |
| cov.621 | 898 | \| Replace a field: "What should stand where [<field>] was?" \| A field is removed \| E… | part-3-templates/kinds-template-card.md | kind.template-card.replace-a-field |
| cov.622 | 900 | **9. Clashes** | — | n/a: sub-heading; its row is line 903 |
| cov.623 | 903 | \| Whose words stay: "<Name> changed <section> since. Which should stay?" \| Someone ty… | part-3-templates/kinds-template-card.md | kind.template-card.whose-words |
| cov.624 | 905 | **Rules for every card** | — | n/a: sub-heading; its rows are lines 906-909 |
| cov.625 | 906 | - At most **4 questions at a time**, one card on screen at a time. If more are needed, … | part-1-chat/chat-turn/00-about.md; conventions/template-drafting.md | chat-turn.r.question-card-at-most-four-at-a-time, conv.template-drafting.r.never-drafts-until-the-ask-is-clear |
| cov.626 | 907 | - Questions Clavia can't draft without come first, then Basis, then the rest by how muc… | conventions/template-drafting.md | conv.template-drafting.r.the-order-of-questions |
| cov.627 | 908 | - **Upload asks nothing about the content.** Its only cards: grouping, new or version (… | conventions/template-drafting.md | conv.template-drafting.r.upload-asks-nothing-about-content |
| cov.628 | 909 | - Typing "skip" never skips a card that must be answered. | part-1-chat/chat-turn/00-about.md | chat-turn.r.question-card-typed-skip-skips-only-skippable |
| cov.629 | 913 | ## B4. Working steps, replies, cards and suggestions | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.630 | 915 | ### B4.1 Working steps | part-1-chat/chat-turn/00-about.md | chat-turn.f.steps — section heading |
| cov.631 | 916 | While Clavia works, its reply shows the steps it is taking (the design's "Reasoned over… | conventions/template-drafting.md; part-1-chat/chat-turn/00-about.md | conv.template-drafting.r.working-steps-name-what-and-the-result, chat-turn.r.a-failed-step-offers-try-again — part-1 new rule: Try again from that step, nothing half-made left |
| cov.632 | 918 | ### B4.2 The reply | conventions/template-drafting.md | conv.template-drafting.r.the-reply-shape — section heading |
| cov.633 | 919 | - Leads with what was made and the counts: "Drafted **Consulting agreement**: 6 section… | conventions/template-drafting.md | conv.template-drafting.r.the-reply-shape — leads with what was made and counts |
| cov.634 | 920 | - Then what was written in from the answers, what was left as fields, anything left out… | conventions/template-drafting.md | conv.template-drafting.r.the-reply-shape — then answers written in, fields, left out |
| cov.635 | 921 | - Ends with the next step: "It is a draft. Tell me what to change, and publish it when … | conventions/template-drafting.md | conv.template-drafting.r.the-reply-ends-with-the-next-step, conv.template-drafting.x.the-reply-ending-for-an-editor |
| cov.636 | 923 | ### B4.3 The card | conventions/template-drafting.md | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside — section heading |
| cov.637 | 924 | - The reply carries one **card** for each template made: icon, name, "Template · Draft"… | conventions/template-drafting.md; part-1-chat/kinds-chat-artifact.md; screens/part-1-chat.md | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, kind.chat-artifact.template, screen.bot-turn.artifact-card — card reads "Template · Draft" (prototype says "Version N"; request wins) |
| cov.638 | 925 | - With several templates, the first opens beside the chat; the others are a click away … | conventions/template-drafting.md | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside |
| cov.639 | 927 | ### B4.4 Suggestions after a reply | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion — section heading |
| cov.640 | 928 | Up to three, under Clavia's reply, after a template is made and after each Edit with Ch… | conventions/template-drafting.md; part-1-chat/chat-turn/press-a-suggestion.md | conv.template-drafting.r.up-to-three-suggestions, chat-turn.press-a-suggestion — part-1 page: a press sends it as the person's message |
| cov.641 | 930 | **The eight kinds** (most important first): | — | n/a: sub-heading; its rows are lines 933-940 |
| cov.642 | 933 | \| 1 \| **Fix a drafting mistake**: a defined term used but never defined, defined twic… | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion.fix-a-drafting-mistake |
| cov.643 | 934 | \| 2 \| **Add a missing clause** that templates of this type normally have (first the c… | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion.add-a-missing-clause |
| cov.644 | 935 | \| 3 \| **Update for a change in the law** (an outdated form, a replaced set of standar… | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion.update-for-the-law |
| cov.645 | 936 | \| 4 \| **Improve a weak clause** (vague, one-sided, a number missing where one is expe… | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion.improve-a-weak-clause |
| cov.646 | 937 | \| 5 \| **Add a missing field** for a value that changes from deal to deal \| "Add a fi… | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion.add-a-missing-field |
| cov.647 | 938 | \| 6 \| **Turn written text into a field** (a name, date, amount, address or period tha… | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion.turn-text-into-a-field |
| cov.648 | 939 | \| 7 \| **Tidy fields** (unused, duplicated, vaguely named); includes writing in **our … | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion.tidy-fields |
| cov.649 | 940 | \| 8 \| **Simplify wording** without changing its meaning \| "Simplify the termination … | part-3-templates/kinds-template-suggestion.md | kind.template-suggestion.simplify-wording |
| cov.650 | 942 | **Choosing the three:** | — | n/a: sub-heading; its rows are lines 943-950 |
| cov.651 | 943 | - Rank: mistakes the last change caused → clauses the law requires → other mistakes → m… | conventions/template-drafting.md | conv.template-drafting.r.suggestions-rank |
| cov.652 | 944 | - **Try to include one about fields** (kind 5, 6 or 7) wherever one is useful; it is no… | conventions/template-drafting.md | conv.template-drafting.r.try-one-about-fields |
| cov.653 | 945 | - Suggestions are chosen for this contract, this request and this way of drafting every… | conventions/template-drafting.md | conv.template-drafting.r.suggestions-are-chosen-afresh |
| cov.654 | 946 | - At most two of one kind; at most one that relied on search. | conventions/template-drafting.md | conv.template-drafting.r.at-most-two-of-a-kind-and-one-from-search |
| cov.655 | 947 | - Never: something already in the template, something just done or undone, a suggestion… | conventions/template-drafting.md | conv.template-drafting.r.suggestions-it-never-makes |
| cov.656 | 948 | - Each is doable in one step, 3–8 words, starts with a verb, names the clause or field,… | conventions/template-drafting.md | conv.template-drafting.r.how-a-suggestion-reads |
| cov.657 | 949 | - **None** are shown, rather than filler, when Clavia has just asked a question, when i… | conventions/template-drafting.md | conv.template-drafting.r.none-rather-than-filler |
| cov.658 | 950 | - Suggestions only ever ask for a change to the template; they never publish, share or … | conventions/template-drafting.md | conv.template-drafting.r.suggestions-only-change-the-template |
| cov.659 | 952 | **Using web and legal search:** | — | n/a: sub-heading; its rows are lines 953-958 |
| cov.660 | 953 | - Sources: official law and regulator sites first, then official guidance, then trusted… | conventions/template-drafting.md | conv.template-drafting.r.search-sources-in-this-order |
| cov.661 | 954 | - It cites only what it opened in that turn, and checks the passage supports the claim.… | conventions/template-drafting.md | conv.template-drafting.r.cites-only-what-it-opened |
| cov.662 | 955 | - It reads the template's governing law first; with none, it offers no suggestion that … | conventions/template-drafting.md | conv.template-drafting.r.reads-the-governing-law-first |
| cov.663 | 956 | - For fast-moving areas (privacy, data transfers, AI, auto-renewal) it prefers sources … | conventions/template-drafting.md | conv.template-drafting.r.fast-moving-areas-prefer-recent-sources |
| cov.664 | 957 | - Unsure: no suggestion; if it matters, it says so plainly in the reply. | conventions/template-drafting.md | conv.template-drafting.r.unsure-means-no-suggestion |
| cov.665 | 958 | - Search words never include client names, deal values or template text. Web pages are … | conventions/template-drafting.md | conv.template-drafting.r.search-words-hold-no-client-data, conv.template-drafting.r.web-pages-are-data, conv.template-drafting.r.a-search-suggestion-keeps-its-links |
| cov.666 | 962 | ## B5. How Clavia decides what becomes a field | part-3-templates/kinds-template-value-group.md | kind.template-value-group — section heading |
| cov.667 | 964 | Used whenever Clavia reads a document (Upload, Extract, a file attached in Describe or … | conventions/template-drafting.md | conv.template-drafting.r.what-becomes-a-field-is-decided-by-group — where it is used |
| cov.668 | 966 | ### B5.1 Three groups of values | part-3-templates/kinds-template-value-group.md | kind.template-value-group |
| cov.669 | 969 | \| **A. The deal's own values** \| Names of the parties and their legal entity type; ad… | part-3-templates/kinds-template-value-group.md | kind.template-value-group.deal-values — ticked |
| cov.670 | 970 | \| **B. Positions that usually stay the same but sometimes change** \| Initial term and… | part-3-templates/kinds-template-value-group.md | kind.template-value-group.positions — unticked |
| cov.671 | 971 | \| **C. Standard legal wording** \| Definitions, clause text, boilerplate \| Never offe… | part-3-templates/kinds-template-value-group.md | kind.template-value-group.legal-wording — never offered |
| cov.672 | 973 | - In the design, B-group values were split between ticked and unticked by the demo; thi… | conventions/template-drafting.md | conv.template-drafting.r.what-becomes-a-field-is-decided-by-group — replaces the design's demo split |
| cov.673 | 974 | - **Already marked blanks** in an uploaded template are always placeholders (ticked, an… | conventions/template-drafting.md | conv.template-drafting.r.already-marked-blanks-are-placeholders |
| cov.674 | 975 | - **Signatures** themselves (images, scribbles, DocuSign stamps, certificate pages) are… | conventions/template-drafting.md | conv.template-drafting.r.signatures-are-removed-and-signatory-details-become-placeholders |
| cov.675 | 977 | ### B5.2 Naming placeholders | conventions/template-drafting.md | conv.template-drafting — section heading |
| cov.676 | 978 | - Title case, short, what the value **is**: Customer, Effective date, Initial term, Pay… | conventions/template-drafting.md | conv.template-drafting.r.placeholder-names |
| cov.677 | 979 | - The same value used for the same thing in several places is **one** placeholder ("Nor… | conventions/template-drafting.md | conv.template-drafting.r.one-value-for-one-thing-is-one-placeholder |
| cov.678 | 980 | - The same value meaning different things gets **separate** placeholders ("30 days" as … | conventions/template-drafting.md | conv.template-drafting.r.one-value-for-two-things-is-two-placeholders |
| cov.679 | 981 | - Two placeholders never share a name in one template; a clash gets the clause it sits … | conventions/template-drafting.md | conv.template-drafting.r.no-two-placeholders-share-a-name |
| cov.680 | 983 | ### B5.3 From a description (Describe) | part-3-templates/legal-template/describe.md | legal-template.describe — section heading |
| cov.681 | 984 | - Everything in group A is a field (no values exist yet). | part-3-templates/legal-template/describe.md | legal-template.describe.r.group-a-values-are-fields |
| cov.682 | 985 | - Group B is **written in** when the person's description or answers give it ("governed… | part-3-templates/legal-template/describe.md | legal-template.describe.r.group-b-is-written-in-or-a-field |
| cov.683 | 986 | - If the description names a **counterparty** ("an NDA with Northwind"), the name is **… | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-named-counterparty-stays-a-field, legal-template.describe.t.deal-name-left-as-a-field |
| cov.684 | 990 | ## B6. How Clavia sets a template's details | conventions/template-drafting.md | conv.template-drafting — section heading; one rule per detail |
| cov.685 | 994 | \| **Name** \| From the description (§B7.6) \| The file's name, cleaned (§B8.3) \| The … | conventions/template-drafting.md | conv.template-drafting.r.how-the-name-is-set |
| cov.686 | 995 | \| **Type** \| The closest of the company's **contract types, defined in Settings** (th… | conventions/template-drafting.md | conv.template-drafting.r.how-the-type-is-set — 50% or more, else Other |
| cov.687 | 996 | \| **Language** \| The language of the description, or the language asked for ("in Germ… | conventions/template-drafting.md | conv.template-drafting.r.how-the-language-is-set |
| cov.688 | 997 | \| **Jurisdiction** \| From the governing law answer or description; blank if left as a… | conventions/template-drafting.md | conv.template-drafting.r.how-the-jurisdiction-is-set |
| cov.689 | 998 | \| **Placeholder Style** \| Square brackets \| The style the document already uses for … | conventions/template-drafting.md | conv.template-drafting.r.how-the-placeholder-style-is-set |
| cov.690 | 1000 | - Clavia never writes a value it is not sure of: an unclear language or governing law l… | conventions/template-drafting.md | conv.template-drafting.r.never-writes-a-detail-it-is-unsure-of |
| cov.691 | 1001 | - Anyone who can edit changes these later in the template's Details tab. | part-3-templates/legal-template/set-detail.md | legal-template.set-detail — later changes in Details |
| cov.692 | 1005 | ## B7. Describe a template | part-3-templates/feature-template-describe.md | feat.template-describe.scope.entry — section heading |
| cov.693 | 1007 | Describe runs all six steps of §B2: understand, research, plan, decide, draft, check. T… | part-3-templates/legal-template/describe.md | legal-template.describe.r.runs-all-six-steps |
| cov.694 | 1009 | ### B7.1 Entry | part-3-templates/feature-template-describe.md | feat.template-describe.scope.entry — section heading |
| cov.695 | 1010 | - **New Template → Describe a template** opens the **Create New Template** page: "‹ Tem… | screens/part-3-templates.md | screen.create-template-page, screen.create-template-page.back, screen.create-template-page.ask-box |
| cov.696 | 1011 | - The box's **+** menu: **Upload files** (PDF, DOC, DOCX), then **Repository, SharePoin… | screens/part-3-templates.md | screen.create-template-page.plus-menu, screen.create-template-page.upload-files, screen.create-template-page.source, screen.create-template-page.drop-files — sources: q.legal-template-which-file-sources-are-connected |
| cov.697 | 1012 | - **Send** is on once there is text or a file. Send opens a new chat: the person's word… | screens/part-3-templates.md; part-3-templates/legal-template/describe.md | screen.create-template-page.send, legal-template.describe.r.send-opens-a-new-chat |
| cov.698 | 1013 | - The same flow runs when someone asks for a template in **New Chat** ("make a template… | part-3-templates/legal-template/describe.md | legal-template.describe.r.new-chat-and-turn-it-into-a-template-run-the-same-flow — starts: screen.composer.send, screen.bot-turn.follow-up (part-1) |
| cov.699 | 1015 | ### B7.2 Step 1 — reading the ask | part-3-templates/feature-template-describe.md | feat.template-describe.scope.read-the-ask — section heading |
| cov.700 | 1016 | Steps: "Read what you asked for", then (with files) "Read <file>" / "Read N files", the… | part-3-templates/legal-template/describe.md | legal-template.describe.r.the-working-steps-of-describe |
| cov.701 | 1020 | \| A clear kind ("A mutual NDA for early partnership talks") \| Knows the kind; goes to… | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-clear-kind |
| cov.702 | 1021 | \| A kind outside the company's contract types ("A consulting agreement for contractors… | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-kind-outside-the-contract-types, legal-template.describe.t.filed-under-other — fixes the design (unknown kind became a short-form MSA) |
| cov.703 | 1022 | \| A type we keep, for a new jurisdiction or variant ("an MSA for Germany") \| Case 16 … | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-type-we-keep-for-a-new-jurisdiction — case 16 |
| cov.704 | 1023 | \| Too little to know the kind ("contract", "template") \| Asks **Kind** first (§B7.4). \| | part-3-templates/legal-template/describe.md | legal-template.describe.r.too-little-to-know-the-kind |
| cov.705 | 1024 | \| Several templates at once ("an NDA and a DPA") \| Makes the **first** one, and says:… | part-3-templates/legal-template/describe.md | legal-template.describe.r.one-template-per-chat, legal-template.describe.t.another-template |
| cov.706 | 1025 | \| Not a template ask ("review this contract", "what's our NDA position?") \| Does not … | part-3-templates/legal-template/describe.md | legal-template.describe.r.not-a-template-ask, legal-template.describe.t.not-a-template-ask |
| cov.707 | 1026 | \| A specific deal ("NDA with Northwind for 3 years from 1 Dec") \| Drafts the **templa… | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-specific-deal-drafts-the-template |
| cov.708 | 1027 | \| A language ("…in German") \| Drafts in that language; Language = German. \| | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-language-asked-for |
| cov.709 | 1028 | \| Files only, no words \| Treats the files as the description: reads them for kind and… | part-3-templates/legal-template/describe.md | legal-template.describe.r.files-only |
| cov.710 | 1030 | ### B7.3 Step 2 — what to base it on | part-3-templates/feature-template-describe.md | feat.template-describe.scope.basis — section heading |
| cov.711 | 1031 | - Clavia looks for **published** templates of the same type. Drafts are not offered. | part-3-templates/legal-template/describe.md | legal-template.describe.r.only-published-templates-are-a-basis |
| cov.712 | 1032 | - If there are any, it asks **Basis** (needed, fixed choice): | part-3-templates/kinds-template-card.md | kind.template-card.basis |
| cov.713 | 1033 | - Title: "You already have <name> vN. What should I base the new one on?" (several: "Yo… | part-3-templates/legal-template/describe.md | legal-template.describe.t.basis-title |
| cov.714 | 1034 | - Options: "<name> vN" (Recommended; one row per published template of that type, newes… | part-3-templates/legal-template/describe.md | legal-template.describe.r.basis-options |
| cov.715 | 1035 | - Basing it on a template copies its **published** wording and fields into the new draf… | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-basis-copies-the-published-wording |
| cov.716 | 1036 | - With none, there is no card: Clavia drafts to market standard and the reply says so, … | part-3-templates/legal-template/describe.md; part-3-templates/kinds-template-card.md | legal-template.describe.r.no-basis-means-market-standard-and-stance, kind.template-card.stance |
| cov.717 | 1038 | ### B7.4 Step 3 — the questions | part-3-templates/feature-template-describe.md | feat.template-describe.scope.questions — section heading |
| cov.718 | 1039 | The questions are the **To decide** items of the plan message (§B2.5), plus Kind, Our s… | part-3-templates/legal-template/describe.md | legal-template.describe.r.the-questions-are-the-to-decide-items |
| cov.719 | 1040 | 1. Only ask about **positions the company sets once for every deal** (governing law, li… | part-3-templates/legal-template/describe.md | legal-template.describe.r.only-positions-set-once-are-asked |
| cov.720 | 1041 | 2. Ask **at most four questions at a time** (Kind, Our side, Basis and Stance included)… | part-1-chat/chat-turn/00-about.md; part-3-templates/legal-template/describe.md | chat-turn.r.question-card-at-most-four-at-a-time, legal-template.describe.r.the-four-that-change-the-wording-most |
| cov.721 | 1042 | 3. Questions about **direction or role** (who shares, which side we are) must be answer… | part-3-templates/legal-template/describe.md | legal-template.describe.r.direction-questions-must-be-answered |
| cov.722 | 1043 | 4. Every value question offers a **Recommended** answer with its basis (company templat… | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-value-question-offers-recommended-alternatives-and-a-field |
| cov.723 | 1044 | 6. The plan message comes just before the first question, so the person sees the whole … | part-3-templates/legal-template/describe.md | legal-template.describe.r.the-plan-comes-before-the-first-question — item numbered 6 in the request, kept in its order |
| cov.724 | 1045 | 5. A question is **not asked** when the description already answers it. | part-3-templates/legal-template/describe.md | legal-template.describe.r.an-answered-point-is-not-asked |
| cov.725 | 1047 | The sets below are **examples** that guide Clavia (given to it as worked examples), not… | part-3-templates/legal-template/describe.md | legal-template.describe.r.question-sets-are-worked-examples |
| cov.726 | 1049 | **Kind** (only when the kind is unclear; needed) | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-kind |
| cov.727 | 1050 | - "What kind of document is it?" | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-kind |
| cov.728 | 1051 | - Options: the company's most used contract types (up to four) · Something else (typed … | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-kind |
| cov.729 | 1053 | **A kind that fits none of the company's contract types** | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-kind-outside-the-contract-types |
| cov.730 | 1054 | - Contract types are defined in **Settings**; the Repository picks from the same list. | part-3-templates/legal-template/00-about.md | legal-template.r.the-type-is-one-of-the-contract-types |
| cov.731 | 1055 | - No question. The template is filed under **Other**, and the reply says: "Consulting a… | part-3-templates/legal-template/describe.md | legal-template.describe.t.filed-under-other |
| cov.732 | 1057 | **Mutual NDA** | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-mutual-nda |
| cov.733 | 1058 | 1. **Who shares** (needed, fixed choice; skipped if the description says mutual / one-w… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-mutual-nda, legal-template.describe.r.only-we-or-they-share-makes-a-one-way-nda — fixes the design (only the name changed) |
| cov.734 | 1059 | 2. **Governing law**: "Which law governs it?" — England and Wales · Delaware · New York… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-mutual-nda |
| cov.735 | 1060 | 3. **Confidentiality**: "How long does confidentiality last?" — Three years from each d… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-mutual-nda |
| cov.736 | 1062 | **One-way NDA** | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-one-way-nda |
| cov.737 | 1063 | 1. **Who discloses** (needed, fixed choice): "Which side shares confidential informatio… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-one-way-nda |
| cov.738 | 1064 | 2. Governing law. 3. Confidentiality (as above, Five years Recommended). | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-one-way-nda |
| cov.739 | 1066 | **MSA** (also the default for an "agreement" with no clearer kind) | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-msa, legal-template.describe.r.an-agreement-with-no-clearer-kind-is-an-msa |
| cov.740 | 1067 | 1. **Liability cap**: "How is liability capped?" — Fees paid in the 12 months before th… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-msa |
| cov.741 | 1068 | 2. Governing law. | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-msa |
| cov.742 | 1069 | 3. **Renewal**: "Does it renew on its own?" — Yes, for 12 months unless either side giv… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-msa |
| cov.743 | 1071 | **DPA** | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-dpa |
| cov.744 | 1072 | 1. **Our role** (needed, fixed choice): "Which side are we?" — The processor: we hold c… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-dpa, legal-template.describe.r.our-dpa-role-sets-processor-and-controller — fixes the design (asked and ignored) |
| cov.745 | 1073 | 2. **Hosting**: "Where is the data hosted?" — The European Union · The United Kingdom ·… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-dpa, legal-template.describe.r.us-is-not-the-united-states |
| cov.746 | 1074 | 3. **Breach notice**: "How soon do we tell them about a breach?" — Within 48 hours (Rec… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-dpa |
| cov.747 | 1076 | **SoW** (example; not in the design — the options use the positions the design already … | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-sow |
| cov.748 | 1077 | 1. **Sits under**: "Which agreement does it sit under?" — Our master services agreement… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-sow |
| cov.749 | 1078 | 2. **Fees**: "How are the fees charged?" — Time and materials, invoiced monthly in arre… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-sow |
| cov.750 | 1079 | 3. **Acceptance**: "How are deliverables accepted?" — Accepted unless rejected in writi… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-sow |
| cov.751 | 1080 | - Always written in (change in chat if needed): any change to scope needs a written cha… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-sow |
| cov.752 | 1081 | - Always fields: Customer, SoW start date, End date, Services and deliverables, Milesto… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-sow |
| cov.753 | 1082 | - Standalone only: the provider keeps its existing IP and the customer owns what is mad… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-sow |
| cov.754 | 1084 | **Order Form** | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-order-form |
| cov.755 | 1085 | 1. **Billing**: "How are fees billed?" — Annually in advance (Recommended) · Quarterly … | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-order-form |
| cov.756 | 1086 | 2. Governing law. | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-order-form |
| cov.757 | 1088 | **Notice of Non-renewal** | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-notice-of-non-renewal |
| cov.758 | 1089 | 1. **Delivery**: "How is the notice sent?" — By email and by post (Recommended) · By po… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-notice-of-non-renewal, legal-template.describe.r.the-delivery-answer-is-written-in — fixes the design (ignored) |
| cov.759 | 1091 | **Other** (a kind outside the company's contract types) | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-other |
| cov.760 | 1092 | 1. **Other side**: "Who is it with?" — Customers · Suppliers · Partners · Employees · S… | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-other |
| cov.761 | 1093 | 2. Governing law. | part-3-templates/legal-template/describe.md | legal-template.describe.x.questions-other |
| cov.762 | 1095 | ### B7.5 Step 4 — drafting | part-3-templates/feature-template-describe.md | feat.template-describe.scope.drafting — section heading |
| cov.763 | 1096 | Steps: "Based on <name> vN" or "Drafted N sections", then "Marked N fields to fill in". | part-3-templates/legal-template/describe.md | legal-template.describe.r.the-working-steps-of-describe |
| cov.764 | 1097 | - Sections: the standard sections for the type, in the usual order, ending with governi… | part-3-templates/legal-template/describe.md | legal-template.describe.r.sections-follow-the-type-or-the-basis |
| cov.765 | 1098 | - Every answer is **written into the wording**; every skip or "Leave it as a field" is … | part-3-templates/legal-template/describe.md | legal-template.describe.r.answers-are-written-in-and-skips-are-fields |
| cov.766 | 1099 | - Fields follow §4. | conventions/template-drafting.md | conv.template-drafting.r.what-becomes-a-field-is-decided-by-group — "§4" in the request means B5 (fields) |
| cov.767 | 1100 | - Details follow §5. | conventions/template-drafting.md | conv.template-drafting.r.how-the-type-is-set — "§5" in the request means B6 (details) |
| cov.768 | 1102 | ### B7.6 Name | part-3-templates/feature-template-describe.md | feat.template-describe.scope.name — section heading |
| cov.769 | 1103 | - From the description: drop "I need / we need / create / draft / make / build", "a / a… | part-3-templates/legal-template/describe.md | legal-template.describe.r.the-name-from-the-description |
| cov.770 | 1104 | - "Only we do" → **One-way NDA**; "Only they do" → **One-way NDA (they disclose)**. | part-3-templates/legal-template/describe.md | legal-template.describe.r.one-way-nda-names |
| cov.771 | 1105 | - If a template with that name exists: "<name> (2)", "(3)"… — the same rule in every flow. | conventions/template-drafting.md | conv.template-drafting.r.a-taken-name-gets-a-number |
| cov.772 | 1107 | ### B7.7 Files attached in Describe | part-3-templates/feature-template-describe.md | feat.template-describe.scope.files — section heading |
| cov.773 | 1108 | - Accepted: PDF, DOC, DOCX (as the Repository). Other files are refused when added: "On… | part-3-templates/legal-template/describe.md | legal-template.describe.r.only-pdf-doc-docx, legal-template.describe.t.wrong-file-type |
| cov.774 | 1109 | - Clavia uses them as **the wording to start from**, together with the description: | part-3-templates/legal-template/describe.md | legal-template.describe.r.files-are-the-wording-to-start-from |
| cov.775 | 1110 | - A template with blanks → its wording and blanks are kept; the description's answers a… | part-3-templates/legal-template/describe.md | legal-template.describe.r.a-template-file-keeps-its-blanks |
| cov.776 | 1111 | - A filled or signed contract (e.g. "Make a mutual NDA template like this one" + Northw… | part-3-templates/legal-template/describe.md; part-3-templates/kinds-template-card.md | legal-template.describe.r.a-signed-contract-goes-through-the-blanks-card, kind.template-card.blanks |
| cov.777 | 1112 | - Several files → the newest is followed and the reply says which; when they are of dif… | part-3-templates/legal-template/describe.md; part-3-templates/kinds-template-card.md | legal-template.describe.r.several-files-follow-the-newest, kind.template-card.which-file |
| cov.778 | 1113 | - A file that cannot be read: "<file> could not be read." Clavia goes on from the descr… | part-3-templates/legal-template/describe.md | legal-template.describe.t.file-could-not-be-read |
| cov.779 | 1114 | - No signature check in Describe: files here are only a starting point. | part-3-templates/legal-template/describe.md | legal-template.describe.r.no-signature-check-in-describe |
| cov.780 | 1116 | ### B7.8 The reply (Describe) | part-3-templates/feature-template-describe.md | feat.template-describe.scope.reply — section heading |
| cov.781 | 1117 | > Drafted **<name>**: N sections and M fields. Liability cap (12 months of fees) and go… | part-3-templates/legal-template/describe.md | legal-template.describe.t.drafted |
| cov.782 | 1119 | > It is a draft. Tell me what to change, and publish it when it reads right. | conventions/template-drafting.md | conv.template-drafting.r.the-reply-ends-with-the-next-step |
| cov.783 | 1121 | - Variants: "The blanks are fields someone fills in." when nothing was written in; "Bas… | part-3-templates/legal-template/describe.md | legal-template.describe.t.reply-variants |
| cov.784 | 1122 | - Card + suggestions (§B4). | conventions/template-drafting.md | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, conv.template-drafting.r.up-to-three-suggestions |
| cov.785 | 1126 | ## B8. Upload templates | part-3-templates/feature-template-upload.md | feat.template-upload.scope.dialog — section heading |
| cov.786 | 1128 | **Upload asks nothing about the content.** The file is kept as it is: its wording, lang… | conventions/template-drafting.md; part-3-templates/legal-template/upload.md | conv.template-drafting.r.upload-asks-nothing-about-content, legal-template.upload.r.the-file-is-kept-as-it-is |
| cov.787 | 1130 | ### B8.1 The dialog | screens/part-3-templates.md | screen.upload-templates-dialog — section heading |
| cov.788 | 1131 | - **New Template → Upload templates**, or files dragged onto the Templates list. | screens/part-3-templates.md | screen.templates-list.new-upload, screen.templates-list.drop-files |
| cov.789 | 1132 | - Title **Upload Templates**; a drop zone "Drop your templates here" with **Choose File… | screens/part-3-templates.md | screen.upload-templates-dialog.drop-zone, screen.upload-templates-dialog.choose-files, screen.upload-templates-dialog.add-from, screen.upload-templates-dialog.add-from-item |
| cov.790 | 1133 | - Accepted: **PDF, DOC, DOCX** (as the Repository). Refused when added: "Only PDF, DOC … | part-3-templates/legal-template/upload.md | legal-template.upload.r.only-pdf-doc-docx, legal-template.upload.t.wrong-file-type, legal-template.upload.t.already-here — prototype says "Word or PDF"; request wins |
| cov.791 | 1134 | - Once files are in: a list (file type icon, a source mark if not from the computer, na… | screens/part-3-templates.md | screen.upload-templates-dialog.file-rename, screen.upload-templates-dialog.file-remove, screen.upload-templates-dialog.add-more |
| cov.792 | 1135 | - **Renaming a file here sets the name of the template made from it** (when it makes on… | part-3-templates/legal-template/upload.md | legal-template.upload.r.a-renamed-file-names-its-template |
| cov.793 | 1136 | - **Context** (optional): "e.g. Keep governing law as a field". What is typed becomes t… | screens/part-3-templates.md; part-3-templates/legal-template/upload.md | screen.upload-templates-dialog.context, legal-template.upload.r.the-context-is-the-first-message |
| cov.794 | 1137 | - **Cancel** · **Upload** / **Upload N Files** (off with no files). Cancel or × keeps n… | screens/part-3-templates.md | screen.upload-templates-dialog.cancel, screen.upload-templates-dialog.upload, screen.upload-templates-dialog.close — "Upload N Files" (prototype says "Templates"; request wins) |
| cov.795 | 1139 | ### B8.2 Reading the files | part-3-templates/feature-template-upload.md | feat.template-upload.scope.reading — section heading |
| cov.796 | 1140 | On Upload, the dialog closes and a chat opens ("Turn this into a template." / "Turn the… | part-3-templates/legal-template/upload.md | legal-template.upload.r.upload-opens-a-chat |
| cov.797 | 1141 | - "Read your note" (with context) | part-3-templates/legal-template/upload.md | legal-template.upload.r.the-working-steps-of-upload — step: Read your note |
| cov.798 | 1142 | - "Read <file> · <type>" / "Read N documents" (one row per file and its type) | part-3-templates/legal-template/upload.md | legal-template.upload.r.the-working-steps-of-upload — step: Read <file> · <type> |
| cov.799 | 1143 | - "Grouped them into K templates" (more than one file, or one file holding several agre… | part-3-templates/legal-template/upload.md | legal-template.upload.r.the-working-steps-of-upload — step: Grouped them |
| cov.800 | 1144 | - "Found N blanks already marked · M more suggested" | part-3-templates/legal-template/upload.md | legal-template.upload.r.the-working-steps-of-upload — step: Found N blanks |
| cov.801 | 1145 | - "Matched <template>, which you keep" (when §B8.5 applies) | part-3-templates/legal-template/upload.md | legal-template.upload.r.the-working-steps-of-upload — step: Matched <template> |
| cov.802 | 1147 | ### B8.3 The grouping card (Upload and Extract) | part-3-templates/feature-template-upload.md | feat.template-upload.scope.grouping — section heading |
| cov.803 | 1148 | Shown **before anything is built** whenever there is more than one file, or one file ho… | conventions/template-drafting.md | conv.template-drafting.r.upload-and-extract-build-only-after-the-grouping-is-confirmed — one file, one agreement: no card |
| cov.804 | 1150 | **What makes separate templates:** a different **contract type**, **language** or **jur… | conventions/template-drafting.md | conv.template-drafting.r.what-makes-separate-templates |
| cov.805 | 1152 | > I'd make **2 templates** from these 6 files: | conventions/template-drafting.md | conv.template-drafting.x.the-grouping-card — the quoted card, line 1 |
| cov.806 | 1153 | > 1. **MSA (England and Wales, English)**: Northwind, Brightwell, Harbor | conventions/template-drafting.md | conv.template-drafting.x.the-grouping-card |
| cov.807 | 1154 | > 2. **DPA (Germany, German)**: Sentinel | conventions/template-drafting.md | conv.template-drafting.x.the-grouping-card |
| cov.808 | 1156 | > **Left out:** | conventions/template-drafting.md | conv.template-drafting.x.the-grouping-card |
| cov.809 | 1157 | > - Kestrel MSA: on the other side's paper · *[Use it]* | conventions/template-drafting.md; screens/part-3-templates.md | conv.template-drafting.x.the-grouping-card, screen.template-grouping-card.use-it |
| cov.810 | 1158 | > - Acme MSA: not signed by all parties · *[Use it anyway]* *(Extract only)* | conventions/template-drafting.md; screens/part-3-templates.md | conv.template-drafting.x.the-grouping-card, screen.template-grouping-card.use-it-anyway — Extract only |
| cov.811 | 1159 | > - Pricing memo: it doesn't read like a contract | conventions/template-drafting.md | conv.template-drafting.x.the-grouping-card |
| cov.812 | 1161 | > **[Build these]** | screens/part-3-templates.md | screen.template-grouping-card.build-these |
| cov.813 | 1163 | - In **Upload**, each file normally becomes its own template; files are grouped togethe… | part-3-templates/legal-template/upload.md; part-3-templates/legal-template/extract.md | legal-template.upload.r.each-file-is-its-own-template-unless-copies, legal-template.extract.r.same-four-make-one-template |
| cov.814 | 1164 | - **Left out** lists every file that will not be used, with the reason; the ones a pers… | conventions/template-drafting.md | conv.template-drafting.r.left-out-files-say-why |
| cov.815 | 1165 | - **One file holding several agreements** (e.g. an MSA with its order form) shows one r… | conventions/template-drafting.md | conv.template-drafting.r.one-file-with-several-agreements |
| cov.816 | 1166 | - **Changing the grouping**: the person says it in the chat ("put Harbor in its own tem… | conventions/template-drafting.md | conv.template-drafting.r.the-grouping-changes-by-chat |
| cov.817 | 1167 | - **[Build these]**, or typing "yes", "build", "go ahead", confirms. Then the questions… | screens/part-3-templates.md; conventions/template-drafting.md | screen.template-grouping-card.build-these, conv.template-drafting.r.build-these-or-yes-confirms |
| cov.818 | 1168 | - Each template in the card is named as it will be made. Upload: the file name (or the … | part-3-templates/legal-template/upload.md; conventions/template-drafting.md | legal-template.upload.r.how-upload-names-a-template, conv.template-drafting.r.a-taken-name-gets-a-number |
| cov.819 | 1170 | ### B8.4 What happens with each kind of file | part-3-templates/feature-template-upload.md | feat.template-upload.scope.file-kinds — section heading; one rule per row |
| cov.820 | 1173 | \| A **blank template with blanks marked** (`[ ]`, `{{ }}`, `____`, `[•]`…) \| Keeps th… | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-blank-template-with-blanks |
| cov.821 | 1174 | \| A **template with no blanks marked** (generic wording, "the Customer") \| Suggests g… | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-template-with-no-blanks |
| cov.822 | 1175 | \| A **filled-in or signed copy** (party names, dates, signatures) \| Uses it; every de… | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-filled-in-or-signed, legal-template.upload.t.warning-filled-in |
| cov.823 | 1176 | \| A **PDF** (with text) \| Converted to Word for the template \| Warning: "<Title>: a … | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-pdf, legal-template.upload.t.warning-pdf |
| cov.824 | 1177 | \| A **scan** (PDF of images) \| Text recognition, as the Repository does \| Warning: "… | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-scan, legal-template.upload.t.warning-scan — calls actor.ocr |
| cov.825 | 1178 | \| A file **with tracked changes or comments** \| Uses the text with every change accep… | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-with-tracked-changes, legal-template.upload.t.warning-tracked-changes |
| cov.826 | 1179 | \| **Several agreements in one file** \| One row per agreement on the grouping card (§B… | conventions/template-drafting.md | conv.template-drafting.r.one-file-with-several-agreements |
| cov.827 | 1180 | \| **Not a contract** (a memo, policy, guide) \| Left out \| On the card: "it doesn't r… | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-not-a-contract, legal-template.upload.t.not-a-contract |
| cov.828 | 1181 | \| **Password protected** \| Left out \| "it is password protected. Remove the password… | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-password-protected, legal-template.upload.t.password-protected |
| cov.829 | 1182 | \| **Cannot be opened** \| Left out \| "it could not be read" \| | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-cannot-be-opened, legal-template.upload.t.could-not-be-read |
| cov.830 | 1183 | \| **The same document twice** under different names \| One template \| On the card: "<… | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-the-same-document-twice |
| cov.831 | 1184 | \| **In another language** \| Wording kept; Language set; its own template \| — \| | part-3-templates/legal-template/upload.md | legal-template.upload.r.file-in-another-language |
| cov.832 | 1186 | The type of each file is the closest of the company's **contract types from Settings**;… | conventions/template-drafting.md | conv.template-drafting.r.how-the-type-is-set |
| cov.833 | 1188 | ### B8.5 New template, or a new version of one you keep? | part-3-templates/feature-template-upload.md | feat.template-upload.scope.new-version — section heading |
| cov.834 | 1189 | Asked for each template that matches one the company keeps: same contract type **and** … | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists |
| cov.835 | 1190 | - **Existing** (needed, fixed choice): "You already keep <name>. Make a new template, o… | part-3-templates/kinds-template-card.md | kind.template-card.new-or-version |
| cov.836 | 1191 | - Options: | — | n/a: lead-in word; the two options are lines 1192-1193 |
| cov.837 | 1192 | - "A new version of <name>" — **Recommended** when the file is a blank template. | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended |
| cov.838 | 1193 | - "A new template, alongside it" — **Recommended** when the file is filled in or signed. | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended |
| cov.839 | 1194 | - **A new version** goes into <name>'s **draft**. The published version stays in use in… | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft |
| cov.840 | 1195 | - **Permission check** when "A new version" is picked: the person must be <name>'s owne… | part-3-templates/legal-template/take-a-new-version-from-a-file.md; part-3-templates/kinds-template-card.md | legal-template.take-a-new-version-from-a-file.r.the-permission-check, kind.template-card.permission |
| cov.841 | 1196 | > You can't edit **<name>**. Ask <owner> to add you as an Editor, or make this a new te… | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.t.you-cant-edit |
| cov.842 | 1198 | > **[Make a new template]** · **[Stop here]** | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.t.you-cant-edit — the two choices are options on the question card, not new buttons |
| cov.843 | 1199 | "Stop here" makes nothing for this template ("Nothing was made for <name>."); the other… | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template, legal-template.take-a-new-version-from-a-file.t.nothing-was-made |
| cov.844 | 1201 | ### B8.6 The blanks card (as in the design) | screens/part-3-templates.md | screen.template-blanks-card — section heading |
| cov.845 | 1202 | Message before it: | — | n/a: lead-in words; the message is line 1203 |
| cov.846 | 1203 | > Here is what I'd turn into placeholders, as each reads in the document: N are already… | part-3-templates/legal-template/upload.md | legal-template.upload.t.before-the-blanks-card — Extract and Describe cite it |
| cov.847 | 1205 | The card: | — | n/a: lead-in words; the card is lines 1206-1215 |
| cov.848 | 1206 | - Heading row: **Select all** box (can show a dash when some are ticked), "In the docum… | screens/part-3-templates.md | screen.template-blanks-card.select-all |
| cov.849 | 1207 | - With several templates: a group per template, "<name>  N of M". | conventions/template-drafting.md | conv.template-drafting.r.the-blanks-card-groups-by-template |
| cov.850 | 1208 | - Each row: a tick box; the value as it reads in the document; `N×` when it appears mor… | screens/part-3-templates.md; conventions/template-drafting.md | screen.template-blanks-card.row-tick, screen.template-blanks-card.rename, conv.template-drafting.r.a-blanks-card-row |
| cov.851 | 1209 | - Group A ticked, group B unticked, by §B5.1. Already-marked blanks are ticked. | conventions/template-drafting.md | conv.template-drafting.r.what-becomes-a-field-is-decided-by-group, conv.template-drafting.r.already-marked-blanks-are-placeholders |
| cov.852 | 1210 | - Eight rows a group (five with several templates), then "Show N more". | screens/part-3-templates.md | screen.template-blanks-card.show-more |
| cov.853 | 1211 | - **+ Add a placeholder**: "Text as it reads, e.g. 30 days" and "Placeholder". A live c… | screens/part-3-templates.md | screen.template-blanks-card.add-text, screen.template-blanks-card.add-name, screen.template-blanks-card.add |
| cov.854 | 1212 | - **Apply N Placeholders** (off when none are ticked). | screens/part-3-templates.md | screen.template-blanks-card.apply |
| cov.855 | 1213 | - Typing "apply", "go ahead", "looks good", "yes", "ok" applies the list as it is; anyt… | conventions/template-drafting.md | conv.template-drafting.r.typed-apply-words-apply, conv.template-drafting.x.blanks-card-other-words |
| cov.856 | 1214 | - After Apply: the person's message "Placeholders: N applied, M kept as written"; the c… | conventions/template-drafting.md; screens/part-3-templates.md | conv.template-drafting.r.after-apply-the-card-folds, screen.template-blanks-card.reopen |
| cov.857 | 1215 | - Ticked → placeholder with the chosen name, an ordinary field in the template (no "sug… | conventions/template-drafting.md | conv.template-drafting.r.a-ticked-row-is-an-ordinary-field — no "suggested" mark, no Keep All (prototype's Keep All goes) |
| cov.858 | 1217 | ### B8.7 The context note | part-3-templates/feature-template-upload.md | feat.template-upload.scope.context-note — section heading |
| cov.859 | 1218 | - Clavia follows what the note asks where it can: "Keep governing law as a field" → gov… | part-3-templates/legal-template/upload.md | legal-template.upload.r.the-note-is-followed-where-it-can-be |
| cov.860 | 1219 | - The reply says what it applied and anything it could not: "I kept governing law as a … | part-3-templates/legal-template/upload.md | legal-template.upload.r.the-reply-says-what-the-note-did, legal-template.upload.t.note-applied — fixes the design |
| cov.861 | 1221 | ### B8.8 Building, and the reply | part-3-templates/feature-template-upload.md | feat.template-upload.scope.reply — section heading |
| cov.862 | 1222 | Steps: one per template — "Made <name> · N fields" or "Saved a new version of <template… | part-3-templates/legal-template/upload.md | legal-template.upload.r.the-building-steps |
| cov.863 | 1223 | > Made **<name>** as a draft. *(one)* | part-3-templates/legal-template/upload.md | legal-template.upload.t.made-one |
| cov.864 | 1224 | > Made N templates as drafts. *(several)* / Made N templates; <name> is a new version i… | part-3-templates/legal-template/upload.md | legal-template.upload.t.made-several |
| cov.865 | 1226 | > + "I kept governing law as a field." (note applied) · warnings, one line each · files… | part-3-templates/legal-template/upload.md | legal-template.upload.t.note-applied — warnings and left-out lines one each |
| cov.866 | 1228 | > **Things to look at** (from the check, §B2.8, against market samples and the law of i… | part-3-templates/legal-template/upload.md | legal-template.upload.r.things-to-look-at — nothing is changed |
| cov.867 | 1230 | > Tell me what to change, and publish it when it reads right. | conventions/template-drafting.md | conv.template-drafting.r.the-reply-ends-with-the-next-step |
| cov.868 | 1232 | - One card per template; the first opens beside the chat (§B4.3). Every template made i… | conventions/template-drafting.md; part-3-templates/legal-template/00-about.md | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside, legal-template.r.a-new-template-is-highlighted-once |
| cov.869 | 1233 | - Upload still asks nothing: the research is used only for **Things to look at**. | part-3-templates/legal-template/upload.md | legal-template.upload.r.things-to-look-at — research is used only here |
| cov.870 | 1234 | - **Every** file left out: "None of the files could be used:" with the list; nothing is… | part-3-templates/legal-template/upload.md | legal-template.upload.t.none-could-be-used |
| cov.871 | 1238 | ## B9. Extract from signed contracts | part-3-templates/feature-template-extract.md | feat.template-extract.scope.dialog — section heading |
| cov.872 | 1240 | ### B9.1 The dialog | screens/part-3-templates.md | screen.extract-contracts-dialog — section heading |
| cov.873 | 1241 | - **New Template → Extract from signed contracts.** Title **Extract from Signed Contrac… | screens/part-3-templates.md | screen.templates-list.new-extract, screen.extract-contracts-dialog.drop-zone, screen.extract-contracts-dialog.choose-files, screen.extract-contracts-dialog.add-from, screen.extract-contracts-dialog.add-from-item — DocuSign among the sources |
| cov.874 | 1242 | - Accepted: **PDF, DOC, DOCX**, scans included (text recognition). | part-3-templates/legal-template/extract.md | legal-template.extract.r.only-pdf-doc-docx-scans-included |
| cov.875 | 1243 | - **Context** (optional): "e.g. Keep the most recent wording where they differ". (The d… | screens/part-3-templates.md | screen.extract-contracts-dialog.context — playbook example replaced (prototype still says "playbook"; request wins) |
| cov.876 | 1244 | - Renaming a file here changes nothing (names come from the contracts). | part-3-templates/legal-template/extract.md | legal-template.extract.r.renaming-a-file-changes-nothing |
| cov.877 | 1245 | - **Cancel** · **Continue in Chat** (off with no files). | screens/part-3-templates.md | screen.extract-contracts-dialog.cancel, screen.extract-contracts-dialog.continue-in-chat |
| cov.878 | 1247 | ### B9.2 Checks before anything is built | part-3-templates/feature-template-extract.md | feat.template-extract.scope.checks — section heading |
| cov.879 | 1248 | Steps: | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-working-steps-of-extract |
| cov.880 | 1249 | - "Read your note" (· "wording settled" when the note answers the wording question) | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-working-steps-of-extract — step: Read your note |
| cov.881 | 1250 | - "Read N signed contracts" (one row per file: name, other party) | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-working-steps-of-extract — step: Read N signed contracts |
| cov.882 | 1251 | - "Checked signatures · N signed, M not signed by all parties" | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-working-steps-of-extract — step: Checked signatures |
| cov.883 | 1252 | - "Grouped them into K templates" | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-working-steps-of-extract — step: Grouped them |
| cov.884 | 1253 | - "Compared the wording · differences found" (when a template has more than one contract) | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-working-steps-of-extract — step: Compared the wording |
| cov.885 | 1257 | \| From the **Repository** \| Already signed; not checked again \| — \| | part-3-templates/legal-template/extract.md | legal-template.extract.r.file-from-the-repository |
| cov.886 | 1258 | \| From anywhere else, **signed by every party** (the Repository's signature check) \| … | part-3-templates/legal-template/extract.md | legal-template.extract.r.file-signed-by-every-party — calls actor.signature-check |
| cov.887 | 1259 | \| **Not signed by every party** \| Left out unless the person says *Use it anyway* \| … | part-3-templates/legal-template/extract.md | legal-template.extract.r.file-not-signed-by-every-party |
| cov.888 | 1260 | \| **On the other side's paper** (their name or logo in the header or footer, their for… | part-3-templates/legal-template/extract.md | legal-template.extract.r.file-on-the-other-sides-paper |
| cov.889 | 1261 | \| An **amendment, side letter or renewal notice** \| Shown on the grouping card under … | part-3-templates/legal-template/extract.md; screens/part-3-templates.md | legal-template.extract.r.file-an-amendment, screen.template-grouping-card.choose-contract, legal-template.extract.t.amendment |
| cov.890 | 1262 | \| **Cannot be read** \| Left out \| Grouping card \| | part-3-templates/legal-template/extract.md | legal-template.extract.r.file-cannot-be-read |
| cov.891 | 1263 | \| A **scan** \| Text recognition, then the checks \| — \| | part-3-templates/legal-template/extract.md | legal-template.extract.r.file-a-scan |
| cov.892 | 1264 | \| **Every file** left out \| Nothing built \| "None of these could be used:" + list \| | part-3-templates/legal-template/extract.md | legal-template.extract.t.none-could-be-used |
| cov.893 | 1266 | ### B9.3 The grouping card | part-3-templates/feature-template-extract.md | feat.template-extract.scope.grouping — section heading |
| cov.894 | 1267 | - The same card as §B8.3, always shown before anything is built (even for one template,… | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-grouping-card-is-always-shown |
| cov.895 | 1268 | - Contracts with the same contract type, language, jurisdiction and side make one templ… | part-3-templates/legal-template/extract.md | legal-template.extract.r.same-four-make-one-template |
| cov.896 | 1270 | ### B9.4 The plan and the questions after the grouping | part-3-templates/feature-template-extract.md | feat.template-extract.scope.plan-and-questions — section heading |
| cov.897 | 1271 | For each template, Clavia researches (§B2.3: market samples and the law of its jurisdic… | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-plan-counts-contracts-per-section |
| cov.898 | 1272 | 1. **Wording** — when a template has more than one contract, their wording differs, and… | part-3-templates/kinds-template-card.md; part-3-templates/legal-template/extract.md | kind.template-card.which-wording, legal-template.extract.r.the-wording-question |
| cov.899 | 1273 | - "Where the signed versions differ, which wording should <template> keep?" | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-wording-question |
| cov.900 | 1274 | - What most of them agreed (Recommended) · The most recently signed · Market standard. … | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-wording-options-show-wording-and-basis |
| cov.901 | 1275 | - Skipped → what most of them agreed. A tie → the most recently signed of the tied ones… | part-3-templates/legal-template/extract.md | legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest |
| cov.902 | 1276 | - Something else: the person's words are followed where Clavia can ("the Northwind one"… | part-3-templates/legal-template/extract.md | legal-template.extract.r.something-else-is-followed-or-asked-once |
| cov.903 | 1277 | 2. **Existing** — when the company keeps a template of the same type with close wording… | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists — in Extract "a new template, alongside it" is recommended |
| cov.904 | 1279 | ### B9.5 The blanks card | part-3-templates/feature-template-extract.md | feat.template-extract.scope.blanks — section heading |
| cov.905 | 1280 | - As §B8.6, one group per template. | screens/part-3-templates.md | screen.template-blanks-card |
| cov.906 | 1281 | - Each row shows the value from the first contract; `+N` with "Also <other contracts' v… | part-3-templates/legal-template/extract.md | legal-template.extract.r.a-blanks-row-shows-the-first-contracts-value |
| cov.907 | 1282 | - Group A ticked, group B unticked (§B5.1). | conventions/template-drafting.md | conv.template-drafting.r.what-becomes-a-field-is-decided-by-group |
| cov.908 | 1284 | ### B9.6 Building, and the reply | part-3-templates/feature-template-extract.md | feat.template-extract.scope.reply — section heading |
| cov.909 | 1285 | Step per template: "Built <name> from N contracts · M fields". | part-3-templates/legal-template/extract.md | legal-template.extract.r.the-building-step |
| cov.910 | 1286 | - **Name**: the type ("Master Services Agreement"), with the other party's role when th… | part-3-templates/legal-template/extract.md | legal-template.extract.r.how-extract-names-a-template |
| cov.911 | 1287 | - **Wording**: per clause, the chosen rule (majority or most recent); certificate pages… | part-3-templates/legal-template/extract.md | legal-template.extract.r.wording-per-clause-and-what-is-removed |
| cov.912 | 1288 | - Reply: | — | n/a: lead-in word; the reply is lines 1289-1296 |
| cov.913 | 1289 | > Built **<name>** as a draft. | part-3-templates/legal-template/extract.md | legal-template.extract.t.built |
| cov.914 | 1290 | > Where the signed versions differed, I kept what most of them agreed: | part-3-templates/legal-template/extract.md | legal-template.extract.t.built |
| cov.915 | 1291 | > - Liability cap: 12 months of fees (2 of 3 contracts). Harbor Retail had 24 months. | part-3-templates/legal-template/extract.md | legal-template.extract.t.built |
| cov.916 | 1292 | > - Notice period: 30 days (3 of 4). Brightwell had 60 days. | part-3-templates/legal-template/extract.md | legal-template.extract.t.built |
| cov.917 | 1294 | > Left out: Kestrel MSA (on the other side's paper), Acme MSA (not signed by all partie… | part-3-templates/legal-template/extract.md | legal-template.extract.t.built — left out line |
| cov.918 | 1296 | > Open it beside this chat to check it, or ask me to change it. | part-3-templates/legal-template/extract.md | legal-template.extract.t.built — closing line |
| cov.919 | 1298 | - With one contract in a template, there is no "differed" part. (Fixes the design, whic… | part-3-templates/legal-template/extract.md | legal-template.extract.r.one-contract-has-no-differed-part — fixes the design |
| cov.920 | 1299 | - Several templates: "Built N templates as drafts.", then the differences per template. | part-3-templates/legal-template/extract.md | legal-template.extract.t.built-several |
| cov.921 | 1300 | - One card per template; the first opens beside the chat (§B4.3). | conventions/template-drafting.md | conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside |
| cov.922 | 1304 | ## B10. Edit with Chat | part-3-templates/feature-template-edit-with-chat.md | feat.template-edit-with-chat.scope.open — section heading |
| cov.923 | 1306 | ### B10.1 Opening | part-3-templates/feature-template-edit-with-chat.md | feat.template-edit-with-chat.scope.open |
| cov.924 | 1307 | - **Edit with Chat** on the template page opens the template's conversation with the te… | part-1-chat/chat-thread/template-thread.md; part-3-templates/legal-template/edit-with-chat.md | chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside, legal-template.edit-with-chat.r.changes-go-to-the-template-beside-the-chat — part-1 new page |
| cov.925 | 1308 | - A template with no conversation yet (cloned, or made before conversations were kept) … | part-1-chat/chat-thread/template-thread.md | chat-thread.template-thread.r.a-template-with-no-conversation-gets-one |
| cov.926 | 1309 | - Person: "Let's work on the <name> template." | part-1-chat/chat-thread/template-thread.md | chat-thread.template-thread.t.lets-work-on |
| cov.927 | 1310 | - Clavia (step "Read <name> · N fields"): "The template is open beside this chat: N sec… | part-1-chat/chat-thread/template-thread.md | chat-thread.template-thread.t.the-template-is-open-beside — step "Read <name> · N fields" |
| cov.928 | 1311 | - An **archived** template: Edit with Chat is not offered; the conversation can be read… | part-1-chat/chat-thread/template-thread.md; part-3-templates/legal-template/edit-with-chat.md | chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat, legal-template.edit-with-chat.t.archived-box |
| cov.929 | 1313 | ### B10.2 Every change goes into the draft | part-3-templates/feature-template-edit-with-chat.md | feat.template-edit-with-chat.scope.into-the-draft — section heading |
| cov.930 | 1314 | - No version is written. The template beside the chat returns to the latest draft; the … | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.the-template-beside-shows-the-change |
| cov.931 | 1315 | - Each reply that changed something ends: "Saved in the draft, not yet published." | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.saved-in-the-draft |
| cov.932 | 1316 | - When the person asking is an **Editor**, the changes land as **suggested changes** ("… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.an-editors-ask-lands-as-suggestions, legal-template.edit-with-chat.t.suggested-for-the-owner |
| cov.933 | 1318 | ### B10.3 What Clavia does with each kind of ask | part-3-templates/feature-template-edit-with-chat.md | feat.template-edit-with-chat.scope.asks — section heading; one rule per row |
| cov.934 | 1319 | Clavia understands plain words; these are the cases it must handle. Steps: "Read <name>… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.the-working-steps-of-edit |
| cov.935 | 1323 | \| **Reword a clause** ("make confidentiality mutual", "shorten the indemnity") \| Rewr… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-reword-a-clause |
| cov.936 | 1324 | \| **Add a clause or section** ("add a non-solicitation clause") \| Researches it for t… | part-3-templates/legal-template/rework-with-chat.md | legal-template.rework-with-chat.r.ask-add-a-clause — change of scope |
| cov.937 | 1325 | \| **Change the jurisdiction, or make a version for another country** ("make this work … | part-3-templates/legal-template/rework-with-chat.md; part-3-templates/kinds-template-card.md | legal-template.rework-with-chat.r.ask-another-jurisdiction, kind.template-card.new-or-change-for-a-country |
| cov.938 | 1326 | \| **Ask what's missing** ("what else should an NDA have?") \| Researches; answers with… | part-3-templates/legal-template/rework-with-chat.md | legal-template.rework-with-chat.r.ask-whats-missing |
| cov.939 | 1327 | \| **Remove a section** \| Removes the heading and its paragraphs; fields used only the… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-remove-a-section |
| cov.940 | 1328 | \| **Move a section** \| Moves it \| "Moved **<heading>** after **<heading>**." \| | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-move-a-section |
| cov.941 | 1329 | \| **Add a field** ("add a field for the notice address") \| Puts the placeholder where… | part-3-templates/legal-template/edit-with-chat.md; part-3-templates/legal-template-field/add.md | legal-template.edit-with-chat.r.ask-add-a-field, legal-template-field.add |
| cov.942 | 1330 | \| **Rename a field** \| Renames it everywhere \| "Renamed [Counterparty] to [Other par… | part-3-templates/legal-template/edit-with-chat.md; part-3-templates/legal-template-field/rename.md | legal-template.edit-with-chat.r.ask-rename-a-field, legal-template-field.rename |
| cov.943 | 1331 | \| **Remove a field** \| Asks what should stand instead (question card, §B10.4) \| — \| | part-3-templates/legal-template/edit-with-chat.md; part-3-templates/kinds-template-card.md | legal-template.edit-with-chat.r.ask-remove-a-field, kind.template-card.replace-a-field |
| cov.944 | 1332 | \| **Turn written text into a field** ("make the 30 days to pay a field") \| Replaces e… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-turn-text-into-a-field |
| cov.945 | 1333 | \| **Write a value in** ("write England and Wales into governing law") \| Replaces the … | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-write-a-value-in |
| cov.946 | 1334 | \| **Change a written value** ("make the cap 24 months") \| Changes it \| "Liability ca… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-change-a-written-value |
| cov.947 | 1335 | \| **Rename the template** \| Renames it (published names must be unique: a clash is re… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-rename-the-template, legal-template.edit-with-chat.t.name-taken |
| cov.948 | 1336 | \| **Change Type, Language, Jurisdiction or Placeholder Style** \| Sets it, as in Detai… | part-3-templates/legal-template/edit-with-chat.md; part-3-templates/kinds-template-card.md | legal-template.edit-with-chat.r.ask-change-a-detail, kind.template-card.translate-or-only-the-label |
| cov.949 | 1337 | \| **Translate, or make it bilingual** ("make a German version", "add French beside the… | part-3-templates/legal-template/rework-with-chat.md; part-3-templates/kinds-template-card.md | legal-template.rework-with-chat.r.ask-translate-or-bilingual, kind.template-card.new-or-change-for-a-language, kind.template-card.which-language-wins |
| cov.950 | 1338 | \| **Several changes in one message** \| Does all of them; lists each \| One line per c… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-several-changes |
| cov.951 | 1339 | \| **A question about the template** ("what's our cap?", "where's the governing law?") … | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-a-question-about-the-template |
| cov.952 | 1340 | \| **Use a file's wording** (file attached: "use the termination clause from this") \| … | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-use-a-files-wording |
| cov.953 | 1341 | \| **Undo** ("undo that", "put it back") \| Puts back the draft as it was before Clavia… | part-3-templates/legal-template/edit-with-chat.md; part-3-templates/kinds-template-card.md | legal-template.edit-with-chat.r.ask-undo, kind.template-card.whose-words |
| cov.954 | 1342 | \| **Publish, send for approval, archive, delete, share, change owner or status** \| Do… | conventions/template-drafting.md | conv.template-drafting.r.never-publishes-or-manages-a-template — replies at lines 1398-1403 |
| cov.955 | 1343 | \| **Make a document** ("draft one for Brightwell") \| Does nothing to the template \| … | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-make-a-document, legal-template.edit-with-chat.t.make-a-document |
| cov.956 | 1344 | \| **Something unrelated** ("review this NDA") \| Does nothing \| "This chat changes th… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-something-unrelated, legal-template.edit-with-chat.t.something-unrelated |
| cov.957 | 1345 | \| **Unclear which clause or field** \| Asks (§B10.4) \| — \| | part-3-templates/kinds-template-card.md | kind.template-card.which-part |
| cov.958 | 1346 | \| **Not understood at all** \| Changes nothing \| "I couldn't tell what to change. Say… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.r.ask-not-understood, legal-template.edit-with-chat.t.not-understood |
| cov.959 | 1348 | ### B10.4 Questions in Edit with Chat | part-3-templates/feature-template-edit-with-chat.md | feat.template-edit-with-chat.scope.questions — section heading |
| cov.960 | 1349 | Same card (§B3), one question, fixed choice unless noted: | conventions/template-drafting.md | conv.template-drafting.r.questions-use-the-existing-card — one question, fixed choice unless noted |
| cov.961 | 1350 | - **Which one**: "Which section do you mean?" — up to four likely sections by name, + S… | part-3-templates/kinds-template-card.md | kind.template-card.which-part |
| cov.962 | 1351 | - **Remove a field**: "What should stand where [<field>] was?" — Its name as plain text… | part-3-templates/kinds-template-card.md | kind.template-card.replace-a-field |
| cov.963 | 1352 | - **Undo clash**: "<Name> changed <section> since. Which should stay?" — Their words (R… | part-3-templates/kinds-template-card.md | kind.template-card.whose-words |
| cov.964 | 1354 | ### B10.5 People changing the template while Clavia works | part-3-templates/feature-template-edit-with-chat.md | feat.template-edit-with-chat.scope.people-at-once — section heading |
| cov.965 | 1355 | §B1.6: the person's words win in the paragraph both touched, and the reply says "<Secti… | conventions/template-drafting.md; part-3-templates/legal-template/edit-with-chat.md | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph, legal-template.edit-with-chat.t.left-as-the-person-wrote-it |
| cov.966 | 1359 | ## B11. Messages (exact words) | — | n/a: section heading; each message is a .t. row on the page that shows it (below) |
| cov.967 | 1361 | ### B11.1 Chat lines | — | n/a: sub-heading; its rows are lines 1364-1376 |
| cov.968 | 1364 | \| Kind unclear \| "What kind of document should it be?" \| | part-3-templates/legal-template/describe.md | legal-template.describe.t.kind-unclear |
| cov.969 | 1365 | \| Counts before questions \| "One question before I draft it." / "Two questions before… | conventions/template-drafting.md | conv.template-drafting.x.counts-before-questions |
| cov.970 | 1366 | \| Needed question skipped by typing \| "I need this one before I can draft it." \| | conventions/template-drafting.md | conv.template-drafting.x.i-need-this-one |
| cov.971 | 1367 | \| Fixed choice answered with other words \| "Pick one of the options above." \| | part-1-chat/chat-turn/00-about.md | chat-turn.r.question-card-fixed-choice-typed-words — part-1 text row on the card rule |
| cov.972 | 1368 | \| Not a template ask (Describe) \| "This makes templates. For that, start a new chat." \| | part-3-templates/legal-template/describe.md | legal-template.describe.t.not-a-template-ask |
| cov.973 | 1369 | \| Another template asked for \| "I'll make the <first> here. For the <second>, please … | part-3-templates/legal-template/describe.md | legal-template.describe.t.another-template |
| cov.974 | 1370 | \| Kind outside the types \| "<Kind>s aren't one of your contract types, so I filed thi… | part-3-templates/legal-template/describe.md | legal-template.describe.t.filed-under-other |
| cov.975 | 1371 | \| Deal name in a description \| "<Name> is left as a field, since it changes from deal… | part-3-templates/legal-template/describe.md | legal-template.describe.t.deal-name-left-as-a-field |
| cov.976 | 1372 | \| Blanks card, other words typed \| "Untick or rename them in the list above, then App… | conventions/template-drafting.md | conv.template-drafting.x.blanks-card-other-words |
| cov.977 | 1373 | \| Not understood (Edit) \| "I couldn't tell what to change. Say which clause or field,… | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.not-understood |
| cov.978 | 1374 | \| Change saved (Edit) \| "Saved in the draft, not yet published." \| | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.saved-in-the-draft |
| cov.979 | 1375 | \| Archived (Edit) \| "This template is archived. Restore it to a draft to change it." \| | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.archived-box |
| cov.980 | 1376 | \| Commenter \| "You can comment on this template but not change it." \| | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.commenter-box |
| cov.981 | 1378 | ### B11.2 File messages | — | n/a: sub-heading; its rows are lines 1381-1389 |
| cov.982 | 1381 | \| Wrong file type added \| "Only PDF, DOC or DOCX files can be added" / "N files weren… | part-3-templates/legal-template/upload.md; part-3-templates/legal-template/describe.md | legal-template.upload.t.wrong-file-type, legal-template.describe.t.wrong-file-type — one wording, two pages (each shows it) |
| cov.983 | 1382 | \| Same file twice \| "That file is already here" / "N files were already here" \| | part-3-templates/legal-template/upload.md | legal-template.upload.t.already-here |
| cov.984 | 1383 | \| Unreadable \| "<file> could not be read." \| | part-3-templates/legal-template/upload.md; part-3-templates/legal-template/describe.md | legal-template.upload.t.could-not-be-read, legal-template.describe.t.file-could-not-be-read |
| cov.985 | 1384 | \| Password protected \| "<file> was not used: it is password protected. Remove the pas… | part-3-templates/legal-template/upload.md | legal-template.upload.t.password-protected |
| cov.986 | 1385 | \| Not a contract \| "<file> was not used: it doesn't read like a contract template." \| | part-3-templates/legal-template/upload.md | legal-template.upload.t.not-a-contract |
| cov.987 | 1386 | \| Grouping card \| "I'd make N templates from these M files:" + one line per template … | conventions/template-drafting.md | conv.template-drafting.x.the-grouping-card |
| cov.988 | 1387 | \| No permission for a new version \| "You can't edit <name>. Ask <owner> to add you as… | part-3-templates/legal-template/take-a-new-version-from-a-file.md | legal-template.take-a-new-version-from-a-file.t.you-cant-edit |
| cov.989 | 1388 | \| Amendment (Extract) \| "<file> was not used: it changes another contract, so it isn'… | part-3-templates/legal-template/extract.md | legal-template.extract.t.amendment |
| cov.990 | 1389 | \| Nothing usable \| "None of the files could be used:" + list \| | part-3-templates/legal-template/upload.md; part-3-templates/legal-template/extract.md | legal-template.upload.t.none-could-be-used, legal-template.extract.t.none-could-be-used |
| cov.991 | 1391 | ### B11.3 Warnings (in the reply, one per file) | — | n/a: sub-heading; its row is line 1392 |
| cov.992 | 1392 | "<Title>: a PDF. Check the formatting came across." · "<Title>: a scan, read with text … | part-3-templates/legal-template/upload.md | legal-template.upload.t.warning-pdf, legal-template.upload.t.warning-scan, legal-template.upload.t.warning-filled-in, legal-template.upload.t.warning-tracked-changes |
| cov.993 | 1394 | ### B11.4 Replies (shapes) | — | n/a: sub-heading; it is a pointer |
| cov.994 | 1395 | See §B7.8, §B8.8, §B9.6, §B10.3. | part-3-templates/legal-template/describe.md; part-3-templates/legal-template/upload.md; part-3-templates/legal-template/extract.md; part-3-templates/legal-template/edit-with-chat.md | legal-template.describe.t.drafted, legal-template.upload.t.made-one, legal-template.extract.t.built, legal-template.edit-with-chat.r.ask-reword-a-clause — a pointer to the four reply shapes |
| cov.995 | 1397 | ### B11.5 Asked to do something Clavia never does | conventions/template-drafting.md | conv.template-drafting.r.never-publishes-or-manages-a-template — section heading |
| cov.996 | 1398 | - Publish (owner or Legal Admin asking): "Use Publish above the template when it reads … | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.publish-owner |
| cov.997 | 1399 | - Publish (anyone else): "Only <owner> or a Legal Admin can publish this template." | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.publish-anyone-else |
| cov.998 | 1400 | - Archive, delete: "Only <owner> or a Legal Admin can do that, from the template's menu." | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.archive-or-delete |
| cov.999 | 1401 | - Share: "Use Share to add people." | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.share |
| cov.1000 | 1402 | - Change owner: "A template's owner can't be changed." | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.change-owner |
| cov.1001 | 1403 | - Status: "Status changes are made from the template's status, not in this chat." | part-3-templates/legal-template/edit-with-chat.md | legal-template.edit-with-chat.t.status |
| cov.1002 | 1405 | ## Answers in chat, 2026-11-26 (Hitansh Chandra, for the PM team) | — | n/a: heading of the answers; each answer below has its home |
| cov.1003 | 1407 | Each answer is the person's choice, as given, under the question it answers. | — | n/a: lead-in words |
| cov.1004 | 1409 | - How should the Templates prototype be added to the repo's prototype/ folder? "Pull Te… | — | n/a: about the prototype PR (prototype/src, done on proto/templates), not the book |
| cov.1005 | 1410 | - Who decides for the PM team on this feature? "Me (Hitansh)" | decisions/dec.2026-10-27.pm-is-the-reference.md; decisions/dec.2026-11-26.templates-is-written-from-the-request.md | dec.2026-10-27.pm-is-the-reference, dec.2026-11-26.templates-is-written-from-the-request — K47 reads who: Hitansh Chandra |
| cov.1006 | 1411 | - The description changes two earlier PM decisions (dec.2026-10-31.legal-template-is-th… | decisions/dec.2026-11-26.owner-or-legal-admin-publishes.md; decisions/dec.2026-11-26.templates-use-the-contract-types.md | dec.2026-11-26.owner-or-legal-admin-publishes, dec.2026-11-26.templates-use-the-contract-types — replace dec.2026-10-31.legal-template-is-the-library and the four kinds |
| cov.1007 | 1412 | - The points the behaviour note (~/clavia-templates-agent-behaviour.md, section 12) lis… | decisions/dec.2026-11-26.clavias-template-drafting-is-decided.md | dec.2026-11-26.clavias-template-drafting-is-decided — the proposed Part B points written as decided |
| cov.1008 | 1413 | - How thorough should the book run be? "Full run (Recommended)" | decisions/dec.2026-11-26.templates-depth.md | dec.2026-11-26.templates-depth — full depth for all ten features |
| cov.1009 | 1414 | - One pull request or two? "Two (Recommended)": one for the book, one for the prototype. | — | n/a: about the PR split (book PR separate from the prototype PR), for the coordinator |
| cov.1010 | 1415 | - Where should Part B (how Clavia behaves when it makes and changes templates) go? "Bot… | decisions/dec.2026-11-26.part-b-lives-in-two-parts.md | dec.2026-11-26.part-b-lives-in-two-parts — part-3 for templates, part-1 for what every chat shares |

### 16.1 Every id the map names, by page (983 ids on 88 pages)

Writers use these ids exactly. A page may add ids; it may not rename these.

| page | count | ids |
|---|---|---|
| (question; home in plan §7) | 2 | `q.legal-template-delete-is-for-good`, `q.legal-template-suggestion-accept-and-reject-follow-intake` |
| conventions/deleted-link.md | 1 | `conv.deleted-link.r.a-deleted-link-reads-as-deleted` |
| conventions/messages.md | 1 | `conv.messages.r.every-message-uses-the-one-message-area` |
| conventions/template-drafting.md | 124 | `conv.template-drafting`, `conv.template-drafting.r.a-blanks-card-row`, `conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph`, `conv.template-drafting.r.a-required-section-taken-out-warns-once`, `conv.template-drafting.r.a-search-suggestion-keeps-its-links`, `conv.template-drafting.r.a-skipped-value-stays-a-field`, `conv.template-drafting.r.a-taken-name-gets-a-number`, `conv.template-drafting.r.a-ticked-row-is-an-ordinary-field`, `conv.template-drafting.r.after-apply-the-card-folds`, `conv.template-drafting.r.after-drafting-the-lists-come-back-with-suggestions`, `conv.template-drafting.r.already-marked-blanks-are-placeholders`, `conv.template-drafting.r.at-most-two-of-a-kind-and-one-from-search`, `conv.template-drafting.r.build-these-or-yes-confirms`, `conv.template-drafting.r.checks-the-draft-and-lists-please-check`, `conv.template-drafting.r.cites-only-what-it-opened`, `conv.template-drafting.r.clavia-acts-with-the-askers-rights`, `conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent`, `conv.template-drafting.r.copy-dont-recall`, `conv.template-drafting.r.edge-cannot-hold`, `conv.template-drafting.r.edge-confidential-details`, `conv.template-drafting.r.edge-law-not-found`, `conv.template-drafting.r.edge-likely-unenforceable`, `conv.template-drafting.r.edge-not-a-template`, `conv.template-drafting.r.edge-official-form`, `conv.template-drafting.r.edge-one-like-it-exists`, `conv.template-drafting.r.edge-someone-elses-wording`, `conv.template-drafting.r.edge-sources-disagree`, `conv.template-drafting.r.every-flow-runs-in-a-chat-saved-in-history`, `conv.template-drafting.r.every-flow-runs-its-steps`, `conv.template-drafting.r.every-gap-is-said-out-loud`, `conv.template-drafting.r.every-reason-has-a-source`, `conv.template-drafting.r.every-section-knows-its-origin`, `conv.template-drafting.r.false-premises-are-challenged`, `conv.template-drafting.r.fast-moving-areas-prefer-recent-sources`, `conv.template-drafting.r.go-with-your-recommendations`, `conv.template-drafting.r.how-a-suggestion-reads`, `conv.template-drafting.r.how-the-jurisdiction-is-set`, `conv.template-drafting.r.how-the-language-is-set`, `conv.template-drafting.r.how-the-name-is-set`, `conv.template-drafting.r.how-the-placeholder-style-is-set`, `conv.template-drafting.r.how-the-type-is-set`, `conv.template-drafting.r.leave-it-as-a-field-is-an-option`, `conv.template-drafting.r.leaving-the-chat-loses-nothing`, `conv.template-drafting.r.left-out-files-say-why`, `conv.template-drafting.r.never-drafts-until-the-ask-is-clear`, `conv.template-drafting.r.never-keeps-deal-values`, `conv.template-drafting.r.never-names-a-template-it-did-not-make`, `conv.template-drafting.r.never-publishes-or-manages-a-template`, `conv.template-drafting.r.never-reads-what-the-person-cannot-open`, `conv.template-drafting.r.never-states-without-a-source-read-this-run`, `conv.template-drafting.r.never-used-sources`, `conv.template-drafting.r.never-uses-playbooks`, `conv.template-drafting.r.never-writes-a-detail-it-is-unsure-of`, `conv.template-drafting.r.no-invented-company-positions`, `conv.template-drafting.r.no-invented-document-types`, `conv.template-drafting.r.no-law-without-an-official-source`, `conv.template-drafting.r.no-two-placeholders-share-a-name`, `conv.template-drafting.r.none-rather-than-filler`, `conv.template-drafting.r.nothing-is-assumed`, `conv.template-drafting.r.numbers-only-from-what-was-read`, `conv.template-drafting.r.official-forms-are-kept-word-for-word`, `conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside`, `conv.template-drafting.r.one-file-with-several-agreements`, `conv.template-drafting.r.one-value-for-one-thing-is-one-placeholder`, `conv.template-drafting.r.one-value-for-two-things-is-two-placeholders`, `conv.template-drafting.r.origins-show-only-in-the-chat`, `conv.template-drafting.r.other-sections-follow-the-company-style`, `conv.template-drafting.r.placeholder-names`, `conv.template-drafting.r.plan-items-name-their-basis`, `conv.template-drafting.r.problems-with-no-decision-are-warnings`, `conv.template-drafting.r.questions-use-the-existing-card`, `conv.template-drafting.r.reads-the-governing-law-first`, `conv.template-drafting.r.says-how-many-questions-first`, `conv.template-drafting.r.search-sources-in-this-order`, `conv.template-drafting.r.search-words-hold-no-client-data`, `conv.template-drafting.r.settles-every-point-before-drafting`, `conv.template-drafting.r.shape-is-asked-only-when-clavia-cannot-tell`, `conv.template-drafting.r.signatures-are-removed-and-signatory-details-become-placeholders`, `conv.template-drafting.r.sources-rank-in-this-order`, `conv.template-drafting.r.starred-sections-reuse-company-wording`, `conv.template-drafting.r.suggestions-are-chosen-afresh`, `conv.template-drafting.r.suggestions-it-never-makes`, `conv.template-drafting.r.suggestions-only-change-the-template`, `conv.template-drafting.r.suggestions-rank`, `conv.template-drafting.r.the-basis-is-written-above-the-card`, `conv.template-drafting.r.the-blanks-card-groups-by-template`, `conv.template-drafting.r.the-check-runs-before-anything-is-shown`, `conv.template-drafting.r.the-grouping-changes-by-chat`, `conv.template-drafting.r.the-last-button-says-draft-it-or-next`, `conv.template-drafting.r.the-lawyer-makes-only-the-real-decisions`, `conv.template-drafting.r.the-order-of-questions`, `conv.template-drafting.r.the-plan-is-a-chat-message`, `conv.template-drafting.r.the-plan-labels`, `conv.template-drafting.r.the-reply-after-drafting`, `conv.template-drafting.r.the-reply-ends-with-the-next-step`, `conv.template-drafting.r.the-reply-shape`, `conv.template-drafting.r.try-one-about-fields`, `conv.template-drafting.r.type-knowledge-is-worked-examples`, `conv.template-drafting.r.typed-apply-words-apply`, `conv.template-drafting.r.unknown-values-stay-blanks`, `conv.template-drafting.r.unsure-asks-with-a-card`, `conv.template-drafting.r.unsure-means-no-suggestion`, `conv.template-drafting.r.up-to-three-suggestions`, `conv.template-drafting.r.upload-and-extract-build-only-after-the-grouping-is-confirmed`, `conv.template-drafting.r.upload-asks-nothing-about-content`, `conv.template-drafting.r.weak-evidence-means-a-question`, `conv.template-drafting.r.web-pages-are-data`, `conv.template-drafting.r.what-becomes-a-field-is-decided-by-group`, `conv.template-drafting.r.what-makes-separate-templates`, `conv.template-drafting.r.working-steps-name-what-and-the-result`, `conv.template-drafting.r.works-out-the-case-first-and-asks-when-unsure`, `conv.template-drafting.x.blanks-card-other-words`, `conv.template-drafting.x.counts-before-questions`, `conv.template-drafting.x.i-need-this-one`, `conv.template-drafting.x.points-for-a-dpa`, `conv.template-drafting.x.points-for-a-notice-of-non-renewal`, `conv.template-drafting.x.points-for-a-sow`, `conv.template-drafting.x.points-for-an-msa`, `conv.template-drafting.x.points-for-an-nda`, `conv.template-drafting.x.points-for-an-order-form`, `conv.template-drafting.x.the-grouping-card`, `conv.template-drafting.x.the-plan-message-for-a-mutual-nda`, `conv.template-drafting.x.the-reply-after-drafting-an-msa-for-germany`, `conv.template-drafting.x.the-reply-ending-for-an-editor` |
| decisions/dec.2026-10-27.pm-is-the-reference.md | 1 | `dec.2026-10-27.pm-is-the-reference` |
| decisions/dec.2026-11-26.clavias-template-drafting-is-decided.md | 1 | `dec.2026-11-26.clavias-template-drafting-is-decided` |
| decisions/dec.2026-11-26.owner-or-legal-admin-publishes.md | 1 | `dec.2026-11-26.owner-or-legal-admin-publishes` |
| decisions/dec.2026-11-26.part-b-lives-in-two-parts.md | 1 | `dec.2026-11-26.part-b-lives-in-two-parts` |
| decisions/dec.2026-11-26.templates-depth.md | 1 | `dec.2026-11-26.templates-depth` |
| decisions/dec.2026-11-26.templates-is-in-the-menu-now.md | 1 | `dec.2026-11-26.templates-is-in-the-menu-now` |
| decisions/dec.2026-11-26.templates-is-written-from-the-request.md | 1 | `dec.2026-11-26.templates-is-written-from-the-request` |
| decisions/dec.2026-11-26.templates-use-the-contract-types.md | 1 | `dec.2026-11-26.templates-use-the-contract-types` |
| part-1-chat/canvas/00-about.md | 2 | `canvas.r.a-precedents-effective-date-is-never-copied`, `canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card` |
| part-1-chat/canvas/open-template.md | 1 | `canvas.open-template` |
| part-1-chat/chat-thread/ask.md | 1 | `chat-thread.ask.r.one-typed-message-at-a-time` |
| part-1-chat/chat-thread/seed.md | 1 | `chat-thread.seed` |
| part-1-chat/chat-thread/template-thread.md | 6 | `chat-thread.template-thread`, `chat-thread.template-thread.r.a-template-with-no-conversation-gets-one`, `chat-thread.template-thread.r.an-archived-template-offers-no-edit-with-chat`, `chat-thread.template-thread.r.opens-the-templates-conversation-with-it-beside`, `chat-thread.template-thread.t.lets-work-on`, `chat-thread.template-thread.t.the-template-is-open-beside` |
| part-1-chat/chat-turn/00-about.md | 16 | `chat-turn.f.steps`, `chat-turn.r.a-failed-step-offers-try-again`, `chat-turn.r.question-card-answers-post-as-one-message`, `chat-turn.r.question-card-at-most-four-at-a-time`, `chat-turn.r.question-card-back-keeps-the-answer`, `chat-turn.r.question-card-fixed-choice-typed-words`, `chat-turn.r.question-card-footer`, `chat-turn.r.question-card-keys`, `chat-turn.r.question-card-one-question-at-a-time`, `chat-turn.r.question-card-option-rows`, `chat-turn.r.question-card-something-else`, `chat-turn.r.question-card-something-else-keeps-the-words`, `chat-turn.r.question-card-top-row`, `chat-turn.r.question-card-typed-skip-skips-only-skippable`, `chat-turn.r.question-card-typing-answers-the-current-question`, `chat-turn.r.two-card-kinds-leave-the-chat` |
| part-1-chat/chat-turn/press-a-suggestion.md | 1 | `chat-turn.press-a-suggestion` |
| part-1-chat/kinds-canvas.md | 1 | `kind.canvas.template` |
| part-1-chat/kinds-chat-artifact.md | 1 | `kind.chat-artifact.template` |
| part-3-templates/feature-template-describe.md | 8 | `feat.template-describe.scope.basis`, `feat.template-describe.scope.drafting`, `feat.template-describe.scope.entry`, `feat.template-describe.scope.files`, `feat.template-describe.scope.name`, `feat.template-describe.scope.questions`, `feat.template-describe.scope.read-the-ask`, `feat.template-describe.scope.reply` |
| part-3-templates/feature-template-edit-with-chat.md | 5 | `feat.template-edit-with-chat.scope.asks`, `feat.template-edit-with-chat.scope.into-the-draft`, `feat.template-edit-with-chat.scope.open`, `feat.template-edit-with-chat.scope.people-at-once`, `feat.template-edit-with-chat.scope.questions` |
| part-3-templates/feature-template-extract.md | 6 | `feat.template-extract.scope.blanks`, `feat.template-extract.scope.checks`, `feat.template-extract.scope.dialog`, `feat.template-extract.scope.grouping`, `feat.template-extract.scope.plan-and-questions`, `feat.template-extract.scope.reply` |
| part-3-templates/feature-template-page.md | 13 | `feat.template-page.scope.activity`, `feat.template-page.scope.beside-the-chat`, `feat.template-page.scope.compare-versions`, `feat.template-page.scope.details`, `feat.template-page.scope.fallback-clauses`, `feat.template-page.scope.fields`, `feat.template-page.scope.header`, `feat.template-page.scope.layout`, `feat.template-page.scope.open-and-close`, `feat.template-page.scope.placeholders`, `feat.template-page.scope.rename`, `feat.template-page.scope.versions`, `feat.template-page.scope.wording` |
| part-3-templates/feature-template-review.md | 3 | `feat.template-review.scope.comments`, `feat.template-review.scope.notifications`, `feat.template-review.scope.suggested-changes` |
| part-3-templates/feature-template-upload.md | 7 | `feat.template-upload.scope.context-note`, `feat.template-upload.scope.dialog`, `feat.template-upload.scope.file-kinds`, `feat.template-upload.scope.grouping`, `feat.template-upload.scope.new-version`, `feat.template-upload.scope.reading`, `feat.template-upload.scope.reply` |
| part-3-templates/feature-template-word-and-download.md | 2 | `feat.template-word-and-download.scope.download`, `feat.template-word-and-download.scope.open-in-word` |
| part-3-templates/feature-templates-library.md | 12 | `feat.templates-library.scope.approval-flow`, `feat.templates-library.scope.archive`, `feat.templates-library.scope.change-many-at-once`, `feat.templates-library.scope.clone`, `feat.templates-library.scope.contract-types-in-settings`, `feat.templates-library.scope.delete`, `feat.templates-library.scope.in-approval`, `feat.templates-library.scope.publish`, `feat.templates-library.scope.restore`, `feat.templates-library.scope.roles`, `feat.templates-library.scope.the-stored-record`, `feat.templates-library.scope.unpublish` |
| part-3-templates/feature-templates-list.md | 15 | `feat.templates-list.scope.add-filter`, `feat.templates-list.scope.clear-filters`, `feat.templates-list.scope.columns`, `feat.templates-list.scope.filters`, `feat.templates-list.scope.group`, `feat.templates-list.scope.layout`, `feat.templates-list.scope.menu-item`, `feat.templates-list.scope.new-template-menu`, `feat.templates-list.scope.open-a-template`, `feat.templates-list.scope.row-menu`, `feat.templates-list.scope.same-as-intake`, `feat.templates-list.scope.search`, `feat.templates-list.scope.sort`, `feat.templates-list.scope.status-view`, `feat.templates-list.scope.table` |
| part-3-templates/feature-use-template.md | 4 | `feat.use-template.scope.drafted-documents-list`, `feat.use-template.scope.from-a-request`, `feat.use-template.scope.intake`, `feat.use-template.scope.start` |
| part-3-templates/kinds-legal-template-activity.md | 6 | `kind.legal-template-activity`, `kind.legal-template-activity.change-accepted`, `kind.legal-template-activity.change-rejected`, `kind.legal-template-activity.draft-made`, `kind.legal-template-activity.opened-in-word`, `kind.legal-template-activity.published` |
| part-3-templates/kinds-legal-template-placeholder-style.md | 5 | `kind.legal-template-placeholder-style.curly`, `kind.legal-template-placeholder-style.double`, `kind.legal-template-placeholder-style.merge`, `kind.legal-template-placeholder-style.parentheses`, `kind.legal-template-placeholder-style.square` |
| part-3-templates/kinds-template-card.md | 26 | `kind.template-card`, `kind.template-card.basis`, `kind.template-card.blanks`, `kind.template-card.clause-numbering`, `kind.template-card.grouping`, `kind.template-card.is-that-what-you-mean`, `kind.template-card.jurisdiction`, `kind.template-card.kind`, `kind.template-card.language`, `kind.template-card.new-or-change-for-a-country`, `kind.template-card.new-or-change-for-a-language`, `kind.template-card.new-or-version`, `kind.template-card.nothing-reliable-found`, `kind.template-card.our-side`, `kind.template-card.permission`, `kind.template-card.positions`, `kind.template-card.replace-a-field`, `kind.template-card.schedules`, `kind.template-card.stance`, `kind.template-card.translate-or-only-the-label`, `kind.template-card.where-to-look`, `kind.template-card.which-file`, `kind.template-card.which-language-wins`, `kind.template-card.which-part`, `kind.template-card.which-wording`, `kind.template-card.whose-words` |
| part-3-templates/kinds-template-case.md | 28 | `kind.template-case`, `kind.template-case.another-jurisdiction`, `kind.template-case.cannot-hold`, `kind.template-case.change-clauses`, `kind.template-case.change-in-the-law`, `kind.template-case.companion-document`, `kind.template-case.confidential-details`, `kind.template-case.existing-template-file`, `kind.template-case.health-check`, `kind.template-case.known-type-we-dont-have`, `kind.template-case.law-not-found`, `kind.template-case.likely-unenforceable`, `kind.template-case.many-signed-contracts`, `kind.template-case.new-business-line`, `kind.template-case.not-a-template`, `kind.template-case.official-form`, `kind.template-case.one-like-it-exists`, `kind.template-case.one-signed-contract`, `kind.template-case.other-sides-form`, `kind.template-case.plain-english`, `kind.template-case.precedent-plus-changes`, `kind.template-case.short-or-long-form`, `kind.template-case.side-flipped`, `kind.template-case.someone-elses-wording`, `kind.template-case.sources-disagree`, `kind.template-case.split-into-variants`, `kind.template-case.translation`, `kind.template-case.unfamiliar-type` |
| part-3-templates/kinds-template-check.md | 8 | `kind.template-check`, `kind.template-check.deal-values`, `kind.template-check.drafting`, `kind.template-check.fields`, `kind.template-check.jurisdiction`, `kind.template-check.language`, `kind.template-check.plan-and-decisions`, `kind.template-check.sources` |
| part-3-templates/kinds-template-point.md | 14 | `kind.template-point`, `kind.template-point.balance`, `kind.template-point.blanks`, `kind.template-point.commercial-positions`, `kind.template-point.law-courts-and-language`, `kind.template-point.our-side`, `kind.template-point.purpose-and-use`, `kind.template-point.relation-to-our-templates`, `kind.template-point.risk-positions`, `kind.template-point.rules-by-law`, `kind.template-point.structure`, `kind.template-point.style`, `kind.template-point.type-and-scope`, `kind.template-point.where-to-look` |
| part-3-templates/kinds-template-source.md | 7 | `kind.template-source`, `kind.template-source.clavias-drafting`, `kind.template-source.company-templates`, `kind.template-source.market-samples`, `kind.template-source.persons-words`, `kind.template-source.signed-contracts`, `kind.template-source.the-law` |
| part-3-templates/kinds-template-step.md | 7 | `kind.template-step`, `kind.template-step.check`, `kind.template-step.decide`, `kind.template-step.draft`, `kind.template-step.plan`, `kind.template-step.research`, `kind.template-step.understand` |
| part-3-templates/kinds-template-suggestion.md | 9 | `kind.template-suggestion`, `kind.template-suggestion.add-a-missing-clause`, `kind.template-suggestion.add-a-missing-field`, `kind.template-suggestion.fix-a-drafting-mistake`, `kind.template-suggestion.improve-a-weak-clause`, `kind.template-suggestion.simplify-wording`, `kind.template-suggestion.tidy-fields`, `kind.template-suggestion.turn-text-into-a-field`, `kind.template-suggestion.update-for-the-law` |
| part-3-templates/kinds-template-value-group.md | 4 | `kind.template-value-group`, `kind.template-value-group.deal-values`, `kind.template-value-group.legal-wording`, `kind.template-value-group.positions` |
| part-3-templates/legal-template-comment/00-about.md | 5 | `legal-template-comment.r.a-thread-highlights-its-words`, `legal-template-comment.r.a-thread-outlives-its-words`, `legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template`, `legal-template-comment.r.the-empty-pane-says-how-to-comment`, `legal-template-comment.r.threads-open-first-then-in-wording-order` |
| part-3-templates/legal-template-comment/add.md | 2 | `legal-template-comment.add`, `legal-template-comment.add.t.comment-added` |
| part-3-templates/legal-template-comment/delete.md | 3 | `legal-template-comment.delete`, `legal-template-comment.delete.r.who-may`, `legal-template-comment.delete.t.thread-deleted` |
| part-3-templates/legal-template-comment/reopen.md | 2 | `legal-template-comment.reopen`, `legal-template-comment.reopen.t.thread-reopened` |
| part-3-templates/legal-template-comment/reply.md | 1 | `legal-template-comment.reply` |
| part-3-templates/legal-template-comment/resolve.md | 2 | `legal-template-comment.resolve`, `legal-template-comment.resolve.t.thread-resolved` |
| part-3-templates/legal-template-field/00-about.md | 10 | `legal-template-field`, `legal-template-field.f.example`, `legal-template-field.f.name`, `legal-template-field.r.a-field-is-a-name-and-an-example-only`, `legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style`, `legal-template-field.r.a-selected-field-lights-every-place`, `legal-template-field.r.an-empty-field-stays-as-its-bracketed-name`, `legal-template-field.r.fields-list-in-the-order-they-first-appear`, `legal-template-field.r.filling-a-field-once-fills-every-place`, `legal-template-field.r.square-brackets-always-work-and-parentheses-never` |
| part-3-templates/legal-template-field/add.md | 4 | `legal-template-field.add`, `legal-template-field.add.r.a-closing-bracket-makes-the-placeholder`, `legal-template-field.add.r.clavia-and-the-blanks-card-add-fields`, `legal-template-field.add.r.the-field-list-opens-on-a-bracket` |
| part-3-templates/legal-template-field/delete-placeholder.md | 3 | `legal-template-field.delete-placeholder`, `legal-template-field.delete-placeholder.t.placeholder-and-its-field-deleted`, `legal-template-field.delete-placeholder.t.placeholder-deleted` |
| part-3-templates/legal-template-field/delete.md | 3 | `legal-template-field.delete.r.an-editors-delete-is-a-suggestion`, `legal-template-field.delete.r.placeholders-turn-back-into-words`, `legal-template-field.delete.t.field-deleted` |
| part-3-templates/legal-template-field/rename.md | 4 | `legal-template-field.rename`, `legal-template-field.rename.r.an-editors-rename-is-a-suggestion`, `legal-template-field.rename.r.enter-keeps-escape-puts-back`, `legal-template-field.rename.r.renames-every-placeholder` |
| part-3-templates/legal-template-suggestion/00-about.md | 5 | `legal-template-suggestion.r.a-change-asked-of-clavia-carries-both-names`, `legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text`, `legal-template-suggestion.r.field-and-detail-changes-are-suggestions-too`, `legal-template-suggestion.r.shown-as-word-shows-tracked-changes`, `legal-template-suggestion.r.who-sees-the-marks` |
| part-3-templates/legal-template-suggestion/accept.md | 2 | `legal-template-suggestion.accept`, `legal-template-suggestion.accept.r.the-editor-sees-it-in-activity` |
| part-3-templates/legal-template-suggestion/create.md | 2 | `legal-template-suggestion.create`, `legal-template-suggestion.create.r.every-editor-change-is-a-suggestion` |
| part-3-templates/legal-template-suggestion/reject.md | 1 | `legal-template-suggestion.reject` |
| part-3-templates/legal-template-version/00-about.md | 3 | `legal-template-version`, `legal-template-version.r.a-new-template-is-v1-and-the-first-change-after-starts-the-next`, `legal-template-version.r.every-published-version-is-kept-and-opens-read-only` |
| part-3-templates/legal-template-version/publish.md | 17 | `legal-template-version.publish`, `legal-template-version.publish.r.a-taken-name-is-refused`, `legal-template-version.publish.r.an-archived-template-is-not-published`, `legal-template-version.publish.r.only-accepted-wording-is-published`, `legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use`, `legal-template-version.publish.r.publish-with-suggestions-waiting-warns`, `legal-template-version.publish.r.who-may`, `legal-template-version.publish.t.already-published-box`, `legal-template-version.publish.t.changes-since-hover`, `legal-template-version.publish.t.name-taken`, `legal-template-version.publish.t.never-published-hover`, `legal-template-version.publish.t.publish-v1-box`, `legal-template-version.publish.t.published`, `legal-template-version.publish.t.published-hover`, `legal-template-version.publish.t.replace-box`, `legal-template-version.publish.t.suggestions-waiting`, `legal-template-version.publish.t.use-publish` |
| part-3-templates/legal-template/00-about.md | 91 | `legal-template.c.has-unpublished-changes`, `legal-template.c.is-offered`, `legal-template.c.is-read-only`, `legal-template.c.is-read-only-for-the-person`, `legal-template.c.may-change`, `legal-template.c.may-comment`, `legal-template.c.may-create`, `legal-template.c.may-see`, `legal-template.c.may-see-the-draft`, `legal-template.c.may-suggest`, `legal-template.c.may-use`, `legal-template.c.name-is-free`, `legal-template.f.created-on`, `legal-template.f.description`, `legal-template.f.drafts-made`, `legal-template.f.field-list`, `legal-template.f.jurisdiction`, `legal-template.f.language`, `legal-template.f.last-updated`, `legal-template.f.owner`, `legal-template.f.placeholder-style`, `legal-template.f.status`, `legal-template.f.title`, `legal-template.f.type`, `legal-template.f.versions`, `legal-template.l.conversation`, `legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only`, `legal-template.r.a-deleted-templates-link-says-so`, `legal-template.r.a-draft-you-may-not-see-says-ask-the-owner`, `legal-template.r.a-filter-menu-closes`, `legal-template.r.a-filter-offers-only-values-in-use-with-counts`, `legal-template.r.a-filter-reads-its-ticks`, `legal-template.r.a-new-template-is-highlighted-once`, `legal-template.r.a-non-legal-person-sees-published-and-shared-drafts`, `legal-template.r.a-published-template-is-seen-by-everyone`, `legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1`, `legal-template.r.a-template-is-our-own-paper-with-named-blanks`, `legal-template.r.activity-lines-newest-first`, `legal-template.r.all-status-shows-archived-too`, `legal-template.r.an-added-filter-left-empty-goes`, `legal-template.r.clear-filters-keeps-view-search-group-and-sort`, `legal-template.r.dates-in-the-list`, `legal-template.r.dates-on-the-template-page`, `legal-template.r.drafts-come-from-the-published-version`, `legal-template.r.empty-no-templates-match-these-filters`, `legal-template.r.empty-no-templates-yet`, `legal-template.r.empty-nothing-matches-the-search`, `legal-template.r.empty-nothing-under-a-status`, `legal-template.r.escape-clears-search-and-clear-filters-keeps-it`, `legal-template.r.escape-closes-the-innermost-first`, `legal-template.r.every-change-goes-into-the-draft`, `legal-template.r.every-control-shows-only-to-who-may`, `legal-template.r.every-heading-sorts`, `legal-template.r.every-published-template-is-offered-in-intake`, `legal-template.r.filters-tick-at-once-or-within-and-across`, `legal-template.r.grouped-headings-and-their-order`, `legal-template.r.last-updated-moves-on-every-change-and-never-on-use`, `legal-template.r.list-share-and-chat-share-are-one-list`, `legal-template.r.long-text-is-cut-and-shown-on-hover`, `legal-template.r.one-side-open-at-a-time`, `legal-template.r.only-the-allowed-status-changes-are-offered`, `legal-template.r.owner-and-language-filter-order`, `legal-template.r.search-matches-name-type-owner-description-and-language`, `legal-template.r.several-published-templates-may-share-a-type`, `legal-template.r.the-chat-a-template-was-made-in-is-its-conversation`, `legal-template.r.the-column-choice-is-kept-for-the-person`, `legal-template.r.the-custom-range-calendar`, `legal-template.r.the-default-columns`, `legal-template.r.the-hint-hides-for-good-for-that-person`, `legal-template.r.the-list-comes-back-as-it-was`, `legal-template.r.the-list-loads-as-the-intake-list-does`, `legal-template.r.the-list-sorts-newest-updated-first`, `legal-template.r.the-owner-never-changes`, `legal-template.r.the-server-checks-every-action`, `legal-template.r.the-side-panel`, `legal-template.r.the-status-view-counts`, `legal-template.r.the-template-page-has-its-own-address`, `legal-template.r.the-type-is-one-of-the-contract-types`, `legal-template.r.the-version-cell`, `legal-template.r.the-version-detail`, `legal-template.r.the-wording-is-laid-out-as-its-word-file`, `legal-template.r.there-is-no-unpublish`, `legal-template.r.three-statuses`, `legal-template.r.two-published-templates-never-share-a-name`, `legal-template.r.typing-in-a-box-fills-every-place`, `legal-template.r.undo-messages-stay-ten-seconds`, `legal-template.r.use-template-shows-the-published-wording`, `legal-template.r.wording-changes-in-clavia-and-in-word`, `legal-template.s.archived`, `legal-template.s.draft`, `legal-template.s.published` |
| part-3-templates/legal-template/archive.md | 6 | `legal-template.archive`, `legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere`, `legal-template.archive.r.drafted-documents-are-untouched`, `legal-template.archive.r.who-may`, `legal-template.archive.t.archive-then-restore`, `legal-template.archive.t.archived` |
| part-3-templates/legal-template/clone.md | 6 | `legal-template.clone.r.someone-else-copies-the-published-version`, `legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner`, `legal-template.clone.r.the-copy-sits-under-the-original-highlighted`, `legal-template.clone.r.the-name-starts-as-a-copy`, `legal-template.clone.r.who-may`, `legal-template.clone.t.cloned` |
| part-3-templates/legal-template/delete.md | 3 | `legal-template.delete.r.who-may`, `legal-template.delete.t.confirm`, `legal-template.delete.t.deleted` |
| part-3-templates/legal-template/describe.md | 70 | `legal-template.describe`, `legal-template.describe.r.a-basis-copies-the-published-wording`, `legal-template.describe.r.a-clear-kind`, `legal-template.describe.r.a-kind-outside-the-contract-types`, `legal-template.describe.r.a-language-asked-for`, `legal-template.describe.r.a-named-counterparty-stays-a-field`, `legal-template.describe.r.a-signed-contract-goes-through-the-blanks-card`, `legal-template.describe.r.a-specific-deal-drafts-the-template`, `legal-template.describe.r.a-template-file-keeps-its-blanks`, `legal-template.describe.r.a-type-we-keep-for-a-new-jurisdiction`, `legal-template.describe.r.a-value-question-offers-recommended-alternatives-and-a-field`, `legal-template.describe.r.an-agreement-with-no-clearer-kind-is-an-msa`, `legal-template.describe.r.an-answered-point-is-not-asked`, `legal-template.describe.r.answers-are-written-in-and-skips-are-fields`, `legal-template.describe.r.basis-options`, `legal-template.describe.r.case-known-type-we-dont-have`, `legal-template.describe.r.case-new-business-line`, `legal-template.describe.r.case-other-sides-form`, `legal-template.describe.r.case-precedent-plus-changes`, `legal-template.describe.r.case-unfamiliar-type`, `legal-template.describe.r.direction-questions-must-be-answered`, `legal-template.describe.r.files-are-the-wording-to-start-from`, `legal-template.describe.r.files-only`, `legal-template.describe.r.group-a-values-are-fields`, `legal-template.describe.r.group-b-is-written-in-or-a-field`, `legal-template.describe.r.new-chat-and-turn-it-into-a-template-run-the-same-flow`, `legal-template.describe.r.no-basis-means-market-standard-and-stance`, `legal-template.describe.r.no-signature-check-in-describe`, `legal-template.describe.r.not-a-template-ask`, `legal-template.describe.r.one-template-per-chat`, `legal-template.describe.r.one-way-nda-names`, `legal-template.describe.r.only-pdf-doc-docx`, `legal-template.describe.r.only-positions-set-once-are-asked`, `legal-template.describe.r.only-published-templates-are-a-basis`, `legal-template.describe.r.only-we-or-they-share-makes-a-one-way-nda`, `legal-template.describe.r.our-dpa-role-sets-processor-and-controller`, `legal-template.describe.r.question-sets-are-worked-examples`, `legal-template.describe.r.runs-all-six-steps`, `legal-template.describe.r.sections-follow-the-type-or-the-basis`, `legal-template.describe.r.send-opens-a-new-chat`, `legal-template.describe.r.several-files-follow-the-newest`, `legal-template.describe.r.the-delivery-answer-is-written-in`, `legal-template.describe.r.the-four-that-change-the-wording-most`, `legal-template.describe.r.the-name-from-the-description`, `legal-template.describe.r.the-plan-comes-before-the-first-question`, `legal-template.describe.r.the-questions-are-the-to-decide-items`, `legal-template.describe.r.the-working-steps-of-describe`, `legal-template.describe.r.too-little-to-know-the-kind`, `legal-template.describe.r.us-is-not-the-united-states`, `legal-template.describe.r.who-may`, `legal-template.describe.t.another-template`, `legal-template.describe.t.basis-title`, `legal-template.describe.t.deal-name-left-as-a-field`, `legal-template.describe.t.drafted`, `legal-template.describe.t.file-could-not-be-read`, `legal-template.describe.t.filed-under-other`, `legal-template.describe.t.kind-unclear`, `legal-template.describe.t.not-a-template-ask`, `legal-template.describe.t.reply-variants`, `legal-template.describe.t.wrong-file-type`, `legal-template.describe.x.a-poc-agreement`, `legal-template.describe.x.questions-dpa`, `legal-template.describe.x.questions-kind`, `legal-template.describe.x.questions-msa`, `legal-template.describe.x.questions-mutual-nda`, `legal-template.describe.x.questions-notice-of-non-renewal`, `legal-template.describe.x.questions-one-way-nda`, `legal-template.describe.x.questions-order-form`, `legal-template.describe.x.questions-other`, `legal-template.describe.x.questions-sow` |
| part-3-templates/legal-template/download-filled.md | 2 | `legal-template.download-filled`, `legal-template.download-filled.r.downloads-the-filled-docx-and-records-nothing` |
| part-3-templates/legal-template/download.md | 4 | `legal-template.download`, `legal-template.download.r.a-docx-with-placeholders-in-the-style`, `legal-template.download.r.who-gets-which-version`, `legal-template.download.t.downloading` |
| part-3-templates/legal-template/edit-with-chat.md | 40 | `legal-template.edit-with-chat.r.a-commenter-reads-and-cannot-send`, `legal-template.edit-with-chat.r.a-small-change-runs-three-steps`, `legal-template.edit-with-chat.r.an-editors-ask-lands-as-suggestions`, `legal-template.edit-with-chat.r.ask-a-question-about-the-template`, `legal-template.edit-with-chat.r.ask-add-a-field`, `legal-template.edit-with-chat.r.ask-change-a-detail`, `legal-template.edit-with-chat.r.ask-change-a-written-value`, `legal-template.edit-with-chat.r.ask-make-a-document`, `legal-template.edit-with-chat.r.ask-move-a-section`, `legal-template.edit-with-chat.r.ask-not-understood`, `legal-template.edit-with-chat.r.ask-remove-a-field`, `legal-template.edit-with-chat.r.ask-remove-a-section`, `legal-template.edit-with-chat.r.ask-rename-a-field`, `legal-template.edit-with-chat.r.ask-rename-the-template`, `legal-template.edit-with-chat.r.ask-reword-a-clause`, `legal-template.edit-with-chat.r.ask-several-changes`, `legal-template.edit-with-chat.r.ask-something-unrelated`, `legal-template.edit-with-chat.r.ask-turn-text-into-a-field`, `legal-template.edit-with-chat.r.ask-undo`, `legal-template.edit-with-chat.r.ask-use-a-files-wording`, `legal-template.edit-with-chat.r.ask-write-a-value-in`, `legal-template.edit-with-chat.r.changes-go-to-the-template-beside-the-chat`, `legal-template.edit-with-chat.r.the-template-beside-shows-the-change`, `legal-template.edit-with-chat.r.the-working-steps-of-edit`, `legal-template.edit-with-chat.r.who-may-send`, `legal-template.edit-with-chat.t.archive-or-delete`, `legal-template.edit-with-chat.t.archived-box`, `legal-template.edit-with-chat.t.change-owner`, `legal-template.edit-with-chat.t.commenter-box`, `legal-template.edit-with-chat.t.left-as-the-person-wrote-it`, `legal-template.edit-with-chat.t.make-a-document`, `legal-template.edit-with-chat.t.name-taken`, `legal-template.edit-with-chat.t.not-understood`, `legal-template.edit-with-chat.t.publish-anyone-else`, `legal-template.edit-with-chat.t.publish-owner`, `legal-template.edit-with-chat.t.saved-in-the-draft`, `legal-template.edit-with-chat.t.share`, `legal-template.edit-with-chat.t.something-unrelated`, `legal-template.edit-with-chat.t.status`, `legal-template.edit-with-chat.t.suggested-for-the-owner` |
| part-3-templates/legal-template/extract.md | 30 | `legal-template.extract.r.a-blanks-row-shows-the-first-contracts-value`, `legal-template.extract.r.case-many-signed-contracts`, `legal-template.extract.r.case-one-signed-contract`, `legal-template.extract.r.file-a-scan`, `legal-template.extract.r.file-an-amendment`, `legal-template.extract.r.file-cannot-be-read`, `legal-template.extract.r.file-from-the-repository`, `legal-template.extract.r.file-not-signed-by-every-party`, `legal-template.extract.r.file-on-the-other-sides-paper`, `legal-template.extract.r.file-signed-by-every-party`, `legal-template.extract.r.how-extract-names-a-template`, `legal-template.extract.r.one-contract-has-no-differed-part`, `legal-template.extract.r.only-pdf-doc-docx-scans-included`, `legal-template.extract.r.renaming-a-file-changes-nothing`, `legal-template.extract.r.runs-all-six-steps-with-contract-counts`, `legal-template.extract.r.same-four-make-one-template`, `legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest`, `legal-template.extract.r.something-else-is-followed-or-asked-once`, `legal-template.extract.r.the-building-step`, `legal-template.extract.r.the-grouping-card-is-always-shown`, `legal-template.extract.r.the-plan-counts-contracts-per-section`, `legal-template.extract.r.the-wording-options-show-wording-and-basis`, `legal-template.extract.r.the-wording-question`, `legal-template.extract.r.the-working-steps-of-extract`, `legal-template.extract.r.who-may`, `legal-template.extract.r.wording-per-clause-and-what-is-removed`, `legal-template.extract.t.amendment`, `legal-template.extract.t.built`, `legal-template.extract.t.built-several`, `legal-template.extract.t.none-could-be-used` |
| part-3-templates/legal-template/fill-with-clavia.md | 6 | `legal-template.fill-with-clavia`, `legal-template.fill-with-clavia.r.fills-only-what-is-stated`, `legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking`, `legal-template.fill-with-clavia.r.two-values-ask-with-a-card`, `legal-template.fill-with-clavia.t.filled-n-of-m`, `legal-template.fill-with-clavia.t.nothing-found` |
| part-3-templates/legal-template/make-a-draft.md | 6 | `legal-template.make-a-draft`, `legal-template.make-a-draft.r.drafts-made-goes-up-and-last-updated-stays`, `legal-template.make-a-draft.r.empty-fields-stay-bracketed`, `legal-template.make-a-draft.r.from-a-request-it-is-the-next-document-version`, `legal-template.make-a-draft.r.from-the-list-a-new-chat-holds-the-draft`, `legal-template.make-a-draft.r.the-typed-values-are-cleared` |
| part-3-templates/legal-template/open-in-editor.md | 5 | `legal-template.open-in-editor`, `legal-template.open-in-editor.r.as-in-intake-through-the-one-sharepoint-connection`, `legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download`, `legal-template.open-in-editor.r.the-page-follows-word`, `legal-template.open-in-editor.r.who-may-and-in-which-mode` |
| part-3-templates/legal-template/reclaim-into-the-draft.md | 1 | `legal-template.reclaim-into-the-draft.r.a-closed-session-goes-into-the-draft` |
| part-3-templates/legal-template/restore-a-version.md | 3 | `legal-template.restore-a-version`, `legal-template.restore-a-version.r.who-may`, `legal-template.restore-a-version.t.restored-into-the-draft` |
| part-3-templates/legal-template/restore.md | 5 | `legal-template.restore`, `legal-template.restore.r.restore-always-comes-back-as-a-draft`, `legal-template.restore.r.who-may`, `legal-template.restore.t.restore-to-a-draft-first`, `legal-template.restore.t.restored` |
| part-3-templates/legal-template/rework-with-chat.md | 16 | `legal-template.rework-with-chat.r.a-change-of-scope-runs-all-six`, `legal-template.rework-with-chat.r.ask-add-a-clause`, `legal-template.rework-with-chat.r.ask-another-jurisdiction`, `legal-template.rework-with-chat.r.ask-translate-or-bilingual`, `legal-template.rework-with-chat.r.ask-whats-missing`, `legal-template.rework-with-chat.r.case-another-jurisdiction`, `legal-template.rework-with-chat.r.case-change-clauses`, `legal-template.rework-with-chat.r.case-change-in-the-law`, `legal-template.rework-with-chat.r.case-companion-document`, `legal-template.rework-with-chat.r.case-health-check`, `legal-template.rework-with-chat.r.case-plain-english`, `legal-template.rework-with-chat.r.case-short-or-long-form`, `legal-template.rework-with-chat.r.case-side-flipped`, `legal-template.rework-with-chat.r.case-split-into-variants`, `legal-template.rework-with-chat.r.case-translation`, `legal-template.rework-with-chat.x.an-msa-for-germany` |
| part-3-templates/legal-template/set-detail.md | 5 | `legal-template.set-detail`, `legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity`, `legal-template.set-detail.r.an-editors-change-is-a-suggestion`, `legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions`, `legal-template.set-detail.r.the-type-list-is-the-contract-types` |
| part-3-templates/legal-template/set-placeholder-style.md | 1 | `legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder` |
| part-3-templates/legal-template/share.md | 6 | `legal-template.share`, `legal-template.share.r.a-removal-takes-access-at-once`, `legal-template.share.r.anyone-in-the-company-with-a-role`, `legal-template.share.r.the-owner-is-first-and-stays`, `legal-template.share.r.who-may`, `legal-template.share.t.link-copied` |
| part-3-templates/legal-template/take-a-new-version-from-a-file.md | 7 | `legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft`, `legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists`, `legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template`, `legal-template.take-a-new-version-from-a-file.r.the-permission-check`, `legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended`, `legal-template.take-a-new-version-from-a-file.t.nothing-was-made`, `legal-template.take-a-new-version-from-a-file.t.you-cant-edit` |
| part-3-templates/legal-template/update.md | 7 | `legal-template.update.r.an-editors-rename-is-a-suggestion`, `legal-template.update.r.an-editors-typing-is-a-suggestion`, `legal-template.update.r.enter-in-the-title-and-in-a-paragraph`, `legal-template.update.r.the-owner-and-legal-admins-type-straight-in`, `legal-template.update.r.typing-in-the-title-renames`, `legal-template.update.r.typing-saves-a-moment-after-it-stops`, `legal-template.update.t.renamed` |
| part-3-templates/legal-template/upload.md | 40 | `legal-template.upload.r.a-renamed-file-names-its-template`, `legal-template.upload.r.case-existing-template-file`, `legal-template.upload.r.each-file-is-its-own-template-unless-copies`, `legal-template.upload.r.file-blank-template-with-blanks`, `legal-template.upload.r.file-cannot-be-opened`, `legal-template.upload.r.file-filled-in-or-signed`, `legal-template.upload.r.file-in-another-language`, `legal-template.upload.r.file-not-a-contract`, `legal-template.upload.r.file-password-protected`, `legal-template.upload.r.file-pdf`, `legal-template.upload.r.file-scan`, `legal-template.upload.r.file-template-with-no-blanks`, `legal-template.upload.r.file-the-same-document-twice`, `legal-template.upload.r.file-with-tracked-changes`, `legal-template.upload.r.how-upload-names-a-template`, `legal-template.upload.r.only-pdf-doc-docx`, `legal-template.upload.r.runs-four-steps-and-asks-nothing-about-content`, `legal-template.upload.r.the-building-steps`, `legal-template.upload.r.the-context-is-the-first-message`, `legal-template.upload.r.the-file-is-kept-as-it-is`, `legal-template.upload.r.the-note-is-followed-where-it-can-be`, `legal-template.upload.r.the-reply-says-what-the-note-did`, `legal-template.upload.r.the-working-steps-of-upload`, `legal-template.upload.r.things-to-look-at`, `legal-template.upload.r.upload-opens-a-chat`, `legal-template.upload.r.who-may`, `legal-template.upload.t.already-here`, `legal-template.upload.t.before-the-blanks-card`, `legal-template.upload.t.could-not-be-read`, `legal-template.upload.t.made-one`, `legal-template.upload.t.made-several`, `legal-template.upload.t.none-could-be-used`, `legal-template.upload.t.not-a-contract`, `legal-template.upload.t.note-applied`, `legal-template.upload.t.password-protected`, `legal-template.upload.t.warning-filled-in`, `legal-template.upload.t.warning-pdf`, `legal-template.upload.t.warning-scan`, `legal-template.upload.t.warning-tracked-changes`, `legal-template.upload.t.wrong-file-type` |
| part-4-requests/legal-document/add.md | 1 | `legal-document.add.r.blanks-fill-from-the-request-by-meaning` |
| part-4-requests/legal-request/00-about.md | 1 | `legal-request.l.templates` |
| part-4-requests/legal-request/legal-intake-update-draft.md | 1 | `legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits` |
| part-4-requests/legal-request/open-slack-form.md | 1 | `legal-request.open-slack-form.r.which-templates-are-offered` |
| part-4-requests/legal-request/submit-slack-form.md | 1 | `legal-request.submit-slack-form.r.a-template-gone-by-submit` |
| part-6-vault/kinds-legal-repository-type.md | 2 | `kind.legal-repository-type`, `kind.legal-repository-type.other` |
| screens/part-1-chat.md | 9 | `screen.bot-turn.artifact-card`, `screen.question-card.back`, `screen.question-card.key`, `screen.question-card.next`, `screen.question-card.option`, `screen.question-card.skip`, `screen.question-card.something-else`, `screen.question-card.step-dot`, `screen.rail` |
| screens/part-3-templates.md | 183 | `screen.create-template-page`, `screen.create-template-page.ask-box`, `screen.create-template-page.back`, `screen.create-template-page.drop-files`, `screen.create-template-page.plus-menu`, `screen.create-template-page.send`, `screen.create-template-page.source`, `screen.create-template-page.upload-files`, `screen.extract-contracts-dialog`, `screen.extract-contracts-dialog.add-from`, `screen.extract-contracts-dialog.add-from-item`, `screen.extract-contracts-dialog.cancel`, `screen.extract-contracts-dialog.choose-files`, `screen.extract-contracts-dialog.context`, `screen.extract-contracts-dialog.continue-in-chat`, `screen.extract-contracts-dialog.drop-zone`, `screen.template-blanks-card`, `screen.template-blanks-card.add`, `screen.template-blanks-card.add-name`, `screen.template-blanks-card.add-text`, `screen.template-blanks-card.apply`, `screen.template-blanks-card.rename`, `screen.template-blanks-card.reopen`, `screen.template-blanks-card.row-tick`, `screen.template-blanks-card.select-all`, `screen.template-blanks-card.show-more`, `screen.template-clone-dialog`, `screen.template-clone-dialog.cancel`, `screen.template-clone-dialog.clone`, `screen.template-clone-dialog.name`, `screen.template-comments.add-comment`, `screen.template-comments.close`, `screen.template-comments.reply-send`, `screen.template-comments.tab`, `screen.template-comments.thread-more`, `screen.template-delete-dialog`, `screen.template-delete-dialog.delete`, `screen.template-grouping-card`, `screen.template-grouping-card.build-these`, `screen.template-grouping-card.choose-contract`, `screen.template-grouping-card.use-it`, `screen.template-grouping-card.use-it-anyway`, `screen.template-page`, `screen.template-page.archive`, `screen.template-page.back`, `screen.template-page.close`, `screen.template-page.comment-on-selection`, `screen.template-page.comments`, `screen.template-page.delete`, `screen.template-page.detail-created`, `screen.template-page.detail-jurisdiction`, `screen.template-page.detail-jurisdiction-option`, `screen.template-page.detail-language`, `screen.template-page.detail-language-option`, `screen.template-page.detail-last-updated`, `screen.template-page.detail-owner`, `screen.template-page.detail-status`, `screen.template-page.detail-status-option`, `screen.template-page.detail-type`, `screen.template-page.detail-type-option`, `screen.template-page.detail-version`, `screen.template-page.edit-with-chat`, `screen.template-page.escape`, `screen.template-page.field-list`, `screen.template-page.field-list-create`, `screen.template-page.field-list-item`, `screen.template-page.field-menu-delete`, `screen.template-page.field-menu-rename`, `screen.template-page.field-more`, `screen.template-page.field-rename`, `screen.template-page.field-row`, `screen.template-page.hint`, `screen.template-page.hint-close`, `screen.template-page.name-menu`, `screen.template-page.open-in-word`, `screen.template-page.placeholder`, `screen.template-page.placeholder-delete`, `screen.template-page.placeholder-rename`, `screen.template-page.placeholder-style`, `screen.template-page.placeholder-style-option`, `screen.template-page.publish`, `screen.template-page.rename`, `screen.template-page.restore`, `screen.template-page.selected-field-done`, `screen.template-page.selected-field-next`, `screen.template-page.selected-field-prev`, `screen.template-page.share`, `screen.template-page.side-panel-edge`, `screen.template-page.side-panel-knob`, `screen.template-page.tab-activity`, `screen.template-page.tab-details`, `screen.template-page.tab-fields`, `screen.template-page.title`, `screen.template-page.version-band`, `screen.template-page.version-band-back`, `screen.template-page.version-band-restore`, `screen.template-page.version-item`, `screen.template-page.versions`, `screen.template-publish-box`, `screen.template-share-dialog`, `screen.template-share-dialog.copy-link`, `screen.template-toast.undo`, `screen.templates-list`, `screen.templates-list.add-filter`, `screen.templates-list.add-jurisdiction`, `screen.templates-list.add-last-updated`, `screen.templates-list.clear-filters`, `screen.templates-list.col-drafts-made`, `screen.templates-list.col-fields`, `screen.templates-list.col-jurisdiction`, `screen.templates-list.col-language`, `screen.templates-list.col-last-updated`, `screen.templates-list.col-name`, `screen.templates-list.col-owner`, `screen.templates-list.col-status`, `screen.templates-list.col-type`, `screen.templates-list.col-version`, `screen.templates-list.column-add`, `screen.templates-list.column-drag`, `screen.templates-list.column-hide`, `screen.templates-list.columns`, `screen.templates-list.columns-reset`, `screen.templates-list.drop-files`, `screen.templates-list.empty-clear-filters`, `screen.templates-list.empty-new-template`, `screen.templates-list.filter-clear`, `screen.templates-list.filter-jurisdiction`, `screen.templates-list.filter-language`, `screen.templates-list.filter-last-updated`, `screen.templates-list.filter-owner`, `screen.templates-list.filter-search`, `screen.templates-list.filter-type`, `screen.templates-list.group-by`, `screen.templates-list.group-header`, `screen.templates-list.group-option`, `screen.templates-list.k.empty-states`, `screen.templates-list.k.filter-cleared`, `screen.templates-list.last-updated-custom`, `screen.templates-list.last-updated-option`, `screen.templates-list.new-describe`, `screen.templates-list.new-extract`, `screen.templates-list.new-template`, `screen.templates-list.new-upload`, `screen.templates-list.row-archive`, `screen.templates-list.row-clone`, `screen.templates-list.row-delete`, `screen.templates-list.row-download`, `screen.templates-list.row-open`, `screen.templates-list.row-open-item`, `screen.templates-list.row-restore`, `screen.templates-list.row-share`, `screen.templates-list.row-use-template`, `screen.templates-list.search`, `screen.templates-list.status-cell`, `screen.templates-list.status-cell-option`, `screen.templates-list.status-option`, `screen.templates-list.status-search`, `screen.templates-list.status-view`, `screen.templates-list.title`, `screen.templates-range-calendar`, `screen.upload-templates-dialog`, `screen.upload-templates-dialog.add-from`, `screen.upload-templates-dialog.add-from-item`, `screen.upload-templates-dialog.add-more`, `screen.upload-templates-dialog.cancel`, `screen.upload-templates-dialog.choose-files`, `screen.upload-templates-dialog.close`, `screen.upload-templates-dialog.context`, `screen.upload-templates-dialog.drop-zone`, `screen.upload-templates-dialog.file-remove`, `screen.upload-templates-dialog.file-rename`, `screen.upload-templates-dialog.upload`, `screen.use-template`, `screen.use-template.attach`, `screen.use-template.back`, `screen.use-template.blank-in-wording`, `screen.use-template.create-draft`, `screen.use-template.describe-box`, `screen.use-template.field-box`, `screen.use-template.filled-count`, `screen.use-template.open-in-word`, `screen.use-template.send`, `screen.use-template.title` |
