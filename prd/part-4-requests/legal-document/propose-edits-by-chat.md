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
  - be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json "a tracked change in Clavia's name"
  - be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json "Out for signature or signed, so it is read only."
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
  - be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json "Only the legal team edits this document."
```

#### legal-document.propose-edits-by-chat.r.words-inside-a-pending-change · Words inside a change nobody has accepted or rejected yet
**When** a person asks Clavia to change words that sit inside a tracked change nobody has accepted or rejected yet, **the system shall** do what q.legal-document-chat-edits-inside-a-pending-change decides. The recommended option, as built (LB-536): inside one of Clavia's own changes, Clavia rewords that change in place, as one change in its name with the new time, and changed back to the struck words the change goes away; inside a person's tracked edit, or in words Clavia already proposed to remove, it writes nothing and says whose change it is and where legal settles it.

```rule
id: legal-document.propose-edits-by-chat.r.words-inside-a-pending-change
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.propose-edits-by-chat.x.ana-changes-the-date-again, legal-document.propose-edits-by-chat.x.inside-rogers-tracked-edit]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json "reword Clavia's own pending insertion in place"
  - be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json "legal settles tracked edits from the More menu"
  - pm:answers.md "inside anyone else change, write nothing and say whose change it is and where legal settles it"
```

#### legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat · The request's own document opens beside the chat
**When** Clavia's proposal from New Chat or the request page's Ask chat writes changes into a request's document, **the system shall** open that document's newest version beside the chat in the request page's own editor, with Show changes on so each change can be accepted or rejected (legal-document.accept-reject-change), with Download, with Email with Outlook for the request's assignee or a legal admin (legal-email.create), with Open in Word for the legal side (legal-document.open-in-editor), and with Open <request number>, which goes to the request with that document on show; **if** the proposal wrote nothing, **then** the system **shall** open nothing, and Clavia says why in the chat (legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats).

```rule
id: legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat
ears: complex
uses: [legal-document.f.artifact-id]
cases: [outside]
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-chat-edits-the-panel-is-the-request-editor]
examples: [legal-document.propose-edits-by-chat.x.the-panel-opens-the-nda, legal-document.propose-edits-by-chat.x.a-refusal-opens-nothing]
proofs: []
sources:
  - pm:answers.md "the artifact which opens in the right should be the same editing engine we have inside request with the same open in word, download , email with outlook options"
  - fe:data/proposeEdit.ts "export const PROPOSED = 'proposed'"
  - fe:clavia/chat/ProposedEditPanel.tsx "openDocument(newest)"
  - fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "{r && canEmail(signedIn, r.assignee_user_id) && ("
```

**Not what the app does now.** The panel beside the chat shows the Word file read only (dec.2026-11-13.the-request-document-is-view-only, legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file); the editor there returns only with DOCUMENT_EDITING.

#### legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat · A document or comparison Clavia adds from a chat opens beside it
**When** Clavia, asked in New Chat or the request page's Ask chat to draft, fill a template or compare versions, adds a document or a comparison to a request, **the system shall** open that document's newest version beside the chat in the same request editor and toolbar as legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat, read after the add so the new document is there; **if** nothing was added (the person said Not now, or the add was refused), **then** the system **shall** open nothing.

```rule
id: legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat
ears: complex
uses: [legal-document.f.artifact-id]
cases: [outside]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-chat-adds-open-the-editor]
examples: [legal-document.propose-edits-by-chat.x.a-comparison-opens-beside-the-chat]
proofs: []
sources:
  - pm:answers.md "the agent should open the document editing engine in the right as artifact"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json "The document card in the chat (Legal Document | Document Card)"
  - fe:data/proposeEdit.ts "export const ADDED = 'added'"
  - fe:clavia/chat/ProposedEditPanel.tsx "void refresh(ENTITY.legalDocument, ENTITY.legalActivity)"
```

#### legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel · What the panel shows once the document is gone
**When** the panel opens for a proposal whose document is no longer on the request (a chat reopened after the document was deleted), **the system shall** do what q.legal-document-chat-edits-panel-document-gone decides.

```rule
id: legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel
ears: event
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.propose-edits-by-chat.x.a-deleted-document-reopened]
proofs: []
sources:
  - fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "This document is no longer on the request"
  - pm:answers.md "no panel opens at all"
