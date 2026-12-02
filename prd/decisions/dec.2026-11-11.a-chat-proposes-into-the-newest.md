---
id: dec.2026-11-11.a-chat-proposes-into-the-newest
kind: decision
title: Clavia's chat proposals go into the newest version; an older version is changed through its own side pane
status: agreed
---

# Clavia's chat proposals go into the newest version; an older version is changed through its own side pane

## 1. Question
Once every version is editable, the request asks for every action of the newest version on every version. Clavia's edits proposed from a chat (the request page's Ask chat, or New Chat) go into the newest version today, and a chat has no version on show. Which version do they go into?

## 2. Choice

```decision
id: dec.2026-11-11.a-chat-proposes-into-the-newest
slice: slice.legal-document-every-version-editable
question: Once every version is editable, Clavia's edits proposed from a chat (the request page's Ask chat, or New Chat) go into the newest version today, and a chat has no version on show. Which version do they go into?
options: [the newest version, as today, and to have Clavia change an older version the person uses Ask Clavia in that version's side pane; the version on show on the request page when the chat is the request page's Ask chat, and the newest from New Chat; Clavia asks which version when the document has more than one editable version]
chosen: the newest version, as today, and to have Clavia change an older version the person uses Ask Clavia in that version's side pane
reason: a chat has no version on show, so the newest is the one version every chat can name; every version still gets Clavia's edits through its own side pane, which the PM's 9A ties to the version on show; and it is the book's recommended option
door: two-way
decided_by: agent: maker-c
date: 2026-11-11
answers: [q.legal-document-propose-edits-by-chat-which-version]
cases: [hp.chat-and-pane-reach-different-versions]
row_answer: keep
changes: [legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into]
rule_text:
- legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into: **When** a person asks Clavia in a chat (the request page's Ask chat, or New Chat) to change a request's document whose older versions are editable, **the system shall** propose the edits into the newest version, as today, and name that version in the proposal, whatever version is on show on the request page; to have Clavia change an older version, the person uses Ask Clavia in that version's side pane (dec.2026-11-10.the-side-pane-works-on-the-version-on-show). Not built yet.
reference: pm:request-2026-11-10-every-version-editable.md "every version is editable and user can perform all the actions as in the latest version"
reference_option: the newest version, as today, and to have Clavia change an older version the person uses Ask Clavia in that version's side pane
door_tests:
- stored data: no, the proposal writes tracked changes into one version's editable doc as today; nothing new is kept
- people part way: no, a proposal puts nobody into a wait; a chat already open keeps proposing into the newest, as today
- deletes data: no, nothing is removed
- sends to real people: no, a proposal stays in the document for legal to accept or reject
- money: no, the same chat turns as today
- law or privacy: no, the same people see the same document
- permissions: no, the same people may ask Clavia in a chat and in the side pane as today
may_change_if: people ask in the request page's chat to change the older version on show and are surprised the newest changed
```

## 3. Why
The question is two-way (the book's block and cases.md o.05) and was open on its recommended option. Every door test is no: it keeps today's target for a chat, and the older versions get Clavia's edits through the side pane, which is already decided.

### 1. Restate the case
Ana has v1 of the Northwind NDA on show on the request page, and v2 is the newest. She asks Clavia in the request page's Ask chat to make the term clause mutual. Which version gets Clavia's tracked change? Hard part: hp.chat-and-pane-reach-different-versions (on one page the chat proposes into the newest while the side pane acts on the older version on show). No case row names this question.

### 2. Who is hurt, and how many
Each person who asks for a change from a chat while an older version is on show: unknown, count on the tenant. Under the pick 1 version, the newest, gets each proposal, as today. New Chat has no request page at all, so under every option its proposals go into the newest.

### 3. What the reference product does
The PM team is the reference: pm:request-2026-11-10-every-version-editable.md "every version is editable and user can perform all the actions as in the latest version". That asks that Clavia's edits reach every version; it does not say through which door. The PM's 9A says the side pane works on the version on show (pm:answers.md "a run, Apply and Undo work on the version on show"), so an older version already has Clavia's edits through its own pane. The first option meets the request that way and keeps the chat as it is.

### 4. What our code does today
Clavia's chat edits go into the document's one live doc and name its current version (today.md t.40): be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json "out.writePath = '/api/doc/' + aid + '/ops'" and be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_28.json "Object cv = d.currentVersion". The rule legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into is unknown, not built yet.

### 5. Options
1. The newest version, as today; an older version is changed through Ask Clavia in its own side pane (recommended).
2. The version on show when the chat is the request page's Ask chat, the newest from New Chat.
3. Clavia asks which version when the document has more than one editable version.

### 6. Cost to people part way through
A chat already open keeps proposing into the newest under option 1. Under option 2 the same chat would start writing into whatever version is on show, so a person who switched versions mid-chat would see the next proposal land in another version. Under option 3 each proposal waits for an extra answer.

### 7. Data shape and undo
Every option writes tracked changes into one version's editable doc, which keeps its id and gains the marked words at a higher revision (legal-document.propose-edits-by-chat~legal-document.l.artifact). Nothing new is kept. Moving to option 2 later is a code change. Two-way.

### 8. Law and privacy
n/a: the pick changes which version's doc gets a tracked change; nothing leaves the app and no new data is kept, so GDPR, CAN-SPAM and the Gmail and Yahoo rules do not apply.

### 9. Pick and why
Option 1, the reference's option and the book's recommended: a chat has no version on show, New Chat has no page at all, and the side pane already reaches every version: Clavia's edits there come as clause cards the person applies into the version on show (legal-document.ask-in-pane.r.edits-come-as-clause-cards). Pre-mortem: three months later Ana asks the page's chat for a change while v1 is on show, and the change lands in v2 without her seeing it. Guard: the proposal names the version it went into, and the side pane on v1 is the way to change v1; S5 can add a line in the chat when an older version is on show.

### 10. Proof that it works
Given the Northwind NDA has v1 and v2, both added after every version became editable, and Ana has v1 on show on the request page
When Ana asks Clavia in the request page's Ask chat to make the term clause mutual, and then asks Ask Clavia in v1's side pane for the same change and presses Apply on its clause card
Then the chat's tracked change is in v2 and names v2, the applied card's change is in v1, and after a reload Show changes on v2 lists only Clavia's change and on v1 only Ana's applied change
