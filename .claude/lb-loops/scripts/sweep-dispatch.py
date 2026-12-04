#!/usr/bin/env python3
"""Plan the child loop runs the sweep loop's dispatch step starts.

    python3 .claude/lb-loops/scripts/sweep-dispatch.py [raw-dir]     (default raw-dir: .loop/sweep-raw)

raw-dir holds what the loop's dispatch_plan stage wrote from its FACTS: tickets.txt (the sort step's tickets),
max.txt, run-id.txt, assignee.txt.
Takes the tickets with route "build" or "triage", in list order, at most max of them, and writes for each the
exact Start Loop Run call: loopId, task and inputs. The rest of those tickets are notStarted "over max".
Routes "pm" and "fixed" get no row.
Writes .loop/sweep-dispatch.json and prints it. Always exits 0.
"""
import ast, json, os, re, sys

OUT = '.loop/sweep-dispatch.json'
LOOPS = {'build': ('legal-brain-build-loop', 'e_6b0b103709ddfd3dc5532c86'),
         'triage': ('legal-brain-triage-loop', 'e_6b0b0a6ad8aa736e989a349b')}
FAULT = re.compile(r'\b(bug|broken|break|error|fails?|failed|failing|wrong|crash\w*|not (?:work|show|load|save)\w*|'
                   r'does ?n[o\']t|missing|hides?|hidden|stuck|blank|500|regress\w*)\b', re.I)


def read(path):
    try:
        with open(path) as f:
            return f.read().strip()
    except OSError:
        return ''


def parse(text):
    for fn in (json.loads, ast.literal_eval):
        try:
            v = fn(text)
            return parse(v) if isinstance(v, str) and v.strip()[:1] in '[{' else v
        except Exception:
            pass
    return None


def main(raw):
    v = parse(read(f'{raw}/tickets.txt'))
    if isinstance(v, dict):
        v = v.get('tickets', [])
    if not isinstance(v, list):
        return {'parsed': False, 'calls': [], 'notStarted': [], 'notes': ['could not read the sorted tickets']}
    try:
        mx = int(re.sub(r'\D', '', read(f'{raw}/max.txt')) or 10)
    except ValueError:
        mx = 10
    run_id = read(f'{raw}/run-id.txt')
    who = read(f'{raw}/assignee.txt')
    calls, not_started = [], []
    for t in v:
        if not isinstance(t, dict) or t.get('route') not in LOOPS:
            continue
        key = str(t.get('key', '')).upper()
        if len(calls) >= mx:
            not_started.append({'key': key, 'why': 'over max'})
            continue
        loop, loop_id = LOOPS[t['route']]
        kind = str(t.get('kind', '')).lower()
        if kind not in ('bug', 'feature'):
            kind = 'bug' if FAULT.search(f"{t.get('brief', '')} {t.get('title', '')}") else 'feature'
        task = (f"Atlas ticket {key}: {t.get('title', '')} (https://atlas.unifyapps.com/issue/{key}/details), "
                f"status {t.get('status', '')}\n\n{t.get('brief', '')}\n\n"
                f"Started by legal-brain-sweep-loop run {run_id} for {who}")
        if t['route'] == 'build':
            inputs = {'task': task, 'key': key, 'kind': kind, 'dryRun': 'false'}
        else:
            inputs = {'task': task, 'key': key, 'mode': 'qa', 'dryRun': 'false'}
        calls.append({'key': key, 'loop': loop, 'loopId': loop_id, 'task': task, 'inputs': inputs})
    return {'parsed': True, 'calls': calls, 'notStarted': not_started, 'notes': []}


if __name__ == '__main__':
    raw = sys.argv[1] if len(sys.argv) > 1 else '.loop/sweep-raw'
    try:
        res = main(raw)
    except Exception as e:  # never fail the stage
        res = {'parsed': False, 'calls': [], 'notStarted': [], 'notes': [f'script error: {e}']}
    try:
        os.makedirs('.loop', exist_ok=True)
        with open(OUT, 'w') as f:
            f.write(json.dumps(res) + '\n')
    except OSError:
        pass
    print(json.dumps(res))
    sys.exit(0)
