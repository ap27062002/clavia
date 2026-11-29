---
id: dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard
kind: decision
title: A copy that cannot reach the clipboard says so, in the Publish dialog's URL row as in the Share dialog
status: agreed
---

# A copy that cannot reach the clipboard says so, in the Publish dialog's URL row as in the Share dialog

## 1. Question
The Publish Playbook dialog's URL row draws a copy icon, and Copy Link pill. When the browser refuses the clipboard write the icon stays on Copy link and nothing else changes: no line, no alert, no toast. The Share dialog's own copy says "Could not reach the clipboard." on the same refusal. What does the URL row's copy do when the clipboard cannot be reached?

## 2. Choice

```decision
id: dec.2026-11-29.the-url-copy-says-when-it-cannot-reach-the-clipboard
question: What does the Publish dialog's URL-row copy do when the clipboard cannot be reached?
options: [a refused clipboard write says "Could not reach the clipboard.", the same words as the Share dialog, and the copy icon's tick stays the success feedback | a failed copy falls back to selecting the link text, so the person can copy it by hand]
chosen: a refused clipboard write says "Could not reach the clipboard.", the same words as the Share dialog, and the copy icon's tick stays the success feedback
reason: engineering decided on 2026-11-29 (Harshal Kotti, Atlas LB-1261, option A): the refused write reports itself in the Share dialog's own words, and the tick still marks only a copy that landed
door: two-way
decided_by: engineering
date: 2026-11-29
answers: []
changes: [screen.url-field.copied-copy-link]
may_change_if: a platform clipboard API lets the app read back what it wrote, so a failed write can be retried or the text selected for the person
```

## 3. Why
A copy is the one control on this row, and it writes nothing, so the only thing at stake is whether the person knows the link did not reach the clipboard: nothing is stored, nobody is told, no permission changes and no data is lost. Two-way.

The row's words are already the app's: `CLIPBOARD_FAILED` in `@/data/playbookAccess` is "Could not reach the clipboard.", and the Share dialog's Copy Link (`@/clavia/playbooks/playbookRowDialogs.tsx`) already says them. The URL row passed an empty callback to the shared helper, so the same refusal said nothing at all there. The fix is the word's own home, `copyPlaybookLink`, called with the word it already knows how to say.
