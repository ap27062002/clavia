# Word add-in in Legal Brain — scope

Asked on 2026-10-30: rebuild the ChargePoint Word add-in (today a no-code app,
"Microsoft AddIns (DND)", `microsoft-addins-unify` on qa.unifyapps.com) inside the Legal Brain
React app. Same features, smoother. The add-in lives under `/word/*`. Its pages have no links to
the rest of the app. A new Office manifest ships only `/word` urls.

Source pulled for this scope (scratchpad, not committed): the app config, 8 pages, 13 data
sources, the hosted `word.js` bundle (tools 1.6.1), and the block source from `www` main
(`ContractReview`, `DocSuggestions`, `common/word`, `Copilot*`).

## What today's add-in really has (Word host only)

| Page | What it does | State today |
|---|---|---|
| `ms-addins` (Ask) | Copilot with the Word system prompt, starter cards, selection chip, model picker, skills, history drawer, new chat, voice | Works. Starter cards and chat title are always empty (they read data from another app). |
| `playbook` | `ContractReview` block: pick a playbook, run analysis on the Word text, clause cards, apply tracked / untracked / with comment, undo, accept or reject the other side's changes, go to clause, Edit with AI | Works. Edit with AI has no automation config on QA, so it cannot run. Nothing is saved; a reload starts clean. |
| `playbookanalysis` | Older review page (`ArtifactPreview`) | Nothing links to it. Dead. |
| `doc-suggestions` | `DocSuggestions` cards | Its 5 events have no listeners, 9 of 10 variables are never set. Half built. |
| `login`, `handle-login` | Sign-in in an Office dialog, then `messageParent` | Works on Word desktop. Word on the web has a cookie problem, and the fix (`/ext-auth`) is commented out and needs a server change. |

The Word tools (16 of them, `window.WORD_TOOLS`) come from the hosted `word.js` bundle. It
registers itself with any copilot in the same window through `clientTools:*` events. The SDK
`<Copilot>` (0.7.0) speaks the same events.

## How we build it

1. `/word/*` routes in `App.tsx`, outside `Shell`. `index.html` loads `office.js` first, only on
   `/word` paths, and keeps Office's `_host_Info` through navigation. Then `word.js` loads.
2. Ask tab: SDK `CopilotProvider` + our own top bar, history drawer, greeting, selection chip.
3. Playbook tab: the Word engine (`src/word/engine`, copied from `www`, 159 tests) + a review
   pane written with Legal Brain components. Data goes through `src/data/` wrappers.
4. Sign-in: `/word/login` opens the identity provider in an Office dialog. `/word/signed-in`
   reports back with `messageParent`. Same as today.

## Task list

| # | Task | Side | Blocked by |
|---|---|---|---|
| 1 | `/word` routes, Word pane layout, tab bar (Ask, Playbook), no links out | UI | — |
| 2 | Office loader in `index.html`: `office.js` + history lock + `_host_Info` keep + `word.js` | UI | — |
| 3 | Word engine copied, imports fixed, all tests green | UI | — |
| 4 | Ask tab on SDK copilot: Word system prompt on new chat, greeting, history drawer, new chat, selection chip, attachments | UI | — |
| 5 | Model picker, skills button, voice mode | UI | SDK has no slot for these (see Q9) |
| 6 | Playbook tab: list, recommend, run, clause cards, apply 3 ways, undo, accept / reject, go to clause, filter, drawer, Edit with AI | UI | — |
| 7 | Data wrappers: published playbooks, playbook by id, document text row, analyse, refine | UI | 8 |
| 8 | On orbit: `ANALYSE_PLAYBOOK_DOCUMENT` automation and config, `REFINE_PLAYBOOK_CLAUSE`, `chargepoint_document_text` object, `enterprise_search_agent`, callable data sources on the global page | BE | tenant tools (failed to connect this session) |
| 9 | Live clauses over MQTT | UI+BE | SDK has no MQTT client; first build uses the analyse reply |
| 10 | Sign-in in an Office dialog (`/word/login`, `/word/signed-in`) | UI | — |
| 11 | Word on the web sign-in (partitioned cookie or token) | BE | server fix named in the old `/ext-auth` comment |
| 12 | CSP: Office sites as frame ancestors, `appsforoffice.microsoft.com` for scripts | Config | app owner sets it in CSP Manager; it is app-wide |
| 13 | New manifest (`word/manifest.xml`): Word only, `/word` urls, new Id | Config | app domain |
| 14 | Book pages for the Word pane (part-7-contracts) and proofs | Book | PM answers |

