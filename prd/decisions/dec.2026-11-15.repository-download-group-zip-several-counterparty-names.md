---
id: dec.2026-11-15.repository-download-group-zip-several-counterparty-names
kind: decision
title: A group .zip files a document under every one of its Counterparty names, with the file name unchanged
status: agreed
skill_version: git:3c1df3f5 files:a85c1012
---

# A group .zip files a document under every one of its Counterparty names, with the file name unchanged

## 1. Question
A group's .zip download names each file, and a group can be grouped by Counterparty. For a
document with several Counterparty names, which name does a .zip grouped by Counterparty file it
under, and does the file name itself show more than one name?

## 2. Choice

```decision
id: dec.2026-11-15.repository-download-group-zip-several-counterparty-names
slice: slice.legal-repository-document-download-group-edge
question: A group's .zip download names each file, and a group can be grouped by Counterparty. For a document with several Counterparty names, which name does a .zip grouped by Counterparty file it under, and does the file name itself show more than one name?
options: [filed under every one of its names, once per name, with the file name unchanged; filed under its first name only, with the file name unchanged; filed under every name, with every name joined into the file name]
chosen: filed under every one of its names, once per name, with the file name unchanged
reason: the companion question on the Counterparty filter chip, search and grouping (q.legal-repository-document-several-counterparty-names-filters-and-groups) is recommended the same way, "match or group under every one of its names," so a document with several Counterparty names already appears in every one of its Counterparty groups on the list screen; a group .zip built from that same grouping should hold the same documents the group shows, so it files the document under every name too, each copy keeping the one file name the single-name rule already gives it. Accepted by Sujal Aggarwal, lead's chat, 2026-11-15.
door: two-way
decided_by: make-decisions agent
date: 2026-11-15
answers: [q.legal-repository-document-several-counterparty-names-zip-names]
cases: [hp.several-counterparty-names-zip-naming-open]
changes: [legal-repository-document.download-group.r.files-in-the-zip-are-named-apart]
row_answer: keep
rule_text:
- legal-repository-document.download-group.r.files-in-the-zip-are-named-apart: **When** a .zip is built, **the system shall** name it after the group, "<group>.zip", put a document that holds several Counterparty names into the .zip of every one of those names' groups, name each file after its document with its format's extension once its base name has had every trailing dot or space stripped (stripping repeated until none remain, with the placeholder base name "Document" used if stripping leaves it empty), then been shortened to 150 characters if longer and had any trailing dot or space that cut leaves also stripped (again falling back to "Document" if that leaves it empty), unchanged by how many Counterparty names the document holds, and give a second file of the same name " (1)" before the extension, as a computer does.
reference: silent: which Counterparty name a group's .zip files a several-name document under, and whether its file name shows more than one name
read:
- pm:request-2026-11-14-repository-hitansh-answers.md
searched: [several counterparty names zip, counterparty group zip naming, LB-788 counterparty, download group file names]
reference_option: none
door_tests:
- stored data: no, nothing new is saved; legal-repository-document.f.counterparty already holds a list of names, decided by dec.2026-11-14.a-document-may-hold-several-counterparty-names, and this choice only says which of those already-held names a .zip build reads to group and file a document under, and what the zip entry name reads
- people part way: no, no touched action is on a thing that people part way through reach
- deletes data: no, nothing is removed
- sends to real people: no, the .zip goes only to the browser of the person who asked (legal-repository-document.download-group.k.outside)
- money: no, nothing is charged
- law or privacy: no, the document's Counterparty names are already shown today on its details page and in the single-name .zip grouping; filing the same already-visible name under more than one group adds no new personal or private data to what is shown
- permissions: no, the same roles (actor.lawyer, actor.legal-admin) may download; no action a person may take is limited, slowed or gated by this change, only which .zip(s) a document's file lands in
may_change_if: q.legal-repository-document-several-counterparty-names-filters-and-groups is answered the other way (match or group under its first name only); the two should stay consistent
```

## 3. Why

### 1. Restate the case
Trigger: a Legal user (for example Ana) picks Download ZIP on a Counterparty group, where a
document in that group holds more than one Counterparty name (allowed since Atlas LB-788,
`dec.2026-11-14.a-document-may-hold-several-counterparty-names`). Named record: document D,
"Tri-Party MSA," holds Counterparty names Acme Corp and Beta LLC. Result under the chosen option:
D's file is put into both the Acme Corp group's .zip and the Beta LLC group's .zip, named the same
in each, `Tri-Party MSA.pdf`, with no change to show it has two names. Hard part:
`hp.several-counterparty-names-zip-naming-open`.

