---
id: dec.2026-11-15.repository-download-group-zip-name-sanitization
kind: decision
title: A group .zip's file names also strip a trailing dot or space and cap the base name's length
status: agreed
skill_version: git:3c1df3f5 files:a85c1012
---

# A group .zip's file names also strip a trailing dot or space and cap the base name's length

## 1. Question
The .zip's own file-name sanitizer (`n_grp`) only replaces the Windows-reserved characters
(`\ / : * ? " < > |`); it leaves a trailing dot or trailing space on a document's name untouched,
and caps the base name at no length. Because `n_grp` always appends a non-blank extension
(`base + '.' + ext`), a trailing dot or space on the base name never makes the produced entry name
itself end in a dot or space (`"Order Form."` becomes `"Order Form..pdf"`, which Windows and macOS
both create and open), so that case is a cosmetic double-dot name, not an unopenable one. A very
long title is the real risk: it can overrun a real path or path-segment limit on Windows or some
file systems, which can make an entry fail to create or extract. Should the sanitizer also strip a
trailing dot or space (for a clean visible name) and cap the base name at a fixed length (for a
real limit), or is the current Windows-reserved-character replacement the whole of "as a computer
does" for this version?

## 2. Choice

```decision
id: dec.2026-11-15.repository-download-group-zip-name-sanitization
slice: slice.legal-repository-document-download-group-edge
question: The .zip's own file-name sanitizer only replaces the Windows-reserved characters; it leaves a trailing dot or trailing space on a document's name untouched, and caps the base name at no length. Should the sanitizer also strip a trailing dot or space and cap the base name at a fixed length before the extension, or is the current Windows-reserved-character replacement the whole of "as a computer does" for this version?
options: [also strip every trailing dot or space from the base name (repeating the strip until none remain, and falling back to the placeholder base name "Document" if stripping leaves it empty), cap the result at a fixed length (for example 150 characters) before the extension, truncating a longer name, and strip any trailing dot or space the cut itself leaves (falling back to "Document" if that leaves it empty too); leave the sanitizer as built: only the Windows-reserved characters are replaced, with no length cap and no trailing-dot-or-space strip]
chosen: also strip every trailing dot or space from the base name (repeating the strip until none remain, and falling back to the placeholder base name "Document" if stripping leaves it empty), cap the result at a fixed length (for example 150 characters) before the extension, truncating a longer name, and strip any trailing dot or space the cut itself leaves (falling back to "Document" if that leaves it empty too)
reason: the rule promises file names apart "as a computer does." `n_grp`'s own code (`base = str(d.name).replaceAll(the Windows-reserved-character regex, '-')`, then always `base + '.' + ext` with `ext` falling back to `'pdf'` and so never blank) means the produced entry name never itself ends in a dot or space either way — a base of "Order Form." already becomes "Order Form..pdf", which ends in "f", not ".", and is an ordinary, creatable, extractable name on Windows and macOS (a multi-dot name such as "archive.tar.gz" is routine). So stripping the trailing dot or space is not needed to make an entry openable; the real reason to keep it is that without it, a document named with a trailing dot reads as a confusing double-dot name ("Order Form..pdf") that looks like a mistake, so stripping it keeps the visible file name clean. The length cap is the half that is independently required: `legal-repository-document.f.name` states no maximum, and an overlong base name can exceed a real path or path-segment limit on Windows or some file systems, which can make an entry fail to create or extract. Cutting to 150 characters can itself land on a dot or space (whatever character of the already-stripped base happens to sit at that position), which would reintroduce the same confusing trailing character the first strip removed; so the strip runs a second time, on the cut result, before the extension is added. Both parts are kept, each for its own real reason, with no PM text saying otherwise; accepted by Sujal Aggarwal (lead's chat), 2026-11-15, who also picked this exact order (strip, cap, re-strip) for rv2.01.
door: two-way
decided_by: make-decisions agent
date: 2026-11-15
answers: [q.legal-repository-document-download-group-zip-file-name-sanitization]
cases: [legal-repository-document.download-group.k.zip-name-sanitization, hp.zip-name-sanitizer-incomplete]
changes: [legal-repository-document.download-group.r.files-in-the-zip-are-named-apart]
row_answer: keep
rule_text:
- legal-repository-document.download-group.r.files-in-the-zip-are-named-apart: **When** a .zip is built, **the system shall** name it after the group, "<group>.zip", put a document that holds several Counterparty names into the .zip of every one of those names' groups, name each file after its document with its format's extension once its base name has had every trailing dot or space stripped (stripping repeated until none remain, with the placeholder base name "Document" used if stripping leaves it empty), then been shortened to 150 characters if longer and had any trailing dot or space that cut leaves also stripped (again falling back to "Document" if that leaves it empty), unchanged by how many Counterparty names the document holds, and give a second file of the same name " (1)" before the extension, as a computer does.
reference: silent: whether "as a computer does" also means stripping a trailing dot or space and capping the base name's length
read:
- pm:request-2026-11-12-repository.md
- pm:request-2026-11-13-repository-failed-files.md
- pm:answers.md
searched: [zip file name sanitization, trailing dot or space, file name length cap, Windows reserved characters]
reference_option: none
door_tests:
- stored data: no, nothing new is saved; the sanitizer only changes the computed entry name written into the .zip at download time, and the document's own stored legal-repository-document.f.name is read as is and kept unchanged on the record
- people part way: no, no touched action is on a thing that people part way through reach; nobody is waiting part way through a download
- deletes data: no, nothing is removed
- sends to real people: no, the .zip goes only to the browser of the person who asked (legal-repository-document.download-group.k.outside)
- money: no, nothing is charged
- law or privacy: no, no personal data is read or shown; the sanitizer only reshapes a computed file-system name from a field the Legal user already set
- permissions: no, the same roles (actor.lawyer, actor.legal-admin) may download; no action a person may take is limited, slowed or gated by this change, only the shape of a generated string
may_change_if: a future version lets the Legal user see or choose the .zip's internal file names, and the 150-character cap turns out to hide information they need
```

