---
slice: slice.legal-document-doc-playbook-ask
kind: today-check
checker: today-checker-doc-playbook-ask
made_at: 2026-11-10T13:49:12Z
status: done
skill_version: git:none files:e3b0c442
---

# Today check: Playbook and Ask Clavia beside a request's document

Sample from `check.py --sample`: t.05, t.08, t.10, t.14, t.19, t.20, t.27, t.36, t.44 (9 of 44 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.05 | yes | yes | yes | documentHost/context.tsx:16 throws with no provider; useReviewSession, AskScreen and ClauseCard all call useDocumentHost; the only DocumentHostProvider is word/WordPane.tsx:50, nothing under clavia/ mounts one; review/ask import no office.js reader (documentHash.ts takes only the UNTITLED_DOCUMENT constant) |
| t.08 | yes | yes | yes | ReviewDocumentInput (wordPlaybooks.ts:43-49) has exactly the five fields and usePlaybookReview passes it whole to the call; reviewLookupFilter (l.100-107) matches source 'word', document_hash, review_playbook_key, oUId, plus mTm >= run start (a time floor, not a fifth identity key) |
| t.10 | yes | yes | yes | grep of app/src/word for isLegal, .legal, legalRole, role, permission: no gate hits (only CSS data-role and copy); canWrite = host.available (useReviewSession.ts:202) gates run, re-run; AskScreen passes canWrite={host.available} to clause cards for apply/undo; editWithAi has no gate at all |
| t.14 | yes | yes | yes | editBlockedBy (data/liveDoc.ts:77-84) returns the legal refusal first; both callers (RequestPage.tsx:1429, RequestDocumentArtifact.tsx:75) pass legal = isLegalUser(roleIds), which is Legal or either Admin role id (data/members.ts:14-27) |
| t.19 | yes | yes | yes | store.ts: module-level Map outside React, comment "Nothing is saved" matched by code (no localStorage/sessionStorage in word/review); MAX_SESSIONS = 4 enforced by dropOldest in writeSession and claimSession, map order re-set on each touch, so the least recently touched goes |
| t.20 | yes | yes | yes | ReviewHead.tsx:65 disabled={isRunning} on Re-run; PlaybookReviewScreen.tsx:127 isNotRunYet needs !isRunning so the Run note is not drawn; runPlaybookById (useReviewSession.ts:132-138) skips beginRun when that playbook is watched or has reviews. Not in the claim: rerun() itself has no isRunning guard, and picking a different playbook mid-run starts a second run |
| t.27 | yes | yes | yes | the quote is a comment (AskScreen.tsx:4); the code that backs it: AskScreen passes no tools to the copilot (grep tools/clientTools: comment only), and index.html:83-96 loads word.js only on /word paths after office.js; the bundle's own clientTools hand-off is outside the repo and not checked |
| t.36 | yes | yes | yes | readDocumentText(host) is inside analyse(), called by each beginRun (useReviewSession.ts:96-112), so a re-run reads afresh and a run keeps its own documentText; grep of word/review/session for version/subscribe/onChange/documentChanged: only playbook versions and the store's own listener, nothing on the document |
| t.44 | yes | yes | yes | data/contracts.ts:95 legalRequestId?: string sits beside source, document_title, document_url, document_hash in the contract row type; backend OBJ_lb_contract_3.json (highest on disk) also names legalRequestId |
