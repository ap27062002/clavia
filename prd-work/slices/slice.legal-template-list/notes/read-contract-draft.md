---
slice: slice.legal-template-list
kind: notes
status: draft
written_by: contract-drafter
---

# Read contract draft: what the Templates list UI calls

This is a draft. When plan-tasks runs, it is copied into `tasks.md` as its own section. It is built
only from the book, this slice's files (chg.md section 3 wins over the book where they differ) and the
29 Nov decisions. For the Intake model it also uses `backend/docs/automations/gated-request-reads.md`
and the List Requests (gated) export. Anything the book does not settle is marked **OPEN** with a
question. Nothing here is decided by the drafter.

Three parts:

1. the new gated list read (A)
2. the one-template-by-key read for the view-only template page (B)
3. the per-person list settings object (C)

Two short sections follow: the interim storage note from engineering (D), and the old reads that stay
as they are (E).

Ids are book ids unless marked otherwise. "chg §3" means `prd-work/slices/slice.legal-template-list/chg.md`,
section 3.

## 0. What every read here shares

| point | contract | book id |
|---|---|---|
| A new read, not a new version of an old one | The list gets its own gated automation, as Intake's List Requests (gated) is. It checks the signed-in person on the server, and it filters, searches, sorts, pages and counts. | dec.2026-11-29.legal-template-list-which-read-serves-the-list |
| Who is asking | Taken from the run's session only (as Intake does it: `RUN.userId`, refused when `RUN.isAnonymousUser` or the user id is missing, 0 or -1, with the message "Not signed in"). **No field of the request names a person or a role.** If a caller sends one, it is ignored. | legal-template.r.the-server-checks-every-action; Intake gate: backend/docs/automations/gated-request-reads.md "Refuse when RUN.isAnonymousUser, or RUN.userId is missing, 0 or -1 (\"Not signed in\")"; proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were (it calls the read "with actor.lawyer's user id and a Legal role (Legal Admin) put in every field the read takes that names a person or a role" and expects the same rows) |
| Who may see a template | Published: everyone signed in. Draft and Archived: only the owner, Legal Admins, and the people on its share list as Editor or Commenter. Deleted: no one. The read applies this on the server, before paging, to the rows and to every count. | legal-template.c.may-see, legal-template.c.may-see-the-draft, legal-template.r.a-published-template-is-seen-by-everyone, legal-template.r.a-non-legal-person-sees-published-and-shared-drafts, dec.2026-11-27.an-archived-template-is-seen-as-a-draft (quoted in legal-template.c.may-see), legal-template.r.the-list-counts-follow-the-other-narrowing ("no deleted one") |
| The share list | It is the share list of the template's conversation (its chat). On that chat, Admin or Contributor counts as Editor, and Commenter counts as Commenter. A template with no conversation is shared with no one but its owner. The read only reads this list; it never changes it. | dec.2026-11-29.the-template-share-list-is-the-chat-share, legal-template.r.list-share-and-chat-share-are-one-list, legal-template.share.k.list-may-see-reads-the-chat-share (cases.md) |
| Who is a Legal role or a Legal Admin | Read from the person's app side and level roles, which their team gives (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Admin on a chat share never counts, and neither does membership of Non-Legal Admins. The Intake gate counts its "Admin role" ids as legal, and that part must **not** be copied. | legal-template.c.may-create, legal-template.c.may-see-the-draft, hp.who-counts-as-legal-admin (hard-parts.md: out of slice, slice.app-role-ids-are-the-apps-own) |
| Old columns | The read never reads `live`, `kind`, `requestType` or `version`. | legal-template.f.live ("no screen shows live and the list does not read it"), legal-template.f.kind, legal-template.f.request-type, legal-template.f.version (chg §3) |
| The object's open view | The template object keeps its open view (View to GLOBAL) in this slice. Only the gated reads apply who may see. | dec.2026-11-29.legal-template-list-open-view-grant, finding F-2026-11-29-418796 |
| Linking on orbit | Each new automation and the new settings object are linked to the "Legal Brain" solution. Their exports go in `backend/entities/`, and the feature doc goes in `backend/docs/`. Callable data sources cannot be linked, so the feature doc lists them with their ids. | CLAUDE.md "Every backend entity is linked and saved" |

- OPEN: if the roles read fails, does the person count as Non-legal? Intake reads roles with
  onError CONTINUE, and "a failed read counts as not legal" (gated-request-reads.md). No template rule
  says what happens. Recommended: mirror Intake. The person would then still see Published templates
  and the drafts they own or are shared on.
- OPEN: if the chat-share read fails, does the read count no shares, or does that piece fail? The book
  is silent.
- OPEN: the name of the new automations. The decision says only "a new gated read for the list, as
  Intake's List Requests (gated) is". Proposed: `Legal Intake | List Templates (gated)` and
  `Legal Intake | Get Template (gated)`, with matching callable data sources.

## A. The gated list read: `Legal Intake | List Templates (gated)` (name OPEN)

### A.1 How the list loads (the Intake model)

The list draws its rows, its counts and its people from separate reads (legal-request.r.the-intake-list-loads-in-three-reads,
followed by legal-template.r.the-list-loads-as-the-intake-list-does). The read therefore has one
input, `mode`, that chooses one of three reads:

