---
slice: slice.screen-artifact-blocked
finder: code
status: done
---

# Hard parts found in the code: the blocked page's words and its button

| id | hard part | why it goes wrong here | evidence |
|---|---|---|---|
| code.1 | the same component draws both the access page and the "artifact is gone" page, so one button label serves both | the change is a wording change in one shared file; a reader must set the label where the component draws it, not per caller | fe:clavia/playbooks/ArtifactBlocked.tsx "const COPY = {" |
| code.2 | three callers mount the component (the playbook viewer, the chat gate, the details page), so the words change on all three screens at once | the plan's decision names the page, and a caller that wants different words cannot get them; the change must be the shared file only | fe:clavia/playbooks/ArtifactBlocked.tsx "export default function ArtifactBlocked" |

None: the component reads no data, writes nothing and takes no props besides the kind and an
optional back handler, so no other hard part was found in the code.
