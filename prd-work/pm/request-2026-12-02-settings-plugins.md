---
who: Nishtha Sharma
date: 2026-12-02
kind: request
part: part-9-settings
feature: feat.intake-channels
source: shared in chat as a Word file, "Clavia Settings — PRD.docx", with the words "this is the prd for settings. these are the feautres I want to build. Also pick the protoype which is mentioend in the doc", and then "keep the scope of chnage limited to prd and dont add anyhting extra which is present in prototype"
authority: Nishtha Sharma is a PM for Intake part 2 (said in chat 2026-11-21, "consider me as PM"). Her words decide what is new here. The prototype the doc names (https://claude.ai/artifact/UU569c4ygsnaX1UdisNy4g, live build clavia-settings.vercel.app) is kept in prototype/settings-v1 as a screens reference only; by her words, nothing it shows beyond this doc is taken
---

# Request: Settings — Notifications, Plugins, and Get App & Extension

Her words in chat, as given:

this is the prd for settings. these are the feautres I want to build. Also pick the protoype which is mentioend in the doc

keep the scope of chnage limited to prd and dont add anyhting extra which is present in prototype

The doc's text, word for word (converted from the Word file; its tables are flattened to one cell per line):

> Clavia Settings — PRD
> Dec 2, 2026 · @Nishtha
> These are the functional requirements for building Settings as shown in the prototype (live build: clavia-settings.vercel.app). Copy, step order and states below match the prototype; where the prototype fakes a backend call, the requirement says what the real one must do.
> Keep what is already built. Every settings page and option that already exists in the app stays as it is. The pages in this PRD (Notifications, Plugins, Get App & Extension) are added alongside them in the same Settings menu; nothing existing is removed, renamed or replaced.
> Users and roles
> Every signed-in user sees Notifications and Get App & Extension; only legal admins see and change Plugins.
> Area
> Non-admin
> Legal admin
> Notifications
> Own settings only
> Own settings only
> Plugins list, detail pages, setup
> Hidden
> Full access
> New plugin, Disconnect, Re-authorize, Refresh connection
> No
> Yes
> Get App & Extension
> Install and remove for themselves
> Install and remove for themselves
> 	•	A non-admin's notification for a plugin can be switched on only while a legal admin keeps that plugin connected.
> 	•	"Created by" on a plugin is the legal admin who last set it up or reconnected it.
> 	•	Non-admins never see Plugins: the Connections group is left out of their Settings menu, the account menu's Settings item opens Notifications for them, and a direct link to a Plugins route opens Notifications instead.
> Settings shell and navigation
> Settings opens in place of the green app rail, with its own menu on the left and the page centred on the right.
> Entry points
> 	•	Account menu (user at the foot of the rail) › Settings → opens Settings on Plugins.
> 	•	A direct link to any Settings route.
> 	•	"Open Get App & Extension" inside a setup flow → opens Get App & Extension.
> Menu (top to bottom)
> 	•	‹ Back to app — returns to the last app page the user was on before Settings. If they arrived by link, it goes to the app home.
> 	•	Search settings — filters menu items as the user types (case-insensitive). It matches item names only, not words inside pages. A group with no matching item is hidden. No match shows "No settings match". Clearing the box shows everything again.
> 	•	Notifications — no group label.
> 	•	Connections label → Plugins, with the count of live plugins on the right.
> 	•	Apps label → Get App & Extension.
> 	•	Footer — the user's avatar (initials) and name, fixed to the bottom above a hairline.
> Existing settings items keep their current groups and order; the items above are added to the menu, not swapped in for what is there.
> Behaviour
> 	•	The current page's menu item is shown as selected.
> 	•	The menu scrolls on its own if it outgrows the window; the footer stays fixed.
> 	•	The app rail is hidden while Settings is open and returns on Back to app.
> 	•	Page content is centred in the space right of the menu.
> Routes
> Route
> Page
> #settings/notifications
> Notifications
> #settings/plugins
> Plugins list
> #settings/plugins/<id>
> One plugin's page
> #settings/apps
> Get App & Extension
> Notifications
> Each user chooses, per plugin, whether they get two notifications, and when the daily digest arrives. Settings save as soon as they change; there is no Save button.
> Requests assigned to me — "A message when a request is given to you"
> 	•	One row per notification plugin: Slack, Microsoft Teams, Gmail, Outlook (Word is not a notification channel).
> 	•	Each row: plugin logo, plugin name, on/off switch.
> Daily digest — "One message with where your requests stand"
> 	•	First row: clock icon, Send at, and a time dropdown.
> 	•	Then the same four plugin rows with switches.
> Send at dropdown
> 	•	Options: every hour of the day, 12:00 AM to 11:00 PM (24 options). Default 9:00 AM.
> 	•	The list matches the field's width, shows 7 options at a time and scrolls for the rest.
> 	•	On open it scrolls to the selected time, which carries a tick.
> 	•	Picking a time closes the list and saves. Clicking outside closes it without change.
> 	•	The time is always in the user's own time zone.
> 	•	The Send at row is greyed out when no plugin has the digest switched on and is live.
> When a plugin is disconnected by a legal admin
> 	•	Its row is greyed out, shows "Disconnected by your admin" under the name, and its switch is off and disabled.
> 	•	The user's previous choice is kept and comes back when the legal admin reconnects the plugin.
> Defaults for a new user
> 	•	Requests assigned to me and Daily digest: on for messaging apps (Slack, Microsoft Teams), off for email (Gmail, Outlook).
> 	•	Send at: 9:00 AM in the user's time zone.
> Plugins list
> Legal admins see every plugin on the tenant in one table, filter it, and open or add plugins from here.
> Header: title "Plugins" and one primary button, + New plugin, which opens the plugin directory.
> Filters
> 	•	Pill tabs: All, Chat, Email, Document, each with a count of plugins of that kind. The selected tab is solid dark.
> 	•	Search plugins box on the right filters rows by plugin name as the user types. It works together with the selected tab.
> 	•	No matching rows → "No plugins match."
> Table columns
> Column
> Shows
> Name
> Plugin logo + name (e.g. Slack, Slack 2)
> Kind
> Chat, Email or Document
> Status
> Live (green tick) or Disconnected (grey ring) — only these two states
> Created by
> Initials avatar + name of the legal admin who set it up
> 	•	Clicking anywhere on a row (or Enter on a focused row) opens that plugin's page.
> 	•	Rows are separated by hairlines; there is no outer box.
> Rows have no ⋯ menu or other row actions.
> New plugin directory
> New plugin is the only way to create a plugin; it always starts a fresh instance and never opens an existing one.
> 	•	Dialog "Directory of plugins", subtitle "Browse the places Clavia can work".
> 	•	Five rows, each with logo, name, one-line description and a + button:
> Plugin
> Description
> Slack
> Let your team send requests to Clavia from Slack.
> Microsoft Teams
> Let your team send requests to Clavia from Teams.
> Microsoft Word
> Review and redline in Word itself, beside the document.
> Gmail
> Clavia picks up intake requests sent to your team inbox in Gmail.
> Outlook
> Clavia picks up intake requests sent to your team inbox in Outlook.
> Clicking +
> 	•	Slack, Teams, Gmail, Outlook: creates a new instance named after the next free number ("Slack 2", "Slack 3"…), shows a toast confirming it was added, and opens its setup dialog.
> 	•	The new instance is Disconnected and does not appear in the list until setup finishes. Closing setup part-way leaves no row behind.
> 	•	A new instance copies the tenant's existing connections for Slack, Gmail and Outlook, so the legal admin can reuse one. A new Teams instance starts with no Microsoft account, so it always asks for sign-in.
> 	•	Microsoft Word: works the same way — a legal admin can add a second Word plugin ("Microsoft Word 2"), which opens the Word setup.
> 	•	The X or clicking outside closes the directory.
> Slack setup
> Slack setup is four steps in one dialog, "Set up Slack 2"; each step shows its own actions only while it is current.
> How the step list behaves (all setup flows)
> 	•	Steps are numbered. Done steps show a tick and a one-line summary of what was chosen; the current step shows its actions; later steps are greyed.
> 	•	Each step moves forward only through its own button. There is no Back between steps; closing the dialog keeps progress for this session.
> 	•	If the Clavia app is already installed, setup opens on step 2.
> 	•	Download the Clavia app — "Install it from Settings › Get App & Extension."
> 	•	Open Get App & Extension closes the dialog and opens that page. Installing the Slack app there shows a toast confirming the install, with Continue setup, which reopens setup on step 2.
> 	•	I've installed it moves on.
> 	•	Create an app in your Slack workspace — "Follow the setup guide to create the Clavia app in Slack and install it to your workspace."
> 	•	Read the setup guide ↗ opens the guide in a new tab. The setup guides (Slack, Teams, Word admin guide) come later; build the buttons now and add their links when the guides are ready.
> 	•	I've created the app moves on.
> 	•	Choose a Slack connection — "Use one of your existing Slack connections, or create a new one."
> 	•	With connections: a radio list (logo + name, first selected); Use this connection and + Create new connection. Done summary: "Using Lumen workspace".
> 	•	With none: "You don't have any Slack connections yet. Create one to continue." and + Create new connection.
> 	•	Choose how people reach Clavia — "Pick one or more ways your team can send requests in Slack."
> 	•	Three switches: Direct messages (on), @Mentions (on), Dedicated channels (off).
> 	•	Finish with all three off shows "Pick at least one way people reach Clavia."
> 	•	Finish closes setup, sets the plugin Live, adds it to the list, and shows a toast confirming the plugin is live.
> New Slack connection form
> Page 1 — details (all required):
> Field
> Type
> Help text
> Connection name
> Text, prefilled "Clavia — Slack connection"
> A name for this connection, so you can tell it apart from others.
> Bot Token
> Secret, with show/hide
> Starts with xoxb-. In your Slack app, under OAuth & Permissions.
> User Token
> Secret, with show/hide
> Starts with xoxp-. On the same page, under the bot token.
> Client Secret
> Secret, with show/hide
> In your Slack app, under Basic Information › App Credentials.
> 	•	Create stays greyed out and can't be clicked until every required field has a value; it enables as soon as the last one is filled and greys out again if one is cleared.
> 	•	Cancel returns to the setup steps.
> Page 2 — after Create, in the same dialog:
> 	•	"Add these URLs to your Slack app" — "Paste them under Interactivity & Shortcuts and Event Subscriptions."
> 	•	Interactivity request URL and Event subscriptions request URL, each read-only with a copy button (https://hooks.clavia.ai/slack/<connection id>/interactivity and …/events).
> 	•	‹ Back to details returns to page 1 with the values kept; saving again updates the same connection, it does not create a second one.
> 	•	Done returns to setup on step 4, with the new connection selected.
> Microsoft Teams setup
> Teams needs two connections — a Microsoft account (OAuth) and an Azure Bot — and setup walks through both in six steps in one dialog.
> 	•	Download the Clavia app — same as Slack step 1, for the Teams app.
> 	•	Register an app for Microsoft Teams — "Follow the setup guide to register the Clavia bot in Azure and add it to Teams."
> 	•	Read the setup guide ↗ and I've registered the app.
> 	•	Sign in with Microsoft — "Use the Microsoft 365 admin account for your organisation."
> 	•	Sign in with Microsoft opens the Microsoft sign-in: "Sign in with your Microsoft 365 admin account" — "Clavia asks to read and send messages in Teams for your organisation." with an Email field (placeholder admin@yourcompany.com).
> 	•	Continue with an invalid email shows "Enter a valid email address". Cancel returns to the steps.
> 	•	On success the step completes on its own. Done summary: "Signed in as grace@lumen.law".
> 	•	Add your app credentials — "Paste the App ID and client secret from the bot you registered."
> 	•	Open Azure portal opens the Azure Bot create page in a new tab.
> 	•	Add app credentials opens the Azure Bot form (below). Done summary: "Using Azure Bot – Lumen 2".
> 	•	Add the messaging endpoint — "Clavia created a messaging endpoint from your credentials. Add it to your Azure bot so Teams can send messages to Clavia."
> 	•	Read-only endpoint https://hooks.clavia.ai/teams/<bot id>/messages with a copy button.
> 	•	Hint: "In your Azure bot, go to Configuration and paste this as the Messaging endpoint."
> 	•	I've added the endpoint moves on.
> 	•	Choose how people reach Clavia — same three switches, validation and Finish as Slack. A toast confirms the plugin is live.
> Azure Bot form ("New Azure Bot connection")
> Page 1 — details (all required):
> Field
> Type
> Help text
> Connection name
> Text
> For example Azure Bot – Lumen.
> App type
> Single tenant / Multi tenant (radio, Single tenant default)
> The type you picked when you created the bot.
> Microsoft App ID
> Text
> On your Azure bot, under Settings › Configuration.
> Client secret
> Secret, with show/hide
> Certificates & secrets › New client secret. Copy its Value; Azure shows it only once.
> Tenant ID
> Text — shown only for Single tenant
> The App Tenant ID, on the same Configuration page.
> 	•	Button is Save (not Create). Save stays greyed out until every required field shown is filled. Tenant ID counts only when Single tenant is selected.
> Page 2 — after Save:
> 	•	"Add this URL to your Azure bot" — "Paste it as the messaging endpoint under Settings › Configuration. Then add Microsoft Teams under Channels."
> 	•	Messaging endpoint with copy button; ‹ Back to details and Done. Done returns to setup on step 5.
> Gmail and Outlook setup
> Email plugins connect one shared intake mailbox by OAuth in two steps; Clavia then picks up every request sent to it.
> 	•	Choose a connection — "Pick the mailbox Clavia listens to, or add a new one."
> 	•	Existing mailboxes as a radio list; each has an × to remove it from the list. Continue and + Add a connection.
> 	•	None yet: "There is no Gmail connection on this tenant yet." with + Add a connection.
> 	•	Add a connection opens "Sign in with Google" (Gmail) or "Sign in with Microsoft" (Outlook): "Sign in as your team's legal mailbox" — "Use the shared inbox people send legal requests to, not your own account." Email field (placeholder legal@yourcompany.com), invalid email → "Enter a valid email address".
> 	•	After sign-in the new mailbox is added to the top of the list and selected. Done summary: "Using legal@lumen.com".
> 	•	Turn it on — "Clavia starts picking up requests sent to that inbox."
> 	•	Finish closes setup, sets the plugin Live, and shows a toast confirming Clavia is listening to the mailbox.
> On the plugin page (live only) — an Intake inbox section:
> 	•	The connected mailbox as a chip.
> 	•	Always CC picker: chips for chosen people, each with ×; the field reads "Select people" when empty, "Add more" otherwise.
> 	•	The open list shows checkbox rows (avatar, name, email). At its foot, + Add custom email turns into an email input with Add; an invalid address shows "Enter a valid email address".
> 	•	A summary line under it: "legal@lumen.com · CC 2 people" or "· No one on CC".
> Microsoft Word add-in setup
> Word has no connection: a Microsoft 365 admin publishes the Clavia add-in to the organisation, so setup is three steps and the plugin is never disconnected.
> 	•	Download the Clavia add-in — "Get the manifest from Settings › Get App & Extension."
> 	•	Open Get App & Extension and I've got the manifest.
> 	•	If the Word add-in is already installed, setup opens on step 2.
> 	•	Publish it to your organisation — "A Microsoft 365 admin uploads it in the admin centre, under Settings › Integrated apps, and chooses who gets it."
> 	•	Read the admin guide ↗ and It's published.
> 	•	Open it in Word — "It appears under the Home tab as Clavia. Everyone you gave it to sees it next time Word starts."
> 	•	Finish marks the Word add-in installed and the plugin Live. A toast confirms Word is live.
> Differences from other plugins
> 	•	No Disconnect, Re-authorize or Refresh connection anywhere for Word.
> 	•	The plugin page header shows Open in Word ↗, which opens Word on the web (office.com/launch/word) in a new tab.
> 	•	Open in Word is only on the plugin page; the list has no row menu.
> 	•	Word does not appear on the Notifications page.
> Plugin detail page
> Each plugin's page has a header with its actions, then Details, then the settings that plugin has; there is no Connections section.
> Header
> 	•	‹ Plugins link back to the list.
> 	•	Logo, plugin name, description.
> 	•	Actions on the right, by state:
> Plugin state
> Header actions
> Live (Slack, Teams, Gmail, Outlook)
> Refresh connection · Disconnect
> Live, after Display name or Description was edited (not Teams)
> Reconnect (primary)
> Disconnected, set up before
> Re-authorize (primary)
> Word
> Open in Word ↗
> Refreshing / connecting
> "Refreshing…" / "Connecting…" with a spinner, buttons hidden
> 	•	Disconnected plugins also show one quiet line under the header: "Disconnected. Clavia isn't working in Gmail. Re-authorize to turn it back on with the same settings." No coloured banner.
> Details
> 	•	Display name and Description, editable inline. The header updates as the legal admin types; an empty field keeps the previous value.
> 	•	Editing a live non-Teams plugin swaps the header actions for Reconnect. Reconnect shows "Connecting…" for about 1.5 s, then a toast confirms it is reconnected. For email plugins Reconnect opens the sign-in prefilled with the current mailbox, and a toast confirms the mailbox on success.
> Settings (Slack and Teams) — "How people reach Clavia"
> 	•	Direct messages — "People message Clavia one-to-one"
> 	•	@Mentions — "Clavia replies when someone tags it in a channel it has been added to"
> 	•	Dedicated channels — "Clavia picks up every new message in the channels you choose"
> 	•	Turning on Dedicated channels reveals a channel picker under it: chips for chosen channels with ×, checkbox list of channels, + Add another channel at the foot (typed names get a # and spaces become dashes). Turning it off hides the picker.
> 	•	While the plugin is disconnected this section is dimmed and can't be changed.
> Intake inbox (Gmail and Outlook) — see Gmail and Outlook setup.
> Never set up — a plugin with no previous connection shows a Setup section: "Add it from New plugin" with a New plugin button that opens the directory.
> Disconnect, Re-authorize and Refresh connection
> A disconnected plugin keeps its settings, URLs and channels, so Re-authorize brings it back exactly as it was.
> Plugins can't be deleted from Settings; Disconnect is the only way to stop one.
> Disconnect (live Slack, Teams, Gmail, Outlook)
> 	•	Opens a confirm dialog "Disconnect Slack?" with Cancel and Disconnect. Body by plugin:
> 	•	Slack: "Clavia stops picking up messages in Slack. People's notifications from Slack stop too."
> 	•	Teams: "This disconnects both the Microsoft account and the Azure Bot. Clavia stops picking up messages in Teams, and people's Teams notifications stop too."
> 	•	Gmail / Outlook: "Clavia stops picking up requests sent to the intake inbox."
> 	•	On confirm: status becomes Disconnected, a toast confirms it, header shows Re-authorize, the Settings section is dimmed.
> 	•	Effects in the app: Clavia stops receiving messages or emails from that plugin; every user's notifications for it stop and show "Disconnected by your admin".
> 	•	Stored tokens are revoked or dropped; connection settings, reach options, channels, CC list and the webhook URLs are kept.
> Re-authorize (disconnected plugin that was set up before)
> 	•	Slack: opens "Re-authorize connection" — the connection form with name and tokens prefilled; button Re-authorize.
> 	•	Teams: Microsoft sign-in prefilled with the account, then the Azure Bot form prefilled. Both are reconnected together.
> 	•	Gmail / Outlook: the sign-in prefilled with the mailbox.
> 	•	On success: plugin Live, "Created by" becomes the legal admin who re-authorized, and a toast confirms it is connected again.
> 	•	Re-authorize does not show page 2 URLs: the interactivity, events and messaging endpoint URLs stay the same, so nothing has to be re-entered in Slack or Azure.
> 	•	Users' earlier notification choices come back on their own.
> Refresh connection (live Slack, Teams, Gmail, Outlook; not Word; not in the Re-authorize dialog)
> 	•	Re-checks the stored tokens with the provider and renews them, without changing any setting or URL.
> 	•	Shows "Refreshing…" with a spinner in place of the header buttons, then a toast confirms the refresh.
> 	•	If the provider rejects the tokens, the plugin turns Disconnected and the legal admin sees Re-authorize.
> Get App & Extension
> This page lists the Clavia apps a user can install, each with an install state.
> App
> Description
> Slack app
> Put Clavia in your workspace, so the business can ask legal in a channel or a direct message and get the answer in the same thread.
> Teams app
> The same as the Slack app, in a Teams channel or a chat with Clavia.
> Word add-in
> Review and redline in Word itself — every change, what it is against and why, beside the document you are already in.
> 	•	Not installed: Install button. Clicking it marks the app installed and shows a toast confirming the install.
> 	•	Installed: "Installed" with a tick and a Remove link. Remove marks it not installed and shows a toast confirming the removal.
> 	•	Coming from a setup flow's Open Get App & Extension: the setup dialog closes first. Installing the matching app adds Continue setup to the toast, which reopens that setup on the step after download.
> 	•	Install state is what setup checks to skip the download step (Slack, Teams, Word).
> 	•	Disconnecting the Word plugin is not possible, so the Word add-in stays installed once Word setup finishes.
> Validation, dialogs and toasts
> These rules hold everywhere in Settings.
> Validation
> Where
> Rule
> Message
> Connection forms
> Every field marked * is required
> Create / Save / Re-authorize stays greyed out until all are filled
> Sign-in, CC custom email
> Must be a valid email
> Enter a valid email address
> Reach step (Slack, Teams)
> At least one of the three ways on
> Pick at least one way people reach Clavia.
> Channel picker
> Any name
> Saved with a leading # and spaces turned into dashes
> Dialogs
> 	•	Close on ×, Cancel, or a click on the backdrop. Closing a setup dialog keeps progress; the plugin stays unfinished and out of the list.
> 	•	The first text field in a dialog gets focus when it opens.
> 	•	Secret fields are hidden by default, with an eye button to show them.
> 	•	Every URL shown has a copy button.
> Toasts
> 	•	One toast at a time, at the bottom; a new one replaces the old.
> 	•	Plain toasts last about 3 seconds; a toast with an action (Continue setup) lasts about 6 seconds.
> Words in {braces} are placeholders, filled in when the toast is shown.
> Event
> Toast
> New instance added
> {Plugin name} added
> Setup finished — chat or Word
> Clavia is live in {Plugin name}
> Setup finished — email
> Clavia is listening to {Mailbox}
> Disconnected
> {Plugin name} is disconnected
> Re-authorized
> {Plugin name} is connected again
> Re-authorized — email
> Clavia is listening to {Mailbox} again
> Refreshed
> {Plugin name} connection refreshed
> Refreshed — Teams
> Microsoft account and Azure Bot refreshed
> Reconnected after edit
> {Plugin name} is reconnected
> Reconnected after edit — email
> Now listening to {Mailbox}
> App installed
> {App name} installed — with a Continue setup action when it came from a setup flow
> App removed
> {App name} removed
> 	•	{Plugin name}: the plugin's display name, including its number (e.g. Slack 2).
> 	•	{Mailbox}: the connected intake mailbox address.
> 	•	{App name}: Slack app, Teams app or Word add-in.

## Her answers on cards, in chat, 2026-12-02

The doc was compared with the book. Where it met an earlier decision, or left a one-way door open, she was asked on cards.

1. Asked whether the doc wins over six earlier decisions at once, she picked "Ask me one by one". Then, one by one:
   1. Several instances (Slack 2, Gmail 2) over one of each (Apoorva Ankit, 2026-11-20): Yes, several instances (Recommended)
   2. Three switches per Slack and Teams plugin (Direct messages on, @Mentions on, Dedicated channels off, with any number of channels) over exactly one legal channel and fixed ways in: Yes, three switches (Recommended)
   3. One switch per plugin (Slack, Microsoft Teams, Gmail, Outlook) for each message, email off by default for everyone, over her own 2026-12-01 "Slack and Teams" and "email" switches with the email fallback: Yes, per plugin, email off (Recommended)
   4. Hourly digest times, 24 options, default 9:00 AM, over any minute (her own 2026-11-27): Yes, hourly (Recommended)
   5. Plugins under Connections, admin only, Live or Disconnected, no row for one never set up, over a Channels tab (Apoorva Ankit, 2026-11-20) and "Not connected" wording: Yes, Plugins (Recommended)
   6. Install and Remove on Get App & Extension for the Slack app, Teams app and Word add-in, and Word as an admin plugin, over Word's Download (Harshal Kotti, 2026-11-16). She wrote:

      keep word add-in for both non admin and admin

2. Asked how the doc's full-page Settings menu and its "keep what is already built" both hold, she picked:

   New shell, old tabs inside (Recommended)

   (Settings becomes the full-page menu; General, Connectors and Skills become menu items in it, unchanged inside, beside Notifications, Plugins and Get App & Extension)

3. Asked what happens when two live plugins use the same Slack bot or the same mailbox, so Clavia hears and answers every message twice, she picked, not the recommended option:

   Allow it

   (any connection can be picked; two live plugins on one connection answer twice; it is the admin's call)

4. Asked what happens to people part way through when a plugin is disconnected, and after Re-authorize, she picked:

   Stop; nothing replayed (Recommended)

   (while disconnected Clavia hears nothing and posts nothing; after Re-authorize it starts fresh; messages sent while it was off are not picked up, and old asks waiting on a yes stay unraised)

5. Asked what Install does for the Slack app and the Teams app, which are usually installed once for a whole workspace, she wrote:

   it install our app which they need to upload on slack and teams

6. Asked what "Created by" shows once that legal admin has left, she picked:

   Their name, kept (Recommended)

7. Asked what rows a person sees on Notifications with several instances, and which mailbox sends their emails, she picked:

   One row per kind (Recommended)

   (always four rows, Slack, Microsoft Teams, Gmail, Outlook; a kind is on while any instance of it is live; emails go from the oldest live mailbox of that kind; Gmail and Outlook both on means one email from each)

8. Asked what the × on a mailbox in the Gmail or Outlook setup list does, she picked:

   Hide it, not if in use (Recommended)

   (removes it from that list only, the connection is not deleted; no × on a mailbox a live plugin uses)

9. Asked whether Always CC may hold addresses outside the company, and which emails it copies, she picked:

   Any address, intake only (Recommended)

   (any valid address, outside the company included; copied on Clavia's replies to asks in that mailbox, not on digest or assignment emails)

10. Asked what Reconnect does after a live plugin's Display name or Description is edited, she picked:

    Save and re-check (Recommended)

    (saves the new name and description and re-checks the connection, like Refresh; for email it asks the admin to sign in to the mailbox again; nothing else changes)

11. Asked whether the server also refuses plugin actions from anyone who is not a legal admin, she picked:

    Yes, server refuses (Recommended)

    (every plugin action is checked on the server; only a legal admin may do it; when two admins act at once, the first wins and the second sees the new state)

12. Asked how people tell Connectors' own Outlook row from the Outlook plugin, she picked:

    Keep both as they are (Recommended)

## More answers on cards, in chat, 2026-12-02

She asked for any pending PM questions ("ask me any pending questions for pm"). Two came from writing the Settings pages, two were open Settings questions of Apoorva Ankit's that the doc does not cover, and four came from the places the doc is silent.

13. Asked whether every dedicated channel works as legal's own channel does today (every new message picked up, no tag, asked first whether it was for legal), she picked:

    Yes, ask first (Recommended)

14. Asked where the pinned Need legal? message goes now that there may be several dedicated channels or none, she picked:

    Every dedicated Slack channel (Recommended)

    (pinned once in each dedicated Slack channel when the channel is added; with none, no pin; Teams still has none)

15. Asked whether a legal admin sees the platform's four Slack reply switches (reply within thread, thinking as emoji reactions, delete chain-of-thought messages, show citations), she picked:

    Fixed on, not shown (Recommended)

16. Asked which version of Clavia answers in Slack, Teams and email, she picked:

    Always the newest (Recommended)

17. Asked whether a plugin keeps a history of who set it up, disconnected, re-authorized or refreshed it, she picked, not the recommended option:

    No history

    (only Created by is kept)

18. Asked whether Word setup's Finish marks the add-in installed only for the admin who finished it, and whether they can still Remove it, she picked:

    For that admin; Remove works (Recommended)

19. Asked what happens when a Teams plugin's name or description is edited, given the doc's "(not Teams)", she picked, not the recommended option:

    Reconnect like others

    (Teams shows Reconnect too, which re-checks both the Microsoft account and the Azure Bot)

20. Asked what happens to an open thread when its channel is taken off a plugin's dedicated channels, she picked:

    Thread carries on (Recommended)

    (open threads go on as any thread does; only new messages in that channel stop being picked up)
