"""Tong hop nhac nen (lap lien mach) va tieng dong, khong dung mau am co san."""
import subprocess, numpy as np
SR = 32000; rng = np.random.default_rng(7)
def f(m): return 440*2**((m-69)/12)
def pluck(m, d=1.6, g=.5):  # ukulele, Karplus-Strong
    n = int(SR*d); p = int(SR/f(m)); b = rng.uniform(-1, 1, p); b = np.convolve(np.r_[b, b], np.ones(4)/4, 'same')[:p]; o = np.empty(n)
    for i in range(0, n, p):
        k = min(p, n-i); o[i:i+k] = b[:k]; b = .4965*(b+np.roll(b, 1))
    return o*g*np.exp(-np.arange(n)/SR*1.6)
def bar(m, d=1.2, g=.4, bright=.25):  # marimba, chuong
    t = np.arange(int(SR*d))/SR; w = 2*np.pi*f(m)*t
    return g*np.minimum(t*400, 1)*(np.sin(w)*np.exp(-t*5)+bright*np.sin(3.93*w)*np.exp(-t*14))
def out(x, name, br, peak):
    x = x/np.abs(x).max()*peak
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', br, '-map_metadata', '-1', f'public/audio/{name}.mp3'], input=x.astype('f4').tobytes(), check=True)
def music():
    beat = 60/80; bars = 25-1; L = int(SR*beat*4*bars); x = np.zeros(L)  # 24 o nhip, 72 giay
    def add(s, at):
        i = int(at*SR); idx = (i+np.arange(len(s))) % L; np.add.at(x, idx, s)  # duoi am quay ve dau nen lap khong hut
    C = {'C': [60, 64, 67, 72], 'Am': [57, 64, 69, 72], 'F': [57, 65, 69, 72], 'G': [59, 62, 67, 74], 'Em': [59, 64, 67, 71]}
    prog = ['C', 'Am', 'F', 'G', 'C', 'Em', 'F', 'G', 'F', 'G', 'C', 'Am', 'F', 'G', 'C', 'C']*2
    A = [[(0, 76), (1, 79), (2, 76)], [(0, 72), (1.5, 74), (2, 76)], [(0, 77), (1, 76), (2, 72)], [(0, 74), (2, 71)], [(0, 76), (1, 79), (2, 84)], [(0, 83), (1, 79), (2, 76)], [(0, 77), (1, 81), (2, 79)], [(0, 74), (1, 76), (2, 74)]]
    B = [[(0, 81), (1, 77), (2, 81)], [(0, 79), (1, 74), (2, 79)], [(0, 76), (1, 72), (2, 76)], [(0, 72), (2, 76)], [(0, 77), (1.5, 76), (2, 74)], [(0, 74), (1, 71), (2, 74)], [(0, 72), (1, 76), (2, 79)], [(0, 72)]]
    for b in range(bars):
        t0 = b*4*beat; ch = C[prog[b % 16]]
        for k, i in enumerate([0, 2, 1, 3, 2, 1, 3, 2]): add(pluck(ch[i], g=.3 if k else .4), t0+k*beat/2+rng.uniform(0, .008))
        add(bar(ch[0]-12, 1.6, .38, .05), t0); add(bar(ch[0]-5, 1.4, .24, .05), t0+2*beat)
        tune = (A+B+A)[b]
        for p, n in tune: add(bar(n, 1.4, .34), t0+p*beat)
        if b >= 16: add(bar(tune[0][1]+12, 1.8, .08, .5), t0+tune[0][0]*beat)
        for k in range(4): s = rng.uniform(-1, 1, 1400)*np.exp(-np.arange(1400)/260)*.018; add(np.diff(s, prepend=0), t0+(k+.5)*beat)
    out(x, 'nhac-nen', '96k', .7)
def seq(ns, gap, **k):
    x = np.zeros(int(SR*(len(ns)*gap+1.1)))
    for i, n in enumerate(ns): s = bar(n, 1, **k); a = int(i*gap*SR); x[a:a+len(s)] += s
    return x
music()
out(bar(84, .25, .5, .4), 'fx/cham', '64k', .6)
out(seq([64, 60], .13, bright=.05)[:int(SR*.6)], 'fx/sai', '64k', .5)
out(seq([72, 76, 79, 84, 88], .09), 'fx/khen', '64k', .75)
t = np.arange(int(SR*2.6))/SR; w = sum(np.sin(2*np.pi*q*t) for q in (466, 587, 698))*(((t < .3) | ((t > .42) & (t < 1.0))).astype(float)); w = np.convolve(w, np.ones(200)/200, 'same')*3
puff = rng.uniform(-1, 1, len(t))*np.exp(-((t*(3+t*1.6)) % 1)*6)*(t > 1)*.5; out(w+np.convolve(puff, np.ones(6)/6, 'same')*2, 'fx/tau', '64k', .55)