## 3. Why

### 1. Restate the case
Trigger: a Legal user (for example Ana) picks Download ZIP on a group whose documents include one
named with a trailing full stop (for example `"Order Form."`) or a title longer than 150
characters. Result under the chosen option: the .zip entry for the trailing-dot document drops the
trailing dot so the visible name reads cleanly (`"Order Form.pdf"`, not `"Order Form..pdf"`), and
the entry for the overlong document is shortened before adding the extension so it stays inside a
real path limit. Rows: `legal-repository-document.download-group.k.zip-name-sanitization`. Hard
part: `hp.zip-name-sanitizer-incomplete`.

### 2. Who is hurt, and how many
Two different groups, for two different reasons. (a) Any document whose stored name
(`legal-repository-document.f.name`) ends in a trailing dot or space: not actually unopenable
either way (`n_grp` always appends a non-blank extension, so the entry name itself never ends in a
dot or space), but without the strip its .zip entry shows a confusing double-dot or
trailing-space-before-dot name. (b) Any document whose stored name exceeds a safe path length: this
one is a real, if rare, failure — an overlong entry name can fail to create or extract on Windows
or some file systems. `legal-repository-document.f.name` states no maximum length today, so the
count for both is unknown: count on the tenant (0 documents exist today, since nothing in this
slice is built yet). The 150-character cap only trims the rare document whose stored name is
unusually long; the strip touches only a document whose name happens to end in a dot or space.

### 3. What the reference product does
Silent. The PM request that this rule's own sources quote
(`pm:request-2026-11-12-repository.md "<group>.zip; each file named after its document; a second
file of one name gets (1) before the extension"` and `"Its name gets a number, the way a computer
names repeated downloads"`) only describes the overall naming scheme and the duplicate-number
rule; it never mentions a trailing dot, a trailing space, or any length cap on a document's name.
`pm:request-2026-11-13-repository-failed-files.md` (the reference page `list_open.py` names first)
is about the upload-failure summary card, not .zip naming, and never mentions the sanitizer either.
`pm:answers.md` has no row on this. I opened all three and found no page that covers the case.

### 4. What our code does today
`ours: no-code-yet` for the whole `legal-repository-document.download-group` action (front matter),
so there is no "today" behaviour running in the app yet. The planned `n_grp` automation (not yet
deployed) only does this: be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_39.json "base = str(d.name).replaceAll(", a replace of the Windows-reserved characters with '-', which replaces only the
Windows-reserved characters and neither strips a trailing dot/space nor caps length.

### 5. Options
1. **Also strip every trailing dot or space from the base name (repeating the strip until none
   remain, and falling back to the placeholder base name "Document" if stripping leaves it empty),
   cap the result at a fixed length (for example 150 characters) before the extension, truncating
   a longer name, and strip any trailing dot or space the cut itself leaves (falling back to
   "Document" if that leaves it empty too).** Every produced .zip entry keeps a clean visible name
   with no confusing double-dot, even one the 150-character cut would otherwise create; is never a
   bare extension with no title; and stays inside a real path limit. A very long or oddly-punctuated
   document title is shortened or trimmed inside the .zip only, never on the stored record.
