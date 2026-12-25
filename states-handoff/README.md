# Clavia states: hand-off

Open **index.html** in a browser to see every state live.
Everything here is generated from the app's source (`states-handoff/build.mjs`), so it matches what ships.

```
node states-handoff/build.mjs
```

Re-run it after changing any state string. Do not edit `index.html` by hand — the next build overwrites it.

## What's in the folder
| File | What it is |
|---|---|
| `index.html` | The sheet. **Part one** — the states a list is in. **Part two** — the state a thing is in, every vocabulary in the app. **Part three** — while it works, and when it will not. **Part four** — the door shut, and the first time through it. **Part five** — the settings revamp. |
| `build.mjs` | Reads `../src` and `settings-states.json`, writes `index.html`. Nothing on the page is typed by hand. |
| `settings-states.json` | A snapshot of the settings revamp's states. Committed so the page builds without reaching the network. |
| `extract-settings.mjs` | Takes that snapshot from the settings artifact's own `pages.js`. Re-run it when the artifact changes. |

## The three states a list can be in
One place renders all three (`src/modules.js`), so every module behaves the same way.

| When | What the person reads |
|---|---|
| The list is empty, on the **All** tab | the module's own line, or `Nothing here yet.` |
| The list is empty under one named tab | `Nothing under <tab>.` |
| A search matched nothing | `Nothing matches “<term>”.` |

| A search matched nothing here, but something under another tab | `“<term>” is under <tab>` · `It isn't in this list.` · button **Show it** |

Three things worth keeping: the search line **names the term back** to the person, in curly quotes;
the tab line **names the tab**; and when the thing is plainly there, just filed elsewhere, the list
**says which tab holds it and offers to go**, rather than letting the person conclude it does not
exist. None falls back to a generic "no results".

The last of those is the settings artifact's, added here with its own words and its **Show it**
button.

## What each list says when it is empty
Ten lists, read from source. Eight give a line of their own; `Files` and `Items` pass an empty string
on purpose, because each sits inside a screen that already explains itself and a second line would repeat it.

The wording is not uniform, and that looks deliberate: most are a plain `No <things> yet.`, while two
carry a second sentence that says what happens next —

- **Intake** — `No open requests. Everything the business asked for is done.`
- **Routing rules** — `No rules yet. Every request waits in Unassigned until someone picks it up.`

Those two are the ones where an empty list could be read as something being broken, so each says why it is fine.

## Row states
Six marks a row can carry, from `data-state`: `done`, `off`, `past`, `running`, `stale`, `waiting`.
`index.html` shows each one drawn.

## A field you can type into
An editable field with no value yet shows a prompt rather than a dash — `Add <label>` unless the caller
passes its own. The rule in the source is worth repeating here: *a fact we do not have is left out, not dashed.*

---

# Part two: what a thing's state is called

A list's three states are one kind of state. The other kind is the state a thing **is in** — a watch
to review, a playbook published, a clause outside the playbook. Each is a short key in the data and a
word on the screen, paired in a `const` map. `build.mjs` finds those maps by reading `src/`; it does
not hold a list of them, so a new one appears on the sheet on its own.

Run `node states-handoff/build.mjs --verbose` to print every one it found.

## One judgement, seven vocabularies
The thing to know before touching any of this: **a clause's grade against the playbook is written
seven different ways**, across two different key sets —

- `unacceptable` / `fallback` / `preferred` / `missing` / `none`
- `outside` / `fallback` / `within` / `missing` / `other`

— and three maps exist only to translate between them: `AQI_FROM_REVIEW`, `PK_FROM_REVIEW` and
`MX_RD_STATUS`. They do not all run the same way: the first two translate review words into landing
words, `MX_RD_STATUS` goes back the other way.

The source says why, and it is a reasonable answer rather than an oversight:

> They are the same judgement under two names, so the names are mapped rather than recomputed.

The practical consequence for anyone changing one: **a change to one vocabulary is not a change to
the others.** Renaming a grade means touching the label maps, both key sets, and the translations.

The sheet works out which maps are translations rather than being told: a map counts as one when
every value it gives is a key of some other map.

## Two maps that say the same thing
`AQI_STATUS` (`art-issues.js`) and `PK_STATE` (`art-packs.js`) hold the same four keys and the same
four words under two names. The sheet spots that by comparing their contents, and flags it, because
changing one and not the other would split them silently.

