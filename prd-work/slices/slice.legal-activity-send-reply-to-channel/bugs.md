---
id: bugs.legal-activity-send-reply-to-channel
slice: slice.legal-activity-send-reply-to-channel
skill_version: git:37cdd11a5 files:882d9a07
---

# Bugs found during slice.legal-activity-send-reply-to-channel

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.reply-goes-out-without-the-room | scan-gaps | the Message composer shows nobody in the channel and asks no confirm before legal's reply to the asker goes out; it says nothing is sent, while Add Note v30 sends the words to a Slack thread or a Gmail thread at once | fe:clavia/intake/RequestPage.tsx "Nothing is sent: no email, and no message in" | code | book is right: legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room | n/a | n/a |
| bug.send-reply-to-channel-in-part | scan-gaps | the send of legal's reply exists for Slack and Gmail only, lets any signed-in Add Note caller through, adds file names to the words, uses no mail template, and shows no Not sent on screen | be:entities/WORKFLOW_DEFINITION/6b0173984116f0432c0945c3_2.json "Only a message to the person who asked goes out to the channel." | code | book is right: legal-activity.send-reply-to-channel | n/a | n/a |
