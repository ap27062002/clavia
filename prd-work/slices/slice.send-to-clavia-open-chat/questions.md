---
slice: slice.send-to-clavia-open-chat
kind: questions
made_by: make-decisions
date: 2026-11-20
skill_version: git:746d10f0 files:882d9a07
---

# Questions for the person: slice.send-to-clavia-open-chat

4 questions, all one-way doors S2 (decide-cases) already marked one-way. Each blocks one
`.k.` row of `obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat` in
`cases.md` section 7. While nobody answers, that row stays `unknown` and the gap it names
(archived playbooks stay reachable, no server-side who-may check, a repeat click resends the
brief, a second thread can silently drop) ships as today's code, unchanged.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.obj-lb-playbook-send-to-clavia-archived | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived | yes, block it on an archived playbook, the same as Edit with chat | wait |
| 1 | q.obj-lb-playbook-send-to-clavia-server-enforcement | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement | yes, add a server-side check that refuses anyone who may not send in the chat | wait |
| 1 | q.obj-lb-playbook-send-to-clavia-repeat-click | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click | debounce or disable the control after the first click, the same way reply/resolve/edit/post are gated with `useOneAtATime()` | wait |
| 1 | q.obj-lb-playbook-send-to-clavia-same-time | obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time | queue the second thread's send until the first click's chat is saved, then send it too — and if it is still queued when the page is left (tab closed, navigated away, or the first chat's save itself fails), show the person an error instead of losing it silently | wait |

## q.obj-lb-playbook-send-to-clavia-archived

```question
id: q.obj-lb-playbook-send-to-clavia-archived
slice: slice.send-to-clavia-open-chat
cases: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived, hp.archived-playbook-not-blocked]
ask: Edit with chat refuses to open on an archived playbook (`if (!canOpenChat || archived) return`), but Send to Clavia, gated by the same `canOpenChat`, does not check `archived` at all — an owner or chat Admin/Contributor viewing an archived playbook's newest version can still send a thread into its chat and write there. Should Send to Clavia be blocked on an archived playbook too, the same as Edit with chat?
options: [yes, block it on an archived playbook, the same as Edit with chat (recommended); no, leave it open on an archived playbook too, since the chat itself is not archived]
recommended: yes, block it on an archived playbook, the same as Edit with chat (recommended)
default_if_no_answer: wait
reference: silent: what Send to Clavia does on an archived playbook
read:
- pm:answers.md
- pm:request-2026-11-02-who-may-change-a-request.md
- pm:request-2026-11-06-lb-498-reopen-playbook-thread.md
- pm:request-2026-11-11-lb-568-569-playbook-list.md
- pm:request-2026-11-11-lb-576-edit-with-chat-opening.md
- pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md
- pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md
reference_option: none
searched: [archived, Send to Clavia, canOpenChat, chat]
door: one-way
door_tests:
- stored data: yes, a message is written into the chat's own stored turns while the playbook sits in a state (archived) the book elsewhere treats as frozen (clauses, title and description are all read only there)
- people part way: no, nothing here has members, a run or a queue
- deletes data: no, nothing is removed
- sends to real people: yes, the thread's words are sent, as a chat message, to everyone who can read that chat (an Admin/Contributor who is not the owner, a Commenter), on a playbook the PM has already decided should otherwise be frozen
- money: no, nothing is charged
- law or privacy: no, the message is the person's own comment thread text, read already by people who already read that chat; no new personal data and no new audience
- permissions: yes, the question is whether archived state removes a right (to send into the chat via this control) that today's code still grants
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.archived]
who: the PM team
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana owns playbook P1, archived by a Legal Admin. P1's chat is still shared with Ben as a
Contributor. Ben opens P1's newest (archived) version, opens a comment thread Cal left on a
clause, and picks Send to Clavia. Today the `canOpenChat` gate that guards the control checks
only who may send in the chat, never `archived`; Edit with chat, gated by the same variable,
adds `&& !archived` on top of it. The result: Ben's pick opens P1's chat and writes the thread
into it as a message, on a playbook whose clauses, title and description cannot otherwise be
touched while archived.

### 2. Who is hurt, and how many
Anyone who could already send in an archived playbook's chat before this fix shipped (its owner,
plus any Admin/Contributor share role on that chat) can still do this one thing the archived
state was meant to freeze. Today the book already treats an archived playbook's clauses, title,
description and Share as frozen (`obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only`,
section 598's row-menu rule). The count is every archived playbook whose chat still has an
Admin or Contributor besides the owner — unknown: count on the tenant, but not zero, since
sharing a chat is a normal path to editorship (`obj-lb-playbook.c.may-edit`).

### 3. What the reference product does
silent. Legal Brain copies no other product (`reference.name`: "the Legal Brain PM team",
`reference.aliases`: `["pm"]`); for a new app with no reference product, the PM team's own
answers are the reference. I grepped `pm:answers.md` for "archived" (section on playbooks:
archive/restore/publish-refuses/clauses-read-only/title-read-only/editor-sees-archived) and
found nothing naming Send to Clavia, a chat, or a comment thread sent into a chat on an archived
playbook. I opened every page `list_open.py` listed for this question
(`pm:request-2026-11-06-lb-498-reopen-playbook-thread.md`,
`pm:request-2026-11-11-lb-568-569-playbook-list.md`,
`pm:request-2026-11-11-lb-576-edit-with-chat-opening.md`,
`pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md`,
`pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md`) and
`pm:request-2026-11-02-who-may-change-a-request.md`; none mentions Send to Clavia on an archived
playbook. The PM has answered the *shape* of "archived freezes editing" repeatedly (clauses read
only, title/description read only, Share withheld, Publish refused) but never this exact control.

### 4. What our code does today
obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat (status: today) names
no archived case. The code: fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const canOpenChat = !!row && (isOwner(row, me.userId) || !!chat.rights?.canSend) && !open.published" gates both the on-screen chat-open button and, through `isOwner={canOpenChat}` passed to
`PlaybookComments.tsx`, Send to Clavia's `onSend={canComment && isOwner ? () => onSendToClavia(...) : undefined}`.
Edit with chat checks `if (!canOpenChat || archived) return` (hard-parts.md, code.3, lines
~311-314 of the same file); Send to Clavia's own guard is `if (!canOpenChat) return` (lines
~354-358), with no `archived` term. So today an archived playbook still offers and runs Send to
Clavia for anyone `canOpenChat` lets in.

### 5. Options
1. Block it on an archived playbook, the same as Edit with chat (`!canOpenChat || archived`),
   matching the near-identical sibling control exactly.
2. Leave it open on an archived playbook, since the chat itself (a `service_hub_case`, not a
   playbook field) is never archived and the thread being sent is the playbook's *comment*
   thread, which this slice's own hard-parts note is untouched by archiving
   (hp.archived-playbook-not-blocked does not claim the comments panel itself is hidden).

### 6. Cost to people part way through
Nothing here has members, a run or a queue a person sits inside. The only "part way" state is
the playbook's own lifecycle (draft/live/archived), already covered above.

### 7. Data shape and undo
No new stored shape either way: the chat's turn list already exists, and a message sent today
(option 2) stays in the chat's own history whatever is decided later — a later switch to option
1 only stops new sends, it cannot erase a turn already sent. So choosing option 1 now undoes
nothing already in the chat; choosing option 2 and reversing it later leaves every earlier send
permanently in the chat (a chat message cannot be un-sent). That irreversibility of past sends
is itself why this is one-way.

### 8. Law and privacy
n/a: the thread's words are the person's own comment text, already readable by everyone the
chat is shared with; Send to Clavia changes where it is read, not who may read the playbook or
the chat, and it adds no new personal data field. No GDPR or bulk-sender rule is engaged.

### 9. Pick and why
Not mine to pick — one-way door. I note the recommended option (1, matching Edit with chat) is
consistent with every other PM answer about archived playbooks freezing editing (clauses, title,
description, Share, Publish). Pre-mortem if the PM instead confirms option 2: three months from
now, an editor sends a thread into an archived playbook's chat, the chat's history now holds a
turn made after the playbook was meant to be frozen, and nobody can tell from the chat alone that
the playbook was archived when it happened. Guard, if the PM picks option 2 anyway: the chat
message or its surrounding UI should say the playbook was archived at the time.

### 10. Proof that it works
Given an archived playbook P1 whose chat is shared with Ben as a Contributor, and a comment
thread T1 on one of P1's clauses,
When Ben opens P1 and picks Send to Clavia on T1,
Then (if the answer is "block"): the control is not offered, or picking it is refused with a
reason naming the archived state, and T1's words are never written into the chat; (if the answer
is "leave open"): T1 is sent into P1's chat exactly as it is on a draft or live playbook.

---

## q.obj-lb-playbook-send-to-clavia-server-enforcement

```question
id: q.obj-lb-playbook-send-to-clavia-server-enforcement
slice: slice.send-to-clavia-open-chat
cases: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement, hp.no-server-side-who-may-check]
ask: Send to Clavia's who-may gate (the owner, or anyone who may send in the playbook's own chat) is checked only in the UI (`canOpenChat`, `PlaybookArtifact.tsx`/`PlaybookComments.tsx`). Nothing refuses a Commenter, or anyone else, who calls the send path directly, bypassing the hidden control — the way the playbook edit, import and restore automations already check `obj-lb-playbook.c.may-edit` server-side (on QA; Atlas LB-637 notes UAT still lags). Does Send to Clavia need the same server-side check, or is a UI-only gate accepted for this action?
options: [yes, add a server-side check that refuses anyone who may not send in the chat (recommended); no, a UI-only gate is accepted for this action, as it is accepted on some environments for Edit with chat today]
recommended: yes, add a server-side check that refuses anyone who may not send in the chat (recommended)
default_if_no_answer: wait
reference: silent: whether Send to Clavia, or any playbook write, needs a server-side who-may check
read:
- pm:answers.md
- pm:request-2026-11-06-lb-498-reopen-playbook-thread.md
- pm:request-2026-11-02-who-may-change-a-request.md
- pm:request-2026-11-11-lb-568-569-playbook-list.md
- pm:request-2026-11-11-lb-576-edit-with-chat-opening.md
- pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md
- pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md
reference_option: none
searched: [server-side, may-edit, enforcement, Commenter]
door: one-way
door_tests:
- stored data: no, no new field or shape; the question is only who is refused before a write
- people part way: no, nothing here has members, a run or a queue
- deletes data: no, nothing is removed
- sends to real people: yes, a Commenter who bypasses the hidden control still gets their words sent, as a chat message, to everyone sharing that chat, which the UI gate exists to prevent
- money: no, nothing is charged
- law or privacy: no, the bypass sends the same kind of message (the person's own thread text) a legitimate send would; no new personal data category
- permissions: yes, this is exactly "who may do it" (who_may) — whether a Commenter's send is refused or allowed once the hidden UI control is skipped
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.server-enforcement]
who: the PM team
batch: 1
status: open
answer: none
```

### 1. Restate the case
Cal is a Commenter on P1's chat (may read and comment on the playbook, may not send in the
chat, `obj-lb-playbook.c.may-edit` denies her, `dec.2026-11-13.a-chat-commenter-reads-the-playbook-only`).
The screen never shows her Send to Clavia (`isOwner={canOpenChat}` is false for her, so
`onSend` is `undefined`). But nothing described in the book or the code refuses the underlying
write if Cal (or a script, or a crafted call) reaches the same send path another way, bypassing
the hidden control.

### 2. Who is hurt, and how many
Every Commenter on every playbook's chat — unknown: count on the tenant, but by definition at
least one person per chat that has any Commenter share role, since a Commenter is explicitly
denied send rights by the PM's own 2026-11-13 answer ("commentor should not be able to edit the
playbook"). The ones hurt are whoever that chat is shared with: they get the Commenter's words
in the chat as if the Commenter were allowed to send them.

### 3. What the reference product does
silent. I grepped `pm:answers.md` for "server", "enforc", "may-edit", and "LB-637" (the exact
terms in this row's own evidence) and found only the general `obj-lb-playbook.c.may-edit` rule's
own self-reported gap text ("The screens check it; the server checks it in the edit, import and
restore automations on QA only, and UAT's copies still let the owner alone"), which is a code/book
status note, not a PM answer about Send to Clavia specifically. I opened every page
`list_open.py` listed (`pm:request-2026-11-06-lb-498-reopen-playbook-thread.md`,
`pm:request-2026-11-02-who-may-change-a-request.md`,
`pm:request-2026-11-11-lb-568-569-playbook-list.md`,
`pm:request-2026-11-11-lb-576-edit-with-chat-opening.md`,
`pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md`); none asks or answers whether Send to
Clavia, or any playbook write path, needs server-side enforcement beyond the UI gate. The PM has
decided the *rule* (a Commenter may not send) but never been asked whether it must be enforced
anywhere but the screen.

### 4. What our code does today
obj-lb-playbook.r.every-write-checks-the-editor (status: decided,
dec.2026-11-02.who-may-see-and-change-a-playbook) already says every *write to a playbook and
its clauses* should go through an automation that checks obj-lb-playbook.c.may-edit
server-side. obj-lb-playbook.c.may-edit's own text says this is built for edit, import and
restore "on QA only" (UAT still lags, Atlas LB-637). Send to Clavia does not write the playbook
at all — it writes a chat message — so it is not covered by that rule or by any automation named
in this book. Nothing server-side stands between a direct call and the chat write.

### 5. Options
1. Add a server-side check (the same shape as the playbook-write automations) that refuses
   anyone who may not send in the chat, before the message is written.
2. Accept a UI-only gate for this one action, as is already true in practice for Edit with chat
   on UAT (LB-637).

### 6. Cost to people part way through
Nothing here has members, a run or a queue a person sits inside.

### 7. Data shape and undo
No new stored shape. A chat message, once sent by a bypass, is permanently in the chat's history;
adding the server check later stops new bypasses but cannot erase an earlier one. That
irreversibility (a sent message cannot be un-sent) is itself a reason this cannot be decided by
an agent on "no cost either way."

### 8. Law and privacy
n/a: the message content is the Commenter's own comment thread text, which the Commenter may
already write and which the chat's existing members may already read; the bypass changes who can
write into the chat, not what personal data moves.

### 9. Pick and why
Not mine to pick — one-way door, and a permissions question by name. I note the recommended
option matches the pattern the book already sets for playbook writes
(`obj-lb-playbook.r.every-write-checks-the-editor`) and the finding this row cites
(F-2026-11-20-204417) was raised independently by a proof reviewer precisely because no
server-side check is described. Pre-mortem if left UI-only: three months from now a Commenter
(or an automated client) finds the send path does not check the role, sends messages into chats
they could never see through the screen's control, and the gap is indistinguishable from
"working as designed" until someone reads this exact row.

### 10. Proof that it works
Given Cal, a Commenter on P1's chat with no send right,
When a call to Send to Clavia's underlying send path is made directly as Cal, bypassing the
screen,
Then (if the answer is "add server-side check"): the write is refused, the same way a Commenter's
direct write to the playbook is refused, and nothing is written into the chat; (if the answer is
"UI-only accepted"): the write proceeds, and the book says so plainly as a known, accepted gap.

---

## q.obj-lb-playbook-send-to-clavia-repeat-click

```question
id: q.obj-lb-playbook-send-to-clavia-repeat-click
slice: slice.send-to-clavia-open-chat
cases: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click, hp.double-click-resends-the-brief]
ask: A deliberate re-click of Send to Clavia on the same thread, before any visible change (reopening the "⋯" menu, since it closes after the first pick, and picking the item again), is not caught by the once-per-click guard (`wasSent`/`markSent`, keyed on a fresh `navKey` each click) — the thread is sent a second time into the already-open chat, with no busy/disabled gate on the control and nothing in the UI showing it was already sent. Should a repeat Send to Clavia on the same thread be blocked, debounced or disabled after the first click, shown as "already sent," or left as today (send it again each time)?
options: [debounce or disable the control after the first click, the same way the sibling actions (reply, resolve, edit, post) are gated with `useOneAtATime()` (recommended); block a repeat click on the same thread outright, with a message saying it was already sent; show the thread as "already sent" after the first click, without blocking a deliberate repeat; accept today's behaviour: a repeat click sends the thread again each time]
recommended: debounce or disable the control after the first click, the same way the sibling actions (reply, resolve, edit, post) are gated with `useOneAtATime()` (recommended)
default_if_no_answer: wait
reference: silent: what happens when the same control is picked a second time on the same thread
read:
- pm:answers.md
- pm:request-2026-11-06-lb-498-reopen-playbook-thread.md
- pm:request-2026-11-11-lb-568-569-playbook-list.md
- pm:request-2026-11-11-lb-576-edit-with-chat-opening.md
- pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md
- pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md
reference_option: none
searched: [debounce, double-click, repeat click, Send to Clavia]
door: one-way
door_tests:
- stored data: no, the chat's own turn list is written the same way either time; no new field
- people part way: no, nothing here has members, a run or a queue
- deletes data: no, nothing is removed
- sends to real people: yes, a second, identical message is written into the chat and read by everyone it is shared with, exactly the kind of resend the original bug report (LB-267, round 2) already flagged as a problem from the other direction
- money: no, nothing is charged
- law or privacy: no, the message is the person's own already-sent thread text, read by people who already read that chat
- permissions: no, the same people may send either way; this is about repetition, not who
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.repeat-click]
who: the PM team
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana picks Send to Clavia on thread T1 from the "⋯" menu. The menu closes. Unsure whether
anything happened (nothing in the UI confirms a send), Ana reopens "⋯" and picks Send to Clavia
on T1 again. Each pick is a fresh `navigate()` call with a fresh React Router `location.key`,
so `briefKey={navKey}` changes, `<SendOnce key={briefKey}>` remounts, and the
`wasSent`/`markSent` guard (keyed on that same `navKey`) sees two unrelated sends, not a repeat.
T1's words land in the chat twice.