2. **Leave the sanitizer as built: only the Windows-reserved characters are replaced, with no
   length cap and no trailing-dot-or-space strip.** Keeps the planned code exactly as written; a
   document named with a trailing dot still produces a working but confusing double-dot entry name,
   and a document with an unusually long title can still produce a .zip entry that fails to create
   or extract on Windows or some file systems, with no error shown to the Legal user who downloaded
   it.

### 6. Cost to people part way through
None: no touched action is on a thing that people part way through reach (cases.md section 4), and
a download writes nothing, so nobody is moved mid-way through anything by either option.

### 7. Data shape and undo
Nothing is stored under either option. The sanitizer runs only at .zip-build time, on a name
already held in `legal-repository-document.f.name`; it changes only the computed entry name
written into that one .zip file, never the stored record. The choice is fully reversible at any
time, with no data loss, since no row anywhere holds the sanitized name.

### 8. Law and privacy
n/a: the sanitizer touches no personal data, consent or contact data; it only reshapes a
file-system-safe string computed from a field the Legal user already set and already sees on
screen.

### 9. Pick and why
Picked: also strip every trailing dot or space from the base name, repeating until none remain and
falling back to the placeholder "Document" if nothing is left; cap the result at 150 characters
before the extension; then strip any trailing dot or space that cut itself leaves, again falling
back to "Document" if that leaves it empty. The two main parts (strip, cap) are kept for two
different, honest reasons, not one overstated reason. `n_grp` always appends a non-blank extension
(`base + '.' + ext`, `ext` falling back to `'pdf'`), so a base name ending in a dot or space never
actually makes the produced entry name itself end in a dot or space — `"Order Form."` already
becomes the perfectly openable `"Order Form..pdf"` even with no strip at all, so a computer can
create and open the entry either way. The strip is kept anyway because `"Order Form..pdf"` is a
confusing double-dot name that looks like a mistake, not because it is otherwise unopenable;
stripping keeps the visible name clean. A single strip is not enough on its own: a base name made
only of dots or spaces (for example `"..."`) would still end in a dot after one pass, so the strip
repeats until none remain, and a base that strips down to nothing falls back to the placeholder
"Document" rather than producing a bare `".pdf"` entry with no visible title. The length cap is the
half that is actually required to keep every entry openable: `legal-repository-document.f.name`
states no maximum, and an overlong base name can exceed a real path or path-segment limit on
Windows or some file systems, which can make an entry fail to create or extract. Found in round 2
of review (`rv2.01`): cutting the already-stripped base to exactly 150 characters can itself land on
a dot or a space, if that character of the base happens to sit at position 150 — reintroducing the
very confusing-trailing-character problem the first strip removed, for exactly this class of name.
Resolved by the person (Sujal Aggarwal, lead's chat, 2026-11-15, picking option (a) of the two the
reviewer named): strip the cut result a second time, after the cap, so the order is strip, cap,
strip again — never leaving a cut result trailing in a dot or space. Pre-mortem: three months later,
two documents in the same group are both named entirely of dots or spaces before upload; both fall
back to "Document", both still collide, and the existing duplicate-number rule (`" (1)"`) is the
only thing that keeps their .zip entries apart. Guard: this is already covered — the
duplicate-number rule runs on every produced base name, placeholder included, so two documents that
both become "Document" still land as `"Document.pdf"` and `"Document (1).pdf"`, with no new rule
needed. Second pre-mortem: a document's name is exactly 151 characters with a space at position
150; the cut gives a base name ending in a space, and the second strip removes it, so the final
base name is 149 characters, one shorter than the cap — the cap is a ceiling, not a promise of
exactly 150 characters, and no rule anywhere promises an exact length, so this is not a fault.

### 10. Proof that it works
Given a document named `"Order Form."` (a trailing full stop), a second document named `"..."`
(three dots and nothing else), a third document named a 300-character title, and a fourth document
whose name is built so that its 150th character is a space, all sit in the "Acme Corp" group
When Ana picks Download ZIP on the Acme Corp group
Then the saved `Acme Corp.zip` holds an entry named `Order Form.pdf` (the trailing dot stripped, so
the name reads cleanly instead of `Order Form..pdf`), an entry named `Document.pdf` (the
placeholder, since stripping `"..."` leaves nothing), an entry whose base name is shortened to 150
characters before its extension so it stays within Windows' and macOS' path limits, and an entry
for the fourth document whose base name is shortened to 150 characters and then has its new
trailing space stripped (149 characters, not 150), so it ends in a visible character, not a space;
all four entries open without error on Windows and macOS, and none reads as a confusing double-dot
or trailing-space name.
