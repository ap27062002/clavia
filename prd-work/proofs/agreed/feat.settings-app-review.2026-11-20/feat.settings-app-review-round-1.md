---
id: proof-review.feat.settings-app.round-1
kind: proof-review
slice: feat.settings-app
reviewed_by: proof-reviewer-r3
round: 1
status: done
---

# Proof review: feat.settings-app, round 1

Reviewed against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams, with `--slice`. `check` is 0 on every P check.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 2 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.journey-lena-sets-up-settings-general | the Company name box is greyed on screen for a lawyer but the profile save also writes the company; or the profile save writes to the first row it finds | L1 is a Legal Senior, L2 a Legal Junior, R a Non-Legal Senior, each placed in one of the six teams; L1 and L2 have their profile rows removed first, so step 3 makes ID1's row and step 5 must make a separate ID2 row; the call counter catches a save from step 2 or 4 | no: the stored check of ID1 and ID2 and the 0-call counts catch both | pass |
| proof.settings-a-lawyer-sees-the-company-name-disabled-and-the-server-refuses | the box is only disabled on screen and the server trusts an admin flag, side, level or team sent by the caller | Sara is in Legal Seniors (Legal access + Senior, no Admin); two hand calls are sent, the second claiming admin true, side Legal access, level Admin, team Legal Admins; the company was written to Northwind Ltd <tag> first, so any write is seen | no: both api replies and the stored company must stay | pass |
| proof.settings-a-legal-admin-renames-the-company-and-the-requester-view-shows-it | the save keeps the spaces, saves on a Tab with nothing typed, or the requester view keeps a cached old name; or the gate reads the old Legal team + old Teams by Roles Admin role | Lena is in Legal Admins only (not in the old Legal team), so a build reading the old team + old Admin role refuses her and fails; legalAccess is read first and the row stops if a list is empty; 3 saves are counted against 1 no-change Tab | no: trimmed stored value, the 3/0 call count and the no-reload requester view catch each | pass |
| proof.settings-a-requester-sees-the-company-name-disabled-and-the-server-refuses | the server trusts a caller-sent admin flag; or the company gate also blocks the requester's own profile save | Omar is in Non-Legal Seniors; the second hand call claims admin, Legal access, Admin level and Legal Admins; then he saves his call-me box and must get exactly 1 row with id IDR | no: api refusals, stored company and the IDR row catch both | pass |
| proof.settings-an-admin-of-another-team-sees-the-company-name-disabled | the gate reads "holds the Admin level role" (or any Admin role) and ignores the side | Nadia is in Non-Legal Admins, so she holds the Admin level role on the Non-Legal side; with the company set to Northwind Ltd <tag> first, any save by her shows | no: the api refusal and the stored company catch it | pass |
| proof.settings-company-name-who-can-and-who-cannot | (1) today's gate kept beside the new one: legal admin = legalAccess roles OR (old Legal team 6ae6e719 AND old Teams by Roles Admin role 6ae6e7c1); (2) the fallback: when legalAccess is empty, read the old team and old role ids coded in; (3) a share role Admin taken as the Admin level, so admin = Legal access AND (Admin level OR share Admin) | Lena, Sara, Jay, Nadia, Omar, Nick each in one of the six teams; Shay in Non-Legal Juniors with the share role Admin on a chat; Dev holds only the old Legal app role; legalAccess emptied by hand and only Lena retried. No person sits in the old Legal team with the old Admin role; Dev is not retried while legalAccess is empty; Shay is on the Non-Legal side, so the side check refuses him whatever the share role does | yes: builds (1), (2) and (3) all pass (Lena is in neither old group, Sara and Jay hold no share role); see pr1.01, pr1.02 | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.settings-company-name-who-can-and-who-cannot | missing-person | the actors page names today's gate as the old Legal team (6ae6e719) plus the old Teams by Roles Admin role (6ae6e7c1), with those ids coded in; nobody in the row holds that pair without a new team, and only Lena is retried while legalAccess is empty, so a build that keeps the old check beside legalAccess, or falls back to the old ids when legalAccess is empty, passes | seed a person (e.g. Otto) in the old Legal team with the old Teams by Roles Admin role, in none of the six teams, as old data; expected: he cannot type or save and his hand call is refused; and while legalAccess is empty also retry Otto and Dev, each refused, with the stored company unchanged | yes |
| pr1.02 | proof.settings-company-name-who-can-and-who-cannot | wrong-build-passes | the share role Admin is given only to Shay, who is on the Non-Legal side, so the side check refuses him even in a build that counts a share Admin as the Admin level; the "share role is never a level" half of the rule is not shown for this side + level gate | give the share role Admin on the chat to a Legal Junior (Jay, or a new Legal Juniors person) as well, and expect that person still cannot type or save and their hand call is refused | yes |
| pr1.03 | proof.settings-a-legal-admin-renames-the-company-and-the-requester-view-shows-it | weak-expected | the book's example legal-intake-settings.save-company.x.ana-renames-the-company still says "Ana is on the Legal team and holds its Admin role", the old wording the change meant to replace; the row itself is right (Lena in Legal Admins) | send to write-prd: reword the example to "Ana is in the Legal Admins team" | no |
| pr1.04 | proof.settings-company-name-who-can-and-who-cannot | missing-state | the rule says a failed read of the person's roles counts as not a legal admin; no row forces a failed role read, only an empty legalAccess | when a way to fail the role read on the test tenant exists, add it; the empty legalAccess part covers the same refusal path | no |