### 2. Who is hurt, and how many
Everyone who reads the chat T1 was sent into sees the same thread's words twice. The trigger
(uncertainty about whether a silent click worked) is the same uncertainty LB-267's original bug
report was about, so this is not a rare path — it is the natural next thing a person does when
Send to Clavia gives no visible confirmation.

### 3. What the reference product does
silent. I grepped `pm:answers.md` for "debounce", "double-click", "double click", "repeat
click" and found nothing. I opened every page `list_open.py` listed
(`pm:request-2026-11-06-lb-498-reopen-playbook-thread.md`,
`pm:request-2026-11-11-lb-568-569-playbook-list.md`,
`pm:request-2026-11-11-lb-576-edit-with-chat-opening.md`,
`pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md`,
`pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md`); none discusses a repeat click
on Send to Clavia or on any sibling comment action. The book's rule for Send to Clavia itself
says "the thread goes in once for that click, and a reload of the same navigation never sends it
again" — it covers a reload, not a deliberate second click.

### 4. What our code does today
hard-parts.md hp.double-click-resends-the-brief, confirmed by reading the merged fix
(`git show 818a7482 -- app/src/clavia/playbooks/PlaybookAgentThread.tsx`) directly: the sibling
actions reply, resolve, edit and post are all gated through `useOneAtATime()`; Send to Clavia has
no such gate. Its only guard, `wasSent(navKey)`/`markSent(key)`
(`fe:clavia/playbooks/PlaybookAgentThread.tsx "const unsent = useMemo(() => !wasSent(navKey), [navKey])"`),
is keyed to a navigation key that is fresh on every `navigate()` call, so it cannot see two
clicks on the same thread as the same event.

