# cf-unlock — notes

Owned and written: `prd/part-1-chat/chat-thread/unlock-a-locked-file.md` and
`prd/decisions/dec.2026-12-02.a-locked-file-is-asked-for-its-password.md`. Nothing else was touched.
`prd/part-3-templates/legal-template/upload-sort-out-other-files.md` was read and left exactly as it
was.

## 1. For cf-front: the screen rows this page needs

The page names these controls and screens in its "Screen text that must match" table. None of them is
in `prd/screens/part-1-chat.md` yet, and I did not edit that file. Every one is `ours: not built yet`
and its source is `pm:request-2026-12-02-chat-flows.md`.

| id | what it is | where | action it calls | note |
|---|---|---|---|---|
| screen.unlock-card | The unlock card | ours: not built yet. It rises above the chat box like the question card, one card at a time, while a run waits for a locked file's password | chat-thread.unlock-a-locked-file | it is the question card's shape with a masked field instead of option rows; her §9.1 card and her flow 59 row are its two sources |
| screen.unlock-card.password | the masked password field | inside the card, outside the message list | chat-thread.unlock-a-locked-file | the one fact the row must carry: what is typed here is not a message of the conversation |
| screen.unlock-card.unlock-it | Unlock it | the first of the card's three answer rows | chat-thread.unlock-a-locked-file | |
| screen.unlock-card.leave-it-out | Leave it out | the second answer row | chat-thread.unlock-a-locked-file | |
| screen.unlock-card.add-it-again | I will unlock it and add it again | the third answer row | chat-thread.unlock-a-locked-file | |
| screen.unlock-card.pager | n of m, the file's place among the locked files | with the card's title, and only when more than one file of the run is locked | no action: it says which of the locked files this card is | her §2 pager rule is cf-asks's; this row is only the control |

Screen cases for `screen.unlock-card` are cf-front's (K72, K83, K87, K92, K104, K107). Two of them have
answers on my page and should point at it rather than repeat it:
`screen.unlock-card.k.dialogs` and `screen.unlock-card.k.where-items-show` →
`chat-thread.unlock-a-locked-file.r.one-card-per-file-and-never-a-list`;
`screen.unlock-card.k.keyboard` has no answer in her PRD and needs a question of cf-front's own, since
a masked field that cannot be reached from the keyboard is a password nobody can type.

Two existing screens are named in my table and need no new row: `screen.bot-turn` (the unlocked line)
and `screen.composer.send` (the start). `screen.trace` is the work log her flow 59 speaks of and is
cf-asks's ground.

## 2. For cf-front: the feature row my front matter names

`feature: feat.chat-unlock-a-locked-file.scope.unlock-card` — one `in` row of
`part-1-chat/feature-chat-unlock-a-locked-file.md` "2. In and out", for the card itself. K78 fails
until that row exists, marked `in`, with that exact id. Suggested wording for the row: the masked card
outside the conversation that asks a locked file for its password, uses it once and keeps it nowhere.
If cf-front prefers another slug, tell me and I will change the key; I will not change it silently.

Two more rows would be worth having on that feature page, and they are cf-front's to write, not mine:
one `in` row for what is said once about every file that cannot be read (her principle 6, which lands
on cf-asks's `chat-turn.say-what-it-cannot-do`), and one `out` row for the Templates upload, whose
reason names q.chat-thread-unlock-a-locked-file-which-surfaces, because until she answers it the
Templates side is out of this feature's scope.

## 3. Ids I needed and did not find

| id | who owns it | what I did |
|---|---|---|
| feat.chat-unlock-a-locked-file.scope.unlock-card | cf-front | named it in front matter; see section 2 |
| screen.unlock-card and its five controls | cf-front | named them in the screen-text table; see section 1 |
| chat-turn.say-what-it-cannot-do | cf-asks | named the page only, in prose, never a rule id of it. Her flow 59 depends on it: the once-together message comes before the first card. If cf-asks names that page differently, my §1 prose needs the new id |
| chat-turn.ask-one-question | cf-asks | named the page only, in prose, for the card's shape and its pager. Same caveat |
| chat-turn.keep-the-receipt | cf-asks | **not** named. Her receipt rule is general and hers; my r.the-receipt-says-unlocked-and-never-the-value says only the one thing that is special here, that the line holds nothing of the password. If cf-asks's receipt rule ends up saying the same sentence, mine is the one to keep, because the password part is only true here |

Everything else my page names is already defined: `chat-thread.f.messages`,
`chat-thread.ask.r.one-typed-message-at-a-time`, `chat-turn.s.running`,
`chat-thread.reach.running-turn`, `actor.lawyer`, `screen.composer.send`, `screen.bot-turn`,
`dec.2026-10-27.pm-is-the-reference`, and
`legal-template.upload-sort-out-other-files.r.file-password-protected`.

## 4. Quotes

Every quote on both pages was verified with `grep -F` against
`prd-work/pm/request-2026-12-02-chat-flows.md` (and two against
`prd-work/pm/request-2026-11-26-templates.md` on the decision page). None failed. I could not use her
flow 59 row whole, or her bullet about there being no way to remember a password, because each holds
an inner double quote; I cut each at the nearest full clause instead.

Two sentences of her PRD I wanted and could not quote as a rule source, because they are about the
sample run and not about the product: the card title and the file name in it are her own sample data,
which she says herself must never become rules. So the title row in my screen-text table is written
with `<file>` and its source is the clause about one card per locked file.

## 5. A new case kind

`chat-thread.unlock-a-locked-file.k.which-lock` uses the kind `which-lock`, which `CASES.md` does not
list. The case is: a lock can stop a file being read or only stop it being changed, and a card that
opens the wrong kind asks for a secret it does not need. It is close to `bad-input` but not the same
thing, because the file is not bad input: it reads perfectly. If the skill wants it, the question for
the table would be "Which kinds of lock, guard or protection on the input does it undo, and which does
it leave alone?" — worth asking of any action that opens, imports or converts something a person
hands it. I did not add it to `CASES.md`; that is a skill change, not a book change.

## 6. Eleven main rules, one over the cap (R39)

The page has eleven main rules and no edge rules. Nine of them are hers and `decided`. The two over
the line are the two open doors — `r.which-surfaces-the-card-serves` and
`r.which-locks-it-opens-and-what-is-recorded` — and each dissolves into one of the nine the moment she
answers, which takes the page to nine. I did not split the page, and I would argue against splitting
it: a password surface read in two halves is how a field ends up on one page and what is recorded about
it on another. If the integrator insists on ten, the split I would make is to move the second door, and
only that one, onto its own page once decision 17 is answered and there is a record to describe.

## 7. What is not a rule here

Her §5.6 says plainly that nothing of this is built and that today a locked file is named and handed
back with nothing asked. No rule on my page is `today`; the current prototype behaviour is written in
§1 as the thing the flow replaces, in her words. Her §7 defect list names no defect of flow 59, since
flow 59 was never run.

## 8. The collision, and which way I would settle it

The argument is in the report to the integrator. In short: the card should serve the Templates upload
too, her 26 November rule should be replaced, and the reason is that her 26 November answer and her
2 December answer are not about different surfaces — they are about different beliefs about the same
file, and only one of them can be true at a time.
