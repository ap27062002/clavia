---
id: cases.legal-template-edit-with-chat-land-the-change
kind: cases
slice: slice.legal-template-edit-with-chat-land-the-change
change: chg.2026-11-30.legal-template-edit-with-chat-land-the-change
status: draft
---

# Cases: slice.legal-template-edit-with-chat-land-the-change

## 1. What changes
Clavia's change lands in the template beside the chat as a new version. No book rows change; this file lists the grid rows the built code touches and the book rule that answers each.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.edit-with-chat-land-the-change | legal-template | domain | its rules are built in this slice | yes |

## 3. Grid rows
Each case the brief names, answered by a book rule id or n/a with a reason.

| case | what | answered by |
|---|---|---|
| happy path | an owner or Legal Admin asks a small change | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft |
| happy path (Editor) | an Editor asks | legal-template.edit-with-chat-land-the-change.r.an-editors-ask-changes-the-draft |
| not allowed | archived template | legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change |
| not allowed | ask to change owner or share list | legal-template.edit-with-chat-land-the-change.r.the-owner-and-share-list-are-left-alone |
| not found | several templates in one chat | legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat |
| linked thing gone | template deleted | see slice.legal-template-start-editing-with-chat-edge |
| bad / empty input | unclear or empty ask | legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |
| two at once | a person types in the same paragraph | conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph |
| two at once | open in Word | see slice.legal-template-edit-with-chat-land-the-change-edge |
| half-done step | version saved but reply fails | n/a in the build: the change and the version are one synchronous in-memory step (hp.change-and-version-together) |
| ripple | legal-template-version.l.template | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change (a new version row per change) |
| ripple | waiting suggestions | legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text (not built: d.01) |
| part way | Intake keeps the published version | legal-template-version.r.each-clavia-change-saves-a-version (the draft change is not in use until Publish) |
| history | kind.legal-template-activity.clavia-saved-a-version | legal-template.edit-with-chat-land-the-change.r.each-change-is-saved-in-the-draft |
| screen states | lit paragraph, archived box, Saved line | legal-template.edit-with-chat-land-the-change.r.the-template-beside-shows-the-change; legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change |

## 4. Part-way rows
See the "part way" rows in section 3; no row needs a person's answer.

## 5. Step kind rows
None: no new step kind.

## 6. History rows
See the "history" rows in section 3.

## 7. Other rows
None: no other rows.

## 8. Questions
None: no questions.
