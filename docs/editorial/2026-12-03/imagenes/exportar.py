#!/usr/bin/python3
"""exportar.py elegidas.json — candidata aprobada → fotos/<slug>-<id>.webp (recorte al aspecto, ancho fijo, sin metadatos).

elegidas.json: [{"src": "cand/<slug>/<id>_a.png", "slug": "…", "id": "hero" | "1" | "2", "aspect": "16:9", "crop": [x0,y0,x1,y1] (opcional, en px del original)}]
Foto principal: 1920 px de ancho (16:9 → 1920×1080). Internas: 1600 px. WebP calidad 82, sin EXIF ni XMP.
"""
import json, os, sys
from PIL import Image
B = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(B, '..', 'fotos'); os.makedirs(OUT, exist_ok=True)
for e in json.load(open(sys.argv[1])):
    im = Image.open(os.path.join(B, e['src'])).convert('RGB')
    if e.get('crop'): im = im.crop(tuple(e['crop']))
    a, b = (int(x) for x in e['aspect'].split(':')); W, H = im.size
    if W / H > a / b: nw = round(H * a / b); im = im.crop(((W - nw) // 2, 0, (W - nw) // 2 + nw, H))
    else: nh = round(W * b / a); im = im.crop((0, (H - nh) // 2, W, (H - nh) // 2 + nh))
    w = 1920 if e['id'] == 'hero' else 1600
    if im.width > w: im = im.resize((w, round(w * b / a)), Image.LANCZOS)
    dst = os.path.join(OUT, f"{e['slug']}-{e['id']}.webp")
    im.save(dst, 'WEBP', quality=82, method=6)
    print(dst, im.size, os.path.getsize(dst) // 1024, 'KB')
