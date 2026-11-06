---
slice: slice.legal-document-edit-in-place-live-sync
kind: cases
status: draft
---

# Cases: keeping the open document in step (LB-507 part 2)

| id | case | answer | rule | status |
|---|---|---|---|---|
| c.01 | happy path: another person saves a paragraph | it lands in place within ~5 s, no redraw | r.others-saved-words-reach-the-page | decided |
| c.02 | the caret is in the changed paragraph | it waits (pending), read again each round; a save there meets the guard clash | r.others-saved-words-reach-the-page, r.a-clash-asks-whose-words-stay | decided |
| c.03 | typed into, not saved yet | waits; never written over | r.others-saved-words-reach-the-page | decided |
| c.04 | a paragraph added elsewhere | placed after its neighbour from the outline; one that cannot be placed waits | r.others-saved-words-reach-the-page | decided |
| c.05 | a paragraph removed elsewhere | taken off, unless typed into or the caret is in it; a waiting one the service no longer has is taken off later | r.others-saved-words-reach-the-page | decided |
| c.06 | the service answers `full: true` | whole page read again, caret kept, only when nothing is unsaved and no clash is held | r.others-saved-words-reach-the-page | decided |
| c.07 | tab hidden | no calls; catches up on return | r.others-saved-words-reach-the-page | decided |
| c.08 | a call fails | wait doubles from 5 s up to 1 min; the page keeps working | r.others-saved-words-reach-the-page | decided |
| c.09 | two people at the same time: a save lands while a round is reading | the round stops, the next one reads again | r.others-saved-words-reach-the-page | decided |
| c.10 | Word and the page changed one paragraph | page's words stay; "Changed in Word by <name>" with Use Word's / Keep this | r.a-paragraph-word-changed-too-is-settled-on-it | decided |
| c.11 | not allowed: a requester | sees no clash line and no names; makes no Presence call | r.a-paragraph-word-changed-too-is-settled-on-it, r.names-on-paragraphs | decided |
| c.12 | Use Word's on a paragraph typed into a moment ago | the automation refuses with its line; the clash stays | r.a-paragraph-word-changed-too-is-settled-on-it | decided |
| c.13 | Word took the paragraph out (`word: ''`) | Use Word's takes it out too; the line still reads "Changed in Word by <name>" | r.a-paragraph-word-changed-too-is-settled-on-it | question q.01 |
| c.14 | names: the reader's own other tab, an unknown person, no paragraph | not shown | r.names-on-paragraphs | decided |
| c.15 | names: a tab that stops calling | gone within 15 s; leave on close drops it at once | r.names-on-paragraphs | decided |
| c.16 | names cannot be read | none shown | r.names-on-paragraphs | question q.02 |
| c.17 | the linked thing is gone: the document deleted while open | the existing lost-words rule; the sync's read fails and backs off | r.words-a-save-cannot-take-are-lost | decided |
| c.18 | no data source for Word Clash or Presence | no Presence calls; both clash buttons say it is not connected | r.a-paragraph-word-changed-too-is-settled-on-it | decided |

## Ripple
| link | answer | why |
|---|---|---|
| legal-document.l.artifact | keep | the sync only reads the live doc; Use Word's writes one paragraph through Word Clash |
| editorFile.clashes (inside legal_document) | clear one | Word Clash takes the settled clash off the list |

## People part way through
A person typing when someone else's change lands keeps their words (c.02, c.03). Undo history starts again
after a remote change lands, so an undo cannot put old words over someone else's.

## History and privacy
The sync and Presence write no history. Use Word's writes the paragraph, and the existing Record Edit / Activity
rules are unchanged. Presence shows other legal users' names to legal users only, on the server and on the screen.
