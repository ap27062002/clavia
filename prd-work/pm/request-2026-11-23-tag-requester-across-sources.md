---
who: Nishtha Sharma
date: 2026-11-23
kind: request
part: part-4-requests
feature: feat.intake-channels
source: said in chat, adding to the Intake part 2 workflow (feature-intake-channels.md) after PR #832 merged
authority: Nishtha Sharma is a PM for Intake part 2 (said in chat 2026-11-21, "consider me as PM"). Her words decide what is new here. Where they change an earlier decision (hers or Apoorva Ankit's), the change is a one-way question with these words as the recommended option, and she answers it herself on a card; the earlier decision stands until then (said in chat 2026-11-21, "I'll answer them on cards"). Where the Slack prototype (prototype/slack-v2) disagrees with what she typed, what she typed wins; the prototype is the reference only for how forms and messages look (said in chat 2026-11-21)
---

# Request: tagging the requester, and other people, sends one message out through the request's source

The PM's words, as given:

Anyone on the legal or deal team can tag people in a comment on a request’s Activity. Tagging the requester sends the message out through the request’s source, which is the channel the request was created through: Slack, Teams, Outlook, Gmail or any other source.
Tagging the requester

* Every request has an @Requester tag.
* @Requester works even when the requester has no account in the app.
* When the requester does have an account, tagging them by name works exactly the same as @Requester.
* Either way, the message goes to the request’s source:
   * Slack: the request’s thread
   * Teams: the request’s conversation
   * Outlook or Gmail: a reply on the email thread the request came from
* The message also appears on the requester view.
* Attachments on the comment go with it.
* Legal can tag the requester at any stage of the request.
* The request’s Message [Requester] action does the same as tagging the requester.

Tagging other people in the same message

* Only people who use the app can be tagged.
* When a comment tags the requester and other people, they’re all included in the one message that goes to the source:
   * Slack: tagged in the message in the request’s thread
   * Teams: tagged in the message in the request’s conversation
   * Outlook or Gmail: added to the reply, in CC
* Each person is matched on that source by the email they log in to the app with.
* If a tagged person can’t be found on the source, their name is written in the message without a tag.

Comments that don’t tag the requester

* A comment that doesn’t tag the requester stays entirely in the app. Nothing goes to the source, even if it tags other people.

## Added the same day: a comment never carries a document

The PM's words, as given:

also the document part, no one can add document in the comment so there will never be the case where legal sends documents in the comment.

### The plain reading

An Activity comment is words only. Nobody can attach a document to one, so a comment that tags the
requester never carries a document out to the request's source.

This takes back two lines of her own: "Attachments on the comment go with it." in this request
above, and the same words in request-2026-11-21-slack-form-and-updates.md (section 6), which the
book carries as legal-activity.send-reply-to-channel.r.its-files-go-with-it. It also leaves the
2026-11-21 file questions about legal's comments with nothing to act on. Documents still reach the
requester only as the request's own documents, posted as updates
(legal-activity.post-update-to-channel). Whether the prototype's attach control on the comment box
goes, and what happens to a comment someone already attached a file to, is not said.
