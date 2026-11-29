# gap-confirmer-template-page-unplaced

14 seeded rows from prd-work/findings (13 from part-1-chat.md, 1 from part-2-playbooks.md). All 14 dropped: none is a code gap a user would see. None was in prd-work/gaps/gaps.json under its own id. No row added. No one-way-door row.

## Book work (for write-prd)

1. **Draft from a template has no action** (F-2026-11-19-311207). Template from precedents is settled: it runs legal-template.extract, and canvas.r.a-template-from-precedents-starts-from-the-newest-and-says-what-it-took is removed. Draft from a template is still kind.chat-job.draft-from-a-template, `planned`, with no action. Its rules sit on canvas/00-about.md (canvas.r.a-template-opens-as-a-draft-with-its-fields-shown, ...-a-deal-described-in-the-chat-fills-the-fields-as-tracked-changes, ...-a-precedent-fills-the-fields-and-offers-what-was-negotiated, ...-a-precedents-effective-date-is-never-copied, ...-a-draft-is-renamed-after-the-counterparty, ...-turning-a-draft-one-way-is-a-set-of-tracked-changes) and canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording, all `decided`, with no action, so no ticket. legal-template.make-a-draft is removed as Intake's. The PM must say whether this chat job gets an action and which feature is its home.
2. **Two examples disagree** (F-2026-11-20-148114). canvas.x.the-chat-and-the-panel-must-work-on-the-same-records says "the turn answers that a new version was made". canvas.set-version.x.the-chat-puts-it-back-to-the-latest says no version is made, and the code agrees with that one (fe:clavia/chat/chatStore.ts "useArtifactStore.getState().setVersion(null)"; the card reads "changed since v<n>"). Fix the first example.
3. **canvas.r.nothing-stores-it is stale** (F-2026-11-20-755729, F-2026-11-20-764655). It is `today`, but a reload of /playbooks/<id> and /chat/pb-ses-<id> puts the playbook back from the address. A reload of a New Chat with a proposed edit reopens the document too (fe:clavia/chat/ProposedEditPanel.tsx "if (last) openDocument(last)"). The rule's own text already names the address exception. Its sentence ("a reload ... start with nothing open") needs rewording, or a decision under q.chat-is-not-stored.
4. **canvas.open-request.r.building-the-request-shows-the-working-card is on the wrong page** (F-2026-11-20-530899). It is about part-4-requests' request card on /assistant, yet it sits on canvas/open-request.md. Its code gaps are already in gaps.json under the rule's own id and canvas.open-request.building-card-centred-no-read, homed at feat.intake-work.scope.tabs and feat.chat-canvas.scope.two-kinds.
5. **canvas.f.kind lists 3 values, and the code has 5 viewers** (F-2026-11-20-360423). fe:clavia/artifact/types.ts CanvasType has Playbook, RequestDraft, ChatRequest, RequestDocument and PlaybookIncoming. The field says "today the switch has the first two". The book should name ChatRequest, RequestDocument and PlaybookIncoming, or fold them under request and playbook. The missing Template viewer is the code gap missing-action:canvas.open-template, which is in this rescan's part-1-chat list.
6. **Proof rows** (F-2026-11-20-423090, -568920, -630110, -101459):
   - proof.canvas-with-no-canvas-open-a-turn-changes-nothing rests on canvas.set-version.r.with-nothing-open-it-changes-nothing, which is `unknown`.
   - proof.request-submit-with-ai-shows-the-working-card-then-the-draft has parts that rest on canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here, which is `unknown` (q.canvas-open-request-no-screen-reaches-it is open).
   - proof.canvas-a-second-playbook-replaces-the-first-at-its-latest is still the only proof for canvas.open-playbook.r.always-starts-at-the-latest-version.
   - Already fixed: canvas.r.nothing-stores-it and canvas.r.one-at-a-time are `today` again, so their proofs rest on live rules.
7. **feat.chat-canvas P29** (F-2026-11-20-720629). screen.thread-screen.artifact-shortcut, screen.project-page.open-playbook and screen.thread-screen.request-canvas are in started_from, but no person can reach them this phase. Either take them out of started_from, or mark them as unreachable for this phase.

## Fixed

- F-2026-11-20-762570 (PR #828 frame): prd/screens/part-2-playbooks.md (Empty state, screen.playbook-details-page.k.loads-in-pieces) and screen.canvas.k.before-first-answer now describe the grey playbook frame. Nothing left to do.

## Gaps of other parts
None found.

## Ids I could not place
None. Every row got a book id from the live book.
