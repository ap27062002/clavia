---
id: chg.2026-11-13.chat-sent-files-viewer
kind: change
title: The files sent with a message show their names, and "+N more" moves between them
slice: slice.chat-sent-files-viewer
status: open
---

# The files sent with a message show their names, and "+N more" moves between them

## 1. Why
LB-650: on a message with 11 files, "+8 more" opened every file with no arrows and no "N of M" count, and
the viewer's top bar showed no file name, after "+8 more" and after a click on one file. The book missed
it: chat-turn.f.files is out of date and no rule says how sent files are viewed. The fix touches only the
SDK patch the app already carries (`app/patches/sdk/@unifyapps%2Fapp-builder-sdk@0.10.3.patch`, moved there from app/patches/ on 2026-12-01): the viewer
reads the file's name when it has no caption, and only a single file opened alone has no navigation. No
backend change, and no book row changes here; the rows for viewing sent files are owed as book work.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| chat-turn.f.files | n/a | part-1-chat/chat-turn/00-about.md | kept as written here; the viewer of the sent files now names them and moves between them; why: rule-differs:chat-turn.f.files.sent-files-viewer, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.chat-sent-files-viewer
why: the viewer of a message's sent files showed no name, and "+N more" could not move between the files; the SDK patch is fixed, the book is kept
decisions: []
added: []
changed: []
removed: []
```
