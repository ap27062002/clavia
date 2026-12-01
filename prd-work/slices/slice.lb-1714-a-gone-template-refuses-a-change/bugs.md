---
slice: slice.lb-1714-a-gone-template-refuses-a-change
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.a-change-on-a-deleted-template-goes-back-with-no-word | S1 | In tab 1 with no reload, a person picks DPA for Type on a template another tab deleted; the change quietly goes back, the page still shows the whole template and no message of any kind is shown (Atlas LB-1714, the automated QA run's case qa.flow.template-page.a-detail-change-after-the-template-is-deleted) | fe:clavia/templates/api/publish.ts "templateWritten()" | code | book is right: legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | n/a | n/a |
