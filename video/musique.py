"""Musique et effets de la vidéo, synthétisés (aucun échantillon, aucun droit à payer). 96 battements par minute : une mesure = 2,5 s."""
import os, subprocess
import numpy as np
from pathlib import Path
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile
OUT = Path(os.environ.get('SORTIE', '/tmp/film')); OUT.mkdir(exist_ok=True)
R, D = 48000, 60; N = R * D; rng = np.random.default_rng(6)
dry, wet = np.zeros((2, N + 5 * R)), np.zeros((2, N + 5 * R))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def put(bus, x, t, g=1, pan=0):
    i = int(t * R); a = (pan + 1) * np.pi / 4; bus[0, i:i + len(x)] += x * g * np.cos(a) * 1.41; bus[1, i:i + len(x)] += x * g * np.sin(a) * 1.41
filt = lambda x, f, k='low', o=2: sosfilt(butter(o, f, k, fs=R, output='sos'), x)
def pad(m, d, bright):
    t = np.arange(int(d * R)) / R; x = sum(np.sin(2 * np.pi * hz(m) * h * (1 + c) * t + rng.random() * 6) / h ** 1.5 for h in range(1, 7) for c in (-.0016, .0013))
    return filt(x, bright) * np.minimum(1, t / .9) * np.minimum(1, (d - t) / 1.1)
def pluck(m, d=2.2):
    t = np.arange(int(d * R)) / R; x = sum(np.sin(2 * np.pi * hz(m) * h * t) * np.exp(-t * (2.2 + 1.7 * h)) / h ** 1.25 for h in range(1, 7))
    return x * np.minimum(1, t / .004)
def kick():
    t = np.arange(int(.35 * R)) / R; return np.sin(2 * np.pi * (46 * t + 5.5 * (1 - np.exp(-t * 28)))) * np.exp(-t * 11)
def hat(d=.05): return filt(rng.standard_normal(int(d * 4 * R)), 7500, 'high') * np.exp(-np.arange(int(d * 4 * R)) / R / d * 1.6)
def whoosh(d=1.0):
    n = int(d * R); x = rng.standard_normal(n); k = np.linspace(0, 1, n); lo, hi = filt(x, 500), filt(filt(x, 5000), 700, 'high')
    return (lo * (1 - k) * 2 + hi * k) * np.sin(np.pi * k ** 1.4) ** 2
CH = [[50, 57, 62, 66, 69], [47, 54, 62, 66, 69], [43, 55, 59, 62, 69], [45, 57, 61, 64, 71]]
ARP = [0, 2, 3, 4, 3, 2, 4, 1]
for b in range(24):
    t = b * 2.5; c = CH[b % 4]; night = b < 2 or 11 <= b < 15
    for i, m in enumerate(c): put(wet, pad(m + (12 if i > 1 else 0), 3.4, 900 if night else 1900), t, .028, (i - 2) * .35)
    if b >= 2: put(dry, filt(pad(c[0] - 12, 2.7, 260), 200), t, .11)
    if 2 <= b < 21 or b == 21:
        for k in range(8):
            if b < 4 and k % 2: continue
            put(wet if b < 4 else dry, pluck(c[ARP[(k + b) % 8]] + 12), t + k * .3125, .075 if k % 4 else .1, (-1) ** k * .3)
            put(wet, pluck(c[ARP[(k + b) % 8]] + 12), t + k * .3125, .035)
    if 4 <= b < 21:
        for k in range(4): put(dry, kick(), t + k * .625, .2 if b < 7 else .27)
    if 7 <= b < 21:
        for k in range(8): put(dry, hat(), t + k * .3125, .012 if k % 2 == 0 else .024, .3)
for t in (4.55, 9.7, 27.3, 37.3, 47.3, 52.2): put(wet, whoosh(1.1), t, .075)
for t, m in [(3.6, 81), (18.4, 74), (20.4, 78), (22.4, 81), (24.8, 86), (32.2, 86), (35.75, 74), (38, 81)]: put(wet, pluck(m, 3), t, .13)
for n in range(7):
    for i in range(3): put(dry, hat(.02), 29.6 + n * .36 + i * .09, .05, i - 1)
for i in range(4): put(wet, pluck([78, 81, 83, 86][i], 1.5), 49.02 + i * .24, .08, (-1) ** i * .4)
for m in (38, 50, 57, 62, 66, 69, 74, 81): put(wet, pluck(m, 5) if m > 45 else pad(m, 5, 400), 55, .1)
ir = rng.standard_normal((2, int(2.6 * R))) * np.exp(-np.arange(int(2.6 * R)) / R * 2.7); ir = np.stack([filt(x, 4200) for x in ir]); ir /= np.sqrt((ir ** 2).sum(1, keepdims=True))
mix = dry + wet * .75 + np.stack([fftconvolve(w, r)[:w.size] for w, r in zip(wet + dry * .12, ir)]) * .55
mix = mix[:, :N]; k = np.arange(N) / R; mix *= np.minimum(1, k / .4) * np.clip((60 - k) / 2.2, 0, 1)
mix = np.tanh(mix / np.abs(mix).max() * 1.5) * .8
wavfile.write(OUT / 'brut.wav', R, (mix.T * 32767).astype(np.int16))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(OUT / 'brut.wav'), '-af', 'loudnorm=I=-16:TP=-1.5:LRA=9', '-ar', '48000', str(OUT / 'musique.wav')], check=True)
print('musique.wav')
