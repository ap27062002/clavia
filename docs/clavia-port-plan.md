# Porting the Clavia UI into legal-brain

The goal UI is the **Clavia** reference app (`clavia-main`: a no-build, vanilla-JS
prototype — `src/index.html`, ~57k lines of JS/CSS). legal-brain is the production
React app (Vite, React 19, Tailwind 4, shadcn, the UnifyApps SDK). This plan moves
the reference into `app/src/clavia/`, one phase per PR, so each PR is reviewable and
every phase ships something that looks finished.

## How the port is done

- **Same DOM, same class names, same CSS.** Reference styles are extracted rule by
  rule (only the rules that match a rendered page) into `app/src/clavia/clavia.css`,
  and React components render the reference's markup. This is what makes the pages
  pixel-close without re-deriving the design in Tailwind. The reference's `:root`
  tokens are scoped to `.cv-app` so they never touch the shadcn theme.
- **Same data.** Seeds are generated from the reference's data files
  (`playbooks-data.js`, `modules-data.js`) by evaluating them in Node and writing
  typed TS into `app/src/clavia/data/`. Ids are kept so links between modules hold.
- **Same behaviour, React idioms.** Imperative helpers become hooks/components
  (`pbFit` → `useFitColumns`, `quillEl` → `<ClaviaQuill>`, `faceEl` → `<Face>`).
- Verify each page side by side with the reference (`node dev-server.mjs` in
  clavia-main serves it on :4325) at the same viewport before opening the PR.

## Phases

