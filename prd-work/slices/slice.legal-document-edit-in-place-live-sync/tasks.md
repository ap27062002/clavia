---
slice: slice.legal-document-edit-in-place-live-sync
kind: tasks
status: draft
---

# Tasks

| id | task | side | rows | proofs | order |
|---|---|---|---|---|---|
| T1 | `useDocApi` lets `?sinceRev=<n>` and `/read` through | frontend | r.others-saved-words-reach-the-page | tsc | 1 |
| T2 | `data/liveSync.ts`: answers, `planRemote`, back-off, clashes, presence mapping, null bindings | frontend | all three new rules | liveSync.test.ts (22) | 2 |
| T3 | `LiveDocEditor`: the 5 s round in view, in-place apply, pending, quiet full reload with caret, back-off, stop on unmount | frontend | r.others-saved-words-reach-the-page | browser steps 1-6 (lead) | 3 |
| T4 | `RequestPage`: `wordMark` out of the key; `wordClashes` from `editorFile.clashes`; `nameOf`; refresh documents on a remote change | frontend | r.others-saved-words-reach-the-page, r.a-paragraph-word-changed-too-is-settled-on-it | tsc, browser step 5 | 4 |
| T5 | clash line with Use Word's / Keep this through Word Clash, legal only | frontend | r.a-paragraph-word-changed-too-is-settled-on-it | browser step 7 once the data source exists | 5 |
| T6 | Presence here / leave on the same round, names beside paragraphs, legal only | frontend | r.names-on-paragraphs | liveSync.test.ts; browser step 7 once the data source exists | 6 |
| T7 | book: three rules, examples, screen rows, PM answer row, finding closed | book | all | build.py, check.py 0 blocking | 7 |
| T8 | data sources for Word Clash and Presence, then set the bindings | platform (lead) | r.a-paragraph-word-changed-too-is-settled-on-it, r.names-on-paragraphs | not in this PR | 8 |
