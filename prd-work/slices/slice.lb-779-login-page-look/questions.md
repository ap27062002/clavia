---
slice: slice.lb-779-login-page-look
kind: questions
made_by: make-decisions
date: 2026-11-14
skill_version: git:a264ba28 files:829bc25f
---

# Questions for the person: slice.lb-779-login-page-look

1 question, for the PM Apoorva Ankit. It blocks screen.login.legal-words. Until she answers, nothing changes: the two words stay as they are built today, and the row is not ready.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.login-legal-links | screen.login.legal-words | show them as words with no action until the addresses are given | wait |

## q.login-legal-links

```question
id: q.login-legal-links
slice: slice.lb-779-login-page-look
cases: [hp.legal-words-open-nothing]
ask: The left half of the sign-in pages ends with Privacy and Terms of Service, as your artifact draws them. No address is known for either page. These pages take a username and password, and for a legal app a Privacy word that opens no notice may matter to your legal team. Where should each one open?
options: [show them as words with no action until the addresses are given; open each at an address the PM gives; leave them off the page]
recommended: show them as words with no action until the addresses are given
default_if_no_answer: wait
reference: pm:answers.md "the pitch line and Privacy and Terms of Service"
reference_option: show them as words with no action until the addresses are given
door: one-way
door_tests:
- stored data: no, nothing is saved; two words are drawn
- people part way: no, no run or queue is involved; the words are already on the page
- deletes data: no, nothing is removed
- sends to real people: no, the words open nothing and call nothing under any option
- money: no, nothing is charged
- law or privacy: yes, the sign-in pages of a legal app take a username and password and show a Privacy word; whether a privacy notice must be reachable there (GDPR Art. 13, notice when data is collected) is a law and privacy call for a person
- permissions: no, the same people see the same words
blocks: [screen.login.legal-words]
batch: 1
level: main
who: the PM, Apoorva Ankit
status: open
answer: none
```

### 1. Restate the case
Ana opens /login, /forgot-password or /update-password. The left half ends with Privacy and Terms of Service. She clicks Privacy. Nothing opens. Hard part hp.legal-words-open-nothing; book row screen.login.legal-words.

### 2. Who is hurt, and how many
Each person on the 3 sign-in pages who wants to read either page: unknown, count on the tenant. 2 words on 3 pages. 0 records are hurt. A customer's legal or privacy team that checks the sign-in page for a notice is the main risk.

### 3. What the reference product does
The PM team is the reference. The PM's answer places both words on the page: pm:answers.md "the pitch line and Privacy and Terms of Service". It gives no address. The artifact draws them as links with an empty address (proto:handoff/login/Login.html "<a href=\"#\">Privacy</a>"), which opens nothing; the artifact is a screens source only.

### 4. What our code does today
screen.login.legal-words: two words that open nothing. The code: fe:routes/AuthLayout.tsx "<span>Terms of Service</span>".

### 5. Options
1. Show them as words with no action until the addresses are given (today, and the PM's page).
2. Open each at an address the PM gives. Needs the 2 addresses.
3. Leave them off the page. Differs from the PM's page.

### 6. Cost to people part way through
None. No run, queue or member list is involved; the words are drawn fresh on each load.

### 7. Data shape and undo
Nothing is stored under any option. Each is undone by a small code change.

### 8. Law and privacy
GDPR Art. 13: notice is due when data is collected. The sign-in pages send a username and password to the platform's sign-in, which LB-779 does not change. Whether the platform already gives a notice there, and whether a legal app's sign-in page must link one, are not known from the book. A person decides.

### 9. Pick and why
Recommended: option 1, the PM's page and today; nothing to build until she gives addresses. Not decided by an agent, because the law and privacy test is yes. Pre-mortem: three months later a customer's legal team asks why Privacy opens nothing. Guard: the PM answers with the 2 addresses, or says to take the words off.

### 10. Proof that it works
Given the sign-in page, the forgot password page and the update password page, under the answer the PM gives
When the person clicks Privacy and then Terms of Service at the foot of the left half
Then each opens the address the PM gave, or, if she keeps option 1, both words show, the address and the page do not change, and nothing opens
