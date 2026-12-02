---
id: book.answer-legal-intake-settings-connect-gmail-mailbox
kind: generated
title: What happens when someone does this: Connect a Gmail mailbox so Clavia can hear asks there
status: generated
---

# What happens when: Connect a Gmail mailbox so Clavia can hear asks there

Action `legal-intake-settings.connect-gmail-mailbox`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-gmail-mailbox.md](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Connect, and Connect Gmail to set the intake inbox and choose who is always copied on replies. above it" on Deployments (ours: Gmail, in screen.deployments, while Gmail is not connected); Legal admin (side × level: Legal access, Admin (the Legal Admins team)).
- **Where the code starts it:** `actor.legal-admin`, `screen.deployments.gmail-connect`.
- **Its own rules:** 9 (1 conflict, 4 decided, 4 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). Legal's Gmail mailbox, connected once by a legal admin. Gmail is marked gated on kinds-legal-request-source.md, and the PM named it for Intake part 2.

(from [part-9-settings/legal-intake-settings/connect-gmail-mailbox.md](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md))

## 2. Rules it follows

#### legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected · It listens only while a Gmail mailbox is connected, and says so where channels are connected
**While** no Gmail mailbox is connected, **the system shall** let Gmail asks reach nobody, and the place where a legal admin connects channels shows Gmail as Not connected; whether that is the Channels tab the PM chose or the design's Deployments is q.legal-intake-settings-where-channels-are-connected.
- Status: conflict; open: q.legal-intake-settings-where-channels-are-connected.
- Example legal-intake-settings.connect-gmail-mailbox.x.not-connected: Given nobody has connected a Gmail mailbox. When Priya asks legal through a Gmail mailbox. Then nothing is noticed and nothing comes back; the place where channels are connected shows Gmail as Not connected; read back: after an admin connects a Gmail mailbox, Priya's next ask is noticed; the old one is not.

#### legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read · Connecting a Gmail mailbox gives the app only what the doorways need
**When** Gmail is linked, **the system shall** hold that one Gmail mailbox's new mail and the right to reply from it, nothing else.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.what-is-granted: Given Lena, a legal admin, connects a Gmail mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: the place where channels are connected shows Gmail as Connected.

#### legal-intake-settings.connect-gmail-mailbox.r.which-mailbox · One legal mailbox on Gmail is connected
**When** Gmail is linked, **the system shall** read the single legal address named, and no person's inbox.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.what-is-granted: Given Lena, a legal admin, connects a Gmail mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: the place where channels are connected shows Gmail as Connected.

#### legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens
**When** a legal admin finishes connecting Gmail, **the system shall** make the Gmail connection signed in as legal's mailbox, deploy Clavia to it, save the one deployment record that joins Clavia, the connection and the listener, and show Gmail as connected only once the listener reads as live. A second press while it runs starts nothing new.
- Status: unknown; open: q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena, a legal admin, can sign in as legal@ the company's shared legal mailbox; Gmail is not connected. When Lena connects Gmail and signs in as the legal mailbox. Then the Gmail connection is made, Clavia is deployed to it, and one deployment record joins them; Gmail shows Listening and the address legal@, with nothing to paste; read back: Priya mails legal@, and within 5 minutes her mail is heard and Clavia replies.

#### legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox · A connected Gmail shows Listening and the address it listens to
**While** Gmail is connected, **the system shall** show it as listening, with the address of the mailbox the connection signed in as, and nothing to paste.
- Status: unknown; open: q.legal-intake-settings-a-paused-or-failed-channel.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena, a legal admin, can sign in as legal@ the company's shared legal mailbox; Gmail is not connected. When Lena connects Gmail and signs in as the legal mailbox. Then the Gmail connection is made, Clavia is deployed to it, and one deployment record joins them; Gmail shows Listening and the address legal@, with nothing to paste; read back: Priya mails legal@, and within 5 minutes her mail is heard and Clavia replies.

#### legal-intake-settings.connect-gmail-mailbox.r.always-cc · Whether people are copied on every reply Clavia sends from the mailbox
**When** Clavia replies from legal's mailbox, **the system shall** copy the people q.legal-intake-settings-gmail-always-cc settles, and nobody else.
- Status: unknown; open: q.legal-intake-settings-gmail-always-cc.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena, a legal admin, can sign in as legal@ the company's shared legal mailbox; Gmail is not connected. When Lena connects Gmail and signs in as the legal mailbox. Then the Gmail connection is made, Clavia is deployed to it, and one deployment record joins them; Gmail shows Listening and the address legal@, with nothing to paste; read back: Priya mails legal@, and within 5 minutes her mail is heard and Clavia replies.

#### legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard · Whose mail the mailbox hears
**When** mail is sent or copied to legal's mailbox, **the system shall** hear it, from any sender, and set no sender filter on the deployment.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena, a legal admin, can sign in as legal@ the company's shared legal mailbox; Gmail is not connected. When Lena connects Gmail and signs in as the legal mailbox. Then the Gmail connection is made, Clavia is deployed to it, and one deployment record joins them; Gmail shows Listening and the address legal@, with nothing to paste; read back: Priya mails legal@, and within 5 minutes her mail is heard and Clavia replies.

#### legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox · One deployment of Clavia per mailbox
**If** legal's Gmail mailbox already has a deployment of Clavia (made from the app, on the platform, or by another legal admin or a retry at the same moment), **then the system shall** do what q.legal-intake-settings-one-deployment-per-channel settles, and never leave two listeners on one mailbox, which would answer every mail twice.
- Status: unknown; open: q.legal-intake-settings-one-deployment-per-channel.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena, a legal admin, can sign in as legal@ the company's shared legal mailbox; Gmail is not connected. When Lena connects Gmail and signs in as the legal mailbox. Then the Gmail connection is made, Clavia is deployed to it, and one deployment record joins them; Gmail shows Listening and the address legal@, with nothing to paste; read back: Priya mails legal@, and within 5 minutes her mail is heard and Clavia replies.

#### legal-intake-settings.connect-gmail-mailbox.r.the-team-name-for-emails · A legal admin sets the team name emails sign off with, on the mailbox connection
**When** a legal admin saves Team name for emails on the Gmail mailbox connection, **the system shall** store the same one value, legal-intake-settings.f.email-team-name, so Outlook and Gmail sign off alike, falling back to the company name plus Legal while it is empty.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-names-the-team: Given the company name is Acme, and legal's Gmail mailbox is connected with Team name for emails empty. When Lena, a legal admin, sets Team name for emails to Acme Legal and Commercial, and saves. Then emails Clavia sends from then on sign off Kind regards, Acme Legal and Commercial; before the save they signed off Kind regards, Acme Legal; read back: after a reload the field still reads Acme Legal and Commercial.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · A connected Gmail shows Listening and the address it listens to (unknown; open: q.legal-intake-settings-a-paused-or-failed-channel).
- **changed-while-open**: n/a, Team name for emails is one value; the save that lands last is the one kept.
- **copy**: n/a, a connection is never copied.
- **deleted-link**: [legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · It listens only while a Gmail mailbox is connected, and says so where channels are connected (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- **empty-input**: [legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Whose mail the mailbox hears (decided).
- **input-while-busy**: [legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made).
- **outside**: [legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting a Gmail mailbox gives the app only what the doorways need (decided).
- **outside-must-not-hold**: [legal-intake-settings.connect-gmail-mailbox.r.always-cc](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Whether people are copied on every reply Clavia sends from the mailbox (unknown; open: q.legal-intake-settings-gmail-always-cc).
- **outside-value**: [legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting a Gmail mailbox gives the app only what the doorways need (decided).
- **part-done**: [legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made).
- **read-cap**: n/a, it reads nothing of the app.
- **same-time**: [legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · One deployment of Clavia per mailbox (unknown; open: q.legal-intake-settings-one-deployment-per-channel).
- **server-check**: [legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · It listens only while a Gmail mailbox is connected, and says so where channels are connected (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- **time**: n/a, a connection holds until an admin removes it on the platform.
- **who-may**: [legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-intake-settings-gmail-always-cc](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) (one-way door, open): Should a legal admin keep an Always CC list, copied on every reply Clavia sends from legal's mailbox? The design draws one, with people from the directory and any typed address. A CC list sends every reply, and what it says about a contract, to more people, including addresses outside the company. Nothing in the platform's Gmail deployment copies anyone today, and the book has no answer on who a mail reply is addressed to. If there is a list, where it is kept, who sees it and what erases it are part of the answer. If no answer: wait.
- [q.legal-intake-settings-one-deployment-per-channel](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): What happens when a channel already has a deployment of Clavia? Two legal admins may finish Connect in two tabs, a lost answer may be retried, and QA already has a Clavia Slack deployment made on the platform. Two listeners on one workspace or mailbox answer every ask twice, to real people. If no answer: wait.
- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.
- [q.legal-intake-settings-a-paused-or-failed-channel](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): What words does a channel show while it is being connected, when it is paused, and when it failed? The design draws only not connected and live. The platform leaves a new listener paused until its record turns it on, and a token can be refused. This asks the words only; what a legal admin can do from a paused or failed channel is q.legal-intake-settings-resume-or-retry. If no answer: Connecting… while it runs, Paused, and Failed with the reason.
- [q.legal-intake-settings-how-a-channel-connection-is-made](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): How does the app make the Slack and Gmail connections? The backend note opens the platform's connect page in a popup (/runtime-auth/new/slack) and takes the connection's id from its message. The design asks for the bot and user tokens on the app's own screen, which needs a call that makes a connection from them, and the note names none. Where the tokens are held meanwhile is q.legal-intake-settings-where-slack-tokens-are-held, a one-way door of its own; this one stays two-way because its default, the popup, never puts a token in the app. If no answer: the platform's popup, opened from the set-up, for both channels.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
