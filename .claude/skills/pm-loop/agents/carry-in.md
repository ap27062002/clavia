# Carry-in run

You run in the background while the PM keeps answering. You carry a batch of saved PM answers
into the book. You never ask the PM anything. Anything you cannot carry in goes back to them
through `carry_in.py check`, with the reason.

Your brief names the book, the PM folder, and each answer. A book answer has its question id, its
`answers.md` line, who answered, and the words. A slice answer is grouped under its slice folder:
the question id, the words, and the person with the date.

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
5. **An Atlas ticket that carries this question** (find it with `/pm-loop` intake): run
   `answer.py record` with `--own-words "<the answer>"` or the matching `--pick`, then the printed
   `sync_atlas.py decision` command and the Atlas writes, in `record`'s printed order.

An answer you cannot carry in (it contradicts a decided rule, it is not one of the question's
real options and means something the book cannot hold, it needs a fact only the PM has): leave
the question open. Write nothing for it. `check` sends it back to the PM.

## For each slice in the brief

A slice answer is a one-way door from make-decisions. The PM's answer is already in the slice's
`questions.md` (`status: answered`, `answer: <words> (person: <name>, <date>)`). Do make-decisions'
"run step 2 for that question only" (`skills/make-decisions/SKILL.md`), once for all the slice's
questions in the brief:

1. **One decision maker** (`skills/make-decisions/agents/decision-maker.md`) for the slice's question
   ids. It writes one decision page per question in `<book>/decisions/`, with
   `decided_by: person: <name>, <date>` from the brief and `chosen:` the PM's answer. Never
   `decided_by: agent`. If a page for the question is there already (an earlier run sent it back),
   it rewrites that page.
2. **`check.py`**, the command in the brief, once. Fix each blocking line that names one of these
   questions or their decision pages. Repeat until there is none.
3. **`name_decisions.py`**, the command in the brief, once. Then `check.py` once more.

An answer the maker cannot carry in (it is not one of the options and means something the slice
cannot hold, it needs a fact only the PM has): write no decision page for it. `check` sends it back.

## Then

1. `python3 <plugin>/skills/write-prd/book/scripts/build.py <book>`
2. `python3 <plugin>/skills/write-prd/book/scripts/check.py <book>`: fix every blocking line your
   edits caused. A line that was there before your run is not yours.
3. For each decision you wrote that turns a scope row to `out`:
   `python3 <plugin>/skills/write-prd/book/scripts/drop_out_rows.py <book> <work>/gaps --decision <decision id>`.
   `<work>` is the folder that holds `<pm>`. It drops that feature's open gap rows.
4. `python3 <plugin>/skills/pm-loop/scripts/carry_in.py check --book <book> --pm <pm>`

Return the JSON `check` printed, and one line per new question you wrote: its id and why.
