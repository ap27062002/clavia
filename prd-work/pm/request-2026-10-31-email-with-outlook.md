---
who: Harshal Kotti
date: 2026-10-31
kind: request
part: part-4-requests
source: said in chat, pointing at proto RQ-1051
---

# Request: Email with Outlook on a request's documents

The words, as given, in order.

https://clavia-ten.vercel.app/#intake/RQ-1051 Currently, the email with Outlook part is completely missing from my implementation in app. So could you please study the version correctly and implement email with Outlook also. But I think that will also need an decision. How to decide whether the user has active Outlook connection or not. First of all, let's target the UI and then check for the logic. Make sure that this change is not part of the current PR. And keep

(The message ended at "And keep".)

## What was built first (screens only)

The two dialogs as the prototype draws them (`proto:src/modules-work.js` `emailDoc`): compose
(To, Subject, Attach with a version per document, "What changed, for them", Message) and
"Review before Outlook" (From, To, Subject, body, attachments, Open in Outlook). Open in Outlook
sends nothing yet: it says "Outlook is not connected yet, so nothing was sent to …".

## Open questions for the PM (one-way doors: messages to real people, privacy)

1. **Whose Outlook sends it?** On orbit UAT there are about 20 `microsoft_outlook` connections,
   each made by a different person and none tied to an app user. Options:
   - a. **Each person connects their own Outlook** (recommended: the email is From them, as the
     review shows). The app needs a way to find the signed-in user's own connection; if there
     is none, the button offers "Connect Outlook" instead of the dialog.
   - b. **One shared legal mailbox**, set once in intake settings. Everyone can send; it is From
     that mailbox, not the person.
   - c. **No connection**: Open in Outlook opens a compose window in the person's own Outlook
     with To, Subject and body filled; the files cannot be attached this way, only linked.
2. **Draft or send?** The prototype says "Opened in Outlook as a draft". Is it saved as a draft
   in their mailbox for them to send, or sent from the app?
3. **What is kept?** The prototype adds an activity line "emailed v{k} of {title} to {names}"
   per document. Keep that line? Keep the message body and recipients too, or only the line?
4. **Who may be emailed?** Today: the counterparty contact, the person who asked, and the deal
   team, if they have an email. Can a person type any address?
5. **"Drafted by Clavia" and "What changed, for them".** Today both are built from each
   version's note. Should Clavia (the agent) write them instead?
6. **Who may use it?** Anyone who can open the request, or only legal?