## Backend facts found on 2026-10-30 (task 8)

- The Playbook tab runs on two automations. Both already exist on orbit, with the same ids:
  - `6a6748003e134e549715ae8c` "Chargepoint | Legal Use Case | Sending Agreement for Analysis"
    (inputs `documentText`, `trackedChanges`, `artifactsId` → `issue[]`, `playbookName`).
    Deployed on QA: v15. On orbit: v1.
  - `6ab4da6257877b064e8fe265` "Chargepoint || Refine With AI" (Edit with AI).
    Deployed on QA: v2. On orbit: v1.
- QA's `ANALYSE_PLAYBOOK_DOCUMENT` config points at `6acf2c7d57eccf7a5e14f16b`
  ("Playbook | Analyse document"). That one belongs to the dead `playbookanalysis` page and takes
  different inputs, so the Playbook tab on QA most likely gets the wrong reply. QA has no
  `REFINE_PLAYBOOK_CLAUSE` config.
- Orbit has neither config. `chargepoint_document_text` returned no rows on orbit; whether the
  object type exists there is not confirmed.
- The analysis uses agent `e_6a6289636454dc4d222a3608`, connection `6ac708df4b756e23f460dc4f`,
  three LLM models, and MQTT app `chargepoint-legal-plugin`. Orbit's own draft names the same
  ids.
- Updating orbit to QA's version was approved by the user on 2026-10-30, but the write was
  blocked by this session's permission rules. Still to do, by a person or a session allowed to
  write to orbit: update + deploy the two automations, add the two `platform_automation`
  configs, create callable data sources on the app's global page, then fill the `id` fields in
  `app/src/data/wordPlaybooks.ts`.

## Made on orbit on 2026-10-30

- Agent `legal_brain_word_agent` ("Legal Brain Word Assistant"): a copy of QA's
  `enterprise_search_agent` settings (goal, role, response and tool settings), with orbit's own
  ids for memory, indexing, preprocessing and web search, and "Gemini 3.8 Flash" as its models
  (the answer model is "[Medium Thinking] Gemini 3.8 Flash"; orbit has no HIGH one). QA's 11
  connector topics and their actions are not copied: they belong to QA's connections. Orbit's
  own `enterprise_search_agent` answers every message with a provider HTTP 400.
- Data sources on the app's global page, deployed: `e_6ae4e0ef417713780eed649c` "Word add-in |
  Analyse document" and `e_6ae4e0ef417713780eed649f` "Word add-in | Refine clause". A test call
  to the analysis answered 200 with `{ issue: [] }`.

- Test playbook, owned by the person testing (a copy, so nobody else's playbook was changed):
  `e_playbook` `e_6ae4f5a67a5baa53a960a743` + artifact `e_6ae4f5a6b4f0d14b27645e7c`, "Word add-in
  test — Mutual NDA Playbook for Vendor Agreements", 22 clauses, published through
  `ES_publish_artifact` as `word-addin-test-mutual-nda` with no sharing. It shows in the Playbook
  tab; Run outside Word stops with "Could not read the document from Word".

Synced on 2026-10-31 (the user approved syncing anything to orbit):

- Analysis `6a6748003e134e549715ae8c`: orbit's draft already had QA's 158 steps except the
  provision prompt in 4 "Call automation" steps (QA 12,360 characters, orbit 9,793). Those 4
  now carry QA's prompt. Step "Pick an option" (`n_IQErb`) pointed at QA's TypeSafe connection
  `6ac708df4b756e23f460dc4f`, which orbit does not have; it now uses orbit's "TypeSafe AI
  Connection" `6aca7ca9b469d5555acc4b8c` (owner user 86356, picked by the user). Deployed as
  orbit version 2 (158 steps; before it was version 1 with 69 steps).
- Refine `6ab4da6257877b064e8fe265`: orbit's deployed copy already matches QA's step for step.
- `chargepoint_document_text` exists on orbit with QA's two fields (`documentText`,
  `trackedChanges`). The analysis reads the open document from this one row, not from its
  `documentText` input.

