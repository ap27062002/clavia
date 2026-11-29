# legal-brain-research-loop: libraries

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey rules 1 to 5. Never push or open a PR. Never print a secret, cookie or token.
Rules 7 to 15 are for build steps: skip them. Change no file outside .loop/. Install nothing.
GOAL: Find libraries that do "What the library must do" from FACTS, compare them, and pick one with why.
READ: FACTS (this run's values); app/package.json (what we already use).

DO:
1. Web check, as in the competitors step: your own web tool, else `curl -sSL --max-time 30 "<url>"`. Nothing comes back: stop true, why "no web access in this run: <what failed>". Never compare from memory.
2. Already have it? Is a library in app/package.json able to do the job? Put it first in candidates with "inApp": true.
3. Find 3 to 6 candidates. Both kinds:
   - open source: search npm and GitHub for the job's words.
   - paid: search "<job> SDK commercial licence React".
4. For each candidate, read its own page, its licence file, its npm page and its GitHub page. Fill:
   - licence: the SPDX name (MIT, Apache-2.0, AGPL-3.0, commercial ...). risk: "ok" for MIT, BSD, Apache, ISC; "check" for MPL, LGPL; "high" for GPL or AGPL (a hosted SaaS that changes AGPL code must publish it), and for "source available" or a dual licence whose free side is AGPL.
   - price: "free", or the price the page shows, or "ask sales". Never a guessed number.
   - react: "native React", "has a React wrapper", or "plain JS". ts: true when it ships its own types.
   - lastRelease (date of the newest npm version), stars, openIssues: as the pages show them on date from FACTS.
   - size: the npm unpacked size or the bundlephobia min+gzip size, and which one it is.
   - selfHost: true when it runs fully in our browser or our backend, with no content sent to the vendor. A legal app sends no contract text to a third party unless the PM says so: false is a privacy door.
   - url: the page you read. Every number has the url it came from.
5. pick: ONE name. Ask IN ORDER, the first that fits wins:
   a. A candidate already in app/package.json that does the whole job.
   b. Among risk "ok" and selfHost true: the one with the newest release and React fit.
   c. A paid one with selfHost true, when no open one does the whole job. Say the price is a money door for the PM.
   d. None fits: pick "build it ourselves" and say why.
   pickWhy: two sentences. runnerUp: the second choice and when it would win.
6. notChecked: what you could not see (a price behind a form, a licence page that did not load).

ANSWER (this shape, your values):
{"candidates":[{"name":"tiptap","kind":"open source","licence":"MIT","risk":"ok","price":"free core, Pro extensions paid","react":"native React","ts":true,"lastRelease":"2026-11-10","stars":"30k","openIssues":"700","size":"min+gzip 45 kB (bundlephobia)","selfHost":true,"inApp":false,"url":"https://github.com/ueberdosis/tiptap"}],"pick":"tiptap","pickWhy":"MIT, self-hosted, native React with types. Its React fit and upkeep beat the rest.","runnerUp":"Lexical, if we drop the Pro extensions","notChecked":[],"stop":false,"why":""}
why: the reason when stop is true; else "".

STOP: stop true when the web cannot be reached (step 1). Never invent a licence, price, date or number.
