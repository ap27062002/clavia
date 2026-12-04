#!/usr/bin/env python3
"""Find earlier work on one LB ticket, for the triage loop's settled step.

    python3 .claude/lb-loops/scripts/triage-prior.py "LB-912"

Takes the first LB-<n> key (any case) in its arguments. "null" or no key: nothing to look up. Looks in:
- .loop/context/open-prs.tsv and branches.txt (written by sandbox-setup.sh), or gh when they are missing;
- every commit on origin/main whose message names the key (git log --grep, whole history);
- merged PRs whose title names the key (gh, best effort).
Writes .loop/triage-prior.json and prints it. Always exits 0. Never prints a token.
"""
import json, os, re, subprocess, sys

OUT = '.loop/triage-prior.json'
CTX = '.loop/context'


def run(cmd, timeout=60):
    try:
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
        return p.returncode, p.stdout
    except Exception:
        return 1, ''


def lines_with(path, rx):
    try:
        with open(path) as f:
            return [l.rstrip('\n') for l in f if rx.search(l)]
    except OSError:
        return None


def main():
    os.makedirs('.loop', exist_ok=True)
    text = ' '.join(sys.argv[1:])
    m = re.search(r'\bLB-(\d+)\b', text, re.I)
    out = {'key': None, 'openPrs': [], 'branches': [], 'mainCommits': [], 'mergedPrs': [], 'gh': False, 'notes': []}
    if not m:
        out['notes'].append('no LB key in the report: nothing to look up')
        return out
    key = f'LB-{m.group(1)}'
    out['key'] = key
    # LB-91 must not match LB-912: the key ends at a non-digit
    rx = re.compile(r'(?<![0-9A-Za-z])lb[-_]?' + m.group(1) + r'(?![0-9])', re.I)

    prs = lines_with(f'{CTX}/open-prs.tsv', rx)
    gh_ok = False
    tsv = ''
    try:
        tsv = open(f'{CTX}/open-prs.tsv').read()
    except OSError:
        pass
    if prs is not None and 'gh not available' not in tsv:
        out['openPrs'] = prs
        gh_ok = True
    else:
        code, o = run(['gh', 'pr', 'list', '--repo', 'unify-apps/legal-brain', '--state', 'open', '--search', key,
                       '--json', 'number,title,headRefName', '--jq',
                       '.[] | "#\\(.number)\\t\\(.headRefName)\\t\\(.title)"'])
        if code == 0:
            gh_ok = True
            out['openPrs'] = [l for l in o.splitlines() if rx.search(l)]
        else:
            out['notes'].append('open PRs not checked: gh not available')

    br = lines_with(f'{CTX}/branches.txt', rx)
    if br is None:
        code, o = run(['git', 'ls-remote', '--heads', 'origin'])
        br = [l.split('refs/heads/', 1)[-1] for l in o.splitlines() if rx.search(l)] if code == 0 else []
    out['branches'] = br

    run(['git', 'fetch', '-q', 'origin', 'main'], timeout=90)
    code, o = run(['git', 'log', 'origin/main', '--oneline', '-i', '-E', f'--grep=lb[-_]?{m.group(1)}([^0-9]|$)'])
    if code != 0:
        code, o = run(['git', 'log', '--oneline', '-i', '-E', f'--grep=lb[-_]?{m.group(1)}([^0-9]|$)'])
    out['mainCommits'] = o.splitlines()[:20]

    code, o = run(['gh', 'pr', 'list', '--repo', 'unify-apps/legal-brain', '--state', 'merged', '--search', f'{key} in:title',
                   '--json', 'number,title,mergedAt', '--jq', '.[] | "#\\(.number)\\t\\(.mergedAt[:10])\\t\\(.title)"'])
    if code == 0:
        gh_ok = True
        out['mergedPrs'] = [l for l in o.splitlines() if rx.search(l)][:20]
    else:
        out['notes'].append('merged PRs not checked: gh not available')
    out['gh'] = gh_ok
    return out


if __name__ == '__main__':
    try:
        res = main()
    except Exception as e:  # never fail the stage
        res = {'key': None, 'openPrs': [], 'branches': [], 'mainCommits': [], 'mergedPrs': [], 'gh': False,
               'notes': [f'script error: {e}']}
    res['found'] = bool(res['openPrs'] or res['branches'] or res['mainCommits'] or res['mergedPrs'])
    try:
        os.makedirs('.loop', exist_ok=True)
        with open(OUT, 'w') as f:
            f.write(json.dumps(res) + '\n')
    except OSError:
        pass
    print(json.dumps(res))
    sys.exit(0)
