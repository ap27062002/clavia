# Plan: part-6-vault, the Repository (run of 2026-11-12)

Way 3. The book exists. This run adds one whole part, `part-6-vault`, which is empty today. Its
menu item is now **Repository**: the Repository replaces today's Vault and takes its folder and its
Atlas Area. This plan plans no other part's pages. It moves, renames and re-owns no row of any other
part. A row another part owns that must change is a request to that part's owner (§10), sent by the
integrator.

Planner: repository-planner. This file and `prd-work/notes/repository-planner.md` are the only two
files it wrote.

**Inputs read in full:** `.claude/skills/write-prd/agents/planner.md`, `SKILL.md`, `STRUCTURE.md`,
`CONTRACT.md`, `CLAUDE.md`, the two worked examples `prd-work/plan-playbooks.md` and
`prd-work/plan-chat.md`, the request `prd-work/pm/request-2026-11-12-repository.md` (all 491 lines,
including "Answers in chat"), `prd-work/pm/request-2026-11-03-counterparty-signer-memory.md`,
`prd/part-0-front/features.md`, `actors.md`, `glossary.md`, `overview.md`, `prd/README.md`,
`prd/screens/part-1-chat.md` (the rail), `prd/screens/part-4-requests.md` (Intake list and its
screen cases), `prd/part-4-requests/legal-request/00-about.md` (list and signing rules),
`prd/part-4-requests/feature-intake-list.md`, `prd/part-3-templates/legal-template/00-about.md` and
`kinds-legal-template-kind.md`, `prd/changes/done/chg.2026-11-11.lb-573-sign-out-and-phase-menu.md`,
and the decisions `dec.2026-10-27.pm-is-the-reference`, `dec.2026-11-01.teams-and-roles-decide-visibility`,
`dec.2026-11-01.reads-go-through-gated-automations`, `dec.2026-10-30.docusign-is-the-default-signing-service`,
`dec.2026-11-10.signing-moves-to-the-document-row-and-menu`, `dec.2026-11-01.outlook-connection-lives-in-settings`,
`dec.2026-11-02.playbook-delete-and-archive`, `dec.2026-11-03.a-document-delete-is-permanent-and-legal-only`.
Code read only to place the old Vault and the shared toast: `app/src/clavia/railNav.ts`,
`app/src/App.tsx`, `app/src/clavia/data/vaultStore.ts`, `app/src/main.tsx`,
`backend/entities/ENTITY_TYPE/OBJ_lb_counterparty_1.json`, and the two DocuSign event automations.

**Not cited anywhere:** `prd-work/pm/request-2026-11-12-vault-book.md`. It is the earlier, superseded
ask. The Repository request replaces it.

**Inventory:** `prd-work/inventory-2026-11-12/inventory.json`, made 2026-11-12T16:44:08Z, roots
`../../backend` and `../../app/src`. 32 things, 80 actions, 68 screen controls, 89 automations.
It has **no** Repository or Vault thing, action or control. The Vault is browser-only seed data
(`app/src/clavia/data/vaultStore.ts`, a zustand store with no persist and no server call).

---

## A. Amendment after wave 1 (2026-11-12). This section wins over anything below it.

Wave 1 wrote three thing pages (`prd/part-6-vault/*/00-about.md`). The person then answered the
"Question cards in chat, 2026-11-12" section and two more "Plan check" lines at the foot of the
request. This section carries them. Where a section below still says otherwise, this one holds;
the tables below were updated where a wave-2 writer reads them (§2, §4, §5, §7.3, §10, §11, §12).

### A.1 Ids added, renamed or dropped

The integrator updates the change note from this list; the thing writer fixes its pages from it.
**Every id not listed here is unchanged.**

| id | change | why |
|---|---|---|
| legal-counterparty-name | **added** (thing, folder `prd/part-6-vault/legal-counterparty-name/`) | the stored counterparty list, names only (A.2 item 3) |
| legal-counterparty-name.f.name | added | the one field: a name, unique, not personal |
| legal-counterparty-name.r.names-only-never-removed | added (decided) | `"Store names only"`, `"No, it stays"` |
| legal-counterparty-name.r.starts-with-every-name-in-use | added (decided) | the names already on Repository documents and Intake requests are in it from the start |
| legal-counterparty-name.add | **added** (action, create, `ours: no-code-yet`) | puts a name in the list; started_by legal-repository-document.add, legal-repository-document.set-counterparty, legal-request.legal-intake-update-draft, legal-activity.legal-intake-update-field, legal-intake-settings.legal-intake-create-request |
| kinds-legal-repository-type.md, kind.legal-repository-type.mutual-nda, .one-way-nda, .msa, .dpa, .sow, .order-form, .notice-of-non-renewal, .other | **added** (kinds page, 8 kinds) | Type is one of seven fixed values or Other |
| feat.repository-details.scope.type-settings | added (out) | `"Later we will handle this via settings."` |
| feat.repository-download-and-delete.scope.erase-trace | added (out) | `"Nothing shows the record ever existed, note it we can solve it later"` |
| q.legal-repository-document-erase-how-often | added (open, two-way, `who: [engineering]`) | the frequency half of the erase-trace question, which the card did not answer |
| dec.2026-11-12.the-counterparty-list-is-stored-names | added (one-way) | carries the stored-names answers |
| dec.2026-11-12.retention-starts-at-the-documents-end | added (one-way) | the thing writer's request; the card answer on when the 7 years start |
| dec.2026-11-12.type-is-one-of-seven-or-other | added (one-way) | the type answers |
| dec.2026-11-12.one-company-connection | added (one-way) | the connection answers |
| dec.2026-11-12.an-erase-leaves-no-trace | added (one-way) | the erase-trace answer |
| dec.2026-11-12.one-repository-document-per-signed-document | added (one-way) | the DocuSign answer |
| dec.2026-11-12.the-counterparty-list-is-the-names-in-use | **dropped** (never written) | replaced in substance by dec.2026-11-12.the-counterparty-list-is-stored-names. No page holds it, so no `replaces:` is needed and K85 has nothing to check; the two prose mentions on legal-repository-document/00-about.md change to the new id |
| legal-repository-document.l.type | **dropped** (it is on the written page) | Type is a fixed value, not a template. The thing writer deletes the link row and the `blocks` entry that names it. Never cited by another page, so no `old_ids` |
| legal-repository-document.f.type | **changed**, id kept | was a template key (`typeKey`, type `id`); now `choice:` the eight values of kinds-legal-repository-type.md, never blank. The thing writer picks a stored name that K62 accepts (`documentType` is suggested; `type` is a choice on legal-request and obj-lb-request) |
| screen.repository-connect-dialog, .connect, .cancel | **dropped** (never written) | no person connects a source in the app |
| feat.repository-add.scope.connect | **changed**, id kept | now: only sources the platform has connected are offered; the platform team connects the one company account |
| legal-repository-document.r.the-counterparty-list-is-the-names-in-use | **changed**, id kept | was "worked out when read"; now: the Counterparty dropdown offers the stored names of legal-counterparty-name |
| legal-repository-document.r.type-is-matched-once-at-50-percent | **changed**, id kept | below 50% the type is Other, never blank (`"It becomes 'Other'"`) |
| §10 request 4 (part-3 ripple rows on legal-template.create and .update) | **dropped** | no link to legal-template any more, so F3 has nothing to ask |

Not written in the first place, so nothing to drop: a history kinds page for the erase, and
`kind.legal-repository-history.erased`.

### A.2 What changed, item by item

1. **Type.** One of seven fixed values or Other: Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form,
   Notice of Non-renewal, Other (`pm:request-2026-11-12-repository.md "For Template we would have seven hard coded for now"`).
   The type agent acts as a legal mind; below 50% confidence the type is Other
   (`pm:request-2026-11-12-repository.md "It becomes 'Other'"`). So **"No document type found" is gone
   everywhere**: the Type cell, the Type chip's menu, the group header, the details dropdown. Type is
   never blank. Other is a value like the rest: it is counted, filtered and grouped. The kinds page
   `kinds-legal-repository-type.md` (owner **repository-writer**, wave 3) holds the eight values,
   stored as `mutual_nda`, `one_way_nda`, `msa`, `dpa`, `sow`, `order_form`, `notice_of_non_renewal`,
   `other`; each kind calls no action (`n/a: a stored value`). Labels follow the answer's first list
   ("SoW"). Matched once at arrival, as before. `q.legal-repository-document-type-is-a-template` is
   **answered** (one-way, decided by Hitansh Chandra, decision dec.2026-11-12.type-is-one-of-seven-or-other).
   Out row `feat.repository-details.scope.type-settings` quotes `"Later we will handle this via settings."`
2. **One company connection.** `pm:request-2026-11-12-repository.md "One company connection"` and
   `pm:request-2026-11-12-repository.md "This would be handled by us from the platform"`. No person
   connects a source in the app. The Upload menu lists only connected sources (request §5's own
   words, one item per connected source); with none connected it shows Upload Files alone. Every
   Legal user picks files through the company account, in Microsoft's or Google's own picker.
   `q.legal-repository-import-whose-connection` is **answered** (one-way; decision
   dec.2026-11-12.one-company-connection). Note for the reviewer, not a question: every Legal user
   can now pick any file the company account can open. The platform team decides what that account
   reaches.
3. **The counterparty list is stored, names only, never removed.** `"Store names only"` and
   `"No, it stays"`, with the earlier `"Also if user edits and writes a new name then add that in the list"`
   and `"First try to match, if you find an approximate match then don't create a new one"`.
   **Where it lives: a new thing in part-6, `legal-counterparty-name`**, one row per name, with no
   link to any document or request (a document keeps its name as text). Placed by rule 1: the only
   screen that acts on it is the Repository's Counterparty control. Split: by the three legs it would
   be a field, but no record of this book can hold a list of every name, and a field on a settings
   row (`legal-intake-settings`, part-9) would put the Repository's list on another part's page. So
   it is its own record, as `chat-turn` earned a folder on a stored shape alone. Its page belongs to
   **repository-thing-writer** (wave 1b), then **repository-import-writer**. Not personal (company
   names). Its one action, `legal-counterparty-name.add`, is started by the five actions that set a
   counterparty name (A.1); it adds a name only when no approximate match is already there
   (`see legal-repository-document.c.names-match`), never removes one, and refuses a blank name.
   - **This is not `obj-lb-counterparty`**, which keeps its not-written row
     (`"No, leave it unwritten"` was asked about owning the company register record). The lead should
     confirm with the person that a names-only list in part-6 fits that answer; default: it does.
   - `q.obj-lb-counterparty-is-the-company-wide-list` stays answered; its answer gains the stored
     list. `q.legal-repository-document-counterparty-names-kept-after-delete` is **answered** by
     `"Store names only"`. `q.legal-repository-document-counterparty-names-of-deleted-records` stays
     answered by `"No, it stays"`. Decision: dec.2026-11-12.the-counterparty-list-is-stored-names
     (one-way, Hitansh Chandra); its `changes` lists legal-repository-document.r.the-counterparty-list-is-the-names-in-use,
     legal-repository-document.f.counterparty, legal-counterparty-name.r.names-only-never-removed,
     legal-counterparty-name.r.starts-with-every-name-in-use.
   - Part-4 and part-9 pages do not change: their actions are named in `started_by` on our page,
     which K13 reads. The journey writer must run each of the five start pairs back to back (J4).
4. **Erase trace.** `pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later"`.
   The erase writes no history row (`writes_history: []`); no history kinds page.
   `legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves` is **decided**.
   `q.legal-repository-document-erase-leaves-a-trace` is **answered** (decision
   dec.2026-11-12.an-erase-leaves-no-trace). Its unanswered half, how often the timer runs, is the new
   `q.legal-repository-document-erase-how-often` (two-way, `who: [engineering]`, recommended once a
   day); it blocks `.r.how-often-it-runs` only. The other erase rules and ripple rows now wait only on
   `q.legal-repository-document-where-files-are-stored` (the retention start is answered).
5. **DocuSign.** `pm:request-2026-11-12-repository.md "One per document, unlinked"`: one repository
   document per document in the envelope, no link to the request; its name is the request document's
   name (`"File name without its extension; a Clavia document takes its request document's name"`).
   DocuSign's signed copy without the certificate of completion is the option the card chose as
   written; the rule may say it, quoting the card line, and the reviewer checks it.
   `q.legal-repository-import-clavia-which-file` is **answered** (decision
   dec.2026-11-12.one-repository-document-per-signed-document). §10 request 5 (part-4 ripple rows)
   is void: there is no link.
