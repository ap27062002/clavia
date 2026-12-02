---
id: chg.2026-11-11.lb-571-page-loading
kind: change
title: A page being read shows that it is (LB-571)
slice: slice.playbook-details-page-loading
status: open
skill_version: git:none files:e3b0c442
---

# A page being read shows that it is (LB-571)

## 1. Why
QA on LB-571: "Loading states to be added at all steps and pages in the application." A survey of every routed
page found five waits that drew nothing (d.01, d.03 to d.06) and one false "no longer exists" (d.02). The fix
touches app/src only and reuses what the app has: the words the playbook says while it opens, and the request
page's circular loader. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.playbook-details-page.k.before-first-answer | changed | screens/part-2-playbooks.md | says Opening the playbook…; why: d.01, t.01 |
| obj-lb-playbook.r.a-link-opens-one-playbook | changed | part-2-playbooks/obj-lb-playbook/00-about.md | the wait's words, and gone waits for the reads; why: d.02, t.02 |
| screen.playbook-chat-gate.k.before-first-answer | changed | screens/part-2-playbooks.md | one circular loader; why: d.03, t.03 |
| screen.home-screen.k.before-first-answer | changed | screens/part-1-chat.md | one circular loader, and the app frame's loader says the same words on New Chat; why: d.04, t.04, LB-1363 |
| screen.thread-screen.k.before-first-answer | changed | screens/part-1-chat.md | one circular loader; why: d.05, t.05 |
| screen.request-page.ask-clavia | changed | screens/part-4-requests.md | the ask screen's wait; why: d.06, t.06 |
| screen.playbook-details-page.k.loads-in-pieces | changed | screens/part-2-playbooks.md | says Opening the playbook…; why: d.01, t.01 |
| screen.canvas.k.before-first-answer | changed | screens/part-1-chat.md | a playbook's viewer says Opening the playbook… while its code loads; why: decision review rv1.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.lb-571-page-loading
why: QA asked for a loading state wherever a page is being read
decisions: []
added: []
changed: [screen.playbook-details-page.k.before-first-answer, obj-lb-playbook.r.a-link-opens-one-playbook, screen.playbook-chat-gate.k.before-first-answer, screen.home-screen.k.before-first-answer, screen.thread-screen.k.before-first-answer, screen.request-page.ask-clavia, screen.playbook-details-page.k.loads-in-pieces, screen.canvas.k.before-first-answer]
removed: []
```

#### obj-lb-playbook.r.a-link-opens-one-playbook · A playbook's own address and its link page open it, or say why not
**The system shall** open a playbook full screen over the list at `/playbooks/<key>`, and the published version at `/playbooks/<link name>/details`; a key waiting out its Undo goes back to the list, a link name no published playbook holds shows the broken link page, a person who may not see it gets the no-access page, and a key that names no playbook says the playbook no longer exists when its reads have answered with no row; until the page knows which, it says "Opening the playbook…".

```rule
id: obj-lb-playbook.r.a-link-opens-one-playbook
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see]
cases: [direct-link, link]
states: [obj-lb-playbook.s.live]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.x.a-link-to-a-draft-is-broken]
proofs: []
sources:
  - fe:clavia/screens/PlaybooksScreen.tsx "if (gone) return <Navigate to="
  - fe:data/playbookAccess.ts "if (!args.row || args.row.status !== 'live') return 'broken'"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook no longer exists."
  - fe:clavia/playbooks/PlaybookDetailsPage.tsx "Opening the playbook…"
  - fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row"
```

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.request-page.ask-clavia | Ask about <request key> (the placeholder) | the chat box at the bottom of the page | no action: since LB-81 it navigates to this request's own ask screen on Enter, carrying the typed words in the address, and starts no conversation on the master chat (chat-thread.start.r.a-request-page-ask-leaves-this-surface). While that screen's code loads it draws one circular loader in its middle. Then the typed words stand where the reply's thread will be, under the way back to the request, until the chat has started. The loader under the way back is for the address with no question and no conversation in it, while the request is read | actor.lawyer, actor.legal-admin | fe:clavia/intake/RequestPage.tsx "placeholder={`Ask about ${r.request_key}`}" · fe:clavia/intake/RequestPage.tsx "/ask?q=${encodeURIComponent(t)}" · fe:clavia/assistant/AskAboutRequest.tsx "<PageLoader label=" · fe:App.tsx "<Suspense fallback={<PageLoader label=" |

The other rows are on their pages in this PR.

## Round 2 (PR #789, 2026-11-20): one loading look, and the 5 PM answers of 17 Nov

- word.ring: a page, a list, a table, a menu or Settings shows the ring with its words beside it
  (q.loading-pages-and-tables, answer C); a busy button or an upload's thumbnail shows the ring alone.
- The rows that said "the ring, read aloud as X" now say "the ring with the words X beside it"
  (chat-thread History paging, the Intake list, the requester's request page, web review).
- legal-request: five answered questions added (q.loading-upload-slow-line,
  q.loading-cards-for-flows-not-built, q.loading-reading-card-close,
  q.loading-words-while-a-file-opens, q.loading-pages-and-tables).
- No row changed for LB-342 (Upload v<n> keeps its dialog open) or screen.login.continue (the pen):
  the code keeps what the book says.

## Round 3 (PR #789, 2026-11-28): every remaining wait, checked against the book

- word.ring: a person's name that waits for the people list shows the ring with "Loading…", never —,
  No owner or Unassigned (under q.loading-pages-and-tables, answer C: a table or page waits with words).
  A count before its first answer shows the ring alone, except the Intake list's faint 0.
- legal-request.r.the-intake-list-counts-what-the-server-counts is unchanged: the code had turned
  Intake's first count into a ring, against the rule, and was put back to the faint 0.
- legal-request: three open two-way questions, each recommending what is built:
  q.loading-counts-before-their-answer, q.loading-download-toast, q.loading-share-title-before-the-name.
  They run on their defaults until the PM answers.
- The book missed these: round 3 was built from a code sweep before the rows were written. Written
  here after a book-vs-code check found the Intake conflict.

## Round 4 (LB-1363, 2026-11-29): the app frame's loader says the chat's words on New Chat

- LB-1363 "New Chat shows two loading marks and the menu while it opens": the app frame draws first and its
  own loader said Opening Clavia… on every route, so New Chat showed that name and then the chat's own
  Opening the chat… on the same load. Engineering decided option A on 2026-11-29, no PM needed: the frame
  keeps drawing first as the app frame, and its loader says Opening the chat… on New Chat's addresses (/ and
  /chat) and Opening Clavia… elsewhere (dec.2026-11-29.new-chat-frame-loader-says-opening-the-chat).
- screen.home-screen.k.before-first-answer now says the frame's loader says the same words on New Chat, so one
  loader name shows throughout. The logged getSnapshot warning the ticket also names comes from the platform's
  chat helper in a local build only, and is not this app's code.
