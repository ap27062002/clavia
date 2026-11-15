---
slice: slice.repository-list-group-rows-3
bug: bug.repository-group-rows-not-as-designed
finder: finder-screen
angle: by screen
kind_of_miss: a screen look QA checks against the design was built from words and the prototype, never measured beside the design
---

| place | why it may be the same miss |
|---|---|
| screen.repository-list.group-more | the ⋯ at "the right end of each group header" is named only in words; its size, colour and hover square sit in the same header row the bug got wrong and no measure is written |
| screen.repository-list.row-open | the child row is written as a list of parts ("a document icon and the name ... a status icon and word ... a source icon and name"); its indent under a group, height, icon size and divider lines are what QA flagged and the book gives no number |
| legal-repository-document.r.status-and-source-show-their-icon | the status and source icons are named, not drawn; their glyph, colour and size in the row and in the chip menus can only be right if measured against the design |
| screen.repository-list.group | "a stack picture (two rounded boxes, one over the other) ... a filled light button while grouped" (legal-repository-document.r.the-group-button-shows-it-is-on): a picture and a fill described in PM words, never sized or coloured beside the design |
| screen.repository-list.collapse-all | "two V marks pointing in to the middle ... no filled square until the pointer is on it ... the app's dark tooltip": a glyph and a hover look set only in words |
| screen.repository-list.filter-status | its menu shows "Active, Expired and Terminated ... each with its icon and count"; icon, count weight and row spacing are design facts the book names only (same for screen.repository-list.filter-source) |
| screen.repository-list.row-more | the row menu's order and "a divider" before Delete are written, but the divider's look, the danger colour of Delete and item heights come from the prototype, not a measure |
| screen.repository-upload-progress | "one card floating in the bottom-right corner ... moving nothing": a floating card whose size, shadow and offsets are named only in the request's words |
| screen.repository-share-dialog | "a copy of Playbook Share (screen.share-playbook-dialog) in design and flow": a look defined by pointing at another screen, never checked side by side |
| screen.repository-end-date-calendar | "built like Intake's own date picker ... in look and keys": a look defined by reference to screen.intake-list.due-button, with no measure that the two match |
| screen.playbook-view.index-row | the clause list is the other list with group headers and child rows ("numbered sections and clauses"); the book says "a clause's number and title, or a section's name" and nothing of indent, weight or dividers between a section and its clauses |
| screen.playbook-view.fold | "Collapse Clause, Collapse Section ... each clause and section heading": a chevron on a heading row, the same shape as the group header chevron, with its look unwritten |
| screen.rail.history-chevron | the rail's History fold is a header row with a chevron and rows under it (screen.rail.history, screen.rail.recent-item, screen.rail.pinned-item); header weight, chevron colour and row indent are not written |
| screen.history-screen.row | rows sit in two grouped tables, "the Pinned table and ... Recents", under their own headings; heading look and row dividers are not written, only the words |
| screen.intake-list.status-button | "with one glyph and colour per status": the list the Repository copies names glyphs and colours without values, so a copy built from words drifts the same way |
| screen.request-page.doc-row | Documents tab and recent-documents rows show "the document's short title" with screen.request-page.doc-signing-chip beside it; row icon, chip look and spacing are design facts the book does not hold |
| screen.playbooks-list-screen.row | "the playbook's name, and the rest of its row": the row look is left wholly unwritten, so it can only match the design if someone measured it |
