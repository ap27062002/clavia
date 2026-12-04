---
id: bugs.lb-1983-panel-shows-clavias-change
slice: slice.lb-1983-panel-shows-clavias-change
skill_version: git:082da3a2b files:d57ff6c2
---

# Bugs found during slice.lb-1983-panel-shows-clavias-change

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.template-beside-the-chat-keeps-the-old-wording | S1 | After Clavia's reply ends in a template's chat, the template beside it keeps the old wording until focus, a return or the 20 s timer, with nothing lit and an older version left on show (Atlas LB-1983, UI part) | fe:clavia/templates/page/editor/WordingEditor.tsx "const REFRESH_EVERY_MS = 20_000" | code | book is right: legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change | n/a | n/a |
