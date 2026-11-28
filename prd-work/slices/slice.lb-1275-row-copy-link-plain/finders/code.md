---
finder: code
slice: slice.lb-1275-row-copy-link-plain
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The extra part was added on purpose, to copy the enterprise chat's Playbooks page. | Someone may rely on it. | fe:data/playbookAccess.ts "The link page reads only the name, so it opens the same." | closed: the link page reads only the name, so the plain link opens the same page; no PM answer asks for the extra part |
