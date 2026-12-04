#!/usr/bin/env python3
"""gentest-done.py: which features the generate-test loop finished this run, found by script.

    python3 .claude/lb-loops/scripts/gentest-done.py

A feature of .loop/qa-gen/inputs.json is done when the generate step wrote its note .loop/qa-gen/<feature>.md
or the generate_api step wrote .loop/qa-gen/<feature>.api.md. Its counts come from its case file (active cases).
Writes .loop/qa-gen/done.json (the bare array the stamp stage reads) and .loop/qa-gen/done-out.json
({"done", "count", "cases", "notDone"}), and prints the second. Always exits 0.
"""
import json, os
from collections import Counter


def load(p, default):
    try:
        return json.load(open(p))
    except Exception:
        return default


def main():
    out = {'ok': True, 'done': [], 'count': 0, 'cases': 0, 'notDone': []}
    try:
        for e in load('.loop/qa-gen/inputs.json', []):
            f = e['feature']
            if e.get('skip'):
                out['notDone'].append({'feature': f, 'reason': e['skip']})
                continue
            if not (os.path.exists(f'.loop/qa-gen/{f}.md') or os.path.exists(f'.loop/qa-gen/{f}.api.md')):
                out['notDone'].append({'feature': f, 'reason': 'no note: the step did not finish it'})
                continue
            cs = [c for c in load(e['caseFile'], {}).get('cases', []) if c.get('status', 'active') == 'active']
            n = Counter(c.get('category') for c in cs)
            out['done'].append({'feature': f, 'part': e.get('part'), 'cases': len(cs),
                                'ui': n['ui'], 'flow': n['flow'], 'access': n['access'], 'api': n['api']})
        out['count'] = len(out['done'])
        out['cases'] = sum(d['cases'] for d in out['done'])
    except Exception as ex:
        out.update({'ok': False, 'error': str(ex)[:300]})
    os.makedirs('.loop/qa-gen', exist_ok=True)
    json.dump(out['done'], open('.loop/qa-gen/done.json', 'w'))
    json.dump(out, open('.loop/qa-gen/done-out.json', 'w'))
    print(json.dumps(out))


if __name__ == '__main__':
    main()
