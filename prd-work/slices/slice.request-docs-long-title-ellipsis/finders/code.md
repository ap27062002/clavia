---
finder: code
slice: slice.request-docs-long-title-ellipsis
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | ListFrom is shared by the version list, Email with Outlook and Send for signature. | A new attribute could show an unwanted tooltip on their rows. | fe:clavia/shared/Menus.tsx "export function ListFrom({" | closed: title is optional and undefined renders no attribute; only the document switcher passes it |
| code.2 | .rqp-pc-n is also the name in the Team tab's people rows. | Ending every name in … could hide a person's name. | fe:clavia/clavia.css ".rqp-pc-n { font-size: 13.5px; }" | closed: the new rule is scoped to .rqp-dc (document rows) only |
