---
slice: slice.legal-activity-messages-column
kind: questions
made_by: make-decisions
date: 2026-11-11
---

# Questions for the person: slice.legal-activity-messages-column

Two open, both one-way, both for the PM (Apoorva Ankit), asked by this slice after decision review round 1
(rv1.01 to rv1.06). While nobody answers, nothing changes: the app keeps doing what PR #454 ships (built by LB-318
and LB-523), which is the recommended option of each.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-activity-who-sees-a-reply-to-a-named-line | legal-activity.legal-intake-add-note.k.who-sees-a-reply | legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now) | the same |
| 1 | q.legal-activity-notes-before-lb-318-reach-the-named | legal-activity.legal-intake-add-note.k.lines-before-lb-318 | yes: every note that names a person outside legal is shown to them, whenever it was written (today) | the same |

## q.legal-activity-who-sees-a-reply-to-a-named-line

```question
id: q.legal-activity-who-sees-a-reply-to-a-named-line
slice: slice.legal-activity-messages-column
cases: [legal-activity.legal-intake-add-note.k.who-sees-a-reply, hp.reply-visibility-not-in-pm-words]
reference: pm:answers.md "during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role"
read:
- pm:answers.md
- pm:request-2026-11-01-teams-roles-visibility.md
searched: [reply, replies, tagged, mention, receiver sees]
reference_option: legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now)
door_tests:
- stored data: no, the second option drops tags a caller sends on a reply but changes no field
- people part way: yes, the fourth option newly shows replies already written to people who could not read them
- deletes data: no, nothing is removed under any option
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the third and fourth options show one person outside legal the words of another
- permissions: yes, it decides who outside legal may read a line
batch: 1
blocks: [legal-activity.legal-intake-add-note.k.who-sees-a-reply]
ask: When legal's internal note names two people outside legal (say the person who asked and a deal-team member) and one of them replies under it in their requester view, who sees that reply? Your words cover the people a reply itself tags: during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role. Still open: the people the note names whom the reply does not tag. Today the requester view's Reply box has no tag picker, so a reply tags nobody and outside legal only its writer sees it; Add Note itself stores whatever tags a caller sends.
options: [legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now); legal and the writer only: a reply never tags, and Add Note drops the tags a Non-Legal caller sends on a reply; also everyone outside legal whom the note names, for replies written from now on only; also everyone outside legal whom the note names, replies already written included]
recommended: legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now)
default_if_no_answer: legal, the writer, and anyone the reply itself tags (the PM's rule keeps a Non-Legal writer's tags to the deal team; the run checks none today), and nobody else the note names (the Reply box keeps no tag picker for now)
level: main
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

### 1. Restate the case
Ana in legal posts an internal note on RQ-1 that names Roger (who asked) and Mei (deal team). Roger replies under
it from his requester view. Mei opens hers. Row legal-activity.legal-intake-add-note.k.who-sees-a-reply; hard part hp.reply-visibility-not-in-pm-words.

### 2. Who is hurt, and how many
Every person outside legal named in a note with another person outside legal: unknown, count on the tenant. Under
today's way Mei does not see Roger's answer; under the third and fourth options Mei reads words Roger wrote to legal.

### 3. What the reference product does
Legal Brain copies no other product; the PM is the reference. Her words cover the people a reply tags:
pm:answers.md "during their replies they can mention anyone from the deal team, and the receiver sees the message according to their role".
They do not say whether the others a note names see a reply that does not tag them.

### 4. What our code does today
The reply keeps the note's `internal`: be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "boolean open = replyTo ? toLine.internal == false : reply".
The run stores the tags a caller sends, a reply included, with no check: be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "mentions: asList(p.mentions).collect".
The requester view's Reply sends none: fe:clavia/intake/RequesterPortal.tsx "addNote({ id: r.id, text: body, replyTo: lineId })".
So outside legal only the writer sees it: fe:data/intakeRecords.ts "return wrote && !!a.reply_to".

### 5. Options
- Legal, the writer, and anyone the reply itself tags from the deal team (the PM's mention rule; today the box has no picker, so in practice legal and the writer).
- Legal and the writer only: a reply never tags, and Add Note drops a Non-Legal caller's tags on a reply, so the pick holds at the run and not only on screen.
- Also everyone the note names, for replies written from now on.
- Also everyone the note names, replies already written included.

### 6. Cost to people part way through
Options 1 and 2: none, replies already written are read as today. Option 3: none for old replies. Option 4: replies
Roger wrote while only legal and he could read them are newly shown to Mei.

### 7. Data shape and undo
No option changes a field. Option 2 changes what Add Note keeps on a reply from a Non-Legal caller (no tags);
undo is the same change back. Options 3 and 4 change who the read and the screen pass; undo is the change back,
but a reply already shown cannot be unseen.

### 8. Law and privacy
GDPR data minimisation: options 3 and 4 show one person outside legal what another wrote to legal. That is a
privacy door for the PM. Options 1 and 2 keep a reply as private as the note it answers, widened only by a tag the
writer chose.

### 9. Pick and why
Recommended: option 1, because it is what runs and it follows the PM's own mention rule. Pre-mortem: a tag picker
is added to the Reply box and a Non-Legal reply tags someone off the deal team; guard: the deal-team step
(legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them) must run on that box.

### 10. Proof that it works
Given Ana's internal note on RQ-1 names Roger and Mei, and Roger replies under it without tagging anyone
When Mei opens her requester view
Then under Messages she sees Ana's note and not Roger's reply
And Mei's call to Legal Intake | List Activity (gated) for RQ-1 returns Ana's note and not Roger's reply
And Ana sees both on the Activity tab

## q.legal-activity-notes-before-lb-318-reach-the-named

```question
id: q.legal-activity-notes-before-lb-318-reach-the-named
slice: slice.legal-activity-messages-column
cases: [legal-activity.legal-intake-add-note.k.lines-before-lb-318, hp.old-notes-reach-the-named]
reference: silent: the PM's answer of 4 Nov covers posts from the box after the switch went, not notes already written
read:
- pm:answers.md
- pm:request-2026-11-01-teams-roles-visibility.md
searched: [note, internal, before, already written, old notes]
reference_option: none
door_tests:
- stored data: yes, the third option adds a new field, a mark legal sets on a line; the first two store nothing new
- people part way: yes, notes written under the old line are shown, or not, to the people they name
- deletes data: no, nothing is removed under any option
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, words legal wrote as legal-only reach a person outside legal
- permissions: yes, it decides who may read lines already written
batch: 1
blocks: [legal-activity.legal-intake-add-note.k.lines-before-lb-318]
ask: Before LB-318 (5 Nov) legal wrote internal notes under the line: Only people in legal see this. The requester is never shown a note. Since LB-318, a note that names a person outside legal is shown to that person under Messages, and that includes notes written before 5 Nov under the old line. Should those older notes be shown to the people they name?
options: [yes: every note that names a person outside legal is shown to them, whenever it was written (today); no: only notes written after LB-318 are shown to the people they name, and older notes stay inside legal; only after legal confirms: older notes stay inside legal until a lawyer marks one as shown]
recommended: yes: every note that names a person outside legal is shown to them, whenever it was written (today)
default_if_no_answer: yes: every note that names a person outside legal is shown to them, whenever it was written (today)
level: main
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

