---
id: book.answer-legal-intake-settings-connect-slack
kind: generated
title: What happens when someone does this: Connect Slack so Clavia can hear asks there
status: generated
---

# What happens when: Connect Slack so Clavia can hear asks there

Action `legal-intake-settings.connect-slack`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-slack.md](../part-9-settings/legal-intake-settings/connect-slack.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Finish setup" on Deployments (ours: the foot of the last step of screen.deployments.slack-steps); Legal admin (side × level: Legal access, Admin (the Legal Admins team)).
- **Where the code starts it:** `actor.legal-admin`, `screen.deployments.slack-connect`.
- **Its own rules:** 15 (4 conflict, 2 decided, 9 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin connects the company's Slack workspace, so the app is in the workspace and can hear its three doorways: a mention, legal's own channel, and a direct message to the app. Where it is connected and who may do it is q.legal-request-channel-where-each-channel-is-connected. Legal's own channel is named here.

(from [part-9-settings/legal-intake-settings/connect-slack.md](../part-9-settings/legal-intake-settings/connect-slack.md))

## 2. Rules it follows

#### legal-intake-settings.connect-slack.r.listens-only-where-connected · It listens only on a connected workspace or mailbox, and says so on Settings when one is not
**While** a channel has no active connection, **the system shall** notice nothing on it, and the place where a legal admin connects channels **shall** show it as Not connected. That place is a Channels tab of Settings by the PM's answer of 2026-11-20, and Deployments in the account menu by the design of 2026-11-21 (q.legal-intake-settings-where-channels-are-connected).
- Status: conflict; open: q.legal-intake-settings-where-channels-are-connected.
- Example legal-intake-settings.connect-slack.x.slack-not-connected: Given nobody has connected Slack. When Priya tags the app in #deal-acme. Then nothing is noticed and nothing comes back in Slack; the place where channels are connected shows Slack as Not connected; read back: after an admin connects Slack, Priya's next tag is noticed; the old one is not.

#### legal-intake-settings.connect-slack.r.what-the-app-may-read · Connecting Slack gives the app what the doorways, the form and files need, and nothing more
**When** Slack is connected, **the system shall** ask the workspace for the messages that tag it, legal's own channel, its own direct messages, a channel's member list and a member's profile email, and the four grants of legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant, and for nothing more.
- Status: decided.
- Example legal-intake-settings.connect-slack.x.what-is-granted: Given Lena, a legal admin, connects Slack on the platform. When the platform shows what the app asks to read. Then it lists the messages that tag it, the messages of legal's own channel, its own direct messages, the member list of a channel, and a member's profile email, and nothing else; read back: the place where channels are connected shows Slack as Connected.

#### legal-intake-settings.connect-slack.r.which-channel-is-legals-own · Legal's own channel is named in one place
**The system shall** know legal's own channel from one setting, so every run reads the same channel as legal's.
- Status: conflict; open: q.legal-intake-settings-slack-doorways-switchable.
- Example legal-intake-settings.connect-slack.x.lena-names-ask-legal: Given Slack is connected; Lena is a legal admin. When Lena names #ask-legal as legal's own channel. Then #ask-legal is the one channel every run reads as legal's; read back: a line written in #ask-legal with no tag gets "Was this for legal?".

#### legal-intake-settings.connect-slack.r.where-it-is-connected · Where a legal admin connects Slack, and who sees it
**The system shall** offer the connecting of Slack in one place in the app, shown only to the people q.legal-intake-settings-where-channels-are-connected settles.
- Status: conflict; open: q.legal-intake-settings-where-channels-are-connected.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens
**When** a legal admin finishes connecting Slack, **the system shall** make the Slack connection, deploy Clavia to it, save the one deployment record that joins Clavia, the connection and the listener, and show Slack as connected only once the listener reads as live. A second press while it runs starts nothing new.
- Status: unknown; open: q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made, q.legal-intake-settings-where-slack-tokens-are-held.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.the-request-url-is-shown-to-paste · After connecting, the admin is given Slack's request URL and told where it goes
**When** Slack is connected, **the system shall** show the request URL Slack must send its events to, with a copy button, and say to paste it under Event Subscriptions and to add the four bot events, because Slack sends nothing until that is done.
- Status: unknown; open: q.legal-intake-settings-slack-request-url-step.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.which-ways-in-the-admin-picks · Whether a legal admin turns Slack's doorways on and off
**The system shall** listen on the Slack doorways q.legal-intake-settings-slack-doorways-switchable settles, and on no other.
- Status: conflict; open: q.legal-intake-settings-slack-doorways-switchable.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.the-reply-switches · How the four reply switches of the platform are set
**When** Clavia is deployed to Slack, **the system shall** set its four reply switches (reply within thread, thinking shown as emoji, chain of thought deleted, citations shown) as q.legal-intake-settings-slack-reply-switches settles.
- Status: unknown; open: q.legal-intake-settings-slack-reply-switches.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.which-version-runs · Which version of Clavia answers in a channel
**The system shall** run, in each connected channel, the version of Clavia q.legal-intake-settings-which-agent-version-a-channel-runs settles.
- Status: unknown; open: q.legal-intake-settings-which-agent-version-a-channel-runs.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so · A channel that is deploying, paused or failed says so, with the reason
**While** a channel's listener is being deployed, is paused, or failed to deploy, **the system shall** show that state on the channel, with the reason for a failure, and never show it as live.
- Status: unknown; open: q.legal-intake-settings-a-paused-or-failed-channel, q.legal-intake-settings-resume-or-retry.
- Example legal-intake-settings.connect-slack.x.the-bot-token-is-refused: Given Lena pastes a bot token that Slack has revoked. When Lena finishes the Slack set-up. Then Slack shows as failed, with the reason that Slack refused the token; what Lena can do from there is q.legal-intake-settings-resume-or-retry; nothing shows Slack as live, and no deployment record is left that says it is; read back: after Lena connects Slack again with a working token, Slack shows as connected.

#### legal-intake-settings.connect-slack.r.the-first-step · Whether Slack's set-up starts by installing a Clavia app
**The system shall** start Slack's set-up with the steps q.legal-intake-settings-slack-first-step settles.
- Status: unknown; open: q.legal-intake-settings-slack-first-step.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret · The request URL given to paste in Slack holds no secret and no internal address
**The system shall** give, as Slack's request URL, only the address the platform's webhook-url call returns for the connection, as q.legal-intake-settings-slack-request-url-what-it-holds settles, and never a token or an address Slack cannot reach.
- Status: unknown; open: q.legal-intake-settings-slack-request-url-what-it-holds.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.one-deployment-per-channel · One deployment of Clavia per channel
**If** Slack already has a deployment of Clavia (made from the app, made on the platform as QA's Clavia Slack was, or made by another legal admin or a retry at the same moment), **then the system shall** do what q.legal-intake-settings-one-deployment-per-channel settles, and never leave two listeners on one workspace, which would answer every ask twice.
- Status: unknown; open: q.legal-intake-settings-one-deployment-per-channel.
- Example legal-intake-settings.connect-slack.x.lena-connects-slack: Given Lena, a legal admin, has made the Slack app in her workspace and has its bot token and user token; Slack is not connected. When Lena pastes the two tokens on the Slack set-up and finishes it. Then the Slack connection is made, Clavia is deployed to it, and one deployment record joins them; the screen shows the request URL with a copy button, and says to paste it under Event Subscriptions and add the four bot events; Slack shows as connected only once the listener reads as live; read back: Lena reopens the set-up and sees Slack connected, the same request URL, and no second deployment.

#### legal-intake-settings.connect-slack.r.the-form-and-files-widen-the-grant · Connecting Slack also gives the app the create shortcut, the form, and posting files
**When** Slack is connected, **the system shall** also ask the workspace for the create shortcut, for presses on the app's messages, for reading files in its joined threads, and for posting files, and for nothing more.
- Status: decided; answered: q.legal-intake-settings-the-slack-grant-for-the-form-and-files.
- Example legal-intake-settings.connect-slack.x.the-wider-grant: Given Lena, a Legal Admin, connects the company's Slack workspace. When Slack shows the list of what the app asks for. Then the list holds, beside what the doorways need, the create shortcut for the request form, presses on the app's messages, reading files in its threads, and posting files; read back: in Slack, Priya finds Clavia's request form under the create shortcut.

#### legal-intake-settings.connect-slack.r.edits-are-heard-on-what-is-granted · Hearing an edit of a message asks the workspace for nothing more
**When** Slack is connected, **the system shall** hear an edit of a message that raised a request through the message events already asked for, and ask the workspace for nothing more, as the open question confirms.
- Status: unknown; open: q.legal-intake-settings-slack-edits-on-the-granted-events.
- Example legal-intake-settings.connect-slack.x.an-edit-needs-no-more: Given Lena connected Slack with the four bot events, and RQ-2310 was raised from Dev's message in #sales-deals. When Dev edits that message. Then Clavia hears the edit and sends Dev the edit note (q.legal-intake-settings-slack-edits-on-the-granted-events, recommended - with no further grant); read back: Slack's list of what the app asks for is the same as before.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-intake-settings.connect-slack.r.a-paused-or-failed-channel-says-so](../part-9-settings/legal-intake-settings/connect-slack.md) · A channel that is deploying, paused or failed says so, with the reason (unknown; open: q.legal-intake-settings-a-paused-or-failed-channel, q.legal-intake-settings-resume-or-retry).
- **copy**: n/a, a connection is never copied.
- **deleted-link**: [legal-intake-settings.connect-slack.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · It listens only on a connected workspace or mailbox, and says so on Settings when one is not (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- **empty-input**: [legal-intake-settings.connect-slack.r.the-first-step](../part-9-settings/legal-intake-settings/connect-slack.md) · Whether Slack's set-up starts by installing a Clavia app (unknown; open: q.legal-intake-settings-slack-first-step).
- **input-while-busy**: [legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace](../part-9-settings/legal-intake-settings/connect-slack.md) · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made, q.legal-intake-settings-where-slack-tokens-are-held).
- **outside**: [legal-intake-settings.connect-slack.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-slack.md) · Connecting Slack gives the app what the doorways, the form and files need, and nothing more (decided).
- **outside-must-not-hold**: [legal-intake-settings.connect-slack.r.the-request-url-holds-no-secret](../part-9-settings/legal-intake-settings/connect-slack.md) · The request URL given to paste in Slack holds no secret and no internal address (unknown; open: q.legal-intake-settings-slack-request-url-what-it-holds).
- **outside-value**: [legal-intake-settings.connect-slack.r.the-reply-switches](../part-9-settings/legal-intake-settings/connect-slack.md) · How the four reply switches of the platform are set (unknown; open: q.legal-intake-settings-slack-reply-switches).
- **part-done**: [legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace](../part-9-settings/legal-intake-settings/connect-slack.md) · Connecting Slack makes the connection, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-where-channels-are-connected, q.legal-intake-settings-how-a-channel-connection-is-made, q.legal-intake-settings-where-slack-tokens-are-held).
- **read-cap**: n/a, it reads nothing of the app.
- **same-time**: [legal-intake-settings.connect-slack.r.one-deployment-per-channel](../part-9-settings/legal-intake-settings/connect-slack.md) · One deployment of Clavia per channel (unknown; open: q.legal-intake-settings-one-deployment-per-channel).
- **server-check**: [legal-intake-settings.connect-slack.r.where-it-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · Where a legal admin connects Slack, and who sees it (conflict; open: q.legal-intake-settings-where-channels-are-connected).
- **time**: n/a, a connection holds until an admin removes it on the platform.
- **who-may**: [legal-intake-settings.connect-slack.r.where-it-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) · Where a legal admin connects Slack, and who sees it (conflict; open: q.legal-intake-settings-where-channels-are-connected).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-intake-settings-one-deployment-per-channel](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): What happens when a channel already has a deployment of Clavia? Two legal admins may finish Connect in two tabs, a lost answer may be retried, and QA already has a Clavia Slack deployment made on the platform. Two listeners on one workspace or mailbox answer every ask twice, to real people. If no answer: wait.
- [q.legal-intake-settings-resume-or-retry](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): What can a legal admin do from a paused or a failed channel, in the app? No source draws a button for it. Turning a paused channel back on restarts Clavia answering real people, and who may do it is a permission. If no answer: wait.
- [q.legal-intake-settings-slack-doorways-switchable](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): May a legal admin turn Slack's doorways on and off? On 2026-11-20 you settled five doorways and exactly one channel of legal's own. The design adds a step, Choose how people reach Clavia, with Direct messages, @Mentions and Dedicated channels as boxes to tick, and any number of dedicated channels. Nothing on the platform switches a doorway today: which messages arrive is set by the events the admin adds in Slack. If no answer: wait.
- [q.legal-intake-settings-slack-reply-switches](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): The platform's Slack deployment has four switches, and each one changes what Clavia posts to real people in Slack - reply within thread, show thinking as emoji reactions, delete chain of thought messages, show citations. All four are on in QA today. Does the admin see them? If no answer: wait.
- [q.legal-intake-settings-slack-request-url-what-it-holds](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): The request URL the admin pastes into Slack is the platform's webhook address with the trigger automation's id (/api/slack/workflow/connections/data/<automation id>/1, seen on QA 2026-11-21), so every new deploy gives a new URL to paste again. Is that address the one Slack must reach on every environment, never an internal or test host, and does it carry nothing that lets someone else post as the connection? If no answer: wait.
- [q.legal-intake-settings-slack-what-clavia-may-read](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): What may Clavia read in a Slack workspace? This page said the messages that tag it or legal's group, legal's own channel, its own direct messages, a channel's member list and a member's profile email, and nothing more. On 2026-11-20 you narrowed the doorways to a mention of Clavia only. The backend note's Slack app asks for more - files:read, reactions:write, the full history of public and private channels and direct messages, and channels:join - so Clavia could read files and every message of every channel it is in. If no answer: wait.
- [q.legal-intake-settings-the-slack-grant-for-the-form-and-files](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Connecting Slack asks the workspace for what the doorways need and nothing more. The Slack request form, Clavia's buttons, files coming in from replies and files posted with updates each need a further grant from the workspace (a shortcut, presses on the app's messages, reading files, posting files). Does connecting Slack ask for them? If no answer: wait.
- [q.legal-intake-settings-where-channels-are-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Where does a legal admin connect Slack and Gmail now, and who sees it? On 2026-11-20 you chose a Channels tab of its own in Settings, gated to a Legal Admin. The design shared on 2026-11-21 puts it under Deployments in the account menu, beside Settings, and draws it for everyone. Underneath, connecting needs the right to deploy Clavia and to make connections on the platform. If no answer: wait.
- [q.legal-intake-settings-where-slack-tokens-are-held](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): The design's step Add your tokens has Save tokens, and the connection is made only at Finish setup. What does Save tokens do, and where are the bot token and the user token held until then? They are secrets that let anyone act as the Slack app. If no answer: wait.
- [q.legal-intake-settings-which-agent-version-a-channel-runs](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, open): Which version of Clavia answers people in Slack and Gmail? QA's Clavia Slack runs Clavia's newest draft (agent version -1), so a change to Clavia's instructions reaches the channels at once. The platform can instead pin one published version. If no answer: wait.
- [q.legal-request-channel-where-each-channel-is-connected](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Where is Slack, Teams and legal's mailbox connected, and who connects it? Today Settings › Connectors has only Outlook, SharePoint and DocuSign: on 2026-11-16 the PM kept those three and dropped the rest (q.settings-app-the-other-eight-connectors), so a channel row would be new. The platform makes each connection outside the app. A mention can come from anywhere, so the Slack and Teams apps must be in every channel where legal may be named. If no answer: wait.
- [q.legal-request-channel-which-is-legals-own](../part-9-settings/legal-intake-settings/connect-slack.md) (one-way door, answered): Which Slack channel is legal's own, who names it, and how many may there be? Settings is open to anyone signed in, and every line in that channel gets a reply from Clavia. If no answer: wait.
- [q.legal-intake-settings-a-paused-or-failed-channel](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): What words does a channel show while it is being connected, when it is paused, and when it failed? The design draws only not connected and live. The platform leaves a new listener paused until its record turns it on, and a token can be refused. This asks the words only; what a legal admin can do from a paused or failed channel is q.legal-intake-settings-resume-or-retry. If no answer: Connecting… while it runs, Paused, and Failed with the reason.
- [q.legal-intake-settings-how-a-channel-connection-is-made](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): How does the app make the Slack and Gmail connections? The backend note opens the platform's connect page in a popup (/runtime-auth/new/slack) and takes the connection's id from its message. The design asks for the bot and user tokens on the app's own screen, which needs a call that makes a connection from them, and the note names none. Where the tokens are held meanwhile is q.legal-intake-settings-where-slack-tokens-are-held, a one-way door of its own; this one stays two-way because its default, the popup, never puts a token in the app. If no answer: the platform's popup, opened from the set-up, for both channels.
- [q.legal-intake-settings-slack-edits-on-the-granted-events](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): To answer an edit of a Slack message that raised a request, the app must hear the edit. Does Slack send it on the message events already asked for (for channels, private channels and direct messages), in every place a request can be raised, and can the private note be sent with the grants already asked for? If no answer: yes: the edit comes on the events already asked for, and nothing more is asked.
- [q.legal-intake-settings-slack-first-step](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): The design's Slack set-up starts with Download the Clavia app, from Settings › Get App & Extension. That tab holds only the Word add-in since Atlas LB-629, and Slack needs nothing installed from the app. What is this step? If no answer: drop it: the set-up starts with making the Slack app.
- [q.legal-intake-settings-slack-request-url-step](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): Where does the step that gives Slack's request URL go? Slack sends nothing until the admin pastes it under Event Subscriptions and adds the four bot events. The design has no such step. If no answer: a step after the tokens, with the URL, a copy button and the paste steps, and I've pasted it.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
