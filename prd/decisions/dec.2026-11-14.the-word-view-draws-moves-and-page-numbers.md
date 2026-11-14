---
id: dec.2026-11-14.the-word-view-draws-moves-and-page-numbers
kind: decision
title: The Word view draws moved words, each page's own number, and no empty page
status: agreed
---

# The Word view draws moved words, each page's own number, and no empty page

## 1. Question
A tester compared the view-only pane (dec.2026-11-13.the-request-document-is-view-only) with Word on public
contracts redlined for the test (YC SAFE, Bonterms DPA schedules, the UK Model Services Contract). Moved words
vanished where they left and were unmarked where they went; every footer showed the page number Word last saved
("-2-" or "Page 1" on every page); some files drew empty pages (the Bonterms schedules 9 pages for Word's 6). Vinay
Khatri asked the same day for the view to look exactly like the file, its tracked changes drawn as tracked changes
(pm:request-2026-11-14-word-view-fidelity.md "the tracked changes if any in the uploaded doc should be as tracked change in the doc").
The PM was asked on Atlas LB-506, question 1 of "Five questions for the Monday ChargePoint release".

## 2. Choice

```decision
id: dec.2026-11-14.the-word-view-draws-moves-and-page-numbers
question: For Monday, should the Word view fix moved text, repeated page numbers and empty pages, while Microsoft's own viewer is tested in parallel?
options: [yes: fix moved text, page numbers and empty pages for Monday, and test Microsoft's own viewer in parallel (recommended) | fix them, and do not test Microsoft's viewer | leave the view as it is for Monday]
chosen: yes: fix moved text, page numbers and empty pages for Monday, and test Microsoft's own viewer in parallel
reason: answered by Apoorva Ankit on Atlas LB-506 on 2026-11-14, "yes" (pm:answers.md "the Word view draws moved text where it left and where it went, gives each page its own page number, and draws no empty page")
door: one-way
decided_by: Apoorva Ankit (Atlas LB-506, her reply of 2026-11-14 to the comment "Five questions for the Monday ChargePoint release")
date: 2026-11-14
answers: [q.legal-document-word-view-close-to-word]
changes: [legal-document.edit-in-place.r.the-word-view-draws-moved-words, legal-document.edit-in-place.r.the-word-view-numbers-each-page, legal-document.edit-in-place.r.the-word-view-draws-no-empty-page]
may_change_if: Microsoft's own viewer, tested in parallel, replaces docx-preview for the view
```

## 3. Why
**One-way door.** It changes what every reader of a stored contract sees, so a person decided it, not an agent.

**How it is drawn.** Before docx-preview reads the file, the file's own markup is rewritten in memory, never stored:
a move becomes the deletion and insertion it stands for, tagged as a move; a simple field becomes the field it
stands for; Word's saved "a page started here" mark is dropped where it repeats a page break with nothing between;
and empty markers are placed where the drawn pages must be found again. After drawing, each page's number is
written into its page-number fields, footnote numbers run on across pages, formatting and row changes are marked
with who made them, and every marker is removed. A body nested deeper than 256 elements, or whose
tags do not close in order, is not prepared and is drawn as before. The stored file and Download are untouched.

**What it does not decide.** The same PR also marks formatting changes and whole-row changes, says
the author of a header or footer change, numbers footnotes across pages and stops a tab-only "may not
match" line. Those are agent fixes under legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file
("drawn as Word draws it"), not part of her answer: written down in prd-work/findings.md
(f.2026-11-14-word-view-agent-fixes-beyond-the-pm-answer) for the PM to confirm.

**What it does not reach.** docx-preview lays no page out itself: a page ends only where Word saved that one did, so
a file saved without those marks draws longer pages than Word's, and fonts the browser lacks are drawn with a
stand-in. Written down in prd-work/findings.md (f.2026-11-14-the-word-view-cannot-lay-out-pages-itself).
