---
who: Vinay Khatri (engineering)
date: 2026-11-21
---

# Request: connect Clavia to Slack and Gmail from the app

**This request comes from engineering, not from the PM team.** It brings the backend team's API
note and a screen design. The book quotes it for which screens and controls exist, and for what
the platform does today. It never makes a behaviour rule `decided`: every behaviour it raises is a
question for the PM.

## The scope, in the requester's words

we want to tackle slack and gmail for now

## The design the requester shared

Design "Clavia Settings – Channels tab (CC dropdown)", board "Profile menu › Settings & Deployments".
The words on its screens, as drawn:

- The account menu: Settings, Deployments.
- Deployments, Slack: Let your team send requests to Clavia from Slack.
- Set up Slack. 1 of 4 done. Clavia is live in Slack.
- Step 1: Download the Clavia app. Install it from Settings › Get App & Extension. Open Get App & Extension. I've installed it.
- Step 2: Create an app in your Slack workspace. Follow the setup guide to create the Clavia app in Slack and install it to your workspace. Read the setup guide. I've created the app.
- Step 3: Add your tokens. Paste the bot token and user token from the Slack app you created. Bot token: Starts with xoxb-. Found under OAuth & Permissions in your Slack app. User token: Starts with xoxp-. Found on the same page. The bot token should start with xoxb-. The user token should start with xoxp-. Save tokens.
- Step 4: Choose how people reach Clavia. Pick one or more ways your team can send requests in Slack. Direct messages: People message Clavia one-to-one. @Mentions: replies when someone tags it in a channel it has been added to. Dedicated channels: Clavia picks up every new message in the channels you choose, no tag needed. Select channels. Add another channel. Pick at least one way, or Clavia won't receive anything in Slack. Finish setup.
- Deployments, Gmail: Clavia picks up intake requests sent to your team inbox in Gmail. Connect Gmail to set the intake inbox and choose who is always copied on replies. Connect. Connected. Disconnect.
- Intake inbox: Requests sent here are picked up by Clavia.
- Always CC: These people are copied on every reply Clavia sends to a requester. Select people. Add custom email. Enter a valid email address. No one on CC.

## The backend note, as given

Clavia channel deployment from the app
21 Nov 2026
The Clavia app can deploy Clavia to Slack, Teams, Gmail and Outlook with the same calls the platform's own Deploy screen uses: create the connection in a popup, deploy, save the deployment record. Slack and Teams then need one URL pasted on the provider's side; Gmail and Outlook need nothing pasted.

How it works
One click on Connect <app> in the Clavia app does the whole deployment. Only the connection form needs the person's input.
1. A Legal Admin opens the channels page in the Clavia app and clicks Connect Slack (or Teams, Gmail, Outlook).
2. The app opens a popup on the Clavia app's own host: /runtime-auth/new/<appName>. It may add ?runTimeConnection={"authType":"<type>","name":"<label>"} to pick the auth type and name the connection; the platform's own helper does this, defaulting to OAUTH.
3. The person fills the connection form: pastes the token or credentials, or signs in. On save, the popup posts {type: "UAEvent:ConnectionCreated", connection: {...}} to window.opener.
4. The app takes connection.id from that message. The message is sent with target origin *, so the app must check that event.source is its own popup. Then it closes the popup.
5. The app calls deploy. This copies the channel's template into a new trigger automation for Clavia, deploys it and leaves it paused, and returns the automation's id.
6. The app saves the deployment record (ai_agent_deployment) that ties Clavia, the connection and that automation together. Replies find their way back to the channel through this record.
7. The app reads the automation's status. If it is still paused, the app saves the record once more: the platform's enablement handler un-pauses the trigger when the record says isDeployed: true.
8. For Slack and Teams, the app shows the webhook URL with a copy button and says where to paste it. Gmail and Outlook show "Listening"; there is nothing to paste.
To disconnect, the app updates the record with isDeployed: false, which pauses the trigger, or deletes the record. The connection itself stays.

The API calls
These are the calls the platform's Deploy screen makes today (www CreateOrUpdateDeployment), so the Clavia app can make the same ones. The agent id goes in the URL; no chat or case is needed.
1. Deploy: make the trigger automation. It needs DEPLOY permission on clavia_agent.
POST /api/ai-agent/deploy/clavia_agent?appName=<appName>&connectionId=<connectionId>&templateId=<templateId>
Body: { "inputs": { ... } }
Response: "<automationId>" (a plain string)
2. Save the deployment record. This is the generic entity create the Deploy screen uses (createEntity).
POST /api/entity/ with entityType ai_agent_deployment and properties name, aiAgentId clavia_agent, type CHANNEL, strategy FULL_DEPLOYMENT, agentVersion "-1", isDeployed true, and a trigger of type EVENT holding appName, resourceName, connectionId, triggerAutomationId, triggerResourceName and the same inputs sent to deploy.
This shape is copied from the working "Clavia Slack" record on QA.
3. Check the trigger is live. If status is PAUSED, send the same record to POST /api/entity/update (with its id) once.
GET /api/workflow-definition/<automationId> gives deploymentState.status: "DEPLOYED" or "PAUSED"
4. Get the webhook URL (Slack and Teams only):
GET /api/workflow-builder/webhook-url?workflowId=<automationId>&connectionId=<connectionId>&resourceName=<triggerResourceName>&appName=<appName> gives { "webhookUrl": "https://..." }

