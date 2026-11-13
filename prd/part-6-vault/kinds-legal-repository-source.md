---
id: kind.legal-repository-source
kind: kinds
title: Repository document sources
of: legal-repository-document.f.source
closed: yes
status: draft
---

# Repository document sources

## 1. What the list is
How a Repository document arrived. The value is stored on the document as `source`
(legal-repository-document.f.source), and on the incoming file while it is checked
(legal-repository-import.f.source), and is copied from the import to the document when it is added.
The list shows it in the Source column and the Source chip, and the details page shows it, read-only,
as the last Document Field. The list is closed: four values, one per way a document arrives
(pm:request-2026-11-12-repository.md "Documents arrive in four ways:"). Nothing of it is built yet,
so every kind is `planned`.

Each value names the import action that brings a document in that way. The value itself starts
nothing: it records which of those actions did. Three of the four reach outside the app (Microsoft,
Google, DocuSign).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-repository-source.device-upload | `device-upload` | Device upload | planned | legal-repository-import.add-from-device | n/a: it is a value on the record and stores no id | no | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "uploaded from a computer." |
| kind.legal-repository-source.sharepoint | `sharepoint` | SharePoint | planned | legal-repository-import.add-from-connection | n/a: it is a value on the record and stores no id; the file is copied in, not linked | yes | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "added through the SharePoint connection." |
| kind.legal-repository-source.google-drive | `google-drive` | Google Drive | planned | legal-repository-import.add-from-connection | n/a: it is a value on the record and stores no id; the file is copied in, not linked | yes | n/a: a stored value is not a trigger | pm:request-2026-11-12-repository.md "added through the Google Drive connection." |
| kind.legal-repository-source.clavia | `clavia` | Clavia | planned | legal-repository-import.add-signed-in-clavia | legal-repository-document.l.envelope | yes | n/a: a stored value is not a trigger; the DocuSign completion that starts the import is actor.docusign-connect | pm:request-2026-11-12-repository.md "signed through Intake and DocuSign." |

## 3. Open questions
None: the list is closed. The request names four ways in, and adding a fifth (ongoing sync, image
scans) is planned for later (feat.repository-add.scope.ongoing-sync, feat.repository-add.scope.image-scans).
