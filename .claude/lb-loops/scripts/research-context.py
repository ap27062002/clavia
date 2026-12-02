#!/usr/bin/env python3
"""research-context.py: the facts the research loop's `read` step starts from, found by script.

    python3 .claude/lb-loops/scripts/research-context.py --task-file .loop/research/task.txt [--key LB-n] [--slug s] [--date d]

Writes .loop/research/context.json and prints it. Always exits 0.
- candidates: the 5 book features whose title, scope and steps share the most words with the task, each with its
  feature page, part, action pages, scope ids, proof ids, app files, prototype files and open questions;
- parts: the book's part folders; earlier: every prd-work/research file with its title and first Summary line;
- pmAnswers: PM answers (prd/data/answers.json) to questions on the best candidate's pages, or that share the task's words;
- pmFiles: the PM request files that hold the task's words, with the hit count;
- slug: the given slug when it is valid, else one made from the task (the read step may choose a better one).
The read step (no shell) picks the one feature and judges; this only gathers.
"""
import argparse, glob, json, os, re

STOP = set("""a an and are as at be but by can do does for from has have how i if in into is it its may me my no not of on
or our should so than that the their them then there these they this to up us was we what when where which who why will
with would you your lb new add make let lets please want wants need needs ticket feature page screen user users clavia
legal brain one all also more some any like just able description links customfields parent title status identifier
issue issues url null true false none value name type field fields team priority key text""".split())
OUT = '.loop/research/context.json'


def words(text):
    return [w for w in re.findall(r'[a-z][a-z0-9-]{2,}', (text or '').lower()) if w not in STOP]


def read(p):
    try:
        return open(p, encoding='utf-8').read()
    except Exception:
        return ''


def open_questions():
    """page (relative to prd/) -> open q ids, from prd/generated/questions.md."""
    by_page = {}
    for line in read('prd/generated/questions.md').splitlines():
        if not line.startswith('| q.'):
            continue
        cells = [c.strip() for c in line.strip().strip('|').split('|')]
        if len(cells) >= 3 and cells[2] == 'open':
            by_page.setdefault(cells[-1], []).append(cells[0])
    return by_page


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--task-file', default='.loop/research/task.txt')
    ap.add_argument('--key', default='')
    ap.add_argument('--slug', default='')
    ap.add_argument('--date', default='')
    a = ap.parse_args()
    for k in ('key', 'slug'):  # an unset loop input may arrive as the word null
        if getattr(a, k).strip().lower() in ('null', 'none', 'undefined'):
            setattr(a, k, '')
    out = {'ok': True, 'key': a.key.strip(), 'date': a.date}
    try:
        task = read(a.task_file)
        kw = words(task)
        kwset = set(kw)
        out['keyWords'] = sorted(kwset)[:40]
        inv = json.loads(read('prd-work/qa/inventory.json') or '{}')
        feats = inv.get('features', [])
        acts = {x['id']: x for x in inv.get('actions', [])}
        oq = open_questions()
        scored = []
        for f in feats:
            if f.get('synthetic'):
                continue
            text = ' '.join([f.get('id', ''), f.get('title', '')] + [s.get('what', '') for s in f.get('scope', [])]
                            + [s.get('step', '') for s in f.get('steps', [])])
            fw = set(words(text))
            score = len(kwset & fw) + 3 * len(kwset & set(words(f.get('id', '') + ' ' + f.get('title', ''))))
            if a.key and a.key in read(f.get('file', '')):
                score += 20
            scored.append((score, f))
        scored.sort(key=lambda x: -x[0])
        cands = []
        for score, f in scored[:5]:
            if score == 0:
                break
            pages = [acts[x]['file'] for x in f.get('actions', []) if x in acts and acts[x].get('file')]
            rel = [p[len('prd/'):] for p in [f.get('file', '')] + pages]
            cands.append({
                'id': f['id'], 'title': f.get('title'), 'part': f.get('part'), 'depth': f.get('depth'), 'score': score,
                'featurePage': f.get('file'), 'actionPages': pages[:15],
                'scopeIds': [s['id'] for s in f.get('scope', [])][:15],
                'proofIds': [p['id'] for p in f.get('proofs', [])][:10],
                'appFiles': ['app/src/' + x for x in f.get('fe_files', [])][:15],
                'protoFiles': ['prototype/' + x for x in f.get('proto_files', [])][:5],
                'openQuestions': sorted({q for r in rel for q in oq.get(r, [])})[:15],
            })
        out['candidates'] = cands
        out['parts'] = sorted(os.path.basename(p) for p in glob.glob('prd/part-*') if os.path.isdir(p))
        earlier = []
        for p in sorted(glob.glob('prd-work/research/*.md')):
            t = read(p)
            title = next((l[2:].strip() for l in t.splitlines() if l.startswith('# ')), '')
            m = re.search(r'^## Summary\s*\n+(.+)', t, re.M)
            hits = len(kwset & set(words(title + ' ' + os.path.basename(p))))
            earlier.append({'file': p, 'title': title, 'summary': (m.group(1).strip() if m else '')[:200], 'hits': hits})
        earlier.sort(key=lambda e: -e['hits'])
        out['earlier'] = earlier
        # PM answers live in prd/data/answers.json (quoted as pm:answers.md "<words>"): the rows that answer a
        # question on the best candidate's pages, then rows that share 2 or more of the task's words
        rows = json.loads(read('prd/data/answers.json') or '{}').get('rows', [])
        best = cands[0] if cands else {}
        qids = set(re.findall(r'q\.[a-z0-9-]+', ' '.join(read(x) for x in [best.get('featurePage') or ''] + best.get('actionPages', []))))
        picked = [r for r in rows if r.get('question') in qids]
        picked += [r for r in rows if r not in picked and len(kwset & set(words(str(r.get('question')) + ' ' + str(r.get('answer'))))) >= 2]
        out['pmAnswers'] = [{'question': r.get('question'), 'answer': str(r.get('answer'))[:300], 'by': r.get('by'), 'date': r.get('date')}
                            for r in picked[:12]]
        pm = []
        for p in sorted(glob.glob('prd-work/pm/request-*.md')):
            t = read(p).lower()
            n = sum(t.count(w) for w in kwset if len(w) > 3)
            if n:
                pm.append({'file': p, 'hits': n})
        pm.sort(key=lambda x: -x['hits'])
        out['pmFiles'] = pm[:8]
        slug = a.slug.strip().lower()
        out['slugGiven'] = slug if re.fullmatch(r'[a-z0-9]+(-[a-z0-9]+)*', slug or '-') else ''
        out['slugGuess'] = '-'.join([w for w in kw if '-' not in w][:4])
        out['codeBuilt'] = any(c['appFiles'] for c in cands[:1])
    except Exception as e:  # never fail the stage: the read step works from FACTS alone
        out['ok'] = False
        out['error'] = str(e)[:300]
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    json.dump(out, open(OUT, 'w'), indent=1)
    print(json.dumps(out))


if __name__ == '__main__':
    main()