- **`rows`**: one piece of rows.
- **`counts`**: the status view counts, the filter value counts and the group heading counts.
- **`count_only`**: a single total. This mirrors Intake's
  `count_only` (gated-request-reads.md "count_only returns {success, message, total}").

The Owner filter's values come back from `counts` with their names, so no separate people read is
needed.

How paging works:

- Intake loads pieces of 25 rows, newest first, and reads the next piece one ahead (feat.intake-list.scope.paging).
- Each read caps `limit` at 100 (List Requests (gated) export: `"limit": {"title": "Limit (max 100)"`).
- A new view, filter or search starts again at the top.
- There is no page number in the address.

The view, the filters, the search and the sort are kept in the page address. That is the client's job,
not part of this read.

### A.2 Request

| field | type | required | meaning | book id |
|---|---|---|---|---|
| mode | choice: `rows`, `counts`, `count_only` | yes | which of the three reads (A.1) | legal-request.r.the-intake-list-loads-in-three-reads, legal-template.r.the-list-loads-as-the-intake-list-does |
| statusView | choice: `all`, `draft`, `published`, `archived` | no (default `all`) | the single-choice status view. `all` includes Archived templates. There is no In Approval view. | legal-template.r.the-status-view-counts, legal-template.r.all-status-shows-archived-too, legal-template.r.three-statuses, feat.templates-list.scope.in-approval-view (out) |
| filters.type | list of choice (`mutual_nda`, `one_way_nda`, `msa`, `dpa`, `sow`, `order_form`, `notice_of_non_renewal`, `other`) | no | the Type ticks. Ticks in one filter are OR. | legal-template.f.type, kind.legal-repository-type, legal-template.r.filters-tick-at-once-or-within-and-across |
| filters.owner | list of text: owner user ids, plus the one token `unknown-user` | no | the Owner ticks. `unknown-user` stands for every owner the users lookup gives no name. | legal-template.r.owner-and-language-filter-order, dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user |
| filters.language | list of text | no | the Language ticks, OR | legal-template.f.language, feat.templates-list.scope.filters |
| filters.jurisdiction | list of text | no | the Jurisdiction ticks (an added filter, + Add), OR | legal-template.f.jurisdiction, legal-template.r.an-added-filter-left-empty-goes |
| filters.lastUpdated | object: `{window: this_week \| this_month \| past_3_months \| older}` or `{from: YYYY-MM-DD, to: YYYY-MM-DD}` | no | the Last updated filter (an added filter). A custom range includes both of its end days. Each window is counted from the server's own clock, read in `timeZone`. | legal-template.r.the-custom-range-calendar (chg §3 wording), dec.2026-11-29.template-date-windows-are-the-browsers-days |
| search | text | no | the words typed in Search templates. Upper and lower case match the same. | legal-template.r.search-matches-name-type-owner-description-and-language, feat.templates-list.scope.search |
| sort | object `{column, direction: asc \| desc}` | no (default `{lastUpdated, desc}`) | the one sort a column heading picked | legal-template.r.the-list-sorts-newest-updated-first, legal-template.r.every-heading-sorts |
| groupBy | choice: `none`, `status`, `type`, `owner`, `language`, `jurisdiction` | no (default `none`) | one level of grouping | legal-template.r.grouped-headings-and-their-order, feat.templates-list.scope.group |
| group | text | no | with `groupBy` set: read the rows of this one group only. "" is the None group, and `unknown-user` is the Unknown user group. | hp.grouped-list-in-pieces (hard-parts.md); see A.5 |
| offset | integer ≥ 0 | no (default 0) | where this piece starts | feat.intake-list.scope.paging; Intake export `"offset"` |
| limit | integer 1–100 | no (default 25) | rows in this piece | feat.intake-list.scope.paging ("25 requests per read"); Intake export "Limit (max 100)" |
| timeZone | text, an IANA zone (for example `Europe/London`) | yes | the browser's own time zone. It is sent with every read and stored nowhere, not even in logs. The server uses it for the Last updated windows and their counts. | legal-template.r.the-custom-range-calendar, legal-template.r.dates-in-the-list, dec.2026-11-29.template-date-windows-are-the-browsers-days (§8: "used for one read and kept nowhere") |

How the parts combine:

- Ticks in one filter are OR.
- Different filters, the status view and the search combine with AND (legal-template.r.filters-tick-at-once-or-within-and-across).
- Clear filters empties `filters` and keeps `statusView`, `search`, `groupBy` and `sort` (legal-template.r.clear-filters-keeps-view-search-group-and-sort).
- An empty list in a filter means that filter is not set.

Search:

- Search matches the template's name, its type (by the shown label, such as "Mutual NDA"), its owner
  (by the shown name), its description and its language.
- An owner the users lookup gives no name matches by no name. The words "Unknown user" never match an
  owner (legal-template.r.search-matches-name-type-owner-description-and-language,
  dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user, hp.sort-and-search-on-shown-values).
- The search runs on the server, before paging.
- It runs as Intake's search does: every word must be found, in any order, and at most 8 words are
  searched (feat.intake-list.scope.search). The client waits for a pause in the typing.

Sort:

