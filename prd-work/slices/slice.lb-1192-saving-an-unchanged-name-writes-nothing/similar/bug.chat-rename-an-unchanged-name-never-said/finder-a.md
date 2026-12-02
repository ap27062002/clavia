---
slice: slice.lb-1192-saving-an-unchanged-name-writes-nothing
bug: bug.chat-rename-an-unchanged-name-never-said
finder: finder-thing-lb1192
angle: by thing
kind_of_miss: "a rule about saving a typed value says what the save writes, and never says what a save of the value the record already holds does"
---

| place | why it may be the same miss |
|---|---|
| legal-template.update.r.typing-in-the-title-renames | the rule says a rename keeps the new name and shows "Renamed", and never says what a save of the name the template already has does; the code returns before its rename and shows nothing |
| legal-template.set-detail.r.a-detail-saves-at-once-and-writes-activity | the rule says a pick saves at once and writes the Activity line, and never says what picking the value already set does; the code returns before its write and writes no line |
| legal-document.update.r.a-version-rename-rewrites-the-whole-list | the rule says a rename writes the list back and one activity line, and never says what saving the version's own name does |
| ai-agent-user-setting.save-profile-field.r.a-changed-box-saves-on-leaving | the rule says a box left with a changed value saves that field, and never says what leaving it with the value it already holds does |
| obj-lb-playbook.rename.r.rename-writes-the-name | the rule says a rename writes the new name and stamps the last change, and never says what a save of the stored name does |
| legal-review-column.edit.r.cancel-save-re-run-prompt-type | the rule says Save and re-run, or Save, writes the change and says "column saved", and never says what saving the values the column already has does |
