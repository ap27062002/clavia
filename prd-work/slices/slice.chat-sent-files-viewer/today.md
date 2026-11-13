---
slice: slice.chat-sent-files-viewer
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb650
made_at: 2026-11-13T13:30:00Z
status: draft
slice_kind: bug
---

# Today: the viewer of a message's sent files shows no name, and "+N more" cannot move between them

The code was read on origin/main, before the LB-650 PR, with `@unifyapps/app-builder-sdk` 0.10.3 and the
app's patch of it.

## 1. The ask
> When clicking on +8 more documents, all documents open but there is no navigation to move to other
> documents. No name is shown on top left of each document, this issue is same when clicking on
> individual files - name is not visible.

(Atlas LB-650, "Multiple Document Upload Issue", Hitansh Chandra, under LB-619 "Cority | Identified
issues/Enhancements". The recording, 27 s: a message with 11 Word and PDF files; "+8 more" opens a dark
viewer whose top bar holds only Download and Close, with small dots at the bottom; a PDF shows its name
only in the PDF viewer's own toolbar.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-turn.f.files.sent-files-viewer | rule-differs | chat-turn.f.files | the viewer names no file, and "+N more" opens every file with navigation off |

Seeds: chat-turn.f.files (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-turn.f.files | part-1-chat/chat-turn/00-about.md | reads | seed; the row is out of date (it says nothing attaches a file), and no rule says how sent files are viewed | t.01, t.02 |
| feat.chat-ask.scope.composer | part-1-chat/feature-chat-ask.md | reads | the gap row's home feature: the composer is where files are attached | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | sends the attached files with the message (`attachments`) |
| sdk:dist/index (generateMediaBlock) | 0.10.3 | 0.10.3 | yes | a message's own files become a Media block with `singleItemPreview` on (`type === 'Attachment'`) |
| sdk:dist/Media-C-oQX0Cu.js | 0.10.3 | 0.10.3 | yes | the Media block passes `singleItemPreview` as `disableNavigation` too |
| sdk:dist/Copilot-DpWzV2Bl.js (media list) | 0.10.3 | 0.10.3 | yes | a single file opens alone; the "+N more" tile opens every file; the viewer gets `disableNavigation: singleItemPreview \|\| disableNavigation` |
| sdk:dist/BaseMediaViewer-P29v0Dc_.js | 0.10.3 | 0.10.3 | yes | the desktop top bar shows `media.caption`, and "N of M" and the arrows only when navigation is on; the mobile bar shows `media.name` |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | "+N more" opens the viewer on every sent file, but navigation is off (both the Media block and the list turn `singleItemPreview` into `disableNavigation`), so there are no arrows and no "N of M" count. Seen on localhost: a message with 11 files, "+2 more" opens with 11 files and `disableNavigation: true`. | chat-turn.f.files | fe:clavia/chat/Composer.tsx "attachments: platformOrder(imagesFirst(files.attachments" | no |
| t.02 | The desktop top bar shows the file's caption only; a sent file carries a name and no caption, so the bar is blank, after "+N more" and after a click on one file. | chat-turn.f.files | fe:clavia/chat/Composer.tsx "attachments: platformOrder(imagesFirst(files.attachments" | no |

## 5. Bug class
Book error: the book says nothing about how sent files are viewed, and chat-turn.f.files still says nothing
attaches a file. A person found it (the Cority QA recording). The step that should have caught it:
scan-gaps, which reads the app's own source and not the SDK it patches, so the viewer's behaviour was
never compared to any row. Fix: the app's SDK patch names each file (`caption || name`) and keeps navigation
off only for a single file opened alone. The same code is in www's carbon (Media.tsx,
MediaViewerHeader.tsx), so Copilot has the same gap. Brothers looked for: the other users of the media
list in the SDK. The composer's own attachment list passes `disableNavigation` itself, so it is unchanged;
media an agent sends has `singleItemPreview` off, so it is unchanged. Book rows for viewing sent files
are owed (write-prd).
