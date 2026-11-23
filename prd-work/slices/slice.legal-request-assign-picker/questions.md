---
slice: slice.legal-request-assign-picker
kind: questions
made_by: make-decisions
date: 2026-11-21
skill_version: git:746d10f0 files:882d9a07
---

# Questions for the person: slice.legal-request-assign-picker

One question, for the PM. It blocks one row: what happens to requests already given to somebody off
the Legal side before LB-995. While nobody answers, those owners stay as they are (nothing in this
slice moves a stored owner) and the slice waits on this row.

The other one-way door this slice touches, who a request may be given to
(q.obj-lb-request-assign-who-may-be-picked), was answered by the PM, pm:answers.md "any member on the
legal side, and the picker offers nobody else", and is recorded as a person's book decision,
dec.2026-10-29.only-the-legal-side-may-be-given-a-request. That only a legal admin assigns, which
greys the Deal Team Remove on the assignee's row, is dec.2026-11-02.who-may-change-a-request.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-request-assign-old-non-legal-owners | legal-activity.legal-intake-update-field.k.holder-off-the-legal-side | keep the owner's name but give them none of the assignee's rights or messages while they are off the side (status, done, due, signing, Open in Outlook, lift out, signing emails and every other right a rule gives the assignee), while what they get as the requester stays, and the picker shows them marked not on the legal side, and a routing rule owned off the side shows a word saying so instead of a Suggested mark | wait |

## q.legal-request-assign-old-non-legal-owners

