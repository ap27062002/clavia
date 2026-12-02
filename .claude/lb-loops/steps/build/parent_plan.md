# legal-brain-build-loop: parent_plan

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Say if this ticket is a parent ticket. If so, plan it: the shared part this run builds first, and which sub-tickets start after it, together.
READ: FACTS; the prd/ pages the parent and its sub-tickets name (their Book id lines); the app/ code those pages point at.

DO:
1. Sub tickets from FACTS is Atlas's list of this ticket's sub-tickets.
   No rows, or Atlas sent an error: answer mode "single" and stop. The loop then builds this ticket as usual.
2. Otherwise mode "parent".
   design: the first link in the parent's links whose title or url names a prototype, design, Figma, Vercel or an .html file.
   None: the first such link in a sub-ticket. None: "".
3. open: the sub-tickets whose status is Todo, Dev Todo, Reopened, QA Rejected, UAT Rejected or Dev Blocked.
   Any other status (Dev Review, In QA, Done, Cancelled...) is not started again: put it in skipped with its status.
4. Prior PRs from FACTS lists pull requests whose title names the parent key. Ask in order, first yes wins:
   a. One is merged and its title starts "<parent key>:"? -> The shared part is on main. foundation false, base "main".
   b. One is open and its title starts "<parent key>:"? -> The shared part is built and waits for review. foundation false, base = its headRefName.
   c. None -> go to 5.
5. Is there a shared part? Ask IN ORDER, stop at the first yes:
   A. The parent's own text asks for something to be built (a screen, a control, a rule), not only a list of sub-tickets? -> foundation true.
   B. Two or more open sub-tickets need the same UI that does not exist yet? (The same bar, panel, menu, dialog or list. Grep app/src today.) -> foundation true.
   C. Otherwise -> foundation false, base "main".
6. foundation true: write foundationScope. It is ONLY the shared part:
   - the shell of the screen, with an empty place for each sub-ticket's control;
   - the shared menu or list;
   - the shared data shape on screen;
   - a split of any big file the sub-tickets would all edit.
   Never a sub-ticket's own behaviour.
   Name its book rows (the rows the sub-tickets share; a feature page row like feat.<x>.scope.<y> counts) and its files.
   base "" (this run makes it).
7. lanes: group the open sub-tickets.
   - One sub-ticket per lane by default.
   - ONE lane, in that order, for two sub-tickets that edit the same file, or where one needs the other's work
     (it says so, or its rule names the other's thing).
   - Each lane: keys in order, and the files it will touch.
8. Never decide a book rule here. A shared part whose book rows are missing or not decided is still foundation true.
   The decide step stops it and asks the PM.

ANSWER (this shape, your values):
{"mode":"parent","design":"https://clavia-git-proto-composer.vercel.app/?_vercel_share=abc","foundation":true,"base":"","foundationScope":"The composer bar: Add, Tag, Improve Prompt, a gap, Dictate, Send in that order, an empty slot per control, the shared downward menu with arrow keys and Escape, one chip for any attached file, and Composer.tsx split into bar/, menu/ and chip/ files. Rows feat.chat-composer.scope.one-bar, feat.chat-composer.scope.menus-and-keys, feat.chat-composer.scope.one-chip. Files app/src/clavia/chat/Composer.tsx.","bookIds":["feat.chat-composer.scope.one-bar","feat.chat-composer.scope.menus-and-keys","feat.chat-composer.scope.one-chip"],"lanes":[{"keys":["LB-1437"],"files":["app/src/clavia/chat/add/"]},{"keys":["LB-1438","LB-1439"],"files":["app/src/clavia/chat/prompts/"]}],"skipped":[{"key":"LB-1440","why":"status In QA"}],"evidence":["Composer.tsx:189 one 1096-line component holds the bar"]}
mode "single": {"mode":"single","design":"","foundation":false,"base":"","foundationScope":"","bookIds":[],"lanes":[],"skipped":[],"evidence":[]}

STOP: unsure if a shared part is needed: foundation true. Never start a run here; the fan_out step does that.
