#!/usr/bin/env python3
"""valtest-plan.py: the validate-test loop's browser lane, planned and closed by script.

    python3 .claude/lb-loops/scripts/valtest-plan.py plan   # before the browser step
    python3 .claude/lb-loops/scripts/valtest-plan.py fill   # after it

plan: reads .loop/qa-pick.json (the run and its shard) and .loop/qa-actors.json (actor -> saved session), keeps
the shard's browser cases (category is not api) in shard order, writes a not-run result for each case whose actor
has no saved session ("actor missing: <actor>"), and writes .loop/qa-browser-plan.json: the sessions to open (one
per actor, with its first command) and the cases left to run, in order. Prints a short JSON.
fill: writes a not-run result for each planned case that still has no result file ("not reached: the browser step
ended before this case"), so the report counts every case. Prints a short JSON.
Never overwrites a result file. Always exits 0.
"""
import json, os, sys
from datetime import datetime, timezone

PLAN = '.loop/qa-browser-plan.json'


def load(p, default):
    try:
        return json.load(open(p))
    except Exception:
        return default


def now():
    return datetime.now(timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')


def not_run(run, cid, why):
    p = os.path.join(run, 'results', f'{cid}.json')
    if os.path.exists(p):
        return False
    os.makedirs(os.path.dirname(p), exist_ok=True)
    json.dump({'id': cid, 'status': 'not-run', 'class': 'n/a', 'seen': [], 'reads': {}, 'evidence': [], 'console': [],
               'network_failed': [], 'data_made': [], 'notes': why, 'started': now(), 'ended': now(), 'lane': 'browser'},
              open(p, 'w'), indent=1)
    return True


def plan():
    pick = load('.loop/qa-pick.json', {})
    run, shard = pick.get('run', ''), pick.get('shard', '')
    cs = load(shard, [])
    cs = cs.get('cases', cs) if isinstance(cs, dict) else cs
    states = load('.loop/qa-actors.json', {}).get('qa', {})
    sessions, cases, written = {}, [], 0
    for c in cs:
        if c.get('category') == 'api':
            continue
        a = c.get('actor') or ''
        if a not in states:
            written += not_run(run, c['id'], f'actor missing: {a}')
            continue
        if a not in sessions:
            name = 'b-' + a.split('.', 1)[-1]
            sessions[a] = {'actor': a, 'user': states[a].get('user'), 'session': name,
                           'first': f'. .loop/env.sh; node .claude/lb-loops/scripts/qa_browser.mjs --session {name} '
                                    f'--state {states[a]["state"]} login-state http://127.0.0.1:5173'}
        cases.append({'id': c['id'], 'feature': c.get('feature'), 'category': c.get('category'), 'state': c.get('state'),
                      'actor': a, 'session': sessions[a]['session'],
                      'result': os.path.join(run, 'results', f'{c["id"]}.json')})
    out = {'run': run, 'shard': shard, 'sessions': list(sessions.values()), 'cases': cases}
    json.dump(out, open(PLAN, 'w'), indent=1)
    return {'ok': True, 'plan': PLAN, 'toRun': len(cases), 'sessions': len(sessions), 'actorMissingWritten': written}


def fill():
    p = load(PLAN, {})
    run, n = p.get('run', ''), 0
    for c in p.get('cases', []):
        n += not_run(run, c['id'], 'not reached: the browser step ended before this case')
    return {'ok': True, 'planned': len(p.get('cases', [])), 'notReachedWritten': n}


def main():
    mode = sys.argv[1] if len(sys.argv) > 1 else 'plan'
    try:
        out = fill() if mode == 'fill' else plan()
    except Exception as e:
        out = {'ok': False, 'error': str(e)[:300], 'toRun': 0, 'sessions': 0}
    out['mode'] = mode
    os.makedirs('.loop', exist_ok=True)
    json.dump(out, open(f'.loop/qa-browser-{mode}-out.json', 'w'))
    print(json.dumps(out))


if __name__ == '__main__':
    main()
