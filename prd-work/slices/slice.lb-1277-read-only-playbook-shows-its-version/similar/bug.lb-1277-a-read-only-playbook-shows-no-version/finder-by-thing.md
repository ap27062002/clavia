---
slice: slice.lb-1277-read-only-playbook-shows-its-version
bug: bug.lb-1277-a-read-only-playbook-shows-no-version
finder: lb-1277-finder-by-thing
angle: by thing
kind_of_miss: a rule names one of two things a screen could be showing, and the book never says which one the screen shows, nor whose number a figure counts.
---

# Places the same miss may hide, read by thing

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | This rule already had to say which version the panel is about ("only the threads left on that version"), and its count reads a version number worked out a second way: fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const viewVersion = viewNewest ? (comments.currentVersion ?? versions[last]?.number) : versions[current ?? last]?.number". Two places working the same number out separately is exactly what this ticket fixed for the header mark, and the rule says nothing about the header showing the version the panel is about. |
| obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | The rule says which version a Download gives — "the owner the current draft and anyone else the published version" — and nothing says the file it makes names that version, though the code looks the published version up by number to build it: fe:clavia/playbooks/downloadPlaybook.tsx "const published = versions.find((v) => v.number === row.published_version)". A person holding two downloads of one playbook cannot tell them apart. |
| obj-lb-playbook.f.published-version | The field row says "the version reviews use" and nothing on any screen is bound to it as what the reader is shown; the header mark this ticket adds is the first screen statement of it, so the field is the thing where the same silence lived. |
| screen.request-doc-playbook.choose-playbook | The control row reads "the playbooks this person may see, each with its clause count" — a figure with no statement whose clauses it counts, the same miss as the Clauses cell: fe:review/logic/livePlaybooks.ts "...(countsComplete ? { clauseCount: clauseCounts.get(id) ?? 0 } : {})" counts every clause row of the playbook, while a run reads the published version's clauses. |
| obj-lb-playbook.r.the-list-says-what-went-wrong | This row lists every reason a Clauses cell shows a dash — out, failed, cut — and the dash this ticket needs for a published version whose saved text cannot be read is a fourth reason no row names: fe:clavia/playbooks/playbookListRules.ts "return published ? snapshotClauseCount(published) : undefined". A figure whose unknown case is not written is the same hole. |
| canvas.set-version.r.an-unreadable-version-is-not-opened | The rule keeps the canvas on the version it was reading and says so, and nothing says what the header mark reads while that is on screen — the version it stayed on, not the one that failed. |