| column | first click (`asc`) | note | book id |
|---|---|---|---|
| name | A to Z | | legal-template.r.every-heading-sorts |
| status | Draft, Published, Archived | not A to Z | legal-template.r.every-heading-sorts |
| version | largest first | sorts by the number worked out in A.3 (Version), across pieces, not by a stored column | legal-template.r.every-heading-sorts, hp.version-cell-needs-version-rows |
| owner | A to Z by shown name | "Unknown user" sorts by those words among the names; sorted on the server before paging | legal-template.r.every-heading-sorts (chg §3) |
| lastUpdated | newest first | this is the default sort | legal-template.r.every-heading-sorts, legal-template.r.the-list-sorts-newest-updated-first |
| type | A to Z by the shown label | | legal-template.r.every-heading-sorts, hp.sort-and-search-on-shown-values |
| jurisdiction | A to Z | | legal-template.r.every-heading-sorts |
| language | A to Z | | legal-template.r.every-heading-sorts |
| fields | largest first | | legal-template.r.every-heading-sorts |

The second click reverses the first. Ties break on a unique value, so no row repeats or is skipped
between pieces. Intake breaks ties by row id (feat.intake-list.scope.paging), and the template `key`
is unique too (legal-template.f.key).

- OPEN: the bounds of This week, This month, Past 3 months and Older. Is This month the calendar month
  or the last 30 days? Does Past 3 months count from the 1st of the month? Is Older "before Past 3
  months"? Can windows overlap, and is the filter single-choice or multi-select? The book gives the
  names only, and so does the request: request-2026-11-26-templates.md "This week · This month · Past 3
  months · Older · **Custom range…**". The week starts on Monday (legal-template.r.the-custom-range-calendar).
- OPEN: what happens when `timeZone` is missing or not a valid IANA zone. Refuse? Fall back to UTC?
  The book is silent.
- OPEN: where blank values (no language, no jurisdiction) sort, first or last, in each direction. The
  book is silent.
- OPEN: does Intake's search rule map onto templates as "every word, any order, each word in any of
  the five fields"? Intake's rule is about a number word and a title (feat.intake-list.scope.search).
  For templates the book says only "running as the Intake list's search does".
- OPEN: under the interim storage (D), is the name that search and sort read the draft name or the
  published title? That depends on LB-1540 (q.legal-template-list-what-a-published-only-viewer-sees).

### A.3 Reply for `mode: rows`

| field | type | required | meaning | book id |
|---|---|---|---|---|
| success | bool | yes | false when refused or failed | Intake reply shape (gated-request-reads.md "{success, message, rows, total, hasMore}") |
| message | text | yes | why it failed. "Not signed in" when refused. | gated-request-reads.md |
| rows | list of Row (below) | yes | one piece | feat.templates-list.scope.table |
| total | integer | yes | every row that matches this read, counted over all the templates the person may see | legal-template.r.the-list-counts-follow-the-other-narrowing |
| hasMore | bool | yes | more rows come after this piece | feat.intake-list.scope.paging; Intake export `"hasMore"` |
| viewer | object `{userId, name, isLegal, canCreate}` | yes, in the first piece | who the session says is asking. Owner uses this to list "<Name> (You)" first, and the header uses it to show New Template to Legal roles only. | legal-template.r.owner-and-language-filter-order, legal-template.c.may-create, feat.templates-list.scope.new-template-menu |

**Row.** It holds the list cells, and only them. There is no wording and there are no blocks, no field
names and no description (hp.whole-wording-in-every-list-row, proof.list-rows-carry-no-template-wording).

| field | type | required | meaning | book id |
|---|---|---|---|---|
| key | text | yes | the template's handle. The row opens the page by it, never by a record id or a browser id. | legal-template.f.key, dec.2026-11-29.legal-template-list-seed-screens, legal-template.r.the-template-page-has-its-own-address |
| name | text | yes | the Name cell. The client cuts it with … and shows it whole on hover. | legal-template.f.title, legal-template.r.long-text-is-cut-and-shown-on-hover. **OPEN**: which name, for whom (D and LB-1540) |
| status | choice: `draft`, `published`, `archived` | yes | the Status cell | legal-template.f.status, legal-template.r.three-statuses |
| version | text, "v<n>" | yes | When the template has a version a Publish or the one-off move put in use (it has a published on), this is the highest such number, even when Clavia saved a newer one. When it has none, this is the newest number Clavia saved, or "v1" when Clavia saved none. A person who may not see the draft never gets a number Clavia saved after the last published one. | legal-template.r.the-version-cell, legal-template-version.c.is-the-last-published, legal-template-version.r.who-sees-a-clavia-version, dec.2026-11-29.legal-template-list-old-stored-rows |
| type | choice (as filters.type) | yes | the Type cell (an added column) and the Type value | legal-template.f.type. **OPEN**: draft or published value for a published-only viewer (LB-1540) |
| ownerId | text (platform user id) | yes | the stored owner id. The client never draws it. | legal-template.f.owner, legal-template.l.owner, legal-template.r.the-owner-never-changes |
| ownerName | text or null | yes | the shown name. Null when the users lookup gives no name: a person who is gone, a builder account, a person the lookup will not name, or a read that failed. | legal-template.r.owner-and-language-filter-order (chg §3), dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user |
| ownerUnknown | bool | yes | true when `ownerName` is null. The cell then reads "Unknown user", with no face and never the raw id. | dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user |
| language | text or null | yes | the Language cell (an added column) | legal-template.f.language. **OPEN**: LB-1540 |
| jurisdiction | text or null | yes | the Jurisdiction cell (an added column). The flag is drawn by the client from the value list. | legal-template.f.jurisdiction, screen.templates-list.col-jurisdiction. **OPEN**: LB-1540 |
| lastUpdated | moment (ISO-8601, UTC) | yes | the stored moment. The browser draws "Today, 14:05", "Yesterday, 09:10", "24 Sep" or "24 Sep 2025" in its own zone. | legal-template.f.last-updated, legal-template.r.dates-in-the-list |
| fieldsCount | integer | yes | the Fields cell (an added column): the number of items in the field list. The field names are not sent. | legal-template.f.field-list, h.01 (today.md), screen.templates-list.col-fields. **OPEN**: draft or published list for a published-only viewer (LB-1540) |
| hasPublishedVersion | bool | yes | the template has a version put in use. Clone reads it. | legal-template.clone.r.no-published-version-no-clone-for-others, hp.row-controls-need-role-per-row |
| myAccess | choice: `owner`, `legal-admin`, `editor`, `commenter`, `published-only` | yes | the person's access to this row. This is the only place the read says it. | hp.row-controls-need-role-per-row, legal-template.c.may-see-the-draft |
| can | object (below) | yes | the controls this person may use on this row | legal-template.r.every-control-shows-only-to-who-may |

