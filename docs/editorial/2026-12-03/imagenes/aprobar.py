#!/usr/bin/python3
"""aprobar.py <slug> hero=hero_a 1=1_ed 2=2_b — escribe elegidas/<slug>.final.json con lo que aprobó el juez y exporta a ../fotos/.
El aspecto de cada foto sale de ../meta/<slug>.json."""
import json, os, subprocess, sys
B = os.path.dirname(os.path.abspath(__file__)); slug = sys.argv[1]
meta = json.load(open(os.path.join(B, '..', 'meta', f'{slug}.json')))
aspect = {i['id']: i.get('aspect') or ('16:9' if i['id'] == 'hero' else '3:2') for i in meta['images']}
out = []
for kv in sys.argv[2:]:
    k, v = kv.split('=', 1)
    src = f'cand/{slug}/{v}.png'
    assert os.path.exists(os.path.join(B, src)), src
    entry = {'src': src, 'slug': slug, 'id': k, 'aspect': aspect[k]}
    prop = os.path.join(B, 'elegidas', f'{slug}.json')
    if os.path.exists(prop):  # recorte que propuso el director para esa misma candidata
        for e in json.load(open(prop)):
            if e.get('src') == src and e.get('crop'): entry['crop'] = e['crop']
    out.append(entry)
dst = os.path.join(B, 'elegidas', f'{slug}.final.json'); json.dump(out, open(dst, 'w'), indent=1)
subprocess.run(['/usr/bin/python3', os.path.join(B, 'exportar.py'), dst], check=True)
