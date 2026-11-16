---
finder: code
slice: slice.lb-898-intake-back-keeps-filters
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | A move inside the request wipes the way back | react-router replaces the history entry's state on every navigate or setSearchParams. Switching tab, document or version, the DocuSign return, the key-case redirect and the Requester View all move without state, so ← Intake would lose the list's address after a single tab click | fe:clavia/intake/RequestPage.tsx "const go = (patch: Partial<RequestUrlState<Tab>>, replace = false) =>" |
| code.2 | A request opened from a link, a new tab or a chat has no list behind it | navigate(-1) would leave the app or land on the chat, so the way back is the list's own address carried in router state, with plain /intake when there is none | fe:clavia/intake/RequestPage.tsx "Back to Intake" |
| code.3 | Router state can hold anything | only a query string starting with ? is taken, and it is always put after /intake, so a bad state cannot send anyone off the app | fe:clavia/intake/intakeUrl.ts "export function listFrom(state: unknown): string" |
| code.4 | The request's own Ask screen and Requester View are a step away and back | each passes the state on, or Back to the request would return without it | fe:clavia/chat/RequestBackLink.tsx "export function BackToRequest" · fe:clavia/intake/RequesterPortal.tsx "Exit requester view" |
