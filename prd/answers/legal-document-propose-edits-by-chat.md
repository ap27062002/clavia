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
- **Its own rules:** 8 (5 decided, 1 removed, 2 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.artifact → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

Clavia never marks words someone else marked. When the words asked for sit inside a change nobody has
accepted or rejected yet (LB-536), `Legal Document | Propose Edit` does this today: inside one of Clavia's
own changes it rewords that change in place, writing the struck and the inserted words again in Clavia's
name with the new time, so Show changes still lists one change; changed back to the words it struck, the
change goes away. Inside a person's tracked edit, or in words Clavia already proposed to remove, it writes
nothing and says whose change it is and where legal settles it: Clavia's in Show changes, people's tracked
edits from the More menu (legal-document.accept-reject-change). Whether legal wants this waits on
q.legal-document-chat-edits-inside-a-pending-change.

When it proposed something, the tool posts one message into the chat: a `legal_document` canvas whose
inputs name the request and the document (`requestNumber`, `documentId`, `action: "proposed"`, `count`), and
an inline card with the document's title and "Clavia proposed <n> change, for legal to accept or reject"
(fe:data/__fixtures__/propose-edit-message.json "Clavia proposed 1 change, for legal to accept or reject").
The copilot draws that card, but it has no viewer for the canvas. So once Clavia's reply ends, the app reads
the conversation back, finds the canvas and opens that document beside the chat, in the request page's own
editor with Show changes on, and with the request page's Download, Email with Outlook and Open in Word
(fe:clavia/chat/ProposedEditPanel.tsx, fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx, LB-512). Open
RQ-… goes to the request with that document on show. A refusal posts no canvas, so nothing opens, and Clavia
says why in its reply. A chat reopened from History opens the document of its newest proposal.

A document Clavia adds to the request from a chat opens the same way (LB-513). Drafting, template filling
and a comparison of versions end in `Legal Document | Add`, through Clavia's add_document and compare_versions
tools, and Clavia asks first (Add it / Not now) before it adds a comparison or a new document. When Add was
called from a chat, it posts the same `legal_document` canvas with `action: "added"` and the document's
`kind` (`comparison` for a redline). Apoorva Ankit asked on LB-513 that these flows open the request's own
editing engine beside the chat, as an edit does (q.legal-document-chat-adds-open-the-editor). The app reads the
request's documents again before it opens one, since the document is new. The .docx a chat makes with Clavia's
own download tool is not a request document and keeps its own card, which she said was fine.

**The panel is read only since 2026-11-13 (dec.2026-11-13.the-request-document-is-view-only).** It shows the newest version's Word file with Clavia's changes marked, settled in Word. The editor beside the chat is kept, and drawn only when the DOCUMENT_EDITING build switch is on (off by default).

(from [part-4-requests/legal-document/propose-edits-by-chat.md](../part-4-requests/legal-document/propose-edits-by-chat.md))

## 2. Rules it follows

#### legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats · Clavia's edits from either chat arrive as tracked changes in its name
**When** a person asks Clavia, in the request page's Ask chat or in the main New Chat, to change a request's document, **the system shall** write Clavia's change into the newest version's live doc as tracked inserts and deletes marked as Clavia's, with the time, and **shall not** change any word unmarked; Clavia **shall** say in the chat which changes it proposed; **if** the document cannot be edited (legal-document.edit-in-place.r.a-read-only-document-says-why), **then** Clavia **shall** say why and write nothing.
- Status: decided; answered: q.legal-document-chat-edits-which-chats.
- Example legal-document.propose-edits-by-chat.x.ana-asks-for-three-years: Given RQ-1750's Northwind NDA says "two years" in its term clause; Ana has the Legal app role. When Ana asks Clavia in Ask about RQ-1750 "make the term three years". Then the clause shows "two years" struck through and "three years" inserted, both marked as Clavia's; Clavia answers in the chat that it proposed one change to the term clause; read back: Show changes lists Clavia's change with Accept and Reject.
- Example legal-document.propose-edits-by-chat.x.a-signed-document: Given the Northwind NDA is signed. When Ana asks Clavia in New Chat to change its term. Then Clavia says the document is out for signature or signed, so it is read only, and writes nothing.

#### legal-document.propose-edits-by-chat.r.who-may-ask · Who may ask Clavia to propose an edit
**When** a person who is not on the legal side asks Clavia to change a request's document, **the system shall** write nothing, and Clavia **shall** say that only the legal team edits this document.
- Status: decided; answered: q.legal-document-chat-edits-who-may-ask.
- Example legal-document.propose-edits-by-chat.x.a-requester-asks: Given Priya asked for RQ-1750 and has no Legal role. When Priya asks Clavia in New Chat to change the Northwind NDA's term to three years. Then Clavia says only the legal team edits this document, and the document is unchanged.

#### legal-document.propose-edits-by-chat.r.words-inside-a-pending-change · Words inside a change nobody has accepted or rejected yet
**When** a person asks Clavia to change words that sit inside a tracked change nobody has accepted or rejected yet, **the system shall** do what q.legal-document-chat-edits-inside-a-pending-change decides. The recommended option, as built (LB-536): inside one of Clavia's own changes, Clavia rewords that change in place, as one change in its name with the new time, and changed back to the struck words the change goes away; inside a person's tracked edit, or in words Clavia already proposed to remove, it writes nothing and says whose change it is and where legal settles it.
- Status: unknown; open: q.legal-document-chat-edits-inside-a-pending-change.
- Example legal-document.propose-edits-by-chat.x.ana-changes-the-date-again: Given Clavia proposed "1 December 2026" for "[Effective date]" in RQ-1750's Northwind NDA, and nobody has accepted or rejected it; Ana has the Legal app role. When Ana asks Clavia in Ask about RQ-1750 "actually make the effective date 30 November 2026". Then what q.legal-document-chat-edits-inside-a-pending-change decides; as built, the clause shows "[Effective date]" struck and "30 November 2026" inserted, one change of Clavia's; read back: Show changes lists that one change, with the new time.
- Example legal-document.propose-edits-by-chat.x.inside-rogers-tracked-edit: Given Roger changed "two years" to "three years" in the Northwind NDA's term with Track changes on, and nobody has settled it. When Ana asks Clavia in Ask about RQ-1750 to make the term five years. Then what q.legal-document-chat-edits-inside-a-pending-change decides; as built, Clavia writes nothing and says the words are inside Roger's tracked edit, which legal accepts or rejects from the More menu first.

#### legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat · The request's own document opens beside the chat
**When** Clavia's proposal from New Chat or the request page's Ask chat writes changes into a request's document, **the system shall** open that document's newest version beside the chat in the request page's own editor, with Show changes on so each change can be accepted or rejected (legal-document.accept-reject-change), with Download, with Email with Outlook for the request's assignee or a legal admin (legal-email.create), with Open in Word for the legal side (legal-document.open-in-editor), and with Open <request number>, which goes to the request with that document on show; **if** the proposal wrote nothing, **then** the system **shall** open nothing, and Clavia says why in the chat (legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats).
- Status: removed; answered: q.legal-document-chat-edits-the-panel-is-the-request-editor.
- Example legal-document.propose-edits-by-chat.x.the-panel-opens-the-nda: Given Ana has the Legal app role and is the assignee of RQ-1750, whose Northwind NDA says "two years". When Ana asks Clavia in New Chat "change the Northwind NDA's term on RQ-1750 to three years", and the reply ends. Then beside the chat, the Northwind NDA opens in the request page's editor, v<n> of RQ-1750, with Show changes on and Clavia's change listed with Accept and Reject; the panel's toolbar has Download, Email with Outlook, Open in Word and Open RQ-1750; read back: Open RQ-1750 opens the request with the Northwind NDA on show.
- Example legal-document.propose-edits-by-chat.x.a-refusal-opens-nothing: Given the Northwind NDA is signed. When Ana asks Clavia in the Ask chat of RQ-1750 to change its term, and the reply ends. Then no panel opens, and Clavia says in the chat that the document is out for signature or signed, so it is read only.

#### legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat · A document or comparison Clavia adds from a chat opens beside it
**When** Clavia, asked in New Chat or the request page's Ask chat to draft, fill a template or compare versions, adds a document or a comparison to a request, **the system shall** open that document's newest version beside the chat in the same request editor and toolbar as legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat, read after the add so the new document is there; **if** nothing was added (the person said Not now, or the add was refused), **then** the system **shall** open nothing.
- Status: decided; answered: q.legal-document-chat-adds-open-the-editor.
- Example legal-document.propose-edits-by-chat.x.a-comparison-opens-beside-the-chat: Given Ana has the Legal app role and is the assignee of RQ-1750, whose Northwind NDA has v1 and v2. When Ana asks Clavia in RQ-1750's Ask chat to compare v1 with v2, answers Add it, and the reply ends. Then beside the chat, the new comparison opens in the request page's editor with Download, Email with Outlook, Open in Word and Open RQ-1750; read back: the request page's Documents list has the comparison too; had Ana answered Not now, no panel would open.

#### legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel · What the panel shows once the document is gone
**When** the panel opens for a proposal whose document is no longer on the request (a chat reopened after the document was deleted), **the system shall** do what q.legal-document-chat-edits-panel-document-gone decides.
- Status: unknown; open: q.legal-document-chat-edits-panel-document-gone.
- Example legal-document.propose-edits-by-chat.x.a-deleted-document-reopened: Given Clavia proposed a change to the Northwind NDA from a New Chat, and the NDA was later deleted from RQ-1750. When Ana reopens that chat from History. Then what q.legal-document-chat-edits-panel-document-gone decides.

#### legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into · Which version Clavia's chat proposals go into once every version is editable
**When** a person asks Clavia in a chat (the request page's Ask chat, or New Chat) to change a request's document whose older versions are editable, **the system shall** propose the edits into the newest version, as today, and name that version in the proposal, whatever version is on show on the request page; to have Clavia change an older version, the person uses Ask Clavia in that version's side pane (dec.2026-11-10.the-side-pane-works-on-the-version-on-show). Not built yet.
- Status: decided; answered: q.legal-document-propose-edits-by-chat-which-version.
- Example legal-document.propose-edits-by-chat.x.ana-asks-for-a-change-to-v1: Given the Northwind NDA has v1 and v2, both added after every version became editable; Ana has v1 on show on RQ-1750. When Ana asks Clavia in the request page's Ask chat to make the term clause mutual. Then Clavia's tracked change goes into v2, the newest, and the proposal names v2; v1's words stay as they were; read back: after a reload, Show changes on the version the answer names lists Clavia's change, and the other version shows none.

#### legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file · The request's document opens beside the chat as its Word file, read only
**When** Clavia's proposal from New Chat or the request page's Ask chat writes changes into a request's document, **the system shall** open that document's newest version beside the chat as its Word file, read only, with Clavia's changes marked, with Download, with Email with Outlook for the request's assignee or a legal admin, with Open in Word for the legal side, and with Open <request number>; the changes **shall** be accepted or rejected in Word.
- Status: decided; answered: q.legal-document-view-only-chat-panel.
- Example legal-document.propose-edits-by-chat.x.the-panel-shows-the-nda-read-only: Given Ana asks Clavia in New Chat to tighten the term clause of RQ-1750's Northwind NDA; Ana has the Legal app role. When Clavia writes its change into the NDA. Then the panel beside the chat shows the NDA's newest version as its Word file, Clavia's change marked by Clavia, and nothing can be typed; Open in Word opens it in Word, where Ana accepts the change; read back: after Word's sync, Ana opens RQ-1750 and the NDA shows the change accepted.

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
- **deleted-link**: [legal-document.propose-edits-by-chat.x.a-deleted-document-reopened](../part-4-requests/legal-document/propose-edits-by-chat.md). Given Clavia proposed a change to the Northwind NDA from a New Chat, and the NDA was later deleted from RQ-1750. When Ana reopens that chat from History. Then what q.legal-document-chat-edits-panel-document-gone decides.
- **empty-input**: n/a, a chat message that asks for no change proposes nothing.
- **input-while-busy**: n/a, the chat takes the next message after Clavia answers.
- **outside**: [legal-document.propose-edits-by-chat.x.a-signed-document](../part-4-requests/legal-document/propose-edits-by-chat.md). Given the Northwind NDA is signed. When Ana asks Clavia in New Chat to change its term. Then Clavia says the document is out for signature or signed, so it is read only, and writes nothing.
- **same-time**: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (decided).
- **time**: n/a, a proposal waits for legal with no limit.
- **who-may**: [q.legal-document-chat-edits-who-may-ask](../part-4-requests/legal-document/propose-edits-by-chat.md). Answered question: Who may ask Clavia to propose an edit to a request's document? Its words are only tracked changes until legal accepts them.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (decided).

## 10. Open questions on the way

- [q.legal-document-chat-edits-which-chats](../part-4-requests/legal-document/propose-edits-by-chat.md) (one-way door, answered): From which chat may Clavia propose edits to a request's document? If no answer: wait.
- [q.legal-document-chat-edits-who-may-ask](../part-4-requests/legal-document/propose-edits-by-chat.md) (one-way door, answered): Who may ask Clavia to propose an edit to a request's document? Its words are only tracked changes until legal accepts them. If no answer: wait.
- [q.legal-document-view-only-chat-panel](../part-4-requests/legal-document/propose-edits-by-chat.md) (one-way door, answered): Clavia's proposed edits from a chat still land in the live doc as tracked changes. With the document read only in the app (q.legal-document-view-only-docx-preview), the panel beside the chat can show them as marks in the Word file's view but cannot accept or reject them. What should the panel do? If no answer: wait.
- [q.legal-document-chat-adds-open-the-editor](../part-4-requests/legal-document/propose-edits-by-chat.md) (two-way door, answered): When Clavia drafts, fills a template or compares versions from a chat and adds the result to the request, what opens beside the chat? If no answer: that document in the request's own editor.
- [q.legal-document-chat-edits-inside-a-pending-change](../part-4-requests/legal-document/propose-edits-by-chat.md) (two-way door, open): A person asks Clavia to change words that sit inside a tracked change nobody has accepted or rejected yet, Clavia's own earlier proposal or a person's tracked edit. What should Clavia do? If no answer: the recommended option, as built (LB-536).
- [q.legal-document-chat-edits-panel-document-gone](../part-4-requests/legal-document/propose-edits-by-chat.md) (two-way door, open): A chat where Clavia proposed edits is reopened after that document was deleted from the request. What does the panel beside the chat show? If no answer: it says This document is no longer on the request, with Open RQ-n, as built.
- [q.legal-document-chat-edits-the-panel-is-the-request-editor](../part-4-requests/legal-document/propose-edits-by-chat.md) (two-way door, answered): When Clavia edits a request's document from a chat, what opens in the panel beside the chat? If no answer: the request's own document in the request page's editor.
- [q.legal-document-propose-edits-by-chat-which-version](../part-4-requests/legal-document/propose-edits-by-chat.md) (two-way door, answered): Once every version is editable, the request asks for every action of the newest version on every version. Clavia's edits proposed from a chat (the request page's Ask chat, or New Chat) go into the newest version today, and a chat has no version on show. Which version do they go into? If no answer: the newest version, as today; to have Clavia change an older version, the person uses Ask Clavia in that version's side pane.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
