#!/usr/bin/env python3
"""Pre-sort one person's open Legal Brain tickets for the sweep loop's sort step.

    python3 .claude/lb-loops/scripts/sweep-sort.py [raw-dir]     (default raw-dir: .loop/sweep-raw)

raw-dir holds what the loop's pre_sort stage wrote from its FACTS:
  issues.txt (the Atlas list action's issues), build-runs.txt, triage-runs.txt (list_loop_runs outputs),
  person.txt, statuses.txt.
Reads .loop/context/open-prs.tsv, branches.txt (sweep-context.sh) and git log of origin/main.

Decides the facts a script can find, in the sort step's order:
  a. not assigned to the person        -> dropped (counted, no row)
  b. status In Dev, Dev Review, In QA or later -> skipped "in dev"
  c. status not in the list, or Awaiting Customer -> skipped "status"
  d. has sub-issues in the list        -> skipped "parent"
Every other ticket is kept, with the facts the agent needs for the rest: devBlocked, runGoing (run ids of a
RUNNING, QUEUED, WAITING or NEEDS_HUMAN build or triage run naming its key), openPr (open PR lines and branches
naming its key) and mainCommits (main commits naming its key).
Writes .loop/sweep-tickets.json and prints it. Always exits 0.
"""
import ast, json, os, re, subprocess, sys

OUT = '.loop/sweep-tickets.json'
CTX = '.loop/context'
LATER = {'in dev', 'dev testing', 'dev review', 'in qa', 'qa passed', 'qa approved', 'qa done', 'in uat', 'uat',
         'uat passed', 'uat approved', 'ready for release', 'released', 'deployed', 'done', 'closed'}
GOING = {'RUNNING', 'QUEUED', 'WAITING', 'NEEDS_HUMAN', 'PENDING', 'STARTING'}


def read(path):
    try:
        with open(path) as f:
            return f.read().strip()
    except OSError:
        return ''


def parse(text):
    """The rendered value of a {{...}} placeholder: JSON, or a Python-style repr."""
    if not text:
        return None
    for fn in (json.loads, ast.literal_eval):
        try:
            v = fn(text)
            if isinstance(v, str) and v.strip()[:1] in '[{':
                return parse(v)
            return v
        except Exception:
            pass
    return None


def walk(v):
    if isinstance(v, dict):
        yield v
        for x in v.values():
            yield from walk(x)
    elif isinstance(v, list):
        for x in v:
            yield from walk(x)


def name_of(v):
    if isinstance(v, dict):
        return str(v.get('name') or v.get('statusName') or v.get('displayName') or v.get('title') or '')
    return '' if v is None else str(v)


def people_text(v):
    """Every name, email and user name in an assignee value, lower case."""
    out = []
    for d in walk(v):
        for k in ('name', 'displayName', 'fullName', 'email', 'userName', 'username', 'login', 'firstName', 'lastName'):
            if d.get(k):
                out.append(str(d[k]))
    if isinstance(v, str):
        out.append(v)
    if isinstance(v, list):
        out += [x for x in v if isinstance(x, str)]
    return ' | '.join(out).lower()


def is_person(person, text):
    p = person.strip().lower()
    if not p or not text:
        return False
    if p in text:
        return True
    local = p.split('@')[0]
    spaced = re.sub(r'[._-]+', ' ', local).strip()
    return bool(spaced) and spaced in re.sub(r'[._-]+', ' ', text)


def keyrx(key):
    n = key.split('-')[-1]
    return re.compile(r'(?<![0-9A-Za-z])lb[-_]?' + n + r'(?![0-9])', re.I)


def lines(path):
    t = read(path)
    if not t or 'gh not available' in t:
        return None
    return t.splitlines()


def git_log():
    try:
        p = subprocess.run(['git', 'log', 'origin/main', '--format=%h %s%n%b%x00', '-2000'],
                           capture_output=True, text=True, timeout=60)
        if p.returncode != 0:
            p = subprocess.run(['git', 'log', '--format=%h %s%n%b%x00', '-2000'], capture_output=True, text=True, timeout=60)
        return [c.strip() for c in p.stdout.split('\x00') if c.strip()]
    except Exception:
        return []


