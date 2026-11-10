---
who: Apoorva Ankit
date: 2026-11-10
kind: request
part: part-4-requests
source: Atlas LB-535 (her comment e_6aef6386fca19c09b4a3d062 and her reply e_6af2ad7b2a78505607c90d6a) and Atlas LB-433 (her comments e_6aec4e642a785056079fcb58 and e_6af2b0772a78505607c934c1)
---

# Request: Word and the app must meet in under 10 seconds

The PM's words, as given, in order.

On LB-535:

The current sync time between the app and word is very high takes approx 10 minutes to sync between the app and word , need to find a way to reduce this sync otherwise the functionality seems broken

make it even less than 10s

On LB-433, after she had picked "Close-and-wait, made clear on screen (small UI change)" for now:

these sync time is still very high make it less than 10 s

## What this says, read plainly

1. **Text and comments, both ways, in under 10 seconds.** LB-535 is about the document's words
   between Word and the request page; LB-433 is about comment resolves, reopens, replies, adds and
   deletes. Both name the same bound.
2. **Her LB-433 pick was "for now".** dec.2026-11-05.a-resolve-while-open-in-word-says-close-and-wait
   left the open-Word case for later; this request is that later.

## How the developers met it (Naman Kumar, LB-535 and LB-433, 2026-11-10)

SharePoint and Word for the web only write the file about once a minute, so nothing that reads the
file can be under 10 seconds. The bound is met inside Word, through the Clavia pane (the Word
add-in): while it is open it sends Word's words to Clavia a second after typing stops, and writes the
page's changes and comment changes into the open document every 2 seconds. With the pane closed the
old timing stands. The limits he listed (tracked changes and replies credited to the Word user,
tables and both-sides paragraphs not live, desktop Word untested) are recorded on the book pages,
and the authorship one is asked back to her.
