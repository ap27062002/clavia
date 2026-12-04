---
finder: findings
slice: slice.lb-1993-template-chat-header-link
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | For a Legal Admin and for an Editor, the template brought back beside the chat by the header shows "Couldn't load the wording" (403), because the doc call runs as the person, whose own doc access the share list and the Legal Admin role do not give | the header makes the open repeatable from every template chat, and the proof row runs only as the owner (actor.lawyer Ana), so it passes while the way back opens a broken frame for the other people the controls show to | findings:part-3-templates.md "Couldn't load the wording"; findings:part-3-templates.md "the template beside a template's chat shows" |
| findings.2 | The book's own who-may example for a template card has a chat shared with a person while the template is not, a state the one share list makes unreachable; the header's "who sees it" leans on the same chat-share-or-template-rights wording | whether a chat reader can ever see a header naming a template they may not open depends on this unresolved mismatch, so the who-may case of the new controls has no reachable test | findings:part-3-templates.md "so that state cannot be reached"; screen.template-chat.open-template |
| findings.3 | Whether a reload keeps the canvas is still a recorded mismatch (nothing stores it, yet the address reopens it); after a reload a flow chat puts its newest template beside it, so the header shortcut names a different template than the one the person last picked | the new rule's example reloads the chat and expects the way back to still work, and the shortcut's name depends on which template is beside after the reload | findings:part-1-chat.md "says nothing keeps the canvas, but the Edit with chat example"; canvas.open-template.x.the-header-brings-the-template-back |
