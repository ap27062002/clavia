---
slice: slice.request-page-ask-clavia-stale-chunk-reload
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb462
made_at: 2026-11-10T16:30:00Z
status: draft
slice_kind: bug
---

# Today: Ask about a request shows the error screen when the page is older than the last publish

The code was read on origin/main before PR #456; the quotes are on the PR branch, where every `lazy(() => import(...))`
of the app goes through one seam, `fe:lib/lazyWithReload.ts`.

## 1. The ask
> Typing a question in the 'Ask about RQ-1950' box on the request page opens an error screen: 'Something went wrong. TypeError: Failed to fetch dynamically imported module .../assets/AskAboutRequest-H5ObT85f.js'. Clicking Reload fixes it.

> Expected: The question is answered in the Ask panel (as in the reference app) without an error page.

(Atlas LB-462, under LB-270 "Intake QA | Identified Issues / Enhancements".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.request-page.ask-clavia.stale-chunk-after-publish | rule-differs | screen.request-page.ask-clavia | a request page left open across a publish still names the old build's hashed chunk of the ask screen; that file is gone, so the import behind lazy() fails and the page shows the app's error screen instead of the ask screen until the person presses Reload |

Seeds given to find_touched.py: screen.request-page.ask-clavia (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.ask-clavia | screens/part-4-requests.md | changes | seed; the box must reach the ask screen after a publish too; target text kept, the code must follow it | t.01, t.02, t.03 |
| feat.intake-work.scope.ask-clavia | part-4-requests/feature-intake-work.md | reads | added by reader: the gap row's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: the Ask box, its Enter and its focus prefetch |
| fe:App.tsx | n/a | n/a | yes | added by reader: the `/intake/:requestId/ask` route and the lazy ask screen |
| fe:lib/lazyWithReload.ts | n/a | n/a | yes | added by reader: the one seam on the PR branch (new file) |
| fe:clavia/artifact/viewersLazy.tsx | n/a | n/a | yes | added by reader: a brother, every viewer behind lazy |
| fe:word/WordPane.tsx | n/a | n/a | yes | added by reader: a brother, the Word pane's Ask and Playbook screens behind lazy |
| fe:clavia/chat/useComposerAttachments.ts | n/a | n/a | yes | added by reader: a brother, the jszip import a person waits on |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Enter in the Ask box goes to this request's own ask screen, with the typed words in the address. | screen.request-page.ask-clavia | fe:clavia/intake/RequestPage.tsx "onKeyDown={(e) => e.key === 'Enter' && askClavia()}" | yes |
| t.02 | The ask screen is a lazy chunk, loaded the first time the route opens. On origin/main it was a plain `lazy(() => import(...))`: after a publish the old chunk file is gone, the import fails, and React shows the error screen. On the PR branch the same import goes through `lazyWithReload`. | screen.request-page.ask-clavia | fe:App.tsx "const AskAboutRequest = lazyWithReload(() =>" | yes |
| t.03 | On the browsers' own stale chunk wording the page reloads once per failing chunk, remembered in sessionStorage; the same chunk failing again after the reload reaches the normal error screen, so the page never loops. | screen.request-page.ask-clavia | fe:lib/lazyWithReload.ts "store.getItem(STALE_CHUNK_RELOAD_KEY) === chunk) return false" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the box stores nothing; touched.json names no JSON id path | 0 |
| used-by | grep for `import('@/clavia/assistant/AskAboutRequest')` in app/src | 1 |
| history | the box and the reload write no history row | 0 |
| timer | none: nothing on a timer loads the chunk | 0 |
| shared-code | grep for `lazy(` and `await import(` in app/src | 1 |
| copy | none: the box copies nothing | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | the Ask box's focus | the ask screen's chunk | n/a | the request page loads the same chunk on focus, before Enter; in a build Vite's preload wrapper reports its failure through `vite:preloadError`, so the listener installed from App.tsx covers it too | screen.request-page.ask-clavia | fe:clavia/intake/RequestPage.tsx "onFocus={() => void import('@/clavia/assistant/AskAboutRequest')}" |
| h.02 | shared-code | every lazy screen of the app | the same plain `lazy()` on origin/main | n/a | the assistant, the playbook agent, the viewers, the Word pane's screens and the jszip import fail the same way after a publish; fixing the ask screen alone would leave them, so every one goes through the one seam | screen.request-page.ask-clavia | fe:clavia/artifact/viewersLazy.tsx "export const PlaybookArtifactLazy = lazyWithReload(() =>" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the box reached the error screen after a publish (the gap row). The book is right: the box goes to the ask screen (t.01). The PR branch makes it true (t.02, t.03). A code bug: no book row changes text.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