The read does **not** return:

- `description`: no screen shows it, and only search reads it (legal-template.f.description).
- `createdOn`: it is not a list column (legal-template.r.the-default-columns) and shows in Details only (legal-template.f.created-on).
- `live`, `kind`, `requestType`, `version` (the old columns).
- the record id, a field's names, wording, or the Word file.

**Row `can`.** The server works out each flag from the rules below. The server still refuses each
action on its own, whatever the flag said (legal-template.r.the-server-checks-every-action).

| field | type | required | true when | book id |
|---|---|---|---|---|
| open | bool | yes | always, for a row that is listed (the person may see it) | screen.templates-list.row-open-item, legal-template.c.may-see |
| share | bool | yes | `myAccess` is owner, legal-admin or editor | legal-template.share.r.who-may, screen.templates-list.row-share |
| clone | bool | yes | the person holds a Legal role, and either `myAccess` is owner or `hasPublishedVersion` is true | legal-template.clone.r.who-may, legal-template.clone.r.no-published-version-no-clone-for-others |
| download | bool | yes | always, for a listed row, in any status | legal-template.download.r.who-may |
| archive | bool | yes | owner or legal-admin, on a Draft or Published template | legal-template.archive.r.who-may, legal-template.c.may-manage |
| restore | bool | yes | owner or legal-admin, on an Archived template | legal-template.restore.r.who-may |
| delete | bool | yes | owner or legal-admin, in any status | legal-template.delete.r.who-may |
| statusChanges | list of choice | yes | For the owner or a Legal Admin: Draft → `archived`, Published → `archived`, Archived → `draft`. For everyone else the list is empty, and the cell shows a plain mark and word. | legal-template.r.only-the-allowed-status-changes-are-offered, screen.templates-list.status-cell |
| useTemplate | bool, always false | yes | **waiting on LB-1541** (q.legal-template-list-use-template-for-non-legal). The book has no Use Template in the row menu for anyone since 27 Nov (screen.templates-list.row-use-template "gone: no one sees it"). Keep it false until the PM answers. | q.legal-template-list-use-template-for-non-legal, legal-template.make-a-draft.k.use-template-in-the-row-menu-for-non-legal |

There is no Publish flag on the row. The list has no Publish item. Publish is on the page (feat.templates-list.scope.row-menu).

- OPEN: this slice builds none of Share, Clone, Download, Archive, Restore, Delete or the status
  changes (cases.md section 2: "The 31 actions below are not built by this slice"). Does this slice's
  release show those row items at all? dec.2026-11-29.legal-template-list-seed-screens hides the
  *page's* write controls, but it does not name the row menu. The read still returns the flags either way.
- OPEN (LB-1540, q.legal-template-list-what-a-published-only-viewer-sees): what a `published-only`
  viewer gets in the name, type, language, jurisdiction and fieldsCount cells, and what search, the
  filters, the groups and their counts match for them. Recommended, not yet answered: the last
  published version's values everywhere.

### A.4 Reply for `mode: counts` (and `count_only`)

How every number is counted:

- Every number is counted on the server over **every** template the person may see. A deleted template
  is never counted.
- Each number follows the other narrowing in force: the ticked filters, the search and the status view.
- No number comes from the rows already loaded.
- Intake leaves drafts out of its counts. That must **not** be copied: here the Draft view counts the
  Draft templates the person may see.

Book ids for these points: legal-template.r.the-list-counts-follow-the-other-narrowing, legal-request.r.the-intake-list-counts-what-the-server-counts,
hp.intake-count-rule-drops-draft, hp.counts-over-everything-the-person-may-see, proof.list-counts-cover-every-template-the-person-may-see-past-the-first-piece.