### 2. Who is hurt, and how many
Any document that holds two or more Counterparty names and sits in a Counterparty-grouped .zip
download. Count: unknown, and will grow as Legal Admins and Lawyers record contracts signed by
more than one other company (the feature this question follows from, LB-788, exists precisely to
let that happen); today it is zero, since nothing in this slice or `set-counterparty` is built yet
(`ours: no-code-yet`).

### 3. What the reference product does
Silent. The PM team (Hitansh Chandra, on Atlas LB-788,
`prd-work/pm/request-2026-11-14-repository-hitansh-answers.md "B: allow several Counterparty names
on one document (same as LB-772)."`) only decided that a document may hold several names; the same
reply names nothing about how a group's .zip should file or name such a document, and the decision
page built from it (`dec.2026-11-14.a-document-may-hold-several-counterparty-names.md`) says in its
own "Why" section that this exact question is "not settled by this answer and stays open." I opened
that reply, that decision page, `download-group.md`, `set-counterparty.md`, and the
`legal-repository-document.f.counterparty` field row in `00-about.md`; none of them states an
answer for the .zip case.

### 4. What our code does today
ours: no-code-yet for legal-repository-document.download-group and
legal-repository-document.set-counterparty alike, so nothing runs today. The naming rule's code
(`n_grp`, not yet deployed) groups and names by a single stored counterparty value; it has no
branch yet for a document whose legal-repository-document.f.counterparty holds more than one
name, since that held list only exists from the dec.2026-11-14.a-document-may-hold-several-counterparty-names answer forward.

### 5. Options
1. **Filed under every one of its names, once per name, with the file name unchanged.** A
   several-name document's file appears once in each of its Counterparty groups' .zips; inside
   each one it is named exactly as the single-name rule already names it.
2. **Filed under its first name only, with the file name unchanged.** A several-name document's
   file appears in only one .zip, the one for its first stored name; a Legal user downloading a
   different one of its Counterparty groups never finds it, even though the list screen (if
   answered the recommended way) would have shown the document grouped there too.
3. **Filed under every name, with every name joined into the file name.** A several-name
   document's file appears in every one of its groups' .zips, same as option 1, but each file's
   name is changed to show every Counterparty name, breaking the single-name naming rule's own
   promise that "each file [is named] after its document."

### 6. Cost to people part way through
None: no touched action is on a thing that people part way through reach (cases.md section 4), and
the hard part itself is wiring-only, so no part-way state is touched by any of the three options.

### 7. Data shape and undo
Nothing new is saved. `legal-repository-document.f.counterparty` already holds a list of names,
decided by `dec.2026-11-14.a-document-may-hold-several-counterparty-names`; this choice only says
which of those already-held names a .zip build reads to decide which group(s) to file a document
under, and what the zip entry's own name reads. No field is touched again here, and the choice can
be switched to either other option later with no data loss, since nothing about it is persisted
anywhere.

### 8. Law and privacy
n/a: a document's Counterparty names are already shown today on its details page, in the
Counterparty chip, and in the single-name .zip grouping the book already decided
(`legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered`). Filing the
same already-visible name under a second group, for a document that holds a second name, shows no
new personal or private data; it changes only which .zip(s) hold a copy of the same file.

### 9. Pick and why
Picked the recommended option: filed under every one of its names, once per name, with the file
name unchanged. The companion question on filters and grouping
(`q.legal-repository-document-several-counterparty-names-filters-and-groups`) is recommended the
same way for the list screen, "match or group under every one of its names"; keeping the .zip's
grouping consistent with the list's grouping means a Legal user who sees a several-name document
sitting under a Counterparty group on screen also finds it in that same group's .zip — the .zip
stays a faithful download of what the group shows, which is the whole point of
`legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered`. Pre-mortem: three
months later, a Legal Admin downloads both the Acme Corp and Beta LLC .zips for an audit and is
confused to find the identical `Tri-Party MSA.pdf` in both, thinking it was duplicated by mistake.
Guard: this mirrors a document already appearing twice in the on-screen grouped list today (once
per Counterparty group, if the filters-and-groups question is answered the same way), so Legal
users are already expected to see a several-name document more than once; no new message is needed
for the .zip, since the file's own name never changes to suggest it is anything other than the
same one document. Accepted by Sujal Aggarwal, lead's chat, 2026-11-15.

### 10. Proof that it works
Given document "Tri-Party MSA" holds Counterparty names Acme Corp and Beta LLC, and the list is
grouped by Counterparty
When Ana picks Download ZIP on the Acme Corp group, and separately picks Download ZIP on the Beta
LLC group
Then `Acme Corp.zip` holds `Tri-Party MSA.pdf`, and `Beta LLC.zip` also holds `Tri-Party
MSA.pdf`, each named identically and neither file name showing both Counterparty names.
