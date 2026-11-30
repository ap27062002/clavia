---
id: dec.2026-11-30.the-submitted-line-names-the-papers-the-gated-run-added
kind: decision
title: On the gated path the submitted line names the papers the run added, in Create Request's words
status: agreed
---

# On the gated path the submitted line names the papers the run added, in Create Request's words

## 1. Question
The book says the submitted line names the files that came with the request
(legal-intake-settings.legal-intake-create-request.r.writes-two-lines). On the gated path the asker's papers
are added after Create Request wrote that line, so it read only "submitted the request" (Atlas LB-1207). How
does the line come to name them, and which names?

## 2. Choice

```decision
id: dec.2026-11-30.the-submitted-line-names-the-papers-the-gated-run-added
slice: slice.lb-1207-gated-submit-names-papers-and-keeps-templates
question: How does the submitted line name the asker's papers on the gated path?
options: [after the papers step the gated run rewrites the submitted line this run wrote, "submitted the request with" and the names, files first then each paper added, a template paper by its name, and leaves it alone when nothing was added; the gated run passes the paper names into Create Request before the papers are added; only their own files are named, not template papers]
chosen: after the papers step the gated run rewrites the submitted line this run wrote, "submitted the request with" and the names, files first then each paper added, a template paper by its name, and leaves it alone when nothing was added
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1207 ("the submitted line then names them"). Naming only what was added keeps the line true when a paper fails; the words are Create Request's own ("submitted the request with "). Built and deployed on QA on 2026-11-30 (Create Request (gated) v78): RQ-2798 named its file, RQ-2799 named Mutual NDA, RQ-2800 with no paper kept "submitted the request".
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request~legal-activity.l.who]
may_change_if: a template paper is wanted out of the line, or a paper that failed is wanted named in it
```

## 3. Why
Two-way: the words of one activity line, written again by the next submit; nothing is sent to anybody.
