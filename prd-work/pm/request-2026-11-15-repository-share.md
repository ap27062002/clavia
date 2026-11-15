---
who: Hitansh Chandra
date: 2026-11-15
---

Hitansh Chandra's request in chat, 15 Nov 2026, word for word:

Can you please update that feature (as per the comment) in the PRD as well

"That feature" is Share, from his reply on Atlas LB-789 (pm:request-2026-11-14-repository-hitansh-answers.md). Sujal Aggarwal's follow-up comment on LB-789, 15 Nov 2026, asked three details for Share ("Pick a letter for each; skipped means the first one."):
1. Who can use Share? A. Anyone who can already see the document. B. Only a Legal Admin. C. Any Legal role.
2. What does Share look like? A. A dialog to pick Legal users, who can be removed the same way. B. Same, but access can't be taken back.
3. When a request's deal team changes, does its document's access change? A. Yes, read fresh each time. B. Only for new shares.

## Question cards in chat, 2026-11-15

Each card gives the question and its options as asked, then the answer word for word.

### Who can use Share on a Repository document?

- Anyone who can see it (Recommended): Whoever already has access (Legal Admin, the uploader, the Intake request's people, or someone it was shared with) can share it on.
- Only Legal Admin: Only a Legal Admin can share a document.
- Any Legal role: Every Legal user gets Share, even on documents they cannot see.

**Answer:** Anyone who can see it (Recommended)

### What does Share look like, and can access be taken back?

- Pick users, removable (Recommended): A dialog lists who has access and lets you add Legal users; a shared person can be removed the same way.
- Pick users, permanent: Same dialog, but once shared, access cannot be taken back.

**Answer:** It should look like the share feature in playbook.
Yes, legal users can be added by anyone who has access. (people with edit access can remove other as well, but they cannot remove legal admin, assignee and the uploader; legal admin can remove anyone except asignee and uploader, asignee cannot remove legal admin and uploader)

### When an Intake request's deal team or sharing changes, does its signed document's Repository access change too?

- Yes, always current (Recommended): Access is read fresh each time, so someone added to the deal team sees the document, and someone removed stops seeing it (unless shared it directly).
- No, fixed at signing: The people who had access when the document landed keep it; later deal team changes do not affect it.

**Answer:** Yes, always current (Recommended)

### Can a person remove their own access, or can the uploader's access be removed?

- Only shared people (Recommended): Only people added through Share can be removed. Legal Admin, the uploader and the request's people always keep access.
- Anyone but Legal Admin: Even the uploader or the request's people can be removed from a document.

**Answer:** Only shared people (Recommended)

### You said 'people with edit access can remove others'. Is there a Viewer vs Editor choice when sharing a Repository document?

- One level: all can edit (Recommended): Anyone with access can view, edit fields, download and share, as every Legal user with access does today. 'Edit access' just means having access.
- Viewer and Editor: When sharing you pick Viewer (read and download only) or Editor (also edit fields, share and remove). Only Editors can remove people.

**Answer:** Viewer and Editor

### For a document from Intake, the request's deal team, owner and people the request is shared with get access automatically. Can anyone remove them from the Repository document?

- No, they follow the request (Recommended): Only people added through Repository Share can be removed. The request's people keep access while they are on the request.
- Legal Admin can remove them: A Legal Admin can take any of them off this document, except the assignee and uploader; it does not change the request.

**Answer:** No, they follow the request (Recommended)

### The Playbook dialog also has General access (Restricted / Everyone at the workspace) and Copy Link. Keep those in the Repository Share dialog?

- Neither (Recommended): Restricted only, people are added one by one. No Copy Link, since a document has no address of its own yet.
- Copy Link only: Keep Copy Link (needs each document to have its own address); no General access.
- Both: General access can open a document to every Legal user, and Copy Link copies its address.

**Answer:** Neither (Recommended)

### Which level do the people who get access automatically have? (Legal Admin, the uploader and the assignee are Editors in any case.)

- Editor (Recommended): The request's deal team, request owner and people the request is shared with can edit fields, as they can today.
- Viewer: They can read and download only; an Editor must share Editor access to let them edit.

**Answer:** Editor (Recommended)

### In the invite step, which level is picked by default, and can a Viewer invite people?

- Viewer default; viewers invite as Viewer (Recommended): New people start as Viewer. A Viewer can invite others as Viewer only; an Editor can invite as Viewer or Editor.
- Viewer default; only Editors invite: New people start as Viewer, and only Editors see Invite people.
- Editor default; anyone invites: New people start as Editor, and anyone with access can invite at either level.

**Answer:** Viewer default; viewers invite as Viewer (Recommended)

## Second request in chat, 2026-11-15, word for word

This replaces the levels, the inviting and the removing answers above.

Editor - Owner (uploader in case of upload / googledrive / sharepoint & assignee in case of clavia)  & Legal Admin only

Viewer - can be added & removed by owner and legal admin only

Deal team members in case of Clavia - added by default as viewers in the list (legal roles only), can be removed by Owner and legal admins

Please copy the design and flow same as the share option in playbook (although there's no publish button here, but yeah flow and design similar) - update prd accordingly

## Question cards in chat after the second request, 2026-11-15

### For a Clavia document, the Intake request's owner and the people the request is shared with used to get access. Do they still?

- No, only the deal team (Recommended): Only Legal deal team members are added by default, as Viewers. The request owner and the request's shares get nothing unless the owner or a Legal Admin adds them.
- Yes, as Viewers too: The request owner (if Legal) and the request's Legal shares are added by default as Viewers, like the deal team, and can be removed.

**Answer:** Yes, as Viewers too

### The deal team is 'added by default as viewers in the list'. When is that list filled?

- Once, when it lands (Recommended): The deal team at signing is copied in as Viewers. Later deal team changes on the request do not change the list; the owner or a Legal Admin adds or removes people by hand.
- Follows the request: The list always shows the request's current deal team as Viewers, except people the owner or a Legal Admin removed.

**Answer:** Once, when it lands (Recommended)

### Playbook Share also has General access (Restricted / Everyone at the workspace) and Copy Link. Copy them too?

- Neither (Recommended): As decided earlier: people are added one by one, and no Copy Link since a document has no address of its own yet.
- Copy Link only: Keep Copy Link (each document gets its own address); no General access.
- Both, like Playbook: General access can open a document to every Legal user, and Copy Link copies its address.

**Answer:** Both, like Playbook

### For a Clavia document, the owner is the request's assignee. If the request's assignee changes later, does the document's owner change?

- Yes, follows the assignee (Recommended): The document's owner is always the request's current assignee; the old assignee loses Editor and keeps no access unless added as a Viewer.
- No, fixed at signing: The assignee when the document landed stays its owner for good.

**Answer:** No, fixed at signing