### 5. Options
1. Debounce or disable the control after the first click, the same way reply/resolve/edit/post
   already are (`useOneAtATime()`).
2. Block a repeat click on the same thread outright, with a message saying it was already sent.
3. Show the thread as "already sent" after the first click, without blocking a deliberate repeat
   (lets a person resend on purpose, but tells them it already went).
4. Leave it as today: a repeat click sends the thread again each time.

### 6. Cost to people part way through
Nothing here has members, a run or a queue a person sits inside.

### 7. Data shape and undo
No new stored shape under any option; the difference is only whether a second send is allowed
to reach the chat. A message once sent (options 3 or 4, or option 1/2 if the gate has a bug)
stays in the chat's history; no later fix can remove a duplicate turn already sent. That is the
irreversible part of a "send," which is why this is one-way even though "add a disabled state"
sounds like ordinary UI work.

### 8. Law and privacy
n/a: the resend carries the same thread text the person already wrote and already a chat member
could read once; nothing personal or new is added.

### 9. Pick and why
Not mine to pick — one-way door, named by its own door test ("sends to real people": yes). I
note the recommended option (1) is the smallest change that matches how every sibling action in
this same panel already behaves, and directly prevents the resend rather than only labelling it
after the fact. Pre-mortem if left as today (option 4): three months from now, Saumya's original
report (Send to Clavia "appeared to do nothing") recurs in a new shape — this time the person,
unsure, clicks again, and the "fix" for the silent drop becomes a new silent duplicate.

