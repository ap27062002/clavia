---
slice: slice.lb-1289-requester-and-stakeholder-cannot-download
bug: bug.download-names-the-people-its-page-never-offers-it-to
finder: lb-1289-code
angle: by code
kind_of_miss: "a row's who_may names a kind of person the action's own screen control is never drawn for, because that person is shown another view"
---

| place | why it may be the same miss |
|---|---|
| legal-document.download | fe:clavia/intake/RequesterPortal.tsx holds the word Download zero times, and fe:clavia/intake/RequestPage.tsx sends a Non-Legal person there before drawing the legal page |
| legal-document.add | fe:clavia/routes or the request form draws Submit for a requester, so a who_may naming the requester here rests on a control that person is really shown |
