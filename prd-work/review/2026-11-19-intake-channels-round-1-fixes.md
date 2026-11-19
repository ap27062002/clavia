# Round 1 fixes: Intake part 2 action pages (2026-11-19)

Each blocking finding of 2026-11-19-intake-channels-round-1.md, and what changed.

| finding | fix |
|---|---|
| ic1.01 | answer-channel-ask r.answers-only-from-the-companys-own-papers no longer says what happens when nothing covers the ask; that stays on r.when-nothing-covers-the-ask |
| ic1.02 | send-reply-to-channel r.a-reply-to-the-asker-goes-out names r.whose-name-it-goes-out-under instead of "as Clavia" |
| ic1.03 | raise-from-channel r.goes-through-the-one-create-run is unknown, with q.legal-request-channel-which-run-makes-the-request |
| ic1.04, ic1.13 | the detail, the type and the files moved to a new unknown rule r.what-the-request-holds, with q.legal-request-channel-what-the-raised-request-holds |
| ic1.05 | notice-channel-ask r.nothing-is-kept-of-a-message-that-is-no-ask is unknown, with the one-way q.legal-request-channel-a-message-that-is-no-ask |
| ic1.06 | new decided rule notice-channel-ask r.a-reply-in-a-waiting-or-joined-thread-is-a-doorway |
| ic1.07 | r.silence-closes-it says "unless the few days have passed" |
| ic1.08 | r.raises-once-the-person-lets-it-stand says "unless join-channel-ask joins it" |
| ic1.09 | new rule join-channel-ask r.two-asks-at-once-make-one-request, with a question |
| ic1.10 | new page legal-request.save-channel-thread, rule r.a-joined-second-thread-is-kept-too, with a one-way question |
| ic1.11 | take-channel-reply no longer uses legal-activity.f.ref; the message ids are in the thread map question, now one-way |
| ic1.12 | new rule lift-out-joined-ask r.what-the-new-request-gets, with a question |
| ic1.14 | new rule raise-from-channel r.a-made-request-whose-reply-fails |
| ic1.15 | listen-to-outlook and listen-to-gmail r.a-machine-mail-is-no-ask, case row mail-loop |
| ic1.16 | match-channel-sender r.a-forged-sender-is-not-matched, case row spoofed-sender, one-way question |
| ic1.17 | read-channel-ask r.a-changed-reading-goes-on-as-the-new-kind, with a question |
| ic1.18 to ic1.20 | the five questions are one-way, default wait |
| ic1.21 | the five edge questions block the case rows they answer, not decided rules |
| ic1.22 | the agent question and the research file name the Outlook and Gmail agent triggers |
| ic1.23 | scope.the-connector stays out (the PM's), and its reason names the connect pages and the open question |
| ic1.24 | send-reply r.a-reply-that-did-not-go-out-says-so covers a channel no longer connected, and k.deleted-link points at it |

Also, on the lead's word, each foundation got its own action page: four connect pages, four listen
pages, match-channel-sender, start-channel-agent and save-channel-thread. Rules already written were
moved there with rename_ids.py.
