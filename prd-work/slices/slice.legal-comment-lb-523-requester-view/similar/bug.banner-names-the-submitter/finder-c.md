---
slice: slice.legal-comment-lb-523-requester-view
bug: bug.banner-names-the-submitter
finder: finder-c
angle: by code
kind_of_miss: a screen draws a person's name in its own chrome with no row saying whose name it is
---

In my own words: a screen puts a name (or "You", or a sample name) in its frame, and no book row says
whose name that is, so the code picks one (a record's person, a stored literal, a sample) and it can be
the wrong person for the viewer. Walked: grep of fe:clavia, fe:word, fe:data for "Signed in", "You",
"(you)", who_label, submitter_name, owner, by, authorName, and the prototype sample names.

| place | why it may be the same miss |
|---|---|
| screen.rail | the rail's foot draws the signed-in person's face and name, but screen.rail's rows are controls only and none says whose name it is: fe:clavia/Shell.tsx "const signedInName = me.name?.trim() \|\| 'Signed in'"; the code comment says the same slot named Roger to everybody until LB-106 |
| screen.requester-portal | the "Legal needs something from you" box names a person and says "you" to whoever is viewing, though it is drawn on `waiting_on === 'requester'` only, so a stakeholder or a lawyer previewing reads an ask meant for the submitter; no row says whose name or whose "you": fe:clavia/intake/RequesterPortal.tsx "{lastFromLegal.who_label ?? 'Legal'} · {when(lastFromLegal.at)}" |
| screen.requester-portal.comment-reply | each Messages line is headed "You" or a name, chosen by viewer id against the submitter by id only; no row says who "You" is for a stakeholder, and an unnamed line falls back to the word Legal: fe:clavia/intake/RequesterPortal.tsx "{mine ? 'You' : (m.who_label ?? 'Legal')}" |
| feat.intake-requester-view.scope.branding | the requester view's banner hard-codes the sample workspace name beside the Signed in line; scoped out, but no row says whose name it is (legal-request.r.the-company-name-comes-from-settings-general names Settings for envelopes only): fe:clavia/intake/RequesterPortal.tsx "<span>Lumen Legal</span>" |
| screen.request-page | the request header names the record's person with a fallback string; no screen row for the header line says whose name it is or what shows when none is stored: fe:clavia/intake/RequestPage.tsx "From {submitter ?? 'someone in the business'}" |
| screen.request-page.tab-activity | an activity line is headed "You", a name, or Clavia, and a line with no who_label is drawn as Clavia, so a person's line can be credited to the agent; no row says whose name heads a line: fe:clavia/intake/RequestPage.tsx "const who = row.who_label ?? 'Clavia'" · fe:clavia/intake/RequestPage.tsx "const name = e.isClavia ? 'Clavia' : mine ? 'You' : e.who" |
| legal-comment.l.author | the comment pane draws "You" for the reader and the viewer's own face on the composer, with "You" as the face's name when the session has none; no row says whose name the composer and thread heads show: fe:clavia/intake/CommentsPane.tsx "const myName = (people: People) => people.me.name?.trim() \|\| 'You'" |
| screen.publish-playbook-dialog.who-can-view | the "Who has access" owner row is always suffixed "(you)" whoever is viewing, and falls back to the viewer's own name and email when the owner's are not loaded, so a non-owner editor reads themself as owner: fe:clavia/playbooks/PublishPlaybookDialog.tsx "const ownerName = names.get(ownerId ?? '') ?? meName ?? ''" · fe:clavia/playbooks/PublishPlaybookDialog.tsx "{ownerName} (you)" |
| obj-lb-playbook.f.owner-user-id | same dialog: the owner row draws a name from owner-user-id, else the viewer's; no row says the row names the owner, not the viewer (see the line above) |
| screen.templates-list.new-template | a blank template is stored with the literal "You" as owner, and the Templates list's Owner column draws it for every viewer, so other people see "You" for someone else's template; legal-template has no owner field in the book: fe:clavia/templates/NewTemplateDialog.tsx "owner: 'You'," · fe:clavia/templates/TemplatesListScreen.tsx "render: (t) => <OwnerCell name={t.owner} />" |
| screen.web-review | a clause note is saved with the literal "You" as its author, so it reads "You" to whoever opens the review later; no row says whose name a note shows (nearest: obj-lb-contract-review-clause.f.decided-by): fe:clavia/screens/ReviewScreen.tsx "addNote(m, clauseKey, { text, audience, by: 'You' })" |
| obj-lb-contract-review-clause.f.decided-by | same note: the book keeps who decided by id, but the screen draws a stored "You" instead of that person (see the line above) |
| screen.vault-page.ask-clavia | file rows say "Added by" and the list's Owner a hard-coded sample name; part-6-vault has no page, so no row says whose name it is: fe:clavia/vault/VaultPage.tsx "`Added by ${f.by}`" · fe:clavia/data/vaults.ts "\"by\": \"Roger Bennett\"," |
| screen.bot-turn | a canned reply names a sample person as the one who can sign, and a source row is credited to the same sample name, whoever asks: fe:clavia/chat/planner.ts "Roger can sign it today" · fe:clavia/chat/planner.ts "meta: 'Roger Bennett'" |
| legal-request.r.one-company-docusign-account-connected-by-admins | the nearest id for connectors: a connector is stored as connected "by: 'You'" and shown as "Connected by You" to every later viewer; seeded ones name sample people; Settings connectors have no book page: fe:clavia/settings/ConnectorDetailPage.tsx "setStatus(connector.id, { st: 'on', by: 'You'," · fe:clavia/settings/ConnectorDetailPage.tsx "{' · '}Connected by {status.by} on {dayStr}" |
| screen.request-page.open-in-word | nearest id for the Word pane's sign-in sheet (no book page): it says "Signed in as" the typed login and greets a first name guessed from it, not the session's name: fe:word/WordSignIn.tsx "{typed ? <p className=\"wsi-done-as\">Signed in as {typed}</p> : null}" |
| screen.thread-screen.share | the Share list tags one row "you" by selfId; no row says which person "you" marks or what shows when the session matches no person: fe:clavia/chat/ShareChat.tsx "{p.key === selfId ? <span className=\"sh-you\">you</span> : null}" |
| screen.playbooks-list-screen.share | same "you" tag in the playbook share dialog with no row saying whose: fe:clavia/playbooks/playbookRowDialogs.tsx "{p.key === selfId ? <span className=\"sh-you\">you</span> : null}" |
| screen.request-artifact | the Submit with AI summary names the viewer by first name from the session, with the label "Signed in" as a stand-in; no row says the summary names the signed-in person: fe:clavia/intake/RequestArtifact.tsx "const first = me === SIGNED_IN_UNKNOWN ? me : me.split(' ')[0]!" |
