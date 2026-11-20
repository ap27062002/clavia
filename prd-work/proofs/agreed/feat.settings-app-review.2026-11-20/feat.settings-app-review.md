---
id: proof-review.feat.settings-app.round-2
kind: proof-review
slice: feat.settings-app
reviewed_by: proof-reviewer-r2-3
round: 2
status: done
---

# Proof review: feat.settings-app, round 2

Reviewed against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams, with `--slice`. `check` is 0 on every P check (P20 to P30). Round 1 file: feat.settings-app-review-round-1.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 6 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.journey-lena-sets-up-settings-general | the profile save of L2 writes to the first profile row it finds (L1's); or the screen greys the company box for a lawyer but the profile save also sends the company; or the gate reads the old Legal team + old Admin role so Lena is refused | Lena is in Legal Admins only, Sara in Legal Seniors, Jay in Legal Juniors, Omar in Non-Legal Seniors, each placed once by the tenant admin; L1 and L2 profile rows are removed first, so step 3 must make ID1's row and step 5 a separate ID2 row; the call counter makes step 2 and step 4 show 0 calls | no: stored ID1/ID2 rows, the 0/1/0 call counts and R's requester view showing Acme Corp <tag> catch each | pass |
| proof.settings-a-lawyer-sees-the-company-name-disabled-and-the-server-refuses | the box is only disabled on screen and the server trusts an admin flag, side, level or team the caller sends; or Legal access + Senior is taken as a legal admin | Sara in Legal Seniors holds Legal access + Senior, no Admin level; two hand calls, the second claiming admin true, side Legal access, level Admin, team Legal Admins; company written to Northwind Ltd <tag> first so any write shows | no: both api refusals and the stored company catch it | pass |
| proof.settings-a-legal-admin-renames-the-company-and-the-requester-view-shows-it | the gate reads the old Legal team + old Teams by Roles Admin role; or the save keeps the spaces, saves on a Tab with nothing typed, or the requester view keeps a cached name | Lena is in Legal Admins only (none of the old markers), so an old-gate build refuses her; legalAccess is read first and the row stops if a list is empty; 3 changed saves against 1 no-change Tab; the change back to Lumen and forward again in one open forces a second and third save | no: trimmed stored value, the 3/0 call count and the no-reload requester view catch each | pass |
| proof.settings-a-requester-sees-the-company-name-disabled-and-the-server-refuses | the server trusts a caller-sent admin flag; or the company gate also blocks a requester's own profile save | Omar in Non-Legal Seniors; the second hand call claims admin, Legal access, Admin level and Legal Admins; then he saves his call-me box and must get exactly 1 row with id IDR | no: api refusals, stored company and the IDR row catch both | pass |
| proof.settings-an-admin-of-another-team-sees-the-company-name-disabled | the gate reads "holds the Admin level role" (or any Admin role) and ignores the side | Nadia in Non-Legal Admins holds the Admin level role on the Non-Legal side; company set to Northwind Ltd <tag> first, so any save shows | no: the api refusal and the stored company catch it | pass |
| proof.settings-company-name-who-can-and-who-cannot | (1) old gate kept beside the new one (old Legal team + old Teams by Roles Admin role, or the old Legal app role); (2) when legalAccess is empty or absent, fall back to the old ids or to coded new role ids; (3) any Admin role (level, share or workspace) counts as the Admin level; (4) side = "not Non-Legal access" | Lena, Sara, Jay, Nadia, Omar, Nick, Shay each in one of the six teams; Dev in none, holding every old marker (old Legal app role, old Legal team, old Teams by Roles Admin role, workspace Admin); Jay (Legal Junior) and Shay (Non-Legal Junior) each hold the share role Admin on a chat; legalAccess set empty then absent, and both Lena and Dev retried on screen and by hand call each time | no: (1) Dev passes, caught; (2) Lena or Dev passes while empty/absent, caught; (3) Jay passes via share Admin, Nadia via Non-Legal Admin, caught; (4) Dev passes, caught | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.settings-company-name-who-can-and-who-cannot | missing-person | round 1: no holder of the old team + old Admin role, and no retry of Dev while legalAccess is empty. Fixed: Dev now holds the old Legal team, the old Teams by Roles Admin role, the old Legal app role and the workspace Admin role, and is retried while legalAccess is empty and absent | none | no (fixed) |
| pr1.02 | proof.settings-company-name-who-can-and-who-cannot | wrong-build-passes | round 1: share role Admin only on a Non-Legal person. Fixed: Jay, a Legal Junior, also holds the share role Admin on a chat and must be refused | none | no (fixed) |
| pr1.03 | proof.settings-a-legal-admin-renames-the-company-and-the-requester-view-shows-it | weak-expected | round 1: book example still said "on the Legal team and holds its Admin role". Fixed: legal-intake-settings.save-company.x.ana-renames-the-company now says Ana is in the Legal Admins team | none | no (fixed) |
| pr1.04 | proof.settings-company-name-who-can-and-who-cannot | missing-state | round 1: no row forces a failed read of the person's roles. Still open: book gap, a test tenant cannot force a failed role read; the empty and absent legalAccess parts cover the same refusal path | when a way to fail the role read on the test tenant exists, add it | no (book gap) |
| pr2.01 | proof.settings-company-name-who-can-and-who-cannot | missing-person | of the eight cases, nobody holds only a share role Admin with no team; Shay holds one beside Non-Legal Juniors. No wrong build found that lets a share-only holder in yet passes: Dev (no team, workspace Admin) catches "not Non-Legal" and "any Admin" builds, Jay catches share-as-level | optional: give Dev the share role Admin on the same chat too | no |
| pr2.02 | proof.settings-company-name-who-can-and-who-cannot | not-runnable | Dev is given the workspace Admin role (66f6619e / 69d62dc6) and the old markers as old data, and the setup does not say they are taken back when the row ends; giving a tenant Admin role on a shared tenant is a tenant-level change | say the tenant admin removes Dev's old markers and workspace Admin when the row ends, or that Dev is a test user kept only for this | no |
