---
who: Vinay Khatri
date: 2026-11-04
kind: request
part: part-4-requests
source: said in chat on 2026-11-04, with a screenshot of the reference artifact's document toolbar, after PR #304 (edit in place) was merged
---

# A toolbar, track changes and show changes on a request's document

Word for word, as said in chat on 2026-11-04:

> we need this edit options in the up toolbar pls do this , also track changes needed when we click on it every edit gets tracked scope it and check from this artifact how it is working the show changes will show the changes done by agent with a prompt to accept and reject those changes these are needed when we edit docuemnt by chat scope this feature also for these questions 1. no new version for the edit bt it should save it for that edit , 2. when user is done editing and that version is waiting for approval , then ask the user to restart the approval do this pls . Scope the feature

The artifact he named: https://claude.ai/artifact/KRe1ekwzUAKMSsfFiedU18. It is a design reference.
It is quoted only for what it shows on screen: a toolbar over the document with Undo, Redo, Bold,
Italic, Underline, Strikethrough, Highlight, Decrease indent, Increase indent, Align left, Align
centre, Align right, Show changes and Track changes, and a More menu with Accept all changes,
Reject all changes and Show clean copy. What those controls do is what he chose below, not what
the artifact's code does.

The two numbered answers are the PM's, relayed by him, to the two questions put after PR #304:

1. "no new version for the edit but it should save it for that edit" — words typed in place before
   a new upload replaces the live doc.
2. "when user is done editing and that version is waiting for approval, then ask the user to restart
   the approval" — Save as Version, which used to ask this, is gone.

Asked in the same chat, with options, he chose:

- typed text before an upload: "Keep it on that version";
- when editing is done: "When they leave the document";
- who sees and who accepts tracked changes: "Everyone sees, legal accepts", with Track changes on
  by default;
- which chats may edit the document: "Both" (the request page's Ask chat and the main New Chat).