6. **Decision pages** (owner **repository-front-pages**, wave 3): the six added in A.1, plus the nine
   earlier ones minus the dropped one: fifteen in all (§7.3).

### A.3 Question status after the cards

Answered (30): q.repository-depth; the six of §7.1; q.obj-lb-counterparty-is-the-company-wide-list;
q.legal-repository-document-retention-when-it-never-expires; the counterparty answers
(-names-match, -what-approximate-means, -names-of-deleted-records, -names-kept-after-delete,
-names-a-person-cannot-see); -type-is-a-template; q.legal-repository-import-whose-connection;
q.legal-repository-import-clavia-which-file; q.legal-repository-document-erase-leaves-a-trace; and the
cards on the switcher (-switcher-lists-in-process, -switcher-read-cap), two people at once, route,
Ask Clavia, last renewal, progress shape, In process rows (only the uploader sees them, always at the
top), name, duplicates in one batch, confidence not stored, group ZIP.

Homes on wave-2 pages (the action writer writes the answered block): -name-from-file-or-title,
-duplicates-in-one-batch, -keeps-the-confidence on add.md; -group-zip-follows-filters on
download-group.md; -erase-leaves-a-trace on erase-after-retention.md; -whose-connection on
add-from-connection.md; -clavia-which-file on add-signed-in-clavia.md.

