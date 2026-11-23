---
id: dec.2026-11-11.one-edit-line-per-version
kind: decision
title: One edited line per person per version per 10 minutes; an older version sets the last editor
status: agreed
---

# One edited line per person per version per 10 minutes; an older version sets the last editor

## 1. Question
Once every version is editable, an edit to an older version writes the usual edited line, naming the version (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The burst rule is one line per person per document per 10 minutes. When one person edits two versions of a document within 10 minutes, is that one line or two? And does an edit to an older version set the document's last editor, as any save does today?

## 2. Choice

```decision
id: dec.2026-11-11.one-edit-line-per-version
slice: slice.legal-document-every-version-editable
question: Once every version is editable, an edit to an older version writes the usual edited line, naming the version (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The burst rule is one line per person per document per 10 minutes. When one person edits two versions of a document within 10 minutes, is that one line or two? And does an edit to an older version set the document's last editor, as any save does today?
options: [one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save; one line per person per document per 10 minutes as today, naming the version of its first save, and the last editor is set as on any save; one line per person per version, and only an edit to the newest version sets the last editor]
chosen: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save
reason: pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save"
door: one-way
decided_by: person: Sujal Aggarwal, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-edit-in-place-burst-per-version]
cases: [legal-document.edit-in-place~legal-activity.l.request, hp.edit-line-burst-key-has-no-version]
row_answer: keep
changes: [legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document]
rule_text:
- legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document: **When** one person edits two versions of the same document within 10 minutes, **the system shall** write one edited line per person per version per 10 minutes, so each line names one version, and **shall** set the document's last editor on a save into an older version as on any save. Not built yet.
reference: pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save"
reference_option: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save
door_tests:
- stored data: yes, the Activity history line's burst lookup and its pointer now carry the version, a new shape for the history rows the request keeps
- people part way: no, an edit burst is 10 minutes long and holds nobody in a wait; a burst open at deploy simply ends
- deletes data: no, nothing is removed; the chosen option writes more lines, never fewer
- sends to real people: no, an Activity line is shown in the app and sends nothing
- money: no, nothing is charged
- law or privacy: no, the line names the same person and document a line names today
- permissions: no, the same people may edit
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document; it is not built yet.

### 1. Restate the case
Ana edits v2 of document D1 at 10:00 and v5 of D1 at 10:04. Is that one edited line on request R1's Activity or two, and does the v2 save set D1's last editor? Row: legal-document.edit-in-place~legal-activity.l.request. Hard part: hp.edit-line-burst-key-has-no-version.

### 2. Who is hurt, and how many
Everyone who reads a request's Activity to see who changed which version; each legal person who edits more than one version within 10 minutes (unknown: count on the tenant). The burst lookup reads at most 100 events (hp.edit-line-burst-key-has-no-version).

### 3. What the reference product does
The PM team is the reference. The answer row: pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save" (Sujal Aggarwal, 2026-11-11). Apoorva Ankit's 10A asks for a line that names the version: pm:answers.md "an edit to an older version writes the usual edited line naming the version". A line per document could name only one version, so 10A points at the same option.

### 4. What our code does today
The burst lookup matches on document and person only: be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json "str(asMap(p.ref).docId) == docId". The book's line rule is legal-document.edit-in-place.r.an-older-versions-edit-line-names-it.

### 5. Options
1. Chosen: each version gets its own burst line per person per 10 minutes, and every save, on any version, sets the last editor.
2. One line per person per document per 10 minutes, as today, naming the version of its first save.
3. One line per person per version; only an edit to the newest sets the last editor.

### 6. Cost to people part way through
Nobody waits on an edited line. A burst that started before the build ends within 10 minutes; under 1 the next save after the build starts a per-version burst.

### 7. Data shape and undo
Under 1 and 3 each Activity line points at a version and the burst lookup keys on it; lines already written stay as they are. Going back to option 2 leaves the per-version lines written meanwhile in the history. One-way: a person decided it.

### 8. Law and privacy
n/a: the line names the person and the document as today; no new personal data and nothing leaves the app.

### 9. Pick and why
Option 1, the person's answer: each line tells the truth about one version, as 10A asks. Pre-mortem: three months later a busy request shows an edit to v5 hidden because the lookup read only the last 100 events. Guard: the lookup filters by document, person and version before it counts, as the proof checks.

### 10. Proof that it works
Given document D1 on request R1 with v2 and v5 editable, and no edit by Ana in the last 10 minutes
When Ana saves an edit into v2 and, 4 minutes later, an edit into v5
Then R1's Activity has two edited lines by Ana, one naming v2 and pointing at v2, one naming v5 and pointing at v5, and D1's last editor is Ana
