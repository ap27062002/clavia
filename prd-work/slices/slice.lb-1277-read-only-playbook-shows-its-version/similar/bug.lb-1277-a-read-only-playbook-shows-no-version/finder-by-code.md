---
slice: slice.lb-1277-read-only-playbook-shows-its-version
bug: bug.lb-1277-a-read-only-playbook-shows-no-version
finder: lb-1277-finder-by-code
angle: by code
kind_of_miss: a rule names one of two things a screen could be showing, and the book never says which one the screen shows, nor whose number a figure counts.
---

# Places the same miss may hide, read from the code

| place | why it may be the same miss |
|---|---|
| obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view | The same number is worked out a second time beside the header's: fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const viewVersion = viewNewest ? (comments.currentVersion ?? versions[last]?.number) : versions[current ?? last]?.number", and the rule never says the header and the panel agree on one version. Two computations of one number is the shape that let the header and the list drift here. |
| screen.request-doc-playbook.choose-playbook | The review pane's list counts clauses with the same every-clause-row read the Playbooks list used: fe:review/logic/livePlaybooks.ts "...(countsComplete ? { clauseCount: clauseCounts.get(id) ?? 0 } : {})", fed by fe:review/session/usePlaybookLibrary.ts "const counts = usePlaybookClauseCounts(keys)" — a non-owner's figure there can differ from the published version a run scores against, the same miss this ticket fixes on the Playbooks list. |
| obj-lb-playbook.r.the-list-says-what-went-wrong | The rule writes three reasons a Clauses cell is a dash and the code has a fourth: fe:clavia/playbooks/playbookListRules.ts "if (read.loading || read.error || !read.complete) return '—'" names the read's states alone, so a published version whose saved text cannot be read shows a dash no rule explains. |
| obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version | The Download builds the published version by looking its number up, the same lookup the new header mark makes: fe:clavia/playbooks/downloadPlaybook.tsx "const published = versions.find((v) => v.number === row.published_version)", and the rule says which version without saying the file names it. |
| obj-lb-playbook.r.a-link-opens-one-playbook | The link page opens "the published version at /playbooks/\<link name\>/details" and nothing says the link page's header marks that version either, though it is the page a person shares: fe:clavia/playbooks/PlaybookDetailsPage.tsx "openArtifact(playbookArtifact(key), { route: pathname, full: true, published: true, page: true, fromList })". |
| canvas.set-version.r.an-unreadable-version-is-not-opened | The failed pick is announced by a toast and nothing says what the header reads afterwards: fe:clavia/artifact/viewers/PlaybookArtifact.tsx "if (versions[i]?.snap.unreadable) return void toast(OPEN_VERSION_FAILED)" — the mark must keep naming the version the canvas stayed on, a fact no row states. |
