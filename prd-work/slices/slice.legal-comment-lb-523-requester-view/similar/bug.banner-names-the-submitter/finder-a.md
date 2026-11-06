---
slice: slice.legal-comment-lb-523-requester-view
bug: bug.banner-names-the-submitter
finder: finder-a
angle: by screen
kind_of_miss: a screen draws a person's name in its own chrome with no row saying whose name it is
---

In my words: the screens pages list controls only, so any fixed text in a screen's frame (a banner, a header line, a "you" tag, an owner or "from" label, an avatar) that prints a person's name has no row saying which person it is: the signed-in session, the record's submitter, its owner, or a fallback. Code then takes whichever name is nearest, as the requester view's banner did.

Walked: every screen in prd/screens/part-1-chat.md, part-2-playbooks.md, part-3-templates.md, part-4-requests.md, part-7-contracts.md, and each screen's code for names drawn outside a listed control.

| place | why it may be the same miss |
|---|---|
| screen.rail | the rail's foot draws the signed-in person's face and name, with "Signed in" as a fallback, and no screen.rail.* row covers it: fe:clavia/Shell.tsx "<span className=\"rail-user-name\">{signedInName}</span>" |
| screen.publish-playbook-dialog | the Who has access block prints the owner's name followed by a fixed "(you)" whoever opened the dialog, so an admin publishing someone else's playbook sees the owner marked "you". No row covers it: fe:clavia/playbooks/PublishPlaybookDialog.tsx "{ownerName} (you)" |
| screen.share-playbook-dialog | People with access draws the owner row with an Owner tag and a "you" tag on the signed-in person. No row says whose row is the owner's or which person gets "you"; only the count has a k row: fe:clavia/playbooks/playbookRowDialogs.tsx "{p.key === selfId ? <span className=\"sh-you\">you</span> : null}" |
| screen.requester-portal | the same screen as the bug: its header also draws "<holder> has this" with a face, and "Waiting on you", where "you" is whoever opened it (legal previewing it, or a stakeholder). No row for either: fe:clavia/intake/RequesterPortal.tsx "<span>{holder.name} has this</span>" |
| screen.requester-portal.comment-reply | the Messages list labels lines and comments "You" for whoever is viewing, not always the submitter. The code says so, but the row gives the words of the Reply control only: fe:clavia/intake/RequesterPortal.tsx "\"You\" is whoever this view is for, not always the person who asked" |
| screen.request-page | the header meta line prints "From <submitter>", falling back to "someone in the business", and the details show a Submitted by cell. No row says whose name it is or what the fallback is: fe:clavia/intake/RequestPage.tsx "From {submitter ?? 'someone in the business'}" |
| screen.request-page.tab-activity | each activity line names its writer as Clavia, "You" when it matches the session, or the stored who. No row says how the name is chosen: fe:clavia/intake/RequestPage.tsx "const name = e.isClavia ? 'Clavia' : mine ? 'You' : e.who" |
| screen.request-page.comment-reply | the comments pane prints authors, repliers and the assignee picker as "You" or a name, and falls back to "You" when the session has no name. No row says whose name each place prints: fe:clavia/intake/CommentsPane.tsx "const myName = (people: People) => people.me.name?.trim() \|\| 'You'" |
| screen.request-page.comment-status | the head of a thread carries the assignee's first name and face (who.name.split), with no row saying whether that is the assignee, the writer or the reader: fe:clavia/intake/CommentsPane.tsx "<span>{who.name.split(' ')[0]}</span>" |
| screen.request-page.email-outlook | the Email with Outlook modal's From line takes the workspace mailbox's name, else the signed-in person's name. The row covers only the button, and nothing says whose name the From shows: fe:clavia/intake/RequestPage.tsx "from={{ name: mailFrom?.name \|\| people.me.name \|\| '', mailbox: mailFrom?.mailbox }}" |
| screen.request-page.live-doc-show-changes | each tracked-change card prints a who beside the Clavia quill. The row lists Clavia's proposed changes but does not say whose name a person's tracked edit shows: fe:clavia/intake/LiveDocEditor.tsx "<span className=\"rqp-tc-who\">{who}</span>" |
| screen.request-page.version-menu-item | the row's words end in "<when> · <who>" and never say whether who is the uploader, the namer or the signed-in person |
| screen.request-page.restart-approval-prompt | "waiting for approval from <names>. You edited it." The row does not say whose names those are, or that "You" is the signed-in editor |
| screen.request-artifact | the Submit with AI card draws a Contact row and a deal Owner row, each with a face and a name. No row says whose name each is (the requester? the CRM's contact? the deal owner?): fe:clavia/intake/RequestArtifact.tsx "<span className=\"rqv-main\">{d.contact.name}</span>" |
| screen.thread-screen.comment | the chat's Comments panel prints each author's initials and name, falling back to "Unknown user". The row says what the panel opens, not whose name an entry shows: fe:clavia/chat/ChatComments.tsx "(c.ownerUserId && names.get(c.ownerUserId)) \|\| 'Unknown user'" |
| screen.thread-screen.share | the Share Chat dialog draws each person's avatar and name. The row covers the button only, and nothing says how the signed-in person or the owner is marked: fe:clavia/chat/ShareChat.tsx "<span className=\"sh-name\">{u.name}</span>" |
| screen.playbook-view | the playbook comments draft card shows the signed-in person's face and a fixed "You", with no row: fe:clavia/playbooks/PlaybookComments.tsx "<Face name={people.me.name?.trim() \|\| 'You'} className=\"pb-av wd-av\" />" |
| screen.playbooks-list-screen.row | the row's words are "the playbook's name, and the rest of its row", so the Owner cell's name (personLabel of ownerUserId) and its fallback have no row: fe:clavia/playbooks/PlaybooksListScreen.tsx "render: (p) => <OwnerCell name={p.ownerName} />" |
| screen.templates-list | the Owner column has no row, and a new template stores the literal word "You" as its owner, so every later reader sees "You": fe:clavia/templates/NewTemplateDialog.tsx "owner: 'You'," |
| screen.templates-list.new-template | the same "owner: 'You'" is written at create. The row names legal-template.create but not whose name the new row's Owner shows |
| screen.vault-page.ask-clavia | the nearest vault id: the Vault list draws an Owner column with a name, and the screens pages have no vault screen or owner row: fe:clavia/vault/VaultListScreen.tsx "render: (v) => <OwnerCell name={v.owner} />" |
| screen.home-screen | the greeting is drawn by the platform copilot (its own greeting), and no row says whether it greets the person by name, or by whose name |
