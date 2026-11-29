---
finder: code
slice: slice.lb-1193-paste-over-four-mb-refused
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The paste lands through three different paths in one handler: a tracked paste (insertTrackedLines), a paste next to a mark (insertPlainLines), and the browser's own command (document.execCommand insertText). | A check on only one path would leave the other two able to take the document over the limit, so the size check has to run before the paths are chosen, on the words the paste carries. | fe:clavia/intake/LiveDocEditor.tsx "const text = e.clipboardData.getData('text/plain')" | closed: the check runs right after the words are read and before any branch, so all three paths are covered |
| code.2 | The same handler's insertFromDrop branch inserts the dropped words the same three ways. | A paste-only fix would leave the drop open, and the ticket names both ("add a `paste` and drop check"). | fe:clavia/intake/LiveDocEditor.tsx "if (t === 'insertFromDrop') {" | closed: the same check runs in the drop branch before it inserts anything |
| code.3 | The document's own size is not held anywhere: the page holds its blocks as markdown and the service holds the doc. | The page must measure something; measuring the page's own words read back as markdown is the closest to what a save sends, and it is read with no call. | fe:clavia/intake/LiveDocEditor.tsx "const els = pageEls(root)" | closed: the review of the first fix settled it — `pageDocBytes` reads each block back as markdown (`elementToMd`), the words a save sends, and the check takes off what the paste replaces; markdown is never smaller than the plain words, so it can only refuse a little early (o.01, settled) |
| code.4 | The refusal must not lose the words or stop typing, which is what the existing over-limit path does (setLost). | Reusing setLost would stop typing and lose the words typed since the last save, exactly what engineering's decision says must not happen. | fe:clavia/intake/LiveDocEditor.tsx "const setLost = useCallback((why: string) => {" | closed: a separate status kind (refused) draws the same bar with no Try again and leaves `editable` alone |
