---
slice: slice.lb-1289-requester-and-stakeholder-cannot-download
bug: bug.download-names-the-people-its-page-never-offers-it-to
kind_of_miss: "a row's who_may names a kind of person the action's own screen control is never drawn for, because that person is shown another view"
finders: [lb-1289-thing, lb-1289-link, lb-1289-code]
judge: lb-1289-judge
---

# Similar misses for bug.download-names-the-people-its-page-never-offers-it-to

<!-- Made by bugs.py merge from the finder files. The judge fills result and evidence.
     result: confirmed, or rejected: <why>. status: open, fixed, question or rejected.
     becomes (confirmed): chg.<id> or q.<id>; gap: <gap id> or gap: none: <why>; proof.<id> or todo.<n>. -->

| id | place | found by | why | result | evidence | becomes | status |
|---|---|---|---|---|---|---|---|
| sm.01 | legal-comment.l.document | lb-1289-link | the threads a downloaded copy carries; legal-document.download.r.the-copy-holds-only-threads-the-person-may-read still explains what a non-legal reader's copy holds, as if such a reader pressed Download | rejected: the rule says what a copy holds, and who may press is the action's who_may. Evidence: book prd/part-4-requests/legal-document/download.md section 2, and the action's front matter who_may is now the two legal actors; no code reads a non-legal reader for this rule any more | gap: none: the rule is about the copy's contents, and who may press is the action row | gap: none | rejected |
| sm.02 | legal-document.add | lb-1289-thing, lb-1289-code | who_may names actor.requester, and one of its starts is screen.request-form.submit, which a requester really is shown on the request form; the same question stands for the other starts: is every named actor shown one of them / fe:clavia/routes or the request form draws Submit for a requester, so a who_may naming the requester here rests on a control that person is really shown | rejected: the requester is really shown the request form and its Submit. Evidence: book prd/screens/part-4-requests.md Controls, screen.request-form.submit who sees it actor.requester, actor.lawyer; fe:clavia/intake/RequestForm.tsx "{isPending ? 'Submitting…' : upload.isUploading ? 'Uploading…' : 'Submit Request'}" | gap: none: the control is drawn for the requester it names | gap: none | rejected |
| sm.03 | legal-document.delete | lb-1289-thing | the other sibling on the document; its who_may is the lawyer and the legal admin only, and screen.request-page.delete-document is drawn on the legal view | rejected: its who_may names only the two legal actors, and its control is on the legal view. Evidence: book prd/part-4-requests/legal-document/delete.md who_may [actor.lawyer, actor.legal-admin] | gap: none: no actor is named who is shown another view | gap: none | rejected |
| sm.04 | legal-document.download | lb-1289-code | fe:clavia/intake/RequesterPortal.tsx holds the word Download zero times, and fe:clavia/intake/RequestPage.tsx sends a Non-Legal person there before drawing the legal page | confirmed | fe:clavia/intake/RequesterPortal.tsx draws no Download and fe:clavia/intake/RequestPage.tsx sends a Non-Legal person to it: "const toRequesterView = view === 'requester' && !!requestKey" | gap: none: the gap row access:legal-document.download.lb-1289 is dropped as the book fix | todo.387364 | todo.387364 | fixed |
| sm.05 | legal-document.l.request | lb-1289-link | the link every document sits on; both views list the request's documents, so a who_may that names non-legal people hides its control on the requester view | rejected: a link row names no actors and draws no control. Evidence: book prd/part-4-requests/legal-document/00-about.md, legal-document.l.request is a link from the document to its request | gap: none: a link row says nothing about who may | gap: none | rejected |
| sm.06 | legal-document.open-in-editor | lb-1289-thing | the sibling of Download on the same document; its who_may is the lawyer and the legal admin only, and its only control is drawn on the legal view | rejected: its who_may names only the two legal actors, and its control is drawn on the legal view. Evidence: book prd/part-4-requests/legal-document/open-in-editor.md who_may [actor.lawyer, actor.legal-admin] | gap: none: no actor is named who is shown another view | gap: none | rejected |