| Phase | Scope | Reference sources | Status |
|---|---|---|---|
| 1 | Shell (rail, collapse, History, account), New Chat greeting, list pages for Playbooks, Templates, Contracts, Vault, Projects; real quill mark; data parity for playbooks, vaults, projects, contracts | `index.html`, `styles.css`, `app.js` (nav), `quill.js/.css`, `playbooks.js/.css` (list), `modules.js/.css` (lists), `*-data.js` | In review (PR #1) |
| 2 | Chat: composer (+ menu with sources, apps and Skills / Agents / Projects cascades, Create modes, pills, @ and / tokens, model picker), threads (title menu, rename, cost, Share), the trace, cites, cards, suggestions, History in the rail; scripted legal sessions | `composer.js/.css`, `app.js` (thread/home), `trace.js`, `styles.css` | In review (PR #2) |
| 3 | Artifacts panel and split, and the playbook as an artifact: clause index with sections and drag, the sheet (Starting Position / Not acceptable / Fallback 2…), versions, Edit with Chat, Publish | `artifacts.js/.css`, `playbook-view.js`, `playbooks.css`, `playbook-demo.js` | In review (PR #3) |
| 4a | Detail pages: Vault (files, Review table, Quick Look, add/remove), Project (ask box, items, add from), Template (kept and used: fields, blanks, fill from a sentence or a document, Create Draft, Open in Word) | `modules.js/.css`, `modules-work.js` (projects) | In review (PR #4) |
| 4b | Intake: the list (views, filters, status and assignee in place) and the request page (overview with Clavia's summary, documents, Word comments, details, deal team, activity, ask box; the document beside it at any version) | `modules-work.js` (intakeView, intakePage), `intake-docs.js`, `intake-demo.js` | In review (PR #5) |
| 4c | Intake, the rest: New Request (Submit with Clavia — the chat that builds a request beside it — and the form), the requester's portal, Compare between any two versions, threaded Word comments | `intake-ai.js`, `intake-portal.js`, `intake-compare.js`, `modules-work.js` (requestForm, compare) | **This PR** |
| 5 | Contract page = the review pane (the document with its redline, checked against the playbook; first pass, activity) and Intake's negotiation rounds, which open in the same pane, Agents (gallery, builder, chats, routing), Skills, Settings restyle | `review.js/.css`, `agents*.js/.css`, `skills*.js`, `settings*.js/.css` | |

Out of scope for every phase: `_deck.html`, `_film.html`, `demo.html`, the brand
motion studies and the design report — they are presentation material, not app.

## Phase 1 notes

- Rail labels follow the reference: **Contracts** is the module the reference once
  called Requests, and its route stays `/requests` (as it does in the reference).
  Review and Settings stay reachable — Settings from the account button at the
  foot of the rail, Review from a contract.
- Intake and Agents are routed to a placeholder page naming the phase that brings
  them. Opening a vault or project shows a toast for the same reason.
- `Clause.fallbacks` now carries every fallback for the DPA clauses that have more
  than one; `fallback` mirrors the first so the current playbook page keeps working.

## Phase 2 notes

- **Scripted, as the reference is.** There is no model behind chat yet. A live ask
  is matched to a plan in `chat/planner.ts` (`planTurn` is the seam for a real
  backend) and played out on the reference's pace: each step goes out, runs and
  lands, then the answer arrives and the working folds away.
- **Legal content.** The reference's sample conversations were inherited sales
  content; the seeded sessions (`chat/sessions.ts`) and plans are rewritten around
  legal-brain's own contracts, vaults and playbooks, so every trace row and cite
  names something that exists in the app, and answer cards open the real
  contract, template or playbook.
- **Why not the SDK copilot.** `@unifyapps/app-builder-sdk/copilot` renders its own
  message UI and exposes no message stream, so it cannot drive Clavia's thread,
  trace and cites. Wiring a live model is its own phase once a headless API (or
  an agent endpoint) is available.
- The artifacts panel moved to phase 3, where its first real use — the playbook
  as an artifact — lands with it.

## Phase 3 notes

- **The canvas column.** `#main` is the reference's grid again — view, split,
  panel — and `artifact/artifactStore.ts` says what it shows. An artifact belongs
  to the route it was opened for; moving to another page closes it, as the
  reference's `go()` does. The split drags the panel's width.
- **A playbook is an artifact.** `/playbooks/:id` opens it full screen over the
  list (name menu, Edit with Chat, Publish). Edit with Chat opens its own
  conversation (`/chat/pb-ses-<id>`) with the playbook docked beside it (version
  menu, Publish, full screen, close); answer cards for a playbook open it there.
- **Versions** live on the playbook (`versions`, `published`), seeded with a past
  the way the reference seeds one. Typing changes the latest version; a change
  asked for in chat (`playbooks/playbookChat.ts` — hard line, a shorter term,
  another fallback, a new clause) makes a new one and marks the clause; an older
  version reads only, with Back to latest and Restore.
- **Data.** Clauses carry `fallbacks[]` (the reference's shape) in place of the
  single `fallback`; the old playbook page is gone.
- Not yet ported from the page: selecting text to ask for a change, dragging on
  the sheet itself and by section in the index, the resizable index edge, search
  hit highlighting, and proposals from reviews. They come with phase 5's review.

## Phase 4a notes

- The reference's contract page *is* its review pane (the document beside the
  playbook check), so the contract page moves to phase 5 with Review; phase 4 is
  split into 4a (the detail pages here) and 4b (Intake).
- `ListPage` is now `ListPage` + `ListTable`: detail pages use the same table,
  and a tab can show something other than rows (a vault's Review).
- Vaults, projects and templates have stores; the template seed is regenerated
  from the reference (its fuller bodies), keeping each template's version.
- A project's chats and a template's Create Draft open as conversations (the
  draft in the answer itself, since documents have no canvas yet).
- `/vault/:id`, `/projects/:id`, `/templates/:id` and `/templates/:id/use`;
  the old template pages are removed.

## Phase 4b notes

- **The seed is the reference's own.** Intake data is built at runtime in the
  reference by many functions (seeds, stories, splits, channels, rules). Rather
  than port them, the reference's scripts were evaluated once in Node — with a
  stub for the DOM — and `mxIntake()`'s result written to `data/intake.ts`:
  14 requests with their documents (every version's text), activity, people,
  Word comments, pipelines and counterparty facts. Dates are as of 27 Oct 2026.
- New Request opens a blank request to fill in; the reference's Submit with
  Clavia chat comes in 4c, as do Compare, rounds and threaded comments.
- The Contracts module's own pages (contract detail, Review) stay as they are
  until phase 5.

## Phase 4c notes

- **Seed fixed.** The 4b seed had empty documents where the reference builds
  text through the DOM (the four contract-review requests' redlines, and the
  seeded "vA vs vB" comparisons). The Node dump now loads the reference's review
  data and has a text-only DOM box, so every version carries its text; the
  seeded comparisons step through real changes.
- **Rounds** (a counterparty's redline read clause by clause against the
  playbook) open in the reference's review pane, so they move to phase 5 with it.
- New requests start with a first draft from the matching template when they are
  on our paper, as the reference does. Uploaded files are kept by name; reading
  their text comes with file storage.