---

# Part three: while it works, and when it will not

Found by **mechanism, not wording**: a spinner, a wait or loading class, or a plain gerund. Wording
alone would drag in menu items that end in an ellipsis — `Assign to…`, `Custom range…` — which are
not states at all.

## While it works
Eleven places say something while they wait, and there is no one component for it: five different
classes (`sx-spin`, `is-reading`, `ai-wait`, `rqp-loading`, `is-wait`) carry five of them, and the
other six swap the words in place with no class.

One thing worth keeping if these are ever pulled together: **every one is a gerund and ends in an
ellipsis** — `Checking…`, `Reading the request…`, `Opening the PDF…`, `Syncing…`, `Waking up…`,
`Waiting for Google…`. The app always says what it is doing, never just "Loading".

## When it will not
Three warnings — `rqg-warn`, `artc-warn` (*"Pick two different versions."*) and `aqi-cap-warn`
(*"<n> outside the playbook"*). Each is a judgement about the work, not a failure of the app.

## When the list will not load
The app now has one failure state, and **its words and behaviour are the settings artifact's, kept
exactly** — nothing here was invented:

| When | What the person reads |
|---|---|
| **It fails** | *&lt;list&gt; couldn't be loaded* · *Check your connection and try again.* · button *Try again* |
| **Trying** | button *Trying…*, with a ring, disabled, `aria-busy` |
| **Still failing** | *Still not loading. If this keeps happening, contact your admin.* · focus returns to the button |

Two lines, and **the second only after a try that did not work**, so the app never leads with
"contact your admin" before it has earned it. The whole table stands down while it fails: nothing
was read, so there is nothing to search or sort, and an empty table would be a lie.

See it at `?fail=<list>` — `?fail=Templates`, or `?fail=1` for every list that uses the shared
table — the way `?first` and `?access=request` show the first run and the wall. The second try
succeeds, so the state can be left as well as entered.

Lists with their own renderer (Playbooks) do not use the shared table and so are not covered.

## When the link leads nowhere
An unknown address used to land on Home without a word, which hid the fact that the link was wrong —
the person blamed themselves, or the app. It now shows the artifact's own state:

> **Page not found**
> It may have moved, or you may not have access.
> [Back to Home]

The address that led nowhere is **left alone** rather than rewritten, so the person can still see —
and send on — which link is broken, and the rail highlights nothing because nothing is open.

Only the button differs from the artifact, which says *Back to General* because it is the Settings
app; here it names this app's own first page.

## The words that are not states
Everything else the search turns up is something else wearing the same words: a line of contract
text containing "unavailable", and a **Retry button in the chat whose handler only says it is not
built** — `toast('Retry comes in the next pass.')`.

So a list that will not load is covered. **A chat reply that will not come is not**, and neither is
a save that is refused or a screen someone may not open.


---

# Part four: the door shut, and the first time through it

## When someone may not see a thing
The prototype has **one** access wall, for an artifact (`artifacts.js`), and it is a two-step flow
rather than a dead end:

| Step | What the person reads |
|---|---|
| **Shut** | *You need access to this artifact* · a note field, *Add a note to request access*, labelled *Message to the owner* · button *Request access* |
| **Asked** | *Request sent* · *Your request to share this artifact with you has been sent to &lt;owner&gt;* · button *Back to artifacts* |

Worth copying if another screen ever needs one: **it never leaves the person at "you cannot"**. It
gives them the one action that can change the answer, and a way back.

### Two of the revamp's settings states now exist here
| What it says | How it works | See it |
|---|---|---|
| `Not added to Clavia yet. Ask your admin to add <app>.` | a fourth connector state, `none`, beside on / wait / fix | `?notadded=<app>` |
| `Not yet acting on requests` | read from the connectors — true while no request channel is connected | `?notacting` |

The second is **derived, not set by hand**: it clears itself once a request channel is connected,
and the flag only forces it for review. It shows on all three Intake pages in the same words,
because it is one fact about the whole of intake, not three different problems.

The first keeps the revamp's own weakness on purpose: the row still offers **Connect**, and the line
is the only thing telling the person why pressing it will not help. Worth deciding whether to fix
that here or in the revamp.

