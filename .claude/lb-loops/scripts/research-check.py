#!/usr/bin/env python3
"""research-check.py: the research loop's file, made and checked by script.

    python3 .claude/lb-loops/scripts/research-check.py skeleton --path P --date D --part P --source S --competitors "Harvey, Legora" --title T
    python3 .claude/lb-loops/scripts/research-check.py check --path P

skeleton writes the file's front matter, title, fixed first paragraph and every heading in order, each with a
<fill> line for the write step to replace. It overwrites an earlier file at the same path.
check prints one JSON line and writes .loop/research/check.json: {"ok", "path", "errors": [...], "questions",
"sources"}. Always exits 0.
"""
import argparse, json, os, re

FIRST = ('This is not a PM source; nothing here decides a rule. It was written by an agent from\n'
         'public pages and our own book and code. Each choice below reaches the book only as a question for the PM\n'
         '(Questions for the PM). Legal Brain copies no other product.')
FILL = '<fill>'


def heads(competitors):
    return ['Summary'] + competitors + ['Our way', 'Libraries', 'Recommendation', 'Questions for the PM', 'Sources', 'Not checked']


def comps(s):
    names = [c.strip() for c in (s or 'Harvey, Legora').split(',') if c.strip()][:3]
    for must in ('Legora', 'Harvey'):  # Harvey and Legora always have a heading, first
        if must not in names:
            names.insert(0, must)
    order = [n for n in ('Harvey', 'Legora') if n in names] + [n for n in names if n not in ('Harvey', 'Legora')]
    return order


def skeleton(a):
    lines = ['---', 'who: legal-brain-research-loop', f'date: {a.date}', 'kind: research', f'part: {a.part}',
             f'source: {a.source}; public pages of {", ".join(comps(a.competitors))}, read on {a.date}', '---', '',
             f'# {a.title}', '', f'{FILL} one sentence: what this research is about.', FIRST, '']
    for h in heads(comps(a.competitors)):
        lines += [f'## {h}', '', FILL, '']
    os.makedirs(os.path.dirname(a.path) or '.', exist_ok=True)
    open(a.path, 'w').write('\n'.join(lines))
    print(json.dumps({'ok': True, 'path': a.path, 'headings': heads(comps(a.competitors))}))


def sections(text):
    out, cur = {}, None
    for line in text.splitlines():
        m = re.match(r'^## (.+?)\s*$', line)
        if m:
            cur = m.group(1)
            out[cur] = []
        elif cur:
            out[cur].append(line)
    return out


def check(a):
    errs, nq, ns = [], 0, 0
    try:
        text = open(a.path, encoding='utf-8').read()
    except Exception as e:
        return {'ok': False, 'path': a.path, 'errors': [f'cannot read the file: {e}'], 'questions': 0, 'sources': 0}
    fm = re.match(r'^---\n(.*?)\n---\n', text, re.S)
    if not fm:
        errs.append('no front matter between --- lines at the top')
    else:
        for k in ('who', 'date', 'kind', 'part', 'source'):
            if not re.search(rf'^{k}: \S', fm.group(1), re.M):
                errs.append(f'front matter has no "{k}:"')
    if '{{' in text:
        errs.append('the file holds double curly braces')
    if FILL in text:
        errs.append(f'a {FILL} line is still in the file: replace it, or write "Not run: <why>"')
    if 'This is not a PM source' not in text:
        errs.append('the first paragraph lost "This is not a PM source"')
    sec = sections(text)
    names = list(sec)
    want_tail = ['Our way', 'Libraries', 'Recommendation', 'Questions for the PM', 'Sources', 'Not checked']
    if not names or names[0] != 'Summary':
        errs.append('the first ## heading must be "Summary"')
    if names[-len(want_tail):] != want_tail:
        errs.append('the last headings must be, in order: ' + ', '.join(want_tail))
    for must in ('Harvey', 'Legora'):
        if must not in sec:
            errs.append(f'no "## {must}" heading')
    comp = names[1:len(names) - len(want_tail)] if len(names) > len(want_tail) else []
    for c in comp:
        for line in sec[c]:
            s = line.strip()
            if s.startswith('- ') and not re.search(r'\[\d+\]', s) and 'Not public' not in s:
                errs.append(f'{c}: a claim with no source number: "{s[:80]}"')
    used = {int(n) for n in re.findall(r'\[(\d+)\]', text)}
    listed = set()
    for line in sec.get('Sources', []):
        m = re.match(r'^\s*(\d+)\. .*https?://\S+', line)
        if m:
            listed.add(int(m.group(1)))
        elif re.match(r'^\s*\d+\. ', line):
            errs.append(f'Sources: a line with no URL: "{line.strip()[:80]}"')
    ns = len(listed)
    for n in sorted(used - listed):
        errs.append(f'[{n}] is used but not in Sources')
    for n in sorted(listed - used):
        errs.append(f'source {n} is in Sources but never used')
    q = sec.get('Questions for the PM', [])
    qstarts = [i for i, l in enumerate(q) if re.match(r'^\d+\. ', l)]
    nq = len(qstarts)
    for j, i in enumerate(qstarts):
        block = '\n'.join(q[i:qstarts[j + 1] if j + 1 < len(qstarts) else len(q)])
        if '(recommended)' not in block:
            errs.append(f'question {j + 1}: no option marked "(recommended)"')
        if not re.search(r'^\s*Book: \S', block, re.M):
            errs.append(f'question {j + 1}: no "Book:" line')
    if not any(l.strip().startswith('- ') for l in sec.get('Not checked', [])):
        errs.append('Not checked is empty: list at least the parts behind sign-in')
    body = text[fm.end():] if fm else text
    for n, line in enumerate(body.splitlines(), 1):
        if len(line) > 120 and not line.lstrip().startswith('|') and 'http' not in line:
            errs.append(f'a line over 120 characters: "{line[:60]}..."')
    return {'ok': not errs, 'path': a.path, 'errors': errs[:40], 'questions': nq, 'sources': ns}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('mode', choices=['skeleton', 'check'])
    ap.add_argument('--path', required=True)
    ap.add_argument('--date', default='')
    ap.add_argument('--part', default='')
    ap.add_argument('--source', default='the task, as given')
    ap.add_argument('--competitors', default='Harvey, Legora')
    ap.add_argument('--title', default='')
    a = ap.parse_args()
    try:
        if a.mode == 'skeleton':
            skeleton(a)
            return
        out = check(a)
    except Exception as e:
        out = {'ok': False, 'path': a.path, 'errors': [f'research-check failed: {e}'], 'questions': 0, 'sources': 0}
    os.makedirs('.loop/research', exist_ok=True)
    json.dump(out, open('.loop/research/check.json', 'w'), indent=1)
    print(json.dumps(out))


if __name__ == '__main__':
    main()
