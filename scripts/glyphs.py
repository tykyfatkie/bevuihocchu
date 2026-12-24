"""Doc duong vien chu tu font, dua ve khung 1000 x 1000."""
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from PIL import Image, ImageDraw
import numpy as np
F = {'inHoa': 'andika', 'inThuong': 'andika', 'vietTay': 'playwrite'}
_f = {}
def font(n):
    if n not in _f: _f[n] = TTFont(f'.cache/ttf/{n}.ttf')
    return _f[n]
def outline(ch, form):
    """Tra ve (d cua vien chu, da giac de to, phep bien doi tu don vi font)"""
    f = font(F[form]); gs = f.getGlyphSet(); g = gs[f.getBestCmap()[ord(ch)]]
    b = BoundsPen(gs); g.draw(b); x0, y0, x1, y1 = b.bounds
    s = min(800/(x1-x0), 800/(y1-y0))
    cap = {'inHoa': .56, 'inThuong': .68, 'vietTay': .62}[form]*1000/ (f['OS/2'].sCapHeight if form == 'inHoa' else f['OS/2'].sxHeight)*(1.2 if form == 'inHoa' else 1)
    s = min(s, cap)
    t = (s, 0, 0, -s, 500-s*(x0+x1)/2, 500+s*(y0+y1)/2)
    sp = SVGPathPen(gs, ntos=lambda v: str(round(v))); g.draw(TransformPen(sp, t))
    r = DecomposingRecordingPen(gs); g.draw(TransformPen(r, t))
    polys, cur = [], []
    for op, a in r.value:
        if op == 'moveTo': cur = [a[0]]
        elif op == 'lineTo': cur.append(a[0])
        elif op == 'qCurveTo':
            pts = list(a)
            for i in range(len(pts)-1):
                p0 = cur[-1]; c = pts[i]
                e = pts[i+1] if i == len(pts)-2 else ((c[0]+pts[i+1][0])/2, (c[1]+pts[i+1][1])/2)
                cur += [((1-k)**2*p0[0]+2*k*(1-k)*c[0]+k*k*e[0], (1-k)**2*p0[1]+2*k*(1-k)*c[1]+k*k*e[1]) for k in np.linspace(.1, 1, 10)]
        elif op == 'curveTo':
            p0 = cur[-1]; c, d, e = a
            cur += [tuple((1-k)**3*p0[j]+3*k*(1-k)**2*c[j]+3*k*k*(1-k)*d[j]+k**3*e[j] for j in (0, 1)) for k in np.linspace(.1, 1, 10)]
        elif op in ('closePath', 'endPath'): polys.append(cur)
    return sp.getCommands(), polys, t
def mask(polys, n=1000):
    """To theo quy tac nonzero, giong trinh duyet"""
    w = np.zeros((n, n+1), int)
    for p in polys:
        q = [(x*n/1000, y*n/1000) for x, y in p]
        for (x0, y0), (x1, y1) in zip(q, q[1:]+q[:1]):
            if y0 == y1: continue
            s = 1 if y1 > y0 else -1
            lo, hi = sorted((y0, y1))
            rows = np.arange(max(0, int(np.ceil(lo-.5))), min(n, int(np.ceil(hi-.5))))
            xs = x0+(rows+.5-y0)*(x1-x0)/(y1-y0)
            w[rows, np.clip(np.ceil(xs-.5).astype(int), 0, n)] += s
    return np.cumsum(w, 1)[:, :n] != 0
