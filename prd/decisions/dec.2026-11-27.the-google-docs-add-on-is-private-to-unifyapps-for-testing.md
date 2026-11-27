---
id: dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing
kind: decision
title: The Google Docs add-on is a Private install in UnifyApps' own domain, for testing
status: agreed
---

# The Google Docs add-on is a Private install in UnifyApps' own domain, for testing

## 1. Question
How does a company get the add-on? (q.google-docs-add-on-install-route, asked again on 2026-11-26 because a Private Marketplace app reaches only the publisher's own domain, finding F-2026-11-26-369824.)

## 2. Choice

```decision
id: dec.2026-11-27.the-google-docs-add-on-is-private-to-unifyapps-for-testing
question: How does a company get the add-on?
options: [Unlisted: UnifyApps publishes it once as an Unlisted Marketplace app, after Google's OAuth verification and Marketplace review, and each customer's Google Workspace admin installs it for their domain; customer-hosted: each customer deploys it from its own Google Cloud project, Private to its own domain; a public Google Workspace Marketplace listing, after Google's verification]
chosen: for internal testing now: Private, in the publisher's own Google Workspace domain (`unifyapps.com`), the only route that reaches internal testers; how customers' domains get it waits
reason: the person's own words of 2026-11-27, "the other integration question can wait not solvable today but we need to merge this PR for testing", saved as pm:answers.md "for internal testing now: Private, in the publisher's own Google Workspace domain"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-27
answers: [q.google-docs-add-on-install-route]
changes: [google-docs-add-on.r.how-it-is-installed]
rule_text:
- google-docs-add-on.r.how-it-is-installed: The system shall reach people in the publisher's own Google Workspace domain (`unifyapps.com`) as a Private Google Workspace Marketplace app, with no Google review, so the team can test it.
may_change_if: the PM answers q.google-docs-add-on-install-for-customers, which adds the route for customers' domains beside this one
```

## 3. Why
Vinay Khatri said on 2026-11-27 that the question for customers "can wait not solvable today but we need to merge this PR for testing". Testing needs the add-on in the testers' own Google Docs, and the only route that reaches them today, with no Google review, is a Private Marketplace app in the publisher's own domain, `unifyapps.com`. So the question is split: this decision settles the testing route, and q.google-docs-add-on-install-for-customers (level edge, with the feature's In-and-out row feat.contract-review-in-editor.scope.google-docs-customer-install marked out, later) asks how customers' domains get it, with Unlisted recommended.
