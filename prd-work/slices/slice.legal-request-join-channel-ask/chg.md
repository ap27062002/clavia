---
id: chg.2026-11-23.legal-request-join-channel-ask
kind: change
title: Build the join of a second channel ask to the first request, as the book already says
slice: slice.legal-request-join-channel-ask
status: open
skill_version: git:746d10f06 files:882d9a07
---

# Build the join of a second channel ask to the first request, as the book already says

## 1. Why
The gap row missing-action:legal-request.join-channel-ask (Atlas LB-944): the book says a second ask from the same person about the same thing joins the first open request, and the code this repo holds still makes a new request every time. The book change chg.2026-11-19.intake-channels-actions already wrote the rows; this note lists them as the rows the slice builds, text kept.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.join-channel-ask | changed | part-4-requests/legal-request/join-channel-ask.md | target text kept; the code must follow it; why: missing-action:legal-request.join-channel-ask, t.01, t.02, d.03 |
| legal-request.join-channel-ask.r.the-same-ask-joins-the-first | changed | part-4-requests/legal-request/join-channel-ask.md | target text kept; the code must follow it; why: missing-action:legal-request.join-channel-ask |
| legal-request.join-channel-ask.r.how-short-the-window-is | changed | part-4-requests/legal-request/join-channel-ask.md | target text kept; the code must follow it; why: missing-action:legal-request.join-channel-ask |
| legal-request.join-channel-ask.r.what-is-the-same-person-and-thing | changed | part-4-requests/legal-request/join-channel-ask.md | target text kept; the code must follow it; why: missing-action:legal-request.join-channel-ask |
| legal-request.join-channel-ask.r.what-the-joined-line-is | changed | part-4-requests/legal-request/join-channel-ask.md | target text kept; the code must follow it; why: missing-action:legal-request.join-channel-ask, t.03, d.01, d.02 |
| legal-request.join-channel-ask.r.the-asker-is-told-of-the-join | changed | part-4-requests/legal-request/join-channel-ask.md | target text kept; the code must follow it; why: missing-action:legal-request.join-channel-ask, t.06 |
| legal-request.join-channel-ask.r.two-asks-at-once-make-one-request | changed | part-4-requests/legal-request/join-channel-ask.md | target text kept; the code must follow it; why: missing-action:legal-request.join-channel-ask |
| legal-request.join-channel-ask~legal-activity.l.request | changed | part-4-requests/legal-request/join-channel-ask.md | target text kept; the code must follow it; why: missing-action:legal-request.join-channel-ask, t.04 |

## 3. New and changed rows in full

```change
id: chg.2026-11-23.legal-request-join-channel-ask
why: the code must follow the book's join of a second channel ask (missing-action:legal-request.join-channel-ask)
decisions: []
added: []
changed: [legal-request.join-channel-ask, legal-request.join-channel-ask.r.the-same-ask-joins-the-first, legal-request.join-channel-ask.r.how-short-the-window-is, legal-request.join-channel-ask.r.what-is-the-same-person-and-thing, legal-request.join-channel-ask.r.what-the-joined-line-is, legal-request.join-channel-ask.r.the-asker-is-told-of-the-join, legal-request.join-channel-ask.r.two-asks-at-once-make-one-request, legal-request.join-channel-ask~legal-activity.l.request]
removed: []
```

### part-4-requests/legal-request/join-channel-ask.md, 2. Rules

#### legal-request.join-channel-ask.r.the-same-ask-joins-the-first · A second ask from the same person about the same thing, within a short window, joins the first request
**When** a channel ask is about to be raised, and the same person raised a request about the same thing within the window, **the system shall** add the second ask as a line on that request's thread, and **shall not** make a second request.

#### legal-request.join-channel-ask.r.how-short-the-window-is · The window is for as long as the first request is open
**When** the raising looks for a request to join, **the system shall** look at the asker's requests that are still open, however long ago they arrived, and **shall** join none that is closed or deleted.

#### legal-request.join-channel-ask.r.what-is-the-same-person-and-thing · Clavia judges from the words alone whether two asks are the same person and the same thing
**When** the raising compares two asks, **the system shall** let Clavia judge from the words alone whether they are the same person and the same thing, whichever channel each came on.

#### legal-request.join-channel-ask.r.what-the-joined-line-is · The second ask is written as the asker's line, and the join as one event line
**When** a second ask joins a request, **the system shall** write the ask's words as a reply line from the asker on the request's thread, marked with the channel it came on, and the join as one event line, both in one call, so neither is left without the other.

#### legal-request.join-channel-ask.r.the-asker-is-told-of-the-join · The second thread is told which request it joined
**When** a second ask joins a request, **the system shall** post one reply in the second thread, "Added to RQ-n" with the request's link, and **shall** keep that thread joined to the request too.

#### legal-request.join-channel-ask.r.two-asks-at-once-make-one-request · Two asks from one person at the same moment make one request
**When** two asks from the same person are raised at the same moment, **the system shall** raise them one after the other, so the second finds the first and joins it.

### part-4-requests/legal-request/join-channel-ask.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-request.join-channel-ask~legal-activity.l.request | legal-activity.l.request | keep | the joined lines point at the first request; the request row gains only a newer last activity time | legal-request.join-channel-ask.r.the-same-ask-joins-the-first | decided | see legal-request.join-channel-ask.r.the-same-ask-joins-the-first |
