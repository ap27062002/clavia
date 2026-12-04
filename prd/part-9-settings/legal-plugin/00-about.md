---
id: legal-plugin
kind: thing
title: Plugin
part: part-9-settings
features: [feat.intake-channels]
stored_as: planned, one row per plugin (q.legal-plugin-how-a-plugin-is-stored)
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Plugin

## 1. What it is
Not built yet (`ours: no-code-yet`). A plugin is one place Clavia works for the company: a Slack
workspace, a Microsoft Teams organisation, a Gmail or Outlook intake mailbox, or the Word add-in. A
legal admin adds one from Settings › Plugins (New plugin), sets it up, and can then Disconnect,
Re-authorize or Refresh it. There may be several of one kind, named Slack, Slack 2, Slack 3 and so on.

Nishtha Sharma gave it in her Settings PRD of 2026-12-02
(pm:request-2026-12-02-settings-plugins.md "Legal admins see every plugin on the tenant in one table, filter it, and open or add plugins from here."),
and answered the cards that met earlier decisions the same day. It replaces the one Slack workspace,
the one legal mailbox and the Channels tab or Deployments screen the book held before
(dec.2026-12-02.several-plugins-of-one-kind, dec.2026-12-02.plugins-under-connections).

**Where a plugin is stored is open with engineering** (q.legal-plugin-how-a-plugin-is-stored): the
fields below are what the doc names, and the book recommends one row per plugin. Nothing is stored
until setup finishes: closing setup part way leaves no row.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-plugin.f.id | id | planned `id` | text | yes | no | n/a: the plugin's own id | the plugin's own id; its page is `#settings/plugins/<id>` | pm:request-2026-12-02-settings-plugins.md "One plugin's page" |
| legal-plugin.f.kind | kind | planned `kind` | choice | yes | no | n/a: one of slack, teams, gmail, outlook, word | which kind of place it is: Slack or Teams (Chat), Gmail or Outlook (Email), or Microsoft Word (Document). Set when it is added and never changed | pm:request-2026-12-02-settings-plugins.md "Chat, Email or Document" |
| legal-plugin.f.name | display name | planned `name` | text | yes | no | n/a: words, not an id | the name the list and the page show. A new plugin is named after its kind and the next free number: Slack, then Slack 2, Slack 3; a legal admin may change it on the plugin page, and an empty box keeps the last name | pm:request-2026-12-02-settings-plugins.md "creates a new instance named after the next free number" |
| legal-plugin.f.description | description | planned `description` | text | no | no | n/a: words, not an id | the plugin's one-line description, the directory's line until a legal admin changes it on the plugin page | pm:request-2026-12-02-settings-plugins.md "Display name and Description, editable inline." |
| legal-plugin.f.status | status | planned `status` | choice | yes | no | n/a: live or disconnected | Live or Disconnected, the only two states (legal-plugin.s.live, legal-plugin.s.disconnected) | pm:request-2026-12-02-settings-plugins.md "Live (green tick) or Disconnected (grey ring) — only these two states" |
| legal-plugin.f.created-by | Created by | planned `createdBy` (the legal admin's user id) and `createdByName` | text | yes | yes | n/a: a platform user, not a record of this app | set by the run that finishes setup or Re-authorize, from the signed-in legal admin, and no person types it: the legal admin who last set the plugin up or re-authorized it, kept with their name, which stays after they leave (dec.2026-12-02.created-by-is-kept) | pm:request-2026-12-02-settings-plugins.md "on a plugin is the legal admin who last set it up or reconnected it." |
| legal-plugin.f.set-up-at | set up at | planned `setUpAt` | date | yes | no | n/a: a date | when setup first finished; the oldest live mailbox of a kind sends people's emails (ai-agent-user-setting.set-digest-time.r.one-switch-per-plugin-kind) | pm:request-2026-12-02-settings-plugins.md "Finish closes setup, sets the plugin Live" |
| legal-plugin.f.connection | connection | planned `connectionId`, and for Teams `botConnectionId` too | text | no | no | n/a: a platform connection, not a record of this app | set by the run that finishes setup, from the connection picked or made, and no person types it here: the connection the plugin uses: the Slack connection, the Microsoft account and the Azure Bot for Teams, or the signed-in mailbox for Gmail or Outlook; none for Word. One connection may serve several plugins (dec.2026-12-02.a-connection-may-serve-several-plugins) | pm:request-2026-12-02-settings-plugins.md "A new instance copies the tenant's existing connections for Slack, Gmail and Outlook, so the legal admin can reuse one." |
| legal-plugin.f.reach | how people reach Clavia | planned `reach` | json | no | no | n/a: keys are directMessages, mentions and dedicatedChannels, none an id | for Slack and Teams: Direct messages, @Mentions and Dedicated channels, each on or off, at least one on | pm:request-2026-12-02-settings-plugins.md "Three switches: Direct messages (on), @Mentions (on), Dedicated channels (off)." |
| legal-plugin.f.channels | dedicated channels | planned `channels` | list | no | no | n/a: channel names in Slack or Teams, not records of this app | the channels Clavia picks up every new message in, while Dedicated channels is on; each saved with a leading # and spaces turned into dashes | pm:request-2026-12-02-settings-plugins.md "Saved with a leading # and spaces turned into dashes" |
| legal-plugin.f.mailbox | intake mailbox | planned `mailbox` | text | no | no | n/a: an address, not an id | set by the run that finishes setup, from the address the sign-in returns, and no person types it here: for Gmail and Outlook, the shared intake mailbox Clavia listens to | pm:request-2026-12-02-settings-plugins.md "Pick the mailbox Clavia listens to, or add a new one." |
| legal-plugin.f.always-cc | Always CC | planned `alwaysCc` | list | no | yes | n/a: people and addresses, not records of this app | for Gmail and Outlook: the people and addresses copied on Clavia's replies to asks sent to the mailbox, any valid address, outside the company too (dec.2026-12-02.always-cc-takes-any-address-on-intake-replies) | pm:request-2026-12-02-settings-plugins.md "Always CC picker: chips for chosen people, each with ×" |
| legal-plugin.f.urls | request URLs | planned `urls` | json | no | no | n/a: keys are interactivity, events and messaging, none an id | for Slack, the interactivity and events request URLs; for Teams, the messaging endpoint. They stay the same through Disconnect and Re-authorize (q.legal-plugin-the-urls-stay-the-same) | pm:request-2026-12-02-settings-plugins.md "the interactivity, events and messaging endpoint URLs stay the same" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-plugin.s.live | Live | Clavia works there: it hears and answers, and people's notifications of that kind may go | `status = live` | the Finish of setup (legal-intake-settings.connect-slack, legal-intake-settings.connect-teams, legal-intake-settings.connect-gmail-mailbox, legal-intake-settings.connect-outlook-mailbox, legal-plugin.set-up-word); legal-plugin.re-authorize, from Disconnected | legal-intake-settings.disconnect-channel; legal-plugin.refresh when the provider rejects the tokens | no | pm:request-2026-12-02-settings-plugins.md "Finish closes setup, sets the plugin Live, adds it to the list" |
| legal-plugin.s.disconnected | Disconnected | Clavia hears and posts nothing there; its settings, URLs, channels and CC list are kept | `status = disconnected` | legal-intake-settings.disconnect-channel; legal-plugin.refresh when the provider rejects the tokens | legal-plugin.re-authorize, to Live | no | pm:request-2026-12-02-settings-plugins.md "A disconnected plugin keeps its settings, URLs and channels, so Re-authorize brings it back exactly as it was." |

## 4. Part-way states
None: a plugin holds nobody part way through anything of its own. What a Disconnect does to asks
open in its threads, and to people's notifications, is on legal-intake-settings.disconnect-channel.

## 5. Part-way things that reach it
None: no part-way state of another thing points at a plugin.

## 6. Links it stores
None: it stores no id of this app's records. The connection is the platform's, and Created by is a platform user,
kept with their name (legal-plugin.f.created-by).

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Start a new plugin from the directory of plugins](../../answers/legal-plugin-add.md), [Change a plugin's display name and description, and reconnect it](../../answers/legal-plugin-edit-details.md), [See every plugin on Settings › Plugins, filter them, and open one](../../answers/legal-plugin-list.md), [Re-authorize a disconnected plugin, bringing it back as it was](../../answers/legal-plugin-re-authorize.md), [Refresh a live plugin's connection](../../answers/legal-plugin-refresh.md), [Choose who is always copied on replies from an intake mailbox](../../answers/legal-plugin-set-always-cc.md), [Choose how people reach Clavia in Slack or Teams, and its dedicated channels](../../answers/legal-plugin-set-reach.md), [Set up the Word add-in as a plugin](../../answers/legal-plugin-set-up-word.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

<!-- made by build.py: end -->

## 8. Conditions
None: no test is shared by two or more rules.

## 9. Always-true rules

#### legal-plugin.r.only-a-legal-admin · Only a legal admin sees Plugins, and the server refuses everyone else
**If** anyone who is not a legal admin asks to add, set up, change, disconnect, re-authorize or refresh a plugin, or to read the plugins, **then the system shall** refuse it on the server and change nothing; and **when** two legal admins act on one plugin at once, **the system shall** keep the first and show the second the plugin as it now stands.

```rule
id: legal-plugin.r.only-a-legal-admin
ears: unwanted
uses: [legal-plugin.f.status]
cases: [who-may, server-check, same-time]
states: []
level: main
status: decided
decision: dec.2026-12-02.only-a-legal-admin-acts-on-plugins
questions: []
examples: [legal-plugin.x.a-lawyer-is-refused]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Every signed-in user sees Notifications and Get App & Extension; only legal admins see and change Plugins."
  - pm:request-2026-12-02-settings-plugins.md "Yes, server refuses (Recommended)"
  - pm:request-2026-12-02-settings-plugins.md "when two admins act at once, the first wins and the second sees the new state"
```

```example
id: legal-plugin.x.a-lawyer-is-refused
rules: [legal-plugin.r.only-a-legal-admin, legal-plugin.r.no-delete]
case: who-may
states: [legal-plugin.s.live]
given:
  - Slack is a live plugin; Arjun is a lawyer, not a legal admin; Lena and Mia are legal admins
when: a call to disconnect Slack is made in Arjun's name, without the screen; then Lena and Mia press Disconnect on Slack's page at the same moment
then:
  - the server refuses Arjun's call and Slack stays Live
  - Lena's Disconnect is kept; Mia sees Slack as Disconnected, with Re-authorize
  - no screen offers to delete Slack
  - read back: Arjun's Settings menu has no Connections group, and a link to #settings/plugins opens Notifications for him
proof: none
```

#### legal-plugin.r.no-delete · A plugin is never deleted from Settings
**The system shall** offer no way to delete a plugin in Settings, so Disconnect is the only way to stop one.

```rule
id: legal-plugin.r.no-delete
ears: ubiquitous
uses: [legal-plugin.f.status]
cases: [scope]
states: [legal-plugin.s.disconnected]
level: main
status: decided
decision: dec.2026-12-02.disconnect-stops-and-nothing-is-replayed
questions: []
examples: [legal-plugin.x.a-lawyer-is-refused]
sources:
  - pm:request-2026-12-02-settings-plugins.md "Plugins can't be deleted from Settings; Disconnect is the only way to stop one."
```

#### legal-plugin.r.created-by · Created by is the legal admin who last set it up or re-authorized it, and their name is kept
**When** a plugin's setup finishes, or it is re-authorized, **the system shall** store that legal admin as its Created by, with their name, and keep showing that name after they leave the company.

```rule
id: legal-plugin.r.created-by
ears: event
uses: [legal-plugin.f.created-by]
cases: [deleted-link]
states: [legal-plugin.s.live]
level: edge
status: decided
decision: dec.2026-12-02.created-by-is-kept
questions: []
examples: [legal-plugin.x.created-by-after-grace-leaves]
sources:
  - pm:request-2026-12-02-settings-plugins.md "on a plugin is the legal admin who last set it up or reconnected it."
  - pm:request-2026-12-02-settings-plugins.md "Their name, kept (Recommended)"
```

```example
id: legal-plugin.x.created-by-after-grace-leaves
rules: [legal-plugin.r.created-by]
case: deleted-link
states: [legal-plugin.s.live]
given:
  - Grace, a legal admin, set up Gmail; she then leaves the company and her user is removed
when: Lena opens Plugins
then:
  - Gmail's Created by still shows Grace's initials and name
  - Lena re-authorizes it after a Disconnect, and Created by becomes Lena
  - read back: the list shows Lena as Created by
proof: none
```

#### legal-plugin.r.a-connection-may-serve-several · One connection may be picked by more than one live plugin, and then Clavia answers twice
**When** a legal admin picks, for a new plugin, a Slack connection or a mailbox another live plugin already uses, **the system shall** allow it, and both plugins hear and answer every message on it.

```rule
id: legal-plugin.r.a-connection-may-serve-several
ears: event
uses: [legal-plugin.f.connection]
cases: [same-time, outside]
states: [legal-plugin.s.live]
level: edge
status: decided
decision: dec.2026-12-02.a-connection-may-serve-several-plugins
questions: [q.legal-intake-settings-one-deployment-per-channel]
examples: [legal-plugin.x.slack-2-reuses-lumen]
sources:
  - pm:request-2026-12-02-settings-plugins.md "any connection can be picked; two live plugins on one connection answer twice; it is the admin's call"
```

```example
id: legal-plugin.x.slack-2-reuses-lumen
rules: [legal-plugin.r.a-connection-may-serve-several]
case: outside
states: [legal-plugin.s.live]
given:
  - Slack is live on the Slack connection Lumen workspace
when: Lena adds Slack 2 and, at Choose a Slack connection, picks Lumen workspace again and finishes setup
then:
  - Slack 2 is Live beside Slack, both on Lumen workspace
  - a person who tags Clavia once in Lumen workspace gets a reply from each
  - read back: the list shows Slack and Slack 2, both Live
proof: none
```

Nishtha Sharma picked this, not the recommended option. The cost is plain: a person who asks once
in a workspace two live plugins share gets two replies, and an ask may be raised twice. The admin is
not warned; it is their call.

## 10. Actions
| verb | action | source |
|---|---|---|
| read | legal-plugin.list | pm:request-2026-12-02-settings-plugins.md "Legal admins see every plugin on the tenant in one table, filter it, and open or add plugins from here." |
| create | legal-intake-settings.connect-slack | pm:request-2026-12-02-settings-plugins.md "The new instance is Disconnected and does not appear in the list until setup finishes." |
| create | legal-intake-settings.connect-teams | pm:request-2026-12-02-settings-plugins.md "The new instance is Disconnected and does not appear in the list until setup finishes." |
| create | legal-intake-settings.connect-gmail-mailbox | pm:request-2026-12-02-settings-plugins.md "The new instance is Disconnected and does not appear in the list until setup finishes." |
| create | legal-intake-settings.connect-outlook-mailbox | pm:request-2026-12-02-settings-plugins.md "The new instance is Disconnected and does not appear in the list until setup finishes." |
| create | legal-plugin.set-up-word | pm:request-2026-12-02-settings-plugins.md "The new instance is Disconnected and does not appear in the list until setup finishes." |
| start a new one | legal-plugin.add | pm:request-2026-12-02-settings-plugins.md "New plugin is the only way to create a plugin; it always starts a fresh instance and never opens an existing one." |
| update | legal-plugin.edit-details | pm:request-2026-12-02-settings-plugins.md "Display name and Description, editable inline." |
| update | legal-plugin.set-reach | pm:request-2026-12-02-settings-plugins.md "Pick one or more ways your team can send requests in Slack." |
| update | legal-plugin.set-always-cc | pm:request-2026-12-02-settings-plugins.md "Always CC picker: chips for chosen people, each with ×" |
| disconnect | legal-intake-settings.disconnect-channel | pm:request-2026-12-02-settings-plugins.md "Disconnect (live Slack, Teams, Gmail, Outlook)" |
| re-authorize | legal-plugin.re-authorize | pm:request-2026-12-02-settings-plugins.md "Re-authorize (disconnected plugin that was set up before)" |
| refresh | legal-plugin.refresh | pm:request-2026-12-02-settings-plugins.md "Re-checks the stored tokens with the provider and renews them, without changing any setting or URL." |
| delete | n/a: a plugin is never deleted (legal-plugin.r.no-delete) | pm:request-2026-12-02-settings-plugins.md "Plugins can't be deleted from Settings; Disconnect is the only way to stop one." |
| archive | n/a: Disconnected is the only way a plugin stops; there is no archive | pm:request-2026-12-02-settings-plugins.md "Plugins can't be deleted from Settings; Disconnect is the only way to stop one." |
| restore | n/a: a plugin has no archive; legal-plugin.re-authorize brings a Disconnected one back | pm:request-2026-12-02-settings-plugins.md "Re-authorize (disconnected plugin that was set up before)" |
| move | n/a: a plugin belongs to the tenant, with no parent | pm:request-2026-12-02-settings-plugins.md "Legal admins see every plugin on the tenant in one table, filter it, and open or add plugins from here." |
| copy | n/a: New plugin always starts a fresh one; a plugin is never copied, only a connection reused | pm:request-2026-12-02-settings-plugins.md "it always starts a fresh instance and never opens an existing one." |
| merge | n/a: plugins are never merged | pm:request-2026-12-02-settings-plugins.md "it always starts a fresh instance and never opens an existing one." |

## 11. History rule
A plugin keeps no history of its own, as Nishtha Sharma chose (dec.2026-12-02.settings-pending-answers):
only Created by says who last set it up or re-authorized it (legal-plugin.r.created-by). Nothing records
who disconnected, re-authorized or refreshed a plugin, or when.

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-plugin.history.none | every plugin action | none: no activity, audit or log row of this app | n/a: no history row | n/a: no history row | n/a: nothing is kept | pm:request-2026-12-02-settings-plugins.md "(only Created by is kept)" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-plugin.keep.always | A plugin is kept for as long as the tenant is: it is never deleted, a disconnected one keeps its settings, URLs, channels and CC list, and Created by keeps the admin's name after they leave. Disconnect revokes or drops the stored tokens. | n/a: no duty in goals-duties-cost.md names a plugin | pm:request-2026-12-02-settings-plugins.md "Stored tokens are revoked or dropped; connection settings, reach options, channels, CC list and the webhook URLs are kept." |

## 13. Conflicts
None: the doc met six earlier decisions, and Nishtha Sharma settled each on a card on
2026-12-02 (dec.2026-12-02.several-plugins-of-one-kind, dec.2026-12-02.three-ways-to-reach-clavia,
dec.2026-12-02.plugins-under-connections, dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin,
dec.2026-12-02.one-notification-switch-per-plugin-kind, dec.2026-12-02.digest-times-are-hourly).

## 14. Open questions

```question
id: q.legal-plugin-how-a-plugin-is-stored
blocks: [legal-plugin.f.id]
ask: Settings now has plugins, several of a kind, each with a kind, a number, a display name and description, Live or Disconnected, Created by, its connection (two for Teams), its reach switches and dedicated channels, a mailbox and Always CC for email, and its request URLs. Where are they stored?
options: [a new record of Legal Brain's own, one row per plugin, holding the fields of legal-plugin and the platform connection ids, linked to the solution | a list inside legal-intake-settings.f.channels on the one settings row | the platform's deployment records only, with the extra fields in their metadata]
recommended: a new record of Legal Brain's own, one row per plugin, holding the fields of legal-plugin and the platform connection ids, linked to the solution
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
answer: none
```

```question
id: q.legal-plugin-the-urls-stay-the-same
blocks: [legal-plugin.f.urls]
ask: The doc gives each Slack connection fixed request URLs (https://hooks.clavia.ai/slack/<connection id>/interactivity and /events) and each Teams bot a fixed messaging endpoint, and says they stay the same through Disconnect and Re-authorize, so nothing is pasted again. The platform's webhook address today holds the trigger automation's id and changes with every deploy. Can the URLs stay the same?
options: [yes: Clavia's own public address per connection, which forwards to whatever trigger is deployed now, so the address never changes | no: the platform's address is shown, and Re-authorize shows page 2 again when it changed | pin the platform's trigger so its address never changes]
recommended: yes: Clavia's own public address per connection, which forwards to whatever trigger is deployed now, so the address never changes
default_if_no_answer: wait
door: one-way
level: edge
who: engineering
status: open
answer: none
```
