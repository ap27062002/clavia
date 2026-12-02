---
slice: slice.legal-template-comment-add-edge
kind: questions
made_by: slice-writer (Opus 5.5 agent, after the build)
date: 2026-11-30
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Questions for the person: slice.legal-template-comment-add-edge

| batch | question | asks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-template-comment-look-again-wait | How long after a lost answer does the screen look once for the comment? The book says a few seconds; the build uses 3. | the build's choice (decisions-review.md) | keep the build's choice |
| 1 | q.legal-template-comment-word-comment-activity-line | Does a comment made in Word write "commented" in Activity, by its author, as one made in Clavia does? The build writes it. | the build's choice (decisions-review.md) | keep the build's choice |

## q.legal-template-comment-look-again-wait

How long after a lost answer does the screen look once for the comment? The book says a few seconds; the build uses 3.

Where: fe:clavia/templates/api/review.ts "let LOOK_AGAIN_MS = 3_000"

```question
id: q.legal-template-comment-look-again-wait
slice: slice.legal-template-comment-add-edge
door: two-way
status: open
```

## q.legal-template-comment-word-comment-activity-line

Does a comment made in Word write "commented" in Activity, by its author, as one made in Clavia does? The build writes it.

Where: fe:clavia/templates/api/word.ts "// PM: does a Word comment write "commented" in Activity"

```question
id: q.legal-template-comment-word-comment-activity-line
slice: slice.legal-template-comment-add-edge
door: two-way
status: open
```
