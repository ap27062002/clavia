---
slice: slice.legal-request-working-card-every-wait
kind: questions
made_by: make-decisions
date: 2026-11-11
---

# Questions for the person: slice.legal-request-working-card-every-wait

None blocks this slice. The four questions of PR #455 were answered by Apoorva Ankit on LB-559 (Atlas comment e_6af36f6f2a78505607d4db65) and are kept here so their rules have their answers.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.working-card-which-waits | legal-request.r.every-wait-shows-the-working-card | all | answered: "1> all" |
| 1 | q.working-card-on-a-failure | legal-request.r.every-wait-shows-the-working-card | a red step with Try again | answered: "2> a red step with Try again" |
| 1 | q.working-card-compare-counts | screen.request-page.compare-pending | no counts until the backend can give them | answered: "3> dummy for all" |
| 1 | q.working-card-still-working-line | legal-request.r.every-wait-shows-the-working-card | yes | answered: "4> yes" |

## Points to raise with the PM (two-way, none blocks)
- The upload's Still working line says Long contracts can take up to a minute. in place of the prototype's Scanned PDFs take longer to read., because a request takes only .docx.
- The clause and change counts on Compare are dummies, as she chose. A person can read them as real.
- The build card has no Try again: the agent's failure is the chat's own error.
- **One-way door:** when DocuSign has sent the envelope and Signing refuses it, the card has no Try again, because her "2> a red step with Try again" did not cover a send real people already have. f.working-card-send-already-with-the-provider. Default until she says: no Try again.
- Her "4> yes" was asked about Compare; the slow line is on every wait, each in its own words, reading it with "1> all". Confirm.
- Her "3> dummy for all" is read as Compare's two counts. Confirm.
- Checking approval rules ticks with none on an upload, as the prototype's does, though the app has no approval rules and checks nothing. A person can read it as a real check.
- A timeout where the call still finishes on the server: Try again can make a second comparison or version.
- Restart the approval is not on her list of waits and has no card. Ask for an approval has no code yet.
