---
slice: slice.settings-connector-levels
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-connector-levels-builder
made_at: 2026-11-16T18:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-16.connector-levels
---

# Today: SharePoint is each person's own and Outlook the organization's, the wrong way round

Read on origin/main 4facad9f, before this PR.

## 1. The ask

> something wrongly in the current settings connectors flow, the SharePoint and DocuSign connector will be orged over. [...] Outlook will be user level. [...] disable email with Outlook button if connection is not connected. And on hover, show a tooltip that first enable, that first connect to Outlook using from the settings.

Harshal Kotti, 2026-11-16 (prd-work/pm/request-2026-11-16-connector-levels.md, word for word there), with four
answers in a question dialog. Atlas LB-902. No gap row: the book rows were written first in this PR
(chg.2026-11-16.connector-levels, dec.2026-11-16.connector-levels).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.settings-app.scope.connectors | part-9-settings/feature-settings-app.md | changes | seed: the levels turn round | t.01, t.02 |
| screen.settings.connectors-connect | screens/part-9-settings.md | changes | Connect moves from SharePoint to Outlook | t.02 |
| screen.settings.connectors-not-connected | screens/part-9-settings.md | changes | SharePoint and DocuSign ask for the admin | t.01 |
| screen.playbook-create-screen.add-from-sharepoint | screens/part-2-playbooks.md | changes | the chat's + menu picks on the organization's connection | t.03, t.04 |
| screen.repository-upload-menu.sharepoint | screens/part-6-vault.md | changes | the Repository picks on the organization's connection | t.03, t.05 |
| screen.request-page.email-outlook | screens/part-4-requests.md | changes | the button is off without an own Outlook | t.06 |
| screen.request-document-artifact.email-outlook | screens/part-4-requests.md | changes | the same, in the chat's side panel | t.06 |
| legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox | part-4-requests/legal-email/create.md | adds | the draft goes through the person's own connection | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/connectors.ts | n/a | n/a | yes | the rows and their levels |
| fe:clavia/settings/SettingsTabs.tsx | n/a | n/a | yes | ConnectorsTab |
| fe:clavia/chat/useSharePoint.ts | n/a | n/a | yes | the person's own SharePoint and its connect popup |
| fe:clavia/shared/useSharePointToken.ts | n/a | n/a | yes | the token through the platform's connection-auth automation, for a connection id |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | the + menu row |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | Upload › SharePoint |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the Email with Outlook button |
| fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx | n/a | n/a | yes | the side panel's Email with Outlook |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Outlook and DocuSign are drawn as the organization's, SharePoint as the person's. | feat.settings-app.scope.connectors | fe:data/connectors.ts "{ key: 'sharepoint', name: 'SharePoint', icon: 'microsoft-sharepoint', level: 'person' }," | no |
| t.02 | Connect shows on SharePoint and opens the platform's connect page. | screen.settings.connectors-connect | fe:clavia/settings/SettingsTabs.tsx "onConnect={c.key === 'sharepoint' ? sp.connect : undefined}" | no |
| t.03 | The + menu and the Repository read the person's own SharePoint connection and its token. | screen.playbook-create-screen.add-from-sharepoint | fe:clavia/chat/useSharePoint.ts "const { authMissing, loading: tokenLoading, token, baseUrl, refetchToken } = useSharePointToken(connection?.id, enabled && withToken)" | no |
| t.04 | Connect SharePoint on the + menu opens the platform's connect popup. | screen.playbook-create-screen.add-from-sharepoint | fe:clavia/chat/Composer.tsx "if (sp.row === 'connect') sp.connect()" | no |
| t.05 | The Repository picks on the person's own connection, against the book's one company connection (a developer direction of 16 Nov). | screen.repository-upload-menu.sharepoint | fe:clavia/repository/RepositoryListScreen.tsx "Dev direction" | no |
| t.06 | Email with Outlook is on for the assignee or a legal admin whatever their Outlook. | screen.request-page.email-outlook | fe:clavia/intake/RequestPage.tsx "aria-label=\"Email with Outlook\" onClick={() => setEmailing(true)}" | no |
| t.07 | The draft goes to the one test mailbox the settings row names. | legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox | fe:data/intakeRecords.ts "the Outlook mailbox Email with Outlook hands drafts to — for now one test mailbox" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the settings row's `repository.connections.sharepoint` and `outlook.mode` | 1 |
| used-by | grep for `useSharePoint(` and `useSharePointToken(`: Composer, RepositoryListScreen, ConnectorsTab | 1 |
| history | none of the three reads writes history | 0 |
| timer | old drafts are watched for 30 days through the organization's Outlook (backend) | 1 |
| shared-code | the connect pages (LB-478) serve any app name | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | the SharePoint picker | the organization's SharePoint connection | legal_intake_settings repository.connections.sharepoint | the browser must never name it; the token automation finds it | screen.repository-upload-menu.sharepoint | fe:data/repositoryImport.ts "sharepoint: { connected: boolean; connectionId: string }" |
| h.02 | timer | drafts made before 2026-11-16 | the organization's Outlook | legal_email rows | they are still watched through the old mailbox | legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox | q.legal-email-old-drafts-watch-through-the-org-connection |
| h.03 | shared-code | the connect pages | Outlook | App.tsx /runtime-auth/new/:appName | the same pages now make an Outlook connection | screen.settings.connectors-connect | fe:App.tsx "path=\"/runtime-auth/new/:appName\"" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | feat.settings-app.scope.connectors | SharePoint and DocuSign the organization's, Connect on Outlook | the other way round | wrong-fact |
| d.02 | t.03, t.04, t.05 | screen.playbook-create-screen.add-from-sharepoint | the organization's connection; Connect opens Settings | the person's own; Connect opens a connect page | wrong-fact |
| d.03 | t.06, t.07 | legal-email.create.r.off-without-an-own-outlook-connection | off without an own Outlook; draft in their own mailbox | always on; one test mailbox | missing |

## 7. Already true?
Answer: no

## 8. Open points for decide-cases
None that block the build: four one-way questions the backend raised stay open in the book
(q.legal-email-wrong-account, q.legal-email-old-drafts-watch-through-the-org-connection,
q.legal-email-reply-read-through-the-senders-connection, q.settings-app-which-sharepoint-is-the-organizations).
