---
finder: findings
slice: slice.chat-thread-improve-an-ask
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | the silent branch of the never-dead rule (a rewrite that would change nothing shakes and says nothing) has no example of how a box reaches it apart from an already-improved prompt, so no proof row checks it | this slice builds that branch; with no example, the build's choice of what counts as unchanged goes untested | findings:part-1-chat.md "shakes and says nothing when a rewrite" · chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why |
| findings.2 | the composer's pages are written at medium depth though the PM chose full depth; the cases full depth would add are not on the Improve page (for example a box busy with something other than a rewrite) | this action's case rows stop at the medium set, so a busy box (a live recording, an upload) or a failed future call has no row to build or prove against | findings:part-1-chat.md "the page is written at medium" |
| findings.3 | the box grows with each line only up to 168 pixels, then scrolls; a rewrite is about ten times the length of a rough line (55 to 515 characters on the example), so in the one-line docked box the result fills the cap and the cross-fade and highlight show only its first lines | the rule says the cursor goes back to the start, so the rest of the five parts lands out of sight and the person may send it unread | findings:part-1-chat.md "grows with each line to 168 pixels" · chat-thread.improve-an-ask.r.improve-prompt-is-never-dead-and-says-why |
| findings.4 | the book does not say which screen draws the undocked composer, while screen.composer.improve puts the control third in the control row and on the docked line | proof rows for Improve Prompt in New Chat's undocked box name no screen id, so where the control must appear before the dock is not checkable | findings:part-1-chat.md "does not say which screen draws the undocked" · screen.composer.improve |
