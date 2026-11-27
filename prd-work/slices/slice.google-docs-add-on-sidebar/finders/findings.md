---
finder: findings
slice: slice.google-docs-add-on-sidebar
status: done
---
<!-- TEMPLATE for finders/findings.md. One finder agent writes it, alone.
     id: findings.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The add-on works only with the `documents` scope. With documents.currentonly and drive.file, the Docs API answered 404 on the open Doc. `documents` is a sensitive scope ("See, edit, create and delete all your Google Docs"), and Google's OAuth verification checks it before an Unlisted listing. The manifest still lists the two scopes that were dropped. | Suggestions, anchored comments and accept all go through the Docs API, so the core of the slice rests on a scope an outside reviewer must pass. Narrowing the manifest to the decided two scopes must keep those calls working. | findings:part-7-contracts.md "documents.get on the open Doc answered 404" · findings:part-7-contracts.md "Google classes it as sensitive" |
| findings.2 | A Private Marketplace install reaches only the publisher's own Workspace domain. So everything the slice builds can be installed and proved only in unifyapps.com, and no customer domain can get it until the open customer-install question is answered. | The decided install route (Private, for testing) is the one that cannot reach a customer. "Done" for this slice means proved in one domain only. | findings:part-7-contracts.md "only for users in the publisher's own Google Workspace domain" |
| findings.3 | OBJ_lb_contract has no thing page, so its links (to the playbook, to the document it names) have no link ids and no ripple rows. The new source google value, and the erase that picks by it, have no page to live on. | This change adds a stored value and a new erase to that same record. The book cannot carry the ripple for a Google run's contract until the page exists. | findings:before-2026-11-15.md "has no thing page, so its lookup" · findings:before-2026-11-15.md "no rule or ripple row for the playbook runs' contracts" |
| findings.4 | A review clause row's link to a playbook clause is a foreign key, which blocks the decided removal of a clause a review cites. Every Google run adds review clause rows that live up to 90 days, so each one can hold a playbook clause from being removed for that long. | The slice multiplies the review clause rows a playbook edit meets, from readers who never open the app. | findings:before-2026-11-15.md "is a foreign key to the clause" |
| findings.5 | The Word Ask tab once reopened the last document's chat, and Clavia answered about the wrong contract (LB-759). Its fix keeps one chat only, so coming back to a document after another starts a new chat. The sidebar reuses it (keepOnlyThisDocumentsChat over one key), so A, then B, then A loses A's chat, against "bring it back only when they open ... that same Google Doc". | A person in Google Docs moves between many Docs in one browser, and the frame's storage is shared by them all. This is the bug class the Word pane already shipped once. | findings:before-2026-11-15.md "the pane reopened the last document's chat" · fe:ask/savedChat.ts "export function keepOnlyThisDocumentsChat(key: string, chatFor: string) {" |
