---
slice: slice.chat-thread-request-back-link
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb604
made_at: 2026-11-12T08:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a request's conversation, reopened from History, has no way back to the request

The code was read on origin/main 6551845f. On main a conversation started from a request's
"Ask about RQ-…" bar opens on `/intake/<RQ>/ask` under `← RQ-…` and the request's title. The
copilot scopes it to the request with `runtimeContext.legalRequestId`. History and the rail
reopen it like any conversation about no playbook, in the home chat at `/chat/c/<case>`, whose
header has the name menu, Share and Comment and nothing that leads back to the request. The
claims below quote the PR's code, which keeps the home chat and adds the way back to its header.

## 1. The ask
> on re-opening the chat interface from the chat history, that redirection link disappears and there is now ay to go back to the request

(Atlas LB-604, a child of LB-270 "Intake QA | Identified Issues".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.title.menu.back-to-request | rule-differs | screen.title.menu | a request's conversation reopened from History or the rail showed no way back to the request |

Seeds given to find_touched.py: screen.title.menu (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.title.menu | screens/part-1-chat.md | changes | seed and gap row; the way back sits before the name in the reopened conversation's header | t.02, t.03 |
| screen.request-page.ask-clavia | screens/part-4-requests.md | reads | added by reader: the request's own ask screen, which already shows the way back | t.01, t.04 |
| feat.chat-threads.scope.the-list | part-1-chat/feature-chat-threads.md | reads | added by reader: History and the rail, the only way back into a conversation | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/assistant/AskAboutRequest.tsx | n/a | n/a | yes | added by reader: the request's ask screen and its way back |
| fe:clavia/assistant/ClaviaCopilot.tsx | n/a | n/a | yes | added by reader: the home chat, which draws the reopened conversation's header |
| fe:clavia/chat/CaseChatHeader.tsx | n/a | n/a | yes | added by reader: the header (name menu, Share, Comment) |
| fe:clavia/chat/RequestBackLink.tsx | n/a | n/a | yes | added by reader: new; the way back and the read of the conversation's request |
| fe:data/chatCase.ts | n/a | n/a | yes | added by reader: the case lookup that already tells a playbook's conversation apart |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The request's ask scopes its conversation to the request's row id. | screen.request-page.ask-clavia | fe:clavia/assistant/AskAboutRequest.tsx "runtimeContext={{ legalRequestId: r.id }}" | yes |
| t.02 | The case lookup History and the rail use now also reads that request id. | feat.chat-threads.scope.the-list | fe:data/chatCase.ts "const requests = useMemo(() => requestIdsOf(data), [data])" | yes |
| t.03 | The reopened conversation's header leads with the way back, before its name; only the home chat fills it, so a playbook's conversation shows none. | screen.title.menu | fe:clavia/assistant/ClaviaCopilot.tsx "back={<CaseRequestBackLink />}" | yes |
| t.04 | The way back is drawn as the request page's way back to Intake, on both screens. | screen.request-page.ask-clavia | fe:clavia/chat/RequestBackLink.tsx "<Link className=\"br-back shrink-0\"" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `runtimeContext.legalRequestId` is read, never written, by this change | 0 |
| used-by | grep for CaseChatHeader: ClaviaCopilot and PlaybookAgentThread; only ClaviaCopilot passes `back` | 0 |
| history | the link writes nothing | 0 |
| timer | none | 0 |
| shared-code | `usePlaybookKeys` now also returns `requests`; its callers read only `keys` | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the reopened conversation's header | the rail's case lookup | data/chatCase.ts | nothing: one more field read from the same answer | feat.chat-threads.scope.the-list | fe:data/chatCase.ts "export function useCaseRequestId(" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the book names the way back on the request's own ask screen (screen.request-page.ask-clavia) and is silent on the reopened conversation's header (t.03).

## 7. Already true?
Answer: no
- On main the reopened conversation's header has no way back (t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | A playbook's conversation shows its playbook docked beside it and gets no way back in its header; asked and left out for this ticket. | no | t.03 |
| o.02 | The book's screen.title.menu row should name the way back on a request's reopened conversation (a book miss). | no | t.03 |
