---
slice: slice.lb-1777-no-track-changes-in-the-clavia-editor
kind: bugs
---

# Bugs of this slice

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.clavias-editor-still-draws-a-track-changes-button | S1 | The template page's Clavia editor draws a Track changes button in a toolbar above the wording, for who may change the draft, and with it on a typed change waits as a waiting suggestion instead of going into the draft; the book says Clavia's editor has no Track changes and every typed change goes straight into the draft (Atlas LB-1777) | fe:clavia/templates/page/editor/WordingEditor.tsx "export function EditorTools()" | code | book is right: legal-template.update.r.no-track-changes-in-the-clavia-editor | n/a | n/a |
