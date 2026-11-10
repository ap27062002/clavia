---
id: chg.2026-11-10.chat-turn-word-selection-chip-kept
kind: change
title: The Word pane's selected-text chip stays on the sent message
slice: slice.chat-turn-word-selection-chip-kept
status: open
skill_version: git:none files:e3b0c442
---

# The Word pane's selected-text chip stays on the sent message

## 1. Why
LB-534: in the Word add-in's Ask pane, the selected-text chip above a sent message went away while the
agent replied. The cause is in `@unifyapps/app-builder-sdk` 0.9.0: its user-message merge put the
server's `additional` in place of the local one, and the server's updates carry no `reference` (t.03).
The SDK's own source is fixed in unify-apps/www #34394 (0.10.0 and later).

The fix touches app/ only: a bun patch of the SDK's merge (`app/patches/@unifyapps%2Fapp-builder-sdk@0.9.0.patch`,
listed under `patchedDependencies` in `app/package.json`), and a test that reads the installed SDK
(`fe:ask/__tests__/sdkKeepsSelectionReference.test.ts`). No backend change. The patch goes when the app
moves to SDK 0.10.0 or later.

The book has no page for the Word Ask pane (sm.03, sm.20, sm.25 of
slice.chat-thread-word-pane-history-refetch). The rule below is a draft for write-prd, which must add it
with that page; nothing in prd/ is edited by hand.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-thread.ask.r.the-word-pane-selection-chip-stays-on-its-message | added | part-1-chat/chat-thread/ask.md | the chip the Word Ask pane puts above a sent message stays there while the agent replies and after; why: rule-differs:feat.chat-ask.scope.composer.word-selection-chip, d.01, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.chat-turn-word-selection-chip-kept
why: the Word pane's selected-text chip went away from the sent message while the agent replied
decisions: []
added: [chat-thread.ask.r.the-word-pane-selection-chip-stays-on-its-message]
changed: []
removed: []
```

### part-1-chat/chat-thread/ask.md, 2. Rules

#### chat-thread.ask.r.the-word-pane-selection-chip-stays-on-its-message · The Word pane's selected-text chip stays on the sent message
**When** somebody sends a message from the Word add-in's Ask pane with text selected in the document, **the system shall** show the selected-text chip above that message while the agent replies and after the reply ends.
