---
id: dec.2026-12-02.the-playbooks-header-keeps-its-own-rename-way
kind: decision
title: The playbook's own header keeps its way: the new name with Saving… while it writes, and no Renamed
status: agreed
---

# The playbook's own header keeps its way: the new name with Saving… while it writes, and no Renamed

## 1. Question
The template beside its chat says "Renamed" after a name kept with Enter
(legal-template.update.t.renamed-beside-the-chat). The playbook's name in the header beside its chat
writes the same way, but shows its own mark while it writes. Does it take "Renamed" too, or keep its
own way? Vinay Khatri answered it on Atlas LB-1979 on 2026-12-02.

## 2. Choice

```decision
id: dec.2026-12-02.the-playbooks-header-keeps-its-own-rename-way
question: Does the playbook's own header name say Renamed when a rename is kept, as the template beside its chat does, or does it stay as it is?
options: [the playbook's header keeps its own way: the new name with Saving… while it writes, and no Renamed | the playbook's header says Renamed, the words the template beside its chat and Name ▾ → Rename use]
chosen: the playbook's header keeps its own way: the new name with Saving… while it writes, and no Renamed
reason: pm:request-2026-12-02-template-beside-chat-rename-answers.md "the playbook's own header keeps its way: the new name with Saving… while it writes, and no Renamed message"
door: two-way
decided_by: Vinay Khatri
date: 2026-12-02
answers: []
changes: [obj-lb-playbook.rename.t.header-saving]
may_change_if: the playbook's header is given the same write mark as the template's
```

## 3. Why
The playbook's header already carries its own write mark for every save of the playbook, not only a
rename, so a second word for the rename alone would say the same thing twice on one control
(fe:clavia/artifact/viewers/PlaybookArtifact.tsx "Saving…"). The header's own code is left exactly as
it stands; what this settles is the words it shows. Two-way: screen text on one control.