| field | type | required | meaning | book id |
|---|---|---|---|---|
| success, message | as A.3 | yes | | |
| statusCounts | object `{all, draft, published, archived}` | yes | the number beside each status view, with the filters and search ticked now. `all` includes Archived. | legal-template.r.the-status-view-counts, legal-template.r.all-status-shows-archived-too |
| facets.type | list of `{value, label, count}` | yes | only the types on templates the person may see, each with its count, A to Z by label. A type no template has is not offered. | legal-template.r.a-filter-offers-only-values-in-use-with-counts, legal-template.r.owner-and-language-filter-order |
| facets.owner | list of `{ownerId \| "unknown-user", name, isYou, count}` | yes | The signed-in person comes first, as "<Name> (You)". The rest are A to Z by name. Every owner with no name is folded into one value, "Unknown user", which sorts by those words. | legal-template.r.owner-and-language-filter-order (chg §3), dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user |
| facets.language | list of `{value, count}` | yes | English first, the rest A to Z | legal-template.r.owner-and-language-filter-order |
| facets.jurisdiction | list of `{value, count}` | yes | values in use with counts. The client draws the flags. | legal-template.r.a-filter-offers-only-values-in-use-with-counts, feat.templates-list.scope.add-filter |
| groups | list of `{value, label, count}` | when `groupBy` ≠ none | one heading per value: its name, "None" when the value is empty, and its count. Status groups come Draft, Published, Archived. Language groups have English first. Owner groups have one Unknown user heading. The rest are A to Z. | legal-template.r.grouped-headings-and-their-order (chg §3) |
| total | integer | `count_only` only | the one total of a one-row read with this view and these filters | legal-request.r.the-intake-list-counts-what-the-server-counts; Intake `count_only` |

Each number must equal what a `count_only` read of that view, with the filters ticked now, would state.
The client keeps the last number faint while a count is being read again, and shows 0 before the first
answer, as Intake does.

- OPEN: does a filter's own ticks narrow its own value counts? For example, with MSA ticked, does Type
  still show the DPA count, or only the counts under MSA? The book's words are "the total that a
  one-row read of that view, with the filters ticked now, states". The proof reads the status view and
  the group headings with MSA ticked, but not the Type counts.
- OPEN: do the filters offer a blank value (None) for templates with no language or jurisdiction? The
  group headings show "None" (legal-template.r.grouped-headings-and-their-order). The filter rule
  offers only "the values that exist". The book does not say whether a blank counts as a value.
- OPEN: one `counts` call (proposed, to meet target.templates-list-load: 50 people at once, 1000 loads
  a day, under 0.1 cent a load, dec.2026-11-29.templates-list-load-and-cost), or one `count_only` call
  per number as Intake does? This is not a behaviour choice. The numbers must be the same either way.

### A.5 Grouped reads

The book says what happens to a grouped list that loads in pieces only for the Repository
(legal-repository-document.r.the-list-loads-as-the-intake-list-does):

- The first groups' rows come back in the same read as the groups.
- Each group reads its own "more".
- A group whose read fails shows "This group could not be loaded." with Retry, in that group only.

The Repository read takes `firstGroups` (at most 20) and `groupLimit` (25 by default, at most 50) and
answers `groupRows: [{value, rows, hasMore}]`
(backend/docs/automations/legal-repository-list-group-rows.md "New output `groupRows`").

- OPEN: does the Templates list follow the Repository's grouped model, with `firstGroups`,
  `groupLimit` and `groupRows`, and the Repository's words for a failed group? The book's Templates
  rule points only at Intake, which has no grouping. hp.grouped-list-in-pieces wants "one group's
  failed read shows Retry in that group only", which only the Repository model gives.

### A.6 Errors and states

| case | reply | screen | book id |
|---|---|---|---|
| not signed in | `success:false, message:"Not signed in"`, no rows | the page-wide error | Intake gate (gated-request-reads.md); legal-template.r.the-server-checks-every-action |
| the first piece fails | `success:false`, a message | as Intake: a failed first batch shows the could-not-be-loaded line | screen.templates-list.k.piece-fails → screen.intake-list.k.piece-fails ("a failed first batch shows Intake could not be loaded") |
| a later piece fails | `success:false` | "More could not be loaded" with Retry at the foot of the table | screen.intake-list.k.piece-fails |
| a count read fails | `success:false` on `counts` | the count keeps its last number or shows a dash | screen.intake-list.k.piece-fails |
| the owner name lookup fails | `success:true`, with `ownerName:null, ownerUnknown:true` on those rows | Unknown user | dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user ("or a read that failed") |
| the person may see no template | `rows:[]`, `total:0`, all counts 0 | "No templates yet.", with New Template for Legal roles | legal-template.r.empty-no-templates-yet, proof.list-with-no-template-at-all-says-no-templates-yet |
| the status view is empty | `rows:[]` | "Nothing under <Status>." | legal-template.r.empty-nothing-under-a-status |
| filters are on and nothing matches | `rows:[]` | "No templates match these filters" with Clear filters | legal-template.r.empty-no-templates-match-these-filters |
| a search matches nothing | `rows:[]` | "Nothing matches “<text>”" | legal-template.r.empty-nothing-matches-the-search |

- OPEN: the words for a failed first piece on Templates. Intake's words name Intake ("Intake could not
  be loaded"). No Templates words are written.
- OPEN: a template held as deleted while its Undo shows must stay off every list and every count. That
  needs a stored marker the read can test. The delete is out of slice (hp.delete-window-off-the-list,
  slice.legal-template-delete), so this read only leaves out rows that are actually deleted.

