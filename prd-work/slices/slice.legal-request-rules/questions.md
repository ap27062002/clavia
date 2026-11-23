---
slice: slice.legal-request-rules
kind: questions
made_by: make-decisions
date: 2026-11-24
skill_version: git:746d10f0 files:882d9a07
---

# Questions for the person: slice.legal-request-rules

One open one-way question. It blocks one row (who reads a draft) and nothing already built: the five gated reads ship for submitted requests, and a draft keeps today's behaviour in each read until the PM answers. The slice's other one-way row (the thread line's personal copies) is already answered by the PM's own decision dec.2026-10-29.kept-for-ever-and-only-free-text-masked (q.obj-lb-request-embedded-people-kept-for-ever), so nothing is asked for it.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-request-who-reads-a-draft | legal-document.update.k.a-draft-is-read-by | only the person who started it and an Admin, in every read | wait |

## q.legal-request-who-reads-a-draft

```question
id: q.legal-request-who-reads-a-draft
slice: slice.legal-request-rules
cases: [legal-document.update.k.a-draft-is-read-by, hp.a-draft-is-read-by-different-people]
ask: Who reads an unsent draft request, its thread, its documents and its comments? Get Request (gated) gives a draft only to the person who started it or an Admin; the thread, documents and comments reads also let in a draft's assignee and deal team; Get Request (not gated), Request Summary and Refresh Summary give a draft to anyone on the legal side. The rule says a person on a request reads it, and a draft has no number yet.
options: [only the person who started it and an Admin, in every read; everybody on it (the person who started it, its assignee, its deal team) and an Admin, in every read; everybody on it and the whole legal side, as the three ungated reads do today]
recommended: only the person who started it and an Admin, in every read
default_if_no_answer: wait
reference: silent: who may read a request that is still a draft, in the PM's answers and requests
searched: [draft, who reads a draft, unsent request, update-draft-who-may]
read:
- pm:answers.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-11-15-legal-raises-its-own.md
- pm:request-2026-11-03-lb-319-document-menu.md
- pm:request-2026-11-12-people-marks-red-green.md
- pm:request-2026-11-21-slack-form-and-updates.md
reference_option: none
door: one-way
door_tests:
- stored data: no, the reads change no stored field
- people part way: yes, people already on a draft's deal team or assigned to it may lose or keep sight of it
- deletes data: no, nothing is removed
- sends to real people: no, a read sends nothing
- money: no, nothing is charged
- law or privacy: yes, a draft may hold a requester's unsent words and documents, which the other options show to more people
- permissions: yes, it decides who may read a draft
blocks: [legal-document.update.k.a-draft-is-read-by]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
A request starts as a draft: no number, not submitted. The five gated reads, and three more reads, each decide on their own who may read a draft, and they do not agree.

### 2. Who is hurt, and how many
A requester whose unsent draft is read by people they did not mean to send it to yet. And an assignee or deal team member who sees a draft's thread but gets "not found" for the draft itself. Every draft request on the tenant is reached: 1 reader group gains or loses sight per option, across the 8 reads named in step 4.

### 3. What the reference product does
The PM team is the reference. Its answers and requests are silent on who reads a draft request (searched: pm:answers.md for "draft", the intake people request of 2026-10-31, the legal-raises-its-own request of 2026-11-15). The nearest answer, q.legal-request-update-draft-who-may, is about who may change a draft's fields, not who may read it.

### 4. What our code does today
Get Request (gated) v24 gives a draft to the submitter or an Admin only: be:docs/access-rollout/after/6ae72c41bd879d1920d323be_v24.ts "if (draft ? (all || mine) :". List Activity v23, List Documents v25 and List Comments v23 check no draft state: submitter, assignee, deal team or Admin. Get Request (not gated) v24 and Request Summary v16: `isDraft ? (legal || mine)`, so anyone on the legal side.

### 5. Options
1. Only the person who started it and an Admin, in every read (recommended).
2. Everybody on it and an Admin, in every read.
3. Everybody on it and the whole legal side, as the three ungated reads do today.

### 6. Cost to people part way through
Option 1 takes the thread, documents and comments of a draft away from its assignee and deal team, who can read them today. Option 2 gives the draft itself to them through Get Request, which refuses them today. Option 3 keeps the blanket legal read the PM took away on 2026-11-23, for drafts only.

### 7. Data shape and undo
No stored field changes. Every option is a change to read tests only, and a redeploy of the old versions undoes it (backend/docs/access-rollout/before/).

### 8. Law and privacy
Duty checked: GDPR data minimisation (personal data seen only by those who need it). A draft may hold the requester's unsent words and documents. Option 1 shows them to the fewest people; option 3 to the most. This is why it is a one-way door for the PM.

### 9. Pick and why
Recommended: option 1. A draft has reached nobody yet, so the requester and an Admin are the only people with a reason to read it, and it matches Get Request (gated), the read that already decides drafts on purpose. Not decided: the PM answers.

### 10. Proof that it works
Given Roger starts a draft request, assigns nobody, and adds Grace to its deal team before submitting
When Grace and Ana (a Legal Junior on no part of it) open the draft's thread, documents and comments, and Roger and an Admin do the same
Then under option 1 Roger and the Admin read all four, and Grace and Ana read nothing and are told nothing
