---
finder: code
slice: slice.lb-1348-cancelled-request-hides-tracker
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The who-has-it line and the tracker are two separate draws in the same block, and the signing chip sits between them. | Hiding only the tracker would leave "With legal" on a cancelled request, which is the sentence engineering's decision removes; the signing chip must stay drawn (it already goes quiet on a cancelled request). | fe:clavia/intake/RequesterPortal.tsx "{waiting ? <b>Waiting on you</b> : <span>With legal</span>}" and fe:clavia/intake/RequesterPortal.tsx "{!cancelled && typeof r.stage_index === 'number' && (" |
| code.2 | The tracker already has a condition of its own (a stored stage index), so the cancelled branch has to combine with it rather than replace it. | A request with no stage stored draws no tracker today; a cancelled request must draw neither the tracker nor the line whatever its stage is. | fe:clavia/intake/RequesterPortal.tsx "typeof r.stage_index === 'number' && (" |
| code.3 | The status the branch reads is `r.status`, the UI value `fromLegalStatus` gives, and the same screen already tests `r.status !== 'done'` for the waiting line. | Reading `legal_status` instead would work today but would be a second vocabulary in one file; the branch must read the same field the rest of the page reads. | fe:clavia/intake/RequesterPortal.tsx "const waiting = r.waiting_on === 'requester' && r.status !== 'done'" |
| code.4 | The two halves of the answer line — who holds the request and whether legal is waiting on the person — are the only place a cancelled request used to say legal had it. | Nothing else on the page names a holder, so the one line must be drawn where both were; a fix that only removed the holder would leave the tracker marking a path for work nobody is doing. | fe:clavia/intake/whoHasIt.ts "export function whoHasIt(r: { assignee_name?: string | null; delegated_to?: string | null }): WhoHasIt {" |
