---
finder: code
slice: slice.lb-1714-a-gone-template-refuses-a-change
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The three write paths each have their own catch: publish.ts's write, list.ts's manage and editor.ts's change. | A refusal reaches the page through whichever one the control used, so a fix in one alone leaves the other controls with no word: Details saves through Change set-detail (publish.ts), the list's ⋯ menu and page header through Manage (list.ts), the wording, name, fields and placeholders through Change (editor.ts). | fe:clavia/templates/api/list.ts "async function manage<T extends object>(input: LegalTemplateManageInput, after: () => void = templateWritten)" | closed: all three call templateRefused |
| code.2 | The write's catch also carries conflict and no-answer handling, which must keep its behaviour. | A conflict re-reads so a retry sees the newer template, and a call that never answered re-reads because it may have landed; widening the catch carelessly could stop those, or turn a free-text refusal (a value off the book's lists, a paragraph that went) into a deleted page. | fe:clavia/templates/api/publish.ts "if (backendCodeOf(e) === 'conflict' || isNoAnswer(e)) templateWritten()" | closed: only a backend code of not_found, deleted or not_available re-reads as gone; conflict and no-answer keep their own paths, and an app-made refusal re-reads nothing |
| code.3 | A refusal that re-reads must make the page show the gone state, which is decided by the read's kind, not by the write. | The gone state (DELETED_WORDS and Back to Templates) is drawn only when useTemplatePage answers kind gone; the re-read has to land as a not-found refusal (a cached answer would keep the old template). | fe:clavia/templates/page/PageShell.tsx "title={{DELETED_WORDS}} actions={{[{{ label: 'Back to Templates', primary: true, onClick: close }}]}}" | closed: the page's query is invalidated, the read answers not-found and its row is taken from the store, and the dom test proves the words and the way back |
| code.4 | The Details pick is fired from a menu item and its catch only toasts. | The refusal shows through toast while the page keeps its state: the fix is not in DetailsTab's catch but in the write path, so every control that writes is covered, and the toast still says the server's words. | fe:clavia/templates/page/details/DetailsTab.tsx "void setDetail(t.id, k, v, value).catch((e) => toast(" | closed: the write path re-reads; DetailsTab is unchanged |
