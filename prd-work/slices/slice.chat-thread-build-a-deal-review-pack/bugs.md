---
slice: slice.chat-thread-build-a-deal-review-pack
kind: bugs
---

# Bugs: slice.chat-thread-build-a-deal-review-pack

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.pack-with-no-review-leaves-the-reply-unsaid | S1 | The book never said what a deal review pack asked for with nothing to build from does: the case sat on q.chat-thread-build-a-deal-review-pack-nothing-to-build-from, which was open, and six empty-input case rows of the pack's own jobs (chat-turn.build-a-table, chat-turn.draft-an-email, chat-turn.write-a-document, chat-turn.switch-on-the-email-tool, chat-turn.instruct-the-document-tool, chat-turn.hand-the-review-state-to-the-agent) deferred this exact case to it, so the book answered nothing about the reply, the card or the panel (Atlas LB-1186; engineering decided it on 2026-11-30, Harshal Kotti) | missing-action:chat-thread.build-a-deal-review-pack | book | write-prd action-page-writer: it wrote the pack's four outputs and the redline they are built from, and left the case where the conversation holds no review to a question with a recommended option but no answer, so the six case rows that pointed at it said nothing either | chg.2026-11-30.lb-1186-pack-with-nothing-to-build-from-says-so | proof.pack-with-nothing-to-build-from-says-so |

Kind of miss: an action page's empty-input case is left to an open question, and every case row and
example that points at it says nothing about what the screen shows, so an automated run finds the
behaviour first.

The miss did not come from a person: it came from the automated QA run of 2026-11-28
(qa.flow.chat-flows.pack-with-no-redline), so the hunt below is the one a book bug owes.
