# planner-attach notes

## Rows that may be missing from cases.md (for decide-cases)
- The SharePoint picker's own read that fails, an empty site, and a search with no match: k.picker-read-fails covers the Repository picker only.
- A folder from the disk goes up as one zip and skips the files of a type it refuses (useComposerAttachments.ts, planFolders): no row says what a folder lands as, or what it skips once any type is taken.
- A step that fails half way: one of several Repository documents fails to fetch ("could not be added" toast), or a file fails to upload and Send is held until it is removed or retried. No case row answers either.
- A shared conversation's reader sees the chips of a sent message: who may open the file is under the readers questions, but no row says what the reader sees when they may not.

## What the brief said was done, and is not
- Tag on the docked line: composer-plus.css still has ".ask.ask-mini .ask-tag { display: none; }".
- Backspace takes off the chip added last of any kind: Composer.tsx removes only the last pill.
- Any type: composerAttachments.ts still keeps the 35 ACCEPTED_FILE_TYPES and refuses the rest.
- Docked menu placement (size checker, round 1): placeDown clamps to the window foot and never reads the docked line.
- A Repository fetch after the box goes: addFromRepository has no stop.

## Not done here
- skills_todo.py writes prd-work/notes/skills-todo.md, outside this slice folder, so it was not run.
- No size checker ran; tasks-review.md is missing (P15 needs it for --final).