```

#### legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into · Which version Clavia's chat proposals go into once every version is editable
**When** a person asks Clavia in a chat (the request page's Ask chat, or New Chat) to change a request's document whose older versions are editable, **the system shall** propose the edits into the newest version, as today, and name that version in the proposal, whatever version is on show on the request page; to have Clavia change an older version, the person uses Ask Clavia in that version's side pane (dec.2026-11-10.the-side-pane-works-on-the-version-on-show). Not built yet.

```rule
id: legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.a-chat-proposes-into-the-newest
questions: [q.legal-document-propose-edits-by-chat-which-version]
examples: [legal-document.propose-edits-by-chat.x.ana-asks-for-a-change-to-v1]
proofs: []
sources:
  - pm:request-2026-11-10-every-version-editable.md "every version is editable and user can perform all the actions as in the latest version"
```

#### legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file · The request's document opens beside the chat as its Word file, read only
**When** Clavia's proposal from New Chat or the request page's Ask chat writes changes into a request's document, **the system shall** open that document's newest version beside the chat as its Word file, read only, with Clavia's changes marked, with Download, with Email with Outlook for the request's assignee or a legal admin, with Open in Word for the legal side, and with Open <request number>; the changes **shall** be accepted or rejected in Word.

```rule
id: legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file
ears: event
uses: [legal-document.f.artifact-id]
cases: [outside]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-view-only-chat-panel]
examples: [legal-document.propose-edits-by-chat.x.the-panel-shows-the-nda-read-only]
proofs: []
sources:
  - pm:answers.md "the panel beside a chat shows the document's Word file read only, Clavia's changes marked, and they are accepted in Word"
  - fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "if (!DOCUMENT_EDITING) {"
```

## 3. Examples

```example
id: legal-document.propose-edits-by-chat.x.ana-asks-for-three-years
rules: [legal-document.propose-edits-by-chat.r.clavia-proposes-from-both-chats]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA says "two years" in its term clause; Ana holds the Legal access role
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
  - Priya asked for RQ-1750 and is on the Non-Legal side (no Legal access role)
when: Priya asks Clavia in New Chat to change the Northwind NDA's term to three years
then:
  - Clavia says only the legal team edits this document, and the document is unchanged
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.ana-changes-the-date-again
rules: [legal-document.propose-edits-by-chat.r.words-inside-a-pending-change]
case: n/a: an edge of the main path, not a case
states: [legal-document.s.live]
given:
  - Clavia proposed "1 December 2026" for "[Effective date]" in RQ-1750's Northwind NDA, and nobody has accepted or rejected it; Ana holds the Legal access role
when: Ana asks Clavia in Ask about RQ-1750 "actually make the effective date 30 November 2026"
then:
  - what q.legal-document-chat-edits-inside-a-pending-change decides; as built, the clause shows "[Effective date]" struck and "30 November 2026" inserted, one change of Clavia's
  - read back: Show changes lists that one change, with the new time
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.inside-rogers-tracked-edit
rules: [legal-document.propose-edits-by-chat.r.words-inside-a-pending-change]
case: n/a: an edge of the main path, not a case
states: [legal-document.s.live]
given:
  - Roger changed "two years" to "three years" in the Northwind NDA's term with Track changes on, and nobody has settled it
