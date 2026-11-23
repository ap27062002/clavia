---
id: dec.2026-11-19.legal-repository-document-certificate-copy-link
kind: decision
title: Neither the certificate nor the signed copy is ever copied into the Repository through an open link
status: agreed
---

# Neither the certificate nor the signed copy is ever copied into the Repository through an open link

## 1. Question
To keep the signed copy, the Repository today copies DocuSign's file into its own store through a link
that anyone can open for one hour. The signed copy is personal (it carries the signers' names and
signatures), and the certificate also names their emails and IPs. May the certificate be copied the
same way, or must it never sit on an open link, and should the signed copy stop using one too?
(q.legal-repository-document-certificate-copy-link, asked on Atlas LB-926.)

## 2. Choice

```decision
id: dec.2026-11-19.legal-repository-document-certificate-copy-link
question: May the certificate be copied into the Repository through a link anyone can open for an hour, as the signed copy is today, or must it never sit on an open link, and should the signed copy stop using one too?
options: [never on an open link, for the certificate and the signed copy alike | never on an open link for the certificate only, the signed copy keeps its link | the same one-hour open link as the signed copy]
chosen: never on an open link, for the certificate and the signed copy alike
reason: the person's answer on Atlas LB-926, pm:answers.md "3: A. Never on an open link, for the certificate and the signed copy alike."
door: one-way
decided_by: person: Hitansh Chandra, 2026-11-19
date: 2026-11-19
answers: [q.legal-repository-document-certificate-copy-link]
cases: [legal-repository-document.add.k.certificate-copied-through-an-open-link]
row_answer: block
changes: [legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate]
rule_text:
- legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate: When a Clavia import is added as a document, the system shall store on the document the request it came from (legal-repository-document.f.request) and the envelope's certificate of completion as a separate file (legal-repository-document.f.certificate), once, and shall copy the certificate and the signed copy into the Repository's store without either ever sitting on a link anyone can open; no document of another source holds either.
may_change_if: the PM team later allows a personal file on an open link
```

## 3. Why
Hitansh Chandra answered on Atlas LB-926 on 2026-11-19, picking the recommended option: neither file
is ever reachable on an open link, the certificate and the signed copy alike. So the certificate is
copied in the way Intake keeps its own copy, with no open URL, and the signed copy's one-hour open link
used by the Clavia add today goes too. Both files are personal (legal-repository-document.f.file,
legal-repository-document.f.certificate), and an open link puts them in reach of anyone who holds the
URL for that hour.
