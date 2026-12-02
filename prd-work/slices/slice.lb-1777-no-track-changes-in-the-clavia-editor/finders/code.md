---
finder: code
slice: slice.lb-1777-no-track-changes-in-the-clavia-editor
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The toolbar's own CSS (`.mx-doc-tools`, `.mx-tool`, `.mx-tool.is-on`) has no other user, but the stylesheet block right under it draws the tracked change itself. | Removing one line too many would take `.mx-doc .mx-tc-ins` and `.mx-tc-del` with it, and a suggestion that came from Word would stop being drawn as Word shows one. | fe:clavia/templates/page/editor/editor.css ".mx-doc .mx-tc-ins { color: #1F6B45;" | closed: only lines 132-139 go; the marks' rules stay |
| code.2 | `editorUi.ts`'s `flushAll` and `savers` are shared with the Fields tab, PlaceholderBox and publish.ts, and they sit beside the `tracking` state in the same store. | Deleting the store slice carelessly could take `flushAll`/`savers` with it, and a field change or a publish would then never wait for a paragraph's pending save. | fe:clavia/templates/page/fields/FieldsTab.tsx "import { flushAll, useEditorUi } from '@/clavia/templates/page/editor/editorUi'" | closed: only `tracking`/`setTracking` go; `flushAll` and `savers` are untouched |
| code.3 | The typing branch is not only `save`: `backToDraft` (the paragraph repaint and the caret), `flush`/`commit`'s `if (kept) backToDraft(text)`, and the Enter/Backspace handling in `Block` all hang off the same flag. | Leaving any of them behind leaves a branch that can never run, or a caret rule that now moves for no reason; removing `backToDraft` while something still names it is a compile error. | fe:clavia/templates/page/editor/WordingEditor.tsx "if (latest.current.serverTrack) return void flush()" | closed: the flag, `backToDraft`, the two `if (kept)` lines and the Enter/Backspace tracked branches all go together |
| code.4 | `who`/`me` and `tcSegments` are still needed after the button goes: the marks of a Word-origin suggestion are drawn from the doc's markdown, and `who` names its author. | A reader who removes "everything Track changes" would take the marks' drawing with it and break the third ask. | fe:clavia/templates/page/editor/WordingEditor.tsx "const segs = md ? tcSegments(md) : null" | closed: `tcSegments`, `TcSegment`, `Typist`, `me`, `who`, `mdOf` and the paint helpers stay |
| code.5 | Two test files prove the removed rule (`trackChanges.dom.test.ts`, `serverTrackChanges.dom.test.ts`), and two more files name the toolbar in a case of their own. | A run that leaves them is red; a run that edits `serverWording`'s case instead of its own toolbar assertion loses the Commenter case it was really about. | fe:clavia/templates/page/editor/serverWording.dom.test.ts "expect(host.querySelector('.mx-doc-tools')).toBeNull()" | closed: the two files that prove the removed rule are deleted; the Commenter case keeps its own assertions and only its name and reset change |
