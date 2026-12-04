---
id: review.<slug>
kind: review
slice: slice.<thing>-<slug>
change: chg.<yyyy-mm-dd>.<slug>
inputs: <first 12 characters of a hash of every input file>
status: draft
---
<!-- made by build_review.py. Do not edit by hand. Change the slice files or summary.md, then build again. -->
<!-- TEMPLATE for <work>/slices/<slice-id>/review.md. Shown here so people know its shape.
     NOBODY writes this file by hand. build_review.py writes all of it; check.py P11 fails on any hand edit.
     The sections and their order are fixed. Section 1 is always the open one-way doors. -->

# Review: <plain_title from summary.md>

Slice `<slice id>` · change `<chg id>` · built from 10 files and <n> decisions.

Ready to go live: **yes** | **no** (<n open one-way doors>, <n proofs failed>, <n proofs not run>, <n open review findings>, <n rules waiting on a question>, <n rules or rows waiting on the proofs step>, <n similar misses still open>, <n skills with no went-wrong row>, release status: <draft, when not ready>) | **yes** (release status: ready)

## 1. Open one-way doors
<table from questions.md: question | what is asked | options | default if no answer | blocks>
<table from decisions-review.md Open findings: finding | what | why left open — or "None open." when both are empty>

### Bugs and why the book missed them
<from bugs.md: "<n> bugs: <n> code, <n> book", then bug | class | what | why missed | book change | stop repeat;
 then "Similar misses: <n> found, <n> fixed, <n> a question, <n> rejected, <n> still open", and a bold line when any is open.
 A slice with no bugs.md: "No bugs in this slice: it has no bugs.md (a feature slice).">

### What went wrong in each skill
<from went-wrong.md: counts, then skill | step | todo; then "Skills with no row: ..." when an S1 to S9 skill left none>

## 2. What changed
<what_changed from summary.md>
<counts from chg.md, tasks.md, nebula-brief.md; table of added, changed and removed book rows>

## 3. One-way doors you decided
<answered questions, each with the decision that answers it and the person who decided>

## 4. Two-way doors the agents decided
<decisions with door two-way, with the reason; cases.md rows whose answer differs from what the book says; a count of the rest>

## 5. Proofs
<the slice's agreed rows in <book>/data/proofs.json, counted from each row's last run; table of rows that prove a rule the change adds or changes, failed first, with result and evidence (a path from the repo root, or a link);
 then the rules and rows that wait ("waiting on <question>" or "waiting on the proofs step"),
 then any row write-back added after prove, with result "added after prove, run next slice">

## 6. Old things re-proved
<table of rows that prove only an old rule the change reaches, failed first>

## 7. Risks left and what is watched
<hard parts kept as "out of slice: ...", failed proof count, the watch table from release.md>

## 8. What was released to test
<released_to, released_at, the released table and the old data table from release.md>

## 9. How to undo
<undo_tested, then the numbered steps from release.md>

## 10. What you say yes to
<numbered: answer each open door; go live with each proof that did not pass, or send back; release the items;
 leave the out-of-slice hard parts; the undo steps>

## 11. Skill versions
<one row per slice file with its skill_version stamp; a bold line when the files carry more than one version>
