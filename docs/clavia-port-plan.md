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
| 1 | Shell (rail, collapse, History, account), New Chat greeting, list pages for Playbooks, Templates, Contracts, Vault, Projects; real quill mark; data parity for playbooks, vaults, projects, contracts | `index.html`, `styles.css`, `app.js` (nav), `quill.js/.css`, `playbooks.js/.css` (list), `modules.js/.css` (lists), `*-data.js` | **This PR** |
| 2 | Chat: composer (+ menu, @ / tokens, model picker), threads, trace, History in the rail, artifacts panel and split | `composer.js/.css`, `app.js` (thread/home), `trace.js`, `artifacts.js/.css` | Next |
| 3 | Playbook as an artifact: clause index with sections and drag, the sheet (Starting Position / Not acceptable / Fallback 2…), versions, Edit with Chat, Publish | `playbook-view.js`, `playbooks.css`, `playbook-demo.js` | |
| 4 | Contracts and Intake: contract page, first pass, activity; Intake inbox, portal, rules, AI triage, compare; Templates and Vault/Project detail pages | `modules-work.js`, `intake-*.js`, `modules.js/.css` | |
| 5 | Review pane (redline against playbook), Agents (gallery, builder, chats, routing), Skills, Settings restyle | `review.js/.css`, `agents*.js/.css`, `skills*.js`, `settings*.js/.css` | |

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
