---
slice: slice.playbooks-chat-test-hooks-lint
kind: today
from: code
book: prd
as_built: same as book
reader: today-reader-hooks-lint
made_at: 2026-11-28T14:00:00Z
status: draft
slice_kind: bug
---

# Today: the app build stops on a test file

The code was read on origin/main (03ff5ec62).

## 1. The ask
Publishing the app on QA failed: the build runs `oxlint -A correctness src`, and the rule react-hooks/rules-of-hooks refused
`app/src/clavia/playbooks/PlaybookAgentThread.resolves.dom.test.ts`. Its stand-in for CaseChatHeader called useEffect inside
a function with no name. The test came with PR #777.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook.l.chat | the playbook object page | reads | the test checks the playbook chat thread | n/a: no row changes |

## 3. Code read
| file | version read | note |
|---|---|---|
| app/src/clavia/playbooks/PlaybookAgentThread.resolves.dom.test.ts | origin/main 03ff5ec62 | the stand-in at line 56 |
| app/package.json | origin/main 03ff5ec62 | build is tsc -b, then oxlint -A correctness src, then vite build |