### 1. Restate the case
On 1 Nov Ana in legal wrote on RQ-1 an internal note "@Roger is slow to sign, chase his manager", under the box line
"Only people in legal see this. The requester is never shown a note." On 5 Nov LB-318 shipped. Roger opens his
requester view. Row legal-activity.legal-intake-add-note.k.lines-before-lb-318; decision review rv1.01.

### 2. Who is hurt, and how many
Every person outside legal named by user id in an internal note written before 5 Nov: unknown, count on the tenant.
Notes from before LB-96 carry no mention with a user id, so they reach nobody.

### 3. What the reference product does
Legal Brain copies no other product. The PM's answer of 4 Nov is for posts from the box after the switch goes:
pm:answers.md "A note that @mentions the requester or a non-legal stakeholder is shown to that person in the requester view under Messages".
It does not say whether notes already written under the old line are shown.

### 4. What our code does today
The test reads each line's stored mentions, whenever it was written:
fe:data/intakeRecords.ts "return (a.mentions ?? []).some((m) => !!m.user_id && String(m.user_id) === String(userId))".
Nothing tests the line's date.

### 5. Options
- Yes: every note that names a person outside legal is shown to them, whenever written (today).
- No: only notes written after LB-318; older ones stay inside legal.
- Only after legal confirms each older note.

### 6. Cost to people part way through
Option 1: Roger already sees Ana's 1 Nov note today. Options 2 and 3: notes he can see today leave his Messages,
until (option 3) a lawyer confirms them.

### 7. Data shape and undo
Options 1 and 2 add nothing; option 2 is a date test on the read and the screen. Option 3 adds a mark on a line,
a new field. Undo of option 1 cannot unshow what was read.

### 8. Law and privacy
GDPR transparency and data minimisation: a note written as legal-only now reaches the person it is about. A
privacy door for the PM.

### 9. Pick and why
Recommended: option 1, because it is what runs and the PM's rule reads on any note that names the person.
Pre-mortem: a frank 1 Nov note about Roger reaches Roger. Guard: the PM's answer; option 2 if she says no.

### 10. Proof that it works
Given an internal note on RQ-1 dated 1 Nov 2026 that names Roger by user id
When Roger opens his requester view
Then under the PM's answer the note shows (option 1), does not (option 2), or shows only once a lawyer has marked it (option 3) under Messages, where "before LB-318" means the line's `at` is earlier than the LB-318 release time
And Roger's call to Legal Intake | List Activity (gated) for RQ-1 returns it or not in the same way

The other doors this slice touches are already decided by the PM and are not asked again:

| question | answer | decision |
|---|---|---|
| q.legal-activity-a-tag-grants-sight-and-reply | a tagged person sees their messages and may reply | dec.2026-11-01.teams-and-roles-decide-visibility |
| q.legal-activity-messages-column-by-role | Junior Non-Legal their own, Senior Non-Legal all their tags | dec.2026-11-01.teams-and-roles-decide-visibility |
| q.legal-activity-the-box-posts-a-note-only | every post from the box is an internal note; a note that names someone reaches them | answered on the add-note page |

Every other row in cases.md is a two-way door kept as the code already does it. No decision page is written: this
slice decides nothing new, it records what runs.