Found and fixed on 2026-10-31 while testing on the local Word test page (`/word/dev`):

- The 3 AI models the two automations named (`e_6ab3ada5…1d90`, `e_6a880c1f…3d09`,
  `e_6aba6289…35a5`) exist on neither QA nor orbit. Both now use orbit's "Gemini 3.8 Flash"
  `e_6a99485e23bc207a6a930872`. The "[Medium Thinking]" version was tried first: it writes
  `<think>` text before its JSON, which the analysis's JSON step cannot read.
- The analysis's 16 Send MQTT steps publish under Legal Brain (`app-7d0745e1e831`) instead of
  `chargepoint-legal-plugin`, so the pane can hear each clause as it finishes (`useClauseStream`).
  A run takes about 10 minutes; the request that starts it is cut after about 60 seconds.
- The 4 publish steps that carry `positions` read them from `items[0]` of the run's shared
  `issues` list, so every clause after the first was sent with the first clause's wording. Each
  now reads its own clause's diff step, as the "Add item to list" step before it does
  (analysis version 169).
- Data source "Word add-in | Save document" `e_6ae539ee417713780ef28e7d` on the global page:
  writes the document's two fields with schema checks off, as the old block did. The object's
  schema gives `trackedChanges` items no fields, so a checked write of a real change is refused.
- Still broken: orbit's "TypeSafe AI Connection" has no API credits, so the "which playbook
  fits" step (`n_IQErb`) fails; agent `e_6a6289636454dc4d222a3608` (used by the analysis's
  agent branches) exists on neither QA nor orbit; Ask's proposed-edit cards
  (`propose_doc_edits`) do not show.

Still open: the copilot block settings the SDK does not pass through yet (thoughts
inline, named citations, thought details, table expansion, the thinking avatar) need an SDK
change in `www`.

## Questions for the PM

1. Should a playbook review be saved? Today nothing is saved and a reload loses it.
   Recommended: keep today's way (memory only) for parity, decide saving later.
2. If saved: where? A Legal Brain contract review row needs a contract, and a Word document
   has none.
3. The document text is written to one shared `chargepoint_document_text` row. Two people
   running at the same time overwrite each other. Keep, or one row per user?
4. Live clauses go to every reader of the app over MQTT. Keep?
5. Which playbooks: the platform's `e_playbook` (what the add-in reads) or Legal Brain's own
   `OBJ_lb_playbook`? Recommended: the platform's, for parity.
6. Ask before every write to the Word document? Today nothing asks.
7. Which agent answers in the Ask tab on Legal Brain's tenant: `enterprise_search_agent`, or a
   Legal Brain agent?
8. Excel and PowerPoint: out of scope? Recommended: yes, Word only.
9. Model picker, skills and voice need SDK changes. Ship without them first?
10. Which domain serves the add-in? The manifest needs it.
11. Who may use the add-in (`who_may`)?
12. Today the Playbook page is reachable only by its url; the menu shows Ask alone. The new pane
    shows Ask and Playbook as two tabs. Keep the tabs?

## Doubts

- `doc-suggestions` is half built. Rebuild its cards inside the Playbook tab (they are the same
  cards) rather than as a page of their own.
- `playbookanalysis` is dead. Not rebuilt.
- CSP is set once for the whole app. Allowing Office to frame `/word` lets it frame every page.
