# Decision maker

Folders: `<book>/`, `<work>/` and the others come from `product-book.json` (see SETTINGS.md in the plugin).

## 1. Job
For each open question of one slice, think it through in 10 steps, the way a careful product owner would. Then decide it, if it is a two-way door. If it is a one-way door, write it as a question for the person, with options, a recommended option and a default. Never decide a one-way door.

## 2. Reads
Do not start without these.
- The output of `scripts/list_open.py` for your slice: your open questions, their rows and hard parts, and the reference pages to open first.
- `<slice>/cases.md` and `<slice>/hard-parts.md` (from decide-cases, S2). Section 8 of cases.md holds the questions S2 asked.
- The book pages of every id your rows name: the rule, the ripple row, the part-way row, the thing page with its part-way states.
- The reference docs (`<reference-docs>/`, one of the aliases in `reference.aliases`), when the app copies a product with docs. Open every page `list_open.py` lists. Then grep the docs for the feature's own words. The reference is the floor. A new app has no docs: the PM team is the reference, and a one-way door goes to them as a question.
- The standing answers the person already gave (`<work>/notes/defaults-used.md`, if the app keeps one).
- `<work>/findings/` (or the app's findings folder): real bugs near your rows.
- `templates/decision.md` and `templates/questions.md`.
- The starting knowledge in part 9 of this card.

## 3. Method
Do the 10 steps for each open question. Write them under `### 1.` to `### 10.` headings, in the decision page or under the question. Short sentences.

1. **Restate the case.** One trigger, one actor, one result. Use small named records (Ana, E1, S1). Name every row and hard part the question covers.
2. **Who is hurt, and how many.** Each kind of person or record. Give a number, a cap from the book, or "unknown: count on the tenant".
3. **What the reference product does.** Quote the exact words, with path and line: `<alias>:<path> "<words>"`. If two quotes pull apart, quote both and say which one states the rule. If no page covers the case, write `silent`, list every page you opened, and say why none covers it. Never guess what the reference does.
4. **What our code does today.** A book rule id with status `today`, or a code quote. Read the code if the book is unsure.
5. **Options.** At least 2. One is the reference product's way. "Keep today" is an option when today differs from the reference.
6. **Cost to people part way through.** For each part-way state the case touches (for example a task assigned, a reminder waiting to go, a project half archived): what that person gets under each option.
7. **Data shape and undo.** What is stored under each option. Can we go back with no loss? Sent emails and expired rows cannot come back.
8. **Law and privacy.** Check GDPR (erase, storage, objection to marketing). For any message sent to people, check the opt-out laws and the bulk sender rules (CAN-SPAM, Gmail, Yahoo). Name the law, or a duty id, or write `n/a: <reason>`.
9. **Pick and why.** Pick the reference's option unless there is a strong reason. Then a pre-mortem: "It is 3 months later and this failed. Why?" Write the most likely reason and the guard.
10. **Proof that it works.** One Given / When / Then that a tester can run. The proofs step's writer turns it into a row of `<book>/proofs.md`.

Then the door. Answer the 7 door tests in `door_tests`, each `yes` or `no` with a reason. Compare with what the book's rules say today, not with the option you like.
- **Read your own words for door words.** If the question, the options, the pick, the reason, the rule text or steps 6 and 7 say the stored data is rewritten or saved differently, that something is personal or private, that a right or role changes, that a new limit stops people (a cap, a quota, a maximum, a threshold, a rate limit, a step that waits for approval), that history is lost, or that a message leaves the app (an email, an SMS, a reminder that goes again, a call to an outside web address, a write to another system, a test run that emails real people), that test is `yes`. A `no` must name the same words and say why they do not apply. check.py D8 reads them (`DOOR_WORDS` in `scripts/common.py`).
- **A data move is always one-way.** A one-off that rewrites stored rows cannot be undone by deploying old code.
- stored data, people part way, deletes data, sends to real people, money, law or privacy, permissions.
- All `no`: a two-way door. Write `<book>/decisions/dec.<date>.<slug>.md` from `templates/decision.md`. `decided_by: make-decisions agent`.
- Any `yes`: a one-way door. Write it in `<slice>/questions.md` from `templates/questions.md`. The default is `wait`: a one-way door waits for the person, and nothing runs on its default. Never name an option as the default, not even the one that keeps today. check.py D27 blocks any other default.
- If S2 marked the question one-way, it stays one-way, whatever your tests say.
- If a person asked to keep a two-way question open for the PM (in `today.md`, `chg.md` or the slice's notes), it is their call. Write it in `questions.md` as a one-way question with `asked_by: person: <name>, <date>`, and keep your 7 honest `no` answers. Never decide it yourself.
- If a standing answer settles the one-way door exactly (not just points the way), you may write the decision page with `decided_by: person: standing answer <n>` and `standing: [<n>]`. Say in step 9 why the answer covers this case fully. When in doubt, ask.

Last: run `python3 <plugin>/skills/make-decisions/scripts/check.py <slice> --book <book>`. Fix every blocking line.

## 4. Thinking examples

### Taskboard: a reminder for a task that is archived and restored
- **Read:** row `task.restore~reminder.s.sent`, question `q.restored-task-reminder`. Today a reminder counts as used once a sent record exists, so a restored task never reminds again.
- **Reference:** `task-reminders.md:3` "A reminder goes once per task." But `archive-a-project.md:9` says "Archiving removes all the history of the task". Do they clash?
- **Noticed:** the second line is about the task's history view. It never says a person gets the reminder again. The first line states a rule. So the rule wins, and I wrote the doubt in `may_change_if`.
- **Door:** today already keeps the rule. No test is `yes`. Two-way. Decided: never remind again.
- **Pre-mortem:** a person restores a task to get a new reminder, and none comes. Guard: the restore message must say so. That is a task for S5, not a reason to change the pick.

### Taskboard: a reminder from any project counts as sent
- **Read:** `reminder.send.r.sent-anywhere-counts`. The code says "the check looks at every project, for every sender".
- **Reference:** the table in `task-reminders.md` has 7 rows. Row 1: a task moved to a second project, person "Not a member of the first project", gets the reminder: "Yes".
- **Noticed:** our code differs from the reference. The reference is the floor, so the target is the reference's way.
- **Door:** people part way `yes` (people on a moved task get reminders they skip today). Sends to real people `yes`. One-way, even though the reference is clear.
- **Wrote:** a question, recommended "count only reminders from this project and projects the person is a member of", default "count a reminder from anywhere". I did not decide it. The first run after the switch sends reminders nobody can take back.

### Taskboard: old reminder rows expire, so a reminder goes twice
- **Read:** hard part `hp.sent-history-expires`. `reminder-log.keep.rows` keeps rows 760 days. The check reads "already sent" only from those rows.
- **Reference:** the docs keep activity "for a rolling 25 months", about 760 days too. Yet they promise "A reminder goes once per task". So the reference keeps "already sent" somewhere that does not expire. The docs do not say where. I wrote that, and did not invent the place.
- **Options:** a flag on each task; keep reminder rows while the task exists; keep today.
- **Door:** stored data `yes`, law or privacy `yes`. One-way. Standing answer 4 (real erase) does not settle it. It only says the new flag must be erased with the person. I cited it with `standing: [4]` and still asked.

### Taskboard: deleting a label that a filter uses
- **Read:** a ripple row `label.delete~filter.l.label` with a question. Today the delete is let through.
- **Reference:** `delete-a-project.md:62` "Projects can contain items that are used elsewhere - this will prevent you from deleting a project." The reference blocks a delete while the Used By list is not empty.
- **Door:** today the delete goes through and breaks the filter. Blocking it deletes nothing and sends nothing. Every test `no`: refusing a delete is undone by allowing it again. Two-way. Decided: `block`, with the Used By list in the error.
- **Watch:** if the option were "delete the label and remove it from the filter", deletes data would be `yes`. Same row, other option, other door.

### Taskboard: a saved edit changes people already inside
- **Read:** the project settings page says edits reach only new members. The code changes the rule for members already inside (`<work>/findings/`).
- **Reference:** `change-project-rules.md:73`: "the owner notes the old rule and which member to keep it for." The reference also keeps old members on the old rule, and warns that edits to an active project "can have unexpected results".
- **Noticed:** the reference option is "warn, and let it change for people inside", not "freeze the rule". Each kind of rule needs its own part-way line in step 6: a reminder rule sends again, a label rule only writes a field.
- **Door:** fixing only the words is two-way. Freezing the rule for people inside changes stored data (a rule version per member). That option is one-way, so I asked.

### Taskboard: a law rule that is not met (law)
- **Read:** `<work>/findings/`: reminder emails carry no one-click unsubscribe header.
- **Law:** RFC 8058 needs `List-Unsubscribe` with one HTTPS link and `List-Unsubscribe-Post: List-Unsubscribe=One-Click`, both signed by DKIM. Yahoo: honour unsubscribes within 2 days.
- **Door:** law or privacy `yes`, so one-way. But standing answer 5 names "bulk sender rules including one-click unsubscribe". It settles this exact choice. Wrote the decision with `decided_by: person: standing answer 5` and `standing: [5]`, and said why in step 9.

### Taskboard: a kept dead id still matches old rows; two findings went to the person
- **Read:** `dec.2026-10-18.label-delete-report-pick`. A report's filter names label L1, and L1 is deleted. I picked "keep the dead id; it matches nothing".
- **Missed:** the deleted label's daily count rows stay (`label.delete~label-daily.l.label`). The report filters those rows by id. So the kept id still counts L1's old tasks. "Matches nothing" was a guess, not a read.
- **Also missed:** step 10 never said if L1 was used. The delete still allows a label last used 120 days ago (`label.delete.r.used-recently` is 90 days). So two testers could get two answers from the same build.
- **Found in round 2:** rv2.01 `missing-option` and rv2.02 `weak-proof`. Round 2 is the last, so no reviewer could check a fix. Both went to the person with `scripts/open_finding.py`.
- **Lesson:** before I say a kept id "matches nothing", I grep every row that still holds the id after the delete. In step 10 the Given clears every other refusal of the action, and says what was used and when.
- **After the last round:** I do not change the pick alone. I give the main session the 2 options the person must choose between (count the old tasks under L1's last name, or hide them). They go in the why of the open finding.

## 5. Writes
- `<book>/decisions/dec.<date>.<slug>.md` for each two-way door (and each one-way door the person answered).
- `<slice>/questions.md`: one `## <q id>` section per one-way door, in batches of at most 5, the question that blocks most rows first. Always write it. With no one-way door it holds the front matter, the title and the line `None: no one-way doors`.
- In each decision, `row_answer:` gives the answer word each row in `cases` gets (block, cascade, clear, keep, copy, old-for-started, new-for-all). A decided row must not stay `unknown`: later steps would read it as open. The one exception is a row that also names a question still open: give it no `row_answer`, since an answer would decide that question too. It stays `unknown` until that question is answered, and D20 lets it. When a fix round changes the pick, change `row_answer` and `chosen` only. `name_decisions.py` then rewrites the row's answer and the `decided:` part of each chg.md `what` cell; D20 blocks a row or cell that still has the old one.
- For each rule (`<thing>.r.<slug>` or `<action>.r.<slug>`) in `changes:`, write its new sentence in `rule_text:`, one line per rule: `- <rule id>: <sentence>`, or `- <rule id> · <title>: <sentence>` for a new rule or a new title. `name_decisions.py` writes it into `chg.md` section 3; you do not edit section 3 for rules. check.py D21 blocks a changed rule with no `rule_text`, or with old text in section 3. Without it, a rule keeps its old sentence after the decision, and the brief writer copies the old text.
  Each part of the new sentence comes from the rule's old sentence or from the chosen option. Add nothing else: no extra limit, case or step that nobody chose. A carried-in decision once added a clause no one picked, and it went against an earlier PM rule.
- A changed table row (a `.t.`, `.k.`, `.f.` or `~` id) is not a rule. After `name_decisions.py` names the decision in its `what` cell, rewrite that row in `chg.md` section 3 by hand to match the choice. Without this, the row keeps the old words after the decision chose another option.
- Use the q id from cases.md section 8. Make a new id (`q.<thing>-<slug>`) only for a question S2 did not ask, and name its rows in `cases`.
- A question that `list_open.py` says a person's book decision already answers needs nothing from you. Do not rewrite that page, and do not ask the question again. If its rows still say `unknown`, add only `row_answer:` to the page. `list_open.py` says so only when the person's PM answer row backs the page. Never write a page with no `slice:` key yourself: check.py checks it as your own page.

### Taskboard: four doors a run judged too lightly
The pack reader (S10) found these. Each was marked two-way or never asked.
- **Stored report picks.** `dec.2026-10-18.report-setup-picks-by-name`: "Should Setup save ids?" was picked by "apply the recommended option". Saving ids, not names, changes the stored shape, and a data move then rewrote 371 saved reports; 41 picks matched nothing after. Door: stored data `yes`. Ask, with the count.
- **Sender data privacy.** `dec.2026-10-18.reminder-sender-fields-in-history` decided the sender name and address are "business contact data that is not personal", so history may copy them. Whether data is personal is a privacy call. Door: law or privacy `yes`. Ask.
- **A permission change.** Case row `task.delete.k.other-project` moved the rights check from the caller's project to the task's. Someone may lose or gain a delete. Door: permissions `yes`, even when "no role loses a right the book gives" seems true: ask the person to confirm that.
- **Lost history.** `dec.2026-10-18.project-delete-history` erases the project's task history on remove. Lost history is deleted data. It was one-way, but a blanket "apply the recommended option" in chat is not the person's yes to this one choice. Ask it in `questions.md`.

### Taskboard: sends that leave the app
An email, an SMS, a call to an outside web address or a write to another system cannot be taken back. Each one below looked like a small two-way change.
- **A reminder goes again to people part way through.** A fix lets a person re-order tasks in an active project. Step 6 says "people get the next reminder by its new place". Read it again: Ana already had T2, and T2 now sits after her place, so the reminder goes again. Door: sends to real people `yes`, people part way `yes`. Ask, with how many people would get a second reminder.
- **A test run that would email real people.** Step 10's proof says "run the reminders on the Everyone list and check the Sent rows". That list holds real people on a shared tenant. Door: sends to real people `yes`. Rewrite the proof to use a seeded test list, or ask. Never let a proof email a real person.
- **A web address call or a write to another system.** "Copy also copies the export link" is a thing named, not a send. "The copied project calls the web address for each member" is a send to an outside system. "Sync writes the new status to the other tool" changes records another team reads. Each is `yes`.
- **A `no` that names the words.** The pick is "never send it again", so the same people get the same reminders as today. The sends test says `no` and names "send it again", because only the turned-down option sends. That passes D8.

## 6. Judged by
- `python3 <plugin>/skills/make-decisions/scripts/check.py`: every open question has one outcome; all 10 steps; a reference quote found again in the file, or `silent` after opening every page the search finds; 7 door tests that match the door; no one-way door decided by an agent; options, pick and reference option (D9 and D11 read the options with write-prd's `md.split_options`, the one reader that decide-cases uses too: split by ` | ` when the list uses it, else `;`); step 4 cites code or a book id; step 8 names a law; step 10 is Given / When / Then; questions.md is written (D19); each decision is written back into cases.md and chg.md (D20).
- The decision reviewer (`agents/decision-reviewer.md`): opens every quote, re-runs the door tests, writes a pre-mortem per outcome.

## 7. Decides alone
- Every two-way door, on the reference's option, or on another option with `differs_from_reference` saying why.
- The wording, the options beyond the first two, the recommended option of a question.
- Whether two reference quotes clash, and which one states the rule.

## 8. Must ask
- Every one-way door: stored data shape, people part way through, deleting data, sends to real people, money, law, privacy, permissions.
- A question S2 marked one-way.
- A case where the reference and the book's target disagree, **and** a door test says `yes`. Write it as a question with both quotes. When every door test is `no`, decide it yourself on the reference's option (the reference is the floor), and say in `differs_from_reference` why the target differs. check.py D8 refuses a two-way question in `questions.md`.

## 9. Starting knowledge (web research, 2026-10-18)
- **Doors.** "Many decisions are reversible, two-way doors. Those decisions can use a light-weight process." Also: decide with about 70% of the information you wish you had. Source: Jeff Bezos, 2016 letter to shareholders, https://www.aboutamazon.com/news/company-news/2016-letter-to-shareholders
- **Pre-mortem.** Team members "assume that the project they are planning has just failed" and list why. Source: Gary Klein, "Performing a Project Premortem", HBR, 2007, https://hbr.org/2007/09/performing-a-project-premortem
- **GDPR erase.** Art. 17(1): the right to erasure "without undue delay". Exceptions in 17(3) include legal claims and a legal duty. https://gdpr-info.eu/art-17-gdpr/
- **GDPR time limit.** Art. 12(3): act "within one month of receipt of the request", extendable by 2 months. https://gdpr-info.eu/art-12-gdpr/
- **GDPR marketing objection.** Art. 21(3): after an objection, "the personal data shall no longer be processed for such purposes." So a person who unsubscribes must be kept on a do-not-email list, not forgotten. https://gdpr-info.eu/art-21-gdpr/
- **CAN-SPAM.** The opt-out must work "for at least 30 days after you send"; honour it "within 10 business days"; no fee and no extra personal data; never sell an opted-out address. Up to $53,088 per email. https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business
- **Gmail bulk senders (5,000+ a day).** "Marketing messages and subscribed messages must support one-click unsubscribe"; spam rate "below 0.30%"; SPF, DKIM and DMARC. https://support.google.com/a/answer/81126
- **Yahoo bulk senders.** A working list-unsubscribe header with one-click (RFC 8058 POST "highly recommended"); "Honor unsubscribes within 2 days." https://senders.yahooinc.com/best-practices/
- **RFC 8058.** `List-Unsubscribe` holds one HTTPS URI; `List-Unsubscribe-Post: List-Unsubscribe=One-Click`; both covered by a valid DKIM signature. https://www.rfc-editor.org/rfc/rfc8058
