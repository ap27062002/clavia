---
finder: code
slice: slice.legal-counterparty-name-add-edge
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the shared automation node that trims a counterparty name (`op: 'counterparty'`) answers a blank/all-spaces value with an error, "Enter a counterparty name.", not a silent no-op | `legal-counterparty-name.add.r.spaces-around-a-name` says a name of only spaces "is blank and adds nothing", with no mention of an error; the only live caller today, the Repository document page's `commit()`, already stops a blank/all-space type-in from ever reaching this node, so the error path is unreachable today (confirmed live on UAT, see evidence.md: "only spaces: nothing saved, no message"). But `legal-counterparty-name.add` is `started_by` three more actions that are `ours: no-code-yet` (legal-repository-document.add, legal-activity.legal-intake-update-field, legal-intake-settings.legal-intake-create-request); whichever of those is built next and calls this same node without its own trim-and-no-op guard will see this error surface, rather than the silent "adds nothing" the rule promises | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (!val) return out(error: 'Enter a counterparty name.')" (node n_plan, case 'counterparty'), against app/src/clavia/repository/RepositoryDocumentPage.tsx:218-223 `commit()`'s own trim-and-no-op guard |

0 other rows: the match logic (`exact = ... find { it && norm(it) == norm(val) }`, `nm = exact ?: val.replaceAll(/\s+/, ' ')`) only runs after `val` is already non-blank, and matches `legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored`'s shape, which this change does not touch. No chat-draft caller into this node exists anywhere in `app/src/clavia/chat` (grep found none), so `legal-counterparty-name.add.r.a-drafts-name-joins-on-submit` holds by absence, as today.md t.01 already found; I found no second call path or retry that could race it.