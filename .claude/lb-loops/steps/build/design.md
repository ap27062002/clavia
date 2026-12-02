# legal-brain-build-loop: design

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.
First read .claude/lb-loops/references/sandbox.md. Obey it.

GOAL: Before any code, write down exactly what the prototype screen looks like, and which differences we keep on purpose.
Write no app code in this step.

READ: the task and decision in FACTS; .claude/lb-loops/references/prototype.md; .claude/lb-loops/references/proto-map.json.

DO:
1. Do SETUP.
2. Does the change show on a screen? (any .tsx or .css a route renders, any words, look or control on a screen)
   a. No: write `{"looks":false,"screens":[],"protoOnly":[],"accepted":[],"none":"no screen change"}` to .loop/design.json.
      Answer with looks false. Stop here.
   b. Yes: go on.
3. looks = true when the ticket is about how a screen looks (match, design, prototype, UI, align, spacing, colour, icon, style, layout).
4. Find the prototype screen. First yes wins:
   a. The task has a "Design:" line: use that link.
   b. Parent plan from FACTS has a design link: use it.
   c. Run `node .claude/lb-loops/scripts/proto.mjs find "<our route> <ticket title>"`. Take the screen whose app route is ours.
5. No screen found:
   a. looks true: stop, summary "no prototype screen for <route>".
   b. looks false: write .loop/design.json with screens [] and none "<why>". Answer. Stop here.
6. Take a picture of it: `node .claude/lb-loops/scripts/proto.mjs shot "<proto>" design/build-1 --root main`.
   a. It fails, or its count is 0: stop with that reason (looks true), or write none "<reason>" (looks false).
7. Copy the prototype's source of the WHOLE screen into .loop/design/<screen>.md, where <screen> is the proto hash without `#`:
   a. The files proto-map.json names for it. A screen in an iframe: the file the frame loads (for example prototype/review-tables/review-tables.html).
   b. First the markup of the screen.
   c. Then EVERY CSS rule that draws it, with its selector and values, copied as they are.
   d. Every state the ticket touches: rest, hover, focus, pressed, open menus and pop-ups, selected, empty, no results, loading.
   e. The `@media` rules for narrow widths.
   f. Each icon's SVG path.
8. Write .loop/design.json (shape in prototype.md):
   a. screens: one per state, with route, proto, state, steps, files, and `"design": ".loop/design/<screen>.md"`.
   b. protoOnly: each control the prototype shows that no book row covers. These are never built.
   c. accepted: each look difference you will keep on purpose. Each `why` starts with its letter:
      - `A` sample data (names, numbers, titles);
      - `B` a decided book row (name it), or the prototype README's "book wins" table (quote it);
      - `C` a protoOnly control;
      - `D` the app's own font family, or an app colour token that replaces the prototype token of the same name
        (design/prototype-looks.json): name both tokens.
      Nothing else is a reason.
9. Run `python3 .claude/lb-loops/scripts/gate.py design --looks <true|false>`. ok false: fix each error it names. Run it again.

ANSWER (this shape, your values):
{"summary":"Prototype #requests read: markup, 24 CSS rules, 3 states.","looks":true,"screens":["#requests"],"designFiles":[".loop/design/requests.md"],"accepted":2,"protoOnly":[],"stop":false}

STOP: answer `"stop": true` with the reason when looks is true and there is no prototype screen, or it does not open.