## B. One template by key: `Legal Intake | Get Template (gated)` (name OPEN)

This serves the view-only template page. In this slice the page, the request form's picker and Clavia's
chat read the stored template **by its key, never by a record id or a browser id**. The page only shows
the stored row. Its Publish, edit and use controls stay hidden until slice.legal-template-version-publish
and the slices that build the edits bring them back. Nothing in this slice writes a stored template from
the page (dec.2026-11-29.legal-template-list-seed-screens).

The shape mirrors Intake's Get Request (gated), which takes "exactly one of request_key, id,
draft_case_id" (gated-request-reads.md). Here it takes **only** the key.

### B.1 Request

| field | type | required | meaning | book id |
|---|---|---|---|---|
| template_key | text | yes | the template's key, from the page address | legal-template.f.key, legal-template.r.the-template-page-has-its-own-address, dec.2026-11-29.legal-template-list-seed-screens |
| timeZone | text (IANA) | no | for the page's dates, if the server formats any. The page draws dates in the browser. | legal-template.r.dates-on-the-template-page |

As in A, the caller identity comes from the session only.

### B.2 Reply

| field | type | required | meaning | book id |
|---|---|---|---|---|
| success, message | bool, text | yes | | Intake Get Request (gated) shape `{success, message, row}` |
| row.key | text | yes | | legal-template.f.key |
| row.name | text | yes | the header name. **OPEN**: draft or published copy, for whom (D, LB-1540) | legal-template.f.title |
| row.status | choice | yes | Details' Status row, shown as a plain mark and word, because the controls are hidden | legal-template.f.status, dec.2026-11-29.legal-template-list-seed-screens |
| row.version | object `{lastPublished: n \| null, newestClaviaSaved: n \| null, hasUnpublishedChanges: bool}` | yes | the inputs for Details' Version row ("v4", or "vN · v4 published"). A published-only viewer gets only `lastPublished`. | legal-template.r.the-version-detail, legal-template.c.has-unpublished-changes, legal-template-version.r.who-sees-a-clavia-version |
| row.type, row.language, row.jurisdiction | as A.3 | yes | Details | feat.template-page.scope.details. **OPEN**: LB-1540 |
| row.ownerId, row.ownerName, row.ownerUnknown | as A.3 | yes | Details' Owner, read only. Unknown user when the lookup gives no name. | legal-template.f.owner, dec.2026-11-29.a-template-owner-with-no-name-reads-unknown-user |
| row.createdOn, row.lastUpdated | moment | yes | Details' Created and Last updated | legal-template.f.created-on, legal-template.f.last-updated |
| row.placeholderStyle | choice | yes | how the blanks are drawn | legal-template.f.placeholder-style |
| row.fields | list of `{key, name, example}` | yes | the Fields tab, read only. The client counts the places each field is used from the wording. | legal-template.f.field-list, feat.template-page.scope.fields |
| row.wording | list of paragraphs (`blocks`) | yes | the wording, read only | legal-template.f.blocks |
| row.myAccess | as A.3 | yes | | hp.row-controls-need-role-per-row |
| row.can | as A.3 | yes | for later slices. This slice hides every write control whatever the flags say. | legal-template.r.every-control-shows-only-to-who-may, dec.2026-11-29.legal-template-list-seed-screens |

Never returned: `live`, `kind`, `requestType`, `version`, `description` (no screen shows it), the
record id, the share list, and `editorFile`.

### B.3 Errors

| case | reply | screen | book id |
|---|---|---|---|
| not signed in | `success:false, "Not signed in"` | | Intake gate |
| the person may not see it | `success:false, reason:"no-access"`, with **nothing** of the template, not even its name | "You don't have access to this template. Ask its owner to share it." | legal-template.r.a-draft-you-may-not-see-says-ask-the-owner |
| the template is deleted | `success:false, reason:"deleted"` | "This template has been deleted." | legal-template.r.a-deleted-templates-link-says-so, conv.deleted-link.r.a-deleted-link-reads-as-deleted |
| the read fails | `success:false` | "Couldn't load" in its own place, with Try again | legal-template.r.the-template-page-loads-in-pieces |

- OPEN: dec.2026-11-29.legal-template-list-open-view-grant says "only the list's read applying the
  test". Is this by-key page read meant to be gated too? This draft gates it, because
  legal-template.r.a-draft-you-may-not-see-says-ask-the-owner needs it, and an open read would show any
  draft to anyone holding its link. That needs confirming.
- OPEN: Intake answers "not found", "not yours" and "removed" all the same ("Request not found"). The
  book gives Templates two different messages, but no message for a key that never existed. It also
  stores no deleted marker yet, because the delete is out of slice. So it is unsettled whether `deleted`
  can be told apart from `not-found` in this slice, and what a never-existing key shows.
