---
id: chg.2026-11-19.lb-925-repository-clavia-request
kind: change
title: A Clavia document's Request line on the Repository details page
slice: slice.lb-925-repository-clavia-request
status: open
skill_version: git:746d10f06 files:882d9a07
---

# A Clavia document's Request line on the Repository details page

## 1. Why
Atlas LB-925. The book already holds these rows: chg.2026-11-19.repository-clavia-request-and-certificate
wrote them, and dec.2026-11-19.a-clavia-document-links-its-request-and-keeps-its-certificate (PM
Hitansh Chandra) decided them. That decision is a one-way door a person decided (decided_by Hitansh Chandra); this slice cites it and does not decide it again, so `decisions:` below lists no decision of its own. This slice builds the Request part only. Every row below keeps its
target text; the code must follow it. The certificate, its download and the request delete's
Repository step are not built here.

The rules map to feat.repository-add (levels.feature_of_block: a thing rule with no `feature:` goes
to the home of the thing's first action), though their screen is screen.repository-details.
legal-repository-document.r.no-access-to-the-request-shows-a-message is built on the page (t.03). When this
change was cut no rule of the book made a person who can open a Repository document unable to open its
request (finding F-2026-11-19-925101). Hitansh Chandra answered on 2026-11-19 (Atlas LB-925): only a
Legal Admin reads every request, and a Legal Senior or Junior reads the requests shared with them,
of whose business team they are part, or assigned to them (dec.2026-11-19.only-a-legal-admin-reads-every-request);
on 2026-11-25 he answered "Yes for both": a Legal person reads a request they raised, and the business
team is the request's Deal Team (dec.2026-11-25.a-legal-requester-and-the-deal-team-read-their-request).
Main had reached the same narrowing on 2026-11-23 (dec.2026-11-23.a-level-narrows-which-requests-a-person-reads)
and had already written and agreed the three Request rows for LB-926:
proof.repository-details-a-clavia-document-shows-its-request-as-a-link,
proof.repository-details-no-access-to-the-request-shows-a-message and
proof.repository-details-an-older-clavia-document-shows-a-dash-for-request. Each asserts only that
Request sits directly above Source. This slice uses those rows and adds none of its own. So the message
is now reached, and the rule is a row of this change, with its proof. What a Clavia document stores when it lands (legal-repository-document.f.request,
legal-repository-document.f.certificate, legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate
and its example legal-repository-import.x.an-envelope-with-two-documents) is built by slice.lb-925-repository-clavia-landing: the add rule
stores the request and the certificate together, so its proof passes only once the certificate lands too
(hp.rules-bundle-the-certificate). Its request half is already built and live on QA (Import v41, Check v55,
object field `request`, uacode PR #63763), but its exports are not saved in backend/entities yet.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.a-clavia-document-shows-its-request | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.01, t.02 |
| legal-repository-document.r.an-older-clavia-document-has-no-request | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it; why: t.04 |
| legal-repository-document.r.no-access-to-the-request-shows-a-message | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; reached since 2026-11-19 (a Legal Viewer who did not raise the request, is not its assignee, not on its Deal Team and was not shared it); why: t.03, F-2026-11-19-925101 and F-2026-11-19-726404 closed |
| legal-repository-document.r.the-read-says-what-the-request-is | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it: the live Get v31 sends the three fields, its export is not saved; why: d.01, t.05, t.06 |

## 3. New and changed rows in full

```change
id: chg.2026-11-19.lb-925-repository-clavia-request
why: Atlas LB-925, the Request line of a Clavia document on the Repository details page
decisions: []
added: []
changed: [legal-repository-document.r.a-clavia-document-shows-its-request, legal-repository-document.r.no-access-to-the-request-shows-a-message, legal-repository-document.r.an-older-clavia-document-has-no-request, legal-repository-document.r.the-read-says-what-the-request-is]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.a-clavia-document-shows-its-request · A Clavia document shows its request above Source, as a link
**While** a document's Source is Clavia, **the system shall** show a Request field in Document Fields, directly above Source, reading the request's number, such as RQ-1042, as a link that opens the request in Intake in a new browser tab, to anyone who can open the document.

#### legal-repository-document.r.no-access-to-the-request-shows-a-message · A person who cannot open the request is told so and stays on the document
**When** a person who cannot open a Clavia document's request presses its Request link, **the system shall** stay on the document page, show "You don't have access to <request number>.", and open nothing.

#### legal-repository-document.r.an-older-clavia-document-has-no-request · A Clavia document that landed before 19 Nov shows — for Request
**While** a Clavia document landed before its request was stored, on 2026-11-19, **the system shall** show "—" in the Request field.

#### legal-repository-document.r.the-read-says-what-the-request-is · A document's read says its request's number, whether it still exists and whether the reader may open it
**When** a person opens a Clavia document, **the system shall** return with the document its request's number, whether the request still exists (a deleted request takes its Repository documents with it, legal-request.delete.r.also-deletes-the-repository-copy), whether that person may open it, and whether the document has a certificate, so the page draws the Request field and the Download button without asking again.