```question
id: q.legal-request-assign-old-non-legal-owners
slice: slice.legal-request-assign-picker
cases: [legal-activity.legal-intake-update-field.k.holder-off-the-legal-side, hp.holder-off-side-not-marked]
ask: A request can sit with somebody who is not on the Legal side: given before LB-995, when the picker offered every user, or held by a lawyer who later leaves the Legal side through their team. LB-995 keeps such owners: the request still shows their name, and as the assignee they may still change its status, mark it done, move its due date, send its contract for signature, remind or change a signer, void an envelope, draft its email through Open in Outlook, lift lines out into new requests, and they get every signing email: every right a rule gives the assignee. The picker lists only Legal-side people, so it shows nobody as having the request. Should such requests keep their owner, go back to Unassigned, or keep the owner and be listed for a legal admin to hand on; and should the picker show the current owner, marked as not on the legal side? A routing rule can also be owned by somebody off the Legal side; the picker then shows no Suggested mark and no word why. What should the picker suggest for such a rule?
options: [keep the owner's name but give them none of the assignee's rights or messages while they are off the side (status, done, due, signing, Open in Outlook, lift out, signing emails and every other right a rule gives the assignee), while what they get as the requester stays, and the picker shows them marked not on the legal side, and a routing rule owned off the side shows a word saying so instead of a Suggested mark; keep as built: the owner stays, keeps the assignee's rights until somebody on the legal side reassigns it, and the picker shows nobody as having it, nor any Suggested mark or word for a routing rule owned off the side; keep the owner, and the picker shows them at the top marked not on the legal side; clear such requests back to Unassigned, now and whenever an owner leaves the side, with a history line; keep them, and list them for a legal admin to hand on]
recommended: keep the owner's name but give them none of the assignee's rights or messages while they are off the side (status, done, due, signing, Open in Outlook, lift out, signing emails and every other right a rule gives the assignee), while what they get as the requester stays, and the picker shows them marked not on the legal side, and a routing rule owned off the side shows a word saying so instead of a Suggested mark
default_if_no_answer: wait
reference: silent: what the book says about requests already given to somebody off the Legal side when the picker was narrowed
read:
- mk:part-4-requests/obj-lb-request/assign.md
- mk:part-4-requests/legal-activity/legal-intake-update-field.md
- mk:part-4-requests/legal-request/00-about.md
- pm:request-2026-10-31-intake-people.md
- pm:request-2026-10-31-playbook-owner.md
- pm:request-2026-11-02-intake-column-sort.md
- pm:request-2026-11-14-phase-1-side-pane-off-comments-read-only.md
- pm:request-2026-11-15-legal-raises-its-own.md
- pm:answers.md
searched: [assigned before, already assigned, existing owner, legal side, reassign, assignee picker]
reference_option: none
door: one-way
door_tests:
- stored data: yes, two of the options change or clear stored owners on live requests
- people part way: yes, requests already with a non-Legal owner are part way, and each option gives them a different result
- deletes data: yes for the clear option, which empties the owner of those requests (a history line keeps who had it)
- sends to real people: yes, a kept off-side owner still gets every signing email (legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email), and the recommended option stops those
- money: no, nothing is charged
- law or privacy: yes, a kept off-side owner may still send a contract for signature, change a signer or void an envelope (legal-request.r.the-assignee-and-legal-admins-send-and-manage), and gets signing emails about the contract
- permissions: yes, a non-Legal owner keeps the assignee's rights on that request while they hold it
blocks: [legal-activity.legal-intake-update-field.k.holder-off-the-legal-side]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
LB-995 makes the picker and Update Field give a request only to somebody on the Legal side
(obj-lb-request.assign.r.only-the-legal-side-may-be-picked). Before it, the picker offered every app
user, so a request may already sit with a requester or a business person. The fix does not touch
those stored owners (today.md o.02).

### 2. Who is hurt, and how many
The requester of such a request, whose work may look taken while nobody on the legal side works it,
and the non-Legal owner, who keeps the assignee's rights on it. How many requests are like this is
not counted yet: a read of QA and UAT requests whose assignee holds no Legal access role gives the number, and it goes on the card when the PM is asked.

### 3. What the reference product does
Legal Brain copies no other product. The book is silent on owners given before the rule; the rule
speaks of the moment of picking only.

### 4. What our code does today
The stored owner stays, and Update Field still lets them act as the assignee: status, done and due date (be:docs/access-rollout/before/6adca4097922217b4163b717_v33.json "!(isAssignee || legalAdmin)"). The signing run also lets them act with no side test (be:docs/access-rollout/before/6addd56ffabd1f57db884308_v36.ts "(meId && str(r.assignee) == meId)"), and signing emails still reach them. The request header shows the stored name. The picker lists nobody as
having the request, because it marks the holder only among the Legal-side people it lists
(fe:clavia/intake/assigneeRows.ts "on: p.id === assigneeId").

### 5. Options
- keep the owner's name but give them none of the assignee's rights or messages while they are off the side (status, done, due, signing, Open in Outlook, lift out, signing emails); what they get as the requester stays; the picker shows them marked not on the legal side, so a legal admin sees who had it and hands it on.
- keep as built: the owner stays and keeps the assignee's rights until somebody on the legal side reassigns it; the picker shows nobody as having it.
- keep the owner, and the picker shows them at the top, marked not on the legal side, so a legal admin sees who has it before handing it on.
- clear such requests back to Unassigned, now for the ones given before LB-995 and whenever an owner later leaves the side, with a history line naming who had it.
- keep them, and list them for a legal admin to hand on.

### 6. Cost to people part way through
Keep the name, stop the rights: the off-side owner can no longer move the request or act on its signing, while a legal
admin still sees who had it. Keep: nothing changes for them; a request may sit with somebody who
cannot work it, and could still move it on or send its contract for signature, until a legal admin notices. Clear: those requests drop into Unassigned, and the old owner loses the assignee's
rights on them. List: nothing changes until a legal admin acts. Under every option a Clavia document
that lands on such a request while it has no Legal-side assignee gets no owner for good, so only
Legal Admins are its Editors; a later hand-on does not fill it
(legal-repository-document.r.no-owner-without-a-legal-assignee). A routing rule owned off the side
suggests nobody either way; the choice is only whether the picker says why or skips the rule.

### 7. Data shape and undo
No new field for keep or list. Clear rewrites `assignee` and `assigneeName` on the requests found;
it is undone only by assigning each one again, from the history line.

### 8. Law and privacy
Checked: GDPR Art. 5(1)(c) and 5(1)(f) (data minimisation and confidentiality): under the plain keep
options, signing emails and Open in Outlook drafts carry contract text and signer names to somebody
off the Legal side. ESIGN Act and eIDAS (who acted on an envelope): under the plain keep options,
somebody off the Legal side may still send a contract for signature, change a signer or void an
envelope (legal-request.r.the-assignee-and-legal-admins-send-and-manage), and the audit trail names
them. Who may bind the company to a contract is the PM's call. The recommended option stops both;
what the person gets as the requester (legal-request.r.signing-events-reach-assignee-and-requester-in-bell-and-email)
stays. No new personal data is stored by any option.

### 9. Pick and why
keep the owner's name, give them none of the assignee's rights or messages while they are off the
side (what they get as the requester stays), and show them in the picker marked not on the legal side. It moves no stored data, it keeps the reason
of dec.2026-10-29 (a request never worked by somebody who cannot work it), the state keeps arising
whenever somebody leaves the side, and a legal admin who opens the picker sees who had it and can
hand it on at once. For a routing rule owned off the side, a word beats skipping it, so the rule's
owner is fixed in Settings rather than hidden.

### 10. Proof that it works
Given request RQ-A whose stored assignee is Rhea, a requester with no Legal access role, and a legal admin Lena
When Lena opens RQ-A's assignee picker
Then the header still names Rhea, the picker shows Rhea marked not on the legal side, and
picking a lawyer gives RQ-A to the lawyer
When Rhea, while she still holds RQ-A, changes its status, marks it done, moves its due date, or presses Send for signature
Then on the recommended option each is refused and nothing is saved or sent, and a signing event on RQ-A emails Rhea only if she is RQ-A's requester (on the plain keep options
it is saved as the assignee's; on clear, RQ-A is already Unassigned and Rhea is refused)
Given routing rule RR-1 whose assign_to is Rhea, and request RQ-B that RR-1 fits
When Lena opens RQ-B's assignee picker
Then no row has the Suggested mark and the picker says RR-1's owner is not on the legal side.
