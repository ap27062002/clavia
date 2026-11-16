---
finder: code
slice: slice.lb-901-a-press-in-the-preview-closes-the-menu
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The preview iframe is sandboxed with no scripts and an opaque origin, so nothing inside it can tell the page about a press | the page can only see its own window lose focus to the frame, read on the next tick | fe:clavia/shared/docxView/DocxView.tsx "No allow-scripts, no allow-same-origin" |
| code.2 | A frame that already holds the focus when a menu opens fires no second blur (Safari buttons take no focus on a click) | the frame is let go of as the menu opens, so the next press in it blurs the window again | fe:clavia/chat/menuOutside.ts "if (held?.tagName === 'IFRAME' && !inside(held))" |
| code.3 | Leaving the tab also blurs the window | only a blur that leaves an iframe focused closes the menu; a frame inside the menu itself is not outside | fe:clavia/chat/menuOutside.ts "export function onPressInFrame(" |
