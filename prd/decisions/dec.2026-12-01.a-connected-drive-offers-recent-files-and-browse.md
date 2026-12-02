---
id: dec.2026-12-01.a-connected-drive-offers-recent-files-and-browse
kind: decision
title: A connected drive's row in the Add menu opens Recent in that drive and Browse; a drive not connected keeps Connect
status: agreed
---

# A connected drive's row in the Add menu opens Recent in that drive and Browse; a drive not connected keeps Connect

## 1. Question
What does a connected drive's row in the Add menu do?

## 2. Choice

```decision
id: dec.2026-12-01.a-connected-drive-offers-recent-files-and-browse
question: What does a connected drive's row in the Add menu do?
options: [a submenu: Recent in the drive with that account's 3 most recently changed files, choosing one adds it to the chat as a picker pick does, then Browse opens the picker; empty shows only Browse, a failed read shows a one-line reason and Browse; a drive not connected keeps Connect | open the drive's picker straight away, as the build does]
chosen: a submenu: Recent in the drive with that account's 3 most recently changed files, choosing one adds it to the chat as a picker pick does, then Browse opens the picker; empty shows only Browse, a failed read shows a one-line reason and Browse; a drive not connected keeps Connect
reason: Harshal Kotti on 2026-12-01 (Atlas LB-1562), pm:answers.md "build the submenu: Recent in <drive>"
door: two-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-a-connected-drive-opens-recent-and-browse]
changes: [chat-thread.attach-context.r.a-connected-drive-offers-its-recent-files-and-browse, feat.chat-composer.scope.cloud-pickers-in-detail, screen.composer.drive-row, screen.composer.drive-recent-file, screen.composer.drive-browse]
may_change_if: reading recent files from a drive account proves too slow or too costly for the menu to open quickly
```

## 3. Why
The prototype opens a submenu beside each drive's row (proto:chat-input-v1/chat-input.html "Recent in ${nm}"), and Harshal Kotti chose it over opening the picker straight away. The empty and failed-read states, the count of 3 and Connect for a drive not connected are his answer's words. The recent list reads only the person's own account, through the connection they already made, and shows it only to them; nothing is stored and nothing is sent anywhere, so it is a two-way door. SharePoint shows Browse only for now: Clavia reads SharePoint files only through Microsoft's picker, and listing recent ones would be a new read of the person's SharePoint, a privacy door left to a person (prd-work/findings/part-1-chat.md). How each picker reads its account stays out of scope (feat.chat-composer.scope.cloud-pickers-in-detail). Apoorva Ankit is told in prd-work/findings/part-1-chat.md.
