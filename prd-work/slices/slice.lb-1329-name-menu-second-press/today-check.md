---
slice: slice.lb-1329-name-menu-second-press
kind: today-check
checker: lb-1329-checker
made_at: 2026-11-30T15:20:00Z
status: done
---

# Today check: a second press on the name leaves its name menu open

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.06, t.07 (6 of 7 claims).

Every claim was re-opened on the code as it stands on origin/main (010d8f8d2), before this slice's
fix lands, so the quotes are the ones the slice is written from.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `app/src/clavia/chat/ThreadScreen.tsx` holds `const openMenu = (anchor: HTMLElement, items: MenuEntry[]) => setMenu({ anchor, items })`, and `Title`'s own press calls it with no test of the open menu: the state is a plain `useState` setter, so a second press writes the same object again and the menu stays. |
| t.02 | yes | yes | yes | `app/src/clavia/chat/CaseChatHeader.tsx` line 118 holds `setMenu({ anchor: e.currentTarget, items })`, called from the name button's `onClick` on every press. Nothing reads the current `menu` before it, so the second press re-opens what is already open. |
| t.03 | yes | yes | yes | `app/src/clavia/assistant/AssistantScreen.tsx` holds `const open = (anchor: HTMLElement, items: MenuEntry[]) => setMenu({ anchor, items })`, and the `/assistant` name button calls `open(e.currentTarget, titleItems)` unconditionally. |
| t.04 | yes | yes | yes | `app/src/clavia/artifact/viewers/PlaybookArtifact.tsx` holds `setPop({ kind: 'title', anchor: e.currentTarget })` in the `deck-title-btn` press, with no test of the current `pop`. |
| t.06 | yes | yes | yes | `app/src/lib/menuOutside.ts` holds `return !inside.some((box) => !!box && box.contains(target))`, and `PopMenu` passes `anchor` among `inside`, so a press on the name is never an outside press. |
| t.07 | yes | yes | yes | `app/src/clavia/chat/PopMenu.tsx` holds `const t = setTimeout(() => document.addEventListener('click', close))`, a plain document listener that does fire for a press on the opener. A probe of `PopMenu` alone, with an opener that does **not** stop propagation, showed the menu closing on the second press — which is why the four title handlers, each of which does stop it, are the cause. |
