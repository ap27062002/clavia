---
finder: code
slice: slice.lb-1289-requester-and-stakeholder-cannot-download
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The view, not the action, decides whether the control is drawn | RequestPage sends every Non-Legal person to the requester view before any of the legal page is drawn, so who may Download is settled by the side the session holds and not by anything the action page reads | fe:clavia/intake/RequestPage.tsx "const toRequesterView = view === 'requester' && !!requestKey" |
| code.2 | The requester view reads the documents but draws no control on them | RequesterPortal maps every document of the request into a row of name, version and date, and the file never holds the word Download, so nothing there can be switched off | fe:clavia/intake/RequesterPortal.tsx "const latest = versions[versions.length - 1]" |
| code.3 | The same Download is drawn from three different surfaces | the request page's toolbar, the document artifact panel and the version panel all call the one action, so a who-sees cell changed on one screen row alone would leave the other two naming a person who is never shown them | fe:clavia/intake/RequestPage.tsx "onClick={() => download(doc, ver)}" |
| code.4 | The server's gate is the boundary, not the browser | the Word Comments run checks who asks and limits the threads it puts in; the browser only decides which view is drawn, so the book's who_may is a statement about the gate, and the gate refuses nobody the page offers the control to | fe:data/intakeActions.ts "only({ op: 'write', documentId: input.documentId, version: input.version })" |