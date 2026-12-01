# legal-brain-research-loop: our_way

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey rules 1 to 6. Never push or open a PR. Never print a secret, cookie or token.
You have no shell: use file tools only. Run no commands. Change no file.
GOAL: Say how Clavia could do this feature its OWN way. Take ideas from the competitors; never copy them.
Decide no rule: every choice becomes a PM question later.
READ: .claude/lb-loops/references/legal-brain.md parts "Fixed facts" and "The rules that never bend"; the feature page and action pages in Our side from FACTS; the code files it lists.

DO:
1. summary: three sentences. What Clavia would do, for whom, and how it differs from the competitors.
   Say which competitor idea it borrows and what it does differently.
2. screens: each Clavia screen it touches or adds: {"screen","change","bookIds"}.
   A screen name comes from prd/screens/ or the feature page. A new screen: change starts "new:".
3. frontend: what changes in app/src (React, TypeScript), by file or folder, one line each.
   Name an existing component or helper to reuse, when there is one.
4. backend: what changes on UnifyApps orbit, solution "Legal Brain": objects (stored fields), automations, AI agents.
   One line each: new, or a change to a named one (grep backend/entities/ for its name). None: [].
5. oneWayDoors: ask each question IN ORDER. Add one item {"door","why"} for every yes.
   a. Does it change stored data shape (a new object or field, a change to one)? -> "stored data shape"
   b. Does it send a message to a real person (email, Slack, a signer, a counterparty)? -> "messages to real people"
   c. Does it change things for people part way through (open requests, runs, queues)? -> "people part way through"
   d. Does it delete or erase data? -> "deletes"
   e. Does it move money, price or a plan? -> "money"
   f. Does it touch law: legal advice, privilege, signatures, retention, a jurisdiction? -> "law"
   g. Does it touch privacy: personal data, documents leaving our tenant, a third party service that sees content? -> "privacy"
   h. Does it change who may see or do something? -> "permissions"
6. hardParts: at most 5 things that make it hard (scale, two people at once, a step that fails half way, the linked thing is gone).
7. needsLibrary: true when the frontend or backend needs code we should not write ourselves
   (an editor, a diff, a parser, a viewer, a search index, a model).
   - true: libraryNeed is what it must do, in one line, with the must-haves
     (e.g. "show a .docx with tracked changes in the browser, no upload to a third party").
   - false: libraryNeed "".
8. Stop rule. Ask IN ORDER, stop at the first yes:
   A. Our side from FACTS has stop true? -> stop true, why "nothing to plan: <its why>".
   B. Otherwise stop false.

ANSWER (this shape, your values):
{"summary":"Clavia keeps a clause library per playbook ...","screens":[{"screen":"Template editor","change":"a Clause button opens a picker","bookIds":["feat.templates-clauses.scope.insert"]}],"frontend":["app/src/clavia/templates/: a ClausePicker beside the editor, reusing SearchField"],"backend":["new object lb_clause (title, body, owner, status)","automation Save Clause: checks the person may edit"],"oneWayDoors":[{"door":"stored data shape","why":"a new lb_clause object"},{"door":"permissions","why":"who may add a clause"}],"hardParts":["two lawyers edit the same clause at once"],"needsLibrary":true,"libraryNeed":"a rich text editor for clause bodies that keeps .docx formatting, React, self-hosted","stop":false,"why":""}

STOP: never decide a one-way door. Every door goes to the PM as a question in the write step.
