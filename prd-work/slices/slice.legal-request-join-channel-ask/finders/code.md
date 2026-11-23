---
finder: code
slice: slice.legal-request-join-channel-ask
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Hard parts found by reading: code

The change in one sentence: a second channel ask from the same person about the same thing joins
the first open request as the asker's reply line plus one event line, and the request page labels
that line "Joined from another <channel> thread". What makes it false in real use is listed below.

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The join itself (the look for an open request, the reply line and event line in one call, the "Added to RQ-n" reply) is in no automation this repo exports: Create Request still claims a new RQ number for every ask that names no draft. | The repo holds only the screen half. The backend half lives in unify-apps/uacode PR #64622 on QA only, so none of the six rules can be read or proved from this repo until it is exported and linked. | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String number = 'RQ-' + next" | open: today.md o.01 |
| code.2 | The screen marks a line joined only when the undeclared key `msg.joinedFrom` is set on it; the thread line object declares msg with subject and body only. | Any writer of the activity row that rebuilds `msg` (an edit, a later fix) drops the key, and the label and Lift out vanish with no error. Which line carries it (the reply or the event line) cannot be read here; if both do, the label shows twice. | fe:data/intakeRecords.ts "joined: row.msg?.joinedFrom"; be:entities/ENTITY_TYPE/legal_activity_5.json "\"title\": \"Message\"," | open: today.md o.02 |
| code.3 | The label names a channel only through the 5-key CHANNEL map the line's logo uses; a join from jira, servicenow, a form or chat reads "Joined from another thread". | The book says the reply line is marked with the channel it came on; for every channel outside the map the screen drops the name. | fe:clavia/intake/joinedAsk.ts "'Joined from another thread'"; fe:clavia/intake/common.tsx "export const channelByKey" | open: today.md d.02 |
| code.4 | Two asks from one person at the same moment: nothing in this repo raises them one after the other per asker; Create Request claims a number with no lock on the asker. | legal-request.join-channel-ask.r.two-asks-at-once-make-one-request depends on a serialising step that cannot be read here; without it both asks find no open request and two requests are made. | legal-request.join-channel-ask.r.two-asks-at-once-make-one-request; be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_7.json "String number = 'RQ-' + next" | open: today.md o.03 |
| code.5 | The requester's own view reads only lines marked `internal: false` (and the gated read never sends Clavia lines). The join's event line, if written as a Clavia line, never reaches the asker on the portal, and the joined reply shows there with no joined mark. | The asker learns of the join only from the "Added to RQ-n" reply in their channel thread; on the request's portal page their second ask looks like an ordinary reply. Whether the joined reply is written `internal: false` cannot be read here. | fe:data/intakeRecords.ts "portal: row.internal === false"; be:entities/WORKFLOW_DEFINITION/6ae7293a2d67f044dba61625_6.json "never comments, internal notes, emails or Clavia lines" | open: no book row says what the requester view shows of a join |
| code.6 | The joined label is drawn by the same ActivityList for Overview's newest five as for the Activity tab, so a joined line shows its label (and, for the assignee, Lift out) on Overview too. | The book places the joined line on the Activity tab; the Overview copy is not in the book. | fe:clavia/intake/RequestPage.tsx "<ActivityList events={shownEvents} ctx={eventCtx} recent />" | open: not in the book |
