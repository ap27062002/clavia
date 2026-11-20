---
slice: slice.legal-request-side-and-level-access
kind: today-check
checker: today-checker-side-and-level
made_at: 2026-11-19T18:06:54Z
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Today check: a person's side and level are two app roles, and every gate reads them

Sample from `check.py --sample`: t.02, t.10, t.101, t.102, t.105, t.106, t.107, t.108, t.109, t.12, t.20, t.21, t.22, t.25, t.26, t.27, t.28, t.29, t.30, t.32, t.36, t.37, t.38, t.39, t.40, t.41, t.42, t.44, t.45, t.52, t.53, t.54, t.55, t.56, t.60, t.61, t.65, t.69, t.70, t.72, t.73, t.74, t.76, t.77, t.78, t.82, t.83, t.84, t.85, t.86, t.90, t.93, t.97, t.99 (54 of 109 claims).

Every quote was found with an exact search, and every cited automation file is the highest version in backend/entities/WORKFLOW_DEFINITION.

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | grep of app/src for legalAccess and the five side/level list names finds only the comment at data/members.ts:127; LegalIntakeSettingsRow has no legalAccess field |
| t.10 | yes | yes | yes | requestView in members.ts: returns wait while loading, then legal on the team, then unknown or wait when there is no userId, then requester |
| t.12 | yes | yes | yes | canWorkRequest returns true for the assignee, otherwise returns isLegalAdmin(me) |
| t.20 | yes | yes | yes | App.tsx wraps /repository and /repository/:documentId in LegalOnly; LEGAL_ROLE_IDS holds Legal plus both app Admin ids; anyone else is sent to / |
| t.21 | yes | yes | yes | LegalOnly shows PageLoader while me.loading; a failed read leaves roleIds [], so it navigates to / |
| t.22 | yes | yes | yes | ALL_NAV Repository legalOnly:true; navFor filters out legalOnly unless isLegal; Shell calls navFor(isLegalUser(me.roleIds)) and does not check me.loading |
| t.25 | yes | yes | yes | RequestPage:4319 adds the Delete entry only when `legal` (isLegalUser at :822) |
| t.26 | yes | yes | yes | editBlockedBy returns 'Only the legal team edits this document.' when !g.legal; RequestPage:1743 passes legal |
| t.27 | yes | yes | yes | RequestPage:3928/3930 passes playbook and ask only when legal, otherwise undefined |
| t.28 | yes | yes | yes | sayAs = legal ? 'note' : 'reply' at RequestPage:2232 |
| t.29 | yes | yes | yes | onPauseHelp is set only for legal (:3037); WordPausedDialog takes isLegalAdmin; wordPauseWords gives admin steps (renew) and non-admin steps (ask a legal admin) |
| t.30 | yes | yes | yes | RequesterPortal:94/98: isLegal = isLegalUser; viewerId = submitter for legal; :303 shows legal only the comments that reach the non-legal side |
| t.32 | yes | yes | yes | CommentsPane:1835 legal = isLegalUser; + Comment (:2287) and the draft card are gated by mayStartComment = legal && writing |
| t.36 | yes | yes | yes | mayCreatePlaybook = isLegalUser(me.roleIds), with no team read; PlaybooksListScreen:125 mayCreate = !me.loading && mayCreatePlaybook |
| t.37 | yes | yes | yes | mayClonePlaybook needs mayCreatePlaybook, then the owner or a published_version; used in PlaybookChatGate and in playbookListRules duplicate |
| t.38 | yes | yes | yes | mayArchiveOrDeletePlaybook = isLegalAdmin(me) with no row argument; playbookListRules:87/90 gates archive and delete on that one flag |
| t.39 | yes | yes | yes | round 2: the quotes are found; fail-closed helpers confirmed; the list of waits now includes the playbook gates and the requester view (RequesterPortal:209); RequestPage:2005 `(legal \|\| signedIn.loading)` fails open, and only while selectionStartsComment() is on (it is off in Phase 1), so "may start" is correct |
| t.40 | yes | yes | yes | mayRestorePlaybook = isOwner or isLegalAdmin; PlaybookArtifact:225 restorer uses it |
| t.41 | yes | yes | yes | mayPublishPlaybook = isOwner or isLegalAdmin, with no chat right; PlaybookArtifact:217 publisher |
| t.42 | yes | yes | yes | canEdit = isOwner, viewer.admin or chat.canSend; PlaybookArtifact:201 admin = isLegalAdmin; canOpenChat (:212) excludes the bare admin flag |
| t.44 | yes | yes | yes | visiblePlaybooks builds the viewer as {userId, admin:false, chat:undefined}; only live rows, through canSee (or the owner's own when sharing is off) |
| t.45 | yes | yes | yes | repository.ts:723-724: canEdit = r.canEdit !== false, canShare = r.canShare === true; clavia/repository reads no role apart from LegalOnly |
| t.52 | yes | yes | yes | round 2: the 4 quotes are in the highest versions; Doc API's header has only LEGAL_ACCESS_T/LEGAL_ROLE_IDS_T, the others carry the admin, team and teamAdmin fallbacks, as the claim now says |
| t.53 | yes | yes | yes | All 10 n_lgAcc reads: CONTINUE, fields ['properties.legalAccess'], limit 1; roles read applicationId =IF(ISBLANK(...),"app-7d0745e1e831",...); the header falls back and never refuses |
| t.54 | yes | yes | yes | n_settings is STOP in Document Add v27, SharePoint v26, Reply To Version v1 and Email Create v4; Email Create holds 0 legalAccess mentions; an empty legalAccess still falls back in the header |
| t.55 | yes | yes | yes | round 2: no ADMIN_ROLE_IDS_T in Doc API; 2 in Change Comment (6add009c v18, confirmed by name) and in SharePoint v26, one per header; 1 elsewhere; every occurrence is a header definition, so no gate uses it |
| t.56 | yes | yes | yes | Update Field v12 n_72871: LEGAL_TEAM_T/TEAM_ADMIN_T with fallbacks; teams param = __USER__.outputs.userGroups; legalAdmin = inLegalTeam && roles.contains(TEAM_ADMIN) |
| t.60 | yes | yes | yes | The 6 files (incl. List Documents v2 and List Comments v5): 0 legal_intake_settings, 0 legalAccess, applicationId app-7d0745e1e831 only, LEGAL_ROLE_IDS literal with the 3 ids |
| t.61 | yes | yes | yes | Searched all 105 highest-version automations for 6ae5d9479bb47a32e2e92165: no hit; Email Create ADMIN_ROLES = the two tenant ids |
| t.65 | yes | yes | yes | Get Request v7 has no mentionsOutside; n_assemble keeps comments by legalReader or namesMe; row() keeps all properties and n_stop returns whole comment objects (fetch limit is 200) |
| t.69 | yes | yes | yes | Delete Request v2 n_bhn1d: LEGAL_TEAM and TEAM_ADMIN are literals; teams from __USER__.userGroups; n_roles app-7d0745e1e831; no settings read |
| t.70 | yes | yes | yes | n_roles has stepError STOP and fallbackMode STOP; the comment in the gate code says a failed read counts as not an admin, but the run stops before the gate |
| t.72 | yes | yes | yes | Email Create v4: gate is assignee or myRoles in the two tenant ADMIN_ROLES; n_lbuac CONTINUE with applicationId ""; n_settings STOP; no legalAccess, team or side |
| t.73 | yes | yes | yes | Reply To Version v1: LEGAL_ROLES = LEGAL_ROLE_IDS_T; fail('Only legal can add a reply's file…') when no role matches |
| t.74 | yes | yes | yes | Document Change v2 n_plan: legal from LEGAL_ROLE_IDS_T; op delete refuses !legal; n_roles has no options and fallbackMode STOP |
| t.76 | yes | yes | yes | Doc API: refused only when writes && !legal, n_syp2p sends 403; n_tt2kj CONTINUE. Propose Edit, Word Clash and Presence: n_roles fallbackMode STOP; each refuses with the same line |
| t.77 | yes | yes | yes | round 2: the new quote `if (o == 'push'` is in n_spick of v26; the gate passes push \|\| timer \|\| legal and its comment names Change Comment as the push caller; the open gate quotes are unchanged |
| t.78 | yes | yes | yes | Word Comments v35: n_5acof (sweep), n_84uj6 (read-in) and n_bb163 (view) hold literal ids, roles app fixed; only n_x1hsa reads la.legalRoleIds with a fallback (roles via n_jg50x from n_settings) |
| t.82 | yes | yes | yes | review.start v6, decide_clause v2 and complete v3 hold the same caller-check node: LEGAL literal with 3 ids, roleText.contains; 0 legal_intake_settings |
| t.83 | yes | yes | yes | anon/no uid refused, then !isLegal refused; roles read is CONTINUE (empty, so not legal); node lists show no owner, assignee or level check after the gate |
| t.84 | yes | yes | yes | analyse_document v15 n_1cjt7: only src=='request' checks the 3 literal ids (roleText, try/catch gives empty), then throws Refused; 0 settings reads |
| t.85 | yes | yes | yes | src defaults to 'word'; the word path has no role or sign-in check in n_1cjt7; later nodes check only that the playbook is live and published, then write the contract and clauses |
| t.86 | yes | yes | yes | playbook.archive v5 n_p5074: team 6ae6e719… from __USER__.userGroups && role 6ae6e7c19…; n_nr3uz CONTINUE; no settings read |
| t.90 | yes | yes | yes | playbook.publish v8 n_saeqi refuses when ownerUserId != caller; the file has no roles read, admin or settings |
| t.93 | yes | yes | yes | playbook.edit v3 (highest on disk) has cases rename, set_description, add_clause, edit_clause, remove_clauses, rename_section and reorder; 0 set_audience, set_link_name or set_source_eb |
| t.97 | yes | yes | yes | Playbook Comments v3 n_drvmy: callerOwns, or live and (not restricted or shared); no roles read, admin or chat check in the file |
| t.99 | yes | yes | yes | List/Get v8 n_gate: legal = signedIn && ids.any in mine; n_roles CONTINUE; n_gateStop returns forbidden:true with the error (a caller who is not signed in gets 'Sign in to use the Repository.' instead) |
| t.101 | yes | yes | yes | List v8, Get v8, Update v8 and Download v7 have no owner, viewer, share, generalAccess or accessOf in their code (only the automation's own ownerUserId metadata); List filters only by passes() |
| t.102 | yes | yes | yes | Delete v11 and Import v13 n_gate:168-170: team and teamAdmin from acc with fallbacks, admin = legal && groups && mine; n_me (fetch_user) CONTINUE |
| t.105 | yes | yes | yes | Check v14 n_who: CALLERS '*' = [Import 6af6f0e9…, Check 6af6f0ea…]; deny when parent is not in the list; no person test |
| t.106 | yes | yes | yes | n_vwho: a non-clavia source makes the owner imp.startedBy; clavia makes owner = rp.assignee with no role test; n_add sets doc.owner from who.owner |
| t.107 | yes | yes | yes | cand = dealTeam userIds + rq.ownerUserId minus the assignee; n_vrole CONTINUE; n_vok passes only when roles intersect legalIdsOf, else 'none' |
| t.108 | yes | yes | yes | import_from_eb v7: only an anonymous caller is refused (n_1x8az); the owner check applies only when isUpdate; no roles read in the file |
| t.109 | yes | yes | yes | n_wci0k refuses when not owner AND (action != delete OR admin != yes), so an admin may delete any playbook and archive/unarchive is the owner's (the owner may also delete) |
