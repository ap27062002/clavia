---
slice: slice.lb-842-finished-clause-count
bug: bug.clock-estimate-not-finished-count
finder: finder-b
angle: by screen
kind_of_miss: a progress or status number on screen is guessed from time or a default instead of read from the work actually done
---

| place | why it may be the same miss |
|---|---|
| legal-request.r.the-first-read-shows-the-working-card | the rule's own build note says "its three steps move on one every 0.9 s" — the working card's step ticks (Reading the message, Reading the document, Writing the summary) move forward on a fixed timer, not when the matching part of the read actually finishes; this is the same shape as the clause-count bug: a step shown as done because a clock reached it, not because the work reached it |
| legal-document.ask-in-pane.r.thoughts-summary-like-the-add-in | while Clavia works the head line counts seconds, "Thinking… 5s", and once done reads "Thought for 59s, ran a tool"; the rule never says this number is the real wall-clock time Clavia spent, so a build could show a counted-up or made-up figure instead of the actual time taken, the same way the clause count was a clock estimate instead of the real finished count |
| legal-repository-import.r.progress-is-one-card-per-batch | the corner card has "a bar for the batch's overall progress" alongside "Step <n> of 6"; the book never says what moves the bar — step number out of 6, files checked out of the batch, or an assumed per-step duration. screen.repository-upload-progress.k.speed even says "no target is set for how fast a file is checked yet", which is exactly the gap that let a clock estimate stand in for real progress on the playbook run |
| legal-document.run-playbook.r.the-risk-bar-counts-the-last-run | "while a run goes and nothing is scored yet, each position shows 0" sits right beside the pane's run-progress note (the bug's own rule, legal-document.run-playbook.r.the-pane-shows-words-states) in the same action; the risk bar's live counts while a run goes are read by the same run and could be driven by the same kind of guess instead of the clauses actually scored so far |
| chat-turn.r.the-cost-is-worked-out-from-the-length-of-the-answer | the cost chip under a reply is explicitly "not billed" arithmetic over claimed row counts, non-reasoning steps and word count, not a read of real work done or real spend; the book records it as a deliberate choice, but it is the same shape of number — a figure on screen standing in for real measured work — so it is worth the judge's look even though a decision already covers it |
