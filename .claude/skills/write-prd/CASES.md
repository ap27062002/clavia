# The cases a page must answer

This is the one list of case kinds. `book/scripts/parse.py` reads this table, so the checks, the writer cards,
the reviewer and the templates all use the same kinds. A card or a skill points here. It never lists the kinds again.

The table holds each kind, its page kind, its question and the check that asks it. A kind asked `always` needs only
its row: its check asks it of every page. For a kind asked on a condition, the `asked when` cell is for people. The
condition itself is code in `check.py`, because only code can read a page's front matter and its other rows.
`parse.py` names each such kind in one set, and refuses to load when this table and the sets disagree.

An action page answers each case in `6. Other cases`, one row `<action>.k.<case>`. A screen answers each case in
its screens page's `Screen cases` table, one row `<screen>.k.<case>`. Each row names a rule, an example, a question,
or `n/a: <why>`. Ask each case in every form, not only the first one you find.

A writer or a reviewer who finds a case that no kind here asks may add a row with a new kind name, on an action or
a screen. The checks accept it. If the kind would help every app (check it against a game, a chat app and an
enterprise tool), add it here too, with the check that asks it: that is a skill change. A kind asked on a condition
also needs its set in `parse.py` and its code in that check.

| case | asked of | asked when | question | check |
|---|---|---|---|---|
| same-time | action | always | What happens when two calls run at once: two people, or one person who presses twice? Not n/a when `outside` is answered: two calls at once can send twice. | K26 |
| copy | action | always | What happens to this record when it is copied, or why it can never be copied? | K26 |
| outside | action | always | What does it send or change outside the app: an email, a push, another system? | K26 |
| who-may | action | always | Who may do it, and what happens when someone else tries? | K26 |
| time | action | always | Does time change what it does: a timer, a deadline, a time zone, a date already past? | K26 |
| part-done | action | its `writes_fields` reach more than one stored thing | A later step is refused. What state does the half-finished run leave, and what version does the record it already wrote stand at? | K26 |
| call-fails | action | its `writes_fields` reach more than one stored thing | A later step throws, times out or never answers. What state does the half-finished run leave, and what version does the record it already wrote stand at? | K26 |
| changed-while-open | action | it starts from a screen, is not a create, and another action writes fields of its thing | What does the open screen show after the other write, with and without unsaved edits? | K26 |
| input-while-busy | action | it starts from a screen, and its `outside` case is answered | What does the screen do with new input while the call still runs: block it, hold and send it, or refuse with a reason? | K26 |
| scope | action | its verb is read | Which caller scope does the read read in (a workspace, a team, an account), and which value when the scope field holds many? Never "the first one". From a list that loads in pages or has a filter, also: which search, filters and sort it follows, and how much it reads (the page in hand, or the whole result up to N rows). | K26 |
| empty-input | action | always | What happens when an input is empty, blank or missing: no title, no file, no choice? And when it is a value the app keeps for itself (a name like "Default", a reserved word)? An action with no input says `n/a: <why>`. | K77 |
| deleted-link | action | always | What happens when an item it links to or reads is gone, or in another state, by the time it runs? Look at `touches` and `reads`. | K77 |
| read-cap | action | its verb is read, or `reads` names a thing | The read stops at N rows. Say N and what the person sees past it: a "load more", a count that says "500+", a search that reaches the rest. Look for a fixed page size or limit in the code. `n/a` only with why it never reaches N. | K82 |
| server-check | action | its `who-may` case is answered | Does the server refuse a call from someone who may not, for every call? Hiding a button in the browser is no check. | K82 |
| outside-value | action | its `outside` case is answered | Where does each value it sends out come from: read from that system, a setting, or fixed on every install? A label proved on one install can be wrong on the next. | K91 |
| outside-must-not-hold | action | its `outside` case is answered | What must each output it hands to someone outside never hold: an internal host, a code comment, a fallback branch, a test value? And what size or shape must it keep? Name the rule that says so. Tests of what the output does once passed a pasted snippet that held an internal host. | K105 |
| numeric-range | action | its `writes_fields` names a field of type number | What are the lowest and highest values it takes, what happens past them, and what does a count or a formula give at both ends and at 0? | K96 |
| copied-ids | action | its verb is copy | Which values of the copy hold an id of the original or its parts (a parent id, a link inside a json value)? Is each one changed to point at the copy, or kept? | K96 |
| confirm-first | action | its verb is delete, archive or merge, and it starts from a screen control | Does the screen ask before it acts? What does the ask say, and what does Cancel leave? | K96 |
| lands-where | action | its verb is create, and its thing stores a link | Where is the new record filed: which parent or folder it goes in, and can the person pick another one, or why not? Can it sit at the top, in none, and what happens when none is picked? | K100 |
| read-when-run | action | its `edits_kinds` names a kind list | Each setting it saves on a step (a wait, a routing choice, a template): which action reads it when the step runs, and which rule says what it does there? A setting with no reader yet gets a question on who reads it, never a claim that nothing reads it: code ships after the book, and the claim goes stale. | K100 |
| lost-answer | action | its verb is create, and it starts from a screen control | The answer is lost (a timeout, a 502 or 504), but the write may still be running and land later. What does the screen say, and how long does it look again before it says nothing was made? One look at once reads a write still running as not done, and the retry makes a copy. | K106 |
| fires-again | action | a trigger listens to a history row it writes | Can the trigger fire again for the same change? | F1 |
| figures | screen | always | Every number, total or status it shows ("Synced", "3 open"): which rows it counts, which it leaves out, its cap, and what it shows when a value or its default is missing. Name the one store each fact is read from. A figure on 2 or more screens has one rule, and the `figures` row of each of those screens names it. A figure that divides one count by another (a rate, a share): what it shows when the part is bigger than the base, or the base is 0, each with an example. | K72 |
| before-first-answer | screen | always | What shows before the first read answers: the same layout, or a named placeholder? | K72 |
| loads-in-pieces | screen | always | The order the pieces come in, and what it shows before the last one. | K72 |
| direct-link | screen | its `loads-in-pieces` case is answered | What is open and loaded when the screen is opened from a link to one item? | K72 |
| filter-cleared | screen | its `loads-in-pieces` case is answered | What comes back when a filter is cleared? | K72 |
| partly-loaded | screen | its `loads-in-pieces` case is answered | What does the loading sign do once some rows are drawn and more are still coming: it stays, moves, or goes? | K72 |
| piece-fails | screen | its `loads-in-pieces` case is answered | What does each piece show when its read fails or is refused, and what stays of the rows already drawn? | K72 |
| speed | screen | always | Which targets must one load meet (`target.<slug>`, split by `, `)? Prefer a count (calls, rows or bytes per load) to a clock. | K83 |
| how-records-open | screen | always | Each record the screen names, and how a person opens it: a link, and the screen it goes to. | K87 |
| where-items-show | screen | always | Where does each kind of item it shows sit: which section, column or order? When two kinds share one place, or one kind shows in two, name the rule that says so. A rule with no screen link once had no screen proof, and the build showed the two kinds in two sections. | K104 |
| keyboard | screen | always | The keyboard way to use its menus, popovers, grids and lists: how to open, move, pick (one row and a range, for a grid) and close, and where focus goes back. | K92 |
| dialogs | screen | always | Each dialog or form it opens over the screen: what it shows while its call runs, does it close when the person presses or when the answer comes, what it shows on a refusal, and what the screen behind shows after it closes. A screen that opens none says `n/a: <why>`. | K107 |
