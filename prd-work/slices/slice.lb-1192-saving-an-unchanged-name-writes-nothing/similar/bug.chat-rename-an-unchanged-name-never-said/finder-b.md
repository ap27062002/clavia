---
slice: slice.lb-1192-saving-an-unchanged-name-writes-nothing
bug: bug.chat-rename-an-unchanged-name-never-said
finder: finder-code-lb1192
angle: by code
kind_of_miss: "a rule about saving a typed value says what the save writes, and never says what a save of the value the record already holds does"
---

| place | why it may be the same miss |
|---|---|
| legal-template.update.r.typing-in-the-title-renames | fe:clavia/templates/page/editor/renameEntries.tsx "next === name) return" — the header's rename box returns before its write when the name is the one already stored, and shows no Renamed |
| legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity | fe:clavia/templates/api/publish.ts "if (current === value) return" — picking the value already set returns before the write, and the comment beside it says so, while the rule promises the save and its Activity line |
| legal-document.update.r.a-version-rename-rewrites-the-whole-list | fe:clavia/intake/RenameVersionDialog.tsx "if (next === name.trim()) return onClose()" — the same guard as the chat's dialog, in the version-rename dialog |
| ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving | fe:clavia/settings/SettingsTabs.tsx "draft === stored) return setDraft(null)" — leaving a box with the value it already holds sends no save |
| obj-lb-playbook.rename.r.rename-writes-the-name | fe:clavia/playbooks/playbookRowDialogs.tsx "const can = !!typed && typed !== was && !busy" — the Rename button is held back while the name is the stored one, so the same save never runs |
| chat-thread.rename.r.update-waits-for-the-save | fe:clavia/chat/RenameChatDialog.tsx "await onSave(next)" — the rule names the success line Chat renamed. for a save that runs, and says nothing about the save that returns early |
