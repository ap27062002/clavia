---
id: dec.2026-11-29.the-request-page-reads-again-when-it-comes-back-into-view
kind: decision
title: The request page reads the request, its activity and its documents again whenever the window comes back into view
status: agreed
---

# The request page reads the request, its activity and its documents again whenever the window comes back into view

## 1. Question

A request page left open in one browser tab never shows a note posted in another tab. Today the
page's window-focus re-read is mounted only while an envelope on the request is a pending draft or
out, and the handler for it is called only when a read was skipped, so a request with no pending
envelope never reads again when the person looks at it (Atlas LB-1349, QA run 2026-11-28-full,
case `qa.access.intake-work.second-tab-sees-note`). Should the page read the request, its activity
and its documents again every time the window gets focus or the tab comes back into view?

## 2. Choice

```decision
id: dec.2026-11-29.the-request-page-reads-again-when-it-comes-back-into-view
question: Should the request page read the request, its activity and its documents again every time the window gets focus or the tab comes back into view, envelope or not?
options: [yes: every time the window gets focus or the tab comes back into view, the page reads the request, its activity and its documents again, at most once a second | no: the page reads again only while an envelope is a pending draft or out, and the person reloads the tab]
chosen: yes: every time the window gets focus or the tab comes back into view, the page reads the request, its activity and its documents again, at most once a second
reason: engineering's call on 2026-11-29: a request page must show a note posted in another tab as soon as the person looks at it, at most one read a second, whether or not an envelope is pending, as Atlas LB-1349 asks. The PM had already answered the window-focus re-read for a document open in Word (pm:answers.md "yes: the page re-reads when the window gets focus again, and once a minute"); this widens that answer from the Word case to every visit to the page
door: two-way
decided_by: Harshal Kotti (engineering)
date: 2026-11-29
answers: []
changes: [legal-request.r.the-page-reads-again-when-it-comes-back-into-view]
may_change_if: the reads a page makes on focus prove too heavy for the platform, and one caller-wide interval replaces them
```

## 3. Why

The page already reads its documents and comments again on focus (`fe:clavia/intake/RequestPage.tsx
"window.addEventListener('focus', again)"`), but the request row and its activity do not come with
them. The 45-second and MQTT reads that do carry them are both tied to DocuSign: a change with no
envelope behind it never arrives. Reading again on focus, at most once a second, is one more read
of records the person may already see, so nothing is stored, sent, deleted or made visible that was
not before; it is screen behaviour on the page and a two-way door.
