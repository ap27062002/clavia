---
id: book.answer-legal-intake-settings-connect-gmail-mailbox
kind: generated
title: What happens when someone does this: Set up a Gmail plugin so Clavia hears its intake mailbox
status: generated
---

# What happens when: Set up a Gmail plugin so Clavia hears its intake mailbox

Action `legal-intake-settings.connect-gmail-mailbox`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-gmail-mailbox.md](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Finish, at Turn it on" on Settings (ours: not built yet. The last step of a Gmail setup); "×, on a mailbox of the Choose a connection list; none on a mailbox a live plugin uses" on Settings (ours: not built yet. In a Gmail or Outlook setup); Legal admin (side × level: Legal access, Admin (the Legal Admins team)).
- **Where the code starts it:** `screen.settings.plugin-setup-gmail-finish`, `screen.settings.plugin-setup-mailbox-hide`.
- **Its own rules:** 12 (11 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin sets up a Gmail plugin from Settings › Plugins: it
connects one shared intake mailbox by Google sign-in, in two steps, and Clavia then picks up every
request sent to it. There may be several Gmail plugins (dec.2026-12-02.several-plugins-of-one-kind).
The Outlook plugin's setup is the same with a Microsoft sign-in
(legal-intake-settings.connect-outlook-mailbox).

(from [part-9-settings/legal-intake-settings/connect-gmail-mailbox.md](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md))

## 2. Rules it follows

#### legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected · It listens only where a Gmail plugin is Live
**While** no Gmail plugin is Live on a mailbox, **the system shall** let mail to it reach nobody; on Plugins a stopped one reads Disconnected, and an unfinished setup leaves no row.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.not-connected: Given no Gmail plugin is Live on legal@lumen.com. When Omar mails legal@lumen.com. Then Clavia hears nothing and does not reply; read back: Plugins shows no Live Gmail.

#### legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read · Connecting a Gmail mailbox gives the app only what the doorways need
**When** Gmail is linked, **the system shall** hold that one Gmail mailbox's new mail and the right to reply from it, nothing else.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.what-is-granted: Given Lena, a legal admin, connects a Gmail mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: the place where channels are connected shows Gmail as Connected.

#### legal-intake-settings.connect-gmail-mailbox.r.which-mailbox · Each Gmail plugin listens to one shared intake mailbox, never a person's own
**When** a Gmail plugin is set up, **the system shall** read the one shared intake mailbox it signed in as, and no person's own inbox.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.what-is-granted: Given Lena, a legal admin, connects a Gmail mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: the place where channels are connected shows Gmail as Connected.

#### legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens
**When** Finish is pressed at the end of a Gmail setup, **the system shall** put Clavia on the picked mailbox, save the deployment record that joins Clavia, the connection and the listener, and show the plugin Live only once the listener reads as live. A second press while it runs starts nothing new.
- Status: unknown; open: q.legal-intake-settings-how-a-channel-connection-is-made.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena is a legal admin; the tenant has no Gmail connection. When Lena adds Gmail, presses + Add a connection, types legal@ and then legal@lumen.com, signs in, presses Continue and Finish. Then legal@ is refused with Enter a valid email address; legal@lumen.com is added at the top of the list and picked, and the step sums up Using legal@lumen.com; the toast Clavia is listening to legal@lumen.com shows; read back: Gmail's page shows legal@lumen.com as a chip under Intake inbox, and a mail to it from anyone is heard.

#### legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox · A live email plugin's page shows its intake mailbox
**While** a Gmail or Outlook plugin is Live, **the system shall** show, under Intake inbox on its page, the mailbox it signed in as, as a chip, and nothing to paste.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena is a legal admin; the tenant has no Gmail connection. When Lena adds Gmail, presses + Add a connection, types legal@ and then legal@lumen.com, signs in, presses Continue and Finish. Then legal@ is refused with Enter a valid email address; legal@lumen.com is added at the top of the list and picked, and the step sums up Using legal@lumen.com; the toast Clavia is listening to legal@lumen.com shows; read back: Gmail's page shows legal@lumen.com as a chip under Intake inbox, and a mail to it from anyone is heard.

#### legal-intake-settings.connect-gmail-mailbox.r.always-cc · Always CC is set on the plugin's page
**When** Clavia replies from a Gmail or Outlook plugin's mailbox to an ask sent to it, **the system shall** copy that plugin's Always CC as legal-plugin.set-always-cc.r.who-is-copied-and-on-what says, and nobody else.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena is a legal admin; the tenant has no Gmail connection. When Lena adds Gmail, presses + Add a connection, types legal@ and then legal@lumen.com, signs in, presses Continue and Finish. Then legal@ is refused with Enter a valid email address; legal@lumen.com is added at the top of the list and picked, and the step sums up Using legal@lumen.com; the toast Clavia is listening to legal@lumen.com shows; read back: Gmail's page shows legal@lumen.com as a chip under Intake inbox, and a mail to it from anyone is heard.

#### legal-intake-settings.connect-gmail-mailbox.r.which-senders-are-heard · Whose mail the mailbox hears
**When** mail is sent or copied to legal's mailbox, **the system shall** hear it, from any sender, and set no sender filter on the deployment.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena is a legal admin; the tenant has no Gmail connection. When Lena adds Gmail, presses + Add a connection, types legal@ and then legal@lumen.com, signs in, presses Continue and Finish. Then legal@ is refused with Enter a valid email address; legal@lumen.com is added at the top of the list and picked, and the step sums up Using legal@lumen.com; the toast Clavia is listening to legal@lumen.com shows; read back: Gmail's page shows legal@lumen.com as a chip under Intake inbox, and a mail to it from anyone is heard.

#### legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox · A mailbox another live plugin uses may be picked again, and then Clavia answers twice
**When** a legal admin picks, at Choose a connection, a mailbox another live plugin already listens to, **the system shall** allow it, and both plugins hear and answer every mail to it.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena is a legal admin; the tenant has no Gmail connection. When Lena adds Gmail, presses + Add a connection, types legal@ and then legal@lumen.com, signs in, presses Continue and Finish. Then legal@ is refused with Enter a valid email address; legal@lumen.com is added at the top of the list and picked, and the step sums up Using legal@lumen.com; the toast Clavia is listening to legal@lumen.com shows; read back: Gmail's page shows legal@lumen.com as a chip under Intake inbox, and a mail to it from anyone is heard.

#### legal-intake-settings.connect-gmail-mailbox.r.the-two-steps · Gmail setup is two steps: choose a mailbox, then turn it on
**When** a legal admin sets up Gmail, **the system shall** show the step Choose a connection, Pick the mailbox Clavia listens to, or add a new one., listing the tenant's mailboxes as a radio list with Continue and + Add a connection, or There is no Gmail connection on this tenant yet. with + Add a connection when there is none, then the step Turn it on, Clavia starts picking up requests sent to that inbox.; and **when** Finish is pressed, **the system shall** close setup, set the plugin Live, and show the toast Clavia is listening to {Mailbox}.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena is a legal admin; the tenant has no Gmail connection. When Lena adds Gmail, presses + Add a connection, types legal@ and then legal@lumen.com, signs in, presses Continue and Finish. Then legal@ is refused with Enter a valid email address; legal@lumen.com is added at the top of the list and picked, and the step sums up Using legal@lumen.com; the toast Clavia is listening to legal@lumen.com shows; read back: Gmail's page shows legal@lumen.com as a chip under Intake inbox, and a mail to it from anyone is heard.

#### legal-intake-settings.connect-gmail-mailbox.r.the-mailbox-sign-in · + Add a connection signs in as the team's legal mailbox
**When** a legal admin presses + Add a connection, **the system shall** open Sign in with Google for Gmail, or Sign in with Microsoft for Outlook, saying Sign in as your team's legal mailbox and Use the shared inbox people send legal requests to, not your own account., with an Email box that refuses an invalid address with Enter a valid email address; and once the sign-in succeeds, **the system shall** add the mailbox at the top of the list, pick it, and sum the step up as Using and the address.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-connects-gmail: Given Lena is a legal admin; the tenant has no Gmail connection. When Lena adds Gmail, presses + Add a connection, types legal@ and then legal@lumen.com, signs in, presses Continue and Finish. Then legal@ is refused with Enter a valid email address; legal@lumen.com is added at the top of the list and picked, and the step sums up Using legal@lumen.com; the toast Clavia is listening to legal@lumen.com shows; read back: Gmail's page shows legal@lumen.com as a chip under Intake inbox, and a mail to it from anyone is heard.

#### legal-intake-settings.connect-gmail-mailbox.r.hide-a-mailbox · The × on a mailbox hides it from the list, and a mailbox in use has none
**When** a legal admin presses the × on a mailbox in the Choose a connection list, **the system shall** take it off that list only and delete no connection; and **while** a live plugin uses a mailbox, **the system shall** show no × on it.
- Status: decided.
- Example legal-intake-settings.connect-gmail-mailbox.x.lena-hides-an-old-mailbox: Given the tenant has the mailboxes old-legal@lumen.com and legal@lumen.com; a live Gmail plugin uses legal@lumen.com. When Lena adds Gmail 2 and presses × on old-legal@lumen.com. Then old-legal@lumen.com leaves the list and its connection is not deleted; legal@lumen.com shows no ×; read back: the platform still holds the old-legal@lumen.com connection.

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

- **call-fails**: [legal-intake-settings.connect-gmail-mailbox.r.shows-listening-and-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · A live email plugin's page shows its intake mailbox (decided).
- **changed-while-open**: n/a, Team name for emails is one value; the save that lands last is the one kept.
- **copy**: n/a, a connection is never copied.
- **deleted-link**: [legal-intake-settings.connect-gmail-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · It listens only where a Gmail plugin is Live (decided).
- **empty-input**: [legal-intake-settings.connect-gmail-mailbox.r.the-two-steps](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Gmail setup is two steps: choose a mailbox, then turn it on (decided).
- **input-while-busy**: [legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-how-a-channel-connection-is-made).
- **outside**: [legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting a Gmail mailbox gives the app only what the doorways need (decided).
- **outside-must-not-hold**: [legal-intake-settings.connect-gmail-mailbox.r.always-cc](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Always CC is set on the plugin's page (decided).
- **outside-value**: [legal-intake-settings.connect-gmail-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting a Gmail mailbox gives the app only what the doorways need (decided).
- **part-done**: [legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-how-a-channel-connection-is-made).
- **read-cap**: n/a, it reads nothing of the app.
- **same-time**: [legal-intake-settings.connect-gmail-mailbox.r.one-deployment-per-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · A mailbox another live plugin uses may be picked again, and then Clavia answers twice (decided).
- **server-check**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **time**: n/a, a plugin holds until a legal admin disconnects it.
- **who-may**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 10. Open questions on the way

- [q.legal-intake-settings-gmail-always-cc](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) (one-way door, answered): Should a legal admin keep an Always CC list, copied on every reply Clavia sends from legal's mailbox? The design draws one, with people from the directory and any typed address. A CC list sends every reply, and what it says about a contract, to more people, including addresses outside the company. Nothing in the platform's Gmail deployment copies anyone today, and the book has no answer on who a mail reply is addressed to. If there is a list, where it is kept, who sees it and what erases it are part of the answer. If no answer: wait.
- [q.legal-intake-settings-how-a-channel-connection-is-made](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): How does the app make the Slack and Gmail connections? The backend note opens the platform's connect page in a popup (/runtime-auth/new/slack) and takes the connection's id from its message. The design asks for the bot and user tokens on the app's own screen, which needs a call that makes a connection from them, and the note names none. Where the tokens are held meanwhile is q.legal-intake-settings-where-slack-tokens-are-held, a one-way door of its own; this one stays two-way because its default, the popup, never puts a token in the app. If no answer: the platform's popup, opened from the set-up, for both channels.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
