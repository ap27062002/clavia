---
who: Vinay Khatri
date: 2026-12-03
kind: request
part: part-3-templates
feature: feat.template-page
source: Atlas LB-2136 "Templates: Versions menu shows the date only, as the design does" (parent LB-1587), and the runner's decision on 2026-12-03 that the book changes to what the ticket asks
authority: Vinay Khatri decides for the PM team (as in request-2026-11-26-templates.md). His words decide what is new here. The PM team (Apoorva Ankit) confirms in the pull request's review
---

# Request: each row of Versions ▸ reads the version and its date only

## His words, word for word

The ticket (Atlas LB-2136):

A lawyer opens Name, then Versions, on a template. Each row reads like v2 · 02 Dec 2026 · by Clavia, which adds
words the design does not show.
What changes: Each row in Versions shows the version mark and its date only. No by Clavia or other words after the date.
The band over an older version keeps its own words unless the book changes them too.
Done when: Open Versions on a template Clavia saved: each row reads only the version and the date. It matches the
design's Versions menu.

The decision (Vinay Khatri, 3 Dec 2026):

Strict requirement, decided by Vinay Khatri 2026-12-03: change the book where it disagrees. Not a PM question.

His second decision, in chat on 3 Dec 2026, on "in use": he picked the option labelled "Drop it", whose text was,
word for word:

Every row reads only the version and the date, as the ticket's "Done when" and the design say. Reverses that part of Hitansh's 28 Nov answer; book rule, decision page and the "in use" proofs change too.

## What he was shown (the book on main before this request)

- legal-template-version.r.the-words-for-a-clavia-version said Versions ▸ shows a version Clavia saved as
  "v6 · 27 Nov 2026 · by Clavia", with "in use" after the version in use (Hitansh Chandra's answer of 2026-11-28 to
  q.legal-template-version-words-for-a-clavia-version).
- The design (`proto:src/artifacts.js` titleMenu `versionsSub`, a `ver-row` with only `ver-row-tag` and
  `ver-row-when`) draws the version mark and the date, and nothing after it.

## The plain reading (the coordinator's, from his words)

- A row of Versions ▸ no longer says "by Clavia": a version Clavia saved reads "v6 · 27 Nov 2026", as a published
  one does.
- The band over a version on show keeps its words: "Viewing v6 · 27 Nov 2026 · saved by Clavia, not published" for a
  version Clavia saved that no Publish put in use, and "Viewing v3 · 05 Sep 2026 · Roger Bennett" for a published one.
- The date keeps the format dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero decided:
  "DD Mon YYYY", as 02 Dec 2026.
- "in use" after the date of the version in use goes too: every row reads only the version mark and the date. This
  reverses the Versions ▸ half of Hitansh Chandra's answer of 2026-11-28 (pm:answers.md "after the version in use;
  the band"); the band half stays. Details still names the version in use ("v5 · v4 published").