def main(raw):
    res = {'parsed': False, 'person': read(f'{raw}/person.txt'), 'kept': [], 'skipped': [], 'dropped': 0,
           'assigneeChecked': False, 'prsChecked': False, 'runsChecked': False, 'notes': []}
    issues_v = parse(read(f'{raw}/issues.txt'))
    issues, seen = [], set()
    for d in walk(issues_v):
        if d.get('identifier') and str(d['identifier']).upper() not in seen:
            seen.add(str(d['identifier']).upper()); issues.append(d)
    if issues_v is None:
        res['notes'].append('could not read the ticket list (issues.txt is empty or not JSON)')
        return res
    res['parsed'] = True
    if not issues:
        res['notes'].append('the ticket list holds no tickets')
        res['counts'] = {'listed': 0, 'dropped': 0, 'skipped': 0, 'kept': 0}
        return res
    statuses = {s.strip().lower() for s in read(f'{raw}/statuses.txt').split(',') if s.strip()}
    person = res['person']

    # runs going, by ticket key
    going = {}
    runs_seen = 0
    runs_read = 0
    for f in ('build-runs.txt', 'triage-runs.txt'):
        v = parse(read(f'{raw}/{f}'))
        runs_read += v is not None
        for d in walk(v):
            props = d.get('properties') if isinstance(d.get('properties'), dict) else {}
            st = str(d.get('status') or props.get('status') or '').upper()
            rid = d.get('id') or d.get('runId') or props.get('runId')
            if not st or not rid:
                continue
            runs_seen += 1
            if st not in GOING:
                continue
            text = json.dumps([d.get('task'), d.get('inputs'), props.get('task'), props.get('inputs')])
            for k in set(m.upper().replace('_', '-') for m in re.findall(r'\bLB[-_]\d+\b', text, re.I)):
                going.setdefault(k, []).append(str(rid))
    res['runsChecked'] = runs_read == 2
    if runs_read < 2:
        res['notes'].append('no build or triage run could be read: runGoing not checked')

    prs = lines(f'{CTX}/open-prs.tsv')
    branches = lines(f'{CTX}/branches.txt') or []
    res['prsChecked'] = prs is not None
    if prs is None:
        res['notes'].append('open PRs not checked')
        prs = []
    log = git_log()

    has_assignee = any(any(k in i for k in ('assignees', 'assignee', 'assigneeIds', 'assigneeId')) for i in issues)
    res['assigneeChecked'] = has_assignee and bool(person)
    if not res['assigneeChecked']:
        res['notes'].append('assignee not checked: the list has no assignee field or no person was given')
    parents = {str(i.get('parentIssueId')) for i in issues if i.get('parentIssueId')}

    for i in issues:
        key = str(i['identifier']).upper()
        status = name_of(i.get('status') or i.get('statusName'))
        st = status.lower()
        if res['assigneeChecked']:
            who = people_text([i.get('assignees'), i.get('assignee')])
            if not is_person(person, who):
                res['dropped'] += 1
                continue
        children = i.get('subIssues') or i.get('children') or i.get('subIssueCount') or i.get('childCount')
        if st in LATER:
            res['skipped'].append({'key': key, 'why': 'in dev', 'status': status}); continue
        if st not in statuses or st == 'awaiting customer':
            res['skipped'].append({'key': key, 'why': 'status', 'status': status}); continue
        if str(i.get('id')) in parents or children:
            res['skipped'].append({'key': key, 'why': 'parent', 'status': status}); continue
        rx = keyrx(key)
        desc = str(i.get('description') or '')
        res['kept'].append({
            'key': key, 'id': i.get('id'), 'title': i.get('title'), 'status': status,
            'type': name_of(i.get('type') or i.get('issueType') or i.get('kind')),
            'labels': i.get('labels') or [],
            'description': desc[:1500] + (' [cut]' if len(desc) > 1500 else ''),
            'devBlocked': st == 'dev blocked',
            'runGoing': going.get(key, []),
            'openPr': [l for l in prs if rx.search(l)] + [b for b in branches if rx.search(b)],
            'mainCommits': [c.splitlines()[0] for c in log if rx.search(c)][:5],
        })
    res['counts'] = {'listed': len(issues), 'dropped': res['dropped'], 'skipped': len(res['skipped']), 'kept': len(res['kept'])}
    return res


if __name__ == '__main__':
    raw = sys.argv[1] if len(sys.argv) > 1 else '.loop/sweep-raw'
    try:
        res = main(raw)
    except Exception as e:  # never fail the stage
        res = {'parsed': False, 'kept': [], 'skipped': [], 'dropped': 0, 'notes': [f'script error: {e}']}
    try:
        os.makedirs('.loop', exist_ok=True)
        with open(OUT, 'w') as f:
            f.write(json.dumps(res) + '\n')
    except OSError:
        pass
    print(json.dumps(res))
    sys.exit(0)
