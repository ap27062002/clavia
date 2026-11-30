---
finder: code
slice: slice.lb-1349-second-tab-note-shows
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The page already has a second focus/visibilitychange listener, mounted by the Comments tab's own effect, reading the comments alone once a second at most. | The new unconditional listener reads the request, its activity and its documents; both listen to the same two events, so one bring-to-front fires two reads, and a careless second listener could make the Comments tab's counts read twice. | fe:clavia/intake/RequestPage.tsx "window.addEventListener('focus', again)" | closed: the new listener replaces the old envelope-only one and the Comments tab's stays as it is; the two read different objects and each is capped at one a second |
| code.2 | `refresh` is the page's own wrapper around the data layer's `useRefresh`, and it reports a documents read to the remote-docs gatherer. | A focus read of the documents as well as the request must not be taken for a person's own edit, or the gatherer could treat another tab's read as someone else's change. | fe:clavia/intake/RequestPage.tsx "if (objects.includes(ENTITY.legalDocument)) remote.current?.asked()" | closed: the handler passes the same three objects the envelope read always passed, so the reporting is unchanged from today |
| code.3 | The 45-second interval and the DocuSign change message both call the same handler, and both are meant to stay tied to an envelope. | Widening the handler must not make the 45-second interval start on every request, or the page would poll for ever on a request with nothing out. | fe:clavia/intake/RequestPage.tsx "const timer = envelopePending ? setInterval(readEnvelopesAgain, 45_000) : undefined" | closed: the interval keeps its `envelopePending` guard; only the focus and visibilitychange listeners become unconditional |
| code.4 | A hidden tab still fires `visibilitychange`. | Reading on every visibilitychange, including when the tab goes hidden, would read while nobody is looking and could double every read. | fe:clavia/intake/RequestPage.tsx "if (document.visibilityState === 'visible') readEnvelopesAgain()" | closed: the listener reads only when the tab comes back to visible |
