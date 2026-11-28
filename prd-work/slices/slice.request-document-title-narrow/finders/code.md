---
finder: code
slice: slice.request-document-title-narrow
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | .deck-title and .deck-title-name are shared by every canvas viewer (playbook, request draft, incoming playbook). | A shared change could cut a playbook's editable name. | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<span className=\"deck-title-name\">{pb.name || PLACEHOLDER}</span>" | closed: the new rules are scoped to .deck-view[data-kind="request-document"] |
| code.2 | The name has margin -6px and padding 6px for its hover box. | Held at 100% it ends 12px short of the title's edge. | fe:clavia/clavia.css "margin: 0 -6px; padding: 3px 6px; border-radius: 7px;" | closed: it only moves the … 12px earlier, still before the first button |