**Open (20, plus front-pages' load and cost questions):**
- one-way, all `who: [engineering]`, default `wait`: q.legal-repository-document-where-files-are-stored,
  q.legal-repository-import-is-its-own-record, q.legal-repository-field-is-its-own-row,
  q.legal-repository-document-reads-are-gated.
- two-way: q.legal-repository-import-connection-folder-failures, -clavia-skips-the-checks,
  -clavia-after-delete, -leaving-mid-upload, -a-step-fails, -where-a-not-added-line-is-held,
  -clavia-in-process-row; q.legal-repository-document-expiry-moves-last-updated,
  -expired-on-the-end-date, -today-whose-clock, -counterparty-how-small-a-spelling-difference,
  -counterparty-typed-near-match, -counterparty-typed-blank, -erase-how-often;
  q.legal-repository-field-today-link-saves, -highlight-after-an-edit.

### A.4 Writers must know

1. **K47 fails on a quote found only in a table row of the request.** The §2.1 field table, §6.6
   End date table, §7.3 row table, §11.4 Document Fields table and §12.4 messages table are table
   rows. Quote a bullet line, or say it in prose with no quote. This voids the plan's earlier quotes
   "Dropdown: Auto, Manual, None. Blank if not found." and "The file name, or the title read from the
   document".
2. **No double quote inside a quote.** A source stops at `"`. The delete answer "Yes" cannot be
   quoted; quote its question ("Is a deleted document gone for good once the Undo message disappears?")
   and say the answer in words. Single quotes are fine ("It becomes 'Other'").
3. **K28 splits question options on `;` only.** Write options with `;` and no `;` inside an option,
   even where this plan's tables wrote ` | `.
4. **`legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file`** must be defined
   on legal-repository-document/delete.md, decided, cascade. Two link rows already name it (K08b).
   The erase's ripple rows on the same two links say `cascade` (K53).
5. **Never quote overridden lines.** Besides the three no-End-date lines (§0 choice 3): every
   "No document type found" line (§2.2's confidence-below-50% bullet, §6.4, §8.1, the §7.3 and §11.4
   rows), §2.2's "The types are the document types the company has templates for", §5's "If a source
   is not connected yet, choosing it first asks the person to connect" and §10.2 step 1. Quote the
   card lines instead.
6. Also from the thing writer: K43 reads a number, a noun and a bracket as a count and a list
   ("90 days ("); K07 wants `n/a: keys are <every key>, none an id` on a json field with no ids; the
   part-way states K19 accepts here are legal-repository-document.s.past-retention and
   legal-repository-import.s.mid-check.

### A.5 Counts and waves after the amendment

- **Things: 4** (legal-repository-document, legal-repository-field, legal-repository-import,
  legal-counterparty-name). Inventory things placed: 0.
- **Actions: 16**, all `ours: no-code-yet`: repository-writer 10 (legal-repository-document);
  repository-import-writer 6 (4 on legal-repository-import, 1 on legal-repository-field,
  legal-counterparty-name.add). Under 20, so no split.
- Kinds pages 2 (source: 4 kinds; type: 8 kinds), both repository-writer. Scope rows 45 (32 in,
  13 out). Decision pages 15 (11 one-way, 4 two-way). Screen controls about 72 (the connect dialog's
  3 are gone).
- **Wave 1b** (now, beside wave 2): repository-thing-writer writes legal-counterparty-name/00-about.md
  and fixes its three pages from A.1 (type, the dropped link, the counterparty list, the connection,
  the DocuSign answer, the erase trace, the dropped decision id).
- **Wave 2** can start now: every id it names is fixed in A.1 and below. repository-writer (10
  pages); repository-import-writer (6 pages).

---

## 0. Eight choices this plan makes, in plain words

1. **Truth is the request.** No code exists for the Repository. Every rule is `decided` (the request
   says it plainly) or `unknown` (with a question). A decided rule names
   `dec.2026-10-27.pm-is-the-reference` and quotes the request line:
   `pm:request-2026-11-12-repository.md "<words>"`. The request's front matter says
   `who: Hitansh Chandra`, so K47 reads him as the PM who confirmed (`"Me, for the PM team"`).
2. **No `today` row anywhere in this part.** Every action page carries `ours: no-code-yet` (K75).
   Thing pages hold no `today` rule either.
3. **The answer line wins over three request lines.** Answer 4 in chat says a document with no End
   date of its own shows End date and Renewal **blank**, never "Follows the main agreement". It
   overrides §2.3's "follows the agreement it belongs to", §2.6's last bullet, and §11.4 row 5's
   "Follows the main agreement". Writers quote the answer line, never those three
   (`pm:request-2026-11-12-repository.md "they would never appear as 'Follows the main agreement'"`
   and `pm:request-2026-11-12-repository.md "A person can still set Terminated or an End date by hand."`).
   The End date filter option "No end date of its own" keeps its meaning: End date blank. With End
   date blank a document is never Expired, so it is Active unless Terminated (§2.3's
   `"**Active** — everything else."`). §11.4 row 5's first half (`"Dropdown: Auto, Manual, None. Blank if not found."`) still holds and may be quoted.
4. **Status and Last renewal are worked out when read, not stored.** Expired and Active depend on
   today. They are computed each time a document is read (list, filter counts, details page). No
   timer actor sets them. Only Terminated is stored, as the termination date. So a document that
   expires overnight changes no stored field (open edge question on Last updated, §7).
5. **Only fully signed documents are ever a document.** An incoming file is an **import** until its
   checks pass. The In process row, the upload progress lines and "Not added" belong to the import.
   A repository document is made only from an import that passed, or from a completed DocuSign
   envelope. So `legal-repository-document`'s always-true rule "every document is fully signed" has
   no exception. (Stored shape is a one-way question, §7.)
6. **"Same as Intake" is a pointer, not a copy.** Where the request says the list, chips, search,
   loading, error states, progress or messages behave as Intake's (§4, §6.2, §9, §10.5, §12.4), the
   Repository rule says so and cites the Intake row with `see <id>` (§4.3). Where Intake has no row
   (toasts, keyboard, multi-file progress), this plan says so (§13) and plans the smallest fix.
7. **Connections are not this book's records.** SharePoint and Google Drive sign-ins are the
   platform's connections, as `dec.2026-11-01.outlook-connection-lives-in-settings` settled for
   Outlook and the editor connection. They become outside actors and screen rows, not thing pages.
8. **Five gaps are answered, and are rules, not questions.** The person answered them in chat
   ("More answers in chat, 2026-11-12" at the foot of the request; `who: Hitansh Chandra`): a
   deleted document is gone for good once Undo is off screen; a file with neither e-signature
   evidence nor signatures is not added, with no override; nothing is kept of a file not added;
   Terminated can be undone and moves Last updated to the latest timestamp; a document is kept 7
   years after it expires, for now. Each is `decided`, quoting its answer line (§7.1). Where files
   are stored stays open, for the engineering group (§7.1).
9. **The plan check (2026-11-12) changed four things.** The person said yes to the thing and action
   lists, with four changes, under "Plan check in chat, 2026-11-12" at the foot of the request:
   a retention erase is added (`"Yes, plus a retention erase"`); depth is full for all four
   features (`"Full for all four"`); the Atlas Area is renamed (`"Rename to 'Repository'"`); and
   this part does not own the counterparty list (`"No, leave it unwritten"`), so
   `obj-lb-counterparty` keeps its not-written row and gets no folder. Every other id is unchanged.

---

## 1. Parts

Part order and folder names do not change. Only part-6's menu item and feature ids are new.

| part folder | menu area | order | feature ids |
|---|---|---|---|
| part-0-front | (no menu area) | 0 | holds every feature row |
| part-1-chat | New Chat | 1 | written, untouched (requests §10) |
| part-2-playbooks | Playbooks | 2 | written, untouched |
| part-3-templates | Templates | 3 | written in part, untouched (request §10) |
| part-4-requests | Intake | 4 | written, untouched (cited, §4.3) |
| part-5-agents | Agents | 5 | not written |
| **part-6-vault** | **Repository** (`pm:request-2026-11-12-repository.md "Replace Vault with Repository"`) | **6** | **feat.repository-list, feat.repository-add, feat.repository-details, feat.repository-download-and-delete** |
| part-7-contracts | Contracts | 7 | written in part, untouched |
| part-8-projects | Projects | 8 | not written |
| part-9-settings | Settings | 9 | written in part, untouched |

The folder keeps its fixed name `part-6-vault` (CLAUDE.md "The book's parts are fixed"). Its
Atlas Area is renamed to **Repository** (`pm:request-2026-11-12-repository.md "Rename to 'Repository'"`).
The coordinator changes `product-book.json` (`area_by_part.part-6-vault`) himself; no agent of
this run edits it. **Atlas needs a "Repository" option on its Area field before the first part-6
ticket is filed**, or `update_issues` has no option to set (§10, request 8).

### 1.1 Four features, because the part holds four jobs

| feature id | name | one-line job | depth |
|---|---|---|---|
| feat.repository-list | Find a signed document | find a signed document among all of them: filters, one level of grouping, sort, search | full (dec.2026-11-12.repository-depth) |
| feat.repository-add | Add signed documents | bring signed documents in from a computer, SharePoint, Google Drive, or a DocuSign envelope from Intake, and keep out anything not fully signed | full (dec.2026-11-12.repository-depth) |
| feat.repository-details | Read and correct one document | read one document beside its fields, correct its fields, mark it terminated | full (dec.2026-11-12.repository-depth) |
| feat.repository-download-and-delete | Download and delete | download one document or a whole group, delete a document, and erase it when its retention ends | full (dec.2026-11-12.repository-depth) |

`q.repository-depth` is **answered**: `pm:request-2026-11-12-repository.md "Full for all four"`.
Front-pages writes it once on features.md, `status: answered`, two-way, options
`full for all four | full for Add and Download-and-delete, medium for Find and Details | medium for all four`,
with `answer:` quoting that line and naming `dec.2026-11-12.repository-depth` (decided_by Hitansh
Chandra). So every part-6 action page answers every case: not allowed, not found, bad input, empty
input, two people at once, a half-done step, and a deleted linked item.

Each feature page needs `load:` and `cost:` (K86). Front-pages writes one main question each,
`q.feat-repository-add-load-and-cost` above all: bulk upload has no limit
(`pm:request-2026-11-12-repository.md "There is no limit on the number of files or the total size."`)
and every file runs OCR, a signature check, a type matcher and a field extractor.

### 1.2 Scope row ids (fixed now; action pages name them in `feature:`)

| scope row | in or out | what |
|---|---|---|
| feat.repository-list.scope.menu-item | in | the Repository item in the rail, for Legal roles only |
| feat.repository-list.scope.table | in | columns, row content, open a row, the row ⋯ menu |
| feat.repository-list.scope.count | in | "All N", which clears filters only |
| feat.repository-list.scope.filters | in | the five chips, values that exist, counts, multi-select, Clear filters |
| feat.repository-list.scope.end-date-range | in | the End date windows and the custom range calendar |
| feat.repository-list.scope.group | in | one level of grouping by Counterparty or Type, group headers, Collapse/Expand all |
| feat.repository-list.scope.search | in | search over name, counterparty and type |
| feat.repository-list.scope.sort | in | every heading sorts; default newest Created on first; blanks last |
| feat.repository-list.scope.in-process-rows | in | In process rows at the top, not openable, left out of counts and ZIPs |
| feat.repository-list.scope.same-as-intake | in | loading, scrolling, address, search timing, loading and error states (§4.3) |
| feat.repository-list.scope.empty-states | in | the two "nothing matches" states |
| feat.repository-list.scope.terminate-from-row-menu | **out** | §13 |
| feat.repository-list.scope.counterparty-parent-groups | **out** | §13 |
| feat.repository-add.scope.upload-files | in | Upload Files from the computer, one or many |
| feat.repository-add.scope.add-from-drive | in | Add from SharePoint or Google Drive, with each one's own picker |
| feat.repository-add.scope.connect | in | only sources the platform has connected are offered; the platform team connects the one company account (changed at §A) |
| feat.repository-add.scope.signed-in-clavia | in | a DocuSign envelope from an Intake request lands once every signer signed |
| feat.repository-add.scope.checks | in | signed by all, readable, accepted type |
| feat.repository-add.scope.duplicates | in | duplicates are added and numbered "Name (1)" |
| feat.repository-add.scope.progress | in | "Uploading N files", per-file lines, the six steps, the result |
| feat.repository-add.scope.extraction | in | name, counterparty, type (50%), End date, Renewal, Signed date, custom fields |
| feat.repository-add.scope.ongoing-sync | **out** | §13 |
| feat.repository-add.scope.image-scans | **out** | §13 |
| feat.repository-details.scope.layout | in | two panes, the divider, open and close, Escape |
| feat.repository-details.scope.document-fields | in | the nine Document Fields; Counterparty, Type, End date, Renewal edited by a dropdown or calendar |
| feat.repository-details.scope.status | in | Status: Terminated set or undone by any Legal role |
| feat.repository-details.scope.custom-fields | in | custom fields shown in document order; values edited |
| feat.repository-details.scope.highlight | in | a custom field highlights its source passage |
| feat.repository-details.scope.viewer | in | the signed file, read-only, exactly as it is |
| feat.repository-details.scope.switcher | in | the document switcher with its search |
| feat.repository-details.scope.change-history | **out** | §13 |
| feat.repository-details.scope.related-documents | **out** | §13 |
| feat.repository-details.scope.cancelled-renewals-detected | **out** | §13 |
| feat.repository-details.scope.field-settings-screen | **out** | §13 |
| feat.repository-details.scope.manual-renewals | **out** | §13 |
| feat.repository-details.scope.add-remove-custom-fields | **out** | §11.5 |
| feat.repository-details.scope.type-settings | **out** | types set in settings, later (§A) |
| feat.repository-download-and-delete.scope.download | in | one document, in its stored format |
| feat.repository-download-and-delete.scope.download-zip | in | a whole group as one .zip |
| feat.repository-download-and-delete.scope.delete | in | Delete with a confirm and Undo |
| feat.repository-download-and-delete.scope.erase-trace | **out** | a trace of erased documents, later (§A) |
| feat.repository-download-and-delete.scope.retention-erase | in | a document is erased when its retention ends (`pm:request-2026-11-12-repository.md "Yes, plus a retention erase"`) |

---

## 2. Things

Thing ids follow the book's newest layer, the `legal_*` objects of part-4 (`legal-request`,
`legal-document`, `legal-email`), because the Repository is a legal object read by Legal roles only.
`legal-document` is taken (a request's draft), so the Repository's record is
`legal-repository-document`. The table names are planned, not built
(`legal_repository_document`, `legal_repository_field`, `legal_repository_import`); if the
store-shape questions (§7) change a table name, the page keeps its id and adds `old_ids`.

| thing id | part folder | owner agent (wave 1 / from wave 2) | placed by rule | source |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/ | repository-thing-writer / **repository-writer** | rule 1: 19 list and details controls act on it. Split leg 1 (a person edits, downloads, deletes it) and leg 2 (custom fields and imports store its id) | pm:request-2026-11-12-repository.md "One row in the list is one signed document." |
| legal-repository-field | part-6-vault/legal-repository-field/ | repository-thing-writer / **repository-import-writer** | rule 1: 6 custom-field controls act on it. Split leg 1: a person edits one value by itself, and clicking one highlights its own source passage | pm:request-2026-11-12-repository.md "There is **no fixed list** of custom fields." |
| legal-repository-import | part-6-vault/legal-repository-import/ | repository-thing-writer / **repository-import-writer** | rule 1: the Upload menu and the two pickers start it; the In process row and the progress lines show it. Split leg 1 (shown and refused by itself: "still being imported") and leg 2 (the document it becomes keeps the link) | pm:request-2026-11-12-repository.md "Each file gets an \"In process\" row at the top of the list (7.6)." |
| legal-counterparty-name | part-6-vault/legal-counterparty-name/ | repository-thing-writer (wave 1b) / **repository-import-writer** | rule 1: the Counterparty control on the details page is the only screen that acts on it. Its own record although no other record stores its id: no record of the book can hold every name (§A.2 item 3). Added at §A | pm:request-2026-11-12-repository.md "Store names only" |
Four folders, none of them an inventory thing (the fourth, legal-counterparty-name, added at §A).

**`obj-lb-counterparty` is not this part's** (`pm:request-2026-11-12-repository.md "No, leave it unwritten"`).
It keeps its not-written row on part-0-front/features.md, unchanged, and gets no folder and no thing
page here.

**What the company-wide list is, is answered** (`pm:request-2026-11-12-repository.md "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc"`). For now it is **the counterparty names in
use**, worked out when read, not a stored record. So:
- `legal-repository-document.f.counterparty` holds the counterparty's **name** (text), never a key.
  Store it as `counterpartyName`, text, not personal: the same stored name, type and mark as
  `legal-request.f.counterparty-name`, so K62 sees one shape on two things.
- **There is no link row.** The id `legal-repository-document.l.counterparty` from this plan's
  earlier drafts is dropped: a name points at no record. No page was written with it, so it needs no
  `old_ids`. The erase's counterparty ripple row goes with it (§4.4).
- The details-page dropdown's options are one decided rule on legal-repository-document/00-about.md,
  `legal-repository-document.r.the-counterparty-list-is-the-names-in-use`, quoting that line, and
  `legal-repository-document.set-counterparty` cites it (`see`). It reads these book fields:

  | source the answer names | book field it reads | note |
  |---|---|---|
  | Repository documents | `legal-repository-document.f.counterparty` | added documents only; In process imports have no counterparty yet |
  | Intake requests | `legal-request.f.counterparty-name` (kept in step with the `name` key of `legal-request.f.counterparty`) | drafts and deleted requests: q.legal-repository-document-counterparty-names-of-deleted-records |
  | Intake section documents | **none**: `legal-document` has no counterparty field in the book | §13; a document's counterparty is today only its request's |
  | playbooks | **none**: `obj-lb-playbook` and `obj-lb-playbook-clause` have no counterparty field in the book | §13 |

  `obj-lb-request.f.counterparty` (the superseded `OBJ_lb_request`, a key) is not read: Intake reads
  and writes `legal_request` since LB-72. Said in §13, not guessed.
- A new document's counterparty is in the list as soon as the document exists. The question "does
  the add make a new entry" no longer applies.
- `set-counterparty` and the dropdown read `legal-request` too, so the page's `reads:` is
  `[legal-request]` and its `read-cap` case (K82) must be answered.

### 2.1 Shared pieces reused, not redefined

| shared piece | its id, and its home | how part-6 uses it |
|---|---|---|
| a counterparty, the company-wide list | `legal-counterparty-name` (§A.2 item 3), stored names only; `obj-lb-counterparty` keeps its not-written row and is not read | `legal-repository-document.f.counterparty` holds a name; `legal-repository-document.r.the-counterparty-list-is-the-names-in-use` offers the stored names; `legal-counterparty-name.add` keeps the list fed |
| a document type | **no shared piece any more** (§A.2 item 1): one of eight fixed values on kinds-legal-repository-type.md. `legal-template` is not linked or read |
| the DocuSign envelope | no thing: `legal-request.f.envelopes` (the request's signature requests) and `legal-document.l.signing-envelope` (to: unknown, `q.legal-document-signing-envelope-is-the-developers-call`) | `legal-repository-document.f.envelope-id`, the once-key of a Clavia-signed document, and its link `legal-repository-document.l.envelope` (to: unknown, citing the same part-4 question) |
| the Intake request it was sent from | `legal-request`, `legal-document` (part-4) | **no link by default** (§7, q.legal-repository-import-clavia-which-file). If the PM picks a link, part-4 owes ripple rows (§10, request 5) |
| DocuSign as the signing service | `dec.2026-10-30.docusign-is-the-default-signing-service`, `dec.2026-11-10.signing-moves-to-the-document-row-and-menu`, `legal-request.r.no-signing-order-and-all-signers-must-sign`, `legal-request.r.only-docusign-marks-anyone-signed` | cited by `legal-repository-import.add-signed-in-clavia`: "every signer has signed" is DocuSign's own completion |
| SharePoint and Google Drive connections | the platform's connections, not a page (`dec.2026-11-01.outlook-connection-lives-in-settings`); the per-person precedent is `screen.playbook-create-screen.add-from-sharepoint` (part-2) | outside actors (§6) and the connect dialog rows (§5) |
| who may | `dec.2026-11-01.teams-and-roles-decide-visibility`, `actor.lawyer`, `actor.legal-admin`, `actor.requester` | `legal-repository-document.c.may-use` (§2.2) |
| the stored file | `e-asset` is the platform's file record and a not-written row | `legal-repository-document.f.file`. How long it is kept is decided (7 years after expiry, §7.1); where it is stored is q.legal-repository-document-where-files-are-stored, for engineering (§7.1) |

### 2.2 Ids the thing-page writer must use (wave 2 names them before it reads the pages)

The thing writer may add ids. It must not rename these.

| id | what |
|---|---|
| legal-repository-document.f.name | the document's name; duplicates get " (1)", " (2)" |
| legal-repository-document.f.counterparty | holds the counterparty's name (stored as `counterpartyName`, text); blank when none was found |
| legal-repository-document.f.type | choice: the eight values of kinds-legal-repository-type.md; never blank (below 50% it is Other) |
| legal-repository-document.f.terminated-on | the day Terminated was set; blank when not terminated |
| legal-repository-document.f.end-date | the End date; never moved forward |
| legal-repository-document.f.renewal | choice: auto, manual, none; blank when not found (K73) |
| legal-repository-document.f.signed-date | read from the document, or from DocuSign |
| legal-repository-document.f.last-updated | a timestamp; moves to the latest timestamp on every field change, Terminated set or undone included (`pm:request-2026-11-12-repository.md "Yes, it should update to the latest timestamp"`) |
| legal-repository-document.f.created-on | when it entered the Repository; the default sort |
| legal-repository-document.f.source | choice: device-upload, sharepoint, google-drive, clavia (the kinds page, §5.3) |
| legal-repository-document.f.file, .f.file-format | the stored file; choice: pdf, doc, docx |
| legal-repository-document.f.envelope-id | the DocuSign envelope id, Clavia source only; unique |
| legal-repository-document.f.status | **worked out when read, not stored** (§0 choice 4): Terminated when terminated-on is set, else Expired by `.c.is-expired`, else Active |
| legal-repository-document.f.last-renewal | **worked out when read, not stored**: "Auto-renewed on <date>" or blank |
| legal-repository-document.s.active, .s.expired, .s.terminated | the three statuses (K70: three labels, three states) |
| legal-repository-document.c.may-use | Legal Admin, Legal Senior and Legal Junior may do everything; Non-legal roles never see the Repository (`pm:request-2026-11-12-repository.md "Non-legal Admin, Senior, Junior"`) |
| legal-repository-document.c.is-expired | End date has passed and Renewal is not Auto (and not Terminated) |
| legal-repository-document.c.is-duplicate | name, counterparty and type all equal another document's |
| legal-repository-document.c.has-no-end-date | End date blank: End date and Renewal show blank, the status is never Expired (§0 choice 3) |
| legal-repository-document.r.the-counterparty-list-is-the-names-in-use | decided: the Counterparty dropdown offers the names in use across Repository documents and Intake requests (§2); open edges: q.legal-repository-document-counterparty-names-match, q.legal-repository-document-counterparty-names-of-deleted-records, q.legal-repository-document-counterparty-names-a-person-cannot-see |
| legal-repository-document.l.envelope | → unknown, `q.legal-document-signing-envelope-is-the-developers-call` |
| legal-repository-field.f.key, .f.value, .f.kind, .f.order, .f.source-passage | the key, its value, choice: text, date (K73; decides which editor opens), its place in document order, and where in the file it was read (for the highlight) |
| legal-repository-field.l.document | → legal-repository-document; cascade on the document's delete |
| legal-repository-field.c.shown | has a value, appears once, and never repeats a Document Field |
| legal-repository-import.f.file-name, .f.source, .f.batch, .f.file, .f.envelope-id | the incoming file's name, its source (same choice), the pick it came in (a grouping key, no row: §3), the file while in process, the envelope (Clavia only) |
| legal-repository-import.f.step | choice: reading, recognising-text, checking-signatures, checking-duplicates, matching, extracting (`pm:request-2026-11-12-repository.md "The steps it moves through:"`) |
| legal-repository-import.f.reason | choice: not-signed, unreadable |
| legal-repository-import.s.in-process, .s.added, .s.not-added | In process → Added, or Not added |
| legal-repository-import.c.accepted-type | PDF, DOC or DOCX, and a single file, never a folder |
| legal-repository-import.c.signed-by-all | signed by every party that needs to sign |
| legal-repository-import.c.readable | can be opened and read |
| legal-repository-import.l.document | → legal-repository-document, set once Added. End-of-life on the document's delete: cascade (a delete is for good, and nothing of an import outlives what it fed; §7.1) |
| legal-repository-document.c.past-retention | 7 years have passed since the document expired; what "expired" means for one that never expires is q.legal-repository-document-retention-when-it-never-expires |
| legal-repository-import.l.started-by | → n/a: a platform user, not a record of this app |

### 2.3 Links from other parts into these things

None today: no page of another part stores a Repository id. So no end-of-life ripple row is owed by
a part-6 action to another part's link, and part-6's two end-of-life actions (delete and the
retention erase) owe ripple rows only to `legal-repository-field.l.document` and
`legal-repository-import.l.document`, plus the rows §4.4 plans for the erase.

---

## 3. Things that became fields

| name | held in | reason |
|---|---|---|
| status (Active, Expired, Terminated) | legal-repository-document.f.status, worked out | states of the document; Terminated is the only stored part (`.f.terminated-on`). No kinds page: no status value calls an action of its own |
| last renewal | legal-repository-document.f.last-renewal, worked out | §0 choice 4 |
| renewal values (Auto, Manual, None) | choice field `.f.renewal` (K73) | they call no action |
| an upload batch ("Uploading N files") | legal-repository-import.f.batch | a person does not act on a batch by itself (no cancel, no retry), and it has no row: it is the key the imports of one pick share, as a section is the name its clauses share (part-2 precedent) |
| an import step, a not-added reason | choice fields `.f.step`, `.f.reason` | they call no action; the steps are the progress lines' words |
| a custom field's kind (text, date) | choice field `legal-repository-field.f.kind` | it picks the editor, and calls no action |
| the type match's confidence | nothing: not stored by default | used once, at the add, against 50%; open edge question q.legal-repository-document-keeps-the-confidence (§7) |
| the highlight in the viewer | nothing: screen state | "stays until another custom field is clicked or the page is left"; one decided rule on legal-repository-field/00-about.md |
| the split of the two panes | nothing: screen state | the divider; one decided rule on legal-repository-document/00-about.md |
| the list's filters, search, grouping, sort, collapsed groups | nothing: the page address and screen state | as Intake (`legal-request.r.the-intake-list-loads-in-three-reads`); rules on legal-repository-document/00-about.md |
| a delete waiting out Undo | nothing: browser memory | one rule on legal-repository-document/delete.md: the delete is sent when the message leaves the screen, and from then the document is gone for good (decided, §7.1) |
| a file that was not added | nothing: not kept at all | only its line in the upload progress says it was not added and why (decided, §7.1) |
| the SharePoint and Google Drive connections | nothing: the platform's | §0 choice 7 |

---

## 4. Actions per owner

**16 action pages, all `ours: no-code-yet`, none in the inventory.** 16 is not more than 20, so the
size rule does not split the part. It still has two action writers, because one owner holds whole
folders only and two writers finish wave 2 sooner.

| owner agent | action ids |
|---|---|
| **repository-writer** (folder legal-repository-document/; 10 pages) | legal-repository-document.add, legal-repository-document.set-counterparty, legal-repository-document.set-type, legal-repository-document.set-terminated, legal-repository-document.set-end-date, legal-repository-document.set-renewal, legal-repository-document.download, legal-repository-document.download-group, legal-repository-document.delete, legal-repository-document.erase-after-retention |
| **repository-import-writer** (folders legal-repository-import/, legal-repository-field/, legal-counterparty-name/; 6 pages) | legal-repository-import.add-from-device, legal-repository-import.add-from-connection, legal-repository-import.add-signed-in-clavia, legal-repository-import.check, legal-repository-field.edit, legal-counterparty-name.add |

### 4.1 Every page: verb, start, writes, home

K13 counts a start only from a screens-page action cell, a kinds "calls actions" cell, an actors
"starts actions" cell, or `started_by`. So each start below must also appear in that place (§5,
§5.3, §6). K12: no two pages of one verb share a `started_from`; none here do.

| action id | verb | started_from (or started_by) | what it writes | feature (home) | who_may |
|---|---|---|---|---|---|
| legal-repository-import.add-from-device | create | screen.repository-upload-menu.upload-files | one import per chosen file, In process, one batch | feat.repository-add.scope.upload-files | actor.lawyer, actor.legal-admin |
| legal-repository-import.add-from-connection | create | screen.repository-sharepoint-picker.confirm, screen.repository-google-drive-picker.confirm | one import per accepted file picked, a folder opened into its files; the file is copied in | feat.repository-add.scope.add-from-drive | actor.lawyer, actor.legal-admin |
| legal-repository-import.add-signed-in-clavia | create | actor.docusign-connect (actors.md "starts actions") | one import per completed envelope, **exactly once** per envelope | feat.repository-add.scope.signed-in-clavia | actor.docusign-connect |
| legal-repository-import.check | domain | started_by: legal-repository-import.add-from-device, .add-from-connection, .add-signed-in-clavia | the import's step, state and reason; on a pass it starts the add | feat.repository-add.scope.checks | n/a: started by the adds; the person who started them |
| legal-repository-document.add | create | started_by: legal-repository-import.check | the document (name with duplicate number, source, file, extracted fields, Created on, Last updated), its custom field rows, and the import's link | feat.repository-add.scope.extraction | n/a: started by the check |
| legal-repository-document.set-counterparty | update | screen.repository-details.counterparty-option | `.f.counterparty`, `.f.last-updated` | feat.repository-details.scope.document-fields | actor.lawyer, actor.legal-admin |
| legal-repository-document.set-type | update | screen.repository-details.type-option | `.f.type`, `.f.last-updated` | feat.repository-details.scope.document-fields | actor.lawyer, actor.legal-admin |
| legal-repository-document.set-terminated | update | screen.repository-details.status-option | `.f.terminated-on` set to today, or cleared (undo), `.f.last-updated` | feat.repository-details.scope.status | actor.lawyer, actor.legal-admin |
| legal-repository-document.set-end-date | update | screen.repository-details.end-date-day | `.f.end-date`, `.f.last-updated` (status may change) | feat.repository-details.scope.document-fields | actor.lawyer, actor.legal-admin |
| legal-repository-document.set-renewal | update | screen.repository-details.renewal-option | `.f.renewal`, `.f.last-updated` (status may change) | feat.repository-details.scope.document-fields | actor.lawyer, actor.legal-admin |
| legal-repository-field.edit | update | screen.repository-details.custom-text-save, screen.repository-details.custom-text-input, screen.repository-details.custom-date-day, screen.repository-details.custom-date-today | `legal-repository-field.f.value`, and the document's `.f.last-updated` | feat.repository-details.scope.custom-fields | actor.lawyer, actor.legal-admin |
| legal-repository-document.download | domain | screen.repository-list.row-download, screen.repository-details.download | nothing; returns the stored file in its stored format | feat.repository-download-and-delete.scope.download | actor.lawyer, actor.legal-admin |
| legal-repository-document.download-group | domain | screen.repository-list.group-download-zip | nothing; returns one .zip of the group's added documents | feat.repository-download-and-delete.scope.download-zip | actor.lawyer, actor.legal-admin |
| legal-repository-document.delete | delete | screen.repository-delete-dialog.delete | the document for good once Undo is off screen, cascading its custom fields, its import and its stored file | feat.repository-download-and-delete.scope.delete | actor.lawyer, actor.legal-admin |
| legal-repository-document.erase-after-retention | delete | timer.repository-retention (actors.md "starts actions"; `started_from: [timer.repository-retention]`) | the document whose retention has ended, cascading its custom fields, its import and its stored file (§4.4) | feat.repository-download-and-delete.scope.retention-erase | timer.repository-retention |
| legal-counterparty-name.add | create | started_by: legal-repository-document.add, legal-repository-document.set-counterparty, legal-request.legal-intake-update-draft, legal-activity.legal-intake-update-field, legal-intake-settings.legal-intake-create-request | one `legal-counterparty-name` row, only when no approximate match is there (`see legal-repository-document.c.names-match`); never a blank name | feat.repository-details.scope.document-fields | n/a: started by the five actions |

**Two writes each:** `legal-repository-document.add` (document + fields + import link),
`legal-repository-field.edit` (field + document's Last updated), and `legal-repository-import.check`
(import, then the add) write more than one thing, so `part-done` and `call-fails` are required
(K26). Every `.set-*` page writes its field and Last updated on one record: one thing. Delete and
erase-after-retention each remove rows of three things (document, fields, import) and a stored
file, so they need `part-done` and `call-fails` too. K12: they share the verb `delete` and no start.

**Outside calls:** add-from-connection (Microsoft's or Google's picker and file copy),
add-signed-in-clavia (DocuSign), check (OCR, the signature check, the type matcher, the field
extractor) answer `outside`, so `outside-value` (K91) and a non-n/a `same-time` (K26) are required.
add-signed-in-clavia's `same-time` is the request's exactly-once rule
(`pm:request-2026-11-12-repository.md "Each signed DocuSign envelope is added exactly once."`).

**Keep each page under 10 main rules (R39).** Always-true rules (never guess; blank when not found;
one key once; document order; no field repeats a Document Field; dates "D Mon YYYY"; only signed
documents) live once on the thing pages. Action pages say `see <id>`.

### 4.2 What is not a separate action, and why

| request item | where it goes | why |
|---|---|---|
| open a document (row click, Enter, View details) | screens rows `no action: opens screen.repository-details` | writes nothing |
| the highlight of a custom field | screens row `no action: view only`; rule on legal-repository-field/00-about.md | writes nothing |
| filters, All N, Clear filters, Group, Collapse/Expand all, search, sort, End date calendar | screens rows `no action:`; rules on legal-repository-document/00-about.md | reads, no write; the book has no `verb: read` page (part-2 §0 choice 5) |
| the document switcher | screens rows `no action:`; rule on legal-repository-document/00-about.md | a read |
| Undo on "<name> deleted." | screen.repository-toast.undo, `no action: keeps the document; the delete is never sent` | decided: gone for good once Undo is off screen (§7.1), so there is no restore action |
| picking the current value in a dropdown; Escape; Cancel | screens rows `no action:` | changes nothing |
| connect SharePoint or Google Drive | nowhere in the app | the platform team connects the one company account (§A.2 item 2) |
| the type matcher, the field extractor, OCR, the signature check | outside actors called inside legal-repository-import.check | programs, not actions |
| Status Expired, Last renewal | worked out when read (§0 choice 4) | nothing writes them, and no timer |
| the old Vault (create a vault, add files, Ask Clavia, delete a vault) | a `prd-work/findings.md` row (§14) | code to remove, not book pages |

### 4.3 "Same as Intake": the `see` map

The request says the list behaves as Intake's (`pm:request-2026-11-12-repository.md "The list behaves the same as the Intake list in the app"`).
The Repository rule states the Repository's own case and cites these Intake rows. It never copies
their sentences (K42).

| Repository behaviour | request § | cite |
|---|---|---|
| loading, the address keeps filters and search, top on a link, top again on Clear filters | §9 | `see legal-request.r.the-intake-list-loads-in-three-reads`, `legal-request.x.a-shared-link-opens-the-same-list` |
| counts beside each filter value, a one-row server read, last number kept | §6.2 | `see legal-request.r.the-intake-list-counts-what-the-server-counts`, `feat.intake-list.scope.option-counts` |
| loads as you scroll, 25 a read, next batch ahead | §9 | `see feat.intake-list.scope.paging`, `screen.intake-list.list-end` |
| search after a pause in typing | §6.11, §9 | `see feat.intake-list.scope.search`, `screen.intake-list.search` |
| a heading sort re-reads from the first batch, rows kept until the new ones come | §7.2, §9 | `see screen.intake-list.column-sort` |
| chip opens a menu, tick applies at once, "Status: Active", "+N", Clear filters | §6.2 | `see screen.intake-list.filter-status`, `screen.intake-list.filter-option-tick`, `screen.intake-list.clear-filters` |
| a failed first read, a failed later batch with Retry, a failed count | §9 | `see screen.intake-list.k.piece-fails` |
| upload progress | §10.5 | nearest: `legal-request.r.every-wait-shows-the-working-card`, `legal-document.add.r.an-upload-shows-the-working-card`. Intake has no multi-file progress: q.legal-repository-import-progress-shape (§7) |
| messages: same component, position, timing | §12.4 | no Intake row exists; the new `conv.messages` (§5.2) |
| keyboard on the list | §9 | no Intake row exists (screen.intake-list has no `keyboard` case); the Repository writes its own (§13) |

**Where the Repository differs from Intake on purpose (writers say so, quoting the request):**
every chip is multi-select, End date included (`pm:request-2026-11-12-repository.md "**Every chip is multi-select**, End date included."`),
while Intake's Due takes one window at a time because its read can only AND its filters. Repository
menus list **only values that exist** in documents, while Intake's are closed lists. These are
engineering facts for the read, not questions: the request is plain. A findings row (§14) asks
engineering to confirm the read can OR within a chip.

### 4.4 The retention erase (added at the plan check)

`legal-repository-document.erase-after-retention`, `ours: no-code-yet`, verb `delete`, owner
**repository-writer**, `started_from: [timer.repository-retention]`, `who_may: [timer.repository-retention]`,
`reads: [legal-repository-field, legal-repository-import]`. It is the person's own ask
(`pm:request-2026-11-12-repository.md "Yes, plus a retention erase"`) and carries out the decided
keep rule (`pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)"`).

**Its rules are `unknown`**, each naming both open questions in its `questions:`, and both
questions list those rule ids in `blocks:`:
q.legal-repository-document-retention-when-it-never-expires (when the 7 years start) and
q.legal-repository-document-where-files-are-stored (what erasing the file means depends on where it
is). Rules the writer plans, all `unknown`:

| rule id | what it will say once answered | also blocked by |
|---|---|---|
| legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | when the timer runs, every document for which `legal-repository-document.c.past-retention` holds is erased: the row, its custom fields, its import and its stored file | — |
| legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | a document that stopped being past retention before the run (Renewal set to Auto, End date moved, Terminated undone) is not erased; the condition is read at the run, never remembered | — |
| legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves | **decided** (§A.2 item 4): nothing records that the document existed | — |
| legal-repository-document.erase-after-retention.r.how-often-it-runs | how often the timer runs | q.legal-repository-document-erase-how-often (only this one; not the storage question) |

**Ripple rows (K54 asks one per link into the thing; the other two are what the brief named):**

| ripple row | answer | why |
|---|---|---|
| legal-repository-document.erase-after-retention~legal-repository-field.l.document | cascade, `unknown` until the two questions are answered | the same answer as the delete's row; K53 matches the link row's end-of-life word, so the link row's cell names both the delete and the erase |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | cascade, `unknown` the same way | nothing of an import outlives what it fed (the decided delete) |
| legal-repository-document.erase-after-retention~legal-repository-document.l.type | keep, `unknown` with the same two questions | the template is part-3's and is untouched; no answer says so, so it is recommended, not decided |

**People part way through and other cases** (K26, K77), all `unknown` with the two questions:
- a **download or group ZIP already in flight** when the erase runs: recommended, a download that
  has started finishes; one not started is refused with the not-found answer. Written as the
  `same-time` case and an example, since a download writes nothing and has no state to name.
- a person has the **details page open**, or is **editing a field**, at the erase: the screen's
  `deleted-link` and `changed-while-open` cases, citing `conv.deleted-link.r.a-deleted-link-reads-as-deleted`.
- a person **deletes** the same document at the same moment: one wins, the other finds nothing.
- the **counterparty name** of an erased document: there is no link to ripple. Whether the name
  leaves the dropdown follows q.legal-repository-document-counterparty-names-of-deleted-records.
- a **Clavia-signed** document: whether its envelope id is still remembered after the erase follows
  q.legal-repository-import-clavia-after-delete.
- **half-done** (`part-done`, `call-fails`): the row is gone and the file is not, or the reverse;
  recommended, the next run finishes it.

**History row.** None: `writes_history: []`, decided (§A.2 item 4). No history kinds page.

---

## 5. The screens page and its control ids

`prd/screens/part-6-vault.md`, owned by **repository-import-writer** alone (wave 3). It is the one
home of every part-6 control id. Action pages name the id and stop. Every control is `ours:` in its
`where` cell (no code, no frame); its source quotes the request line that names it.

**Do not redefine** part-1's `screen.vault-page.ask-clavia` and `screen.vault-file.ask-clavia`
(defined on prd/screens/part-1-chat.md as `other part: part-6-vault`). They belong to the old Vault
(§10, request 2).

### 5.1 The ids, by screen (target about 75; the writer reports the exact count)

| screen id | where | control ids (suffixes) | action cell notes |
|---|---|---|---|
| screen.repository-list | the Repository item in the nav rail; route by q.legal-repository-route-and-rail-place; Legal roles only | upload, all, filter-counterparty, filter-type, filter-status, filter-end-date, filter-source, filter-option-tick, filter-end-date-custom, clear-filters, group, group-counterparty, group-type, group-remove, collapse-all, search, column-sort, list-end, row-open, row-more, row-view-details, row-download, row-delete, group-header, group-more, group-download-zip, empty-clear-filters | row-download → legal-repository-document.download; group-download-zip → legal-repository-document.download-group; row-delete → `no action: opens screen.repository-delete-dialog`; row-open on an In process row → `no action:` with "<name> is still being imported. Details open when the import finishes."; every other row `no action:` |
| screen.repository-upload-menu | under Upload | upload-files, sharepoint, google-drive | upload-files → legal-repository-import.add-from-device (it opens the computer's own chooser; the files chosen start it); sharepoint, google-drive → `no action: opens that source's own picker on the company account`; each is shown only while the platform has that source connected (§A.2 item 2) |
| screen.repository-sharepoint-picker | Microsoft's own picker, an outside screen | confirm, cancel | confirm → legal-repository-import.add-from-connection |
| screen.repository-google-drive-picker | Google's own picker, an outside screen | confirm, cancel | confirm → legal-repository-import.add-from-connection |
| screen.repository-end-date-calendar | inside the End date chip's menu, after Custom range… | prev-month, next-month, day, back, apply | `no action:` all (a filter) |
| screen.repository-upload-progress | where Intake shows progress (q.legal-repository-import-progress-shape) | close | `no action:` (a view; whether it may close while running is in that question) |
| screen.repository-delete-dialog | over the list | delete, cancel | delete → legal-repository-document.delete |
| screen.repository-toast | the app's one message area (conv.messages) | undo | `no action: keeps the document; the delete is never sent` (§4.2) |
| screen.repository-details | in place of the list; the rail stays | back, close, escape (`event: auto`), divider, counterparty, counterparty-option, type, type-option, status, status-option, end-date, end-date-day, end-date-prev-month, end-date-next-month, renewal, renewal-option, custom-field, custom-text, custom-text-input, custom-text-save, custom-text-cancel, custom-date, custom-date-day, custom-date-today, custom-date-prev-month, custom-date-next-month, switcher, switcher-search, switcher-item, download, document | counterparty-option → .set-counterparty; type-option → .set-type; status-option → .set-terminated; end-date-day → .set-end-date; renewal-option → .set-renewal; custom-text-input, custom-text-save, custom-date-day, custom-date-today → legal-repository-field.edit; download → legal-repository-document.download; the rest `no action:` (custom-field: `no action: view only`, the highlight) |

**Screen cases** for each screen: K72 (`figures`, `before-first-answer`, `loads-in-pieces`, and when
that is answered `direct-link`, `filter-cleared`, `partly-loaded`, `piece-fails`), K87
`how-records-open`, K83 `speed`, K92 `keyboard`. The list's cases name the Repository rules on
legal-repository-document/00-about.md, which in turn `see` the Intake rows (§4.3). The keyboard rule
is the Repository's own: row Enter, group header Enter/Space/←/→, Escape on a chip menu, Escape
clears search, Escape on details closes the open menu first, the divider's ←/→/Home/End.

### 5.2 One new conventions page

`prd/conventions/messages.md`, id `conv.messages`, owner **repository-import-writer**.
Rule `conv.messages.r.every-message-uses-the-one-message-area`: every short message after an action
appears through the app's one message area, one component, one position, one timing. It may be
`today`: the app mounts one Toaster for every screen (`fe:main.tsx "<Toaster />"`), and Intake
calls it (`fe:clavia/intake/IntakeListScreen.tsx "import { toast } from 'sonner'"`). The writer
quotes the position and timing from `app/src/components/ui/sonner.tsx`, or makes them a question
if the file does not set them. This is a conventions page, not a part-6 page, so its `today` rule
does not break §0 choice 2. The Repository's message table (§12.4) becomes screen-text rows citing
it. Parts 1, 2 and 4 may cite it later; that is not this run's (§10, request 6).

### 5.3 Kinds list

| list | part folder | owner agent | held in field |
|---|---|---|---|
| kinds-legal-repository-source.md | part-6-vault | repository-writer (wave 3) | legal-repository-document.f.source (and legal-repository-import.f.source). `kind.legal-repository-source.device-upload` → legal-repository-import.add-from-device; `.sharepoint` → legal-repository-import.add-from-connection; `.google-drive` → legal-repository-import.add-from-connection; `.clavia` → legal-repository-import.add-signed-in-clavia. Labels: Device upload, SharePoint, Google Drive, Clavia (`pm:request-2026-11-12-repository.md "**Device upload** — uploaded from a computer."`) |
| kinds-legal-repository-type.md | part-6-vault | repository-writer (wave 3) | legal-repository-document.f.type. Eight kinds, `kind.legal-repository-type.mutual-nda`, `.one-way-nda`, `.msa`, `.dpa`, `.sow`, `.order-form`, `.notice-of-non-renewal`, `.other`; each `calls actions`: `n/a: a stored value calls nothing` (§A.2 item 1) |

No other kinds page (§3); no history kinds page (§A.2 item 4).

---

## 6. Actors

| actor id | type | from | starts actions (actors.md column) |
|---|---|---|---|
| actor.lawyer | role | existing. Legal Senior and Legal Junior: everything in the Repository | n/a: from screens |
| actor.legal-admin | role | existing. Legal Admin: everything in the Repository | n/a: from screens |
| actor.requester | person | existing. Non-legal Admin, Senior, Junior: do not see the Repository at all. front-pages adds one sentence | n/a |
| actor.link-guesser | attacker | existing. One sentence: a Non-legal person typing the Repository's address, or a crafted read; answered by q.legal-repository-document-reads-are-gated | n/a |
| **actor.docusign-connect** | outside | **new.** DocuSign's completion event once every signer signed; may arrive twice or be retried. Today the hook is `Legal Intake \| DocuSign Event \| everyone signed` (`6aeb754d03b6cd105ecc1f74`, v1), which calls `Legal Intake \| DocuSign Event` (`6aeb73e2056184234463c9aa`, v4) | legal-repository-import.add-signed-in-clavia |
| **actor.signature-check** | program | **new.** Confirms every party that needs to sign has signed: e-signature evidence, OCR, and AI reading text and images | n/a: called inside legal-repository-import.check |
| **actor.ocr** | program | **new.** "Recognising text in scans" | n/a: called inside legal-repository-import.check |
| **actor.type-matcher** | agent | **new.** Matches a document to the closest type, with a confidence; sets it at 50% or more | n/a: called inside legal-repository-import.check |
| **actor.field-extractor** | agent | **new.** Reads counterparty, End date, Renewal, Signed date and the custom fields; leaves a field blank when the document does not support it | n/a: called inside legal-repository-import.check |
| **actor.sharepoint-picker** | outside | **new.** Microsoft's own file picker | n/a: its confirm is screen.repository-sharepoint-picker.confirm |
| **actor.google-drive-picker** | outside | **new.** Google's own file picker | n/a: its confirm is screen.repository-google-drive-picker.confirm |
| **timer.repository-retention** | timer | **new, added at the plan check.** Finds documents whose retention has ended and erases them (`pm:request-2026-11-12-repository.md "Yes, plus a retention erase"`). How often it runs is in q.legal-repository-document-erase-leaves-a-trace | legal-repository-document.erase-after-retention |

**One timer, and only one.** Status and Last renewal are worked out when read (§0 choice 4), so no
timer sets them. Nothing of a file not added is kept, so no clean-up timer. The one timer is
`timer.repository-retention`, which starts the retention erase (§4.4); front-pages defines its
actors.md row, type `timer`, with that action in "starts actions" (K13, K44).
Admin, Senior and Junior are not mapped onto stored roles (`dec.2026-11-01.teams-and-roles-decide-visibility`).

---

## 7. Questions and decisions

Question ids start with the thing id (SKILL.md id rule 6). `who:` is `[product]` unless marked.
Every one-way door has `recommended:` and default `wait` (K49). Level is `main` unless marked edge;
law or privacy is always `main` (K79).

### 7.1 The gaps the brief named

**Answered in chat on 2026-11-12 by Hitansh Chandra, for the PM team** (the last row from "Plan check in chat"). Each is a `decided` rule
under `dec.2026-10-27.pm-is-the-reference`, quoting the line from "More answers in chat,
2026-11-12" at the foot of the request (K47 reads `who: Hitansh Chandra` from its front matter).
Each question block is still written once, `status: answered`, with `answer:` quoting the same line,
so a reader sees what was asked. A one-way door also gets its own decision page (§7.3).

| id (answered) | home page | door | the rule, in plain words | quote (`pm:request-2026-11-12-repository.md "<words>"`) |
|---|---|---|---|---|
| q.legal-repository-document-delete-is-for-good | legal-repository-document/delete.md | **one-way** (deleting data), decided by a person | the delete is sent when the "<name> deleted." message leaves the screen; from then the document, its custom fields, its import and its stored file are gone for good. Undo works only while the message shows | "Is a deleted document gone for good once the Undo message disappears? \"Yes\"" (writers may quote the shorter `Undo message disappears? "Yes"`) |
| q.legal-repository-import-device-signature-evidence | legal-repository-import/check.md | **one-way** (law), decided by a person | a file with neither e-signature evidence nor signatures does not pass the signature check and is not added. A file passes on e-signature evidence, or on signatures found for every party that must sign (the request's own §10.4 means: OCR and AI reading filled signature blocks) | "It wont pass and wont get uploaded" and "without e-signatures or signatures we wont allow the to sit in Repository, and so no override option appears" |
| q.legal-repository-import-false-not-signed-override | legal-repository-import/check.md | **one-way** (law, permissions), decided by a person | there is no override: nobody may add a file the check refused; no control offers it | "and so no override option appears" |
| q.legal-repository-import-what-a-failed-file-keeps | legal-repository-import/00-about.md | **one-way** (privacy), decided by a person | nothing is kept of a file not added: not the file, not a log row. Only the upload progress shows which files were not added and why, and only while it shows | "Nothing, we just show in eveidence, that x,y,z files were not uploaeded veciase not signed etc" |
| q.legal-repository-document-terminated-can-be-undone | legal-repository-document/set-terminated.md | **one-way** (law, history), decided by a person | Terminated can be undone; setting it or undoing it moves Last updated to the latest timestamp. Nothing else records the earlier termination in this version (change history is §13) | "Yes, it should update to the latest timestamp" |
| q.obj-lb-counterparty-is-the-company-wide-list (id kept from the earlier draft; home legal-repository-document/00-about.md) | legal-repository-document/00-about.md | **one-way** (stored data), decided by a person | the company-wide list is, for now, the counterparty names in use across Repository documents and Intake requests, worked out when read; not a stored record, not `OBJ_lb_counterparty`. A new document's name is in it as soon as the document exists | "For now make the list with the Counterparty names present across documents in Repository, playbook and Intake section documents, requests etc" |
| q.legal-repository-document-how-long-files-are-kept | legal-repository-document/00-about.md (its keep and erase rule) | **one-way** (law, privacy), decided by a person | a document and its file are kept 7 years after the document expires. **Note, not a question:** the person says this is "for now" and may change or become a setting; the writer says so in one sentence beside the rule | "lets keep it 7 years long after expiry for now (might change later or can be configurable)" |

The old id `q.legal-repository-document-terminated-undo-leaves-no-trace` and
`q.legal-repository-document-file-store-and-keep` from this plan's first draft are **not** used: no
page was written with them, so they need no `old_ids`.

**Still open from the brief's gaps, and two new ones the answers raise:**

| id | home page | door | ask | options | recommended |
|---|---|---|---|---|---|
| q.legal-repository-document-where-files-are-stored | legal-repository-document/00-about.md; `blocks` every rule of legal-repository-document.erase-after-retention and its ripple rows (§4.4) | **one-way** (stored data, privacy), `who: [engineering]`, default `wait` | Where are the Repository's files stored? The person handed this to the dev team (`pm:request-2026-11-12-repository.md "Where - ask dev team"`) | the platform's file storage, one file per document, erased with it \| the company's SharePoint library, as the editor file is (`dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder`) \| an object store of our own | **the platform's file storage**: copied-in files must not change when SharePoint does (`pm:request-2026-11-12-repository.md "Later changes in SharePoint or Google Drive do not reach the Repository."`), and it is erased with the document |
| q.legal-repository-document-retention-when-it-never-expires | legal-repository-document/00-about.md; `blocks` every rule of legal-repository-document.erase-after-retention and its ripple rows (§4.4) | **one-way** (law, deleting data), `who: [product]`, default `wait` | "7 years after expiry" needs a start for a document that never expires: Renewal Auto, no End date, or Terminated. When does its 7 years start? | Terminated: 7 years after the termination date; Auto renewal or no End date: kept while it stays Active, and the 7 years start only once it expires or is terminated \| for all three, 7 years after Created on \| for all three, kept until a person deletes it | **the first**: it keeps the person's words ("after expiry") and treats a termination as the document's end, while nothing that is still in force is ever erased |
| q.legal-repository-import-connection-folder-failures | legal-repository-import/add-from-connection.md | two-way, edge | A folder picked in SharePoint or Google Drive: what do its files that fail show in progress? | one line per accepted-type file, with Not added and the reason; files of other types and folders are counted in one line "N skipped: not PDF, DOC or DOCX" \| one line per file, any type \| other types skipped with no line | **the first** |
| q.legal-repository-document-switcher-lists-in-process | legal-repository-document/00-about.md | two-way, edge | Does the details-page switcher list In process documents? | no, only added documents \| yes, greyed, saying still being imported | **no** |

### 7.2 Gaps this plan adds

| id | home page | door | ask | recommended |
|---|---|---|---|---|
| q.legal-repository-document-counterparty-names-match | legal-repository-document/00-about.md | two-way, edge | Names that differ only by case or punctuation ("Acme Corp" and "ACME Corp."): one entry or two? | one entry: they are treated as the same, and the list shows the spelling used most |
| q.legal-repository-document-counterparty-names-of-deleted-records | legal-repository-document/00-about.md | two-way, edge | A name used only by a deleted (or erased) document or request: does it drop out of the list? | yes |
| q.legal-repository-document-counterparty-names-a-person-cannot-see | legal-repository-document/00-about.md | two-way | The list reads every Intake request's counterparty name, while a Legal Junior sees only their own requests (`dec.2026-11-01.teams-and-roles-decide-visibility`). Does a person's list hold names from requests they cannot open? | yes: a company name is not personal data, and every Legal role uses the Repository alike; the list shows names only, never which request uses one |
| q.legal-repository-document-type-is-a-template | legal-repository-document/00-about.md | **one-way** (stored data) | What is a type: one template (its key, its title as the label), a new "document type" value several templates share, or the template's kind (agreement, addendum, order form, letter)? | one template: the document stores its key and shows its title |
| q.legal-repository-import-is-its-own-record | legal-repository-import/00-about.md | **one-way** (stored data; `who: [engineering]`) | Is an incoming file its own record until it passes, or a document in an "in process" state? | its own record (§0 choice 5) |
| q.legal-repository-field-is-its-own-row | legal-repository-field/00-about.md | **one-way** (stored data; `who: [engineering]`) | Custom fields: one row each, or a list inside the document row? | one row each (the later per-type settings screen picks fields by key across documents) |
| q.legal-repository-import-whose-connection | legal-repository-import/add-from-connection.md | **one-way** (permissions, privacy) | The request says both "the company's SharePoint connection" and "asking the person to connect". Whose connection is it? | the person's own, as Add from SharePoint in Playbooks (`screen.playbook-create-screen.add-from-sharepoint`); the picker shows what they can open |
| q.legal-repository-document-reads-are-gated | legal-repository-document/00-about.md | **one-way** (permissions; `who: [engineering]`) | How is "Legal roles only" enforced at the server? | as `dec.2026-11-01.reads-go-through-gated-automations` option 1: every read and write through a gated automation, then the objects are taken off Non-legal roles |
| q.legal-repository-import-clavia-which-file | legal-repository-import/add-signed-in-clavia.md | **one-way** (stored data) | An envelope with two documents: one repository document each, or one for the envelope? Which file (DocuSign's signed copy, with or without the certificate)? Is the request kept as a link? | one repository document per document in the envelope, DocuSign's signed copy without the certificate, named as the request's document; the once-key is the envelope and document id; no link to the request |
| q.legal-repository-import-clavia-skips-the-checks | legal-repository-import/check.md | two-way | A Clavia-signed document: does it run the signature check? The request lists only uploads, SharePoint and Google Drive for 10.4 | it skips the signature check (DocuSign's completion is the proof); readable and duplicates still apply |
| q.legal-repository-import-clavia-after-delete | legal-repository-import/add-signed-in-clavia.md | two-way, edge | A Clavia-signed document was deleted, then DocuSign retries the event: is it added again? | no: only the envelope id is remembered as added (an id, no personal data and no file), so a retry finds it; everything else is gone for good, as decided |
| q.legal-repository-document-name-from-file-or-title | legal-repository-document/add.md | two-way | Name is "The file name, or the title read from the document". Which, when? | the file name without its extension; a Clavia document takes its request document's name |
| q.legal-repository-import-progress-shape | legal-repository-import/00-about.md | two-way | Intake shows one working card per wait; the request wants "Uploading N files" with a line per file. What shape, may it close while running, and does it come back after leaving the page? | one working card for the batch, its six steps, one line per file under it; Close hides it, the imports go on; the In process rows stay |
| q.legal-repository-import-leaving-mid-upload | legal-repository-import/add-from-device.md | two-way, edge | The person leaves while files are still being sent | files already sent go on; the browser warns before leaving; files not sent are dropped |
| q.legal-repository-import-a-step-fails | legal-repository-import/check.md | two-way, edge | A step fails or never answers | Not added with "Could not be read" after the system retries once |
| q.legal-repository-import-in-process-rows-under-filters-and-groups | legal-repository-import/00-about.md | two-way, edge | Where do In process rows go while a filter, a search or grouping is on, and does every Legal user see them or only the uploader? | every Legal user; at the top only while no filter or search is on; in no group |
| q.legal-repository-document-duplicates-in-one-batch | legal-repository-document/add.md | two-way, edge | Two duplicates in one batch: which gets "(1)"? | the one that finishes first is "Name", the next "Name (1)" |
| q.legal-repository-document-expiry-moves-last-updated | legal-repository-document/00-about.md | two-way, edge | Does a document becoming Expired, or auto-renewing, move Last updated? | no: they are worked out when read and change no stored field |
| q.legal-repository-document-expired-on-the-end-date | legal-repository-document/00-about.md | two-way, edge | On the End date itself, is it still Active? | yes: Expired from the day after |
| q.legal-repository-document-last-renewal-after-many-terms | legal-repository-document/00-about.md | two-way, edge | "Auto-renewed on <date>" after several roll-overs: which date? | the End date, the only roll-over the document states |
| q.legal-repository-document-today-whose-clock | legal-repository-document/00-about.md | two-way, edge | "Today" for the End date windows: whose date? | the person's own date in their browser |
| q.legal-repository-document-keeps-the-confidence | legal-repository-document/add.md | two-way, edge | Is the type matcher's confidence stored? | no |
| q.legal-repository-field-today-link-saves | legal-repository-field/edit.md | two-way, edge | Does the calendar's "Today" link pick and save today, or only move to this month? | picks and saves today, as picking a day does |
| q.legal-repository-document-group-zip-follows-filters | legal-repository-document/download-group.md | two-way, edge (K26 scope) | Download ZIP: the group's documents shown now (filters and search on), or every document of that group? | the ones shown now, without In process ones |
| q.legal-repository-document-switcher-read-cap | legal-repository-document/00-about.md | two-way, edge (K82) | The switcher lists "every" document: how much does it read? | 25 at a time as it scrolls, its search on the server |
| q.legal-repository-route-and-rail-place | legal-repository-document/00-about.md | two-way | Route, old Vault links, rail place | `/repository`; `/vault` and `/vault/:id` open the Repository list; the item sits after Intake, where Vault was in the order |
| q.legal-repository-no-ask-clavia | legal-repository-document/00-about.md | two-way | Vault offered Ask Clavia on a vault and on a file. The Repository request has none. Does it go? | it goes; part-1's two vault controls go with the Vault (§10, request 2) |
| q.legal-repository-document-erase-leaves-a-trace | legal-repository-document/erase-after-retention.md | **one-way** (law, history, privacy), default `wait` | When the retention erase removes a document, what record says it happened, and how often does the timer run? | one history row of ids only (the document's id and the erase date; no name, counterparty or file), its store the developers' call; the timer runs once a day |
| q.legal-repository-document-two-people-at-once | legal-repository-document/00-about.md | two-way, edge | Two Legal users change one document at once | as `dec.2026-10-29.a-stale-write-is-refused`: the second save is refused and the page reads the document again |

### 7.3 Decision pages (front-pages, wave 3; ids fixed now)

| decision id | door | decided_by | carries |
|---|---|---|---|
| dec.2026-11-12.repository-replaces-vault | two-way (the Vault stores nothing; seed data in the browser) | Hitansh Chandra | `pm:request-2026-11-12-repository.md "Replace Vault with Repository"` and `"Me, for the PM team"`. changes: the four feature rows, `screen.repository-list` |
| dec.2026-11-12.repository-is-in-the-menu-now | two-way | Hitansh Chandra | `pm:request-2026-11-12-repository.md "Yes, add it now"`. Reverses LB-573 (`chg.2026-11-11.lb-573-sign-out-and-phase-menu`) for this item only. changes: `screen.rail`, `screen.repository-list` |
| dec.2026-11-12.no-end-date-shows-blank | two-way | Hitansh Chandra | answer 4 (§0 choice 3). changes: `legal-repository-document.c.has-no-end-date` and the rules the thing writer names for it |
| dec.2026-11-12.repository-depth | two-way | Hitansh Chandra | q.repository-depth: `pm:request-2026-11-12-repository.md "Full for all four"`. changes: the four feature rows' depth on features.md |
| dec.2026-11-12.a-deleted-document-is-gone-for-good | **one-way** (deleting data) | Hitansh Chandra | q.legal-repository-document-delete-is-for-good. changes: the delete page's rules and its ripple rows for `legal-repository-field.l.document` and `legal-repository-import.l.document` |
| dec.2026-11-12.only-signed-files-enter-with-no-override | **one-way** (law, permissions) | Hitansh Chandra | q.legal-repository-import-device-signature-evidence, q.legal-repository-import-false-not-signed-override. changes: the check page's signature rules, `legal-repository-import.c.signed-by-all` |
| dec.2026-11-12.a-file-not-added-keeps-nothing | **one-way** (privacy) | Hitansh Chandra | q.legal-repository-import-what-a-failed-file-keeps. changes: the import's keep and erase rule, `legal-repository-import.s.not-added` |
| dec.2026-11-12.terminated-can-be-undone | **one-way** (law, history) | Hitansh Chandra | q.legal-repository-document-terminated-can-be-undone. changes: the set-terminated rules, `legal-repository-document.f.last-updated` |
| dec.2026-11-12.documents-are-kept-seven-years-after-expiry | **one-way** (law, privacy) | Hitansh Chandra | q.legal-repository-document-how-long-files-are-kept. changes: the document's keep and erase rule, `legal-repository-document.c.past-retention`. `may_change_if`: the person makes it a setting or changes the length (his own words) |
| dec.2026-11-12.the-counterparty-list-is-stored-names | **one-way** (stored data) | Hitansh Chandra | q.obj-lb-counterparty-is-the-company-wide-list, q.legal-repository-document-counterparty-names-kept-after-delete. Replaces in substance the never-written dec.2026-11-12.the-counterparty-list-is-the-names-in-use (no `replaces:`: that id is never defined). changes: §A.2 item 3 |
| dec.2026-11-12.retention-starts-at-the-documents-end | **one-way** (law, deleting data) | Hitansh Chandra | q.legal-repository-document-retention-when-it-never-expires. changes: legal-repository-document.c.past-retention, legal-repository-document.s.past-retention |
| dec.2026-11-12.type-is-one-of-seven-or-other | **one-way** (stored data) | Hitansh Chandra | q.legal-repository-document-type-is-a-template. changes: legal-repository-document.f.type, legal-repository-document.r.type-is-matched-once-at-50-percent, the type kinds |
| dec.2026-11-12.one-company-connection | **one-way** (permissions, privacy) | Hitansh Chandra | q.legal-repository-import-whose-connection. changes: feat.repository-add.scope.connect, screen.repository-upload-menu.sharepoint, screen.repository-upload-menu.google-drive |
| dec.2026-11-12.an-erase-leaves-no-trace | **one-way** (law, history) | Hitansh Chandra | q.legal-repository-document-erase-leaves-a-trace. changes: legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves |
| dec.2026-11-12.one-repository-document-per-signed-document | **one-way** (stored data) | Hitansh Chandra | q.legal-repository-import-clavia-which-file. changes: the add-signed-in-clavia rules |

Owner: **repository-front-pages** writes all fifteen in wave 3, as part-2 did, so no two owners share a
decision file. K84 passes: every one-way door here names a person in `decided_by`. Doors answered
later each get their own decision page from the owner of the page holding the question (Way 2 step 4).

---

## 8. Not written

| id | reason |
|---|---|
| feat.repository-details.scope.change-history | out: planned for later (`pm:request-2026-11-12-repository.md "on each document: who changed what, from what, to what, when."`). Last updated is the only trace in this version |
| feat.repository-details.scope.related-documents | out: planned for later (`pm:request-2026-11-12-repository.md "linking amendments, order forms and notices to their main agreement"`). So a document with no End date shows blanks (§0 choice 3) |
| feat.repository-details.scope.cancelled-renewals-detected | out: planned for later (`pm:request-2026-11-12-repository.md "once a notice can be linked to its agreement"`). A person sets Renewal to None by hand |
| feat.repository-list.scope.terminate-from-row-menu | out: planned for later (`pm:request-2026-11-12-repository.md "Terminate from the row ⋯ menu."`). Terminated is set on the details page |
| feat.repository-details.scope.field-settings-screen | out: planned for later (`pm:request-2026-11-12-repository.md "that decides which custom fields (and maybe document fields) apply to each document type"`) |
| feat.repository-add.scope.ongoing-sync | out: planned for later (`pm:request-2026-11-12-repository.md "**Ongoing sync** from SharePoint or Google Drive"`). Files are copied in once |
| feat.repository-details.scope.manual-renewals | out: planned for later (`pm:request-2026-11-12-repository.md "and correcting an assumed auto-renewal that was in fact cancelled"`). Only auto-renewals show in Last renewal |
| feat.repository-add.scope.image-scans | out: planned for later (`pm:request-2026-11-12-repository.md "(JPG, PNG, TIFF) as accepted upload types"`) |
| feat.repository-list.scope.counterparty-parent-groups | out: planned for later (`pm:request-2026-11-12-repository.md "a settings screen where related legal entities can be grouped under one parent"`) |
| feat.repository-details.scope.add-remove-custom-fields | out: `pm:request-2026-11-12-repository.md "In this version people cannot add or remove custom fields."` |
| feat.repository-details.scope.type-settings | out: the seven types are fixed for now (`pm:request-2026-11-12-repository.md "Later we will handle this via settings."`) |
| feat.repository-download-and-delete.scope.erase-trace | out: a trace of erased documents, later (`pm:request-2026-11-12-repository.md "Nothing shows the record ever existed, note it we can solve it later"`) |
| the old Vault (VaultListScreen, VaultPage, vaults.ts, vaultStore.ts) | not a book page: code to remove, `prd-work/findings.md` row f.vault-is-replaced-by-the-repository (§14) |

Each §13 item is a customer action a later version may start from a screen, so the person reads
this list (planner §8). They are the person's own words, so the default is yes.

**features.md** (front-pages): four new feature rows; the "Whole parts" paragraph no longer lists
part-6 as empty. The `obj-lb-counterparty` Not written row **stays, unchanged**
(`pm:request-2026-11-12-repository.md "No, leave it unwritten"`). No new Not written row: no inventory thing or action is left out by this part.

---

## 9. Sources

- `pm:` is `prd-work/pm` (already in the README alias table). Every decided rule quotes one line of
  the request, exactly; quotes were checked with `grep -F` for the lines this plan uses.
- `be:` and `fe:` appear only on `conv.messages`, and in prose
  that names today's DocuSign hook. Never as a `today` rule in part-6.
- No `proto:` source: the prototype has no Repository screen this plan found.
- Never cite `request-2026-11-12-vault-book.md`, and never the three overridden lines (§0 choice 3).
- The six answered rules (§7.1) quote the "More answers in chat, 2026-11-12" lines, never the
  question text alone. The person's spelling stays as written inside a quote ("eveidence",
  "uploaeded", "veciase", "the to sit"); K24 finds the quote only if it is exact. The rule's own
  sentence says it in plain words.

---

## 10. What this plan asks of others (no part-6 agent does these on its own)

| # | owner | request | default |
|---|---|---|---|
| 1 | part-1 (chat-screens-writer) | `screen.rail` on prd/screens/part-1-chat.md: the rail draws four entries, New Chat, Playbooks, Intake and **Repository**; the Repository entry shows to Legal roles only; four sections stay hidden (Templates, Agents, Contracts, Projects); Vault is gone, replaced. Under `dec.2026-11-12.repository-is-in-the-menu-now` | integrator relays it after wave 3, in this run's change note as `changed: [screen.rail]` |
| 2 | part-1 (chat-writer, chat-screens-writer, journey writer) | Once the Vault code is removed: `screen.vault-page.ask-clavia`, `screen.vault-file.ask-clavia`, `chat-thread.start` (they are its only starters), its rules `.r.a-vault-ask-sends-a-sentence-nobody-typed`, `.r.the-same-vault-question-reopens-its-conversation`, `.t.vault-ask-clavia`, `feat.chat-flows.step.ask-about-a-vault`, `.step.ask-about-a-file`, and `journey.ben-asks-a-vault-and-tidies-his-chats` go to `status: removed` or are rewritten | **not this run.** The book keeps describing the code until the findings row is fixed; then part-1's owner writes its own change note |
| 3 | part-1 (chat-screens-writer) | `conv.not-built-yet` row and `screen.composer.upload-file`: "File upload comes with the Vault, in a later phase." names a section that is gone | findings row (code); the row changes when the words change |
| 4 | (dropped at §A) | part-3 owes nothing: Type no longer links to legal-template | — |
| 5 | (void at §A) | a Clavia document is unlinked (`"One per document, unlinked"`), so part-4 owes no ripple rows | — |
| 6 | parts 1, 2, 4 | may cite `conv.messages.r.every-message-uses-the-one-message-area` from their toast rows | optional, not this run |
| 7 | front-pages (part-6's) | README part table: `part-6-vault` → menu item **Repository**; and its stale line "Only part-0-front and part-4-requests hold pages so far" | done in wave 3 |
| 8 | the coordinator, then Atlas | the Area is renamed to "Repository" (`pm:request-2026-11-12-repository.md "Rename to 'Repository'"`). The coordinator changes `product-book.json` `area_by_part.part-6-vault` himself. **Atlas needs a "Repository" option on its Area field before the first part-6 ticket is filed.** `assignee_by_part` has no part-6 row, so tickets go unassigned until a person adds one | not done by any agent of this run |
| 9 | (withdrawn) | the `obj-lb-counterparty` folder: settled at the plan check, it stays not-written (§2) | — |
| 10 | integrator | the change note `prd/changes/open/chg.2026-11-12.repository-part.md` in wave 0: `added` the part's ids (not `obj-lb-counterparty`, whose not-written row is unchanged), `changed: [screen.rail]`, **`removed: []`** (K65 self-blocks a non-empty removed list once an added row lands; part-2 §10 item 7) | wave 0 |

### 10.1 Boundaries, in one place

| other part | what it holds that touches the Repository | what part-6 does |
|---|---|---|
| part-1-chat | the rail (`screen.rail`), the two vault Ask Clavia controls, `chat-thread.start` | requests 1 to 3 |
| part-3-templates | nothing since §A: Type is a fixed list | none |
| part-4-requests | the Intake list rows (§4.3); DocuSign signing (`legal-request.f.envelopes`, the signing rules); `legal-document.l.signing-envelope` | cites them; no link row by default |
| part-7-contracts | `OBJ_lb_contract.counterparty` reads `OBJ_lb_counterparty` | nothing: the Repository's list is the names in use, not that object |
| part-4-requests (again) | `legal-request.f.counterparty-name` | read by the Counterparty dropdown; part-4 owes nothing (a read writes no ripple row) |
| part-8-projects | today's ProjectPage attaches vaults | findings row only |
| Settings (platform) | SharePoint and Google Drive connections | outside actors |

---

## 11. Counts

| side | count |
|---|---|
| inventory things | 32 |
| … this plan gives a folder | 0 |
| … this plan gives a not-written row | 0 (obj-lb-counterparty keeps its existing one, unchanged) |
| … not this plan's | 32 |
| **0 + 0 + 32** | **32** ✓ |
| things this plan places that are not inventory rows | 3 (legal-repository-document, legal-repository-field, legal-repository-import) |
| things that became fields | 12 rows in §3 (6 of them not even fields: screen state, browser memory, the platform's connections) |
| inventory actions | 80 |
| … this plan claims | 0 |
| … not this plan's | 80 |
| action pages, none in the inventory, all `ours: no-code-yet` | 16 (10 on legal-repository-document, 4 on legal-repository-import, 1 on legal-repository-field, 1 on legal-counterparty-name) |
| thing pages | 4 |
| kinds pages | 2 (source: 4 kinds; type: 8 kinds) |
| conventions pages | 1 (new) |
| feature pages | 4, all full depth, with 45 scope rows (32 in, 13 out) |
| screens pages | 1, about 72 controls, 0 from the inventory |
| question blocks | 51 for this part (q.repository-depth sits on features.md): 30 answered (§A.3) and 21 open (§A.3's 20 plus front-pages' load and cost questions, at least one); 4 open one-way doors, all `who: [engineering]`, each with `recommended:` and default `wait` |
| new decision pages | 15 (§7.3, §A.1): 11 one-way, 4 two-way, all decided by Hitansh Chandra |
| new actors | 8 (§6): 7 programs, agents and outside systems, and 1 timer |
| folders with two owners at one time | 0 |
| files with two owners | 0 |

### 11.1 The three numbers SKILL.md Way 1 step 2 asks for

1. **Every inventory thing has one folder or one not-written reason.** Part-6 places no inventory
   thing. `obj-lb-counterparty` keeps its not-written row; part-6 neither links to it nor reads it. INV4 does not move.
2. **Every inventory action sits under its thing's folder.** Part-6 claims no inventory action. Its
   15 pages each write the record of the folder they sit in (§4.1); the import's check starts the
   document's add through `started_by`, never by moving an action.
3. **No folder has two owners.** The thing writer owns each `00-about.md` in wave 1 and hands it to
   the folder's action writer before wave 2. From wave 2, one owner per folder.

### 11.2 What the inventory check will show

INV1 skips all 15 pages (not in the inventory, marked): R23 lists them. K44 passes once wave 3
defines every `screen.repository-*` control and front-pages defines `actor.docusign-connect` and
`timer.repository-retention`.

---

## 12. Owners and waves

### 12.1 Who owns what

| path | owner |
|---|---|
| prd/part-6-vault/*/00-about.md (4 files) | **repository-thing-writer**: 3 in wave 1, legal-counterparty-name in wave 1b, each then handed to the folder's owner |
| prd/part-6-vault/legal-repository-document/ (10 action pages, the retention erase included) | **repository-writer** |
| prd/part-6-vault/kinds-legal-repository-source.md, kinds-legal-repository-type.md | repository-writer |
| prd/part-6-vault/legal-repository-import/ (4 action pages), legal-repository-field/ (1), legal-counterparty-name/ (1) | **repository-import-writer** |
| prd/screens/part-6-vault.md, prd/conventions/messages.md | repository-import-writer |
| prd/part-6-vault/feature-repository-list.md, -add.md, -details.md, -download-and-delete.md | **repository-front-pages** |
| prd/part-0-front/features.md, overview.md, glossary.md, actors.md, prd/README.md | repository-front-pages |
| the 4 decision pages (§7.3) | repository-front-pages |
| prd/journeys.md (part-6's stories) | journey writer |
| prd/changes/open/chg.2026-11-12.repository-part.md, the relays of §10 | integrator |
| prd/answers/, prd/generated/, prd/00-contents.md | build.py only |
| every other part's page | **not touched** by a part-6 writer |

**Front-pages rows:**
- features.md: 4 feature rows (§1.1), all `full`, with `q.repository-depth` answered; the "Whole
  parts" paragraph. The `obj-lb-counterparty` Not written row stays as it is.
- overview.md: 4 rows in its Features table; "What it is not": "Agents, Vault and Projects" becomes
  "Agents and Projects", plus one row: "the Repository's later items: change history, related
  documents, detected cancelled renewals, terminate from the row menu, the per-type field settings
  screen, ongoing sync, manual renewals, image scans, counterparty parent groups | planned for later"
  quoting `pm:request-2026-11-12-repository.md "Not in this version, but expected:"`.
- glossary.md: **Repository** (where signed documents are kept; not the same as the Vault, which
  it replaces, nor a request's documents); **counterparty** (the legal entity on the other side of
  a signed document, from the company-wide list; not the same as `legal-request.f.counterparty`, the
  facts embedded on a request); **custom field** (a key and value the AI found in one document; not
  the same as a Document Field, which every document has); **In process** (an incoming file still
  being checked; not the same as a document: it cannot be opened). Also, because one meaning per
  word: **document status** (Active, Expired, Terminated; not the same as `word.status`, a
  request's status), **document type** (not the same as a request type), **source** (how a
  document arrived; not the same as `word.channel`), and **duplicate document** (same name,
  counterparty and type, still added; not the same as `word.duplicate`, the playbook copy).
- actors.md: the 7 new rows and 2 sentences (§6).
- README: the part row and alias note (§10, request 7).

### 12.2 Waves

| wave | agents together | why they cannot clash |
|---|---|---|
| 0 | integrator (the change note) | one file |
| 1 (done) and 1b | repository-thing-writer: 3 thing pages done; 1b adds legal-counterparty-name/00-about.md and fixes the three pages from §A.1 | one writer; wave 2 names only ids §A.1 and §2.2 fix, so 1b and 2 may run together |
| 2 | repository-writer (10 pages), repository-import-writer (6 pages) | disjoint folders. Both take control ids from §5.1, scope ids from §1.2 and §A.1, and decision ids from §7.3, so neither waits |
| 3 | repository-import-writer (screens + conventions), repository-writer (kinds page), repository-front-pages (feature pages, front pages, README, decisions) | disjoint files. Front-pages runs last so decision `changes` name rule ids that exist |
| 4 | journey writer, then integrator (relays §10, `build.py prd`, `check.py prd --inventory prd-work/inventory-2026-11-12/inventory.json`, then `--done`), then a fresh reviewer | the reviewer checks every `pm:` quote against the request, that no page quotes the three overridden lines, and that no part-6 row is `today` |

At most 4 writer agents. Plus one journey writer, one integrator, one reviewer.

**Before wave 1** (planner §8, Way 2 step 2): the person reads the thing list (§2) and the action
list (§4.1) once and says yes, or names what is missing.

**Journeys the journey writer needs** (J7, J9: every page runs once): a Legal user uploads three
files (one unsigned, one duplicate) and watches progress; adds a folder from SharePoint; a DocuSign
envelope completes twice and lands once; a Legal user fixes Type, sets Renewal and End date (the
status moves), edits a custom field, terminates and undoes it; downloads one and a group; deletes
one and undoes, then deletes for good; the retention timer erases a document terminated more than 7 years ago while another is still in force. Interruptions: a second user deletes while the first has
the details open; an upload finishes while the list is filtered.

---

## 13. Ids and facts needed and not found

| what | where it should be | what the plan does |
|---|---|---|
| any Repository or Vault thing, action or control | the inventory | none exist; 15 `ours: no-code-yet` pages, 75 hand-defined controls |
| a toast rule: component, position, timing | part-4 (the request says "see the Intake PRD") | none in the book; `conv.messages` (§5.2) |
| a multi-file upload progress in Intake | part-4 | none; the working card is one wait. q.legal-repository-import-progress-shape |
| a keyboard rule for the Intake list | `screen.intake-list.k.keyboard` | missing (as are `.k.speed` and `.k.how-records-open`); the Repository writes its own keyboard rule |
| "Escape clears the search" in Intake | `screen.intake-list.search` | not there; the Repository rule is decided on its own quote |
| a document type field or list | legal-template (part-3) | none; q.legal-repository-document-type-is-a-template |
| a counterparty field on a playbook | `obj-lb-playbook`, `obj-lb-playbook-clause` | none in the book. The answer names "playbook"; the list reads nothing from playbooks until a field exists. Not guessed |
| a counterparty field on an Intake document | `legal-document` | none in the book (a document's counterparty is its request's, `legal-request.f.counterparty-name`, which the list already reads). Not guessed |
| which counterparty field Intake writes today | `legal-request` vs `obj-lb-request` | `legal-request.f.counterparty-name` is read; `obj-lb-request.f.counterparty` is the superseded layer's key and is not read |
| a thing for the DocuSign envelope | part-4 | none: a field on the request and a link with `to: unknown`; reused, not redefined |
| a book page for the DocuSign completion | part-4 | none: `legal-activity.legal-intake-docusign-*` are inventory actions with no page; `actor.docusign-connect` names the hook |
| a SharePoint or Google Drive connection record | Settings | none, by decision; outside actors |
| a Repository route | the code | none; q.legal-repository-route-and-rail-place |
| a part-6 assignee in `product-book.json` | `assignee_by_part` | none; tickets go unassigned |
| a "Repository" option on Atlas's Area field | Atlas | the coordinator renames the Area in `product-book.json`; the option must exist in Atlas before the first part-6 ticket (§10, request 8) |
| Hitansh Chandra in the PM team list | `dec.2026-10-27.pm-is-the-reference` §3 names Saumya, Apoorva, Abhishek | his request's front matter carries `who:`; dec.2026-11-12.repository-replaces-vault records "Me, for the PM team". `product-book.json` has no `people`, so every step is open to everyone |
| a start for "7 years after expiry" on a document that never expires | the answer | q.legal-repository-document-retention-when-it-never-expires |
| what the erase at the end of the 7 years leaves behind, and how often it runs | the answers say how long and that there is an erase, not what it records | q.legal-repository-document-erase-leaves-a-trace (§4.4) |
| the position and timing of the app's Toaster | `app/src/components/ui/sonner.tsx` | the conventions writer reads it; a question if it sets none |

---

## 14. New findings rows (for whoever owns `prd-work/findings.md`)

| id | kind | what | evidence | what it blocks |
|---|---|---|---|---|
| f.vault-is-replaced-by-the-repository | code | The Vault is replaced by the Repository (`pm:request-2026-11-12-repository.md "Replace Vault with Repository"`). Remove `app/src/clavia/vault/VaultListScreen.tsx`, `VaultPage.tsx`, `app/src/clavia/data/vaults.ts`, `vaultStore.ts`, the routes `/vault` and `/vault/:vaultId`, and the rail entry `'/vault'`. Knock-ons: ProjectPage attaches vaults to a project; TemplatePage's "Fill from a document in your Vault"; the composer's "File upload comes with the Vault, in a later phase."; part-1's two Ask Clavia rows and `chat-thread.start` (§10, request 2) | `fe:clavia/railNav.ts "{ to: '/vault', label: 'Vault', icon: 'vault' },"`; `fe:App.tsx` routes; `fe:clavia/templates/TemplatePage.tsx`; `fe:clavia/projects/ProjectPage.tsx` | the Repository's rail item and route |
| f.repository-menu-reverses-lb-573 | code | `HIDDEN_THIS_PHASE` hides `/vault`; the Repository is to be shown now, to Legal roles only (`"Yes, add it now"`) | `fe:clavia/railNav.ts "export const HIDDEN_THIS_PHASE"` | feat.repository-list.scope.menu-item |
| f.repository-chips-or-within-a-chip | doubt | Intake's Due takes one window at a time because its read can only AND its filters; the Repository asks every chip, End date included, to OR its ticks. Engineering to confirm the read can | `screen.intake-list.filter-due`; request §6.2 | feat.repository-list.scope.filters |
| f.intake-list-has-no-keyboard-or-toast-row | book | The Repository points at Intake for keyboard use and messages, and part-4 has no row for either | prd/screens/part-4-requests.md screen cases | §4.3 |
