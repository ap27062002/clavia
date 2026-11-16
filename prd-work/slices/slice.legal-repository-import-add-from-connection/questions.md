---
slice: slice.legal-repository-import-add-from-connection
kind: questions
status: draft
---

# Open questions

```question
id: q.lb731-connection-source
blocks: [legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection, feat.repository-add.scope.connect]
ask: The book decides one company SharePoint connection, set up once by the platform team, that every Legal user picks through (dec.2026-11-12.one-company-connection, pm:request-2026-11-12-repository.md "One company connection"). This PR was built, on a developer direction (Sujal, 16 Nov), on the signed-in person's own SharePoint connection instead — exactly as the chat composer's "+" menu already works (LB-478), with Connect SharePoint shown when the person has none. Which should the Repository use?
options: [the one company connection, as currently decided — this PR's SharePoint path would need to change to the company connection (`Import status`'s `sources.sharepoint.connectionId`); the person's own connection, as this PR built it — feat.repository-add.scope.connect and the add-from-connection rule change to match]
recommended: none — this is a developer-raised reversal of an existing decided answer, not a new default to recommend
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.lb731-pick-count-limit
blocks: [feat.repository-add.scope.add-from-drive]
ask: feat.repository-add.scope.upload-files decides "no limit on the number of files or the total size" for Upload Files. add-from-drive has no matching quote. The Microsoft picker still wants a maximum selection count. This PR uses a placeholder (`SHAREPOINT_PICK_MAX = 500`, RepositorySharePointPicker.tsx). What should the number be, or is "no limit" also meant here (and if so, what ceiling keeps the picker itself usable)?
options: [500 (this PR's placeholder); no stated limit, carried as a very high ceiling instead; the same number q.feat-repository-add-load-and-cost settles once it is answered]
recommended: wait for q.feat-repository-add-load-and-cost (still open on feature-repository-add.md) rather than decide a second number ahead of it
default_if_no_answer: wait
door: two-way
level: edge
who: [product, engineering]
status: open
answer: none
```
