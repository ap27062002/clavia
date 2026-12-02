---
id: book.answer-legal-intake-settings-connect-outlook-mailbox
kind: generated
title: What happens when someone does this: Set up an Outlook plugin so Clavia hears its intake mailbox
status: generated
---

# What happens when: Set up an Outlook plugin so Clavia hears its intake mailbox

Action `legal-intake-settings.connect-outlook-mailbox`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-9-settings/legal-intake-settings/connect-outlook-mailbox.md](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`).
- **Started from:** "Finish, at Turn it on" on Settings (ours: not built yet. The last step of an Outlook setup); Legal admin (side × level: Legal access, Admin (the Legal Admins team)).
- **Where the code starts it:** `screen.settings.plugin-setup-outlook-finish`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A legal admin sets up an Outlook plugin from Settings › Plugins, as
a Gmail one is set up (legal-intake-settings.connect-gmail-mailbox) but with Sign in with Microsoft,
and mail sent or copied to its intake mailbox becomes an ask. It is not the Outlook row on
Connectors, which is each person's own for Email with Outlook (dec.2026-11-16.connector-levels); the
two stay as they are (dec.2026-12-02.plugins-under-connections).

(from [part-9-settings/legal-intake-settings/connect-outlook-mailbox.md](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md))

## 2. Rules it follows

#### legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected · It reads no mail where no Outlook plugin is Live
**While** no Outlook plugin is Live on an intake mailbox, **the system shall** read no mail there, and Plugins shows a Disconnected one as Disconnected.
- Status: decided.
- Example legal-intake-settings.connect-outlook-mailbox.x.not-connected: Given Outlook 2 was disconnected; it listened on intake@lumen.com. When Omar mails intake@lumen.com. Then no mail is read there and Omar gets no reply; read back: Plugins shows Outlook 2 as Disconnected.

#### legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read · Connecting an Outlook mailbox gives the app only what the doorways need
**When** Outlook grants access, **the system shall** take that one Outlook mailbox's new mail and the right to reply from it only.
- Status: decided.
- Example legal-intake-settings.connect-outlook-mailbox.x.what-is-granted: Given Lena, a legal admin, connects an Outlook mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: Settings › Connectors shows an Outlook mailbox as Connected.

#### legal-intake-settings.connect-outlook-mailbox.r.which-mailbox · Each Outlook plugin listens to its own shared intake mailbox
**When** a legal admin sets up an Outlook plugin, **the system shall** listen on the shared mailbox it signed in as, never on a person's own, in the two steps and with the sign-in and × of legal-intake-settings.connect-gmail-mailbox, Sign in with Microsoft in place of Google, and the toast Clavia is listening to {Mailbox}.
- Status: decided.
- Example legal-intake-settings.connect-outlook-mailbox.x.what-is-granted: Given Lena, a legal admin, connects an Outlook mailbox on the platform. When the platform shows what the app asks to read. Then it lists the new mail of that one mailbox, and replying from it, and nothing else; read back: Settings › Connectors shows an Outlook mailbox as Connected.

#### legal-intake-settings.connect-outlook-mailbox.r.the-team-name-for-emails · A legal admin sets the team name emails sign off with, on the mailbox connection
**When** a legal admin fills in Team name for emails on the Outlook mailbox connection in Settings and saves it, **the system shall** keep it as legal-intake-settings.f.email-team-name, the name every email from legal's mailbox signs off with; **while** it is empty, emails sign off with the company name plus Legal.
- Status: decided.
- Example legal-intake-settings.connect-outlook-mailbox.x.lena-names-the-team: Given the company name is Acme, and legal's Outlook mailbox is connected with Team name for emails empty. When Lena, a legal admin, sets Team name for emails to Acme Legal and Commercial, and saves. Then emails Clavia sends from then on sign off Kind regards, Acme Legal and Commercial; before the save they signed off Kind regards, Acme Legal; read back: after a reload the field still reads Acme Legal and Commercial.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-plugin.refresh.r.a-rejected-token-disconnects](../part-9-settings/legal-plugin/refresh.md) · A token the provider rejects turns the plugin Disconnected (decided).
- **changed-while-open**: n/a, Team name for emails is one value; the save that lands last is the one kept.
- **copy**: n/a, a connection is never copied.
- **deleted-link**: [legal-intake-settings.connect-outlook-mailbox.r.listens-only-where-connected](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · It reads no mail where no Outlook plugin is Live (decided).
- **empty-input**: [legal-intake-settings.connect-gmail-mailbox.r.the-two-steps](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Gmail setup is two steps: choose a mailbox, then turn it on (decided).
- **input-while-busy**: [legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-how-a-channel-connection-is-made).
- **outside**: [legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · Connecting an Outlook mailbox gives the app only what the doorways need (decided).
- **outside-must-not-hold**: n/a, connecting sends nothing to people.
- **outside-value**: [legal-intake-settings.connect-outlook-mailbox.r.what-the-app-may-read](../part-9-settings/legal-intake-settings/connect-outlook-mailbox.md) · Connecting an Outlook mailbox gives the app only what the doorways need (decided).
- **part-done**: n/a, it writes nothing of the app's.
- **read-cap**: n/a, it reads nothing of the app.
- **same-time**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **server-check**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).
- **time**: n/a, a plugin holds until a legal admin disconnects it.
- **who-may**: [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-plugin.refresh.r.a-rejected-token-disconnects](../part-9-settings/legal-plugin/refresh.md) · A token the provider rejects turns the plugin Disconnected (decided).
- [legal-intake-settings.connect-gmail-mailbox.r.the-two-steps](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Gmail setup is two steps: choose a mailbox, then turn it on (decided).
- [legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox](../part-9-settings/legal-intake-settings/connect-gmail-mailbox.md) · Connecting Gmail signs in as the legal mailbox, puts Clavia on it, and calls it connected only once it listens (unknown; open: q.legal-intake-settings-how-a-channel-connection-is-made).
- [legal-plugin.r.only-a-legal-admin](../part-9-settings/legal-plugin/00-about.md) · Only a legal admin sees Plugins, and the server refuses everyone else (decided).

## 10. Open questions on the way

- [q.legal-intake-settings-how-a-channel-connection-is-made](../part-9-settings/legal-intake-settings/connect-slack.md) (two-way door, open): How does the app make the Slack and Gmail connections? The backend note opens the platform's connect page in a popup (/runtime-auth/new/slack) and takes the connection's id from its message. The design asks for the bot and user tokens on the app's own screen, which needs a call that makes a connection from them, and the note names none. Where the tokens are held meanwhile is q.legal-intake-settings-where-slack-tokens-are-held, a one-way door of its own; this one stays two-way because its default, the popup, never puts a token in the app. If no answer: the platform's popup, opened from the set-up, for both channels.

See also: [the legal-intake-settings page](../part-9-settings/legal-intake-settings/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
