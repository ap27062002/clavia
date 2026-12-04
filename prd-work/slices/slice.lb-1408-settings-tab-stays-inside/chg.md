---
id: chg.2026-12-03.lb-1408-settings-tab-stays-inside
kind: change
title: Tab stays inside the Settings window
slice: slice.lb-1408-settings-tab-stays-inside
status: open
---

# Tab stays inside the Settings window

## 1. Why
LB-1408 (QA run 2026-11-28, case qa.ui.settings-app.keyboard-tab-order-and-escape): a lawyer using only
keys in Settings › General went past the last box and landed on the page body, though the window is
marked `aria-modal="true"`. The book's screen row already says Tab moves through the window's controls,
and the standard window keys were settled by engineering on LB-1331; the window simply never called the
trap the six pickers use. No book row changes: the code now follows the row as written. The fix is in
`app/src` only — `fe:clavia/settings/SettingsModal.tsx` gives the window the shared focus trap; no
backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.settings.k.keyboard | changed | screens/part-9-settings.md | target text kept; the code must follow it: "Tab moves through them, leaving a box with Tab saves it, and Escape closes the modal" already means Tab stays on the window's own controls, and the window now traps Tab there; why: rule-differs:screen.settings.k.keyboard.lb-1408, t.01, t.02, t.03, d.01, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-12-03.lb-1408-settings-tab-stays-inside
why: after the last box on General, Tab left the Settings window for the page body; the window now traps Tab on its own controls
decisions: []
added: []
changed: [screen.settings.k.keyboard]
removed: []
```

The row reads as it is written on its page today; only the code changes.
