# cf-journeys — notes for the integrator

Owned and changed: `prd/journeys.md` only. Nothing else touched.

J lines before: **J4 35, J8 2, J9 34** (J1, J2, J3, J5, J6, J7 already 0).
J lines after: **every J line 0** (`journeys.py check prd`). `check.py prd --changed prd/journeys.md`
shows no blocking failure; K03 is 0 and every warn line is a pre-existing known fault on another page,
inside its allowance.

What was added: one section, "The chat-flows stories (part-1-chat, from Apoorva Ankit's PRD of
2026-12-02)", with seven long stories and two short walks, written by hand. Nothing existing was
restyled, reworded or moved.

## 1. A `must be seen` that no rule on the action page says

`journey.ana-measures-a-draft-against-what-we-signed` step 8. Lena deletes
`Acme Corporation MSA (signed 2024).pdf` from the Repository while the run is waiting on its
"answered twice" card, and the story says the run names the input that has gone, drafts nothing from
it, and does not quietly reuse what it had already read as the position.

`chat-thread.redline-against-a-signed-agreement` has no rule for that.
`chat-thread.redline-against-a-playbook.r.a-gone-input-is-named-and-nothing-runs` says it for a
playbook, so the behaviour exists in the book one page away, and I did not cite it across pages
because the yardstick is a Repository document and not a playbook. The owner of
`redline-against-a-signed-agreement` should decide whether that page owes its own gone-yardstick
rule, or whether the playbook page's rule is the one home and should be widened to any input a
redline was measured against. This is the only step in the section whose `must be seen` cites no rule.

## 2. Two `verb` values moved under me while I worked

`journeys.py check prd` reported **J8 2** on my first run:

    J8 block 2 chat-thread.read-how-they-negotiate chat-thread.read-my-habits

Minutes later, with `journeys.md` untouched, the same command reported J8 0. Both pages now carry
`verb: domain`, not `verb: read`, so J8 (which only looks at read actions) no longer sees them.
Another writer changed the verb between the two runs. Nothing is wrong with the book either way, but
two things follow:

- If the verb goes back to `read`, J8 needs each of them to run **after one of its inputs**, not just
  anywhere. `journey.ana-writes-the-note-and-nothing-sends` is already built for that and keeps
  working under either verb: steps 1 and 2 (`legal-email.create`, `legal-email.mark-sent`) are there
  as build inputs for `read-my-habits`, which reads `legal-email`, and step 3
  (`legal-repository-document.add`) is there as a build input for `read-how-they-negotiate`, which
  reads `legal-request` and `legal-repository-document`. Please do not drop those three lead-in steps
  as scene-setting: they are what holds J8 at 0 if the verb flips.
- Whoever owns those two pages should say which verb they mean. "Read the person's own habits out of
  the notes they have sent" and "Read how the other firm negotiates" both read and neither writes, so
  `read` looks right to me, and `domain` makes J8 blind to the two places in this feature where a
  person is shown what earlier turns produced.

## 3. Every one of her 59 journeys is named

She asked on 2026-12-02 that apart from the umbrella journeys every type of journey that can happen
has a reference. All 59 `kind.chat-flow.flow-NN-...` ids are now named in a journey step: there is no
flow I could not reach with a story. The spread is in my report; the dense ones are the redline forks
(flows 1 to 21, 37) and the eleven outputs (48 to 58), which share their action pages.

## 4. Two things I wrote in words rather than as a rule citation

Neither is a missing rule, only a place where the book's answer is open and a story should not pretend
otherwise:

- `journey.ana-drafts-for-northwind-and-makes-a-template` step 8 (flow 23, "Draft when the template is
  not named"). Her open decision 10 is the 30-card run, recommending one list card past about six
  fields, or only the fields the template marks required. The step says a long run of field cards is a
  thing the book still has open and cites only the two rules that do exist
  (`.r.which-template-when-none-is-named`, `.r.one-card-per-deal-field`). If
  `feat.chat-drafting-and-templates.scope.long-field-runs-as-one-card` gains a question id, that step
  should name it. R53 already lists that scope row as unanswered.
- `journey.ana-runs-the-q4-pack-and-one-file-is-locked` step 11 cites
  `chat-thread.unlock-a-locked-file.r.which-locks-it-opens-and-what-is-recorded`, which is her open
  decision 17 (open-only versus edit locks, and whether who unlocked what is recorded). The story
  follows her recommendation and does not assert it.

## 5. Where the interruptions came from, so a reviewer can judge them

Every interruption is a branch her section 7 says the walk-through did not take, or a change by
another person in another part:

| story | the interruption | why it is the one most likely to go wrong |
|---|---|---|
| ana-marks-up-northwind | Ben removes a clause from the SOW playbook between pass 1 and pass 2 (part-2-playbooks), then the halt on "No, the Customer" | a second pass reads the previous redlined version, so the ladder changing under it is the one input nobody re-reads; the halt is the branch where a wrong answer produces a confidently backwards redline |
| ana-marks-up-northwind | she answers two reading cards and walks away for an hour | the reading is the one approval everything else is built on, so a half-answered reading is where something gets drafted early |
| ana-runs-the-q4-pack | "Only the 1 I attached", three wrong passwords, a locked file found inside the archive, two rows unticked on the list card | all four are her unwalked branches, and three of them are the only places a password or a file she did not choose could leak into the run |
| ana-measures-a-draft | Lena deletes the yardstick mid-run (part-6-vault) | the position itself disappearing is worse than a missing draft, because what was already read could be reused silently |
| ana-drafts-for-northwind | Leave it blank, then she walks away for an afternoon | a blank left open is exactly where a plausible value gets filled in later |
| ana-works-rq-1047 | Lena changes RQ-1047's due date while Ana's update card is open (part-4-requests) | the only flow in all 59 that writes; a card that describes a record that has since moved is the one way a chat write lands on something else |
| ana-writes-the-note | the draft is left overnight, never sent, never addressed | her never-list says no note is sent and no recipient goes on one, and "it is still a draft tomorrow" is the only way to see that |
| ana-makes-eleven-things | seven of the eleven are never pressed; a PDF is asked of a memo nobody has made | the eleven are buttons, so anything that runs unpressed breaks her principle 1 |

## 6. One shape I would like confirmed

Her PRD's own route into every one of these is a person typing into the composer and pressing Send,
which is why J4 wanted `chat-thread.ask` and then the action back to back 31 times. So in these
stories each of Ana's messages is its own step and the work it dispatches is the step after it. That
makes the tables longer than the Templates or Repository stories, with `chat-thread.ask` on about
half the rows. It reads as her flows read, and it is what J4 asks for, but if the integrator would
rather the asks were folded into the action rows, that is a change to J4 and not to this page.
