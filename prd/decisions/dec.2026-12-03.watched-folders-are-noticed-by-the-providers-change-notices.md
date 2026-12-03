---
id: dec.2026-12-03.watched-folders-are-noticed-by-the-providers-change-notices
kind: decision
title: A watched folder's changes come from the provider's change notices, checked as coming from the company connection, with a daily check as a backstop
status: agreed
---

# A watched folder's changes come from the provider's change notices, checked as coming from the company connection, with a daily check as a backstop

## 1. Question
How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one?

## 2. Choice

```decision
id: dec.2026-12-03.watched-folders-are-noticed-by-the-providers-change-notices
question: How are new, changed and removed files in a watched SharePoint or Google Drive folder noticed, and how is a notice told apart from a forged one?
options: [the provider's change notices through the company connection, checked as coming from that connection, with a daily check of each folder as a backstop; a change seen twice counts once (recommended) | a check of each watched folder every hour, with no notices | a check only when someone opens the table or the list]
chosen: the provider's change notices through the company connection, checked as coming from that connection, with a daily check of each folder as a backstop; a change seen twice counts once
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-03, answering q.legal-review-watched-folder-how-noticed (an engineering question he answered so the build is not blocked): pm:answers.md "the provider's change notices through the company connection, checked as coming from that connection, with a daily check of each folder as a backstop; a change seen twice counts once"
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-03
answers: [q.legal-review-watched-folder-how-noticed]
changes: [legal-review-watched-folder.notice-changes.r.how-changes-are-noticed]
may_change_if: a provider sends no change notices for a folder, so only the daily check would find its changes
```

## 3. Why
The recommended option. SharePoint, Google Drive, OneDrive and Dropbox tell the app of a change through the one company connection (dec.2026-11-12.one-company-connection). A notice counts only once it checks out as coming from that connection, so a forged notice changes no count. A change reported twice, or found by a notice and again by the daily check, counts once. The daily check of each watched folder catches any change a notice missed.

**What it costs.** The app must receive and check notices from four providers, and renew each provider's subscription to a folder while it is watched. A missed notice is seen up to a day late. Nothing enters a table by itself either way: a person still presses Sync.

**Who decided.** The question was the engineering team's (`who: [engineering]`). Hitansh Chandra answered it for the PM team so the build is not blocked.
