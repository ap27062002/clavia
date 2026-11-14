---
finder: code
slice: slice.legal-repository-document-set-counterparty
status: done
---
<!-- TEMPLATE for finders/code.md. One finder agent writes it, alone.
     id: code.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | two saves of the same new name at once can store it twice, because the write that joins the list is a blind bulk create with no uniqueness check | the `counterparty` case in `n_plan` decides a typed value is new by checking it against the one in-memory snapshot `v('names')` was fetched with at the start of the run (`String exact = ...find { ... norm(it) == norm(val) }`); when it finds no match it queues `names << nameRow(nm)`, and `n_nameW` (`storage_by_unifyapps_bulk_create_records`) inserts it with no uniqueness filter, no upsert and no re-check against what any other run wrote meanwhile. Two Legal users typing the same new counterparty name on two different documents within the same read-write window each see an empty match and each insert their own row, so `legal-counterparty-name.r.names-only-never-removed`'s "store each counterparty name once" breaks for the exact case this action itself writes, not only the approximate case `legal-counterparty-name.add.r.two-near-names-at-once` names. | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "String exact = asList(v('names')).collect { str(row(it).name) }.find { it \&\& norm(it) == norm(val) }" · be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "object_type": "legal_counterparty_name", "records": "{{ n_plan.outputs.result.names }}" (n_nameW, resourceName storage_by_unifyapps_bulk_create_records) |
| code.2 | the names dropdown this action's screen control reads from writes new rows to the same list on every open, search keystroke and scroll, with the identical no-dedup gap as code.1, so the race is not limited to two people saving a document — it is live every time the dropdown is read | the List automation's `names` mode (`6af6f0d52b51f02afcc9084b`, which `screen.repository-details.counterparty` and `CounterpartyField`/`useRepositoryNames` call on every keystroke, scroll and open, per `app/src/clavia/repository/RepositoryDocumentPage.tsx`) recomputes `add` — names seen on documents or requests that no stored name yet near-matches — and node `n_nameW` bulk-creates them, fresh on every single call; two dropdown reads (two users, or one user's own debounce-then-scroll pair) that race before either `add` write lands each compute the same "new" name and each insert it. | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "seen.each { String n -> String t = n.replaceAll(/\s+/, ' '); if (!(stored + add).any { nearName(it, t) }) add << t }" (n_nplan) · same file, n_nameW "object_type": "legal_counterparty_name", "records": "{{ n_nplan.outputs.result.add }}" |

Both rows are read end to end, every branch of the `counterparty` case in `n_plan` and of `n_nplan`'s `add` computation, at the newest version on disk (v8 for both files, matching `deployedVersion`/`workflowVersion` in each file's `entity.deploymentState`).
