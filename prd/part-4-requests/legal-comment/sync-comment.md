---
id: legal-comment.sync-comment
kind: action
thing: legal-comment
verb: domain
title: Sync a comment with Word or Google Docs
feature: feat.intake-documents.scope.open-in-word
who_may: [actor.editor-connector, timer.editor-idle]
started_from: [6add009cf14ba609d4f88640, timer.editor-idle]
started_by: []
touches: [legal-comment.l.document, legal-comment.l.request]
writes_fields: [legal-comment.f.text, legal-comment.f.author, legal-comment.f.origin, legal-comment.f.external-id, legal-comment.f.quote, legal-comment.f.status, legal-comment.f.replies, legal-comment.f.mentions, legal-comment.f.assignee, legal-comment.f.removed]
writes_history: [kind.legal-activity-ev.event]
edits_kinds: [kind.legal-comment-origin]
reads: [legal-document]
status: draft
old_ids: []
---

# Sync a comment with Word or Google Docs

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-comment-sync-comment.md](../../answers/legal-comment-sync-comment.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Built for SharePoint/Word; Google Docs is owed (see §2's own rule on that). Both directions of
WD-3. When a native comment is added, replied to, resolved or deleted in Word, this creates or
updates the matching `legal_comment` thread in Clavia, tagged with where it came from, at the
next sync, which runs every minute; the file does not have to be idle first (its new text still
waits for legal-document.reclaim-as-version's 10-minute idle window). When a comment is added, replied to,
resolved or deleted in Clavia on a document that has a live editor session, the same change is
written into the native file as a Word comment, by the same person, but held back while Word still
has unsaved changes open, so a push is never lost to a save Word has not made yet.
**This page's own rules said "within a minute" until q.legal-comment-sync-timing-matches-the-code
settled it otherwise on 2026-11-01; LB-422 brought the pull direction back to about a minute on
2026-11-03 (dec.2026-11-03.word-comments-come-back-at-the-next-sync).**

## 2. Rules

#### legal-comment.sync-comment.r.a-native-comment-becomes-a-thread · A native comment becomes a Clavia thread, tagged where it came from, at the next sync
**When** a comment is added in Word on a document with a live editor session, **the system shall** create a `legal_comment` thread anchored on the same words, tagged `in-word`, carrying the native comment's own id so a later reply or resolve finds the same thread, at the next sync — within a minute or two, without waiting for the file to go idle.

```rule
id: legal-comment.sync-comment.r.a-native-comment-becomes-a-thread
ears: event
uses: [legal-comment.f.origin, legal-comment.f.external-id, legal-comment.f.quote]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-03.word-comments-come-back-at-the-next-sync
questions: []
examples: [legal-comment.sync-comment.x.a-native-comment-becomes-a-thread]
proofs: []
sources:
  - pm:request-2026-11-03-word-comment-sync-speed.md "The comments sync between word and app takes a lot of time"
```

#### legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one · A Clavia comment on a document with a live session becomes a native one, held while Word has unsaved changes
**When** a comment is added in Clavia on a document that has a live editor session, **the system shall** write the same words as a Word comment on the same text, by the same person, and **shall** hold the push back while Word still has unsaved changes open, sending it once Word has none, rather than promise it lands within a minute regardless.

```rule
id: legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one
ears: event
uses: [legal-comment.f.text, legal-comment.f.author, legal-comment.f.quote]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-01.sync-timing-matches-the-code
questions: []
examples: [legal-comment.sync-comment.x.a-clavia-comment-becomes-a-native-one]
proofs: []
sources:
  - pm:answers.md "and push waits while Word has unsaved changes"
```

#### legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways · A reply, a resolve or a delete on either side reaches the other, on each direction's own timing
**When** somebody replies, resolves, reopens or deletes a synced thread on either side, **the system shall** carry that same change to the other side — the pull direction at the next sync, within a minute or two, the push direction once Word has no unsaved changes left open — so the two never disagree about whether a thread is open, replied, resolved or gone, even though neither direction is promised within a fixed minute. While somebody has the document open in Word, SharePoint refuses Clavia's write, so a change made in Clavia does not reach Word until everyone has closed it, and a resolve says so on screen (legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait). With the Clavia pane open in Word, the change crosses in seconds instead (legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds).

```rule
id: legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways
ears: event
uses: [legal-comment.f.status, legal-comment.f.replies, legal-comment.f.removed]
cases: [same-time]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved, legal-comment.s.removed]
status: decided
decision: dec.2026-11-03.word-comments-come-back-at-the-next-sync
questions: []
examples: [legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia]
proofs: []
sources:
  - pm:request-2026-11-03-word-comment-sync-speed.md "The comments sync between word and app takes a lot of time"
  - pm:answers.md "and push waits while Word has unsaved changes"
```

#### legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait · A resolve in Clavia while the document is open in Word says Word shows it once everyone has closed it
**When** somebody resolves a thread in Clavia's comments pane on a document that is open in Word, **the system shall** say "Resolved in Clavia. Word will show it after everyone has closed the document. To see it in Word now, resolve it in Word." in place of "Thread resolved.", because SharePoint refuses Clavia's write while Word holds the file and `Legal Document | SharePoint` does not save it until the file is released, which can be up to an hour after Word is closed. "Open in Word" is the document's live editor session, the same test that draws the "Editing in Word since … by …" band, and the thread must be on the version the Word file holds (`editorFile.version`, else the newest), since a thread on another version is not in the file; otherwise the pane says "Thread resolved." as before. Changes made in Word keep coming back to Clavia within a minute or two.

```rule
id: legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait
ears: event
uses: [legal-comment.f.status, legal-document.f.editor-file]
cases: [same-time]
states: [legal-comment.s.resolved]
status: decided
decision: dec.2026-11-05.a-resolve-while-open-in-word-says-close-and-wait
questions: [q.legal-comment-a-resolve-while-open-in-word]
examples: [legal-comment.sync-comment.x.a-resolve-while-open-in-word-says-close-and-wait]
proofs: []
sources:
  - pm:answers.md "Close-and-wait, made clear on screen (small UI change)"
  - pm:answers.md "Resolved in Clavia. Word will show it after everyone has closed the document. To see it in Word now, resolve it in Word."
```

#### legal-comment.sync-comment.r.a-reopen-while-open-in-word · What a reopen in Clavia says while the document is open in Word
**When** somebody reopens a thread in Clavia's comments pane on a document that is open in Word, **the system shall** say that the thread is open again in Clavia, that Word shows it once everyone has closed the document, and offer to open it in Word now. The same lock holds the reopen back from Word until everyone has closed it. Today the pane still says "Thread reopened.", and that is what changes (LB-661).

```rule
id: legal-comment.sync-comment.r.a-reopen-while-open-in-word
ears: event
uses: [legal-comment.f.status, legal-document.f.editor-file]
cases: [same-time]
states: [legal-comment.s.open]
status: decided
decision: dec.2026-11-19.a-reopen-while-open-in-word-says-word-waits
questions: [q.legal-comment-a-reopen-while-open-in-word]
examples: [legal-comment.sync-comment.x.a-reopen-while-open-in-word]
proofs: []
sources:
  - pm:answers.md "Close-and-wait, made clear on screen (small UI change)"
  - pm:answers.md "yes: say it is open again in Clavia, that Word shows it once everyone has closed the document, and offer to open it in Word now"
```

#### legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds · With the Clavia pane open in Word, comment changes cross in seconds both ways
**While** a request's document is open in Word with the Clavia pane open and in view, **the system shall** every 2 seconds compare Word's comments with Clavia's threads, and **shall** carry a resolve, a reopen, a reply, a new comment or a delete made on either side to the other within seconds, in place of the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways: a change made in Word goes to Clavia with Word's file, and a change made in Clavia is made in the open document by the pane. A new Clavia comment goes on the words it quotes, at the same occurrence; one whose words Word no longer has waits for the next round. **While** the pane is closed or hidden, the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways stands.

```rule
id: legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds
ears: state
uses: [legal-comment.f.status, legal-comment.f.replies, legal-comment.f.removed, legal-comment.f.quote, legal-document.f.editor-file]
cases: [same-time]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved, legal-comment.s.removed]
status: decided
decision: dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open
questions: []
examples: [legal-comment.sync-comment.x.with-the-pane-open-a-reply-reaches-word-in-seconds]
proofs: []
sources:
  - pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md "these sync time is still very high make it less than 10 s"
  - fe:word/live/loop.ts "const res = await call({ op: 'comments', documentId, word, ...ofVersion() })"
  - fe:word/live/loop.ts "if (commentsSignature(word) !== sentComments) {"
```

The pane asks `Legal Document | Word Add-in` (`WORD_ADDIN_SYNC`, op `comments`) which changes Word
lacks and makes them with Office.js (WordApi 1.4; a Word without it keeps the old timing). Word
writes them under the name of whoever has Word open, so a Clavia comment or reply shows there under
that name with "<name>: " in front of its words; the PM accepted that on 2026-11-10
(dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name). Clavia keeps the true
author. legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait keeps its
words; dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open says why.

#### legal-comment.sync-comment.r.a-versions-word-file-carries-that-versions-threads · A version's working Word file carries that version's threads, both ways
**When** a comment is added in a version's own working Word file, once every version is editable, **the system shall** make its thread on that version; **and when** a thread is added, replied to, resolved, reopened or deleted in Clavia on a version, **the system shall** carry it into that version's working Word file alone, never into another version's, on the timing of legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways. Not built yet: a document's one Word file today is made from its newest version.

```rule
id: legal-comment.sync-comment.r.a-versions-word-file-carries-that-versions-threads
ears: event
uses: [legal-comment.f.version, legal-comment.f.external-id]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.sync-comment.x.a-comment-in-v1s-word-file]
proofs: []
sources:
  - pm:answers.md "each version opens as its own working Word file, and edits come back into that version"
  - pm:answers.md "a thread stays on its version, on its words"
```

#### legal-comment.sync-comment.r.no-clavia-account-is-tagged-external · A commenter with no Clavia account is stored by name and email and marked external, and shown by name alone
**When** a native comment syncs in from somebody who has no Clavia account, **the system shall** store their name and email on the thread and mark its author external on the record, and legal-comment.r.origin-does-not-change-who-may-read-it already settles that the mark changes nothing about who may read it. **The comments pane shall** show such a commenter by their name alone: no External tag, and no position or designation in brackets after the name, as Word often writes it ("Priya Nair (Customer Counsel)" reads "Priya Nair"). Changed 2026-11-03 at the PM's ask (LB-423); before that the pane drew an External tag.

```rule
id: legal-comment.sync-comment.r.no-clavia-account-is-tagged-external
ears: event
uses: [legal-comment.f.origin, legal-comment.f.author]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.a-counterparty-comment-is-tagged-external]
proofs: []
sources:
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
  - pm:answers.md "legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned still decides who may read it, mention by mention, with no special case for a comment that arrived with no Clavia account behind it"
  - pm:request-2026-11-03-lb-423-comment-tags.md "Remove external tag as well as the position / designation of commentators"
```

#### legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name · A Word author with no email match may still be matched by an exact, unambiguous full name
**When** a Word comment's author has no email that matches exactly one app user (a platform user of the app; since dec.2026-11-02.no-member-records no member record is read), **the system shall** also try their full name, and **shall** treat it as that user only when exactly one app user shares that exact full name, so a name shared by two or more app users, or matching nobody, still falls back to external.

```rule
id: legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name
ears: event
uses: [legal-comment.f.author]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-01.word-author-exact-name-matching-allowed
questions: []
examples: [legal-comment.sync-comment.x.a-word-author-matches-by-unique-name, legal-comment.sync-comment.x.a-word-author-with-a-shared-name-stays-external]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "name, trimmed, inner spaces collapsed and in any case, when exactly one app user has that full name"
  - pm:answers.md "allow exact unique-name matching too, widening matching to full name when it is unambiguous"
```

**What the matcher compares against, since LB-506 (2026-11-14).** The people are the platform users a
search by name finds (`Legal Intake | Add Note`'s search) and the request's own people; the 2026-11-02
search by email and name under the app's id found nobody inside a run. See
legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user and
legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches.

**What the matcher compared against, from 2026-11-02 to LB-506.** `Legal Document | Word Comments` version 23's
`memberOf` reads the app's platform users in one lookup, not member records
(dec.2026-11-02.no-member-records), and matches by email first, then by the full name (trimmed, inner
spaces collapsed, any case) when exactly one app user has it; never by a first name or initials
(`be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "initials; a name two or more app users share, or nobody has, or an empty name: external."`).
A matched author is stored as that platform user's id, name and email. The file's `@mention` matcher,
which also takes a first name only one app user has, reads the same users.

#### legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user · A Word author who is an app user is stored as that user, not as an outside person
**When** a Word comment or a reply to one is read in, **the system shall** store its author as the app user they are, by that user's platform id, name and email, and not mark them external, whenever legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name's tests pick out exactly one person: an email the file gives for them that exactly one of them has, else an exact full name exactly one of them has. The people compared are the platform users a search by name finds and the request's own people (its submitter, deal team and assignee), so the request's people are found even when the search answers nothing. An email two of them share, a deleted user, a first name and initials match nobody, and the author stays external by name and email. An email the file gives that matches nobody also ends the matching there, without the name being tried, settled by the PM on 2026-11-23 (legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name under dec.2026-11-23.an-unknown-word-email-keeps-the-author-outside) — so the full-name route is reached only when the file gives no email at all. Asked on LB-506; before it, every Word author read since 2026-11-02 was stored external (f.2026-11-14-word-comment-people-matched-nobody).

```rule
id: legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user
ears: event
uses: [legal-comment.f.author, legal-comment.f.replies]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-14.word-people-are-app-users
questions: []
examples: [legal-comment.sync-comment.x.a-word-author-on-the-request-is-that-user]
proofs: [proof.a-word-author-who-is-an-app-user-is-that-user]
sources:
  - pm:answers.md "no marking , yes"
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "the request's own people (its submitter, deal team and assignee"
```

#### legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name · A Word author whose email no app user has stays an outside author, and their name is not tried
**When** a Word comment's author comes with an email that no app user has, **the system shall** keep the author external by the name and email the file gives, **and shall not** try their full name. The exact-name match stays for the case it was written for — a file that gives no email at all — and loses only this second way in. This narrows dec.2026-11-01.word-author-exact-name-matching-allowed, whose "matches no app user" wording also let an outside person who shares an app user's full name, writing from their own address, be stored as that user, with that user then able to edit and delete the comment. The step prepared for LB-506 already behaves this way (`ours`, not yet deployed), so what is owed is the deploy, not new work.

```rule
id: legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name
ears: event
uses: [legal-comment.f.author]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-23.an-unknown-word-email-keeps-the-author-outside
questions: [q.legal-comment-word-author-unknown-email]
examples: [legal-comment.sync-comment.x.an-outsider-sharing-a-name-stays-external]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "an email the file gives that no app user or two of them have picks out nobody"
```

#### legal-comment.sync-comment.r.a-thread-stored-external-is-rematched-on-the-next-read · A thread stored with outside people before LB-506 is matched again on its next read, open
**When** a Word file is read again that carries a thread stored before LB-506 with an external author or no Word mentions, **the system shall** store the app users its author, reply authors and @mentions now match, adding mentions and taking none out, if the PM answers q.legal-comment-word-rematch-stored-threads that way; it is open. Threads read since 2026-11-02 are stored with external authors and no Word mentions. Whether the next read of their file changes the stored author and reply authors, and adds mentions (never taking one out), is a one-way door on stored data and on who may read those threads. The step prepared for LB-506 can do it but ships with it off (`REMATCH_STORED = false`); until answered, a stored thread keeps what it was stored with, as before.

```rule
id: legal-comment.sync-comment.r.a-thread-stored-external-is-rematched-on-the-next-read
ears: event
uses: [legal-comment.f.author, legal-comment.f.replies, legal-comment.f.mentions]
cases: [outside]
states: []
status: unknown
questions: [q.legal-comment-word-rematch-stored-threads]
examples: [legal-comment.sync-comment.x.a-thread-stored-external-is-put-right]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "boolean REMATCH_STORED = false"
```

#### legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches · A Word @mention names the app user it picks out, and nobody when it is unsure
**When** a Word comment names someone with @, **the system shall** add that person to the thread's mentions, which is what lets someone outside legal read it, only when it picks out exactly one app user: when Word's mention picker links an email to the name, by that email alone, when exactly one of them has it, and nobody otherwise (the name is not tried); with no email, by the name, trimmed, inner spaces of any kind collapsed and in any case, when exactly one of them has that full name; else, for a one-word typed "@First", when exactly one of the request's own people (its submitter, deal team and assignee) has that first name. A first name alone is never matched against anyone outside the request, and a two-word name is never matched by its first word. An email or a name two people share, an email nobody has, and a deleted user name nobody, and the words stay as typed. A person a mention names still reads the thread only if they may read the request (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned).

```rule
id: legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches
ears: event
uses: [legal-comment.f.mentions]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-14.word-people-are-app-users
questions: []
examples: [legal-comment.sync-comment.x.a-word-mention-of-a-deal-team-member, legal-comment.sync-comment.x.a-word-mention-of-a-shared-name-names-nobody]
proofs: [proof.a-word-mention-reaches-the-person-it-names, proof.a-word-mention-with-an-unknown-email-names-nobody]
sources:
  - pm:answers.md "no marking , yes"
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "a first name alone is never matched against anyone outside the request"
```

**Word tags of people off the deal team (Vinay Khatri's request of 2026-11-14,
`prd-work/pm/request-2026-11-14-word-tags-and-deal-team.md`).** In Phase 1 comments are written in Word only,
so the composer's "Add to the deal team?" step (legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them)
is never reached. The five rules below carry the same PM answer to a tag made in Word. The PM, Apoorva Ankit, answered
five of their questions on 2026-11-14 (in chat, relayed by Vinay Khatri): keep the tag and ask for the person to be added,
Dismiss hides the prompt, legal admins and the request's assignee are asked, the add is to the whole request, and the
person is told in the app and by email. On 2026-11-15 Vinay Khatri, the intake owner, answered that a tag of another
lawyer counts like anyone else's (`prd-work/pm/request-2026-11-15-word-tag-lawyers.md`), so the `LIST_TAGS_OF_LEGAL = false`
assumption in Word Comments goes. Still open: whether the email may quote the comment, and whether the prompt may go live
now the Word people fix is live on orbit UAT.

#### legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them · A Word tag of someone off the deal team asks legal admins and the assignee, on the thread, to add them, open
**When** a Word comment read in tags an app user who is not the person who asked, the assignee or a stakeholder of the request (matched by user id, or by email for a stakeholder saved by email only, as the Deal Team tab draws it), **the system shall** keep the mention (never drop it), list that person on the thread for legal (`word.mentionsOutside`, worked out again on every read of the file), and show legal admins and the request's assignee, on that thread in the request's Comments tab and as a count on the tab, "Tagged in Word: <name> is not on the deal team, so they cannot read this thread yet." with **Add to deal team** and **Dismiss**. The PM answered keep the tag (pm:answers.md "Do not drop tha tag ask the user to add them"), who is asked (pm:answers.md "Lawyer admin and assignee") and the add (pm:answers.md "Yes on the whole request"). Whoever the tagged person is, their role does not matter: a lawyer who is not the assignee and not on the deal team is listed like anyone else, since the deal team can hold a lawyer apart from the assignee (pm:answers.md "deal team can have a lawyer apart from assignee", Vinay Khatri, 2026-11-15, under dec.2026-11-15.word-tag-of-a-lawyer-is-listed). People part way through: a thread already stored that tags a lawyer off the deal team is not changed when the switch flips; its list is worked out again on the next read of its file, and the prompt shows from then on. It stays open on q.legal-comment-word-tag-before-word-people-proven: the Word people fix it waits on is live on orbit UAT, and the PM has not yet confirmed that this is enough. Add to deal team makes the same Change Deal Team add as the Deal Team tab, so the person becomes a stakeholder on the whole request; once the person is on it the prompt goes at once and the thread reaches them as any thread that tags them does. A failed add says who and why, and anyone added before it stays added. Until added, the gated read refuses them the thread, as today. The PM's answer for a comment written in the app: pm:answers.md "When a doc comment tags someone outside the deal team, should legal be asked to add them to the deal team first, as with notes? >> yes".

```rule
id: legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them
ears: event
uses: [legal-comment.f.mentions]
cases: [outside]
states: []
status: unknown
decision: dec.2026-11-15.word-tag-of-a-lawyer-is-listed
questions: [q.legal-comment-word-tag-before-word-people-proven]
examples: [legal-comment.sync-comment.x.a-word-tag-off-the-deal-team-is-added-from-the-thread, legal-comment.sync-comment.x.a-word-tag-of-a-lawyer-off-the-deal-team-is-listed]
proofs: [proof.a-word-tag-of-a-lawyer-off-the-deal-team-asks-legal-to-add-them, proof.a-word-tag-of-the-requester-or-assignee-asks-nothing]
sources:
  - pm:answers.md "When a doc comment tags someone outside the deal team, should legal be asked to add them to the deal team first, as with notes? >> yes"
  - pm:answers.md "Do not drop tha tag ask the user to add them"
  - pm:answers.md "Lawyer admin and assignee"
  - pm:answers.md "Yes on the whole request"
  - pm:answers.md "deal team can have a lawyer apart from assignee"
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "the request's deal team as the"
  - fe:clavia/intake/wordTagPrompt.tsx "Add to deal team"
```

#### legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team · Only legal admins and the assignee are asked about who a Word tag left off the deal team
**When** someone reads a request's comments, **the system shall** draw the "Tagged in Word" prompt and its count only for a legal admin (read per legal-request.r.a-person-is-one-team-and-one-role, so no Non-Legal Admin is asked; the earlier reading "an Admin role, or the Legal team's Admin" let any Admin role through) and for the request's assignee, who is legal; another lawyer sees the thread as it is, with no prompt and no count, and someone outside legal is given no list of who a Word tag left off the deal team at all. The PM: pm:answers.md "Lawyer admin and assignee". The gated comments read and Get Request (its comments, with `includeComments`) take `word.mentionsOutside` off every thread they give a reader outside legal, and the app draws the prompt once the session's roles are in. The mention itself is drawn as today (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned).

```rule
id: legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team
ears: event
uses: [legal-comment.f.mentions]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-14.word-tag-prompt-legal-admins-and-assignee
questions: []
examples: [legal-comment.sync-comment.x.a-word-tag-prompt-is-legals-only]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_32.json "w.remove('mentionsOutside')"
  - be:docs/automations/exports/6adca357a9322f77ca4a339d_9.UAT.json "k != 'mentionsOutside'"
  - pm:answers.md "Lawyer admin and assignee"
  - fe:data/members.ts "export function asksAboutWordTags("
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

Today `asksAboutWordTags` reads the session's roles and teams against ids held in the code, any Admin role among them; until it reads the side and level roles from the settings row's `legalAccess` it does not meet this rule, a gap.

#### legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention · Dismiss hides the Word tag prompt and keeps the mention
**When** a legal admin or the assignee presses Dismiss on a thread's "Tagged in Word" prompt, **the system shall** hide the prompt for that reader in that browser, and keep the mention stored, so the person still cannot read the thread until someone adds them to the deal team. The PM: pm:answers.md "Dismiss hides the prompt". Nothing is written. Another reader who is asked still sees the prompt.

```rule
id: legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention
ears: event
uses: [legal-comment.f.mentions]
cases: [outside]
states: []
status: decided
decision: dec.2026-11-14.word-tag-dismiss-hides-the-prompt
questions: []
examples: [legal-comment.sync-comment.x.a-dismissed-word-tag-prompt]
proofs: []
sources:
  - fe:clavia/intake/wordTagPrompt.tsx "Dismiss: hides the prompt for this reader (by user id), in this browser"
  - pm:answers.md "Dismiss hides the prompt"
```

#### legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told · The person a Word tag names is told, open
**When** a Word comment read in tags an app user who may read it, **the system shall** tell that person they were tagged, in the app and by email (pm:answers.md "In the app and email"). It is not built in this slice: the notice is built separately. It stays open on q.legal-comment-word-tag-email-quotes-the-comment, whether the email may quote the comment's words. Today nobody is told: the thread only shows in their Messages list (legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags). The PM's answer for a tag in a note, pm:answers.md "the name is stored, and the person named is told", has no notification behind it yet (owed with LB-42).

```rule
id: legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told
ears: event
uses: [legal-comment.f.mentions]
cases: [outside]
states: []
status: unknown
questions: [q.legal-comment-word-tag-email-quotes-the-comment]
examples: [legal-comment.sync-comment.x.a-word-tag-tells-the-person]
proofs: []
sources:
  - pm:answers.md "the name is stored, and the person named is told"
  - pm:answers.md "In the app and email"
```

#### legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows · A Word mention is drawn as the words Word shows for it, open
**When** a thread read from Word names someone with @, **the system shall** keep, with the mention, the words Word shows for it (a typed "@Riya" matched to Riya Sen, or the name Word's picker wrote), and draw those words as the name in the Comments tab and in the person's Messages list, if the PM answers q.legal-comment-word-mention-drawn-as-written that way; it is open. Before, only "@" and the stored full name were drawn as a name, so "@Riya" stayed plain words.

```rule
id: legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows
ears: event
uses: [legal-comment.f.mentions]
cases: [outside]
states: []
status: unknown
questions: [q.legal-comment-word-mention-drawn-as-written]
examples: [legal-comment.sync-comment.x.a-typed-word-mention-is-drawn-as-a-name]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "'said': m.group(0)"
  - fe:clavia/intake/mentions.ts "Word shows for it (`said`"
```

#### legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread · Deleting the commented text in the editor keeps the thread, marked
**When** the words a synced thread is anchored on are deleted inside the editor, **the system shall** keep the thread and mark it "text removed", still quoting what it was on, rather than drop the thread or leave it silently unanchored.

```rule
id: legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread
ears: event
uses: [legal-comment.f.quote]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.commented-text-removed-in-the-editor]
proofs: []
sources:
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes · A connector token expiring pauses the sync and queues what happens meanwhile
**When** the workspace's SharePoint connection sign-in expires (Word sync signs in through that one connection for every document, legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection), **the system shall** stop syncing every paused version and show "Word sync paused" on its document row, and **shall** carry over every comment made on either side while it was paused once legal-document.reconnect-editor runs (Check again, after a legal admin renews the connection in the platform).

```rule
id: legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes
ears: event
uses: [legal-document.f.editor-file]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.comment-word-sync-in-full
questions: []
examples: [legal-comment.sync-comment.x.token-expiry-pauses-sync]
proofs: []
sources:
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

## 3. Examples

```example
id: legal-comment.sync-comment.x.a-native-comment-becomes-a-thread
rules: [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread]
case: n/a: an always-true rule, not a case
states: []
given:
  - the Northwind NDA is open in Word, inside RQ-1052's folder
when: Roger's own lawyer, who has a Clavia seat, selects the fee clause in Word and leaves a comment
then:
  - a legal_comment thread appears in Clavia's panel at the next sync, within a minute or two, quoting the fee clause
  - it is tagged "in Word", and its external-id matches the comment's own id in the .docx
proof: none
```

```example
id: legal-comment.sync-comment.x.a-clavia-comment-becomes-a-native-one
rules: [legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana has the Northwind NDA open in Word; the same document is also open in Clavia's own pane
when: Ana selects the same fee clause in Clavia and leaves a comment there instead
then:
  - a Word comment appears on the same text once Word has no unsaved changes left open, under Ana's own name
proof: none
```

```example
id: legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia
rules: [legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways]
case: same-time
states: [legal-comment.s.resolved]
given:
  - a synced thread is open on both sides
when: somebody marks the Word comment resolved
then:
  - the Clavia thread moves to Resolved at the next sync, within a minute or two, and its Open/Replied/Resolved counts update
  - read back: reopening the comments panel afterward shows the thread under Resolved, with the same text and replies it had before
proof: none
```

```example
id: legal-comment.sync-comment.x.a-resolve-while-open-in-word-says-close-and-wait
rules: [legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait]
case: same-time
states: [legal-comment.s.resolved]
given:
  - Ana has the Northwind NDA open in Word, and its row says "Editing in Word since … by Ana"
  - Roger has the same document's comments pane open in Clavia, with an open thread on the fee clause
when: Roger resolves the thread in Clavia
then:
  - the thread moves to Resolved in Clavia at once
  - the toast says "Resolved in Clavia. Word will show it after everyone has closed the document. To see it in Word now, resolve it in Word."
  - with nobody's session open in Word, or on a thread of an older version than the one in the Word file, the same resolve says "Thread resolved."
  - read back: after everyone has closed the document and SharePoint releases the file, the Word comment shows as resolved
proof: none
```

```example
id: legal-comment.sync-comment.x.a-reopen-while-open-in-word
rules: [legal-comment.sync-comment.r.a-reopen-while-open-in-word]
case: same-time
states: [legal-comment.s.open]
given:
  - Ana has the Northwind NDA open in Word, and a thread on the fee clause is resolved on both sides
when: Roger reopens the thread in Clavia
then:
  - the thread is open again in Clavia at once, and the toast says it is reopened in Clavia, that Word will show it once everyone has closed the document, and offers to open it in Word now, under q.legal-comment-a-reopen-while-open-in-word answered on 2026-11-19
  - read back: after everyone has closed the document and SharePoint releases the file, the Word comment is no longer marked done
proof: none
```

```example
id: legal-comment.sync-comment.x.a-counterparty-comment-is-tagged-external
rules: [legal-comment.sync-comment.r.no-clavia-account-is-tagged-external]
case: outside
states: []
given:
  - the Northwind NDA is shared as a Google Doc with the counterparty's own lawyer, who has no Clavia seat
when: that lawyer leaves a comment in the Google Doc
then:
  - the thread syncs into Clavia's panel under their name alone, with no External tag and no position after the name; their email is kept on the record
  - who may read it is unchanged by the external mark — legal-comment.r.origin-does-not-change-who-may-read-it still decides that on the mention list alone
  - read back: reopening the comments panel afterward still shows the thread under the counterparty lawyer's name, untagged, and the stored author still carries their email and the external mark
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-author-matches-by-unique-name
rules: [legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name]
case: outside
states: []
given:
  - a Word comment's author shows as "Ana Flores" with no email, and exactly one app user is named Ana Flores
when: the file syncs in
then:
  - the comment's author is stored as that app user, by name, not as External
  - read back: reopening the thread in Clavia shows it authored by Ana Flores, the app user
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-author-with-a-shared-name-stays-external
rules: [legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name]
case: outside
states: []
given:
  - a Word comment's author shows as "Sam Patel" with no email, and two app users are named Sam Patel
when: the file syncs in
then:
  - the comment's author is stored as External, by name alone, since the name does not pick out one app user
  - read back: reopening the thread in Clavia shows it under the name Sam Patel, untagged, and the stored author is marked external, naming nobody's account
proof: none
```

```example
id: legal-comment.sync-comment.x.commented-text-removed-in-the-editor
rules: [legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread]
case: outside
states: []
given:
  - a synced thread quotes a sentence in the fee clause
when: somebody deletes that sentence while editing in Word
then:
  - the thread is kept, marked "text removed", and still shows the words it was on
  - it is not deleted and not silently reattached to different words
  - read back: reopening the comments panel afterward still shows the thread, marked "text removed" and quoting the sentence that is no longer in the document
proof: none
```

```example
id: legal-comment.sync-comment.x.token-expiry-pauses-sync
rules: [legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes]
case: outside
states: []
given:
  - the workspace's SharePoint connection sign-in has expired
when: Ana adds a comment in Word, and separately Roger adds one in Clavia
then:
  - neither comment reaches the other side yet; the document row shows "Word sync paused"
  - once legal-document.reconnect-editor runs, both comments sync across in whichever order they were made
  - read back: reopening the comments panel after reconnecting shows both Ana's and Roger's comments, on both sides
proof: none
```

```example
id: legal-comment.sync-comment.x.with-the-pane-open-a-reply-reaches-word-in-seconds
rules: [legal-comment.sync-comment.r.with-the-clavia-pane-open-comment-changes-reach-word-in-seconds]
case: same-time
states: [legal-comment.s.replied, legal-comment.s.resolved]
given:
  - Roger has RQ-1750's Northwind NDA open in Word for the web, with the Clavia pane open
  - the counterparty's comment on "injunctive relief without posting a bond" is a thread in Clavia and a comment in Word
when: Ana replies "Fees are out." and resolves the thread in Clavia's comments pane; later Roger reopens the comment in Word
then:
  - within seconds Word shows the comment resolved, with a reply "Ana Ortiz: Fees are out." under Roger's name
  - within seconds of Roger's reopen, Clavia's pane shows the thread open again
  - read back: Roger closes the pane; a reply Ana makes after that reaches Word on the old timing, not in seconds
proof: none
```

```example
id: legal-comment.sync-comment.x.a-comment-in-v1s-word-file
rules: [legal-comment.sync-comment.r.a-versions-word-file-carries-that-versions-threads]
case: n/a: the main path, not a case
states: []
given:
  - the Northwind NDA has v1 and v3, both added after every version became editable; Roger has v1 open in Word
when: Roger adds a Word comment "Check this term" on v1's term clause
then:
  - at the next sync a thread "Check this term" by Roger is on v1, on the term clause
  - v3's working Word file, and v3's comments pane, do not show it
  - read back: after a reload the comments pane on v1 lists Roger's thread, and the pane on v3 does not
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-author-on-the-request-is-that-user
rules: [legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user]
case: outside
states: []
given:
  - Riya Sen asked for the request, and her Word comment "Please check the term" is in the .docx she uploads, under her name with her work email in the file's people list
when: the file is added to the request and its comments are read in
then:
  - the thread is stored with Riya Sen's platform user id, name and email as its author, and is not marked external
  - read back: reopening the comments pane shows the thread under Riya Sen, and she may edit or delete it as her own
proof: none
```

```example
id: legal-comment.sync-comment.x.a-thread-stored-external-is-put-right
rules: [legal-comment.sync-comment.r.a-thread-stored-external-is-rematched-on-the-next-read]
case: outside
states: []
given:
  - a thread read from Word on 2026-11-05 is stored with its author "Vinay Khatri" marked external, and exactly one app user is named Vinay Khatri
when: the document's Word file is read again with the thread still in it
then:
  - the thread's author becomes that app user, with their id, name and email
  - read back: the stored author carries the user id and no external mark
proof: none
```

```example
id: legal-comment.sync-comment.x.an-outsider-sharing-a-name-stays-external
rules: [legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name]
case: outside
states: []
given:
  - an outside lawyer named Vinay Khatri writes a Word comment from vinay@northwind-legal.com, an email no app user has, and exactly one app user is named Vinay Khatri
when: the file's comments are read in
then:
  - the thread's author is stored external, as Vinay Khatri with vinay@northwind-legal.com, and carries no user id
  - read back: reopening the comments pane shows the thread under Vinay Khatri, and the app user Vinay Khatri is not offered Edit or Delete on it
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-mention-of-a-deal-team-member
rules: [legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches]
case: outside
states: []
given:
  - Tom Hale is on the request's deal team and is not legal; a counterparty's Word comment says "@Tom, can you confirm?" typed with no picker, and no one else on the request is called Tom
when: the file's comments are read in
then:
  - the thread's mentions hold Tom Hale's user id and name
  - read back: signed in as Tom Hale, the request's comments pane lists that thread
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-mention-of-a-shared-name-names-nobody
rules: [legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches]
case: outside
states: []
given:
  - two app users are named Sam Patel; a Word comment says "@Sam Patel to review" with no email behind the name
when: the file's comments are read in
then:
  - the thread's mentions name nobody, and the words stay as typed
  - read back: signed in as either Sam Patel, if they are not legal, the comments pane does not list that thread
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-tag-off-the-deal-team-is-added-from-the-thread
rules: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them]
case: outside
states: []
given:
  - Priya asked for the request and Ana is its assignee; Tom Grey is an app user on neither the request nor its deal team
  - in the request's Word file Ana writes "Please confirm the cap, @Tom Grey" with Word's mention picker
when: the file's comments are read in, and Ana opens the request's Comments tab and presses Add to deal team on the thread
then:
  - before the press the thread shows "Tagged in Word: Tom Grey is not on the deal team, so they cannot read this thread yet." and the Comments tab shows 1
  - after it Tom Grey is a stakeholder on the Deal Team tab, the prompt and the count are gone, and the toast says "Tom Grey added to the deal team."
  - read back: signed in as Tom Grey, the thread is in the request's Messages list with "@Tom Grey" drawn as a name
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-tag-of-a-lawyer-off-the-deal-team-is-listed
rules: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them]
case: outside
states: []
given:
  - Priya asked for the request and Ana is its assignee; Mia is a lawyer (the Legal access role) on neither the request nor its deal team
  - in the request's Word file Ana writes "Mia, can you take the indemnity?, @Mia" with Word's mention picker
when: the file's comments are read in, and Lena, a legal admin, opens the request's Comments tab and presses Add to deal team on the thread
then:
  - before the press the thread shows "Tagged in Word: Mia is not on the deal team, so they cannot read this thread yet." and the Comments tab shows 1
  - after it Mia is a stakeholder on the Deal Team tab, and the prompt and the count are gone
  - read back: the thread still names Mia as a mention
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-tag-prompt-is-legals-only
rules: [legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team]
case: outside
states: []
given:
  - the thread of legal-comment.sync-comment.x.a-word-tag-off-the-deal-team-is-added-from-the-thread also tags Priya, before Tom Grey is added
  - Lena is a legal admin; Mia is legal but neither an admin nor the assignee
when: Priya, Mia, Lena and Ana each open the request
then:
  - Priya's Messages list shows the thread with no "Tagged in Word" prompt
  - Mia's Comments tab shows the thread with no prompt and no count
  - Lena and Ana each see the prompt and the count 1
  - read back: the comments read Priya is given carries no list of people off the deal team
proof: none
```

```example
id: legal-comment.sync-comment.x.a-dismissed-word-tag-prompt
rules: [legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention]
case: outside
states: []
given:
  - the thread of legal-comment.sync-comment.x.a-word-tag-off-the-deal-team-is-added-from-the-thread, before Tom Grey is added
when: Ana presses Dismiss on its prompt
then:
  - the prompt and the Comments tab's count go for Ana; Lena, a legal admin, still sees them
  - read back: the thread still names Tom Grey as a mention, and signed in as Tom Grey the request is not found
proof: none
```

```example
id: legal-comment.sync-comment.x.a-word-tag-tells-the-person
rules: [legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told]
case: outside
states: []
given:
  - Priya is the person who asked; Ana writes "@Priya can you confirm the dates?" in the Word file
when: the file's comments are read in
then:
  - Priya is told she was tagged, in the app and by email; whether the email quotes the comment waits on q.legal-comment-word-tag-email-quotes-the-comment
  - read back: the thread is in Priya's Messages list
proof: none
```

```example
id: legal-comment.sync-comment.x.a-typed-word-mention-is-drawn-as-a-name
rules: [legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows]
case: outside
states: []
given:
  - Riya Sen asked for the request; in its Word file Ana types "Agreed @Riya, ship it" without the mention picker
when: the file's comments are read in and Riya opens the request
then:
  - the thread names Riya Sen, and "@Riya" is drawn as a name in Riya's Messages list and in legal's Comments tab
  - read back: the stored mention is Riya Sen's user id and name, with "@Riya" as the words Word shows
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-comment.sync-comment~legal-comment.l.document | legal-comment.l.document | keep | the document is unaffected; only the comment thread is created or updated | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | decided | see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |
| legal-comment.sync-comment~legal-comment.l.request | legal-comment.l.request | keep | the request is unaffected | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | decided | see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |

## 5. People part way through
No queue or wait state of its own, but this action steps `kind.legal-comment-origin`, and two of
its values have an outside effect — a real comment is written into a real Word or Google file —
so each gets its own row.

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-comment.sync-comment~kind.legal-comment-origin.in-word | kind.legal-comment-origin.in-word | n/a: not a wait state | the commenter sees their own words land in Clavia's panel at the next sync, within a minute or two | n/a: see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread for what is written; there is no wait state for this step to leave anybody in | decided | see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |
| legal-comment.sync-comment~kind.legal-comment-origin.in-google | kind.legal-comment-origin.in-google | n/a: not a wait state | the same, for a Google Doc comment | n/a: see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread for what is written; there is no wait state for this step to leave anybody in | decided | see legal-comment.sync-comment.r.a-native-comment-becomes-a-thread |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-comment.sync-comment.k.same-time | same-time | legal-comment.sync-comment.x.a-resolve-in-word-resolves-it-in-clavia |
| legal-comment.sync-comment.k.copy | copy | n/a: syncing a comment never copies a document or a request; it creates or updates one legal_comment row |
| legal-comment.sync-comment.k.outside | outside | legal-comment.sync-comment.x.commented-text-removed-in-the-editor |
| legal-comment.sync-comment.k.who-may | who-may | n/a: decided by the developers in dec.2026-11-02.editor-sync-runs-for-the-timer-or-a-caller-who-may-act: `sync` runs for the editor timer (no signed-in person) or a signed-in lawyer or legal admin; `read` for the timer or whoever legal-document.add lets add a document to that request; `push` is unchanged and still runs under whoever replied |
| legal-comment.sync-comment.k.time | time | legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways |

## 7. Screen text that must match
None: this action is started by the editor connector, not a screen control. The comments panel's
own "in Word" / "in Google Docs" origin values are described on
[kinds-legal-comment-origin.md](../kinds-legal-comment-origin.md), not here. The pane draws no External tag
and no bracketed position after a commenter's name (LB-423, legal-comment.sync-comment.r.no-clavia-account-is-tagged-external).

## 8. Open questions
The depth and the external-visibility questions this feature raised are both answered, on
[legal-comment/00-about.md](00-about.md) and
[../decisions/dec.2026-10-31.comment-word-sync-in-full.md](../../decisions/dec.2026-10-31.comment-word-sync-in-full.md).
What a half-finished sync run leaves behind, and the exact shape of the "queued while paused"
list, are owed by the developers once there is code to read, the same way
`legal-comment.conflict.assignee-means-three-things` already treats other id-shaped details on
this record as a question for whoever builds it rather than a guess this book makes.

The four below were raised by Vinay Khatri's own audit of the live SharePoint/Word build against
this page's own rules, dated 2026-11-01
(`prd-work/pm/request-2026-11-01-word-sharepoint-sync-audit.md`).

```question
id: q.legal-comment-sync-timing-matches-the-code
blocks: [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread, legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one, legal-comment.sync-comment.r.reply-resolve-and-delete-sync-both-ways]
ask: This page's rules said a change reaches the other side "within a minute," both directions. The live code instead waits until the Word file has been idle 10 minutes before pulling it in — the same window legal-document.reclaim-as-version already uses — and holds Clavia-side pushes while Word still has unsaved changes open. Which timing should the book say?
options: [match the code: no "within a minute" promise — pull waits for the idle window, push waits for no unsaved changes (recommended); keep "within a minute" as the target, and treat the code's waits as a bug to close; leave it for devs]
recommended: match the code: no "within a minute" promise — pull waits for the idle window, push waits for no unsaved changes
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: match the code, pm:answers.md "match the code: no". The recommended option. See dec.2026-11-01.sync-timing-matches-the-code
```

```question
id: q.legal-comment-sharepoint-library-privacy
blocks: [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread]
ask: The shared .docx that backs Word sync holds every comment thread on it — including ones legal keeps to itself — and anyone with access to the SharePoint library can open the file and read them, appearing under the shared service account's name rather than the real author. Should the library be restricted to legal only, or should the file leave out threads a reader isn't meant to see?
options: [restrict the library to legal only; filter the file itself to only the threads the opener may read, mirroring legal-document.download.r.the-copy-holds-only-threads-the-person-may-read (recommended); both; accept the risk for now]
recommended: filter the file itself to only the threads the opener may read, mirroring legal-document.download.r.the-copy-holds-only-threads-the-person-may-read
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: accept the risk for now, pm:answers.md "accept the risk for now". Not the recommended option. See dec.2026-11-01.sharepoint-library-privacy-risk-accepted
```

```question
id: q.legal-comment-word-author-name-matching
blocks: [legal-comment.sync-comment.r.no-clavia-account-is-tagged-external]
ask: When a synced Word comment's author has no email match to a member, may it be matched by an exact full name that only one member shares, or should it stay email-only as today? The risk of name-matching: an outside person with the same name is stored as that member, who can then edit or delete words they didn't write.
options: [email only, as today (recommended); allow exact unique-name matching too, the same way the file's own @mention matcher already does for a different field]
recommended: email only, as today
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: allow exact unique-name matching too, pm:answers.md "allow exact unique-name matching too, widening matching to full name when it is unambiguous". Not the recommended option. See dec.2026-11-01.word-author-exact-name-matching-allowed, carried by legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name
```

```question
id: q.legal-document-editor-sync-who-may
blocks: [legal-comment.sync-comment.k.who-may]
ask: `f.editor-sync-who-may-has-no-platform-caller` in prd-work/findings.md records that this page's own `who_may` names only actor.editor-connector, but the real calls run under a person's own session: Document Add calls Word Comments' read op under the uploader, and replying to or resolving a synced comment calls SharePoint's push op under whoever did it — even someone only mentioned, not legal. Should `who_may` widen to name that person, with the call itself testing them the way other document actions do?
options: [widen who_may and test the caller the same way other document actions do (recommended); keep who_may as actor.editor-connector only, and leave the person-triggered calls unmodeled; leave it for devs]
recommended: widen who_may and test the caller the same way other document actions do
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: leave it for devs, pm:answers.md "leave it for devs". Not the recommended option. See dec.2026-11-01.editor-sync-who-may-is-the-developers-call
```

```question
id: q.legal-comment-google-docs-build-now
blocks: [legal-comment.sync-comment.r.a-native-comment-becomes-a-thread, legal-comment.sync-comment.r.a-clavia-comment-becomes-a-native-one]
ask: dec.2026-10-31.comment-word-sync-in-full already decided "both editors" in full, but only the SharePoint/Word half is built — nothing for Google Docs exists. The 2026-11-01 audit asked the PM to reconfirm: build Google now, completing the decided scope, or put it off?
options: [build it now, completing the scope the decision already chose (recommended); put it off to a later slice, and narrow the decision to Word only for now]
recommended: build it now, completing the scope the decision already chose
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: build it now, pm:answers.md "build it now, completing the scope dec.2026-10-31.comment-word-sync-in-full already decided". The recommended option — this page's own rules already describe both editors; only the Google half of the build is owed
```

These two were raised on LB-433 (2026-11-04/05): SharePoint locks a file open in Word and refuses
Clavia's write until it is closed.

```question
id: q.legal-comment-a-resolve-while-open-in-word
blocks: [legal-comment.sync-comment.r.a-resolve-while-open-in-word-says-close-and-wait]
ask: A thread resolved in Clavia does not show as resolved in Word while the document is open there, because SharePoint locks the file and refuses Clavia's write until everyone has closed it (up to an hour after). What should Clavia do?
options: [close-and-wait, made clear on screen (small UI change); the other options Naman Kumar offered on LB-433]
recommended: close-and-wait, made clear on screen (small UI change)
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: close-and-wait, made clear on screen, for now, pm:answers.md "Close-and-wait, made clear on screen (small UI change)". See dec.2026-11-05.a-resolve-while-open-in-word-says-close-and-wait
```

```question
id: q.legal-comment-a-reopen-while-open-in-word
blocks: [legal-comment.sync-comment.r.a-reopen-while-open-in-word]
ask: A reopen in Clavia is held back from an open Word file by the same lock as a resolve. Your LB-433 answer gave the words for a resolve. Should a reopen say the same kind of thing?
options: [yes: "Reopened in Clavia. Word will show it after everyone has closed the document. To see it in Word now, reopen it in Word." (recommended); no: keep "Thread reopened."]
recommended: yes: "Reopened in Clavia. Word will show it after everyone has closed the document. To see it in Word now, reopen it in Word."
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: option A as this page writes them - pm:answers.md "yes: say it is open again in Clavia, that Word shows it once everyone has closed the document, and offer to open it in Word now". She answered it on Atlas LB-661 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.a-reopen-while-open-in-word-says-word-waits.
level: main
```

Raised on LB-506 (2026-11-14), where a Word file's comments were checked before Monday's release:
every Word comment read since 2026-11-02 came in with its author marked as an outside person, app
users' included (f.2026-11-14-word-comment-people-matched-nobody).

```question
id: q.legal-comment-word-people-are-app-users
blocks: [legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user, legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches]
ask: Comments written in Word come in with their authors marked as outside people. We have not checked that a person named with @ in Word is matched to the right app user. This matters because people outside legal only see threads that name them. Check and fix before Monday?
options: [yes: match a Word author and a Word @mention to the app user they are, and fix it before Monday (recommended); no: leave Word authors marked as outside people for now]
recommended: yes: match a Word author and a Word @mention to the app user they are, and fix it before Monday
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, pm:answers.md "no marking , yes". The recommended option. See dec.2026-11-14.word-people-are-app-users, carried by legal-comment.sync-comment.r.a-word-author-who-is-an-app-user-is-that-user and legal-comment.sync-comment.r.a-word-mention-names-the-app-user-it-matches
```

Two follow-ups of LB-506 that her answer does not settle, both one-way doors (a privacy review of PR 605, 2026-11-14):

```question
id: q.legal-comment-word-rematch-stored-threads
blocks: [legal-comment.sync-comment.r.a-thread-stored-external-is-rematched-on-the-next-read]
ask: Threads read from Word since 2 Nov are saved with their authors as outside people and with no Word @mentions. When their Word file is read again, should Clavia put them right: the author and reply authors become the app users they match, and people now matched by an @mention are added (none taken out), so those people can start reading the thread?
options: [yes, on the next read of each file, adding mentions and never taking one out (recommended); no, leave threads saved before the fix as they are]
recommended: yes, on the next read of each file, adding mentions and never taking one out
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
level: main
```

```question
id: q.legal-comment-word-author-unknown-email
blocks: [legal-comment.sync-comment.r.an-unknown-email-is-not-tried-by-name]
ask: A Word comment's author comes with an email no app user has, but with the exact full name of one app user (say an outside lawyer also called Vinay Khatri). Today's rule tries the name and saves them as the app user, who can then edit or delete it. Should an email that matches nobody keep the author as an outside person instead?
options: [yes, an email that matches nobody keeps them outside; the name is tried only when the file gives no email (recommended); no, try the full name as the 1 Nov answer allows]
recommended: yes, an email that matches nobody keeps them outside; the name is tried only when the file gives no email
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option, keep them outside — pm:answers.md "no, an email that matches no app user keeps the author outside and their full name is not tried". Apoorva Ankit on 2026-11-23, under dec.2026-11-23.an-unknown-word-email-keeps-the-author-outside. It narrows her own decision of 2026-11-01 rather than reversing it: a full name still matches when the file gives no email, and only the fall-through from an email that matches nobody is closed. What it costs is one real person with two addresses, who now reads as an outside author on their own comment and cannot edit or delete it in the app; she was shown that and took it
level: main
```

The questions below come from Vinay Khatri's request of 2026-11-14 (`prd-work/pm/request-2026-11-14-word-tags-and-deal-team.md`),
for a Word tag of someone off the deal team. The build takes each recommended option until answered.

```question
id: q.legal-comment-word-tag-off-the-team-stored
blocks: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them]
ask: In Word, a comment can tag someone who is not on the request's deal team. The app cannot stop the tag, as it does for a comment written in the app. Should Clavia keep that tag on the thread and ask legal to add the person, or drop it?
options: [keep it: the tag is saved, the person cannot read the thread until added, and legal is asked on the thread to add them (recommended); drop it: the tag is not saved, and legal must add the person and tag them again in Word]
recommended: keep it: the tag is saved, the person cannot read the thread until added, and legal is asked on the thread to add them
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: keep it: the tag is saved and the user is asked to add the person (pm:answers.md "Do not drop tha tag ask the user to add them"), given by Apoorva Ankit on 2026-11-14, chat, relayed by Vinay Khatri. The recommended option. Carried by legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them under dec.2026-11-14.word-tag-off-the-team-is-kept
level: main
```

```question
id: q.legal-comment-word-tag-dismiss
blocks: [legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention]
ask: On a thread that tags someone off the deal team, legal can press Dismiss instead of adding them. What should Dismiss do?
options: [hide the prompt for the person who pressed it only; the tag stays saved, and the tagged person still cannot read the thread (recommended); hide it for all of legal; remove the tag from the thread]
recommended: hide the prompt for the person who pressed it only; the tag stays saved, and the tagged person still cannot read the thread
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: Dismiss only hides the prompt; the tag stays saved (pm:answers.md "Dismiss hides the prompt"), given by Apoorva Ankit on 2026-11-14, chat, relayed by Vinay Khatri. Read as the recommended option, for the person who pressed it. Carried by legal-comment.sync-comment.r.dismissing-a-word-tag-prompt-keeps-the-mention under dec.2026-11-14.word-tag-dismiss-hides-the-prompt
level: main
```

```question
id: q.legal-comment-word-tag-who-is-asked
blocks: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them, legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team]
ask: Who should see "Tagged in Word: <name> is not on the deal team" with Add to deal team? A lawyer who is tagged but is not on the deal team counts as off it too, as in the app's own comments.
options: [everyone in legal who opens the request; nobody outside legal (recommended); only the request's assignee; everyone in legal, but never for a tag of another lawyer]
recommended: everyone in legal who opens the request; nobody outside legal
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: legal admins and the request's assignee only, not all of legal (pm:answers.md "Lawyer admin and assignee"), given by Apoorva Ankit on 2026-11-14, chat, relayed by Vinay Khatri. **Not the recommended option** (everyone in legal). Whether a tag of another lawyer counts was not answered and is asked again in q.legal-comment-word-tag-other-lawyers-count. Carried by legal-comment.sync-comment.r.only-legal-reads-who-a-word-tag-left-off-the-deal-team under dec.2026-11-14.word-tag-prompt-legal-admins-and-assignee
level: main
```

```question
id: q.legal-comment-word-tag-add-grants-the-request
blocks: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them]
ask: Add to deal team makes the tagged person a stakeholder on the whole request, the same as adding them on the Deal Team tab. They then see the request and every thread that tags them, not only this one. Is that right?
options: [yes, the same add as the Deal Team tab (recommended); no, let them see only this thread without joining the deal team]
recommended: yes, the same add as the Deal Team tab
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, the same add as the Deal Team tab, on the whole request (pm:answers.md "Yes on the whole request"), given by Apoorva Ankit on 2026-11-14, chat, relayed by Vinay Khatri. The recommended option. Carried by legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them under dec.2026-11-14.word-tag-add-is-to-the-whole-request
level: main
```

```question
id: q.legal-comment-word-tag-tell-the-person
blocks: [legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told]
ask: You said the person a tag names is told. Today nobody is: a tagged person finds the thread only in the request's Messages list. How should they be told, and may the message quote the comment's words?
options: [an in-app notice only, with no comment words (recommended for Phase 1); an email naming the request and document, without the comment's words; an email that quotes the comment; a Teams message]
recommended: an in-app notice only, with no comment words
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: in the app and by email (pm:answers.md "In the app and email"), given by Apoorva Ankit on 2026-11-14, chat, relayed by Vinay Khatri. Whether the email may quote the comment was not answered and is asked again in q.legal-comment-word-tag-email-quotes-the-comment. Carried by legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told under dec.2026-11-14.word-tag-person-told-in-app-and-email
level: main
```

```question
id: q.legal-comment-word-tag-other-lawyers-count
blocks: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them]
ask: A Word comment can tag another lawyer who is not on this request's deal team. Legal already reads every thread, so that lawyer can read it either way. Should a tag of a lawyer still ask legal admins and the assignee to add them to the deal team?
options: [no, a lawyer is never listed, since legal reads everything (recommended, and what Word Comments v35 does until you answer); yes, list them like anyone else, so the deal team shows who is working on it]
recommended: no, a lawyer is never listed, since legal reads everything
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, list them like anyone else: anyone a Word comment tags who is not the person who asked, the assignee or on the deal team is listed for the prompt, whatever their role, lawyers included (pm:answers.md "deal team can have a lawyer apart from assignee"), given by Vinay Khatri, the intake owner, on 2026-11-15, chat. **Not the recommended option.** People part way through: a stored thread that tags a lawyer off the deal team gets the prompt on the next read of its file. Carried by legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them under dec.2026-11-15.word-tag-of-a-lawyer-is-listed
level: main
```

```question
id: q.legal-comment-word-tag-email-quotes-the-comment
blocks: [legal-comment.sync-comment.r.the-person-a-word-tag-names-is-told]
ask: A person tagged in a Word comment is told in the app and by email. May the email quote the comment's words, or only name the request and the document?
options: [no words: the email names the request and the document, and the person opens the app to read the comment (recommended); quote the comment's words in the email]
recommended: no words: the email names the request and the document, and the person opens the app to read the comment
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
level: main
```

```question
id: q.legal-comment-word-tag-before-word-people-proven
blocks: [legal-comment.sync-comment.r.a-word-tag-off-the-deal-team-asks-legal-to-add-them]
ask: The prompt depends on Word tags being matched to app users, a fix not yet proven on the live workspace. Should the prompt go live only after that fix is proven there?
options: [yes, after the matching fix is proven on the live workspace (recommended); with the matching fix, in the same release]
recommended: yes, after the matching fix is proven on the live workspace
default_if_no_answer: yes, after the matching fix is proven on the live workspace
door: one-way
who: the PM, Apoorva Ankit
status: open
level: main
```

Evidence for the PM on q.legal-comment-word-tag-before-word-people-proven, not an answer: the Word people fix (#605, LB-506)
is merged and live on orbit UAT, as Legal Document | Word Comments v33 (deployment 23) and now v35 (deployment 25), and its
go-live run matched Word authors and mentions to app users (be:docs/automations/lb-document-word-comments.md "go-live, deployed v33").
The question stays open until the PM confirms the prompt may go live on that proof.

```question
id: q.legal-comment-word-mention-drawn-as-written
blocks: [legal-comment.sync-comment.r.a-word-mention-keeps-the-words-word-shows]
ask: A Word tag typed as "@Riya" is saved as Riya Sen. Should the thread show "@Riya" as a name, as written in Word?
options: [yes, the words as written in Word, drawn as a name (recommended); show the saved full name "@Riya Sen" instead]
recommended: yes, the words as written in Word, drawn as a name
default_if_no_answer: yes, the words as written in Word, drawn as a name
door: two-way
who: the PM, Apoorva Ankit
status: open
level: main
```
