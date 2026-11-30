---
finder: code
slice: slice.lb-1282-playbooks-empty-view-lines
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the four Playbooks second lines are chosen by one nested ternary on the status view, and the title branch is separate from the line branch | a book rule that named the lines without naming which view each belongs to would read as one line for the whole list; the rule has to key each line to its view, as the code keys it | fe:clavia/playbooks/PlaybooksListScreen.tsx "status === 'live'" |
| code.2 | the Playbooks second line with no status chosen is the enterprise chat's own sentence, which the PM quoted for the Create page, not for the list | a rule quoting only the app's own code would leave the sentence with no source outside the screen, which K67 blocks; the rule quotes the PM request as well | pm:request-2026-10-31-composer-plus-menu.md "Define playbooks with baselines, fallbacks, and negotiation guidelines" |
| code.3 | the Intake list's empty titles and lines carry two extra pairs that are not views of the work: the filter pair, and the "You are not signed in" pair | a row that listed five views and stopped would leave Clear filters and the signed-out case unwritten, and the filter pair is not an empty view at all (LB-185) | fe:clavia/intake/IntakeListScreen.tsx "No requests match these filters" |