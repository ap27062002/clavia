# What counts as expected

Use this in every step that judges a result. A person decides what is expected. You never do.

1. Every check has `expected` and `source`, written BEFORE you run it.
   source = a book row id (in `prd/` or `prd/data/proofs.json`) or a PM answer (`pm:answers.md "<words>"`), with its words.
2. No row and no PM answer says what the case should show? It is not a check. Put it in `bookGaps`.
   Never write your own expected. Never write "nothing may appear".
3. Never a pass, unless a row says so:
   a. a failure, refusal or error that shows nothing;
   b. a spinner that never ends;
   c. raw error words, error names, addresses or ids on the screen;
   d. a button that does nothing.
4. Siblings must agree. Screens that share a helper, a component or a kind of state (the sign-in pages, every
   refusal, every empty list) must do the same thing in the same case. One differs? It is a gap, even when each looks fine.
5. A screen the ticket does not name: write what main shows and what the branch shows. Different, and no row
   states the new way? It is a gap.
6. A gap is the PM's. Never pick its answer. The PR still opens as a draft that names the gap.

A `bookGaps` item has these keys:
`{"screen":"/login","case":"500 with empty body","shows":"nothing","siblingsShow":"Forgot password shows fallback words","why":"no row says what shows","question":"What does sign-in say when the platform gives no reason?","options":["Couldn't sign in","Show nothing"],"recommended":"Couldn't sign in"}`
