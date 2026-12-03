---
finder: code
slice: slice.lb-2138-no-applied-line-after-apply
status: done
---

# Hard parts found by reading: code

The change: after Apply in a server template chat (`tpl-ses-*`), the blanks card goes and leaves no folded "Applied N placeholders · M kept as written" line; the first template made opens beside the chat. Read: origin/main 6863cc440 against the worktree, `git diff origin/main -- app/src/clavia/templates/chat` (TemplateServerThread.tsx, serverCards.ts, chat.css, CONTRACT.md and their tests).

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | With the fold gone, a server chat shows nothing of the Apply: the rule and QA case template-upload.json expect the person's message "Placeholders: N applied, M kept as written", but the server thread never sends it | the fold was the only trace of Apply in the chat; now the QA step "a message from the person reads 'Placeholders: 4 applied, 1 kept as written'" fails on every server chat, and the rule conv.template-drafting.r.after-apply-the-card-leaves-no-line says "post the person's message" | fe:clavia/templates/chat/CONTRACT.md "Apply does not also send" |
| code.2 | When Apply answers with no `key`, or for every card after the first, nothing opens beside and the card area is empty until a later read draws the server's template card | before, the fold filled that gap; now the person sees the card vanish with no sign of success if the server's template card lands after the settle reads | fe:clavia/templates/chat/TemplateServerThread.tsx "if (done?.key && first) {" |
| code.3 | A reload from History before the server posts the template card draws the blanks card again, and a second Apply is refused conflict | the "already applied" set is browser state (useState) lost on reload; only a template card naming the artifactId hides the card, so "no line, then or when the chat is opened again" can show the whole card again | fe:clavia/templates/chat/serverCards.ts "const used = new Set([" |
| code.4 | The canned template chat (`tpl-chat-*`, TemplateChatThread) is not changed: its Apply still adds a reply step "Applied N placeholders" | the QA step "no line starting 'Applied' shows above the box" can fail on the canned path, which this change does not reach | fe:clavia/templates/api/chat.ts "step('edit', `Applied ${plural(ticked, 'placeholder')}`)" |
| code.5 | The branch's diff against origin/main also carries LB-2139 (applyTargetOf, newTemplateName, a new dom test) in the same files | a review or a revert of LB-2138 alone touches TemplateServerThread.dom.test.ts and serverCards.ts lines that belong to the naming change | fe:clavia/templates/chat/serverCards.ts "export function applyTargetOf(card: PlaceholdersCard)" |

Leftovers searched: `appliedLine`, `tb-fold`, `folded` have no other use in app/src after the change; `.tc-server-card` styles are untouched; `BlanksGroup` is still used by apply().
