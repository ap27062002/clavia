---
id: cases.send-to-clavia-open-chat
kind: cases
slice: slice.send-to-clavia-open-chat
change: chg.2026-11-20.send-to-clavia-open-chat
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.send-to-clavia-open-chat

## 1. What changes
Send to Clavia (LB-267) navigated to the chat route the page was already on, so the thread stayed mounted on its existing chat and its brief was dropped, appearing to do nothing (Saumya's Slack thread, 20 Nov, round 2); split out of PR #828 into its own PR and slice

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived | other | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | none | unknown | hp.archived-playbook-not-blocked: the new rule reuses the "editor" who-may gate (`canOpenChat`) but, unlike the near-identical Edit with chat (which also checks `archived`), names no answer for an archived playbook; today the control is reachable and the chat openable on an archived playbook, with no book row saying whether that is right | q.obj-lb-playbook-send-to-clavia-archived | one-way | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (!canOpenChat \|\| archived) return" |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement | other | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | none | unknown | hp.no-server-side-who-may-check: the who-may gate (owner, or Admin/Contributor on the chat) is a screen-only condition; nothing in the book or the code refuses a Commenter, or anyone, who calls the send path directly, bypassing the hidden control, the way the playbook edit, import and restore automations check `obj-lb-playbook.c.may-edit` | q.obj-lb-playbook-send-to-clavia-server-enforcement | one-way | findings:part-2-playbooks.md "nothing in the book names a server-side check that refuses a Commenter who calls the send path directly, bypassing the hidden UI control" |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click | other | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | none | unknown | a deliberate re-click of Send to Clavia on the same thread (reopening the "⋯" menu, since it closes after the first pick, and picking the item again) calls `navigate()` a second time, which React Router gives a fresh `location.key` even for the same route; `briefKey={navKey}` changes with it, so `<SendOnce key={briefKey}>` remounts and the `wasSent`/`markSent` guard (keyed on `navKey`) cannot see the two clicks as one — the thread is sent twice into the already-open chat. There is no busy/disabled gate on this control (unlike the sibling actions reply/resolve/edit/post, all `useOneAtATime()`-gated), and nothing in the UI marks the thread "already sent," so a person unsure whether the first click worked is realistically prompted to click again. Whether a repeat click should be blocked, debounced, or shown as already-sent is a product call, the same shape of door as the `k.same-time` row beside it | q.obj-lb-playbook-send-to-clavia-repeat-click | one-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "const unsent = useMemo(() => !wasSent(navKey), [navKey])" |
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time | other | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | none | unknown | a second, different thread clicked before the first click's chat is saved remounts the one `SendOnce` under a new key, and its cleanup cancels the first thread's pending send before it fires; the first thread's words never reach the chat, with no error and no retry shown, and this is a race the code leaves unsettled (hp.concurrent-threads-race-loses-first-send). Choosing how to fix a silent drop (queue the second until the first lands, block the second click, or show an error) is a product call, not one the book or the code already makes | q.obj-lb-playbook-send-to-clavia-same-time | one-way | fe:clavia/playbooks/PlaybookAgentThread.tsx "key={chatId ?? 'new'}" |

## 8. Questions

```question
id: q.obj-lb-playbook-send-to-clavia-archived
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived]
ask: Edit with chat refuses to open on an archived playbook (`if (!canOpenChat || archived) return`), but Send to Clavia, gated by the same `canOpenChat`, does not check `archived` at all — an owner or chat Admin/Contributor viewing an archived playbook's newest version can still send a thread into its chat and write there. Should Send to Clavia be blocked on an archived playbook too, the same as Edit with chat?
options: [yes, block it on an archived playbook, the same as Edit with chat (recommended); no, leave it open on an archived playbook too, since the chat itself is not archived]
recommended: yes, block it on an archived playbook, the same as Edit with chat (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
```

```question
id: q.obj-lb-playbook-send-to-clavia-server-enforcement
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement]
ask: Send to Clavia's who-may gate (the owner, or anyone who may send in the playbook's own chat) is checked only in the UI (`canOpenChat`, `PlaybookArtifact.tsx`/`PlaybookComments.tsx`). Nothing refuses a Commenter, or anyone else, who calls the send path directly, bypassing the hidden control — the way the playbook edit, import and restore automations already check `obj-lb-playbook.c.may-edit` server-side (on QA; Atlas LB-637 notes UAT still lags). Does Send to Clavia need the same server-side check, or is a UI-only gate accepted for this action?
options: [yes, add a server-side check that refuses anyone who may not send in the chat (recommended); no, a UI-only gate is accepted for this action, as it is accepted on some environments for Edit with chat today]
recommended: yes, add a server-side check that refuses anyone who may not send in the chat (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
```

```question
id: q.obj-lb-playbook-send-to-clavia-same-time
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time]
ask: On a playbook with no chat yet, Send to Clavia on one thread, then quickly on a second, different thread before the first chat has been reported back and saved, silently drops the first thread — its words never reach the chat, with no error and no retry. How should this be fixed?
options: [queue the second thread's send until the first click's chat is saved, then send it too (recommended); block a second Send to Clavia click while an earlier one on this playbook has not finished sending, with a message saying why; show an error after the fact so the person knows the first thread did not go and can resend it by hand; accept today's behaviour: the window only exists on a playbook's first-ever Send to Clavia, before any chat is saved, and is narrow enough to leave as is]
recommended: queue the second thread's send until the first click's chat is saved, then send it too (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
```

```question
id: q.obj-lb-playbook-send-to-clavia-repeat-click
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click]
ask: A deliberate re-click of Send to Clavia on the same thread, before any visible change (reopening the "⋯" menu, since it closes after the first pick, and picking the item again), is not caught by the once-per-click guard (`wasSent`/`markSent`, keyed on a fresh `navKey` each click) — the thread is sent a second time into the already-open chat, with no busy/disabled gate on the control and nothing in the UI showing it was already sent. Should a repeat Send to Clavia on the same thread be blocked, debounced or disabled after the first click, shown as "already sent," or left as today (send it again each time)?
options: [debounce or disable the control after the first click, the same way the sibling actions (reply, resolve, edit, post) are gated with `useOneAtATime()` (recommended); block a repeat click on the same thread outright, with a message saying it was already sent; show the thread as "already sent" after the first click, without blocking a deliberate repeat; accept today's behaviour: a repeat click sends the thread again each time]
recommended: debounce or disable the control after the first click, the same way the sibling actions (reply, resolve, edit, post) are gated with `useOneAtATime()` (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
```
