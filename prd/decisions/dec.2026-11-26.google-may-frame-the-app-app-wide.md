---
id: dec.2026-11-26.google-may-frame-the-app-app-wide
kind: decision
title: Google's pages may frame the app, app-wide, as planned for the Office sites and the Word pane
status: agreed
---

# Google's pages may frame the app, app-wide, as planned for the Office sites and the Word pane

## 1. Question
May the app's Content Security Policy let Google's pages frame it, app-wide, so the sidebar can show the app's own pages? (q.google-docs-add-on-google-may-frame-the-app, asked on Atlas LB-1077.)

## 2. Choice

```decision
id: dec.2026-11-26.google-may-frame-the-app-app-wide
question: May the app's Content Security Policy let Google's pages frame it, app-wide, so the sidebar can show the app's own pages?
options: [allow Google's pages to frame the app, app-wide, as planned for the Office sites and the Word pane; allow it only for the sidebar's own pages, if the platform can set the policy per page; the sidebar draws its own pages in Apps Script and calls the app's automations, so nothing of the app is framed]
chosen: allow Google's pages to frame the app, app-wide, as planned for the Office sites and the Word pane
reason: the PM's answer on a card, pm:answers.md "allow Google's pages to frame the app, app-wide, as planned for the Office sites and the Word pane"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-26
answers: [q.google-docs-add-on-google-may-frame-the-app]
changes: [google-docs-add-on.r.google-may-frame-the-app]
may_change_if: the platform can set the policy per page, and the PM wants it kept to the sidebar's pages
```

## 3. Why
Vinay Khatri answered this on a card on 2026-11-26, picking the recommended option. The setting is app-wide, so Google's pages may frame every page of the app, as is already planned for the Office sites and the Word pane. It lets the sidebar show the app's own pages, which the sign-in and a long run need.
