# Side and level roles: part 6 (Repository), its screens and the journeys

From dec.2026-11-19.side-and-level-roles-given-by-six-teams. Only how a person's side and level are
held and read changed; no ability was added or taken away.

| row id | page | added/changed/removed | what (one line) |
|---|---|---|---|
| legal-repository-document.f.owner | prd/part-6-vault/legal-repository-document/00-about.md | changed | "an assignee off the Legal team" now "an assignee not on the Legal side" |
| legal-repository-document.f.shared-with | prd/part-6-vault/legal-repository-document/00-about.md | changed | "people who hold a Legal role" now "people who are on the Legal side" |
| legal-repository-document.c.may-use | prd/part-6-vault/legal-repository-document/00-about.md | changed | Legal side at any level (Legal access side role from the team); Non-Legal side at any level never; a share role never counts; added the 2026-11-19 request source |
| legal-repository-document.r.only-legal-roles-use-the-repository | prd/part-6-vault/legal-repository-document/00-about.md | changed | title and text say Legal side / Non-Legal side, any level; decision now dec.2026-11-19; source added; prose says the gate reads `legalAccess.legalSideRoleIds`/`nonLegalSideRoleIds`, no id in code, no fallback, empty refuses (old dec.2026-11-14 named in prose) |
| legal-repository-document.r.a-clavia-documents-viewers-are-copied-once | prd/part-6-vault/legal-repository-document/00-about.md | changed | "hold a Legal role" now "are on the Legal side"; decision now dec.2026-11-19; source added; prose keeps dec.2026-11-15 as what is copied |
| legal-repository-document.r.no-owner-without-a-legal-assignee | prd/part-6-vault/legal-repository-document/00-about.md | changed | "not on the app's Legal team" now "not on the Legal side"; decision now dec.2026-11-19; source added; prose keeps dec.2026-11-18 for what happens |
| legal-repository-document.r.no-owner-without-a-legal-assignee (prose) | prd/part-6-vault/legal-repository-document/00-about.md | changed | old "Ours" note on the Legal team `6ae6e719…` rewritten: today's code reads that team; the rule reads the Legal access side role from settings, so the team read is a gap |
| legal-repository-document.r.every-call-is-checked-at-the-server | prd/part-6-vault/legal-repository-document/00-about.md | changed | "holds a Legal role" now "is on the Legal side", read from `legalAccess.legalSideRoleIds`, empty setting refuses; decision now dec.2026-11-19; source added; prose keeps dec.2026-11-14 and dec.2026-11-15 |
| legal-repository-document.r.where-the-repository-sits | prd/part-6-vault/legal-repository-document/00-about.md | changed | "to Legal roles only" now "to people on the Legal side only (any level)"; decision now dec.2026-11-19; source added; prose keeps dec.2026-11-12 for where the item sits |
| feat.repository-list.scope.menu-item | prd/part-6-vault/feature-repository-list.md | changed | "Legal roles only / Non-legal roles" now Legal side / Non-Legal side at any level, naming the side role and the decision |
| screen.repository-list | prd/screens/part-6-vault.md | changed | where cell "Legal roles only" now "people on the Legal side only, any level (legal-repository-document.c.may-use)" |
| book.journeys (people list) | prd/journeys.md | changed | Ana, Ben, Raj, Lena, Nora, Sam described by side, level and team (Legal Seniors, Legal Juniors, Legal Admins, a Non-Legal team); intro line names the decision; used by every journey on the page |
| journey.lena-reads-drafts-and-hands-over, step 5 | prd/journeys.md | changed | scene "a new owner with no Legal role" now "a new owner on the Non-Legal side"; what is tested is the same |

Left as they are, on purpose:

- Answered questions (q.legal-repository-document-how-a-legal-admin-sets-an-owner,
  q.legal-repository-document-counterparty-names-a-person-cannot-see, q.legal-repository-document-who-may-share,
  q.legal-repository-document-what-share-looks-like, q.legal-repository-document-reads-are-gated,
  q.legal-repository-import-false-not-signed-override): their ask and options are the record of what was asked.
- PM quotes holding "Legal roles" (share.md, set-terminated.md, the screens Share and Status rows, the history table): quotes stay word for word.
- History prose on LB-789 ("every Legal role seeing every document") and set-type.md's account of the request's table: their meaning is the Legal side, unambiguous.
- legal-repository-document.x.a-non-legal-senior-sees-no-repository: already speaks in side and level.

Not done here: dec.2026-11-19.side-and-level-roles-given-by-six-teams `changes` does not list the five
rules above that now name it; whoever owns that page should add them if check.py asks.
