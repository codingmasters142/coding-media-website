# Turns the Flaticon UIcons font glyphs listed in map.py into SVG path data.
# Usage: python gen.py out.json <path to flaticon-uicons/css/>  (needs: pip install fonttools brotli)
import re, sys, json, glob
sys.path.insert(0, '.')
from map import MAP, BRANDS
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
css = sys.argv[2]  # css folder of the unpacked @flaticon/flaticon-uicons package
out = sys.argv[1]

def load(cssfile, prefix, fontglob):
    txt = open(css + cssfile, encoding='utf-8').read()
    cps = {m[0]: int(m[1], 16) for m in re.findall(r'\.' + prefix + r'([a-z0-9-]+):before\{content:"[^0-9a-f]([0-9a-f]+)"', txt)}
    font = TTFont(glob.glob(css + fontglob)[0])
    return cps, font

def path(cps, font, name):
    if name not in cps: return None
    gname = font.getBestCmap().get(cps[name])
    if not gname: return None
    gs = font.getGlyphSet()
    upm = font['head'].unitsPerEm
    asc = font['hhea'].ascent
    desc = font['hhea'].descent
    h = asc - desc
    # Centre the drawn shape in a square box: some glyphs sit off-centre in
    # their font cell, which showed as icons out of line inside the circles.
    bp = BoundsPen(gs)
    gs[gname].draw(bp)
    x0, y0, x1, y1 = bp.bounds
    size = max(upm, x1 - x0, y1 - y0)
    dx = size / 2 - (x0 + x1) / 2
    dy = size / 2 + (y0 + y1) / 2
    pen = SVGPathPen(gs, ntos=lambda v: str(round(v)))
    gs[gname].draw(TransformPen(pen, (1, 0, 0, -1, dx, dy)))
    return [round(size), round(size), pen.getCommands()]

styles = {
  'fill': load('solid/rounded.css', 'fi-sr-', 'uicons-solid-rounded-*.woff2'),
  'regular': load('regular/rounded.css', 'fi-rr-', 'uicons-regular-rounded-*.woff2'),
  'bold': load('bold/rounded.css', 'fi-br-', 'uicons-bold-rounded-*.woff2'),
}
brands = load('brands/all.css', 'fi-brands-', 'uicons-brands-*.woff2')
data = {}
for k, v in MAP.items():
    f = path(*styles['fill'], v)
    r = path(*styles['regular'], v)
    b = path(*styles['bold'], v) or r
    data[k] = {'fill': f or r, 'regular': r or f, 'bold': b or f}
    if not f or not r: print('fallback', k)
for k, v in BRANDS.items():
    p = path(*brands, v)
    if not p: print('MISSING brand', k)
    data[k] = {'fill': p}
print(styles['fill'][1]['head'].unitsPerEm, styles['fill'][1]['hhea'].ascent, styles['fill'][1]['hhea'].descent)
with open(out, 'w', encoding='utf-8') as fh:
    json.dump(data, fh, separators=(',', ':'))
