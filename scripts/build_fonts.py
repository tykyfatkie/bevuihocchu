"""Gop cac tep con cua Fontsource thanh mot tep woff2 nho cho moi font."""
from fontTools.ttLib import TTFont
from fontTools import subset, merge
from fontTools.varLib import instancer
import os
VI = "aàáảãạăằắẳẵặâầấẩẫậeèéẻẽẹêềếểễệiìíỉĩịoòóỏõọôồốổỗộơờớởỡợuùúủũụưừứửữựyỳýỷỹỵđ"
ALL = set(map(chr, range(32, 127))) | set(VI) | set(VI.upper()) | set("“”–…·©")
MAU = set("abcdefghijklmnopqrstuvwxyz ") | set(VI); MAU |= set(''.join(MAU).upper())
N = 'node_modules/@fontsource/%s/files/%s-%s-%s-normal.woff2'
def cut(f, chars, out):
    o = subset.Options(); o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl']; o.drop_tables += ['MATH', 'meta']
    s = subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(f); f.flavor = None; f.save(out)
def go(name, wght, chars):
    left, parts = set(chars), []
    for sub in ('latin', 'vietnamese', 'latin-ext'):
        f = TTFont(N % (name, name, sub, wght)); have = {c for c in left if ord(c) in f.getBestCmap()}
        if not have: continue
        p = f'.cache/ttf/{name}-{sub}.ttf'; cut(f, have, p); parts.append(p); left -= have
    assert not left, (name, left)
    finish(merge.Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0]), name)
def finish(f, name):
    f.save(f'.cache/ttf/{name}.ttf'); f.flavor = 'woff2'; f.save(f'src/assets/fonts/{name}.woff2')
    print(name, os.path.getsize(f'src/assets/fonts/{name}.woff2'))
go('mali', 600, ALL); go('andika', 700, ALL)
# Be hoc chu I in hoa la mot net thang dung, nen bo hai net chan. Font da sua phai doi ten theo giay phep OFL.
from fontTools.pens.ttGlyphPen import TTGlyphPen
f = TTFont('.cache/ttf/andika.ttf'); gn = f.getBestCmap()[ord('I')]; g = f['glyf'][gn]
xc, w = (g.xMin+g.xMax)/2, 283
pen = TTGlyphPen(None); pen.moveTo((round(xc-w/2), 0)); pen.lineTo((round(xc-w/2), g.yMax)); pen.lineTo((round(xc+w/2), g.yMax)); pen.lineTo((round(xc+w/2), 0)); pen.closePath()
f['glyf'][gn] = pen.glyph(); f['hmtx'][gn] = (f['hmtx'][gn][0], round(xc-w/2))
for r in f['name'].names:
    if r.nameID in (1, 3, 4, 6, 16): r.string = 'BVHCMau'
finish(f, 'andika')
f = TTFont('node_modules/@fontsource-variable/playwrite-vn/files/playwrite-vn-fallback-wght-normal.woff2')
miss = [hex(ord(c)) for c in MAU if ord(c) not in f.getBestCmap()]; assert not miss, miss
f = instancer.instantiateVariableFont(f, {'wght': 400}); cut(f, MAU, '.cache/ttf/playwrite.ttf'); f = TTFont('.cache/ttf/playwrite.ttf')
# Font ve chu e co mu theo kieu khac chu e thuong. Ghep lai: than chu e + dau mu cua font, de hai chu cung dang.
from fontTools.pens.recordingPen import DecomposingRecordingPen
gs, cm = f.getGlyphSet(), f.getBestCmap(); xh = f['glyf'][cm[ord('e')]].yMax
def contours(ch):
    r = DecomposingRecordingPen(gs); gs[cm[ord(ch)]].draw(r); out = []
    for op, a in r.value:
        if op == 'moveTo': out.append([])
        out[-1].append((op, a))
    return out
pen = TTGlyphPen(None)
for c in contours('e')+[c for c in contours('ê') if min(q[1] for _, a in c for q in a if q) > xh*.98]:
    for op, a in c: getattr(pen, op)(*a)
gn = cm[ord('ê')]; f['glyf'][gn] = pen.glyph(); g = f['glyf'][gn]; g.recalcBounds(f['glyf'])
f['hmtx'][gn] = (f['hmtx'][cm[ord('e')]][0], g.xMin)
for r in f['name'].names:
    if r.nameID in (1, 3, 4, 6, 16): r.string = 'BVHCVietTay'
finish(f, 'playwrite')
