#!/usr/bin/env python3
"""gentest-inputs.py: what the generate-test loop's `generate` step reads for each feature, found by script.

    python3 .claude/lb-loops/scripts/gentest-inputs.py [--scope .loop/qa-scope.json]

Reads the features of the scope stage (.loop/qa-scope.json) and prd-work/qa/inventory.json and callmap.json.
Writes .loop/qa-gen/inputs.json (one entry per feature, in scope order) and .loop/qa-gen/examples.json (one real
case per category from the store, to copy the shape from) and .loop/qa-gen/callmap-keys.json (every callmap key with
read or write, its book action and its parameter names), and prints a short JSON. Always exits 0.

Per feature: the case file path and whether it exists, the target case count for its depth, the categories to
write, the book pages (feature page, action pages with who_may), the screens with their states, the proof ids,
the prototype and app files, the callmap keys of its own actions (ownCallmapKeys), and `skip` with the reason when no file may be
written (no feature page, or no steps table on a real feature). Its proof rows and PM answers go to
.loop/qa-gen/<feature>.proofs.json and .answers.json (proofRowsFile, answersFile).
"""
import argparse, json, os, re

TARGET = {'full': '25 to 60', 'medium': '15 to 35', 'small': '8 to 20', 'screens-only': '3 to 8 per screen'}


def load(p, default):
    try:
        return json.load(open(p))
    except Exception:
        return default


def read_text(p):
    try:
        return open(p, encoding='utf-8').read()
    except Exception:
        return ''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--scope', default='.loop/qa-scope.json')
    a = ap.parse_args()
    os.makedirs('.loop/qa-gen', exist_ok=True)
    out = {'ok': True, 'file': '.loop/qa-gen/inputs.json', 'examples': '.loop/qa-gen/examples.json',
           'callmap': '.loop/qa-gen/callmap-keys.json'}
    try:
        scope = load(a.scope, {})
        inv = load('prd-work/qa/inventory.json', {})
        cm = load('prd-work/qa/callmap.json', {}).get('entries', {})
        feats = {f['id']: f for f in inv.get('features', [])}
        acts = {x['id']: x for x in inv.get('actions', [])}
        scr = {x['id']: x for x in inv.get('screens', [])}
        proof_rows = {r.get('id'): r for r in load('prd/data/proofs.json', {}).get('rows', [])}
        answers = load('prd/data/answers.json', {}).get('rows', [])
        entries, skipped = [], []
        for fid in scope.get('features', []):
            f = feats.get(fid)
            if not f:
                skipped.append({'feature': fid, 'reason': 'not in the inventory'})
                continue
            part = f.get('part') or (scope.get('parts') or {}).get(fid)
            short = fid[len('feat.'):] if fid.startswith('feat.') else fid
            case_file = f'prd-work/qa/cases/{part}/{short}.json'
            old = load(case_file, {})
            synthetic = bool(f.get('synthetic'))
            skip = ''
            if not os.path.exists(f.get('file', '')):
                skip = 'no feature page'
            elif not synthetic and not f.get('steps'):
                skip = 'no steps table'
            fa = [acts[x] for x in f.get('actions', []) if x in acts]
            keys = sorted(k for k, v in cm.items() if v.get('book_action') in set(f.get('actions', [])) or v.get('book_feature') == fid)
            e = {
                'feature': fid, 'part': part, 'depth': f.get('depth'), 'target': TARGET.get(f.get('depth'), '8 to 20'),
                'categories': ['ui', 'access'] if synthetic else ['ui', 'flow', 'access', 'api'],
                'skip': skip, 'caseFile': case_file, 'caseFileExists': bool(old),
                'existingCases': len(old.get('cases', [])) if isinstance(old, dict) else 0,
                'featurePage': f.get('file'), 'actors': f.get('actors', []),
                'steps': [{'id': s.get('id'), 'step': s.get('step'), 'control': s.get('control'), 'action': s.get('action')} for s in f.get('steps', [])],
                'actions': [{'id': x['id'], 'file': x.get('file'), 'who_may': x.get('who_may', []),
                             'rules': len(x.get('rules') or []), 'otherCases': len(x.get('other_cases') or []),
                             'ripple': len(x.get('ripple') or [])} for x in fa],
                'screens': [{'id': s, 'states': [st if isinstance(st, str) else st.get('id', '') for st in (scr.get(s, {}).get('states') or [])][:20],
                             'controls': len(scr.get(s, {}).get('controls') or [])} for s in sorted(f.get('screens', []))],
                'proofs': [p['id'] for p in f.get('proofs', [])],
                'protoFiles': ['prototype/' + x for x in f.get('proto_files', [])],
                'appFiles': ['app/src/' + x for x in f.get('fe_files', [])],
                'ownCallmapKeys': keys,
            }
            # the feature's proof rows (prd/data/proofs.json) and the PM answers (prd/data/answers.json, quoted as
            # pm:answers.md "<words>") to questions named on its pages, each in a small file of its own
            safe = re.sub(r'[^A-Za-z0-9._-]', '_', fid)
            e['proofRowsFile'] = f'.loop/qa-gen/{safe}.proofs.json'
            mine = [r for r in proof_rows.values() if r.get('feature') == fid]
            e['proofs'] = sorted(set(e['proofs']) | {r['id'] for r in mine})
            json.dump([proof_rows[x] for x in e['proofs'] if x in proof_rows], open(e['proofRowsFile'], 'w'), indent=1)
            pages = ' '.join(read_text(x) for x in [f.get('file', '')] + [x.get('file') or '' for x in fa])
            qids = set(re.findall(r'q\.[a-z0-9-]+', pages))
            e['answersFile'] = f'.loop/qa-gen/{safe}.answers.json'
            json.dump([r for r in answers if r.get('question') in qids], open(e['answersFile'], 'w'), indent=1)
            entries.append(e)
            if skip:
                skipped.append({'feature': fid, 'reason': skip})
        json.dump(entries, open(out['file'], 'w'), indent=1)
        # one real case per category, to copy the shape from
        ex = {}
        for root, _, files in os.walk('prd-work/qa/cases'):
            for n in sorted(files):
                if not n.endswith('.json'):
                    continue
                for c in load(os.path.join(root, n), {}).get('cases', []):
                    cat = c.get('category')
                    if cat and cat not in ex and c.get('status', 'active') == 'active':
                        ex[cat] = c
            if len(ex) == 4:
                break
        json.dump(ex, open(out['examples'], 'w'), indent=1)
        # every backend call the app makes, short: key -> read or write, the book action, the parameter names
        keys_all = {k: {'rw': v.get('rw'), 'action': v.get('book_action'), 'params': sorted((v.get('params') or {}).keys())}
                    for k, v in sorted(cm.items())}
        with open(out['callmap'], 'w') as fh:  # one key per line, so a reader can grep it
            fh.write('{\n' + ',\n'.join(json.dumps(k) + ': ' + json.dumps(v, separators=(',', ':')) for k, v in keys_all.items()) + '\n}\n')
        out.update({'count': len(entries), 'write': [e['feature'] for e in entries if not e['skip']], 'skipped': skipped,
                    'exampleCategories': sorted(ex)})
    except Exception as e:  # never fail the stage: the generate step can still read the inventory itself
        out.update({'ok': False, 'error': str(e)[:300]})
    json.dump(out, open('.loop/qa-gen/inputs-out.json', 'w'))
    print(json.dumps(out))


if __name__ == '__main__':
    main()
