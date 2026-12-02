---
finder: code
slice: slice.lb-1192-saving-an-unchanged-name-writes-nothing
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the return that makes the save a no-op sits before the write and before the caller's message | the rule's new sentence has to say all three things the one line does — the dialog closes, nothing is written and no message shows — and a reader who only sees the write path will read the message as shown | fe:clavia/chat/RenameChatDialog.tsx "if (next === name.trim()) return onClose()" and fe:clavia/chat/RenameChatDialog.tsx "await onSave(next)" |
| code.2 | the trim runs before the comparison | a name typed with blank space at each end is the name the conversation already has, so it takes the same no-write path; a proof that only types the name exactly as it stands misses the case the sentence covers | fe:clavia/chat/RenameChatDialog.tsx "const next = value.trim()" and fe:clavia/chat/RenameChatDialog.tsx "if (next === name.trim()) return onClose()" |
| code.3 | the one dialog serves two kinds of conversation | a conversation of the chat store writes its title in the page, while a conversation the agent answers renames its platform case through the caller, and the same rule covers both; the unchanged-name path is the same in each, so a proof must show both are told nothing | fe:clavia/chat/ThreadScreen.tsx "onSave={(name) => (chatCase ? chatCase.rename(name) : rename(thread.id, name))}" |
| code.4 | the success message belongs to the caller, never to the dialog | "shows no message" cannot be read off the dialog: the dialog raises no toast of its own, and the sentence a person would see on a real rename comes from the caller, which the no-op return never reaches | fe:clavia/chat/caseControls.tsx "act(() => actions.rename(caseId, name), 'Chat renamed.'" |
