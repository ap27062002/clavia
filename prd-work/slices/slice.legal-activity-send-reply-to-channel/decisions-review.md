---
slice: slice.legal-activity-send-reply-to-channel
kind: decision-review
round: 1
reviewer: decision-reviewer, fresh review of the shipped version (fresh agent; wrote no decision and no question of this slice)
judged: e04fed16e6864934323fee5b09a60d88bd5d21fd09eac415c0cfb789bd074e8b
status: done
skill_version: git:37cdd11a5 files:882d9a07
---

# Decision review, round 1: slice.legal-activity-send-reply-to-channel

Why this round: the two-round review (closed by step 5's blind_doors.py into
agreed/decisions-review.2026-11-27/, as decisions-review-round-1.md and decisions-review.md with
round: 2) handed rv2.01 to rv2.05 to the person, and questions.md was then revised to fix them, so
check.py D16 found the shipped version unreviewed. SKILL.md step 5 and the D16 note ("A slice that
needs a fresh review after it passed ... runs steps 5 and 8") start a fresh review at round 1; a hand
written round 3 would break the 2-round cap. This round judges the questions.md that ships.

Outcomes judged: the 16 one-way questions in questions.md (4 batches) and the two person's book
decisions the slice reuses, dec.2026-11-19.old-notes-reach-the-people-they-name (Apoorva Ankit) and
dec.2026-11-21.the-thread-map-holds-a-list-of-threads (Nishtha Sharma). 0 decision pages, so
blind-doors/ is empty. Every earlier finding was re-checked against questions.md, cases.md,
hard-parts.md, the book's question blocks, pm answers and backend/entities.

| measure | count |
|---|---|
| outcomes checked | 18 |
| reference quotes opened | 14 |
| two-way doors re-tested | 0 |
| pre-mortems written | 18 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No two-way decision in this slice: blind_doors.py wrote 0 copies. Both reused book decisions are
one-way and decided by a person; re-tested, both stay one-way. R9 lists no two-way book decision with
door words. All 16 questions are door: one-way with default wait (D27: 0).

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.11 | q.legal-activity-send-reply-unread-room | unclear | Still not checked: no re-export, so QA's reported hold of a room past 50 is not yet a today fact against legal-activity.legal-intake-add-note.k.a-room-past-the-first-50 (today.md o.03 open). For check-today after the re-export. | no | open |
| rv2.01 | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out, q.legal-request-channel-who-is-in-the-room, q.legal-activity-channel-an-update-posted-once | pick-lands-nowhere | Re-checked field by field. prd/part-4-requests/legal-activity/send-reply-to-channel.md, legal-intake-add-note.md and post-update-to-channel.md: options, recommended, who, door, default_if_no_answer and status are the same strings as questions.md for all three (who-is-in-the-room: who "the PM, Apoorva Ankit", options with "through a Microsoft Teams connection" and "the app's own bot and mailbox are never listed"; update-posted-once: recommended "one sent mark on the line, shared by the reply send and the update run"). The one difference left is the reply question's last ask sentence: the book says "is a question of its own, not this one" where the slice names q.legal-activity-send-reply-erase-what-went-out, a slice-only id; same meaning, the --pick numbers match. The other two book blocks (how-a-requester-tag-is-stored, tagged-persons-handle-kept) have the same options. | yes | fixed |
| rv2.02 | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out | missing-option | Option 2 (recommended) now: "every post carries the line's own id as a hidden marker (Slack message metadata, a Teams message property, a mail Message-ID header), because a sent id comes back only when the post answers; Try again first reads the thread for that marker"; and "when the thread cannot be read, Try again posts nothing, leaves the line Not known if sent and says why". Step 10's stub "on L1's first send posts L1 into the thread and then withholds its answer", and RQ-2143 "whose thread read fails" with "L3 posts nothing and says the thread could not be read". The proof now fails a build with no marker read. Code fact re-opened: be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "if (ok) { st.sentAt = now; st.sentId = str(r.id) }". | yes | fixed |
| rv2.03 | q.legal-activity-send-reply-erase-what-went-out | quote-does-not-say-it | The ask now says "This is about a request delete only. An erasure request from a person stays as Apoorva Ankit ruled on 2026-10-29 (no erasure path, none to be built for now) unless she reopens it"; all three options act on "the delete"; step 3 quotes the full row, checked in pm:answers.md (q.obj-lb-request-member-name-erasure) "nothing takes a name out: it stays. There is no erasure path and none is to be built for now, which makes explicit that a request to be forgotten cannot be met today"; step 8 puts Art. 17 out of scope by that answer and keeps Art. 5(1)(e). | yes | fixed |
| rv2.04 | q.legal-activity-send-reply-erase-what-went-out | pick-lands-nowhere | cases.md legal-activity.send-reply-to-channel.k.try-again-after-the-request-is-gone now "what a request delete does to the message already posted outside waits on q.legal-activity-send-reply-erase-what-went-out" and names it; hard-parts.md hp.posted-message-outlives-the-request names it; new ripple row cases.md legal-request.delete~legal-activity.f.msg (unknown, one-way, "waits on q.legal-activity-send-reply-erase-what-went-out", with the sentId code quote), and a legal-request.delete action row "added in S3". The question's blocks and cases name all three. D12 and D24 pass. | yes | fixed |
| rv2.05 | q.legal-activity-send-reply-same-email-other-account | weak-proof | The ask now states "Slack holds one member per email in a workspace" and the Slack Connect case; option 1 keeps the own-workspace match (today) and lists "a member from another workspace (Slack Connect) ... outside, even with the asker's or a deal-team member's email"; option 3 lists a shared-email member with both names. Step 4 adds be:entities/WORKFLOW_DEFINITION/6b018d594116f0432c096093_4.json "otherCompany: ourTeam && str(m.team)" (opened: it is set only on members already sorted outside, so a Connect member with a deal-team email is sorted deal team today). Step 10 now seeds a Slack Connect member with a deal-team user's email and expects outside plus the confirm, which fails on today's reader. The unseedable two-accounts Given is gone. | yes | fixed |
| rv3.01 | q.legal-activity-channel-an-update-posted-once | unclear | rv2.02's fix gave the reply's sent mark a third state, Not known if sent (q.legal-request-channel-a-reply-from-legal-that-did-not-go-out door_tests "state with a third value Not known if sent"). The update question's recommended says the update run "never posts a line that holds the mark or is marked not sent" and does not name Not known if sent. Read as "any mark object", it is covered, and step 9's guard "the update run skips any legal message to the asker" covers it too. For S4/S5: the proof row of the update run should seed a Not known if sent line. | no | open |
| rv3.02 | q.legal-request-channel-a-reply-from-legal-that-did-not-go-out | unclear | The marker for Teams is "a Teams message property"; whether a Teams channel message can carry a hidden property the thread read can find is an engineering fact not shown here. Teams is out of this slice (hp.teams-and-outlook-not-built, slice.legal-activity-send-reply-to-teams-and-outlook), and who names engineering, so it is for that slice, not a fault here. | no | open |
| rv3.03 | q.legal-activity-send-reply-erase-what-went-out | unclear | Option 1 finds posts by stored sentId only, and step 6 says posts that got no answer "cannot be found" and are listed as not removed. Under the reply question's recommended, each post also carries the line's id as a marker, so those posts could be found in the thread. Not blocking: legal is told what stays, nothing is hidden. The person may want the delete to look for the marker too. | no | open |

## Pre-mortems
- q.legal-request-channel-a-reply-from-legal-that-did-not-go-out: it failed because Try again after no answer posted twice. Guarded? yes: the marker read, the unreadable-thread guard and the longer claim are in the option, and the proof's stub posts and withholds.
- q.legal-activity-send-reply-who-may-on-the-server: it failed because the build read the earlier deal-team decision. Guarded? yes: the earlier page says it was replaced, and the proof runs Lee on the deal team.
- q.legal-activity-send-reply-confirm-held-on-server: it failed because the second room read at the send was slow and legal pressed twice. Guarded? yes: the sent mark stops a double post.
- q.legal-activity-send-reply-a-note-naming-the-asker-is-shown: it failed because the requester view showed an internal note to the deal team. Guarded? yes: tied to q.legal-activity-how-a-requester-tag-is-stored, and the proof checks Lee does not see it.
- q.legal-activity-how-a-requester-tag-is-stored: it failed because Add Note dropped the to on a note. Guarded? yes: step 6 names the rule it changes, and the proof checks to = Omar.
- q.legal-activity-send-reply-who-counts-as-inside: it failed because the Atlas 1> A was never saved and the build kept the "deal team" row. Guarded? yes: the block carries the save_answer.py command.
- q.legal-request-channel-who-is-in-the-room: it failed because the PM picked on a card that differs from the slice. Guarded? yes: the book block now matches (rv2.01 fixed).
- q.legal-activity-send-reply-which-lines-go-out: it failed because a Message [Requester] to someone else went out. Guarded? yes: the option, the row and the proof hold it.
- q.legal-activity-send-reply-same-email-other-account: it failed because a partner's member with a deal-team email read a reply unconfirmed. Guarded? yes: option 1 lists another workspace's member outside, and the proof seeds one.
- q.legal-activity-send-reply-mail-subject-in-open-threads: it failed because an asker searched by request number and missed the reply. Guarded? yes: the number goes in the body.
- q.legal-activity-send-reply-unread-room: it failed because QA already refuses rooms over 50 and the answer was built over it unseen. Guarded? no, until the re-export (rv1.11, not blocking).
- q.legal-activity-send-reply-mass-mention: it failed because escaping broke the send's own <@U...> tags. Guarded? yes: only the mass forms are escaped, and the proof tags Lee.
- q.legal-activity-send-reply-room-confirm-kept: it failed because QA lines still held outsiders' names after the PM chose a count. Guarded? yes: options 1 and 4 erase them, and o.03 counts them before S5.
- q.legal-activity-channel-an-update-posted-once: it failed because the update run posted a Not known if sent line a second time. Guarded? mostly: "holds the mark" and step 9's skip of legal's messages to the asker cover it; rv3.01 asks the proof to seed one.
- q.legal-activity-channel-is-a-tagged-persons-handle-kept: it failed because Slack rate-limited look-ups on a comment tagging many people. Guarded? yes: legal-activity.send-reply-to-channel.r.a-tagged-person-not-found-is-a-plain-name.
- q.legal-activity-send-reply-erase-what-went-out: it failed because an erasure path was built that the PM ruled out, or the token lacked the delete right. Guarded? yes: the ask names the request delete only, and a failed call is listed as not removed.
- dec.2026-11-19.old-notes-reach-the-people-they-name (reused): it failed because an old note naming the asker was posted when tagging went out. Guarded? yes: legal-activity.send-reply-to-channel.k.lines-written-before-the-send.
- dec.2026-11-21.the-thread-map-holds-a-list-of-threads (reused): it failed because the thread the asker last wrote in had been lifted out to a new request. Guarded? yes: k.a-request-joined-to-two-threads points to legal-request.lift-out-joined-ask.r.the-joined-thread-follows-the-new-request.