- OPEN: what a `published-only` viewer is shown on the page: the published copy (title, blocks and
  fieldList under D) or the draft. The book says it only for Download ("The owner, Legal Admins and
  Editors get the draft; everyone else the published version", legal-template.download.r.who-gets-which-version),
  for the Version row (legal-template.r.the-version-detail) and for Activity, which such a viewer does
  not get (legal-template.r.who-sees-activity). It does not say it for the page's wording, fields or
  details. This ties to LB-1540.
- OPEN: does the page in this slice draw `blocks` or the stored Word file? The Word file is the draft
  wording (dec.2026-11-29.the-word-file-is-the-draft-wording), but no template has one stored yet.
- OPEN: do the Activity, Comments count and Versions pieces load in this slice
  (legal-template.r.the-template-page-loads-in-pieces)? If they do, each is its own read, outside this
  contract.
- OPEN: dec.2026-11-29.legal-template-list-seed-screens names "Publish, edit and use" controls. Do
  Share, Archive, Restore, Delete, Download / Open in Word and Comments on the page stay hidden too?
  The decision's own words, "nothing in this slice writes a stored template from the page", cover
  Archive, Restore, Delete and Rename. They do not cover Share, which writes the chat share, or
  Download, which writes nothing.

## C. The per-person list settings object

Decided by dec.2026-11-29.legal-template-list-column-choice-record and written into
legal-template.r.the-column-choice-is-kept-for-the-person (chg §3):

- one row per person per list, in a new per-person list settings object
- it holds the person's platform user id, the list's name and its shown columns in order
- a column the list no longer has is dropped when the row is read
- no row means the default columns
- Reset to default removes the row
- the row is erased with the person

The object and its fields are new stored data, written into the book at write-back.

### C.1 Fields

| field | type | required | personal | meaning | book id |
|---|---|---|---|---|---|
| userId | text (platform user id) | yes | yes | whose choice this is. Written from the session, never from the request. | dec.2026-11-29.legal-template-list-column-choice-record |
| listName | text | yes | no | which list, for example `templates` | dec.2026-11-29.legal-template-list-column-choice-record |
| shownColumns | ordered list of column ids, from `name`, `status`, `version`, `owner`, `lastUpdated`, `type`, `jurisdiction`, `language`, `fields` | yes | no | the shown columns, in order. `name` is always first and never hidden. | legal-template.r.the-default-columns, feat.templates-list.scope.columns |
| unique key | (userId, listName) | yes | n/a | at most one row per person per list | dec.2026-11-29.legal-template-list-column-choice-record |

The defaults, used when there is no row, are `name, status, version, owner, lastUpdated`
(legal-template.r.the-default-columns). `draftsMade` is not a column any more
(dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out). proof.list-the-column-choice-is-one-row-per-person-and-list
uses `drafts_made` as the stale column that must be dropped on read.

### C.2 Calls

The caller is the session user in every call. A person reads and writes only their own row.

| call | request | reply | rule | book id |
|---|---|---|---|---|
| read | `listName` | `{shownColumns, isDefault}`. With no row, the defaults and `isDefault: true`. Any column id the list no longer has is left out of `shownColumns`. | no row = defaults; an unknown column is dropped on read | dec.2026-11-29.legal-template-list-column-choice-record, legal-template.r.the-column-choice-is-kept-for-the-person |
| write | `listName`, `shownColumns` | `{success, shownColumns}` | makes or replaces the person's one row. It is kept on the server, so the choice follows the person to any device. | legal-template.r.the-column-choice-is-kept-for-the-person, pm:answers.md "on the server, per person, so they follow the person" (q.legal-template-where-a-persons-choices-are-kept) |
| reset | `listName` | `{success}` | removes the row. The next read gives the defaults. | dec.2026-11-29.legal-template-list-column-choice-record |
| erase with the person | (not a list call) | | the row goes when the person is erased | dec.2026-11-29.legal-template-list-column-choice-record. **The proof gap is held by finding F-2026-11-29-314777**: no action in the book erases a person, so no proof row can show this yet. |

- OPEN: does "dropped when read" also rewrite the stored row without the unknown column, or does it
  only leave it out of the reply? The decision says "dropped when read" only.
- OPEN: does the server refuse, or put right, a `shownColumns` list that does not start with `name`,
  leaves `name` out, repeats a column or names an unknown one? The book says Name is "always first,
  never hidden" (legal-template.r.the-default-columns), but gives no server rule for a bad write.
- OPEN: two tabs or devices writing at the same time. Does the last write win? The book is silent.
- OPEN: does Reset to default show while a row exists that equals the defaults? The book says it shows
  "once changed" (legal-template.r.the-default-columns).
- OPEN: the object's stored name and the `listName` value. They are not written yet; they are written
  at write-back.

## D. The interim storage note from engineering (Pranshu Lakhotia, Atlas LB-1106, 29 Nov)

This note was passed on by the caller. It is not a book row and not a PM answer. It is written here so
it is not lost.

> Until Intake moves to version rows (LB-1500), the template row keeps the **published** copy that
> Intake reads in `title`, `blocks` and `fieldList`, and keeps the **draft** in new fields (`name`,
> `fields`). The gated read returns the list's Name from the draft `name` where the person may see the
> draft, and otherwise the published `title`.

What the book says about this:

| point | book says | status |
|---|---|---|
| where the name and fields are stored | legal-template.f.title is the Name, stored as `title`, and changed by legal-template.update in the draft. legal-template.f.blocks is "the draft's wording". legal-template.f.field-list (`fieldList`) is the draft's fields, and each version keeps its own copy. The published copy lives on the version rows (dec.2026-11-29.a-template-version-is-its-own-row, dec.2026-11-27.a-version-holds-the-details-too). | **OPEN / conflict**: the note turns the stored meaning of `title`, `blocks` and `fieldList` round, and adds `name` and `fields`. The book's field rows do not say this. It needs a book change through write-prd (a one-way door: stored data shape) before it is built. Or it needs a written statement that the version rows are the published copy, and that `title`, `blocks` and `fieldList` keep a mirror only for the old readers. |
| which name the list shows to a person who may see the draft | the draft's name. legal-template.c.may-see-the-draft says such a person gets the draft, and the case in q.legal-template-list-what-a-published-only-viewer-sees has actor.lawyer seeing "<tag> Mutual NDA (UK)". | settled by the book |
| which name the list shows to a person who may see only the published version | not settled. This is q.legal-template-list-what-a-published-only-viewer-sees (**LB-1540**), and it is open. The note's rule, the published `title`, matches that question's *recommended* option for the Name cell only. | **OPEN (LB-1540)**: build nothing on the recommended option until it is answered |
| which type, language, jurisdiction and fields count a published-only viewer gets | the same open question covers all of them | **OPEN (LB-1540)**. The note also does not say where the draft's type, language and jurisdiction sit beside the published ones. |
| where a never-published template's name sits | the note does not say. A Draft has no published copy, so does `title` hold anything? The six moved Draft rows hold their name in `title` today (dec.2026-11-29.legal-template-list-old-stored-rows keeps each row's own values). | **OPEN** |
| where the draft's wording sits | the note names `name` and `fields`, but no draft wording field. The list needs no wording, but the page (B) does. | **OPEN** |
| what the ticket ids map to | LB-1500 is taken here as slice.intake-template-readers-read-status, the slice where each old reader moves to the status and the version rows (dec.2026-11-29.legal-template-list-old-columns-and-their-readers). | the mapping needs confirming |

