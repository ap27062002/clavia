---
slice: slice.legal-repository-field-highlight
round: 1
status: done
checked: [screen.repository-details.custom-field.k.switch-document, screen.repository-details.custom-field.k.doc-file-kind]
skill_version: git:a264ba28 files:829bc25f
---

# Fresh review: slice.legal-repository-field-highlight

## 0. Note on how this round was run

`cases.md`, `hard-parts.md`, `finders/`, `limits.md` and the earlier `review-cases.md` that
existed in this slice folder when this round started (matching the counts and row ids given in
this task: 0 rows in sections 3-6, 2 "other" rows in section 7 both `unknown`/two-way, 7 kept
hard parts) disappeared from disk partway through this round (confirmed gone on three checks,
~30s apart, `git status` shows them as untracked so their removal is not a tracked change) — most
likely a sibling session sharing this worktree re-running an earlier decide-cases step for the
same slice (todo.956154 in `prd-work/notes/skills-todo.md` already records that this slice's
finder/judge/reviewer roles could not be split across separate Agent calls because of the
environment's concurrent-subagent cap, so one agent did all three in sequence — a second
concurrent run doing the same thing would explain files disappearing and being rewritten under
me). This review is written from the content of `cases.md` and `hard-parts.md` as read in full at
the start of this round (quoted below wherever a finding needs it) and from my own fresh reads of
the source files they cite — not from the `review-cases.md` that existed before I started (that
file is not mine; per `todo.956154`, the same agent that wrote the finders and the judge also
wrote that file, so it is not an independent fresh review and I have not relied on its
conclusions). The person routing this review back should confirm `cases.md`/`hard-parts.md` are
back in a stable state before trusting the `checked:` list above against them, and should expect
`check.py`, run at the end of this round, to report missing files for that reason, not because
this review is incomplete.

## 1. Counts

- Rows checked: 2 of 2 section-7 "other" rows (`screen.repository-details.custom-field.k.switch-document`,
  `screen.repository-details.custom-field.k.doc-file-kind`). Both are door `two-way`, both `answer: unknown`.
  There are 0 `one-way` rows and 0 `<row id> is two-way: no one is part way through` lines in
  section 1, so per step 1 of the card the sample is "row 1"; since there are only 2 non-one-way
  rows total I checked both, and report row 2 as checked (not "outside sample", since the card's
  own guidance in this task invited checking both at this small a sample size).
