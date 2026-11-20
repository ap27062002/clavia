# Access core: rows changed for dec.2026-11-19.side-and-level-roles-given-by-six-teams

Front, Intake and Settings pages only. Other pages (legal-document, playbooks, contracts) were left to the other agents.

| row id | page | added/changed/removed | what |
|---|---|---|---|
| book.actors (intro prose) | prd/part-0-front/actors.md | changed | "one team and one role" now reads "a side role and a level role, given by one of six teams"; ids come from `legalAccess`, an empty setting refuses; share roles are never side or level; the old team/role split is now the gap to close, and the old teams and role are retired once nothing reads them |
| actor.requester | prd/part-0-front/actors.md | changed | type is now side × level: Non-Legal access, any level (a Non-Legal team); Repository wording "a Non-Legal Admin, Senior or Junior" |
| actor.lawyer | prd/part-0-front/actors.md | changed | type is now side × level: Legal access, Senior or Junior |
| actor.legal-admin | prd/part-0-front/actors.md | changed | type is now side × level: Legal access, Admin; definition is Legal access + Admin read from `legalAccess`; the team 6ae6e719 + role 6ae6e7c1 test kept as today's gap; new pm source |
| word.side-role | prd/part-0-front/glossary.md | added | side role: Legal access or Non-Legal access, given by one of six teams |
| word.level-role | prd/part-0-front/glossary.md | added | level role: Admin, Senior or Junior, given by the same team |
| legal-request.r.a-person-is-one-team-and-one-role | prd/part-4-requests/legal-request/00-about.md | changed | rule sentence: two app roles from one of six teams, every gate reads them from `legalAccess`, empty setting refuses; decision now dec.2026-11-19; new pm request sources; "teams, not roles" source dropped; second question id added; prose below rewritten (six teams, today's split as the gap, fallbacks, retire old team and role) |
| legal-request.r.which-gates-read-the-team-and-which-the-app-role | prd/part-4-requests/legal-request/00-about.md | changed | was unknown; now decided: Open in Word, document Delete, New Playbook and contract Review read the Legal access side role like every other gate; ears event; new title |
| legal-request.x.the-same-person-read-two-ways | prd/part-4-requests/legal-request/00-about.md | changed | given/then match the new rule: Dev with only the old Legal app role passes nothing; Ana in Legal Seniors passes every Legal gate; empty legalAccess refuses both |
| q.legal-request-whether-the-role-gated-actions-move-to-the-team | prd/part-4-requests/legal-request/00-about.md | changed | status answered, answer quotes pm:answers.md, names the decision |
| legal-request.r.roles-widen-who-may-read | prd/part-4-requests/legal-request/00-about.md | changed | wording only: "on either side", "their level", "the person's side"; meaning unchanged |
| legal-request.r.roles-widen-who-may-read (prose under it) | prd/part-4-requests/legal-request/00-about.md | changed | "mapping is the developers'" replaced by: level held as a level role from `legalAccess`; LB-442 view test reads the old team and moves to the Legal access role |
| legal-request.x.a-senior-sees-a-reportees-request | prd/part-4-requests/legal-request/00-about.md | changed | given wording: "a Non-Legal Junior" instead of "a Junior on the Non-Legal team" |
| legal-request.x.the-reporting-line-is-one-named-senior | prd/part-4-requests/legal-request/00-about.md | changed | given/then wording: "Non-Legal Junior", "Non-Legal Senior", "same side" instead of "same team" |
| (answers row) q.legal-request-whether-the-role-gated-actions-move-to-the-team | prd-work/pm/answers.md | added | Harshal Kotti, 2026-11-19: all four read the Legal side role like every other gate |
| legal-intake-settings.f.legal-access | prd/part-9-settings/legal-intake-settings/00-about.md | added | field row: shape {applicationId, legalSideRoleIds, nonLegalSideRoleIds, adminRoleIds, seniorRoleIds, juniorRoleIds}, per-tenant role ids, no fallback, empty refuses; today's old shape (legalRoleIds, legalTeamId, teamAdminRoleId) and fallbacks named as the gap |
| legal-intake-settings.save-company.r.only-a-legal-admin | prd/part-9-settings/legal-intake-settings/save-company.md | changed | legal admin = Legal access + Admin read from `legalAccess`; a failed role read or empty `legalAccess` counts as not an admin; decision key left as dec.2026-11-16.who-may-change-settings-general (who may is unchanged) |
| legal-intake-settings.save-company.r.only-a-legal-admin (prose under it) | prd/part-9-settings/legal-intake-settings/save-company.md | changed | today's hard-coded team+role server test and the screen's isLegalAdmin are now a gap; both move to `legalAccess`; answers finding F-2026-11-16-104861 |
| legal-intake-settings.save-company.x.a-lawyer-sees-it-disabled | prd/part-9-settings/legal-intake-settings/save-company.md | changed | Ben is in Legal Seniors (Legal access + Senior), not "on the Legal team without the Admin role" |
| legal-intake-settings.legal-intake-create-request (prose under r.a-request-legal-raises-is-theirs-at-once) | prd/part-9-settings/legal-intake-settings/legal-intake-create-request.md | changed | one sentence: "on the legal team" on that page means holding the Legal access side role |

## Not decided, for the integrator

- **Field count prose.** legal-intake-settings/00-about.md says "The store declares 22 fields" and "Twenty-two columns". The table now has 24 rows and the stored record declares 26 (it also has `outlook`, `sharepoint`, `summaryModelId`). I did not change the count; a prose-count check may flag it.
- **save-company's decision key.** The rule is not in the new decision's `changes`, so I kept `decision: dec.2026-11-16.who-may-change-settings-general` and cited the new decision in prose only. If K68 wants it listed, the decision page (history, not mine to edit) or the rule key must move.
- **`uses:` on legal-request.r.a-person-is-one-team-and-one-role** is left `[]`; it reads legal-intake-settings.f.legal-access on another thing, and I did not know whether a cross-thing field is allowed there.
- **q.legal-request-whether-the-role-gated-actions-move-to-the-team** keeps `blocks: [legal-request.r.a-person-is-one-team-and-one-role]`; it was really the question of the which-gates rule too, which now lists it.
- **Generated "Points at me" rows** on legal-intake-settings/00-about.md still say "team × role: Legal team, Admin"; build.py rewrites them from actors.md.
- **No proofs written** for the changed rules (write-proofs' step).
- **Overview and features.md** define no team, role or legal admin, so they were not changed.
