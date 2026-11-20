---
id: chg.2026-11-20.send-to-clavia-open-chat
kind: change
slice: slice.send-to-clavia-open-chat
title: Send to Clavia sends into the chat already open, not a dropped brief
status: open
---

# Send to Clavia sends into the chat already open

## 1. Why
Saumya's Slack thread (20 Nov, round 2) reported "send to clavia not working?". Send to Clavia
(LB-267) navigated to the chat route the page was already on, so the thread stayed mounted on
its existing chat and `brief={chatId ? undefined : brief}` dropped it — the button appeared to do
nothing. The book had **no row at all** for Send to Clavia: nothing it does was decided by a PM,
so the new rule below stays `today`, and its two who-may questions are answered but not `decided`
two-way (they are one-way door, PM-answered). This was split out of PR #828 into its own PR so
that PR's styling/loading-frame work could carry its own, smaller slice.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat | added | part-2-playbooks/obj-lb-playbook/00-about.md | who may use Send to Clavia, and that it sends into the chat already open, once per click |
| obj-lb-playbook.x.send-to-clavia-lands-in-the-open-chat | added | part-2-playbooks/obj-lb-playbook/00-about.md | example |
| obj-lb-playbook.x.a-reload-does-not-resend-the-brief | added | part-2-playbooks/obj-lb-playbook/00-about.md | example |
| q.obj-lb-playbook-send-to-clavia-commenter | added | part-2-playbooks/obj-lb-playbook/00-about.md | open question: may a Commenter use Send to Clavia |
| q.obj-lb-playbook-send-to-clavia-from-link-page | added | part-2-playbooks/obj-lb-playbook/00-about.md | open question: should Send to Clavia work from the published link page |

## 3. New and changed rows in full

```change
id: chg.2026-11-20.send-to-clavia-open-chat
why: Send to Clavia (LB-267) navigated to the chat route the page was already on, so the thread stayed mounted on its existing chat and its brief was dropped, appearing to do nothing (Saumya's Slack thread, 20 Nov, round 2); split out of PR #828 into its own PR and slice
decisions: []
added: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat, obj-lb-playbook.x.send-to-clavia-lands-in-the-open-chat, obj-lb-playbook.x.a-reload-does-not-resend-the-brief, q.obj-lb-playbook-send-to-clavia-commenter, q.obj-lb-playbook-send-to-clavia-from-link-page]
changed: []
removed: []
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 9. Always-true rules

#### obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat · Send to Clavia sends a comment thread into the playbook's own chat, as the person, once per click
**When** the owner, or anyone who may send in the playbook's own chat (an Admin or a Contributor share role), picks Send to Clavia on a comment thread while they may comment on the version they are reading, **the system shall** open the playbook's own chat — the one already open on this route and page, if any, else a new one — and send the thread there as a message, as the person who pressed it; the thread goes in once for that click, and a reload of the same navigation never sends it again, but opens the playbook's chat as usual (LB-267, round 2, 20 Nov). Send to Clavia is never offered on the playbook's published link page.

```example
id: obj-lb-playbook.x.send-to-clavia-lands-in-the-open-chat
rules: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"; its chat is already open beside it, with turns already in it
  - Cal left a comment thread on one of its clauses
when: Ana picks Send to Clavia on Cal's thread
then:
  - the thread's words are sent, as Ana, into the chat already open beside the playbook
  - no new chat is started
proof: none
```

```example
id: obj-lb-playbook.x.a-reload-does-not-resend-the-brief
rules: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat]
case: same-time
states: [obj-lb-playbook.s.draft]
given: Ana just sent Cal's thread with Send to Clavia, and it shows in the chat
when: Ana reloads the page
then:
  - the playbook's chat opens as it is, with the sent message already in it
  - the thread is not sent a second time
proof: none
```

### part-2-playbooks/obj-lb-playbook/00-about.md, 14. Open questions

```question
id: q.obj-lb-playbook-send-to-clavia-commenter
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat]
ask: Send to Clavia (LB-267) opens the playbook's own chat today for its owner, or for anyone who may send in that chat (an Admin or a Contributor share role); a Commenter on the chat, who may read the chat and comment on the playbook but not send, is not offered it. Should a Commenter be offered Send to Clavia too?
options: [no, as today: Send to Clavia stays with the owner and anyone who may send in the chat (recommended); yes, a Commenter may send a thread into the chat too, though they cannot write in it themselves]
recommended: no, as today: Send to Clavia stays with the owner and anyone who may send in the chat (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: answered
answer: the first option — pm:answers.md "only where the person can chat then only he can send to clavia". Sujal Aggarwal, 2026-11-20.
```

```question
id: q.obj-lb-playbook-send-to-clavia-from-link-page
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat]
ask: On the playbook's published link page `canOpenChat` is always false, so Send to Clavia is not offered there today, to the owner included. Is that right, or should the owner be able to send a thread to their own chat from the link page too, and if so does it open their existing chat or start a new one?
options: [no change: Send to Clavia stays off the link page, which is the published, read-only view (recommended); the owner may use it from the link page too, opening their own chat as it does beside the editable playbook]
recommended: no change: Send to Clavia stays off the link page, which is the published, read-only view (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: answered
answer: the first option, no change — pm:answers.md "no change: Send to Clavia stays off the published link page". Sujal Aggarwal, 2026-11-20.
```
