---
nebula: 3
slug: "legal-intake-request-card-hand-edits"
name: "The request card can be changed by hand (Legal Intake | Update Draft, Show Request)"
summary: "While a request is a draft, the person who started its Submit with AI chat may change its card by hand; their change wins, and Clavia asks before changing it. LB-425."
entities: [{"kind":"automation","name":"Legal Intake | Update Draft"},{"kind":"automation","name":"Legal Intake | Show Request"},{"kind":"automation","name":"Legal Intake | Before Turn"},{"kind":"skill","name":"clavia_intake_drafting_skill"}]
planIds: []
updatedAt: "2026-11-04T16:00:00.000Z"
---
## What changed on orbit

**`Legal Intake | Update Draft`** (6adcfd7f230de622dde3affc, version 25, deployed as v26), step `n_merge`:
- A call that names its draft by `requestId` changes it only when the caller is the draft's `submitter.userId`.
  Anyone else gets "Only the person who started this request can change it." The agent names its draft by its
  chat and is not affected.
- A card change (`byForm: true`) saves each field with source `form`. A counterparty name typed on the card also
  becomes its `legalName`, because the card shows the legal name once a lookup found one.
- When the agent sends a different value for a field whose source is `form`, the value is not saved. It comes back
  in `askFirst` (`field`, `label`, `onCard`, `proposed`) with a plain `note`. It is saved when the agent sends it
  again with the field named in the new `confirmed` input. The same value sent again, or more facts about the same
  company, change nothing the person set.
- `askFirst` and `note` are on both stops (`n_stop`, `n_stopForm`).

**`Legal Intake | Show Request`** (6ae4fdc7b8d22b2196987ba9, version 10, deployed as v8), step `n_view`: while the
request is a draft, each row the person may change carries
`edit: {field, input: choice | date | text, options?}`. The rows are type, neededBy, urgent, ndaKind, purpose,
paper and counterpartyName (`field: 'counterparty.name'`). Rows from the register, the web or Salesforce, the
contact, the documents and the deal carry none. A submitted request carries none.

**`Legal Intake | Before Turn`** (6adcef0b3eb44e40e00be9a4, deployed as v6), step `n_note`: the hidden note
names the fields the person changed "on the request card" since Clavia's last turn and ends "Treat these as
their own answers." This automation is **not exported here**. This repo's `6adcef0b3eb44e40e00be9a4_2.json`
(Backend mirror, 1 Nov) has playbook steps (`n_pb*`) that orbit does not, so exporting orbit would drop them.
That divergence needs its owner.

**Skill `clavia_intake_drafting_skill`** (v9, tenant only, not in this repo):
- The opening line now says the person can also change the card.
- One rule is added under "Facts, not guesses": "What they set on the card themselves is their answer too.
  Change it only on their word: what they now say in the chat is a correction (name the field in
  `confirmed`); when anything else points to another value, ask them first (update_draft hands such a change back
  in `askFirst`)."

## For the screen (not built yet)
Draw a row with `edit` as an input of its kind. Save it with Update Draft:
`{requestId, byForm: true, fields: {<field>: <value>}}`, where `counterparty.name` is sent as
`{counterparty: {name}}`. Show Request then rewrites `legal_request.view`, posts nothing in the chat and signals
`intake_changed_<artifactId>`. The app has no `callables.ts` binding for Update Draft yet.

## Proof (orbit, 2026-11-04)
Test chat `e_6aea450c3dcf95617384d357`, draft `e_6aea457b7ab9802302c44503`:
- A card change by its starter (Needed by 27 Nov, Urgent) was saved with source `form`. The card showed it with
  its edit markers, and no chat message was posted.
- On Clavia's next turn the hidden note named both fields.
- Clavia's later different date came back in `askFirst` and was not saved.
- When the person asked in the chat for 15 December, Clavia sent it with `confirmed: ["neededBy"]` and the card
  showed 15 Dec 2026.

The other refusals and merges were tested on the `n_merge` and `n_view` steps on their own:
- someone other than the starter;
- the same value sent again;
- more facts about the same company;
- another company;
- a submitted request.

**Note:** a new input on an automation an agent calls reached the agent only about 40 minutes after the deploy
(it is served a cached parameter list until then). Test an agent path after that wait.
