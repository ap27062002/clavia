---
finder: code
slice: slice.lb-925-repository-clavia-request
status: done
---
# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the three backend pieces the page needs are live only on QA (object field `request`, Import v41, Check v55, Get v31); the saved exports are object v3, Import v13, Check v14 and Get v8, which send and store no request | an export-based move or rebuild (for example a changeset from the saved exports or a UAT import) puts back versions with no `request`, and every Clavia document then shows — with no error; the slice is not done until the four exports are saved | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "requestId: str(v('rid'))" |
| code.2 | requestOf turns a missing requestNumber, or requestExists not exactly true, into the empty 'no request' state, so a Get that sends nothing (old Get v8, a renamed field, a failed lookup) looks the same as a pre-19-Nov document | a proof that reads only the screen cannot tell a broken read from legal-repository-document.r.an-older-clavia-document-has-no-request; the proof must check the Get reply carries the three fields for a document that landed after 19 Nov | fe:data/repository.ts "if (!requestNumber) return { requestNumber: ''" |
| code.3 | Check looks the import's request up by id before the document lands; if the request is deleted between signing and the Check run, the document still lands and, under the live v55, may store a request id that points at nothing | the delete's cascade ran before the document existed, so it never removes this late document; the page then shows — through RequestLink's !exists branch, and the saved v14 shows only the lookup, not what v55 stores when it finds nothing | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "ISBLANK({{ n_imp.outputs.properties.requestId }})" |