What differs per app (Slack and Gmail)
Slack: appName slack. Popup /runtime-auth/new/slack. Connection auth TOKEN: bot token (and user token). templateId 68077571d61fec2d352637ec. triggerResourceName slack_on_new_message. inputs shouldReplyInThread, showThoughtsAsEmoji, deleteChainOfThoughts, citation (all true on QA today). Slack posts to the webhook URL. Paste a URL: Yes: Slack app › Event Subscriptions.
Gmail: appName gmail. Popup /runtime-auth/new/gmail. Connection auth OAUTH: sign in as the legal mailbox (or JWT service account). templateId 67e52f48fabd27453c6c3451. triggerResourceName gmail_on_new_email_polling. inputs from: optional sender filter. the platform polls every 10 seconds. Paste a URL: No.

Slack
A Slack workspace admin creates the Slack app once; the rest happens in the Clavia app and one paste back in Slack.
Under OAuth & Permissions › Bot Token Scopes, add: app_mentions:read, chat:write; channels:history, groups:history, im:history; users:read, users:read.email; files:read; reactions:write; channels:read, groups:read, and channels:join if Clavia should join public channels itself.
Click Install to Workspace and copy the Bot User OAuth Token (xoxb-...), and the User OAuth Token if used.
Under Event Subscriptions, turn it on and paste the URL as the Request URL. Slack checks it and must show Verified.
Under Subscribe to bot events, add app_mention, message.channels, message.groups and message.im. Save, and reinstall the app if Slack asks.
Invite Clavia to each channel (/invite @Clavia). For DMs, turn on App Home › Messages Tab.
Without the three message.* events only @mentions reach Clavia: legal's own channel, untagged thread replies and DMs never arrive.

Gmail
Gmail needs only a sign-in as the legal mailbox; nothing is pasted anywhere.
The admin signs in as the legal mailbox, never as a lawyer's own account.
The app deploys with inputs: {}, or {"from": "..."} to accept mail from one sender only.
The app shows the channel as listening. The trigger checks the mailbox every 10 seconds, so there is no URL.

Open decisions and known gaps (as the note lists them)
New channel behaviour needs a fresh deploy. A deployment copies the template the environment has at deploy time.
Which agent version runs. QA's "Clavia Slack" uses agentVersion: "-1", so it runs Clavia's draft. Decide whether channel deployments should run the published version instead.
Who may connect. The PRD says a Legal Admin connects channels. Underneath, the person needs DEPLOY on clavia_agent and the right to create connections on the platform.
Trigger left paused. Deploy leaves the trigger paused; the record save turns it on. Check the status after saving (call 3) rather than assume.
Not yet run live. Slack works on QA. Teams, Gmail and Outlook have not been deployed end to end.

## What engineering saw on the platform's Deploy screen on QA, 2026-11-21

- The Slack set-up drawer goes: Select an app, Select an action (On every new message), Select Connection for Slack (with + New), Add Inputs for Slack, Setup for Slack, then Add.
- + New opens the connection form in the same page, not a popup window. Authentication type offers Auth Token, OAuth, OAuth with Client Credentials and SCIM Token. With Auth Token, Bot Token* and User Token* are both required.
- Add Inputs for Slack holds four switches only: Reply within thread, Show thinking as emoji reactions, Delete chain of thought messages, Show citations.
- The deploy call is made when Next is pressed on Add Inputs for Slack, before Create. Leaving the form then leaves a paused automation and no deployment record.
- Setup for Slack shows the webhook URL, which holds only the connection: /api/slack/workflow/connections/data/<connection id>/1, with the words Setup this webhook url in your Slack App to receive notifications for events and Ensure that this step is done before publishing the agent.
- Version offers Latest Version or one fixed version (V47, V46 and older).


Correction seen on QA later the same day (Vinay Khatri, engineering): the id in that webhook URL is the trigger automation's id, not the connection's. A live deploy returned /api/slack/workflow/connections/data/<automation id>/1, so each new deploy gives a new URL.
