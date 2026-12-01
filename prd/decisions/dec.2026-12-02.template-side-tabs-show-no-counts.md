---
id: dec.2026-12-02.template-side-tabs-show-no-counts
kind: decision
title: The template page's side tabs read Fields, Details and Activity, with no counts
status: agreed
---

# The template page's side tabs read Fields, Details and Activity, with no counts

## 1. Question
The request of 26 Nov gave the template page's side panel three tabs, "Fields (N)", "Details" and
"Activity (N)". The design (clavia-ten.vercel.app/#templates) shows "Fields", "Details" and "Activity", with
no counts. Which does the book follow?

## 2. Choice

```decision
id: dec.2026-12-02.template-side-tabs-show-no-counts
question: Do the template page's Fields and Activity tabs show a count?
options: [No counts, as the design shows: the tabs read Fields, Details and Activity | Counts, as the request of 26 Nov wrote: Fields (N), Details and Activity (N)]
chosen: No counts, as the design shows: the tabs read Fields, Details and Activity
reason: Hitansh Chandra in chat on 2026-12-02, pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Follow the design" and pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "follow design and update in PRD"
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [legal-template.r.the-side-panel, legal-template.x.a-wider-panel, feat.template-page.scope.layout, screen.template-page.tab-fields, screen.template-page.tab-activity]
may_change_if: the design puts counts on the tabs
```

## 3. Why
Two-way: it is screen text only, and nothing stored changes. It replaces the "(N)" of
pm:request-2026-11-26-templates.md "**Left:** the side panel with three tabs — **Fields (N)**, **Details**, **Activity (N)**."
The Fields tab still lists each field with how many places use it, and Activity its lines; only the tab names
carry no count.
