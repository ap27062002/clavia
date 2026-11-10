---
id: cases.legal-document-word-live-sync
kind: cases
slice: slice.legal-document-word-live-sync
change: chg.2026-11-10.legal-document-word-live-sync
status: draft
skill_version: git:none files:e3b0c442
---

# Cases: slice.legal-document-word-live-sync

## 1. What changes
the PM asked for Word and the app to meet in under 10 seconds; the Clavia pane in Word and the page's 2 s ask build it

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-document.edit-in-place | legal-document | domain | chg names legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | yes |
| legal-comment.sync-comment | legal-comment | domain | chg names legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.edit-in-place~legal-document.l.artifact | ripple | legal-document.l.artifact | keep | keep | the pane's apply merges Word's words into the same platform doc through Sync Now, and the page reads it as before; the doc keeps its id (legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds) | none | two-way | see legal-document.edit-in-place~legal-document.l.artifact |
| legal-document.edit-in-place~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | the 2 s rounds write no thread line of their own; a merge records its editor as any save does (legal-document.edit-in-place.r.each-save-records-its-editor) | none | two-way | see legal-document.edit-in-place~legal-activity.l.request |
| legal-comment.sync-comment~legal-comment.l.document | ripple | legal-comment.l.document | keep | keep | a comment change the pane carries changes the thread only; the document row is unaffected (legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds) | none | two-way | see legal-comment.sync-comment~legal-comment.l.document |
| legal-comment.sync-comment~legal-comment.l.request | ripple | legal-comment.l.request | keep | keep | the request is unaffected; only the thread's status, replies or removed mark change (legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds) | none | two-way | see legal-comment.sync-comment~legal-comment.l.request |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-comment.sync-comment~kind.legal-comment-origin.in-google | step-kind | kind.legal-comment-origin.in-google | n/a | keep | not a wait state (the book says n/a), and the pane is a Word add-in: a comment on a document edited in Google Docs keeps the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways. The pane adds into Word every Clavia thread Word lacks with no origin test, so a Google-origin thread on a version later opened in Word would be added there, as a Clavia thread is (review r1.03) | none | two-way | see legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways |
| legal-comment.sync-comment~kind.legal-comment-origin.in-word | step-kind | kind.legal-comment-origin.in-word | n/a | keep | with the pane open, a Clavia comment, reply, resolve or delete is written into the real Word file by the pane, under the Word user's name with the author's name in front (o.01); whether that is acceptable is the PM's. Decided: dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name. | q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name | one-way | be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json "(name + ': ' + text)" |

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.edit-in-place.k.asks-without-the-pane | other | legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open | n/a | keep | with Word open and the pane closed the page still asks every 2 s; Sync Now answers busy to a call under 1500 ms after the last and otherwise takes in the file Word for the web saved, as the scheduled sync would; a failed or refused ask backs off and the page's own read goes on (hp.page-asks-without-pane) | none | two-way | be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_7.json "1500 ms ago (a page's call): nothing is done now" |
| legal-document.edit-in-place.k.pane-merge-history | other | legal-document.history.version-line | n/a | keep | the pane's apply is a Sync Now merge (source addin) that calls Add, which today credits the person who opened the file as last editor and adds one "edited <title> in Word" line per 10 minutes (prose under legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it, a removed rule); no live rule says it, and a merge every few seconds meets it far more often (hp.pane-merge-history, review r1.01, rv1.02). Decided: dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting. | q.legal-document-what-a-pane-merge-records-as-its-editor | one-way | see legal-document.edit-in-place.r.each-save-records-its-editor |
| legal-document.edit-in-place.k.word-typing-during-a-write | other | legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds | n/a | keep | Word's typing is kept: the rule says nothing from the page is written over a Word edit not yet sent, and a paragraph holding the cursor is not written. The code checks for unsent typing before it fetches the page's change, so words typed in a paragraph the cursor has just left during that fetch could be replaced; that is a code risk against the rule, not a new answer, and hp.word-typing-during-a-write sends it to a proof (review r1.02) | none | two-way | fe:word/live/loop.ts "nothing from the page is written over a Word edit not yet sent" |
| legal-document.edit-in-place.k.sessions-open-at-release | other | legal-document.f.editor-file | n/a | new-for-all | a Word session already open when the pane ships keeps the old timing until its user opens the pane, then gets the seconds timing; nothing stored changes for them, but a change for people part way through is the PM's (hp.sessions-open-at-release). Decided: dec.2026-11-10.word-sessions-already-open-get-the-pane-timing. | q.legal-document-word-sessions-open-when-the-pane-ships | one-way | see legal-document.f.editor-file |

## 8. Questions

```question
id: q.legal-document-word-sessions-open-when-the-pane-ships
blocks: [legal-document.edit-in-place.k.sessions-open-at-release]
ask: When the Clavia pane ships, some people will already have a request's document open in Word. Nothing they have is changed or lost; once they open the Clavia pane, their words and the page's changes cross in seconds instead of about a minute. Is that right for people already in Word?
options: [yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes (recommended); no: keep the old timing for sessions opened before the release, until the document is next opened in Word]
recommended: yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
level: edge
answer: yes: sessions already open get the seconds timing as soon as the pane is opened, nothing else changes (dec.2026-11-10.word-sessions-already-open-get-the-pane-timing)
```

```question
id: q.legal-document-what-a-pane-merge-records-as-its-editor
blocks: [legal-document.edit-in-place.k.pane-merge-history]
ask: With the Clavia pane open, Roger's typing in Word is merged into the document every few seconds, through the same Word sync that today credits the person who opened the file in Clavia as last editor and adds an "edited <title> in Word" line, at most one per person per document per 10 minutes. The live rule for that crediting was removed with Word versions on 2026-11-05, so the book says it only in prose. Should pane merges keep that crediting?
options: [keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes; the person who opened the file as last editor, and no Activity line from the pane's merges; write it as a live rule on edit-in-place, crediting the Word user Word reports instead of the opener]
recommended: keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes
default_if_no_answer: keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes
door: one-way
who: the PM, Apoorva Ankit
status: answered
level: edge
answer: keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes (dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting)
```
