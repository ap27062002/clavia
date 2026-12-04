---
id: dec.2026-12-03.a-versions-row-says-no-by-clavia
kind: decision
title: A row of Versions ▸ reads the version and its date only, with no words after the date
status: agreed
---

# A row of Versions ▸ reads the version and its date only, with no words after the date

## 1. Question
Versions ▸ wrote a version Clavia saved as "v6 · 27 Nov 2026 · by Clavia", and the version in use as
"v4 · 05 Sep 2026 · in use", while the design (`proto:src/artifacts.js` titleMenu, a `ver-row` holding only the
version mark and the date) shows the version mark and the date only. Does a row of Versions ▸ still say
"by Clavia" or "in use" after its date?

## 2. Choice

```decision
id: dec.2026-12-03.a-versions-row-says-no-by-clavia
question: Does a row of Versions ▸ say anything after its date, "by Clavia" on a version Clavia saved or "in use" on the version in use?
options: [no: every row reads the version mark and its date only, "v6 · 27 Nov 2026", as the design draws it, with no "by Clavia" and no "in use"; the band over a version on show keeps its words, "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published" | yes: "v6 · 27 Nov 2026 · by Clavia", with "in use" after the version in use, as Hitansh Chandra answered on 2026-11-28]
chosen: no: every row reads the version mark and its date only, "v6 · 27 Nov 2026", as the design draws it, with no "by Clavia" and no "in use"; the band over a version on show keeps its words, "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published"
reason: Vinay Khatri decided on Atlas LB-2136 and in chat on 2026-12-03, pm:request-2026-12-03-templates-versions-date-only.md "No by Clavia or other words after the date." and pm:request-2026-12-03-templates-versions-date-only.md "Every row reads only the version and the date, as the ticket's" (the option labelled Drop it, which he picked)
door: two-way
decided_by: Vinay Khatri
date: 2026-12-03
answers: [q.legal-template-version-words-for-a-clavia-version]
changes: [legal-template-version.r.the-words-for-a-clavia-version, legal-template-version.r.every-published-version-is-kept-and-opens-read-only, legal-template-version.f.made-by, legal-template-version.x.versions-list-with-a-clavia-version, legal-template-version.x.priya-sees-no-clavia-version, legal-template-version.x.matts-ask-saves-a-version, screen.template-page.version-item, feat.template-page.scope.versions, legal-template.c.is-read-only]
may_change_if: the design marks a version Clavia saved, or the version in use, in its Versions menu, or the PM team wants the marks back
```

## 3. Why
Two-way: it is the words on a menu row. Nothing stored changes shape: a version still stores who made it
(legal-template-version.f.made-by) and whether a Publish put it in use; the band still says "saved by Clavia, not
published", Activity still writes "Clavia saved vN" (legal-template-version.r.a-clavia-version-in-activity), and
Details still names the version in use ("v5 · v4 published", legal-template.r.the-version-detail). Nobody is part way
through anything, nothing is deleted, no message goes to a real person, and who may see a version is untouched
(legal-template-version.r.who-sees-a-clavia-version).

It reverses Hitansh Chandra's answer of 2026-11-28 to q.legal-template-version-words-for-a-clavia-version for the
Versions ▸ row, both its "· by Clavia" and its "in use"; the band half of that answer stays. It does not touch the
LB-1670 answer (dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero): the version mark,
the row's height, the current row's highlight, newest first, no Draft row and the "DD Mon YYYY" date all stay. The PM
team (Apoorva Ankit) confirms in the pull request's review.