when: Ana asks Clavia in Ask about RQ-1750 to make the term five years
then:
  - what q.legal-document-chat-edits-inside-a-pending-change decides; as built, Clavia writes nothing and says the words are inside Roger's tracked edit, which legal accepts or rejects from the More menu first
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.the-panel-opens-the-nda
rules: [legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana holds the Legal access role and is the assignee of RQ-1750, whose Northwind NDA says "two years"
when: Ana asks Clavia in New Chat "change the Northwind NDA's term on RQ-1750 to three years", and the reply ends
then:
  - beside the chat, the Northwind NDA opens in the request page's editor, v<n> of RQ-1750, with Show changes on and Clavia's change listed with Accept and Reject
  - the panel's toolbar has Download, Email with Outlook, Open in Word and Open RQ-1750
  - read back: Open RQ-1750 opens the request with the Northwind NDA on show
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.a-refusal-opens-nothing
rules: [legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat]
case: outside
states: [legal-document.s.signed]
given:
  - the Northwind NDA is signed
when: Ana asks Clavia in the Ask chat of RQ-1750 to change its term, and the reply ends
then:
  - no panel opens, and Clavia says in the chat that the document is out for signature or signed, so it is read only
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.a-comparison-opens-beside-the-chat
rules: [legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana holds the Legal access role and is the assignee of RQ-1750, whose Northwind NDA has v1 and v2
when: Ana asks Clavia in RQ-1750's Ask chat to compare v1 with v2, answers Add it, and the reply ends
then:
  - beside the chat, the new comparison opens in the request page's editor with Download, Email with Outlook, Open in Word and Open RQ-1750
  - read back: the request page's Documents list has the comparison too
  - had Ana answered Not now, no panel would open
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.a-deleted-document-reopened
rules: [legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel]
case: deleted-link
states: []
given:
  - Clavia proposed a change to the Northwind NDA from a New Chat, and the NDA was later deleted from RQ-1750
when: Ana reopens that chat from History
then:
  - what q.legal-document-chat-edits-panel-document-gone decides
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.ana-asks-for-a-change-to-v1
rules: [legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v2, both added after every version became editable; Ana has v1 on show on RQ-1750
when: Ana asks Clavia in the request page's Ask chat to make the term clause mutual
then:
  - Clavia's tracked change goes into v2, the newest, and the proposal names v2; v1's words stay as they were
  - read back: after a reload, Show changes on the version the answer names lists Clavia's change, and the other version shows none
proof: none
```

```example
id: legal-document.propose-edits-by-chat.x.the-panel-shows-the-nda-read-only
rules: [legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana asks Clavia in New Chat to tighten the term clause of RQ-1750's Northwind NDA
  - Ana holds the Legal access role
when: Clavia writes its change into the NDA
then:
  - the panel beside the chat shows the NDA's newest version as its Word file, Clavia's change marked by Clavia, and nothing can be typed
  - Open in Word opens it in Word, where Ana accepts the change
  - read back: after Word's sync, Ana opens RQ-1750 and the NDA shows the change accepted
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
| legal-document.propose-edits-by-chat.k.deleted-link | deleted-link | legal-document.propose-edits-by-chat.x.a-deleted-document-reopened |
| legal-document.propose-edits-by-chat.k.input-while-busy | input-while-busy | n/a: the chat takes the next message after Clavia answers |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.propose-edits-by-chat.t.panel-open-request | screen.request-document-artifact.open-request | Open <request number> | goes to the request page with this document on show (`?doc=<id>`); in the read-only panel of dec.2026-11-13.the-request-document-is-view-only | legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | yes |
| legal-document.propose-edits-by-chat.t.panel-email | screen.request-document-artifact.email-outlook | Email with Outlook (aria-label) | opens the request page's Email with Outlook modal, this document first; drawn for the request's assignee or a legal admin only; in the read-only panel of dec.2026-11-13.the-request-document-is-view-only | legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file | yes |

## 8. Open questions

```question
id: q.legal-document-chat-edits-the-panel-is-the-request-editor
blocks: [legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat]
ask: When Clavia edits a request's document from a chat, what opens in the panel beside the chat?
options: [the request's own document in the request page's editor, with Open in Word, Download and Email with Outlook (recommended); the chat's own document viewer]
recommended: the request's own document in the request page's editor, with Open in Word, Download and Email with Outlook
default_if_no_answer: the request's own document in the request page's editor
door: two-way
who: Apoorva Ankit, PM for Intake
status: answered
answer: the recommended option — pm:answers.md "the artifact which opens in the right should be the same editing engine we have inside request with the same open in word, download , email with outlook options". Apoorva Ankit's comment on LB-512. legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat carries it
level: main
```

```question
id: q.legal-document-chat-adds-open-the-editor
blocks: [legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat]
ask: When Clavia drafts, fills a template or compares versions from a chat and adds the result to the request, what opens beside the chat?
options: [that document in the request's own editor, as an edit opens (recommended); the chat's own document card]
recommended: that document in the request's own editor, as an edit opens
default_if_no_answer: that document in the request's own editor
door: two-way
who: Apoorva Ankit, PM for Intake
status: answered
answer: the recommended option — pm:answers.md "the agent should open the document editing engine in the right as artifact". Apoorva Ankit's comment on LB-513. legal-document.propose-edits-by-chat.r.a-document-clavia-adds-opens-beside-the-chat carries it
level: main
```

```question
id: q.legal-document-chat-edits-panel-document-gone
blocks: [legal-document.propose-edits-by-chat.r.a-gone-document-in-the-panel]
ask: A chat where Clavia proposed edits is reopened after that document was deleted from the request. What does the panel beside the chat show?
options: [it says This document is no longer on the request, It was removed from RQ-n, with Open RQ-n (recommended); no panel opens at all]
recommended: it says This document is no longer on the request, It was removed from RQ-n, with Open RQ-n
default_if_no_answer: it says This document is no longer on the request, with Open RQ-n, as built
door: two-way
who: Apoorva Ankit, PM for Intake
status: answered
answer: option B as this page writes them - pm:answers.md "no panel opens at all". She answered it on Atlas LB-670 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position
level: main
```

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

```question
id: q.legal-document-propose-edits-by-chat-which-version
blocks: [legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into]
ask: Once every version is editable, the request asks for every action of the newest version on every version. Clavia's edits proposed from a chat (the request page's Ask chat, or New Chat) go into the newest version today, and a chat has no version on show. Which version do they go into?
options: [the newest version, as today; to have Clavia change an older version, the person uses Ask Clavia in that version's side pane (recommended) | the version on show on the request page when the chat is the request page's Ask chat, and the newest from New Chat | Clavia asks which version when the document has more than one editable version]
recommended: the newest version, as today; to have Clavia change an older version, the person uses Ask Clavia in that version's side pane
default_if_no_answer: the newest version, as today; to have Clavia change an older version, the person uses Ask Clavia in that version's side pane
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, decided two-way by make-decisions on 2026-11-11 (dec.2026-11-11.a-chat-proposes-into-the-newest): the newest version, as today, and to have Clavia change an older version the person uses Ask Clavia in that version's side pane
```

```question
id: q.legal-document-chat-edits-inside-a-pending-change
blocks: [legal-document.propose-edits-by-chat.r.words-inside-a-pending-change]
ask: A person asks Clavia to change words that sit inside a tracked change nobody has accepted or rejected yet, Clavia's own earlier proposal or a person's tracked edit. What should Clavia do?
options: [inside Clavia's own change, reword it in place, and changed back to the struck words the change goes away; inside anyone else's change, write nothing and say whose change it is and where legal settles it (recommended) | write nothing inside any pending change, and say legal settles it first | also propose changes inside people's tracked edits, as Word allows]
recommended: inside Clavia's own change, reword it in place, and changed back to the struck words the change goes away; inside anyone else's change, write nothing and say whose change it is and where legal settles it
default_if_no_answer: the recommended option, as built (LB-536)
door: two-way
level: edge
who: Apoorva Ankit, PM for Intake
status: answered
answer: option B as this page writes them - pm:answers.md "inside anyone else change, write nothing and say whose change it is and where legal settles it". She answered it on Atlas LB-669 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position
answer: none
```

```question
id: q.legal-document-view-only-chat-panel
blocks: [legal-document.propose-edits-by-chat.r.the-panel-beside-the-chat-shows-the-word-file]
ask: Clavia's proposed edits from a chat still land in the live doc as tracked changes. With the document read only in the app (q.legal-document-view-only-docx-preview), the panel beside the chat can show them as marks in the Word file's view but cannot accept or reject them. What should the panel do?
options: [show the document's Word file read only, Clavia's changes as marks by "Clavia", with Open in Word to accept or reject them there (recommended, follows the request); keep the editor with Accept and Reject in this panel only]
recommended: show the document's Word file read only, Clavia's changes as marks by "Clavia", with Open in Word to accept or reject them there
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option — pm:answers.md "the panel beside a chat shows the document's Word file read only, Clavia's changes marked, and they are accepted in Word". Carried by dec.2026-11-13.the-request-document-is-view-only
level: main
```
