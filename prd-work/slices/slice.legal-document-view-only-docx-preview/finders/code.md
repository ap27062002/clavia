---
finder: code
slice: slice.legal-document-view-only-docx-preview
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the Playbook and Ask tabs wrote to the live doc while the document was view only | their lock came from editBlockedBy, which does not know the switch, so Apply, Accept and Undo stayed for legal | fe:clavia/intake/DocAsk.tsx "locked: writeLock(locked)," |
| code.2 | with the switch on, the lazily loaded editor drew a tick after the page read its element | the page reads the editor's element once to start a comment on selected words, so the first document took no selection | fe:clavia/intake/editorParts.tsx "if (Loaded) return <Loaded {...props} />" |
| code.3 | a version drawn as its Word file sits in a sandboxed frame the page cannot read or select in | selecting words to comment, Ask about the selection and the Playbook highlight do nothing on it | fe:clavia/intake/documentPane.ts "if (!editing) return !s.drawsWord && s.hasBlocks" |
