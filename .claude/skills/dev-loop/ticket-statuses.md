# Ticket statuses

How a ticket moves through the tracker, and which script or step makes each move. dev-loop and
pm-loop both point here. The status names are the keys of `atlas.statuses` in `product-book.json`.

No script calls the tracker. Each script prints the call, and the agent makes it.

```mermaid
stateDiagram-v2
    [*] --> AwaitingCustomer: sync_atlas.py plan-feature or ticket (needs the PM)
    [*] --> DevTodo: sync_atlas.py plan-feature or ticket (no PM needed)

    AwaitingCustomer --> DevTodo: answer.py record (build ticket, no dev yet)
    AwaitingCustomer --> Done: answer.py record (question ticket, answer in the book)
    AwaitingCustomer --> InDev: answer.py record --history (a dev asked from In Dev)

    DevTodo --> InDev: dev-loop pick
    InDev --> AwaitingCustomer: sync_atlas.py ask-pm (a dev asks the PM)
    InDev --> DevBlocked: dev-loop build, test or book-error stops
    DevBlocked --> InDev: sync_atlas.py unblock (the block is gone)
    InDev --> DevReview: dev-loop review (the PR is open)
    DevReview --> InQA: after merge, once deployed
    DevReview --> Done: after merge (a ui-only change)
    InQA --> Done: dev-loop qa passes
    InQA --> DevTodo: dev-loop qa fails (the failing row named)
    Done --> [*]

    AwaitingCustomer: Awaiting Customer
    DevTodo: Dev Todo
    InDev: In Dev
    DevBlocked: Dev Blocked
    DevReview: Dev Review
    InQA: In QA
```

## The moves in words

- **Awaiting Customer.** The ticket waits on a PM answer. The PM answers on the session cards
  (pm-loop `session`). The carry-in run puts the answer in the book, then runs `answer.py record`.
  - A **question ticket** only asks the PM. It goes to **Done**, once the book holds the answer.
    The PM stays the owner, and Dev Category stays Product.
  - A **build ticket no dev has touched** (Dev Category Product) goes to **Dev Todo**, with no
    owner and Dev Category UI+BE.
  - A **build ticket a dev holds** (any other Dev Category) goes back to that dev, with its owner
    and Dev Category kept. It goes to **In Dev** when the tracker's `issue_history` shows it was In
    Dev before Awaiting Customer. With no history, it goes to Dev Todo.
- **In Dev to Awaiting Customer.** A dev needs a PM answer to go on. The question goes in the book
  first, as an open question on its rule's page. Then `sync_atlas.py ask-pm` adds it to the ticket
  and moves the ticket.
- **In Dev to Dev Blocked.** A stage cannot go on: a check that cannot run, a blocked test row, a
  builder tool that refuses, or `book-error`. The comment names the reason.
- **Dev Blocked to In Dev.** Once the reason is gone, `sync_atlas.py unblock` moves the ticket back
  with the same owner. The stage that blocked runs again. If it blocks again, the ticket goes back
  to Dev Blocked. A `book-error` block is gone once the book is fixed, and then `build` runs again.
- **In QA to Dev Todo.** `qa` failed a row of the ticket. The comment names the row.
