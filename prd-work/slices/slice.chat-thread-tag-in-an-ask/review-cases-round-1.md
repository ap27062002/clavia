---
slice: slice.chat-thread-tag-in-an-ask
round: 1
status: done
checked: [chat-thread.tag-in-an-ask.k.what-a-tag-becomes, chat-thread.tag-in-an-ask.k.who-may-the-bar, chat-thread.tag-in-an-ask.k.who-the-people-are, chat-thread.tag-in-an-ask.k.playbook-read-cap, chat-thread.tag-in-an-ask.k.while-the-box-is-busy]
---

# Case review: slice.chat-thread-tag-in-an-ask, round 1

Counts: 5 rows checked (4 one-way, 1 sample: number 5 of the 6 other rows, chat-thread.tag-in-an-ask.k.while-the-box-is-busy); 1 blocking finding. Brothers: no other row of this slice has the same case and link (other end chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why), so none was added.

Notes on the rows that hold: on Send the tag pill's label is joined into the text and its tagId does not go in the extra (attachments, defaultTools, skillIds only); the people list is owner plus by-name grants from peopleGrants, with no filter for the person typing; the playbook read is limit PLAYBOOKS_LIMIT (200), newest first, then visiblePlaybooks in the browser; who_may names only lawyer and legal admin while the case row says anybody who may write in the box.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | chat-thread.tag-in-an-ask.k.while-the-box-is-busy | wrong-answer | fe:clavia/chat/Composer.tsx "const rest = text.slice(0, tok.from) + text.slice(box.current.selectionStart)" sets the text from script when a tag is picked, which bypasses the dictation take (typedDuringTake runs only in onChange). Typing @ while dictation records still opens the menu through onChange, and a row is still picked by Tab or a click (Enter alone is taken by dictation first), so the heard words land at stale places just as with the Tag button. The answer blocks only the Tag button; the typed @ and a pick during dictation are not covered, and the dictation half has no source (the cited rule is Improve Prompt's and says nothing of Tag or of dictation) | yes | open |
