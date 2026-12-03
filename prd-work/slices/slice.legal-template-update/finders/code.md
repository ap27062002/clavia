---
finder: code
slice: slice.legal-template-update
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The chat panel already draws its own plain name in its header, and the page draws a second one into a slot beside it. | screen.template-page.beside-name replaces the panel's name, not adds to it: without a claim the header shows the name twice, and a rename typed into the wrong copy saves nothing. | fe:clavia/templates/chat/EditWithChatPanel.tsx "{!named && <span className=\"deck-title-name\">" · fe:clavia/templates/page/header/BesideName.tsx "claim(true)" | confirmed: the page claims the slot, and the panel drops its own name |
| code.2 | Escape in the panel is its own key: it closes the whole panel. | The name field must settle before the panel's key sees Escape, or Escape throws the edit away with the panel instead of putting the old name back. | fe:clavia/templates/page/header/BesideName.tsx "e.stopPropagation()" | confirmed: the field stops the key, puts the old name back and blurs |
| code.3 | The field is a contentEditable span the code writes the name into. | Writing the name back into the span while it is focused moves the caret to the start, so a React render on every keystroke would break typing. | fe:clavia/templates/page/header/BesideName.tsx "if (el.current && document.activeElement !== el.current) el.current.textContent = name" | confirmed: the name is set only when the field does not hold the caret |
| code.4 | The rename goes through the full page's own call, which answers with the name the server kept. | The header must show what the server kept, not what was typed: a blank name answers the old name and a taken one throws the server's words, so the field must take the answer, not the keystroke. | fe:clavia/templates/page/header/BesideName.tsx "renameTemplate(id, next)" · fe:clavia/templates/api/editor.ts "if (!next.trim()) return t.name // legal-template.update.r.a-blank-name-puts-the-old-one-back" | confirmed: the old name comes back on Escape, an empty name and a refusal; a kept name is shown |
| code.5 | Rename rights are not the typing rights: `can('rename')` is false for a Commenter, on an Archived template and while an older version is on show. | The same header draws plain text for those three, and the field must not be drawn at all, or a Commenter could type into a name the server will refuse. | fe:clavia/templates/page/header/BesideName.tsx "const editable = can('rename')" · fe:clavia/templates/who.ts "case 'rename':" | confirmed: plain text, with no caret to take |
| code.6 | The beside panel re-mounts the page with a key made from the version count, and the name slot element is a span the panel owns. | A rename re-renders the panel, so the slot element and the drawn name must survive the re-render or the field loses its caret mid-edit. | fe:clavia/templates/chat/EditWithChatPanel.tsx "const nameSlot = useMemo(() => ({ el: nameEl, claim: setNamed }), [nameEl])" | closed: the slot is a stable state ref and the field keys on the template's id |
