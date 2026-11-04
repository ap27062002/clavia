---
id: book.answer-legal-document-propose-edits-by-chat
kind: generated
title: What happens when someone does this: Clavia proposes edits to a request's document from a chat
status: generated
---

# What happens when: Clavia proposes edits to a request's document from a chat

Action `legal-document.propose-edits-by-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/propose-edits-by-chat.md](../part-4-requests/legal-document/propose-edits-by-chat.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** Clavia (agent).
- **Where the code starts it:** `screen.request-page.ask-clavia`, `screen.home-screen.send`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.artifact → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person asks Clavia, in the request page's Ask chat or in the main New Chat, to change a request's
document ("make the term three years"). Clavia writes its change into the document's live doc as
tracked changes in its own name, never as plain words. The changes show on the document, marked as
Clavia's, and in Show changes, where the legal side accepts or rejects them
(legal-document.accept-reject-change). Clavia says in the chat what it proposed.

**Nothing does this today.** It needs a new automation that writes tracked changes through
`Legal Document | Doc API`, and a tool on Clavia's agent that calls it. Who may ask for it is open
(q.legal-document-chat-edits-who-may-ask).

(from [part-4-requests/legal-document/propose-edits-by-chat.md](../part-4-requests/legal-document/propose-edits-by-chat.md))

## 2. Rules it follows

#### legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats · Clavia's edits from either chat arrive as tracked changes in its name
**When** a person asks Clavia, in the request page's Ask chat or in the main New Chat, to change a request's document, **the system shall** write Clavia's change into the newest version's live doc as tracked inserts and deletes marked as Clavia's, with the time, and **shall not** change any word unmarked; Clavia **shall** say in the chat which changes it proposed; **if** the document cannot be edited (legal-document.edit-in-place.r.a-read-only-document-says-why), **then** Clavia **shall** say why and write nothing.
- Status: decided; open: q.legal-document-chat-edits-which-chats.
- Example legal-document.propose-edits-by-chat.x.ana-asks-for-three-years: Given RQ-1750's Northwind NDA says "two years" in its term clause; Ana has the Legal app role. When Ana asks Clavia in Ask about RQ-1750 "make the term three years". Then the clause shows "two years" struck through and "three years" inserted, both marked as Clavia's; Clavia answers in the chat that it proposed one change to the term clause; read back: Show changes lists Clavia's change with Accept and Reject.
- Example legal-document.propose-edits-by-chat.x.a-signed-document: Given the Northwind NDA is signed. When Ana asks Clavia in New Chat to change its term. Then Clavia says the document is out for signature or signed, so it is read only, and writes nothing.

#### legal-document.propose-edits-by-chat.r.who-may-ask · Who may ask Clavia to propose an edit
**When** a person who is not on the legal side asks Clavia to change a request's document, **the system shall** do what q.legal-document-chat-edits-who-may-ask decides.
- Status: unknown; open: q.legal-document-chat-edits-who-may-ask.
- Example legal-document.propose-edits-by-chat.x.a-requester-asks: Given Priya asked for RQ-1750 and has no Legal role. When Priya asks Clavia in New Chat to change the Northwind NDA's term to three years. Then what happens waits on q.legal-document-chat-edits-who-may-ask.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.artifact** (legal-document → n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page): **keep**. The platform doc keeps its id and gains Clavia's marked words at a higher revision.
  - Rule [legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats](../part-4-requests/legal-document/propose-edits-by-chat.md) · Clavia's edits from either chat arrive as tracked changes in its name (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a proposal copies nothing.
- **deleted-link**: n/a, a deleted document is not offered to Clavia; it is gone from the request.
- **empty-input**: n/a, a chat message that asks for no change proposes nothing.
- **input-while-busy**: n/a, the chat takes the next message after Clavia answers.
- **outside**: [legal-document.propose-edits-by-chat.x.a-signed-document](../part-4-requests/legal-document/propose-edits-by-chat.md). Given the Northwind NDA is signed. When Ana asks Clavia in New Chat to change its term. Then Clavia says the document is out for signature or signed, so it is read only, and writes nothing.
- **same-time**: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (unknown; open: q.legal-document-edit-in-place-clash).
- **time**: n/a, a proposal waits for legal with no limit.
- **who-may**: [q.legal-document-chat-edits-who-may-ask](../part-4-requests/legal-document/propose-edits-by-chat.md). Open question: Who may ask Clavia to propose an edit to a request's document? Its words are only tracked changes until legal accepts them.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (unknown; open: q.legal-document-edit-in-place-clash).

## 10. Open questions on the way

- [q.legal-document-chat-edits-which-chats](../part-4-requests/legal-document/propose-edits-by-chat.md) (one-way door, answered): From which chat may Clavia propose edits to a request's document? If no answer: wait.
- [q.legal-document-chat-edits-who-may-ask](../part-4-requests/legal-document/propose-edits-by-chat.md) (one-way door, open): Who may ask Clavia to propose an edit to a request's document? Its words are only tracked changes until legal accepts them. If no answer: wait.
- [q.legal-document-edit-in-place-clash](../part-4-requests/legal-document/edit-in-place.md) (two-way door, open): When two people change the same paragraph, the service refuses the second save. What should the second person see, and what when a save fails for any other reason? If no answer: keep their words on the page, mark the paragraph, and offer Use theirs or Keep mine, while any other failure says Not saved with the reason and a Try again.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
