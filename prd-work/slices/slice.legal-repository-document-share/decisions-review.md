---
slice: slice.legal-repository-document-share
kind: decision-review
round: 1
reviewer: the LB-864 build agent, reading dec.2026-11-15.repository-share-works-like-playbook-share
---

# Decision review: slice.legal-repository-document-share

This slice makes no new decision. It builds rows that dec.2026-11-15.repository-share-works-like-playbook-share (Hitansh Chandra, 2026-11-15) decided. The review checks that the build keeps each decided outcome.

| outcome | kept by the build | evidence |
|---|---|---|
| Share only for the owner and Legal Admins | yes | fe:clavia/repository/repositoryRowMenu.ts "...(r.canShare ? [{ label: 'Share'" |
| Viewer reads and downloads only | yes | fe:clavia/repository/RepositoryDocumentPage.tsx "const ro = !d.canEdit" |
| Copy of Playbook Share without Publish, with General access and Copy Link | yes | fe:clavia/repository/RepositoryShareDialog.tsx "const link = appUrl(repositoryDocumentPath(documentId))" |
| Invite as Viewer only | yes | fe:clavia/repository/RepositoryShareDialog.tsx "<span className=\"sh-owner\">Viewer</span>" |