The settings revamp gates in two further ways, neither of them a wall: *Only legal admins see this*
on Connectors, and *Built-in fields stay in place and can't be moved or removed* on the field pages.
Neither hides anything — the person still sees the thing and is told why it will not move.

## The first time through
A new agent arrives **unnamed** and interviews the person (`agents-chats.js`): three questions, each
answer acknowledged in words, and **the first answer names the agent**.

1. *What should I mainly help with?* — four choices, which also supply the agent's name
2. *How should I work?* — three choices
3. *Where do most of your documents live?* — four choices

Skipped, it says *"I'll start with the defaults, and you can change them any time."* — so the first
run is an offer, never a gate.

Elsewhere one screen says the app is not set up yet rather than that nothing exists:
*Connect your tools to get started* (`app.js`).

**The revamp carries that idea much further.** Nine settings pages show one banner,
*Not yet acting on requests* — on approvals, complexity, forms, iprops, lawyers, rprops, rules, sla
and tprops. That is a product-wide first-run state, not a per-page empty one: intake is configured
but not yet live, and every page of it says so in the same words. Nothing in `src/` matches that line.

---

# Part five: the settings revamp

**This part is a design source, not this app's code.** It is read from the Clavia settings artifact,
which proposes a revamped Settings — General, Memory, Connectors, Skills, Notifications, and the
Workspace and Intake pages. The snapshot lives in `settings-states.json`.

```
node states-handoff/extract-settings.mjs <path-to-the-artifact's pages.js> [url] [version]
node states-handoff/build.mjs
```

The artifact's own files are **not** committed here: they are published outside this repo and are
someone else's markup. Only the snapshot is.

## Code to code
The right-hand column on the sheet is **computed, not asserted**: each line is looked for verbatim in
`../src`. "Not in the prototype" means the prototype does not say that today — it is a gap to close
or a difference to decide on, not a bug.

What that comparison found:

| The revamp says | Here today |
|---|---|
| `No skills yet. A skill is reusable instructions that teach Clavia how you work.` | **present** — `skills.js` |
| `No approval rules yet.` | missing |
| `No memories yet` | missing |
| `Connected as <email>` on a connected app | missing — the prototype says `Connected`, without the identity |
| `Not added to Clavia yet. Ask your admin to add <app>.` | missing — the prototype has no such state |

## Connectors: three states, not two
An app can be **connected**, **not connected**, or **not provisioned for the workspace at all**.
The third looks identical to the second — both show a `Connect` button — except for its line.
So the line is the only thing telling the person why pressing Connect will not help them.

A connected row also carries the account it is connected as, and offers Reconnect, Turn off and
Disconnect; a not-connected row offers only Connect.

The admin list adds a second dimension: eight of the nine apps are added to the workspace,
`docusign` is not, and every added app is set to `person` — each person connects their own account.

## The hooks do not exist here
The revamp tags elements with `data-test-state` (`ready`, `editable`, `empty`) and `data-test-id`.
**The prototype uses neither: `data-test-id` appears 0 times in `src/`.** The shipped app does use
them, so this is a gap between the prototype and both the revamp and production — worth knowing
before anyone writes a test against the prototype.

---

## What this hand-off does not cover
Each part is a floor on what exists, not a ceiling, because each is found rather than listed:

- **Part one** reads the list states only.
- **Part two** reads vocabularies named as `const` maps, so a state built inline is not picked up.
- **Part three** finds a working state by its mechanism, so one with neither a class nor a gerund is missed.
- **Part four** finds the one access wall and the one onboarding flow by name, so another built
  differently would be missed.

**Artifact states not brought across**, because the surface they belong to does not exist here:

| State | Why not |
|---|---|
| `Every field is already on this page.` · `Try another word, or create it below.` | the revamp's add-field picker; this app has none |
| `No memories yet` | there is no Memory settings page here |
| `No approval rules yet.` | there is no approval-rules list here |
| `Built-in fields stay in place and can't be moved or removed` | there is no built-in-field concept here |
| `Only legal admins see this` | no section here is gated by role |

Each would have meant inventing the screen underneath the words.

Still absent: a failure state for anything other than a list — a chat reply that will not come, a
save that is refused.

Part five covers only states the revamp **declares** — tagged with `data-test-state`, or carried in a
connector row's controls. A state the revamp draws without marking it is not picked up, so this is a
floor on what the revamp has, not a ceiling.