### 10. Proof that it works
Given thread T1, not yet sent to Clavia,
When Ana picks Send to Clavia on T1, the menu closes, and she reopens "⋯" and picks Send to
Clavia on T1 again, before anything else changes on screen,
Then (if the answer is "debounce/disable" or "block"): T1's words appear in the chat exactly
once, and the second pick is refused or never offered; (if the answer is "show already sent"):
T1's words appear once after the first pick, the control then reads "already sent," and a
deliberate second pick (if allowed) sends it again on purpose; (if the answer is "accept
today"): T1's words appear in the chat twice, once per pick, and the book says this is accepted.

---

## q.obj-lb-playbook-send-to-clavia-same-time

```question
id: q.obj-lb-playbook-send-to-clavia-same-time
slice: slice.send-to-clavia-open-chat
cases: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time, hp.concurrent-threads-race-loses-first-send]
ask: On a playbook with no chat yet, Send to Clavia on one thread, then quickly on a second, different thread before the first chat has been reported back and saved, silently drops the first thread — its words never reach the chat, with no error and no retry. How should this be fixed?
options: [queue the second thread's send until the first click's chat is saved, then send it too — and if it is still queued when the page is left (tab closed, navigated away, or the first chat's save itself fails), show the person an error instead of losing it silently (recommended); block a second Send to Clavia click while an earlier one on this playbook has not finished sending, with a message saying why; show an error after the fact so the person knows the first thread did not go and can resend it by hand; accept today's behaviour: the window only exists on a playbook's first-ever Send to Clavia, before any chat is saved, and is narrow enough to leave as is]
recommended: queue the second thread's send until the first click's chat is saved, then send it too — and if it is still queued when the page is left (tab closed, navigated away, or the first chat's save itself fails), show the person an error instead of losing it silently (recommended)
default_if_no_answer: wait
reference: silent: what happens to the first of two concurrent sends when a resource is created by the first
read:
- pm:answers.md
- pm:request-2026-11-06-lb-498-reopen-playbook-thread.md
- pm:request-2026-11-11-lb-568-569-playbook-list.md
- pm:request-2026-11-11-lb-576-edit-with-chat-opening.md
- pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md
- pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md
reference_option: none
searched: [concurrent, race, same time, two people]
door: one-way
door_tests:
- stored data: no, no new field; the question is only ordering/retry logic around the existing chat_id write
- people part way: no, nothing here has members, a run or a queue
- deletes data: no, nothing is removed, but a message is silently lost, which is its own kind of loss (see step 7)
- sends to real people: yes, the fix for a dropped send is itself a send (queue-and-send-later, or a visible error); whichever is picked changes what the person who sent T1 actually gets
- money: no, nothing is charged
- law or privacy: no, the lost words are the sender's own comment thread text; no new personal data and no new audience
- permissions: no, the same person (already allowed to send) is affected either way; this is not about who may act
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat.k.same-time]
who: the PM team
batch: 1
status: open
answer: none
```

### 1. Restate the case
Playbook P2 has no `chat_id` saved yet. Ana picks Send to Clavia on thread T1. Before P2's new
chat is created and reported back (`onChat`) and saved, Ana (or another editor) picks Send to
Clavia on a different thread T2. The single `<SendOnce key={briefKey}>` element remounts under
T2's key before T1's send ever fires; T1's cleanup (`clearInterval(t)`) cancels its pending
poll-and-send. T1's words never reach the chat. No error. No retry.

### 2. Who is hurt, and how many
Whoever sent the first of 2 near-simultaneous Send to Clavia clicks on a playbook that has
never yet had a chat saved. Unknown: count on the tenant, but the window is real and matches the
original bug report's own shape (a brief appearing to do nothing, LB-267 round 2, 20 Nov) — the
difference from the slice's main fix is that this loss happens even after that fix, in the
narrower case of 2 different threads racing before the very first chat is saved.

### 3. What the reference product does
silent. I grepped `pm:answers.md` for "concurrent", "race", "same time", and "two people" and
found answers about concurrent *document* editing (`q.legal-document-reclaim-while-locking`,
`q.legal-document-update-rename-race`, `q.legal-template-update-same-time`) but none about two
chat sends racing on the same playbook. The closest PM pattern, on a race over a different
resource: `q.legal-document-update-rename-race` — "the developers' own judgement, once there is
a real multi-user test to run against" — and `q.legal-template-update-same-time` — "acceptable,
...a lost edit is a small, visible mistake, and whoever notices redoes it." Both of those,
though, are about a visible, redoable edit; T1 here is dropped with nothing visible for the
sender to notice, which is the opposite case these PM answers reasoned from (they accepted loss
specifically because it is "small, visible," and this loss is silent). I opened every page
`list_open.py` listed (`pm:request-2026-11-06-lb-498-reopen-playbook-thread.md`,
`pm:request-2026-11-11-lb-568-569-playbook-list.md`,
`pm:request-2026-11-11-lb-576-edit-with-chat-opening.md`,
`pm:request-2026-11-10-lb-527-edit-with-chat-new-chat.md`,
`pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md`); none covers this case directly.

### 4. What our code does today
hard-parts.md hp.concurrent-threads-race-loses-first-send, confirmed by reading
`PlaybookAgentThread.tsx` directly: while `brief` is set, `useLatestCase` is skipped
(`isNew || !!asked || !!brief`), so `chatId` stays `undefined` and `key={chatId ?? 'new'}` is
`'new'` across both clicks — the outer `<PlaybookCopilot>` does not remount, but the one
`<SendOnce key={briefKey}>` child does when T2's `navKey` lands, and its cleanup cancels T1's
pending send if it had not already fired. No error surfaces; the drop is silent.

### 5. Options
1. Queue T2's send until T1's chat is saved, then send T1 (and then T2) — and if T2 is still
   queued when the page is left (the sender navigates away, closes the tab, or T1's own chat
   save itself fails), show an error instead of letting T2 vanish the same way T1 does today.
   Without that second half, "queue" can turn one silent loss into two: an abandoned T1 leaves
   T2 waiting forever on an in-memory queue that itself does not survive the component
   unmounting, so T2 is dropped too, with still no error shown.
2. Block a second Send to Clavia click while an earlier one on this playbook has not finished,
   with a message saying why.
3. Show an error after the fact so the sender of T1 knows it did not go and can resend by hand.
4. Accept today's behaviour: the window only exists on a playbook's first-ever Send to Clavia,
   before any chat is saved, and is narrow enough to leave as is.

### 6. Cost to people part way through
Options 2-4 have nothing here with members, a run or a queue a person sits inside. Option 1
("queue") is the exception: choosing it creates a part-way state that does not exist today — T2's
brief sits queued, not yet sent, waiting on T1's chat to be saved. Its sender can be part way
through that wait when they navigate away, close the tab, or lose the page before T1's chat is
saved; the in-memory queue lives only in the mounted component, so on unmount it does not survive
either. Left unaddressed, that turns a single lost send into two. The option as written above
answers this the same way the rest of this question treats a lost send: a send still queued when
the page is left surfaces as an error, rather than disappearing a second time with nothing shown.

### 7. Data shape and undo
No new stored shape under options 1-3; option 1 adds in-memory queuing logic plus the same kind
of error UI as option 3, for the abandoned-queue case named in step 6; option 2 adds
a busy state, option 3 adds error UI. The thing that is not reversible is the loss itself: once
T1's send is cancelled and its author moves on believing nothing is wrong (today's behaviour, and
option 4 if chosen on purpose), there is no record anywhere that T1 was ever meant to be sent —
no stored draft, no log row — so recovering it later means the author must remember and retype
it. That silent, unrecoverable loss is exactly why this is one-way rather than a "just fix the
bug" two-way call: which of options 1-4 the PM wants changes what guarantee a sender gets, which
is a product promise, not only an implementation detail.

