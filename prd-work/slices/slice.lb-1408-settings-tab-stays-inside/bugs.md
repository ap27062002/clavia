---
slice: slice.lb-1408-settings-tab-stays-inside
kind: bugs
---

# Bugs: slice.lb-1408-settings-tab-stays-inside

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.settings-window-does-not-trap-tab | S1 | In Settings › General a lawyer using only keys reached the last box (#sm-notes) and the next Tab left the window for the page body, though the window is marked aria-modal="true" and its own screen row says Tab moves through its controls (Atlas LB-1408, caught by the automated QA run of 2026-11-28, case qa.ui.settings-app.keyboard-tab-order-and-escape) | fe:clavia/shared/ClaviaDialog.tsx "if (e.key !== 'Escape') return" | code | book is right: screen.settings.k.keyboard | n/a | n/a |
