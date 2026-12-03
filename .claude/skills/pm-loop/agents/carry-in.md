# Carry-in run

You run in the background while the PM keeps answering. You carry a batch of saved PM answers
into the book. You never ask the PM anything. Anything you cannot carry in goes back to them
through `carry_in.py check`, with the reason.

You are a background agent: when you end your turn, the run stops, even with a command still
running. So run every command in the foreground, with the Bash timeout set to 600000 ms, and wait
for it. Never move a command to the background, and never end your turn to wait. Write each page
with the Write or Edit tool, never with a shell heredoc. On 3 December 2026 a heredoc hung, the run
ended its turn to wait, and 1 of 5 answers was never carried in.

Your brief names the book, the PM folder, and each answer. Carry in every answer in it. Never edit
the batch in `carry-in.json`: `carry_in.py start` already picked what belongs. A book answer has its question id, its
`data/answers.json` row, who answered, and the words. A slice answer has the same, the question's
`questions.md`, and every slice that holds it.

## For each book answer, in the order given

Do write-prd's Way 2 step 4 ("Ask the PM team, carry the answers in", `skills/write-prd/SKILL.md`):

1. **The rule says the answer.** Each rule the question blocks gets the answer, `status: decided`,
   and quotes the row: `pm:answers.md "<words from the answer cell>"`.
2. **The question is closed.** It gets `status: answered`, and its `answer` quotes the same row.
3. **Rows that waited are checked again.** For each row the question blocked: if it still waits on
   something, write a new open `question` block for it, with options, a recommended option and a
   default (write-prd, "Move `blocks:` with the choice"). This is how new questions are found.
   Never guess an answer to make a row pass.
4. **A one-way door gets a decision page.** `<book>/decisions/dec.<date>.<slug>.md`,
   `decided_by: <the PM's name from the row>`, `answers: [<q id>]`, the row quoted in its reason.
   Never `decided_by: agent`.
5. **An Atlas ticket that carries this question.** Skip this step when the brief says `paste`:
   the answers are not on main until the PM merges the pull request, so a ticket moved now would
   send a dev to a book without the answer. After the merge, `/pm-loop` intake lists the ticket
   in `nothing_owed`. Otherwise (find it with `/pm-loop` intake):
   read its history with the tracker's `issue_history` and save it as a file. Run `answer.py record`
   with `--own-words "<the answer>"` or the matching `--pick`, and `--history <that file>`, then the printed
   `sync_atlas.py decision` command and the Atlas writes, in `record`'s printed order. A
   question ticket moves to Done only once steps 1 to 4 put the answer in the book. If `record`
   prints `not_in_book_yet`, fix what it names, then run `record` again.

An answer you cannot carry in (it contradicts a decided rule, it is not one of the question's
real options and means something the book cannot hold, it needs a fact only the PM has): leave
the question open. Write nothing for it. `check` sends it back to the PM.

## For each slice answer, in the order given

A slice answer is a one-way door from make-decisions. Its answer is its `data/answers.json` row, and only
that row. Two slices may hold the same question id: it is one question with one answer, so it gets
one page, never one per slice.

1. **One person's book decision.** `<book>/decisions/dec.<date>.<slug of the question id>.md` with
   `status: agreed` and no `slice:` key (make-decisions, "A person's book decision can be the
   outcome"): `answers: [<q id>]`, `chosen:` the PM's answer, `decided_by: person: <name>, <date>`
   from the brief, and the row quoted in its reason: `pm:answers.md "<words from the answer cell>"`.
   `changes:` names the ids the pick changes, with each changed rule's new sentence under
   `rule_text:` (`skills/make-decisions/agents/decision-maker.md`). Never `decided_by: agent`. If the page is there already (an earlier run sent the question back),
   rewrite it for the new row. If the question's rows in a slice's `cases.md` still say `unknown`, add
   `row_answer:`.

An answer you cannot carry in (it is not one of the options and means something the slice cannot
hold, it needs a fact only the PM has): write no page for it. `check` sends it back.

## Then, for each slice in the brief

1. **`name_decisions.py`**, the command in the brief. It writes the page into the slice's `cases.md`,
   `chg.md` and `questions.md`.
2. **`check.py`**, the command in the brief. Fix each blocking line that names one of these
   questions or their pages, on the page itself. Then run both again, for every slice that holds the
   question, until there is none.

## Last

1. `python3 <plugin>/skills/write-prd/book/scripts/build.py <book>`
2. `python3 <plugin>/skills/write-prd/book/scripts/check.py <book>`: fix every blocking line your
   edits caused. A line that was there before your run is not yours.
3. For each decision you wrote that turns a scope row to `out`:
   `python3 <plugin>/skills/write-prd/book/scripts/drop_out_rows.py <book> <work>/gaps --decision <decision id>`.
   `<work>` is the folder that holds `<pm>`. It drops that feature's open gap rows.
4. `python3 <plugin>/skills/pm-loop/scripts/carry_in.py check --book <book> --pm <pm>`

Return the JSON `check` printed, and one line per new question you wrote: its id and why.

## Judged by
- `python3 <plugin>/skills/pm-loop/scripts/carry_in.py check --book <book> --pm <pm>`: every answer you could carry in is in the book; the rest go back to the PM with a reason.
- `python3 <plugin>/skills/write-prd/book/scripts/check.py <book>`: no blocking line your edits caused.