### 8. Law and privacy
n/a: the lost message is the sender's own comment thread text; no new personal data, no new
audience either way.

### 9. Pick and why
Not mine to pick — one-way door. I note the recommended option (1, queue) gives the strongest
guarantee (every click's words eventually reach the chat) without asking the person to notice and
retry, which matches the PM's general preference elsewhere for the system doing the retrying
over the person noticing a small loss (contrast with the accepted, *visible* losses in
`q.legal-document-update-rename-race` / `q.legal-template-update-same-time`, which this case does
not resemble because nothing here is visible to notice). Pre-mortem if option 4 is kept: three
months from now, two editors are refining a playbook together right after it is drafted — a
state that is common exactly when a playbook is new and `chat_id` is not yet saved — and one of
their sends vanishes with nothing in the UI, the same complaint (Send to Clavia "appears to do
nothing") that started this whole slice, just relocated to a narrower trigger.

### 10. Proof that it works
Given playbook P2 with no `chat_id` saved yet, and two threads T1 and T2 on different clauses,
When Ana picks Send to Clavia on T1, then, before P2's new chat is reported back and saved,
picks Send to Clavia on T2,
Then (if the answer is "queue"): the chat opens with T1's words sent first, then T2's, both
present once each; (if the answer is "block second click"): T2's click is refused with a message
saying a send is already in progress, and only T1 is sent until it finishes; (if the answer is
"show an error"): T1's words are missing from the chat, but Ana is shown an error saying T1 did
not send, with a way to resend it; (if the answer is "accept today"): T1's words are missing from
the chat, with no error, and the book names this as an accepted, narrow gap.
