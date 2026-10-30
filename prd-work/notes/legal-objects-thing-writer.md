# legal-objects-thing-writer (2026-10-29)

Three thing pages, one per part:

- `prd/part-4-requests/legal-document/00-about.md`
- `prd/part-3-templates/legal-template/00-about.md` — **opens `part-3-templates`**
- `prd/part-9-settings/legal-intake-settings/00-about.md` — **opens `part-9-settings`**

Nothing outside `prd/` and `prd-work/` was changed.

## Rows written

| page | fields | states | links | conditions | rules | actions | history | keep | conflicts | questions |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-document | 13 | 6 | 5 | none | none | 13 verb rows | 1 | 1 | 4 | 8 |
| legal-template | 9 | 2 | none | none | none | 9 verb rows | 1 | 1 | 2 | 2 |
| legal-intake-settings | 22 | none | none | none | 1 (+1 example) | 9 verb rows | 1 | 1 | 4 | 4 |

Question ids opened, all `status: open`:

`q.legal-document-last-edited-by`, `q.legal-document-signing-envelope`,
`q.legal-document-nothing-shares-one`, `q.legal-document-contract-never-written`,
`q.legal-document-delete-is-a-flag`, `q.legal-document-history-personal`,
`q.legal-document-when-the-request-goes`, `q.legal-document-source-means-two-things`,
`q.legal-template-who-writes-one`, `q.legal-template-request-type-picks-nothing`,
`q.legal-intake-settings-unread-columns`,
`q.legal-intake-settings-routing-rules-live-in-two-places`,
`q.legal-intake-settings-split-switch`, `q.legal-intake-settings-free-shape-objects`.

Nine are one-way doors and each carries a recommended option; `q.legal-intake-settings-split-switch`,
`q.legal-template-request-type-picks-nothing`, `q.legal-document-last-edited-by`,
`q.legal-document-signing-envelope` and `q.legal-document-source-means-two-things` are two-way and
each has a default. None of the fourteen is already answered in `prd-work/pm/answers.md`; every id
there was checked by name first.

## For the owner of the `OBJ_lb_request` pages: the request number is a stored counter

`obj-lb-request.delete.r.a-number-is-never-used-again` rests on numbers being counted from the
highest number still stored. **That is not how the layer the app reads now hands them out, and the
plan's §3.7 names the row but not the mechanism.** The fact, as the code has it:

- `legal_intake_settings.nextNumber` is the next number to hand out.
- Before a request is written, the create run raises that column by one with a compare-and-set
  guarded on the value it had just read (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1130 "properties.nextNumber"`,
  an `INCREMENT` of 1 under a filter on the current value), and retries up to three times when
  another run got there first.
- The request takes the number that claim returned: `be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:1613 "String number = 'RQ-' + next"`.

So a number is never derived from what exists, and deleting a request — hard or soft — can never put
its number back in the pool, because nothing reads the stored rows to work the next one out. The
PM's answer that the number stays reserved (`pm:answers.md:8`) is therefore satisfied by the
mechanism itself rather than by a rule about it. The row is on your page and I have not touched it;
the field meaning on `legal-intake-settings.f.next-number` is the new home of the mechanism, so the
rewritten rule can point at it rather than restate it.

## For the front-pages writer: two parts are open with no feature

Both new thing pages carry `features: []`, because `part-0-front/features.md` has no feature for
`part-3-templates` or `part-9-settings` and a `features:` value is checked as an id that must be
defined. `STRUCTURE.md` gives a part a `feature-<name>.md` per feature and a `screens/<menu area>.md`;
neither part has either yet, and neither has any inventory screen control to build a screens page
from. What each part needs, when its features are settled with the person:

- **part-3-templates**: one feature covering the template library. It has no action in the
  inventory at all, so until `q.legal-template-who-writes-one` is answered a feature page there would
  have no journey step that writes anything.
- **part-9-settings**: at least one feature for Intake settings. Its two action pages
  (`legal-intake-settings.legal-intake-create-request` and `legal-intake-settings.update`) are
  another owner's in this same wave.

Also note the "Whole parts" paragraph on `features.md` still says all seven other parts hold no
pages. Two of them now do.

## Cross-owner dependencies still open at the end of my pass

Both are expected mid-wave and neither is fixable from my pages:

1. `K03` reports `legal-intake-settings.update` as used and not defined, from my Actions table. It is
   the action page `part-9-settings/legal-intake-settings/update.md` in the plan's `added:` list.
   `legal-intake-settings.legal-intake-create-request` in the same table resolves already.
2. `K65` reports the change note half-applied, naming those same two settings action rows as the
   ones that have not landed.

## Things in the plan I found wrong

Both are in `prd-work/findings.md` as `f.plan-missed-two-links-on-legal-document` and
`f.plan-named-the-superseded-keep-decision`. In short: §2 lines 62-64 give `legal_document` three
link rows and it stores five ids; §2 line 52 points the new keep rows at the decision whose masking
half was replaced the same day.

§3.8 hazard 1 was already withdrawn in the plan when I read it, and I treated all twenty Legal
automation files as the live code with no caveat and wrote no version-gap conflict row, as it says.

## On `dec.2026-10-28.intake-documents-out`

Read again against the new layer, as the plan's line 178 asks. **I have not changed the decision
page.** My reading, for whoever does:

**The choice still holds today. Its written reason does not, and its `may_change_if` has already
half fired.**

The reason on the page is "every control on the feature except reading the attached draft is a
message with nothing behind it, so there is no happy path to write and a small depth would be a page
of refusals." Three of those claims are now false:

- Upload is not a message any more. The request page runs a real upload and passes the uploaded file
  straight to `Legal Document | Add` (`fe:clavia/intake/RequestPage.tsx:394 "results = await upload.addFiles(picked)"`,
  `:405 "const added = await addDocument({ requestId: r.id, file: toLegalFile(f), whose: 'theirs' })"`).
- Compare is not imported nowhere. `Legal Document | Compare` is a deployed automation that writes a
  comparison row with its redline marks on it.
- There are happy paths to write, and they are not thin: seven automations write the object, with
  real refusals of their own — `already deleted`, `not deleted`, `no version <n>`,
  `a comparison is read-only: it takes no new version`, `that document was deleted`, and a signing
  refusal when a document is already out or signed.

Two of the page's claims survive: Email with Outlook is still a message
(`fe:clavia/intake/RequestPage.tsx:832 "Sending from Outlook comes with the connector, in a later phase."`),
and reading an attached draft is still what works.

What actually keeps documents out today is narrower and sharper than the reason given, and the book
would be better with it written down: the one door into the whole feature fails before it writes
anything, because `Legal Document | Add` calls `Legal Document | Doc API` and that answers 404
(`fe:data/intakeActions.ts:421 "KNOWN TODAY (LB-70): this fails before any write, because its call to Legal Document |"`).
So no document can be created at all, and on top of that nothing ever marks one shared with the
requester and nothing ever writes a document's contract key — the two gaps in
`prd-work/findings.md` as `f.nothing-ever-shares-a-document-with-the-requester` and
`f.a-document-never-reaches-its-contract`.

`may_change_if` reads "file storage lands, or a customer needs the attached draft sent out before it
does". File storage has landed on the frontend side, so that trigger fires on a fact that is already
true. On the current facts the honest trigger is the 404 being fixed and a sharing rule being
decided, which is what `q.legal-document-nothing-shares-one` asks. That re-reading is a PM call, not
mine: the scope decision was delegated to the project owner on 2026-10-28, and this note is the
re-read the change plan asked for, not a new choice.
