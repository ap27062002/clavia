# Review round share-1: chg.2026-11-15.repository-share

Reviewer: repository-share-reviewer (wrote no page of this change).
Scope: share.md, legal-repository-document/00-about.md (f.shared-with, l.shared-with, r.access-by-source-and-share, r.viewer-and-editor, r.intake-access-is-read-fresh, c.may-use, actions table), feature-repository-list.md, screens/part-6-vault.md (screen.repository-share-dialog), journeys.md steps 20-21, the decision and the change note.

- action pages checked: 1 (share.md) in full; who_may and who-may rows of 10 other Repository action pages
- started_from sources opened: 3 of 3
- automations checked for version: 0 (ours: no-code-yet; no code)
- today rows sampled: 0 of 0
- cases tried: 9
- pm: quotes opened: 22 of 22
- eye-read controls checked: 0 (none)
- "silent" claims searched again: 0 (none)
- check.py: only K83 blocks (as on main); K92 and K87 do not fail now

| id | page | kind | evidence (path "quote") | blocking |
|---|---|---|---|---|
| rs1.01 | part-6-vault/legal-repository-document/00-about.md | not-carried | r.every-call-is-checked-at-the-server still checks only the role: "check that the caller holds a Legal role at the server, on every read and write"; r.viewer-and-editor's note and example x.a-viewer-cannot-edit lean on it: "the server refuses it (legal-repository-document.r.every-call-is-checked-at-the-server)". No rule makes the server check access or level, so a Viewer's direct call to set-end-date, delete or share-as-Editor passes as written | yes |
| rs1.02 | set-type.md, set-renewal.md, set-end-date.md, set-terminated.md, set-counterparty.md, delete.md, legal-repository-field/edit.md | not-carried | each `k.who-may` row still points at r.only-legal-roles-use-the-repository, not r.viewer-and-editor; set-terminated.md "Any Legal user may end a document early."; set-type.md "says every Legal role may edit Type"; feature-repository-details.md "any Legal role sets Status to Terminated"; legal-repository-field/00-about.md "A Legal user may change its value"; delete.md "for every Legal user" | yes |
| rs1.03 | screens/part-6-vault.md | not-carried | screen.repository-list.row-delete "who sees it" has no Editor-only limit, and no details-page edit control (end date, renewal, status, type, counterparty, custom fields) says how a Viewer sees it; only the about page's example says "Document Fields show as plain values" | yes |
| rs1.04 | part-6-vault/legal-repository-document/00-about.md | wrong-fact | r.viewer-and-editor: "an Editor may also ... delete it". The PM's chosen Editor text is "also edit fields, share and remove"; delete for a shared Editor is not in it and has no `ours: yes` | yes |
| rs1.05 | part-6-vault/legal-repository-document/00-about.md | not-carried | r.a-document-has-its-own-address still says a link opens for "anyone who may use the Repository"; no case for a Legal user with no access opening a document's link. Also the Copy Link card's reason "a document has no address of its own yet" sits beside this decided rule | yes |
| rs1.06 | decisions/dec.2026-11-15.repository-share-works-like-playbook-share.md | unclear | PM's own words "legal admin can remove anyone except asignee and uploader, asignee cannot remove legal admin and uploader" set a removal ladder; the book collapses it to "only shared people", from two agent-written cards picked on Recommended. The reading is defensible (the later card asks the exact point) but it is one-way and erases PM words; the decision's `options` omits the ladder. Suggest a one-line confirm to Hitansh | no |
| rs1.07 | part-6-vault/legal-repository-document/00-about.md | missing | who-may: a person both shared (Viewer) and later on the deal team (Editor by source): which level wins, is Remove access shown, and what Remove leaves. r.viewer-and-editor names no order | yes |
| rs1.08 | part-6-vault/legal-repository-document/share.md | missing | who-may: can a shared person remove themselves (the card asked "Can a person remove their own access", no answer); a shared user who loses their Legal role: entry kept, shown, counted? keep row legal-repository-document.keep.seven-years-after-expiry names no erase for personal f.shared-with (pass 11e) | no |
| rs1.09 | screens/part-6-vault.md | screen-text | k.figures "People with access (n), counts the people it lists", but the list names only the uploader or assignee plus shared people, with one line for Legal Admins and the request's people; n undercounts who has access, and a deal-team Editor is not listed | no |
| rs1.10 | part-6-vault/legal-repository-document/00-about.md | missing | keyboard: screen.repository-share-dialog.k.keyboard points at r.the-keys-the-request-does-not-give, which lists "the Upload menu, the Document Field dropdowns, the calendars, the switcher and the delete dialog" and not the Share dialog | no |
| rs1.11 | screens/part-6-vault.md | unclear | Playbook Share has no level picker (screen.share-playbook-dialog.remove-access "Remove access, under a person's Viewer") and only the owner shares; invite-level, person-level chevron are ours (marked) and fine, but the Share dialog section has no Normal/Empty/Error lines as Playbook's has ("Couldn’t load who has access", "Something went wrong") | no |