- Hard parts re-checked (all 7 kept rows, beyond what step 1 strictly requires, because this
  slice's cases.md has so few rows that the hard parts carry most of the real content):
  `hp.closeto-vs-70-percent`, `hp.highlight-state-not-reset-on-document-switch`,
  `hp.doc-file-kind-never-wired-for-highlight`, `hp.pdf-page-break-search-misses`,
  `hp.strict-substring-match-vs-closeto`, `hp.pdf-unbounded-page-scan-cost`,
  `hp.docx-unbounded-rewalk-cost`.

## 2. Hard parts re-check

### hp.closeto-vs-70-percent — holds
Re-read `backend/entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json`: it contains,
verbatim, `highlight: closeTo(x.value, x.read)` and
`def closeTo = { Object a, Object b -> String x = norm(a), y = norm(b); x == y || (x && y &&
(x.contains(y) || y.contains(x) || lev(x, y) <= Math.max(2, (int) (Math.max(x.length(),
y.length()) * 0.2)))) }`. Re-read `prd-work/pm/answers.md`: it contains, verbatim, "a text
similarity of 70% or more between the edited value and the value read". Both evidence quotes are
found exactly as cited. The rule `legal-repository-field.r.an-edited-value-highlights-only-while-close`
is `status: decided` and its own prose says "a text similarity of 70% or more" — this is not what
`closeTo` computes (containment and bounded edit-distance, not a percentage), so the hard part's
central claim — a plain build of the book text alone would not reproduce the shipped boundary —
holds. I tried one Given/When/Then the two named book examples (a full rewrite; a one-letter
typo) do not cover: `read = "30 days from invoice"`, `edited = "This Agreement requires payment
within 30 days from invoice, every quarter, by direct debit"`. `closeTo` returns **true**
(`x.contains(y)`: the short string is contained in the long one) even though the edited value is
a near-total rewrite that keeps only the original clause as a fragment — a plain reading of "70%
text similarity" would call this **not** close. This is a real, concrete divergence beyond the
two book examples, and it only reinforces the hard part's own severity note ("on some longer
paraphrases"); it does not change the hard part's wording or evidence, so no edit is called for.
**Becomes, re-checked and flagged (non-blocking):** the hard part's `becomes` points at the book's
own open question `q.legal-repository-field-how-close-an-edit-is`, described in this task as "an
existing already-open book question". As of this round, that question's `status` in
`prd/part-6-vault/legal-repository-field/00-about.md` (and in `prd/generated/questions.md`) is
**`answered`**, not open — answered 2026-11-14 by Sujal Aggarwal, with the answer text identical
to the original recommended option: "a text similarity of 70% or more between the edited value
and the value read" (`prd-work/pm/answers.md`, same quote as above). The answer does not mention
or reconcile the shipped `closeTo` formula at all. So the question this hard part was meant to
route to is no longer open to ask — it has been re-closed with the same wording that created the
mismatch in the first place, and the mismatch itself (book says a percentage, code does
containment/edit-distance) is still live in the decided rule text. I am not marking this
blocking, because `hard-parts.md`'s own row text never claims the question is still open (that
framing is only in this task's instructions to me, not in the file), and the one agreed proof for
this rule (`proof.repository-details-highlight-on-click-and-after-edit`) only exercises the two
named book examples, on which `closeTo` and a literal 70%-reading agree (confirmed by my own read
of `prd/proofs.md` line 215: its three expected outcomes are the "Liability cap" unedited click,
the far-edited "Payment terms", and the lightly-edited "Governing law" — none of which exercises
the containment case above). But the person routing this review back should know the book
question that was supposed to be the live route for this exact mismatch has just been closed with
an answer that leaves the mismatch standing, so a future click that hits the containment case
above would show a highlight the decided book text says should not appear, with no open question
left tracking it.

### hp.highlight-state-not-reset-on-document-switch — holds
Re-read `app/src/clavia/repository/RepositoryDocumentPage.tsx` in full. Confirmed verbatim:
`const [hlKey, setHlKey] = useState<string | null>(null)` (component-level state, declared once
per page component instance) and the switcher's open handler,
`onOpen={(row) => navigate(\`/repository/${row.id}\`, { state: { from } })}`. `setHlKey` is
called in exactly two places in the file, both inside `onHighlight={() => setHlKey(f.key)}` on
`CustomTextField`/`CustomDateField` — nothing resets it on a `documentId` change. Re-read
`app/src/App.tsx`: the route is `path="/repository/:documentId"` with
`element={<LegalOnly><RepositoryDocumentPage /></LegalOnly>}` and no `key` prop, so React Router
does not remount `RepositoryDocumentPage` when only the `:documentId` param changes — confirmed,
this is the live routing table, not a stale copy. Tried the Given/When/Then the row's own wording
implies but does not spell out: clicking "Term" on document A sets `hlKey = "Term"`; the person
opens the switcher and picks document B, whose own `fields` happen to include a key "Term" with
`highlight: true` (a plausible repeat — "Term" is a generic key a Legal user might reuse across
NDAs). `hlField = fields.find((f) => f.key === hlKey)` now resolves against B's `fields` array
(freshly loaded by `useRepositoryDocument(documentId, today)`, which does re-key off the new
`documentId`), so `highlightText = hlField.highlight ? hlField.sourceSentence : ''` becomes B's
own source sentence — passed into `FileViewer` for B's own file, with no click on B's "Term" field
at all. I also checked whether `FileViewer`'s own `key={url}` on `PdfView`/`DocxView` (which does
remount those on a file URL change) rescues this: it does not — the remount only clears
`PdfView`/`DocxView`'s *internal* page-search state (`highlightPage`, `searchedFor`); it still
receives the carried-over `highlightText` as its `highlightText` prop fresh on mount and searches
for it in the new file from scratch, so the stale highlight still appears on B's own matching
field. The row and its hard part describe this correctly. **Becomes, re-checked:** routes to
`screen.repository-details.custom-field.k.switch-document`, answered `unknown`/two-way with open
question `q.legal-repository-field-highlight-clears-on-switch` — correct disposition; the code
genuinely does not decide this, so `unknown` + a question is right, not a guessed answer.

