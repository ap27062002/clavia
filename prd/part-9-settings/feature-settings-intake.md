---
id: feat.settings-intake
kind: feature
title: Intake settings
part: part-9-settings
depth: unknown
status: draft
actors: [actor.legal-admin]
---

# Intake settings

## 1. Job
When legal decides how the front door should behave, I want one place that holds it — what each kind of request must carry, which days count, how long a request is due in — so every ask that arrives is handled the way legal chose rather than the way an automation was written.

## 2. In and out
This part was opened on 2026-10-29 by the Intake re-point, which needed the stored settings row written down because the create run reads six of its columns to route and date every request. One thing runs through the whole table: the row is read live, and almost nothing can be written to it. Two of the three Intake settings screens say so in their own words.

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.settings-intake.scope.the-one-row | in | that Intake's settings are one record keyed `default`, that every reader asks for that one row, and that a settings run with no such row refuses and writes nothing | it is the only rule this part has, legal-intake-settings.r.one-row-keyed-default, and it is what a reader needs before any column means anything | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:17 "The one settings record" |
| feat.settings-intake.scope.what-really-decides | in | the six columns the automations actually read: the cutoff, the timezone, the working days, the holidays, the default due days and the details per type | these are the settings that change what Intake does, and they are not the settings the screens lead with, which is the whole reason this row is worth a page | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String cutoff = str(st.cutoff) ?: '17:00'" |
| feat.settings-intake.scope.next-number | in | the request-number counter: that it is a stored number raised by one before each request is written, guarded on the value just read and retried when another run got there first | a person reading `RQ-1052` will assume it counts the requests that exist. It does not, and legal-intake-settings.f.next-number is where that is set down, because it decides whether a deleted request's number ever comes back | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1130 "properties.nextNumber" |
| feat.settings-intake.scope.the-one-save | in | the one save there is: the settings window writing a named part into the `design` column, and nothing else on the row | it is the only write to this record from anything a person touches, and what it writes is not what the readers read, which is why the two screens below offer no Save at all | be:entities/WORKFLOW_DEFINITION/6adde3a9fabd1f57db8a6177_0.json:247 "design[part] = p.value" |
| feat.settings-intake.scope.channels-is-read-only | in | that the Channels screen shows the acknowledgement, its words and the three update switches as the five steps every ask goes through, and offers no way to change any of them | the screen says in its own first lines that it is read-only and why: a save through the one save that exists would look saved and change nothing Intake reads. legal-intake-settings.conflict.switches-reach-nothing is the row, and q.legal-intake-settings-unread-columns the question | fe:clavia/settings/ChannelsPage.tsx:5 "READ-ONLY for now" |
| feat.settings-intake.scope.request-details-is-read-only | in | that the Request details screen shows what each kind of request must carry, read from the live row, and offers no Edit | the same reason as Channels, and it matters more here, because these labels are the exact strings the create run matches on and keeps as what a request is missing | fe:clavia/settings/RequestDetailsPage.tsx:6 "READ-ONLY for now" |
| feat.settings-intake.scope.routing-rules-toggle | in | the one control in Settings that does write: the switch that turns a routing rule on or off, which sends the whole rule back with its conditions untouched | it is the only thing a legal admin can change in Settings today, and it writes a different record from this one, which is the conflict named in the row below | fe:clavia/settings/RoutingRulesPage.tsx:70 "onCheckedChange={(v) => void setOn(rule, v)}" |
| feat.settings-intake.scope.routing-rules-live-in-two-places | unknown (q.legal-intake-settings-routing-rules-live-in-two-places) | which store holds the routing rules a workspace maintains: the routing rule record the screen reads and writes, or the copy inside this row's settings window that the create run actually routes from | a legal admin can edit rules all day on a screen that reaches nothing that routes. The conflict row is legal-intake-settings.conflict.routing-rules-live-in-two-places on [legal-intake-settings/00-about.md](legal-intake-settings/00-about.md), and the question is one-way | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "Map w = asMap(asMap(st.design).settings)" |
| feat.settings-intake.scope.nine-unread-columns | unknown (q.legal-intake-settings-unread-columns) | the nine columns no automation reads at all — the acknowledgement and its words, the three update switches, ignore non-asks, ask for missing details, who may ask, the company name and the portal address | writing them as settings would say the product honours nine promises it does not. The question settles which of them Intake must honour, and the who-may-ask half decides whether the column is personal | be:entities/ENTITY_TYPE/legal_intake_settings_0.json:65 "ack" |
| feat.settings-intake.scope.routing-rule-record | out | the routing rule record itself: one rule's conditions, its order, its owner, its handling and its working days | out of scope this run: obj-lb-routing-rule is a not-written row on [features.md](../part-0-front/features.md), and the rule record belongs to whichever run writes Settings properly rather than to the re-point that opened this part | fe:data/intakeRecords.ts:1224 "object: ENTITY.routingRule," |
| feat.settings-intake.scope.workspace-and-members | out | the General and Members screens: the workspace's name, company, email domain, mailbox, timezone and working days, and the people in legal with their roles | out of scope this run: both read a seed compiled into the browser rather than any stored record, so there is no stored thing behind either, and obj-lb-workspace and obj-lb-member are both not-written rows | fe:clavia/settings/GeneralPage.tsx:17 "const [ws, setWs] = useState(WORKSPACE_DEFAULT)" |
| feat.settings-intake.scope.connectors | out | the Connectors screens: which channels are connected, what each can see and do, and what is waiting on IT | out of scope this run: obj-lb-connector is a not-written row on [features.md](../part-0-front/features.md), and the five steps that happen to every ask belong with it | fe:clavia/data/settings.ts:6 "export const ST_NAV = [" |
| feat.settings-intake.scope.settings-screens | out | the Settings screens as a screens index: every control on them and the one action each calls | out of scope this run, and not honestly writable: the inventory holds no screen control for any Settings screen, and five of the eight pages have no handler at all because they are read-only. There is nothing to index yet | fe:clavia/intake/IntakeListScreen.tsx:328 "Intake Settings" |

