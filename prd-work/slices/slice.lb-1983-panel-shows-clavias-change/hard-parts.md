---
id: hard-parts.slice.lb-1983-panel-shows-clavias-change
kind: hard-parts
slice: slice.lb-1983-panel-shows-clavias-change
change: chg.2026-12-02.lb-1983-panel-shows-clavias-change
status: done
skill_version: git:082da3a2b files:d57ff6c2
---
<!-- TEMPLATE for <book>-work/slices/slice.lb-1983-panel-shows-clavias-change/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.lb-1983-panel-shows-clavias-change

A light slice: one finder read the five sources one after another and wrote this file (no judge).

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 7 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 2 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.a-timer-read-before-the-reply-ends-lights-nothing | When the 20 s timer or a focus read in `app/src/clavia/templates/page/editor/WordingEditor.tsx` (the reach.json sibling, REFRESH_EVERY_MS) reads Clavia's saved change before the reply ends, the reply-end read finds no difference, so the change shows but nothing is lit or scrolled to | the light is the difference between the page's wording at reply end and the wording read then; the sibling timer still reads the same stored doc into the same store, so it agrees on the value but could take the "before" away; the fix now notes the wording when the reply starts (claviaReplyStarted) and compares with that | code.1 | fe:clavia/templates/page/editor/WordingEditor.tsx "const before = atStart.current ??" · fe:clavia/templates/page/editor/WordingEditor.tsx "const REFRESH_EVERY_MS = 20_000" | proof: with the page beside the chat, a timer or focus read landing during Clavia's reply still leaves the changed paragraphs lit and the first in view when the reply ends | kept |
| hp.back-from-an-older-version-reads-twice | Coming back from an older version (v1 on show) reads the wording twice: the reply-end read lights and scrolls, then the opening read sets the page to loading and draws it again, so the first lit paragraph may leave the view | setViewing(undefined) turns the page's opening read on with `stale`; the book's example and its proof have v1 on show and Confidentiality below the first screen | code.2, book.1 | legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual · fe:clavia/templates/page/editor/WordingEditor.tsx "if (reads && artifactId) void rereadWording(id).catch(() => undefined)" · fe:clavia/templates/api/editorDoc.ts "setWording(id, { kind: 'loading' })" | proof: proof.tec-a-reword-lands-in-the-draft-as-a-clavia-version with v1 on show: no version band, and Confidentiality lit and in view after both reads land | kept |
| hp.a-paragraph-being-typed-is-kept-and-not-lit | A paragraph the person is typing or saving beside the chat when the reply ends keeps their words: Clavia's words do not overwrite it and it is not lit, while Clavia's other changed paragraphs are lit | readWording keeps an unsaved paragraph with its guard; the book and the PM say the person's words win in that paragraph | code.3, book.2, reference.2 | fe:clavia/templates/api/editorDoc.ts "const kept = same && unsaved(id, pageId)" · conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph · pm:request-2026-11-26-templates.md "the person's words stay, and Clavia's reply says that paragraph was left as the person wrote it" | proof: a paragraph typed in the page beside the chat while Clavia's reply runs keeps the typed words and is not lit, while another paragraph Clavia changed is lit | kept |
| hp.a-rename-or-field-change-lights-nothing | A Clavia change that changes no paragraph's words (a rename of the template, a field, a detail) reads again but lights nothing, while the PM asks that "the changed place" be lit and the prototype lights the title or the field | changedBlocks compares only the wording's paragraphs; the title and the field list are outside it | reference.1 | pm:request-2026-11-26-templates.md "the changed place is highlighted and scrolled into view." · proto:src/template-chat.js "el = body.querySelector('.mx-doc-title');" | proof: a rename asked of Clavia in the template's chat lights the template's title beside the chat when the reply ends | kept |
| hp.admin-and-editor-cannot-read-the-wording-beside-the-chat | A Legal Admin or an Editor in the template's chat gets "Couldn't load the wording" (403) beside it, so the reply-end read fails for them and nothing shows or lights | the reply-end read is the same Legal Template Doc read that is refused for them; the rule's who_may names them | findings.1 | findings:part-3-templates.md "the template beside a template's chat shows" | out of slice: slice.lb-1992-template-chat-opens-for-its-people | kept |
| hp.another-persons-change-is-lit-too | Changes another person or tab made during the reply are lit with Clavia's | the light compares the whole wording before and after | code.4, book.3 | fe:clavia/templates/chat/claviaChange.ts "textOf(old) !== textOf(b)" · canvas.open-template.k.changed-while-open | dropped: the rule lights the place that changed, and canvas.open-template.k.changed-while-open shows other people's changes on this page anyway; lighting them is a two-way detail that misleads no one about what is saved | dropped |
| hp.a-second-reply-within-2-s | A second reply ending within 2 s of the first does not restart the flash on the same paragraphs | the class stays is-flash while lit is kept 2 s | code.5 | fe:clavia/templates/chat/claviaChange.ts "export const LIT_FOR_MS = 2_000" | dropped: a Clavia reply with its working steps takes far more than 2 s, so two reply ends never fall within one lit window | dropped |
| hp.a-template-beside-another-chat | A template opened beside a general chat through an artifact chip never reads again on a reply end there | only TemplateServerThread tells the page a reply ended | code.6 | fe:clavia/artifact/getArtifactState.ts "return id ? templateArtifact(id) : undefined" | dropped: only the template's own chat changes it (legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat), so a reply in another chat has no change to show | dropped |
| hp.a-read-that-keeps-changing-fails-quietly | The reply-end read fails quietly when the doc changes over both of readWebDoc's reads (a live Word sync), so nothing shows or lights until the next 20 s read | refreshWording is quiet and its error is dropped | code.7 | fe:clavia/templates/api/editorDoc.ts "The wording kept changing while it was read" | dropped: it needs a write between both GETs twice in a row; the wording stays as it was and the next timer read shows the change, so nothing is lost or written over | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: no stored field changes; the page only reads the draft's doc and its reads again, and the version is saved by the merged backend fix |
| Scale and read limits | does not apply: limits.md has no row in a file this change runs; the page reads one template's doc whole in two GETs, with no paging |
| Abuse | does not apply: the change is in the browser only and reads again only what the person may already read beside the chat |
| Who may do it | hp.admin-and-editor-cannot-read-the-wording-beside-the-chat |
| How it reaches people | hp.a-timer-read-before-the-reply-ends-lights-nothing, hp.back-from-an-older-version-reads-twice, hp.a-rename-or-field-change-lights-nothing |
| Links to other things | hp.a-template-beside-another-chat |
| History that must survive a delete | does not apply: the page writes no history; the clavia-saved-a-version Activity row is written by the server and deletes nothing |
| People part way through | hp.a-paragraph-being-typed-is-kept-and-not-lit |
| Different behaviour per kind | hp.a-rename-or-field-change-lights-nothing |
| Two things at the same time | hp.a-timer-read-before-the-reply-ends-lights-nothing, hp.another-persons-change-is-lit-too, hp.a-paragraph-being-typed-is-kept-and-not-lit |
| A trigger or timer that runs twice | hp.back-from-an-older-version-reads-twice, hp.a-second-reply-within-2-s |
| Old data and the move to the new rule | does not apply: nothing is stored or moved; drafts saved before the change are read the same way |