### hp.doc-file-kind-never-wired-for-highlight — holds
Re-read `app/src/components/FileViewer.tsx` in full. Confirmed verbatim: `EXT_KIND` maps
`doc: 'office',` with no separate branch for `.doc` pointing at the docx renderer, and the
render switch only wires `highlightText` into `<PdfView highlightText=.../>` and
`<DocxView highlightText=.../>` — the `kind === 'office'` branch renders `DownloadCard` with no
`highlightText` parameter at all (it does not even accept one). Re-read
`prd/part-6-vault/legal-repository-import/00-about.md` line 116,
`legal-repository-import.c.accepted-type`: "the file is a single PDF, DOC or DOCX file" —
confirmed `.doc` is an accepted type today, on equal footing with `.pdf`/`.docx`, not a
hypothetical future format. Tried the Given/When/Then: a `.doc` document's custom field has
`highlight: true` and a `sourceSentence` (nothing in the Get automation's field-shaping code
excludes `.doc` documents from getting a `highlight` flag — `closeTo` runs the same way
regardless of `fileFormat`) — clicking it calls `setHlKey`, `highlightText` is computed the same
way, but `FileViewer`'s `kind === 'office'` branch never receives or uses `highlightText`, so
nothing highlights, with no error and no note that the format is why. Confirmed real and not
covered by the one agreed proof (its three examples are all read from a signed PDF). **Becomes,
re-checked:** routes to `screen.repository-details.custom-field.k.doc-file-kind`, answered
`unknown`/two-way with open question `q.legal-repository-field-highlight-doc-file-kind` — correct.

### hp.pdf-page-break-search-misses — holds
Re-read the `PdfView` page-search effect in `FileViewer.tsx`: confirmed verbatim
`for (let n = 1; n <= pdf.numPages; n += 1) {` with `const pg = await pdf.getPage(n)` and
`const content = await pg.getTextContent()` inside the loop, and `findSentenceAcrossSpans(items,
target)` called once per page on that page's own `items` only (never concatenated with an
adjacent page's items). Tried the Given/When/Then: a source sentence whose first half is the last
line of page 7 and whose second half is the first line of page 8 — the loop calls
`findSentenceAcrossSpans` separately for page 7's items and page 8's items; neither call's
`items` array contains the full sentence as a contiguous run, so `findSentenceAcrossSpans`
returns `null` for every page and the loop exhausts `pdf.numPages` finding nothing — confirmed a
real, silent miss, indistinguishable on screen from "the server already said this isn't close
enough to highlight". Holds as described.

### hp.strict-substring-match-vs-closeto — holds
Re-read `app/src/lib/textHighlight.ts` in full. Confirmed verbatim: `const at =
text.indexOf(needleNorm)` and `if (at === -1) return null`, with the only tolerance being
`buildNormalizedMap`'s case-fold, dash-glyph fold and whitespace-collapse — no containment, no
edit-distance. This is strictly narrower than `closeTo`'s own three-way tolerance
(exact-after-normalising, OR containment, OR bounded edit-distance) used server-side to set
`highlight: true`. Tried the Given/When/Then: the server says `highlight: true` for a field
whose stored `sourceSentence` differs from the file's own rendered text by, say, a transposed
word order that a re-export introduced (not covered by case/space/dash folding) —
`findSentenceAcrossSpans` returns `null`, `applyHighlightToContainer` highlights nothing, and
this is visually identical on screen to the "edited too far, intentionally not highlighted" case.
Confirmed real; holds as described.

### hp.pdf-unbounded-page-scan-cost — holds
Same loop as `hp.pdf-page-break-search-misses`; re-confirmed the "viewer only renders the page on
screen, so a 150-page file's other 149 pages are read" comment is in the same code block, and the
loop has no page cap and no early-abort beyond a match or `pdf.numPages`. This cost is paid once
per click whose target is not found on an earlier page — a real, if click-rate-bounded, cost for
a 100+ page signed contract. Holds.

