---
id: dec.2026-11-11.word-sync-pause-shows-instructions
kind: decision
title: While Word sync is paused, the page shows a popup with instructions, and Check again catches up
status: agreed
---

# While Word sync is paused, the page shows a popup with instructions, and Check again catches up

## 1. Question
Word sync signs in to SharePoint through one shared workspace login, the same one for every document, not each person's. When that login expires, Word sync stops for every document at once. The plan put to the PM: a "Not syncing" line on each document open in Word, and a Reconnect button that renews the shared login, after which every paused document catches up version by version; if the platform does not let the app renew the login, the button becomes a link to the connection's settings page. Is this plan OK?

## 2. Choice

```decision
id: dec.2026-11-11.word-sync-pause-shows-instructions
slice: slice.legal-document-every-version-editable
question: When the shared workspace SharePoint login that Word sync uses expires and Word sync stops for every document, what does the request page do?
options: [the plan as asked: a Reconnect button renews the shared login, then every paused document catches up, and a link to the connection's settings page if the app cannot renew it; a popup with instructions on what to do: it says Word sync is paused, a legal admin renews the workspace's SharePoint connection in the platform, anyone else asks a legal admin, then Check again catches up, with no button that renews a connection]
chosen: a popup with instructions on what to do: it says Word sync is paused, a legal admin renews the workspace's SharePoint connection in the platform, anyone else asks a legal admin, then Check again catches up, with no button that renews a connection
reason: the PM's answer in his own words, pm:answers.md "popup with instructions on what to do", to "Is this plan OK?"; Sujal Aggarwal confirmed in chat on 2026-11-11 how it is built
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-reconnect-the-shared-login]
cases: [legal-document.reconnect-editor.k.who-may, legal-document.reconnect-editor.k.call-fails]
row_answer: n/a: no link row changes; the request keeps its documents, and only paused Word sessions are caught up
changes: [legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions, legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document, legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open, legal-document.reconnect-editor.r.the-band-reopens-the-popup, legal-document.reconnect-editor.r.nothing-in-the-app-renews-the-connection, legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection, legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session]
rule_text:
- legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions: **While** any Word session of a document on the request is paused, **the system shall** show a lawyer or legal admin a popup that says Word sync is paused and gives the steps: a legal admin renews the workspace's SharePoint connection in the UnifyApps platform's Connections, anyone else asks a legal admin, then either presses Check again.
- legal-document.reconnect-editor.r.check-again-catches-up-each-paused-document: **When** Check again is pressed, **the system shall** catch up each of the request's paused documents, version by version, and close the popup once all are caught up.
- legal-document.reconnect-editor.r.still-paused-keeps-the-popup-open: **If** a paused version still cannot be caught up, **then the system shall** keep the popup open and say the SharePoint sign-in still is not working, with the reason.
- legal-document.reconnect-editor.r.the-band-reopens-the-popup: **While** a version is paused, **the system shall** show a small "Word sync paused" band on its row whose What to do opens the popup again.
- legal-document.reconnect-editor.r.nothing-in-the-app-renews-the-connection: **The system shall not** offer any control that renews, re-authorises or makes a SharePoint connection for Word sync.
- legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection: **The system shall** sync every document's Word file through one workspace SharePoint connection, not the request's and not each person's.
- legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session: **If** a sync meets the workspace's sign-in expired, **then the system shall** pause that session and keep what changed; every open session of every document pauses the same way.
reference: pm:answers.md "popup with instructions on what to do"
reference_option: a popup with instructions on what to do: it says Word sync is paused, a legal admin renews the workspace's SharePoint connection in the platform, anyone else asks a legal admin, then Check again catches up, with no button that renews a connection
door_tests:
- stored data: no, the pause mark (`pausedAt`, `pausedWhy` on a version's Word session) was already planned for the catch-up; the popup stores nothing
- people part way: yes, people in Word while the sign-in is expired keep typing, and what they type comes back at the catch-up; the PM's pick changes only how the page asks for the renewal
- deletes data: no
- sends to real people: no, the popup is shown on the screen and nothing leaves the app
- money: no
- law or privacy: no, no personal data is shown or kept beyond the connection's name
- permissions: yes, renewing the workspace's connection is a platform permission; the app offers no way to do it, so who may renew is whoever the platform lets edit the connection, and the popup tells only a legal admin to do it (q.legal-document-reconnect-who-may's answer put it in Settings › Connectors)
may_change_if: the platform lets the app renew a workspace connection itself and the PM wants a button for it, or the PM wants the popup shown to requesters too
```

## 3. Why
Apoorva Ankit answered "popup with instructions on what to do" on Atlas LB-561 on 2026-11-11 (comment e_6af4a7f42a78505607e4dcfd, a reply to e_6af4a30c808b9a35b8c221f3). The question asked "Is this plan OK?" with options "Yes, as above" and "Something else (tell us)"; his reply is the second, in his own words. It also makes that comment's question 1, who may press a Reconnect that renews the shared login, moot: there is no such button. Sujal Aggarwal confirmed in chat on 2026-11-11 how it is built, which the rules above carry.

### 1. Restate the case
Ana and Ben have the Northwind NDA on RQ-1052 open in Word. The SharePoint sign-in that Word sync uses for the whole workspace expires. Every Word session of every document pauses. Builder B's first build offered a Reconnect button that opened the platform's popup for making a new connection, which never renews the one Word sync uses (prd-work/slices/slice.legal-document-every-version-editable/build/e-backend.md, "Which SharePoint connection the sync uses").

### 2. Who is hurt, and how many
Every lawyer and legal admin with a document open in Word, on every request, until the connection is renewed: their Word edits do not come back to Clavia.

### 3. What the reference product does
The PM team is the reference. pm:answers.md "popup with instructions on what to do".

### 4. What our code does today
Legal Document | SharePoint names one connection on every SharePoint step: be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json "6a5dd9741001c143f099d23d". The platform reads it as the Microsoft SharePoint connection "sharepoint_INT" (connection list_connections, 2026-11-11). `legal_request`, `legal_document` and `legal_intake_settings` store no connection. Draft v40 (not deployed) marks a version's session paused on an expired sign-in and has `op: "reconnect"`, which catches up each paused session of one document.

### 5. Options
1. The plan as asked: a Reconnect button renews the shared login.
2. A popup with instructions, and Check again (the PM's pick).

### 6. Cost to people part way through
People in Word keep typing; nothing is lost while paused. The popup asks a person to act; a non-admin waits on a legal admin.

### 7. Data shape and undo
No new stored field beyond the pause mark the catch-up already needed. Adding a renew button later, if the platform allows one, is a page change.

### 8. Law and privacy
Nothing leaves the app. The popup names the connection, not any person's account.

### 9. Pick and why
Option 2, the PM's answer. The app cannot renew the workspace connection safely itself, and a button that made a new connection misled. Pre-mortem: a legal admin cannot find the connection in the platform. Guard: the popup names the app (Microsoft SharePoint) and the connection's name as the platform shows it.

### 10. Proof that it works
Given the NDA on RQ-1052 open in Word at v1, and the workspace's SharePoint sign-in expired, so v1 is paused
When Ana (legal admin) opens RQ-1052, closes the popup, presses What to do on the band, presses Check again before the renewal, then again after a legal admin renews the connection
Then the popup tells her to renew the connection in the platform's Connections, the band reopens it, the first Check again keeps it open saying the sign-in still is not working, and the second closes it and clears the band; Ben (lawyer) is told to ask a legal admin
