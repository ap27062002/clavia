---
id: legal-document.propose-edits-by-chat
kind: action
thing: legal-document
verb: domain
title: Clavia proposes edits to a request's document from a chat
feature: feat.intake-documents.scope.chat-edits
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.ask-clavia, screen.home-screen.send]
started_by: []
touches: [legal-document.l.artifact]
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Clavia proposes edits to a request's document from a chat

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-propose-edits-by-chat.md](../../answers/legal-document-propose-edits-by-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person asks Clavia, in the request page's Ask chat or in the main New Chat, to change a request's
document ("make the term three years"). Clavia writes its change into the document's live doc as
tracked changes in its own name, never as plain words. The changes show on the document, marked as
Clavia's, and in Show changes, where the legal side accepts or rejects them
(legal-document.accept-reject-change). Clavia says in the chat what it proposed.

`Legal Document | Propose Edit` does it, as the `propose_edit` tool of Clavia's request-assistant skill
(LB-512). It reads the document's live doc through `Legal Document | Doc API`, marks only the words that
change, and writes them with the same paragraph guards an edit on the page uses, so a paragraph somebody
changed in the meantime is refused, never overwritten. It adds no version. Only the legal side may ask
(q.legal-document-chat-edits-who-may-ask).

## 2. Rules

#### legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats · Clavia's edits from either chat arrive as tracked changes in its name
**When** a person asks Clavia, in the request page's Ask chat or in the main New Chat, to change a request's document, **the system shall** write Clavia's change into the newest version's live doc as tracked inserts and deletes marked as Clavia's, with the time, and **shall not** change any word unmarked; Clavia **shall** say in the chat which changes it proposed; **if** the document cannot be edited (legal-document.edit-in-place.r.a-read-only-document-says-why), **then** Clavia **shall** say why and write nothing.

```rule
id: legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats
ears: complex
uses: [legal-document.f.artifact-id]
cases: [outside, same-time]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-04.clavia-proposes-edits-from-both-chats
questions: [q.legal-document-chat-edits-which-chats]
examples: [legal-document.propose-edits-by-chat.x.ana-asks-for-three-years, legal-document.propose-edits-by-chat.x.a-signed-document]
proofs: []
sources:
  - pm:answers.md "Clavia may propose edits to a request's document from the request page's Ask chat and from the main New Chat"
  - pm:answers.md "they arrive as tracked changes for legal to accept or reject"
  - be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json "a tracked change in Clavia's name"
  - be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json "Out for signature or signed, so it is read only."
```

#### legal-document.propose-edits-by-chat.r.who-may-ask · Who may ask Clavia to propose an edit
**When** a person who is not on the legal side asks Clavia to change a request's document, **the system shall** write nothing, and Clavia **shall** say that only the legal team edits this document.

```rule
id: legal-document.propose-edits-by-chat.r.who-may-ask
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-chat-edits-who-may-ask]
examples: [legal-document.propose-edits-by-chat.x.a-requester-asks]
proofs: []
sources:
  - pm:request-2026-11-04-doc-toolbar-track-changes.md "these are needed when we edit docuemnt by chat"
  - pm:answers.md "1> Recommended: legal only."
  - be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json "Only the legal team edits this document."
```

## 3. Examples

```example
id: legal-document.propose-edits-by-chat.x.ana-asks-for-three-years
rules: [legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA says "two years" in its term clause; Ana has the Legal app role
when: Ana asks Clavia in Ask about RQ-1750 "make the term three years"
then:
  - the clause shows "two years" struck through and "three years" inserted, both marked as Clavia's
  - Clavia answers in the chat that it proposed one change to the term clause
  - read back: Show changes lists Clavia's change with Accept and Reject
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.a-signed-document
rules: [legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats]
case: outside
states: [legal-document.s.signed]
given:
  - the Northwind NDA is signed
when: Ana asks Clavia in New Chat to change its term
then:
  - Clavia says the document is out for signature or signed, so it is read only, and writes nothing
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.a-requester-asks
rules: [legal-document.propose-edits-by-chat.r.who-may-ask]
case: who-may
states: [legal-document.s.live]
given:
  - Priya asked for RQ-1750 and has no Legal role
when: Priya asks Clavia in New Chat to change the Northwind NDA's term to three years
then:
  - Clavia says only the legal team edits this document, and the document is unchanged
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.propose-edits-by-chat~legal-document.l.artifact | legal-document.l.artifact | keep | the platform doc keeps its id and gains Clavia's marked words at a higher revision | legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats | decided | see legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats |

## 5. People part way through
None: a proposal puts nobody into a wait; it waits for legal in Show changes.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.propose-edits-by-chat.k.same-time | same-time | legal-document.edit-in-place.r.a-clash-asks-whose-words-stay |
| legal-document.propose-edits-by-chat.k.copy | copy | n/a: a proposal copies nothing |
| legal-document.propose-edits-by-chat.k.outside | outside | legal-document.propose-edits-by-chat.x.a-signed-document |
| legal-document.propose-edits-by-chat.k.who-may | who-may | q.legal-document-chat-edits-who-may-ask |
| legal-document.propose-edits-by-chat.k.time | time | n/a: a proposal waits for legal with no limit |
| legal-document.propose-edits-by-chat.k.empty-input | empty-input | n/a: a chat message that asks for no change proposes nothing |
| legal-document.propose-edits-by-chat.k.deleted-link | deleted-link | n/a: a deleted document is not offered to Clavia; it is gone from the request |
| legal-document.propose-edits-by-chat.k.input-while-busy | input-while-busy | n/a: the chat takes the next message after Clavia answers |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|

## 8. Open questions

```question
id: q.legal-document-chat-edits-which-chats
blocks: [legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats]
ask: From which chat may Clavia propose edits to a request's document?
options: [both: the request page's Ask chat and the main New Chat (recommended); the request page's Ask chat only]
recommended: both: the request page's Ask chat and the main New Chat
default_if_no_answer: wait
door: one-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "Both: Clavia may propose edits to a request's document from the request page's Ask chat and from the main New Chat". Carried by dec.2026-11-04.clavia-proposes-edits-from-both-chats
level: main
```

```question
id: q.legal-document-chat-edits-who-may-ask
blocks: [legal-document.propose-edits-by-chat.r.who-may-ask, legal-document.propose-edits-by-chat.k.who-may]
ask: Who may ask Clavia to propose an edit to a request's document? Its words are only tracked changes until legal accepts them.
options: [the legal side only, as for typing (recommended); anyone who can open the request, since legal still accepts or rejects]
recommended: the legal side only, as for typing
default_if_no_answer: wait
door: one-way
who: the PM, Vinay Khatri
status: answered
answer: the recommended option — pm:answers.md "1> Recommended: legal only.". Apoorva Ankit's reply on LB-512 to Harshal Baban Kotti's question "Who may ask Clavia to edit a request document: legal only, or the requester too? Recommended: legal only." legal-document.propose-edits-by-chat.r.who-may-ask carries it
level: main
```
