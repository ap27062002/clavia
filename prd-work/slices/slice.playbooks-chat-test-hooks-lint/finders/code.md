---
finder: code
slice: slice.playbooks-chat-test-hooks-lint
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | Other test stand-ins may call hooks the same way. | The build would stop again on the next one. | `oxlint -A correctness src` on the branch | closed: exit 0 on all of src |
