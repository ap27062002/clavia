---
finder: code
slice: slice.lb-884-switcher-search
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The main list's mode of Legal Repository \| List may compute the chip counts (facets) and the groups on every call, and the switcher now makes that call on every search it sends, while it reads only `rows`. | If List's main mode builds facets and groups for every row on each call, each switcher search pays for work the switcher throws away, so a large Repository may answer the switcher more slowly than the old name-only branch did. Unconfirmed: QA's live automation was not read, and the local export (v8) is older than QA (QA already matches words in any order, which v8's match does not), so the cost on QA is not known. | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "Map facets = [" | open: not measured. The other fix, if it is slow: make List's `switcher` branch call the main list's matcher (`okQ`) and keep the switcher's light answer; that is a backend change to an automation with more than one caller, so it would size as the full line |
| code.2 | Words in any order: the local export's main-list match (`okQ`) tests the whole typed string, yet QA already finds words in any order, so QA runs a newer List than this repo's export. | A test against the local export alone would say the switcher cannot match words in any order; on QA it does, because the switcher now sends the main list's own ask. The switcher follows whatever the main list's match does, by reference, never a copy. | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "r.typeLabel.toLowerCase().contains(q) }" | answered by test: on QA, the switcher found documents by counterparty, by type and by words in any order (PASS) |
| code.3 | The main list's answer also carries the caller's In process files, in its own `inProcess` field; the switcher must still list added documents only. | Reading the whole answer, not just `rows`, would show In process files in the switcher, against legal-repository-document.r.what-the-switcher-lists. | fe:clavia/repository/RepositoryDocumentPage.tsx "const page = read.data.rows" | answered in code: the switcher reads `rows` alone, as before |
| code.4 | List's `switcher` branch stays on the server, now unused by the app, and still matches the name alone. | A later caller that picks `mode: 'switcher'` would bring the bug back. | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "it.name.toLowerCase().contains(q) }.sort" | open, not blocking: noted in the PR as an optional backend follow-up (remove the branch, or make it call `okQ`); no orbit automation changed in this PR |
