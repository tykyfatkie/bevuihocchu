"""Tao 418 tep giong may tam bang edge-tts. Chay lai thi chi lam cac tep con thieu.

Gop 8 cau vao mot yeu cau roi cat theo moc thoi gian cua tung cau, vi goi tung cau hay bi dich vu ngat.
"""
import asyncio, json, os, re, subprocess
import numpy as np
import edge_tts
VOICE, RATE, SR = 'vi-VN-HoaiMyNeural', '-15%', 24000
J = lambda n: json.load(open(f'src/data/{n}.json', encoding='utf8'))
def lines():
    sp, L, W = J('speech'), J('letters'), J('words'); out = {}
    snd = {l['id']: l['sound'] for l in L['letters']}
    for i, s in snd.items():
        for k, t in sp['letter'].items(): out[f'{i}/{k}'] = t.replace('{s}', s).replace('{S}', s[0].upper()+s[1:])
    for k, w in W.items(): out[f'tu/{k}'] = w['text']
    for b in L['lessons']:
        n = [f'chữ {snd[x]}' for x in b['letters']]
        out[f"bai/{b['id']}"] = sp['bai'].replace('{list}', ', '.join(n[:-1])+' và '+n[-1])
    for g in ('net', 'chung'):
        for k, t in sp[g].items(): out[f'{g}/{k}'] = t
    return out
def pcm(mp3):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', '-', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], input=mp3, capture_output=True, check=True)
    return np.frombuffer(r.stdout, 'f4')
def finish(x, dst):
    """Cat khoang lang hai dau, can do to, nen MP3 64 kbps"""
    n = 240; e = np.sqrt((x[:len(x)//n*n].reshape(-1, n)**2).mean(1))
    on = np.nonzero(e > max(e.max()*.02, 1e-4))[0]
    x = x[max(0, on[0]*n-n):min(len(x), (on[-1]+1)*n+n*8)]; e = e[on[0]:on[-1]+1]
    x = np.tanh(x*.14/np.sqrt((e[e > e.max()*.15]**2).mean()))
    x[:n] *= np.linspace(0, 1, n); x[-n*4:] *= np.linspace(1, 0, n*4)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', dst], input=x.astype('f4').tobytes(), check=True)
word = lambda t: re.sub(r'\W', '', t).lower()
async def batch(items):
    text = '\n'.join(t if t[-1] in '.!?' else t+'.' for _, t in items); mp3 = b''; marks = []
    async for c in edge_tts.Communicate(text, VOICE, rate=RATE, boundary='SentenceBoundary').stream():
        if c['type'] == 'audio': mp3 += c['data']
        else: marks.append((c['offset']/1e7, (c['offset']+c['duration'])/1e7, word(c['text'])))
    x = pcm(mp3); cuts = []
    for k, t in items:  # mot cau co the gom nhieu moc
        got = ''; a = marks[0][0]
        while got != word(t):
            m = marks.pop(0); got += m[2]; b = m[1]
            assert word(t).startswith(got), (t, got)
        cuts.append((k, x[max(0, int((a-.04)*SR)):int(b*SR)]))
    assert not marks
    for k, c in cuts: finish(c, f'public/audio/vi/{k}.mp3')
async def main():
    A = lines(); assert len(A) == 418, len(A)
    todo = [(k, t) for k, t in A.items() if not os.path.exists(f'public/audio/vi/{k}.mp3')]
    groups = [todo[i:i+8] for i in range(0, len(todo), 8)]; sem = asyncio.Semaphore(1)
    async def one(i, g):
        async with sem:
            for a in range(8):
                try: await asyncio.wait_for(batch(g), 180); print('nhom', i+1, '/', len(groups), flush=True); return
                except Exception as ex: print('thu lai', i+1, type(ex).__name__, str(ex)[:90], flush=True); await asyncio.sleep(2)
    await asyncio.gather(*(one(i, g) for i, g in enumerate(groups)))
    print('con thieu', sum(not os.path.exists(f'public/audio/vi/{k}.mp3') for k in A))
asyncio.run(main())
