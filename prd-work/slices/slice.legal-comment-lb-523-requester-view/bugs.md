---
id: bugs.legal-comment-lb-523-requester-view
slice: slice.legal-comment-lb-523-requester-view
---

# Bugs found during slice.legal-comment-lb-523-requester-view

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.banner-names-the-submitter | S1 | the requester view's banner says "Signed in as <the submitter>" whoever is signed in | request | book | write-prd front-pages-writer: the screens rows list controls only, so the banner's name had no row saying whose it is | chg.2026-11-06.lb-523-requester-view | todo.936490 |
| bug.comments-apart-from-messages | S1 | doc comments are a Comments section of their own, apart from Messages | request | code | book is right: legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags; missed by write-proofs: the rule has no proof, so two sections passed | n/a | todo.399130 |
| bug.assignee-cannot-answer | S1 | a Non-Legal person a thread is assigned to, and not named in, cannot see or answer it | request | book | write-prd thing-page-writer: no who-may rule was written for the assignee once a mention stopped setting it | chg.2026-11-06.lb-523-requester-view | todo.323151 |