## 3. How a user does it
Two steps, and the screen-control cell is empty on both for one reason: not a single Settings control is in the inventory, so this book has no control id for any of them. The cells say that rather than invent one. What a legal admin can do today is almost entirely read, and the one thing they can change writes a record this part does not own.

| id | step | screen control | action |
|---|---|---|---|
| feat.settings-intake.step.read-what-intake-asks-for | open Settings › Intake and read what each kind of request must carry, what happens to an ask when it arrives, and which rules are tried in what order | n/a: no Settings control is in the inventory, so no control id exists to name here, and five of the eight Settings pages have no handler at all because they are read-only; feat.settings-intake.scope.settings-screens leaves the index out for that reason | n/a: reading starts nothing. The screens read the live row, and the two that would let a person change it say in their own words that they offer no save |
| feat.settings-intake.step.turn-a-routing-rule-on-or-off | switch a routing rule on or off, which sends the whole rule back with its conditions and their stored codes untouched | n/a: the switch is not in the inventory either, so it has no control id in this book; it is the only Settings control that writes anything | n/a: it writes the routing rule record directly, with no automation behind it, so there is no action id; obj-lb-routing-rule is a not-written row on [features.md](../part-0-front/features.md), and which store the rules really live in is q.legal-intake-settings-routing-rules-live-in-two-places |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.settings-intake.work.hand-out-the-next-number | every request created takes the next number off this row, which the same run raises by one before it writes anything | actor.clavia | legal-intake-settings.legal-intake-create-request |
| feat.settings-intake.work.save-a-settings-part | the settings window saves one named part of the `design` column, and writes nothing else on the row | actor.legal-admin | n/a: the save is built and deployed and nothing calls it, so this book writes no action for it. The not-written row on [features.md](../part-0-front/features.md) carries it, and the Actions table on [legal-intake-settings/00-about.md](legal-intake-settings/00-about.md) says why |

## 5. Targets
None: no target on [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) names the settings row, and this page does not open one. All three targets written there are about Intake's screens and its channels, by that page's own words.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-29 run.

## 7. Questions about scope
Depth: unknown, under q.settings-depth on [features.md](../part-0-front/features.md). Four more questions about this row sit on [legal-intake-settings/00-about.md](legal-intake-settings/00-about.md) rather than here, and two of them decide what this feature is: q.legal-intake-settings-unread-columns, whether nine declared settings are honoured at all, and q.legal-intake-settings-routing-rules-live-in-two-places, which store holds the rules. The other two, q.legal-intake-settings-split-switch and q.legal-intake-settings-free-shape-objects, are about columns nothing reads.
