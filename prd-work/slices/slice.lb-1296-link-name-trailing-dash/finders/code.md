---
finder: code
slice: slice.lb-1296-link-name-trailing-dash
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the box and the commit are two functions, and only the second drops the dash | normalizeLinkInput drops dashes at the start and cuts at 40, and keeps one at the end; linkCandidate drops trailing dashes. A fix on either one alone changes the other's case | fe:data/playbookAccess.ts "A dash at the end is kept while" and fe:data/playbookAccess.ts "return name.replace(/-+$/, '')" |
| code.2 | the commit runs on Publish's own path, not on leaving the field | the Publish dialog's URL field commits through `commitName` when the name is set, which is what the rule now names as the moment | fe:clavia/playbooks/PublishPlaybookDialog.tsx "const committed = linkCandidate(raw)" |
| code.3 | the same helpers shape the offered name | defaultLinkName runs both helpers over the title and the key, so a change to either helper also moves the offered name | fe:data/playbookAccess.ts "const tail = linkCandidate(normalizeLinkInput(playbookKey.slice(-SUFFIX)))" |
| code.4 | the link name is a text field with no second writer | the rule writes one field (`unique_name`) and no history row, so there is no other path a dash at the end could reach the stored name through | fe:data/playbookAccess.ts "export const LINK_NAME_MAX = 40" |
