#!/usr/bin/env python3
"""Move each AGENT_TURN step's words out of loop.json into .claude/lb-loops/steps/<loop>/<step>.md.

    python3 .claude/lb-loops/factory/split_steps.py split   # once: write the step files, leave pointers in loop.json
    python3 .claude/lb-loops/factory/split_steps.py check   # every pointer has its file and every file its step
    python3 .claude/lb-loops/factory/split_steps.py inline  # copy each file into the steps that hold their rules inline

A step whose agent cannot open files (pr-verify's review, ticket_note, report) keeps its rules inline:
"Its rules are below (the same as <file>)", then RULES:, the file's words, then FACTS:. Edit the file, run
`inline`, then push the loop. `check` fails when an inline copy and its file differ.

After the split, the words of a step live in its file and reach every run when the PR merges (a run clones
main). loop.json keeps only what AI Factory itself must hold: the steps, their when, actions, and the FACTS
lines it fills in for each run. Change those with factory.mjs push.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
LOOPS = {'legal-brain-build-loop': 'build', 'legal-brain-triage-loop': 'triage', 'legal-brain-sweep-loop': 'sweep',
         'legal-brain-research-loop': 'research', 'legal-brain-pr-verify-loop': 'pr-verify',
         'legal-brain-generate-test-loop': 'generate-test', 'legal-brain-validate-test-loop': 'validate-test'}
REF = re.compile(r'\{\{\s*([^}]+?)\s*\}\}')
FACT = re.compile(r'^\s*(?:READ:\s*)?(?:-\s*)?([A-Za-z][\w ,/()\'-]{0,40}):\s*(.*\{\{.*)$')
POINTER = 'Loop {loop}, step "{step}". Open {path} in this checkout and do exactly what it says, in order. ' \
          'Read it before anything else. Answer only with the JSON its ANSWER part shows.'

def name_of(ref):
    return {'task': 'task', 'runId': 'runId', 'loopRunId': 'loopRunId'}.get(ref, ref.split('.')[-1])

def split_text(text):
    facts, body, seen = [], [], set()
    def add(line):
        if line not in seen: seen.add(line); facts.append(line)
    for line in text.split('\n'):
        if '{{' not in line:
            body.append(line); continue
        m = FACT.match(line)
        if m and not re.match(r'^\s*(\d+\.|GOAL|DO|STOP|ANSWER|\{)', line):
            add(f'{m.group(1)}: {m.group(2)}')
            if line.lstrip().startswith('READ:'):
                body.append(f'READ: {m.group(1)} in FACTS.')
            continue
        # a value inside an instruction or an example: name it and send its value as a fact
        def sub(mm):
            ref = mm.group(1)
            if ref == '...': return 'the values from FACTS'
            n = name_of(ref); add(f'{n}: {{{{{ref}}}}}'); return f'<{n} from FACTS>'
        body.append(REF.sub(sub, line).replace('keep the three the values from FACTS values as given',
                                                'copy kind, route and slackReply from FACTS as given'))
    out = []
    for i, line in enumerate(body):
        # a READ: whose list was all facts now points at them
        if line.strip() == 'READ:' and (i + 1 == len(body) or not body[i + 1].lstrip().startswith('-')):
            line = 'READ: FACTS (this run\'s values).'
        out.append(line)
    return facts, '\n'.join(out).strip() + '\n'

def split():
    for loop, short in LOOPS.items():
        p = ROOT / f'.claude/lb-loops/factory/{loop}/loop.json'
        d = json.loads(p.read_text())
        for s in d['properties']['iteration']['steps']:
            if s.get('type') != 'AGENT_TURN' or not s.get('with') or 'Open .claude/lb-loops/steps/' in s['with']:
                continue
            rel = f'.claude/lb-loops/steps/{short}/{s["name"]}.md'
            facts, body = split_text(s['with'])
            head = f'# {loop}: {s["name"]}\n\nFACTS in your prompt hold this run\'s values. Where this file says "from FACTS", use them.\n\n'
            (ROOT / rel).parent.mkdir(parents=True, exist_ok=True)
            (ROOT / rel).write_text(head + body)
            s['with'] = POINTER.format(loop=loop, step=s['name'], path=rel) + ('\nFACTS:\n' + '\n'.join(facts) if facts else '')
        p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
        print('split', loop)

INLINE = re.compile(r'Its rules are below \(the same as (\.claude/lb-loops/steps/\S+\.md)\)')

def inline_parts(w):
    """(head, body, tail) of an inline step's words: body is the file's words between RULES: and FACTS:."""
    a = w.index('RULES:\n') + len('RULES:\n')
    b = w.find('\n\nFACTS:\n', a)
    b = len(w) if b < 0 else b
    return w[:a], w[a:b], w[b:]

def inline():
    for loop in LOOPS:
        p = ROOT / f'.claude/lb-loops/factory/{loop}/loop.json'
        d = json.loads(p.read_text()); changed = False
        for s in d['properties']['iteration']['steps']:
            m = INLINE.search(s.get('with') or '')
            if s.get('type') != 'AGENT_TURN' or not m: continue
            head, body, tail = inline_parts(s['with'])
            new = (ROOT / m.group(1)).read_text().strip()
            if body.strip() != new: s['with'] = head + new + tail; changed = True; print(f'{loop} {s["name"]}: copied {m.group(1)}')
        if changed: p.write_text(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
    return 0

def check():
    bad = 0; used = set()
    for loop, short in LOOPS.items():
        d = json.loads((ROOT / f'.claude/lb-loops/factory/{loop}/loop.json').read_text())
        for s in d['properties']['iteration']['steps']:
            if s.get('type') != 'AGENT_TURN': continue
            m = re.search(r'Open (\.claude/lb-loops/steps/\S+\.md)', s.get('with') or '')
            im = INLINE.search(s.get('with') or '')
            if not m and im:
                used.add(im.group(1)); f = ROOT / im.group(1)
                if not f.exists(): print(f'{loop} {s["name"]}: {im.group(1)} missing'); bad += 1; continue
                if inline_parts(s['with'])[1].strip() != f.read_text().strip():
                    print(f'{loop} {s["name"]}: inline rules differ from {im.group(1)}: run split_steps.py inline'); bad += 1
                continue
            if not m: print(f'{loop} {s["name"]}: words still in loop.json'); bad += 1; continue
            used.add(m.group(1))
            f = ROOT / m.group(1)
            if not f.exists(): print(f'{loop} {s["name"]}: {m.group(1)} missing'); bad += 1; continue
            if '{{' in f.read_text(): print(f'{m.group(1)}: holds {{{{...}}}}, which only loop.json fills in'); bad += 1
    for f in (ROOT / '.claude/lb-loops/steps').rglob('*.md'):
        r = str(f.relative_to(ROOT))
        if f.name != 'README.md' and r not in used: print(f'{r}: no step points to it'); bad += 1
        if f.name != 'README.md': bad += lint(f, r)
    print('ok' if not bad else f'{bad} problems'); return 1 if bad else 0

# steps/README.md "How to write a step for a small model": rules 1, 2, 5 and 6, checked
POINTERS = re.compile(r'\b(?:[Ss]andbox )?rules? \d+[a-z]?\b|\bstep \d+ of\b|\.md step \d|legal-brain\.md|skills/[\w-]+/SKILL\.md')
WORDS_WARN = 1000

def lint(f, r):
    text = f.read_text()
    bad = 0
    for part in ('GOAL', 'DO:', 'ANSWER', 'STOP'):
        if part not in text: print(f'{r}: no {part} part (README rule 1)'); bad += 1
    for m in POINTERS.finditer(text):
        print(f'{r}: points to "{m.group(0)}": name a sandbox rule or write the line here (README rules 5, 6)'); bad += 1
    n = len(text.split())
    if n > WORDS_WARN: print(f'{r}: {n} words, over {WORDS_WARN} (README rule 2): split the step')
    return bad

if __name__ == '__main__':
    cmd = sys.argv[1:2]
    sys.exit(split() if cmd == ['split'] else inline() if cmd == ['inline'] else check())
