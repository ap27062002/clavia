---
id: dec.2026-11-26.undo-after-accept-keeps-its-copy-in-the-sidebars-memory
kind: decision
title: Undo after Accept changes keeps its copy in the sidebar's memory only
status: agreed
---

# Undo after Accept changes keeps its copy in the sidebar's memory only

## 1. Question
What does the Google Docs sidebar keep for Undo after Accept changes? (q.google-docs-add-on-settle-their-suggestion-undo-copy, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.undo-after-accept-keeps-its-copy-in-the-sidebars-memory
question: What does the Google Docs sidebar keep for Undo after Accept changes?
options: [as the Word pane: a copy of each changed paragraph in the browser for 14 days; a copy in the sidebar's memory only, so Undo goes when the sidebar closes; no copy: no Undo after Accept changes]
chosen: a copy in the sidebar's memory only, so Undo goes when the sidebar closes
reason: the PM's answer on a card, pm:answers.md "a copy in the sidebar's memory only, so Undo goes when the sidebar closes"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-settle-their-suggestion-undo-copy]
changes: [google-docs-add-on.settle-their-suggestion.r.undo-an-accept]
may_change_if: people lose too many accepts when the sidebar closes
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. The Word pane keeps a copy of each changed paragraph in the browser for 14 days, which keeps contract words on the person's computer. The sidebar keeps its copy in memory only, so no contract words are left behind, and Undo goes when the sidebar closes.
