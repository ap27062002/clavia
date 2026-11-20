# Side and level roles: Playbooks (part 2) and Contracts (part 7) rows changed

Carries dec.2026-11-19.side-and-level-roles-given-by-six-teams into prd/part-2-playbooks/**,
prd/screens/part-2-playbooks.md and prd/part-7-contracts/** (2026-11-19). No who-may meaning and no
`who_may` actor id changed. Old words: "an Admin on the Legal team", "on the Legal team",
"holds (no) Legal role", "Legal app role". New words: "a Legal Admin" (Legal access side role and
Admin level role), "a Legal Senior / Junior", "on the Legal side" / "holds the Legal access side
role". PM and code quotes, answered questions and removed rules were left as written (history).
prd/screens/part-7-contracts.md had no hit.

"decision → new" means the rule's `decision:` is now dec.2026-11-19.side-and-level-roles-given-by-six-teams
and it gained the source pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role".
"source only" means the decision was kept (its subject is another decision) and only that source was added.

| row id | page | added/changed/removed | what (one line) |
|---|---|---|---|
| (prose §1) | part-2-playbooks/obj-lb-playbook/00-about.md | changed | draft privacy line says "a Legal Admin"; new paragraph defines Legal side / Legal Admin / Senior / Junior as the two roles read from `legalAccess`, and says chat share roles never count |
| obj-lb-playbook.s.draft | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "an Admin on the Legal team" → "a Legal Admin" |
| obj-lb-playbook.s.archived | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "an Admin on the Legal team" → "a Legal Admin" |
| obj-lb-playbook.c.may-see | part-2-playbooks/obj-lb-playbook/00-about.md | changed | Admin case reworded to "a Legal Admin" |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Admin"; adds that the chat's Admin/Contributor are share roles, never the Admin level role |
| obj-lb-playbook.c.may-create | part-2-playbooks/obj-lb-playbook/00-about.md | changed | rewritten: Legal access side role at any level from `legalAccess.legalSideRoleIds`; Non-Legal Admin and share roles never count; today's three hard-coded ids (incl. two workspace Admin roles) named as a gap; request quote and code quote added |
| (prose after obj-lb-playbook.r.every-write-checks-the-editor) | part-2-playbooks/obj-lb-playbook/00-about.md | changed | `LB \| playbook.create` code fact: three ids in the code let a Non-Legal Admin in; reading them instead of `legalAccess` is a gap |
| obj-lb-playbook.r.who-may-see-a-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Admin"; source only |
| obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything | part-2-playbooks/obj-lb-playbook/00-about.md | changed | today rule: adds that `isLegalAdmin` reads the Legal team id plus one Admin role id in the code, a gap |
| obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | part-2-playbooks/obj-lb-playbook/00-about.md | changed | clone clause says "the Legal access side role"; source only |
| obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Admin" (twice); source only |
| obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | changed | title and text say "a Legal Admin", define it as Legal access + Admin, Non-Legal Admin and chat Admin excluded; decision → new |
| (prose after obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook) | part-2-playbooks/obj-lb-playbook/00-about.md | changed | adds that the screens' `isLegalAdmin` (team id + Admin role id in the code) must become the two roles from `legalAccess` |
| obj-lb-playbook.x.a-restricted-playbook-is-not-listed | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Junior" |
| obj-lb-playbook.x.an-admin-sees-a-restricted-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Admin" |
| obj-lb-playbook.x.an-admin-opens-a-restricted-playbooks-link | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Admin" |
| obj-lb-playbook.x.a-viewer-clones-instead | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Junior" |
| obj-lb-playbook.x.the-row-menu | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "holds the Legal access side role" |
| obj-lb-playbook.x.the-row-menu-on-anothers-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "holds the Legal access side role" |
| obj-lb-playbook.x.an-admin-works-on-anothers-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Senior", "a Legal Admin" |
| obj-lb-playbook.x.priya-reads-a-draft | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Admin" (example of a removed rule) |
| obj-lb-playbook.x.an-admin-archives-from-the-list | part-2-playbooks/obj-lb-playbook/00-about.md | changed | "a Legal Admin" |
| q.obj-lb-playbook-whether-a-junior-matches-a-senior | part-2-playbooks/obj-lb-playbook/00-about.md | changed | open question ask says "a Legal Junior"; still open |
| (prose §1) | part-2-playbooks/obj-lb-playbook/create.md | changed | "a person on the Legal side"; code facts: automation reads three ids in the code (old Legal app role, two workspace Admin roles); decided gate is the Legal access role from `legalAccess`, the rest a gap |
| obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | part-2-playbooks/obj-lb-playbook/create.md | changed | "a person on the Legal side" (today rule) |
| obj-lb-playbook.create.r.only-the-legal-team-creates | part-2-playbooks/obj-lb-playbook/create.md | changed | title "on the Legal side"; text "does not hold the Legal access side role, at any level"; reads `legalAccess`, share role never counts; decision → new |
| (prose after obj-lb-playbook.create.r.only-the-legal-team-creates) | part-2-playbooks/obj-lb-playbook/create.md | changed | "developers' to settle" replaced: the server reads the Legal access side role from `legalAccess` |
| obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook | part-2-playbooks/obj-lb-playbook/create.md | changed | text "does not hold the Legal access side role"; list asks the same role as the server; decision → new |
| obj-lb-playbook.create.x.ana-builds-by-hand | part-2-playbooks/obj-lb-playbook/create.md | changed | "a Legal Senior" |
| obj-lb-playbook.create.x.a-requester-is-refused | part-2-playbooks/obj-lb-playbook/create.md | changed | "does not hold the Legal access side role" |
| obj-lb-playbook.create.x.nora-sees-no-new-playbook | part-2-playbooks/obj-lb-playbook/create.md | changed | "does not hold the Legal access side role" |
| (prose §1) | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | changed | "Anyone on the Legal side" |
| obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | changed | "anyone on the Legal side"; source only |
| obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | changed | title "on the Legal side"; text Legal access side role from `legalAccess`; decision → new |
| obj-lb-playbook.lb-playbook-duplicate.x.priya-sees-no-clone-on-a-draft | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | changed | "a Legal Admin" |
| obj-lb-playbook.lb-playbook-duplicate.x.ana-finds-no-clone-in-the-title-menu | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | changed | "a lawyer on the Legal side" |
| obj-lb-playbook.lb-playbook-duplicate.x.nora-cannot-clone | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | changed | "does not hold the Legal access side role" |
| (prose §1) | part-2-playbooks/obj-lb-playbook/change-owner.md | changed | "a Legal Admin" |
| obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over | part-2-playbooks/obj-lb-playbook/change-owner.md | changed | "a Legal Admin" (title, text, write-time check); Legal Admin defined; decision → new |
| obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu | part-2-playbooks/obj-lb-playbook/change-owner.md | changed | "a Legal Admin"; source only |
| obj-lb-playbook.change-owner.r.who-may-be-the-new-owner | part-2-playbooks/obj-lb-playbook/change-owner.md | changed | new owner must hold the Legal access side role, at any level, read from `legalAccess`; decision → new |
| obj-lb-playbook.change-owner.x.ana-hands-it-to-ben | part-2-playbooks/obj-lb-playbook/change-owner.md | changed | "a Legal Junior" |
| obj-lb-playbook.change-owner.x.a-requester-picked | part-2-playbooks/obj-lb-playbook/change-owner.md | changed | "does not hold the Legal access side role" |
| obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | changed | "a Legal Admin"; Legal Admin defined; decision → new |
| obj-lb-playbook.lb-playbook-archive-archive.x.an-owner-cannot-archive-their-own | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | changed | "a Legal Senior", "a Legal Admin" |
| obj-lb-playbook.lb-playbook-archive-archive.x.an-admin-archives-anothers-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | changed | "a Legal Admin" |
| (prose §1) | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changed | "A Legal Admin" |
| obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changed | "a Legal Admin"; Legal Admin defined; decision → new |
| (prose after obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes) | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | added | the automation's Legal Admin test (team id + Admin role id in its code) is a gap; must read the two roles from `legalAccess`, refusing when empty |
| obj-lb-playbook.lb-playbook-archive-delete.x.an-owner-cannot-delete-their-own | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changed | "a Legal Senior", "a Legal Admin" |
| obj-lb-playbook.lb-playbook-archive-delete.x.a-pinned-review-after-a-complete-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changed | "a Legal Admin" |
| obj-lb-playbook.lb-playbook-archive-delete.x.an-admin-deletes-a-published-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changed | "a Legal Admin" |
| obj-lb-playbook.lb-playbook-archive-delete.x.a-lawyer-who-is-not-the-owner-cannot-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changed | "holds the Legal access side role" |
| obj-lb-playbook.lb-playbook-archive-delete.x.a-viewer-cannot-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | changed | "a Legal Admin" |
| (prose §1) | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changed | "a Legal Admin" |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changed | "a Legal Admin" (today rule) |
| obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changed | "a Legal Admin"; Legal Admin defined; decision → new |
| obj-lb-playbook.lb-playbook-archive-unarchive.x.priya-cannot-restore | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changed | "a Legal Admin" |
| obj-lb-playbook.lb-playbook-archive-unarchive.x.an-admin-restores-anothers-playbook | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changed | "a Legal Admin" |
| obj-lb-playbook.lb-playbook-archive-unarchive.t.menu-item | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-unarchive.md | changed | "a Legal Admin" |
| q.obj-lb-playbook-who-sets-the-audience | part-2-playbooks/obj-lb-playbook/set-audience.md | changed | open question ask says "a Legal Admin"; still open |
| (prose after obj-lb-playbook-version.lb-playbook-publish.r.only-the-owner-publishes) | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changed | "Withdrawn" note says "a Legal Admin" |
| obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changed | "a Legal Admin", button drawn "for every Legal Admin"; Legal Admin defined; decision → new |
| obj-lb-playbook-version.lb-playbook-publish.x.an-admin-publishes-anothers-playbook | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changed | "a Legal Senior", "a Legal Admin" |
| obj-lb-playbook-version.lb-playbook-publish.x.ben-may-not-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | changed | "a Legal Senior" |
| feat.playbooks-build.scope.only-legal-creates | part-2-playbooks/feature-playbooks-build.md | changed | "only people on the Legal side" |
| feat.playbooks-publish.scope.who-publishes | part-2-playbooks/feature-playbooks-publish.md | changed | "a Legal Admin" |
| feat.playbooks-archive-and-delete.scope.archive-archive | part-2-playbooks/feature-playbooks-archive-and-delete.md | changed | "a Legal Admin" |
| feat.playbooks-archive-and-delete.scope.archive-unarchive | part-2-playbooks/feature-playbooks-archive-and-delete.md | changed | "a Legal Admin" |
| feat.playbooks-archive-and-delete.scope.archive-delete | part-2-playbooks/feature-playbooks-archive-and-delete.md | changed | "a Legal Admin" |
| feat.playbooks-archive-and-delete.scope.change-owner | part-2-playbooks/feature-playbooks-archive-and-delete.md | changed | "a Legal Admin" |
| screen.playbooks-list-screen.new-playbook | screens/part-2-playbooks.md | changed | drawn for a person on the Legal side; today `mayCreatePlaybook` reads three ids in the code (old Legal app role, two workspace Admin roles), a gap |
| screen.playbooks-list-screen.duplicate | screens/part-2-playbooks.md | changed | "a person on the Legal side" instead of "a Legal role" |
| screen.playbooks-list-screen.empty-new-playbook | screens/part-2-playbooks.md | changed | for a person on the Legal side; today the same three ids in the code |
| (prose under the New Playbook menu) | screens/part-2-playbooks.md | changed | "Legal side only, at any level" |
| screen.playbook-artifact.restore-to-drafts | screens/part-2-playbooks.md | changed | "a Legal Admin" |
| screen.playbook-artifact.archived-banner-restore | screens/part-2-playbooks.md | changed | "a Legal Admin" |
| (prose "Who may clone") | screens/part-2-playbooks.md | changed | "Only a person on the Legal side may clone" |
| obj-lb-contract-review-clause.r.who-may-redline | part-7-contracts/obj-lb-contract-review-clause/00-about.md | changed | title and text "on the Legal side"; today the code reads three ids (old Legal app role, two workspace Admin roles), a gap against the Legal access role in `legalAccess`; stays `today` with its open question |
| (prose after obj-lb-contract-review-clause.r.who-may-redline) | part-7-contracts/obj-lb-contract-review-clause/00-about.md | changed | code fact restated as ids in the code; decided gate is the Legal access side role from `legalAccess`, no fallback, empty refuses, share roles never count |
| obj-lb-contract-review-clause.x.no-member-no-decision | part-7-contracts/obj-lb-contract-review-clause/00-about.md | changed | given "does not hold the Legal access side role"; screen line "on the Legal side" (quoted screen error kept) |
| q.obj-lb-contract-review-clause-who-may-redline | part-7-contracts/obj-lb-contract-review-clause/00-about.md | changed | open question ask and options say "Legal side" and name the new decision; still open |

## Rows the decision page's `changes:` could list

Decided rules that now name dec.2026-11-19.side-and-level-roles-given-by-six-teams:
obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook,
obj-lb-playbook.create.r.only-the-legal-team-creates,
obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook,
obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy,
obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over,
obj-lb-playbook.change-owner.r.who-may-be-the-new-owner,
obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives,
obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes,
obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores,
obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes,
and the condition obj-lb-playbook.c.may-create.
