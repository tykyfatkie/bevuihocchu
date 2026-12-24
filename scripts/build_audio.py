"""Tao 418 tep giong may tam. Chay lai thi chi lam cac tep con thieu (them --lam-lai de cat va can lai tat ca)."""
import asyncio, json, os, subprocess, sys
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
def finish(raw, dst):
    pcm = subprocess.run(['ffmpeg', '-v', 'error', '-i', raw, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(pcm, 'f4').copy(); n = 240; e = np.sqrt((x[:len(x)//n*n].reshape(-1, n)**2).mean(1))
    on = np.nonzero(e > max(e.max()*.02, 1e-4))[0]
    x = x[max(0, on[0]*n-n):min(len(x), (on[-1]+1)*n+n*8)]; loud = np.sqrt((e[e > e.max()*.15]**2).mean())
    x = np.tanh(x*(.14/loud)*1.02); f = min(n, len(x)); x[:f] *= np.linspace(0, 1, f); x[-f*4:] *= np.linspace(1, 0, len(x[-f*4:]))
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '64k', '-map_metadata', '-1', dst], input=x.astype('f4').tobytes(), check=True)
async def main():
    A = lines(); assert len(A) == 418, len(A); redo = '--lam-lai' in sys.argv; sem = asyncio.Semaphore(2); fail = []; done = 0
    async def one(k, t):
        nonlocal done
        raw, dst = f'.cache/tts/{k}.mp3', f'public/audio/vi/{k}.mp3'; os.makedirs(os.path.dirname(raw), exist_ok=True)
        async with sem:
            for a in range(1):  # dich vu hay ngat; moi luot thu mot lan, chay lai de lam tiep
                if os.path.exists(raw) and os.path.getsize(raw) > 1000: break
                try:
                    await asyncio.wait_for(edge_tts.Communicate(t, VOICE, rate=RATE).save(raw+'.tmp'), 30); os.replace(raw+'.tmp', raw); await asyncio.sleep(.6)
                except Exception as ex:
                    if a == 0: fail.append(k); await asyncio.sleep(1.5); return
                    continue
            if redo or not os.path.exists(dst): await asyncio.to_thread(finish, raw, dst)
            done += 1
            if done % 60 == 0: print(done, flush=True)
    await asyncio.gather(*(one(k, t) for k, t in sorted(A.items(), key=lambda x: (x[0].split('/')[0] not in ('chung', 'net', 'tu', 'l', 'm', 'bai'))))); print('xong', done, 'hong', len(fail))
asyncio.run(main())
