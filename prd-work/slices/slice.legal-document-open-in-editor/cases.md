---
id: cases.legal-document-open-in-editor
kind: cases
slice: slice.legal-document-open-in-editor
change: chg.2026-11-06.word-behind-band-code
status: draft
skill_version: git:none files:e3b0c442
---

# Cases: slice.legal-document-open-in-editor

## 1. What changes
the page shows the PM's band while the Word file is behind

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-document.open-in-editor | legal-document | domain | chg names legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later | yes |
| legal-document.reclaim-as-version | legal-document | domain | writes legal-document.f.editor-file | yes |
| legal-document.reconnect-editor | legal-document | domain | writes legal-document.f.editor-file | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.open-in-editor~legal-document.l.request | ripple | legal-document.l.request | keep | keep | the change does not touch this link: the band only reads the document's editorFile and writes nothing, so the request keeps its editor folder as before; see legal-document.open-in-editor.r.a-requests-folder-is-made-once | none | two-way | see legal-document.open-in-editor.r.a-requests-folder-is-made-once |
| legal-document.reclaim-as-version~legal-document.l.request | ripple | legal-document.l.request | keep | keep | the change does not touch this link: a session close still only stamps a time on the one document's editorFile, and the band reads that stamp to stop showing, writing nothing on the request; see legal-document.reclaim-as-version.r.a-session-close-makes-no-version | none | two-way | see legal-document.reclaim-as-version.r.a-session-close-makes-no-version |
| legal-document.reconnect-editor~legal-document.l.request | ripple | legal-document.l.request | keep | keep | the change does not touch this link: reconnecting still catches up only the one document's connector state, and the band reads editorFile without writing to the request; see legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued | none | two-way | see legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued |

## 4. Part-way rows
None: no touched action's thing has a part-way state in the book. The people inside a Word session that is live when this ships (`editorFile.openedBy`) are row legal-document.open-in-editor.k.sessions-live-before-lb-514 in section 7.

## 5. Step kind rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.open-in-editor~kind.legal-document-editor.google | step-kind | kind.legal-document-editor.google | n/a | unknown | Google Docs is not built (ours: no-code-yet) and nothing writes a Google session to editorFile yet, so the band does not show for it today; the band's live test (`liveEditorFile`) does not read the provider, so a first Google session written would show the Word sentence, and the Word-only gate is to be built with Open in Google Docs; whether a person in a Google Doc gets page edits at once or after everyone closes it is not settled by the book or the code, since legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later names Word only | q.legal-document-google-page-changes-while-open | one-way | fe:data/intakeRecords.ts "export const editorFileBehind = (f: LegalEditorFile" |
| legal-document.open-in-editor~kind.legal-document-editor.sharepoint | step-kind | kind.legal-document-editor.sharepoint | n/a | old-for-started | a person already in Word keeps the file they opened; edits saved on the page reach them only when the next Open in Word after everyone closes makes the file again, and meanwhile the page says so; this is the PM's answered choice, which the change only shows and does not alter. Decided: dec.2026-11-06.word-gets-page-changes-after-close. | q.legal-document-word-gets-page-changes-after-close | one-way | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)" |

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.open-in-editor.k.behind-seen-by-another-viewer | other | a second legal viewer, the same person after a reload, or a Clavia chat edit, while Word has the file | not said | unknown | a save learned on the page is held only in the tab that made it (wordBehind.ts keys it by reclaimedAt and rebuiltAt, per tab), and a chat edit or an accept or reject writes the live doc without that save, so another viewer sees the note only when editorFile.behind is already set; whether every writer sets it is open (hp.behind-known-only-to-the-saving-tab) |  q.legal-document-word-behind-marked-by-every-writer | one-way | fe:clavia/intake/RequestPage.tsx "if (doc.editor) knowWordBehind(doc)" |
| legal-document.open-in-editor.k.two-opens-rebuild | other | two Open in Word presses at once after everyone closed the file | not said | unknown | two opens after everyone closed the file can both make it again, each writing openedBy with only its own opener, and a failed second upload can leave behind set on a file just made from the page, so the note would show wrongly; nothing in the open holds the two together, and whether it should is open (hp.two-opens-rebuild-at-once) |  q.legal-document-open-in-word-two-opens-after-close | one-way | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "openedBy: [asMap(pk.me) + [at: now]]" |
| legal-document.open-in-editor.k.word-opened-elsewhere | other | a request page opened before a colleague pressed Open in Word | not said | unknown | a page opened while no document was in Word does not re-read, so it never learns a colleague's later Open in Word and shows no note; the re-read rule legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file waits on its open question, and its recommended answer (re-read on focus and once a minute) would close this case (hp.band-misses-word-opened-elsewhere) |  q.legal-document-open-in-editor-re-read-while-open | one-way | fe:clavia/intake/RequestPage.tsx "if (!editingInWord) return" |
| legal-document.open-in-editor.k.sessions-live-before-lb-514 | other | the people in a Word session that is live when the band ships | not said | unknown | a session opened before LB-514 has no stored `behind` and no tab learned it behind, so the note does not show for those sessions though their file may lack page edits; the next open after everyone closes catches up through Legal Document \| SharePoint's liveRev check, but a session nobody typed in Word is never closed today (finders findings.2), so for it that open never comes until slice.word-sync-timer-and-session-close closes it; whether that is right for people already in Word is a change for people part way through, so it is the PM's (hp.sessions-live-before-lb-514-show-no-band) | q.legal-document-word-sessions-live-at-release | one-way | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)" |
| legal-document.open-in-editor.k.rebuild-drops-layout | other | the shared Word file made again from the page at the next open after everyone closes it | not said | unknown | the rebuild writes over the shared SharePoint file with one made from the live doc, which carries no page layout, headers, footers, fonts or clause numbering, so the Word file loses them at each rebuild; no typed words are lost, since Word's unread text is read first; the PM's LB-514 yes names the words, not the layout, so whether it covers this loss is hers to say; keeping the layout is built in slice.legal-document-sharepoint-open (hp.rebuild-drops-layout-and-tracked-changes) | q.legal-document-word-rebuild-drops-layout | one-way | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "if (rebuild) { ef.rebuiltAt = now" |

