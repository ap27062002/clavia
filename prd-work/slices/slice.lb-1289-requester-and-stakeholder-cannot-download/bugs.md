---
slice: slice.lb-1289-requester-and-stakeholder-cannot-download
kind: bugs
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs: slice.lb-1289-requester-and-stakeholder-cannot-download

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.download-names-the-people-its-page-never-offers-it-to | S1 | legal-document.download named actor.requester and actor.stakeholder in who_may, and its rule explained what a non-legal reader's copy holds, while the page those two are shown — the requester view — lists the document and draws no Download. The QA run of 2026-11-28 could not say whether the book or the build was right (Atlas LB-1289 and LB-1290). The PM had already settled it on 2026-11-23: the requester view lists the document and the requester cannot open it (dec.2026-11-23.a-shared-document-posts-no-update, Nishtha Sharma) | fe:clavia/intake/RequestPage.tsx "const toRequesterView = view === 'requester' && !!requestKey" | book | write-prd action-page-writer: it wrote who_may from the actions the download is shared with — the comment threads a non-legal reader may see — and never checked that the two non-legal actors it named are shown the legal view at all, so who_may named people no control of the action is ever drawn for | chg.2026-11-30.lb-1289-requester-and-stakeholder-cannot-download | todo.387364 |

Kind of miss: a row's who_may names a kind of person the action's own screen control is never drawn
for, because that person is shown another view.