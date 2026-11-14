---
slice: slice.lb-835-playbook-search
bug: bug.playbook-search-freeze
finder: finder-a
angle: by code
kind_of_miss: a per-item DOM read interleaved with a per-item DOM write with no batching (layout thrashing), or a single state flag/click that unfolds, un-virtualizes or re-filters an entire long list at once with no size cap or debounce
---

| place | why it may be the same miss |
|---|---|
| fe:clavia/playbooks/PlaybookView.tsx:flip-useLayoutEffect | `for (const el of sheetRows(f.sec)) { ... const now = el.getBoundingClientRect().top ... el.animate([...], {...}) }` — loops every sheet row (clauses/sections, same screen and same scale as the search bug, up to ~700) reading layout per row and immediately starting a WAAPI animation (a style/transform write) on that same row before moving to the next. |
| fe:clavia/playbooks/PlaybookView.tsx:sheetLift | `const hr = head.getBoundingClientRect(); const er = el.getBoundingClientRect()` then later in the same drag-start path `flip.current = { ..., before: tops(sec), ... }` and `setSdrag({...})` trigger a re-render/DOM write right after these reads; called once per drag-start, but sits in the same read-heavy area as the loop above. |
| fe:clavia/intake/tabGaps.ts:alignBlock | `gaps.forEach((g, i) => { const at = g.getBoundingClientRect().left; ...; g.style.width = ... })` — for every tab-gap span in a block, reads `getBoundingClientRect()` and `getComputedStyle(g).fontSize`, then writes `g.style.width` in the same iteration, before reading the next gap's rect. `alignTabs` calls this once per block found on the page, so a page with many signature/tab blocks repeats the thrash block by block. |
| fe:clavia/intake/CommentsPane.tsx:threadLines-draw | `rows.forEach((rw, i) => { const f = rw.querySelector('.wd-av')?.getBoundingClientRect(); if (f) rw.style.setProperty('--c', ...rw.getBoundingClientRect().top...); rw.classList.toggle(...) })` — for every reply row in a comment thread, reads two `getBoundingClientRect()`s then writes a custom property and toggles a class on the same row before the next iteration. |
| fe:clavia/chat/CopilotDock.tsx:markWordless | `for (const b of chat.querySelectorAll(USER_BUBBLE)) { ... const none = hasNoWords(words.textContent ?? '') && !words.querySelector('img'); if (none) b.dataset.lbNoWords = ''; else delete b.dataset.lbNoWords }` — loops every user message bubble in the chat, reading `textContent`/`querySelector` and writing a `dataset` attribute (which can affect CSS-driven layout via `clavia.css`) per bubble, called on every `look()` pass (markWordless + asking + style writes in `measure()` run back to back on mutation/scroll). |
| fe:clavia/playbooks/PlaybookView.tsx:sheetPlace-under | `const under = (el) => { const r = el.getBoundingClientRect(); return d.y < r.top + r.height / 2 }` used inside `.find(under)` over `.pbv-cl, .pbv-sec-head` — read-only per item during a pointer-move drag handler, not an interleaved write, but runs every pointer-move frame over every clause row, so flagged as a possible variant (no batching, scales with clause count) even though it may be a false positive since no write is interleaved. |

Note: `app/src/clavia/intake/docxRuns.ts` (`tableLook`, `readDocxLook`) and `app/src/clavia/shared/ListPage.tsx` (`useFitColumns`) were also checked — both loop over many DOM nodes calling `getComputedStyle`/`getBoundingClientRect`, but all writes happen in a single batch after the read loop finishes, so they look correctly separated and are not listed as candidates.