## 8. Questions

```question
id: q.legal-document-google-page-changes-while-open
blocks: [legal-document.open-in-editor~kind.legal-document-editor.google]
ask: The note "Changes made here reach Word after everyone closes it." covers Word only. When Open in Google Docs is built, and somebody has a document open in a Google Doc while the page is typed into, do the page's edits reach the Google Doc at once, or after everyone closes it with the same kind of note?
options: [decide it when Open in Google Docs is built, and until then the note shows for Word sessions only (recommended); the same as Word, edits reach the Google Doc after everyone closes it and the page shows the same note; at once, live, with no note]
recommended: decide it when Open in Google Docs is built, and until then the note shows for Word sessions only
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-document-word-behind-marked-by-every-writer
blocks: [legal-document.open-in-editor.k.behind-seen-by-another-viewer]
ask: While somebody has a document open in Word, the page shows "Changes made here reach Word after everyone closes it." only in the browser tab that saved, because nothing on the server marks the file behind when the newest version's live doc is written. A second legal viewer, the same person after a reload, or anyone after a Clavia chat edit or an accept or reject of a tracked change sees no note though Word lacks those words. Should every write into the newest version's live doc during a live Word session set `editorFile.behind` on the record (or should Open in Word and the page compare the live doc's revision with `editorFile.liveRev`), so every legal viewer sees the note?
options: [the server sets editorFile.behind on every live-doc write while a Word session is live, page save, chat edit and accept or reject alike (recommended); the page and Open in Word's join compare the live doc's revision with editorFile.liveRev and write nothing new; keep today: the note shows from the stored flag and what the saving tab learned]
recommended: the server sets editorFile.behind on every live-doc write while a Word session is live, page save, chat edit and accept or reject alike
default_if_no_answer: keep today
door: one-way
who: backend, Naman Kumar
status: open
```

```question
id: q.legal-document-open-in-word-two-opens-after-close
blocks: [legal-document.open-in-editor.k.two-opens-rebuild]
ask: When two people press Open in Word at the same moment after everyone has closed the document, both opens read Word's unread text and both make the Word file again. Each writes the whole editor file with only its own opener, so the first drops out of "Editing in Word by", Word's text can be read twice (two "edited in Word" Activity lines), and the second upload can fail and leave the note showing on a file just made from the page. Should the two opens be held together so only one makes the file and the other joins it?
options: [hold them together: the first open makes the file, the second waits and joins it, and openedBy is written person by person (recommended); keep today: both may rebuild, and the next close and open puts it right]
recommended: hold them together: the first open makes the file, the second waits and joins it, and openedBy is written person by person
default_if_no_answer: keep today
door: one-way
who: backend, Naman Kumar
status: open
```

```question
id: q.legal-document-word-sessions-live-at-release
blocks: [legal-document.open-in-editor.k.sessions-live-before-lb-514]
ask: Somebody may have a document open in Word when the note "Changes made here reach Word after everyone closes it." ships. For those sessions nothing marks the file behind, so the page shows no note though page edits made since the first open are not in Word. They reach Word at the next open after everyone closes it, but a session in which nobody typed in Word is never closed today, so for it that open never comes until slice.word-sync-timer-and-session-close is built. Is that fine for the people already in Word, or should the note show for every session that is live at release?
options: [keep today: no note for sessions live at release, which catch up at the next open after everyone closes, while a session nobody typed in waits for slice.word-sync-timer-and-session-close to close it; show the note for every session live at release, which needs the backend to mark those files behind once]
recommended: keep today: no note for sessions live at release, which catch up at the next open after everyone closes, while a session nobody typed in waits for slice.word-sync-timer-and-session-close to close it
default_if_no_answer: keep today: no note for sessions live at release, which catch up at the next open after everyone closes, while a session nobody typed in waits for slice.word-sync-timer-and-session-close to close it
door: one-way
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-document-word-rebuild-drops-layout
blocks: [legal-document.open-in-editor.k.rebuild-drops-layout]
ask: Each time Open in Word makes the shared Word file again from the page, the Word file loses its page layout, headers, footers, fonts and clause numbering, since the page does not carry them; no typed words are lost. Does the PM's LB-514 yes also cover the Word file losing these at each rebuild?
options: [no: the Word file is made again only once it keeps its page layout, headers, footers, fonts and clause numbering (built in slice.legal-document-sharepoint-open), and until then Open in Word opens the file as it is and the note stays; yes: the loss is accepted, and the file is made again from the page as built since PR 407; wait]
recommended: no: the Word file is made again only once it keeps its page layout, headers, footers, fonts and clause numbering (built in slice.legal-document-sharepoint-open), and until then Open in Word opens the file as it is and the note stays
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
```