Search, sort, the filters and the counts must read the same name and details that the person's row
shows (q.legal-template-list-what-a-published-only-viewer-sees, its third option, which it turns down:
"a person could find a template by a name they cannot see, and counts would not match the rows").

## E. The old reads stay exactly as they are

dec.2026-11-29.legal-template-list-which-read-serves-the-list chose "Legal Intake / List Templates, the
Slack form and the agent's list_templates stay exactly as they are". dec.2026-11-29.legal-template-list-old-columns-and-their-readers
keeps `live`, `kind`, `requestType` and `version` stored as they are, with `live` on exactly when the
status is Published. Every writer of the status writes `live` in the same write.

| old read | stays | book id |
|---|---|---|
| Legal Intake / List Templates (`6add09274c0e205463f33859`, v18): callable only, live rows only, at most 50, returning key, title, kind, version, requestType, description and fields, sorted by title | unchanged, in row shape and in behaviour | today.md t.05, t.06; hp.agent-tool-row-shape; legal-template-version.publish.k.agent-list-templates-shape |
| the Slack form's template read | unchanged | hp.offered-reads-stop-at-50-and-100 (be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json), hp.slack-types-a-request-from-request-type |
| the Clavia agent's `list_templates`, which calls List Templates | unchanged: the same templates with the same fields | hp.agent-tool-row-shape |

The proof is proof.list-the-gated-read-shows-only-what-the-person-may-see-and-old-readers-stay-as-they-were.
It checks that the three old reads give the same rows and fields before and after (R0 and R1), and the
same for actor.requester as for actor.lawyer.

## Open points (summary)

1. The names of the two new automations (§0).
2. A failed roles read, or a failed chat-share read: count as Non-legal and no shares, or fail? (§0)
3. The bounds of the Last updated windows, and whether they are single-choice or multi-select (A.2).
4. A missing or invalid `timeZone` (A.2).
5. Where blank values sort (A.2).
6. How Intake's search rule maps onto the five template fields (A.2).
7. **LB-1540**: what a published-only viewer gets in every cell, search, filter, group and count, and on the page (A.3, A.4, B, D).
8. **LB-1541**: Use Template in the row menu. The flag stays false (A.3).
9. Whether row items for actions this slice does not build are shown in this release (A.3).
10. Whether a filter's own ticks narrow its own value counts (A.4).
11. Whether blank values (None) are offered in the filters (A.4).
12. Whether the grouped list follows the Repository's `firstGroups`, `groupLimit` and `groupRows`, and its words for a failed group (A.5).
13. The Templates words for a failed first piece (A.6).
14. The marker for a held delete, which is out of slice (A.6).
15. Whether the page read is gated, given the open-view decision's "only the list's read" (B.3).
16. A key that never existed, and deleted versus not-found (B.3).
17. The page in this slice: `blocks` or the Word file; the Activity, Comments and Versions pieces; which controls are hidden (B.3).
18. Settings: does a drop on read rewrite the row; how a bad column list is handled; writes at the same time; when Reset shows; the object's name and the list name (C.2).
19. The erase-with-the-person proof gap, held by F-2026-11-29-314777 (C.2).
20. **The interim storage note (LB-1106) conflicts with the book's field rows** for `title`, `blocks` and `fieldList`. It needs a write-prd change (one-way: stored shape). Also open: where a never-published name sits, where the draft wording sits, and where the draft details sit. LB-1500 is assumed to map to slice.intake-template-readers-read-status (D).
