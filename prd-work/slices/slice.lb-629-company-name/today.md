---
slice: slice.lb-629-company-name
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-629
made_at: 2026-11-14T02:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-14.lb-629-company-name
skill_version: git:a264ba28 files:829bc25f
---

# Today: the company name comes from the intake settings row, not the screen

Read on branch fix/lb-629-company-name. On main the requester view's header showed "Lumen Legal" written into the
screen, and Settings › General showed a workspace name and a company from WORKSPACE_DEFAULT, a seed compiled into the
browser that saves nothing. Every environment showed the same made-up names. On this branch the header reads the
company from the intake settings row (`legal_intake_settings`, key `default`) through `useCompanyName`, and shows the
quill alone while the read runs or when the row holds no name. General no longer has a workspace name or a company
field, and the seed no longer holds them. No other screen in app/src writes a company name of its own.

## 1. The ask
> The Lumen Legal on top left is present by default in the requester view. Pick the company name from the tenant it is hosted on and reflect that

(Atlas LB-629, raised by QA under LB-270, assigned to Harshal Kotti. In chat on 14 Nov 2026 Harshal Kotti added: the
name comes from the one stored record everywhere in the UI, nothing hard-coded, and it is not shown or edited in
Settings, because each environment sets its own.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:feat.intake-requester-view.scope.branding.hard-coded-name | rule-differs | feat.intake-requester-view.scope.branding | the header shows "Lumen Legal" written into the screen, the same in every environment |
| rule-differs:legal-intake-settings.f.company.general-page-seed | rule-differs | legal-intake-settings.f.company | Settings › General shows a workspace name and a company from a seed compiled into the browser |

Seeds given to find_touched.py: feat.intake-requester-view.scope.branding, legal-intake-settings.f.company, feat.settings-intake.scope.workspace-and-members.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.intake-requester-view.scope.branding | part-4-requests/feature-intake-requester-view.md | changes | seed | t.01, t.02 |
| legal-intake-settings.f.company | part-9-settings/legal-intake-settings/00-about.md | changes | seed | t.01, t.03 |
| feat.settings-intake.scope.workspace-and-members | part-9-settings/feature-settings-intake.md | changes | seed | t.04 |
| legal-intake-settings | part-9-settings/legal-intake-settings/00-about.md | reads | thing of legal-intake-settings.f.company | n/a: the thing row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/intakeRecords.ts | n/a | n/a | yes | useIntakeSettings reads the row keyed default; companyName and useCompanyName take its company |
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | yes | the header beside the quill shows the company, or nothing |
| fe:clavia/settings/GeneralPage.tsx | n/a | n/a | yes | General's fields: email domain, mailbox, time zone and working days |
| fe:clavia/data/settings.ts | n/a | n/a | yes | WORKSPACE_DEFAULT, the General seed, now with no name and no company |
| be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json | 7 | 7 | yes | Legal Intake \| DocuSign actions, unchanged: names our side by st.company |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The company name is the intake settings row's company, trimmed, and blank when the row or the name is missing. | legal-intake-settings.f.company | fe:data/intakeRecords.ts "typeof row?.company === 'string' ? row.company.trim() : ''" | yes |
| t.02 | The requester view's header shows that name beside the quill, and the quill alone when it is blank. | feat.intake-requester-view.scope.branding | fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}" | yes |
| t.03 | The DocuSign actions run names our side by the same column. | legal-intake-settings.f.company | be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "String usOrg = str(st.company)" | yes |
| t.04 | Settings › General draws only the email domain, mailbox, time zone and working days. | feat.settings-intake.scope.workspace-and-members | fe:clavia/settings/GeneralPage.tsx "['domain', 'Email domain'," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the change stores nothing and reads one text column | 0 |
| used-by | grep for WORKSPACE_DEFAULT in app/src: only GeneralPage.tsx; grep for useIntakeSettings: ChannelsPage, RequestDetailsPage, RequestPage and RequestDocumentArtifact read other columns of the same row, and the new hook shares its read key, so no second request is made | 0 |
| history | no history row: nothing is written | 0 |
| timer | none | 0 |
| shared-code | useIntakeSettings is shared and unchanged; companyName is new and used only by useCompanyName | 0 |
| copy | grep -i for "lumen" and "Analytics Ltd" in app/src and app/index.html: left only in tests, stories, the sample contract text in clavia/data/intake.ts and the sample people's lumen.io addresses in clavia/data/settings.ts, none of which draws the workspace's own name | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On main the header says "Lumen Legal" and General shows a seeded name and company; t.01, t.02 and t.04 hold only on this branch. t.03 holds on main too.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
