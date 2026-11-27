---
id: dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token
kind: decision
title: The Google Docs sidebar signs in by a pop-up and a token, lasting as long as the app's own sign-in
status: agreed
---

# The Google Docs sidebar signs in by a pop-up and a token, lasting as long as the app's own sign-in

## 1. Question
How does a person sign in to Clavia inside Google's sidebar? (q.google-docs-add-on-sign-in-in-the-sidebar, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.the-google-docs-sidebar-signs-in-by-pop-up-and-token
question: How does a person sign in to Clavia inside Google's sidebar?
options: [a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in; a partitioned cookie (CHIPS) set inside the frame; the Storage Access API, asked for when the sidebar opens]
chosen: a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in
reason: the PM's answer on a card, pm:answers.md "a sign-in pop-up, then a token the add-on keeps for the sidebar's calls, lasting as long as the app's own sign-in"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-sign-in-in-the-sidebar]
changes: [google-docs-add-on.sign-in.r.signs-in-as-the-pm-settles]
may_change_if: the spike shows the pop-up cannot hand the token back to the sidebar
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. The sidebar is a frame inside Google's page, so a cookie sign-in can be blocked there. A sign-in pop-up, then a token the add-on keeps for the sidebar's calls, needs a server change and lasts as long as the app's own sign-in.