### hp.docx-unbounded-rewalk-cost — holds
Re-confirmed `breakPages: true,` in `drawDocxInPage`'s options and
`const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT)` in
`applyHighlightToContainer`, called via the `useEffect` dependent on `[highlightText, drawn]` —
every highlight change (including clearing on the next click) re-walks the entire rendered
document's text nodes, with no page boundary and no cap tied to document length. Holds.

## 3. cases.md section-7 rows re-check

### screen.repository-details.custom-field.k.switch-document — holds
- **Answer:** `unknown`, consistent with the source re-read in section 2 above — the code is
  genuinely silent on whether a switcher-driven document change counts as "the page is left".
- **Door:** re-checked against `DOOR_WORDS` in
  `.claude/skills/make-decisions/scripts/common.py` myself rather than taking it on faith: the
  row's reason text and the question's `ask`/`options` text contain no stored-data-shape words
  (no "rewrite", "migrate", "stored shape"), no send-to-real-people words, no "personal"/"privacy"/
  "PII"/"consent", and no permission/role/limit words. Nobody is "part way through" a screen
  highlight (it is pure, un-stored client state). `two-way` is correct.
- **Question block:** `q.legal-repository-field-highlight-clears-on-switch` has `ask`, 2 options,
  a `recommended` matching `default_if_no_answer`, `door: two-way`, `who: [engineering]`,
  `status: open`, and `blocks: [screen.repository-details.custom-field.k.switch-document]` — the
  row it blocks is the row itself, present in cases.md section 7. Complete.
- **Finding:** none.

### screen.repository-details.custom-field.k.doc-file-kind — holds
- **Answer:** `unknown`, consistent with the source re-read in section 2 above.
- **Door:** same `DOOR_WORDS` check against the row's reason and the question's `ask`/`options`
  text — no stored-data, send, privacy or permission words; a silent no-op vs. a one-line note is
  a pure screen-copy choice. `two-way` is correct.
- **Question block:** `q.legal-repository-field-highlight-doc-file-kind` has `ask`, 2 options, a
  `recommended` matching `default_if_no_answer`, `door: two-way`, `who: [engineering, product]`,
  `status: open`, and `blocks: [screen.repository-details.custom-field.k.doc-file-kind]`.
  Complete.
- **Finding:** none.

## 4. Findings table

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.closeto-vs-70-percent | unclear | book:prd/part-6-vault/legal-repository-field/00-about.md "status: answered" / "answer: a text similarity of 70% or more between the edited value and the value read — ... Decided by Sujal Aggarwal, 2026-11-14" (question `q.legal-repository-field-how-close-an-edit-is`, the hard part's own `becomes` target) | no | open |
| r1.02 | (procedural, not a row or hard part) | unclear | slice:prd-work/notes/skills-todo.md "todo.956154 ... the finder, judge and fresh case-reviewer roles could not be split across separate Agent calls as the card requires; one agent did all three roles in sequence" — and this slice's cases.md/hard-parts.md/finders/limits.md were observed to disappear from disk mid-round (git status shows them untracked, so not a tracked change) | no | open |

## 5. Conclusion

No blocking findings. All 7 kept hard parts hold under a fresh, independent re-read of every
cited source file (not taken from the file that existed before this round, which was not written
by an independent reviewer per `todo.956154`): every quote verified verbatim, every book-id claim
checked against the current book, and every `becomes` target correctly scoped (2 route to the two
section-7 case rows, which I also both checked directly; 4 route to plain-English proof targets
not yet formalised as `proof.*` rows, consistent with this being decide-cases' output rather than
write-proofs'; 1 routes to a pre-existing book question). Both section-7 rows' answers, doors and
question blocks are correct and complete. Two non-blocking items are written up for the person
routing this back: (r1.01) the one book question `hp.closeto-vs-70-percent` routes to has just
been re-answered with the same "70%" wording that does not match the shipped `closeTo` formula,
so the mismatch this hard part flags has no open question tracking it any more; (r1.02) this
slice's own `cases.md`/`hard-parts.md`/`finders/`/`limits.md` disappeared from this worktree
partway through this round, most likely from a concurrent sibling session re-running an earlier
decide-cases step on the same slice folder (consistent with the already-logged `todo.956154`) —
worth confirming the slice folder is in a stable, single-writer state before this review is acted
on.
