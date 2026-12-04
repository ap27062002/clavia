# legal-brain-research-loop: our_way

GOAL: Say how Clavia could do this feature its OWN way. Borrow ideas from the competitors; never copy them.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means a value there.
- The featurePage and actionPages named in Our side from FACTS.
- The code files listed in Our side's `code`.

DO:
1. You have no shell. Use the file tools only. Change no file.
2. Decide no rule. Every choice becomes a question for the PM in a later step.
3. The book (`prd/`) decides behaviour. The prototype shows screens, never behaviour. Legal Brain copies no other product.
4. summary: three sentences. What Clavia would do, for whom, and how it differs from the competitors.
   Name the competitor idea it borrows and what Clavia does differently.
5. screens: each Clavia screen it touches or adds, as {"screen","change","bookIds"}.
   Take the screen name from `prd/screens/` or the feature page. A new screen: change starts "new:".
6. frontend: what changes in `app/src` (React, TypeScript), by file or folder, one line each.
   Name an existing component or helper to reuse, when there is one.
7. backend: what changes on the UnifyApps backend, solution "Legal Brain": objects (stored fields), automations, AI agents.
   One line each: "new ..." or a change to a named one. Grep `backend/entities/` for its name. None: [].
8. oneWayDoors: ask each question below. Add one item {"door","why"} for every yes.
   a. Does it add or change a stored object or field? door "stored data shape".
   b. Does it send a message to a real person (email, Slack, a signer, a counterparty)? door "messages to real people".
   c. Does it change things for people part way through (open requests, runs, queues)? door "people part way through".
   d. Does it delete or erase data? door "deletes".
   e. Does it touch money, a price or a plan? door "money".
   f. Does it touch law: legal advice, privilege, signatures, retention, a jurisdiction? door "law".
   g. Does it touch privacy: personal data, documents leaving our tenant, a third party that sees content? door "privacy".
   h. Does it change who may see or do something? door "permissions".
9. hardParts: at most 5 things that make it hard.
   Examples: scale, two people at once, a step that fails half way, the linked thing is gone.
10. needsLibrary: true when the frontend or backend needs code we should not write ourselves:
    an editor, a diff, a parser, a viewer, a search index, a model. Else false.
11. IF needsLibrary is true: libraryNeed is what it must do, in one line, with the must-haves.
    Example: "show a .docx with tracked changes in the browser, no upload to a third party".
12. IF needsLibrary is false: libraryNeed is "".
13. Answer stop true, why "nothing to plan: <its why>", when Our side from FACTS has stop true.
14. Otherwise answer stop false, why "".

ANSWER (this shape, your values):
{"summary":"Clavia keeps a clause library per playbook. Lawyers pick a clause beside the draft, as Harvey does, but Clavia ties each clause to its playbook position. Legora's shared folders are not copied.","screens":[{"screen":"Template editor","change":"a Clause button opens a picker","bookIds":["feat.templates-library.scope.insert"]}],"frontend":["app/src/clavia/templates/: a ClausePicker beside the editor, reusing SearchField"],"backend":["new object lb_clause (title, body, owner, status)","automation Save Clause: checks the person may edit"],"oneWayDoors":[{"door":"stored data shape","why":"a new lb_clause object"},{"door":"permissions","why":"who may add a clause"}],"hardParts":["two lawyers edit the same clause at once"],"needsLibrary":true,"libraryNeed":"a rich text editor for clause bodies that keeps .docx formatting, React, self-hosted","stop":false,"why":""}

STOP: never decide a one-way door. Every door goes to the PM as a question in the write step.
