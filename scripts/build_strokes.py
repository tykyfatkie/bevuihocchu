"""Dung duong tam net cho 87 dang chu -> src/data/strokes/<chu>.json

Moi net ghi bang vai diem moc (don vi 100 tren khung 1000). Net thang (L) noi thang cac moc;
net cong (G) di theo giua than chu qua cac moc. Chu co dau dung lai net cua chu goc.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi
from skimage.graph import route_through_array
sys.path.insert(0, 'scripts')
from glyphs import outline, mask, font, F

def P(s): return [tuple(float(v)*100 for v in p.split(',')) for p in s.split()]
def S(txt):
    out = []
    for part in txt.split(';'):
        names, kind, pts = part.strip().split(' ', 2); out.append((names.split('+'), kind, P(pts)))
    return out
D, N, XT, XP = 'thang-dung', 'thang-ngang', 'xien-trai', 'xien-phai'
CK, CP, CT = 'cong-kin', 'cong-ho-phai', 'cong-ho-trai'
MX, MN, M2, KX, KN = 'moc-xuoi', 'moc-nguoc', 'moc-hai-dau', 'khuyet-xuoi', 'khuyet-nguoc'
HA, VX, CH = 'hat', 'vong-xoan', 'cham'
SPEC = {
'inHoa': {
 'a': f'{XP} L 5,2.1 2.7,8.1;{XT} L 5,2.1 7.35,8.1;{N} L 3.7,6.2 6.3,6.2',
 'b': f'{D} L 3.15,1.8 3.15,8.2;{CT}+{CT} G 3.15,2.15 5.2,2.15 6.5,3.4 5.3,4.85 4,4.85 5.5,4.9 6.8,6.4 5.4,7.8 3.15,7.8',
 'c': f'{CP} G 7.35,2.7 5.5,2.15 3,5 5.5,7.85 7.45,7.05',
 'd': f'{D} L 2.85,1.8 2.85,8.2;{CT} G 2.85,2.15 5,2.2 7.15,5 5,7.8 2.85,7.8',
 'e': f'{D} L 3.5,1.8 3.5,8.2;{N} L 3.5,2.2 6.9,2.2;{N} L 3.5,4.8 6.55,4.8;{N} L 3.5,7.75 7,7.75',
 'g': f'{CP} G 7.5,2.7 5.5,2.15 2.8,5 5.5,7.85 7.2,7.3 7.2,5.3;{N} L 5.35,5.25 7.7,5.25',
 'h': f'{D} L 2.9,1.8 2.9,8.2;{D} L 7.1,1.8 7.1,8.2;{N} L 2.9,4.9 7.1,4.9',
 'i': f'{D} L 5,1.8 5,8.2',
 'k': f'{D} L 2.95,1.8 2.95,8.2;{XP} L 6.65,1.8 3.9,4.85;{XT} L 3.9,4.65 6.85,8.2',
 'l': f'{D} L 3.55,1.8 3.55,8.2;{N} L 3.55,7.75 7,7.75',
 'm': f'{D} L 2.55,1.9 2.15,8.2;{XT} L 2.7,2 5,7.9;{XP} L 7.3,2 5,7.9;{D} L 7.45,1.9 7.85,8.2',
 'n': f'{D} L 2.85,1.8 2.85,8.2;{XT} L 2.95,2 7.0,8;{D} L 7.05,1.8 7.05,8.2',
 'o': f'{CK} G 5,2.2 2.65,5 5,7.8 7.35,5 5,2.2',
 'p': f'{D} L 3.3,1.8 3.3,8.2;{CT} G 3.3,2.15 5.2,2.15 6.7,3.8 5.2,5.45 3.3,5.45',
 'q': f'{CK} G 4.7,1.65 2.35,4.7 4.7,7.3 7,4.7 4.7,1.65;{XT} L 5.8,7.2 7.75,8.35',
 'r': f'{D} L 2.95,1.8 2.95,8.2;{CT} G 2.95,2.15 5,2.15 6.4,3.6 5,5.2 2.95,5.2;{XT} L 4.75,5.35 6.85,8.2',
 's': f'{CP}+{CT} G 7,2.45 5,2.15 3.4,3.4 5,4.9 6.7,6.3 5,7.85 2.75,7.25',
 't': f'{N} L 2.4,2.2 7.6,2.2;{D} L 5,2.2 5,8.2',
 'u': f'{MN} G 3,1.8 3,5.5 5,7.75 7,5.8;{D} L 7,1.8 7,6.2',
 'v': f'{XT} L 2.55,1.8 5,8.1;{XP} L 7.45,1.8 5,8.1',
 'x': f'{XT} L 3,1.8 7.1,8.2;{XP} L 7,1.8 2.8,8.2',
 'y': f'{XT} L 2.75,1.8 5,5.2;{XP} L 7.2,1.8 5,5.2;{D} L 5,5.2 5,8.2'},
'inThuong': {
 'a': f'{CK} G 7.1,2.3 5.2,2.25 2.4,5.5 3.6,7.7 5.6,6 7.1,2.4;{D} L 7.25,1.9 7.25,6 7.6,8.2',
 'b': f'{D} L 3.25,1.1 3.25,8.5;{CK} G 3.4,5.2 5.6,4.4 6.8,6.3 5.2,8.4 3.3,8.1',
 'c': f'{CP} G 7.35,2.7 5.5,2.2 3.1,5 5.5,7.8 7.35,7',
 'd': f'{CK} G 6.5,4.7 4.8,4.4 2.95,6.4 4.3,8.4 6.5,6.2;{D} L 6.6,1.1 6.65,6.5 7.1,8.8',
 'e': f'{N}+{CP} G 3,4.75 5,4.75 7.1,4.7 7.1,4 5.2,2.2 2.8,5 5.2,7.7 7.9,7',
 'g': f'{CK} G 6.8,1.7 5,1.7 3.1,4 4.6,5.9 6.7,4.6;{MN} G 6.9,1.5 6.85,6.5 5.2,8.4 2.95,7.8',
 'h': f'{D} L 3.25,1.1 3.25,8.9;{MX} G 3.4,5.3 5.6,4.5 6.8,6 6.8,8.9',
 'i': f'{D} L 4.95,3.9 5,8.9;{CH} L 4.95,1.7 4.95,2.1',
 'k': f'{D} L 3.2,1.1 3.2,8.9;{XP} L 6.55,4 4.1,6.2;{XT} L 4.2,5.9 6.65,8.9',
 'l': f'{D} L 4.95,1.1 5,8.9',
 'm': f'{D} L 1.75,2.4 2,7.7;{MX} G 2.1,4 3.7,2.9 5.1,4.5 5.1,7.7;{MX} G 5.2,4 6.9,2.9 8.25,4.5 8.25,7.7',
 'n': f'{D} L 2.65,1.8 2.9,8.3;{MX} G 3,3.9 5.8,2.4 7.4,4.5 7.4,8.3',
 'o': f'{CK} G 5,2.2 2.6,5 5,7.7 7.3,5 5,2.2',
 'p': f'{D} L 3.05,1.2 3.2,8.9;{CK} G 3.2,3 5.4,1.8 7,3.8 5.3,5.9 3.2,5',
 'q': f'{CK} G 6.7,1.7 5,1.7 3.1,4.2 4.6,5.9 6.7,4.6;{D} L 6.8,1.5 6.85,8.9',
 'r': f'{D} L 2.95,1.8 3.3,8.3;{HA} G 3.4,4 5.8,2.45 7.2,4',
 's': f'{CP}+{CT} G 7.25,2.7 5,2.15 3,3.4 5,4.8 7,6.2 5,7.85 2.35,7',
 't': f'{MN} G 4.55,1.1 4.55,6.5 5.7,8.3 7.2,7.85;{N} L 2.7,3.45 7.15,3.45',
 'u': f'{MN} G 2.6,1.7 2.6,5 4.2,7.6 6.9,5.2;{D} L 7,1.7 7.05,6 7.5,8.2',
 'v': f'{XT} L 2.45,1.8 5,8;{XP} L 7.55,1.8 5,8',
 'x': f'{XT} L 2.5,1.8 7.5,8.2;{XP} L 7.5,1.8 2.4,8.2',
 'y': f'{XT} L 3,1.2 5.3,6.4;{XP} G 7.1,1.2 5.6,5.9 4.3,8.1 2.35,8.1'},
'vietTay': {
 'a': f'{CK} G 6.4,2.6 4.3,2.15 2.1,5 4,7.7 6.45,5.8;{MN} G 6.45,2 6.45,6.5 7.2,7.8 8.1,7.4',
 'b': f'{KX}+{MN}+{VX} G 2.7,8.7 4.2,7 5.2,3 4.6,1.3 4.1,3 4.1,7 5,8.65 6.5,7.2 6.4,6.3 5.8,5.8 5.4,6.2 5.9,6.6 6.7,6.6 7.25,6.3',
 'c': f'{CP} G 7.1,3.05 5.2,2.2 2.8,5 5.2,7.8 7.25,6.7',
 'd': f'{CK} G 5.65,6.3 4.6,5.9 3.5,7.4 4.5,8.6 5.65,7.4;{MN} G 5.7,1.2 5.7,7.8 6.1,8.7 6.6,8.5',
 'e': f'{CT}+{CP} G 1.8,7.8 4.2,6.9 6.6,4 5.2,2.2 3.5,4 4.4,6.9 6.2,7.8 8.2,6.8',
 'g': f'{CK} G 5.65,1.7 4.6,1.3 3.5,2.7 4.5,4 5.65,2.9;{KN} G 5.7,1.2 5.7,7.8 4.8,8.7 4.1,7.8 5,5.4 6.5,4.1',
 'h': f'{KX} G 2.8,8.7 4.2,7 5.4,3 4.8,1.3 4.3,3 4.3,8.8;{M2} G 4.35,6.7 5.6,5.9 6.4,7 6.4,8 6.7,8.7 7.2,8.6',
 'i': f'{MN} G 4.5,3.9 4.5,7.5 5.1,8.6 5.8,8.3;{CH} L 4.5,1.4 4.5,1.8',
 'k': f'{KX} G 3.1,8.7 4.5,7 5.6,3 5,1.3 4.5,3 4.5,8.8;{CT}+{VX}+{MN} G 4.6,6.7 5.8,5.95 6.2,6.6 4.9,7.3 6.2,8.6 7,8.4',
 'l': f'{KX}+{MN} G 3.7,8.7 5.1,7 6.1,3 5.6,1.3 5.1,3 5.1,7.8 5.5,8.7 6,8.5',
 'm': f'{D} L 1.4,2.7 1.4,7.3;{MX} G 1.45,4 3.2,2.9 4.4,4 4.4,7.3;{M2} G 4.45,4 6.2,2.9 7.5,4 7.5,6.4 8.1,7.1 8.7,6.8',
 'n': f'{D} L 2.1,1.9 2.1,8;{M2} G 2.15,3.6 4.7,2.2 6.4,4 6.4,7 7.2,7.9 8.1,7.4',
 'o': f'{CK} G 5,2.2 2.7,5 5,7.8 7.3,5 5,2.2',
 'p': f'{D} L 3.55,1.2 3.55,8.8;{M2} G 3.6,2.1 4.9,1.25 5.6,2.2 5.4,3.4 5.9,4 6.5,3.8',
 'q': f'{CK} G 6.05,1.8 4.8,1.3 3.8,2.8 4.8,4 6.05,2.9;{D} L 6.1,1.2 6.1,8.8',
 'r': f'{HA}+{VX}+{MN} G 1.4,8.25 3.5,5.5 3.7,3 3,1.4 2.3,2.2 3,3.2 4.5,3 6.4,2.6 7.3,3.6 7,6.5 7.6,8.1 8.6,7.7',
 's': f'{HA}+{VX}+{CT} G 1.8,8.2 4.2,5.5 5,3.2 5.1,1.7 5,3.2 8,6 6.5,8.2 4.7,7.6',
 't': f'{MN} G 4.9,1.2 4.9,7.5 5.5,8.5 6.6,7.9;{N} L 3.3,3.85 6.5,3.85',
 'u': f'{MN}+{MN} G 2.1,2 2.1,6 3.7,7.8 6.3,6 6.35,2 6.35,7 7,7.8 8,7.3',
 'v': f'{M2}+{VX} G 1.4,3.7 2.4,2.5 3.4,3.5 3.4,6.5 5.2,7.6 7,5.5 7,3.7 6.8,2.9 5.9,2.2 5.2,3 6,3.8 7.4,3.7 8.7,3',
 'x': f'{CT} G 1.7,3.7 3.2,2.2 4.7,5 3.2,7.8 1.6,6.9;{CP} G 8.25,3.6 6.9,2.2 5.4,5 6.9,7.8 8.4,6.9',
 'y': f'{MN}+{KN} G 3.45,1.2 3.45,3 4.4,4 5.5,3 5.6,1.2 5.65,7.8 4.8,8.7 4.1,7.8 5,5.4 6.5,4.1'}}
ACC = {'ă': ('a', 'cong-nho'), 'â': ('a', 'mu'), 'đ': ('d', N), 'ê': ('e', 'mu'), 'ô': ('o', 'mu'), 'ơ': ('o', 'rau'), 'ư': ('u', 'rau')}

def along(pts, step=10.):
    p = np.array(pts, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
    n = max(2, round(s[-1]/step)+1); t = np.linspace(0, s[-1], n)
    return np.c_[np.interp(t, s, p[:, 0]), np.interp(t, s, p[:, 1])]
def geo(pts, dt):
    """Di giua than chu qua cac moc; hai dau giu nguyen, moc giua hut vao tam net."""
    q = [pts[0]]
    for x, y in pts[1:-1]:
        x0, y0 = int(max(0, x-35)), int(max(0, y-35)); w = dt[y0:y0+71, x0:x0+71]
        yy, xx = np.mgrid[y0:y0+w.shape[0], x0:x0+w.shape[1]]
        j = np.argmax(w-.25*np.hypot(xx-x, yy-y)); q.append((xx.flat[j], yy.flat[j]))
    q.append(pts[-1])
    d = dt[::4, ::4]; cost = np.where(d > 0, 1+(d.max()/np.maximum(d, 1))**3, 1e5)
    out = [q[0]]
    for a, b in zip(q, q[1:]):
        r, _ = route_through_array(cost, [min(249, int(v//4)) for v in a[::-1]], [min(249, int(v//4)) for v in b[::-1]], geometric=True)
        out += [(c*4+2, l*4+2) for l, c in r[1:-1]]+[b]
    p = along(out)
    k = np.exp(-.5*(np.arange(-8, 9)/2.6)**2); k /= k.sum()
    if np.hypot(*(p[0]-p[-1])) < 25 and len(p) > 60:
        c = p[:-1]; p = np.c_[[ndi.convolve1d(c[:, i], k, mode='wrap') for i in (0, 1)]].T; p = np.r_[p, p[:1]]
    else:  # phan xung qua hai dau de dau net khong bi co lai
        e = np.r_[2*p[0]-p[8:0:-1], p, 2*p[-1]-p[-2:-10:-1]]
        p = np.c_[[np.convolve(e[:, i], k, 'valid') for i in (0, 1)]].T
    return along(p)

def build(ch, form):
    base, acc = ACC.get(ch, (ch, None)); up = str.upper if form == 'inHoa' else str
    d, polys, t = outline(up(ch), form); m = mask(polys); dt = ndi.distance_transform_edt(m)
    if acc:
        _, bp, bt = outline(up(base), form); bdt = ndi.distance_transform_edt(mask(bp))
        k = t[0]/bt[0]; mv = lambda p: np.c_[(p[:, 0]-bt[4])*k+t[4], (p[:, 1]-bt[5])*k+t[5]]
    else: bdt, mv = dt, lambda p: p
    st = [(n, mv(along(p) if kind == 'L' else geo(p, bdt))) for n, kind, p in S(SPEC[form][base])]
    if acc:
        bm = mask([[tuple(q) for q in mv(np.array(p))] for p in bp])
        diff = ndi.binary_opening(m & ~bm, iterations=6)
        lab, n = ndi.label(diff); sz = ndi.sum(diff, lab, range(1, n+1))
        keep = np.isin(lab, [i+1 for i, z in enumerate(sz) if z > .25*max(sz)]); yy, xx = np.nonzero(keep)
        x0, x1, y0, y1 = xx.min(), xx.max(), yy.min(), yy.max(); r = ndi.distance_transform_edt(keep).max(); xc = (x0+x1)/2
        if acc == N: p = along([(x0+8, (y0+y1)/2), (x1-8, (y0+y1)/2)])
        elif acc == 'mu':
            top = yy.min()+r*1.1; p = along([(x0+r, y1-r*.7), (xc, top), (x1-r, y1-r*.7)])
        elif acc == 'cong-nho': p = geo([(x0+r*.9, y0+r*.5), (xc, y1-r), (x1-r*.9, y0+r*.5)], dt)
        else:  # rau: tu ngon xuong cho dinh vao than chu
            tip = (float(xx[yy < y0+r].mean()), float(y0+r*.5)); row = xx[yy > y1-r]
            p = geo([tip, (float(xx[yy < (y0+y1)/2].mean()+r*.3), (y0+y1)/2), (float(row.mean()), float(y1-r*.3))], dt)
        st.append(([acc], p))
    allp = np.vstack([p for _, p in st]).round().astype(int).clip(0, 999)
    inside = m[allp[:, 1], allp[:, 0]].mean()
    w = float(np.percentile(dt[allp[:, 1], allp[:, 0]], 97))*2*1.12+10
    dm = np.ones_like(m); dm[allp[:, 1], allp[:, 0]] = 0
    cover = (m & (ndi.distance_transform_edt(dm) <= w/2)).sum()/m.sum()
    # Dong ke o li: chan chu nam tren dong 'chan'; chu hoa cao 5 li, than chu thuong cao 2 li
    os2 = font(F[form])['OS/2']; li = os2.sCapHeight/5 if form == 'inHoa' else os2.sxHeight/2
    return {'o': d, 'chan': round(t[5]), 'li': round(li*t[0], 1), 'w': round(w), 'strokes': [{'names': n, 'd': 'M'+'L'.join(f'{round(x)} {round(y)}' for x, y in p)} for n, p in st]}, st, m, inside, cover

if __name__ == '__main__':
    L = json.load(open('src/data/letters.json', encoding='utf8'))['letters']; os.makedirs('src/data/strokes', exist_ok=True)
    COL = [(232, 40, 70), (30, 110, 190), (20, 140, 60), (120, 60, 200)]; bad = 0; tot = 0
    ft = ImageFont.truetype('arial.ttf', 17)
    sheets = {f: Image.new('RGB', (8*280, 4*280), 'white') for f in F}
    for i, l in enumerate(L):
        out = {}
        for form in F:
            data, st, m, ins, cov = build(l['lower'], form); out[form] = data; tot += 1
            ok = ins >= .98 and cov >= .95 and len(st) >= 1
            if not ok: bad += 1; print('LOI', l['lower'], form, f'trong {ins:.3f} phu {cov:.3f}')
            a = np.full((1000, 1000, 3), 255, 'uint8'); a[m] = (255, 215, 165); im = Image.fromarray(a).resize((280, 280)); g = ImageDraw.Draw(im)
            for k, (_, p) in enumerate(st):
                q = [tuple(v*.28) for v in p]; c = COL[k % 4]; off = k*2; q = [(x+off, y+off) for x, y in q]
                g.line(q, fill=c, width=3); x, y = q[0]; g.ellipse((x-4, y-4, x+4, y+4), fill=c); g.text((x-14, y-16), str(k+1), fill=c, font=ft)
                for h in (len(q)//2, len(q)-1):
                    if h < 3: continue
                    u = np.array(q[h])-np.array(q[h-3]); u = u/(np.hypot(*u) or 1); e = np.array(q[h]); v = np.array([-u[1], u[0]])
                    g.polygon([tuple(e+u*5), tuple(e-u*6+v*6), tuple(e-u*6-v*6)], fill=c)
            sheets[form].paste(im, (i % 8*280, i//8*280))
        json.dump(out, open(f"src/data/strokes/{l['id']}.json", 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    for f, s in sheets.items(): s.save(f'.cache/strokes-{f}.png')
    print('tong', tot, 'loi', bad); sys.exit(bad > 0)
