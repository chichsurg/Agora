"""Filme video/index.html image par image. Usage :
  python3 video/rendu.py images 1.2 4 8 ...   images de contrôle
  python3 video/rendu.py film                 60 s, 30 i/s, 1080×1920 (musique : python3 video/musique.py d'abord)"""
import subprocess, sys, os
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT = Path(__file__).resolve().parent; OUT = Path(os.environ.get('SORTIE', '/tmp/film')); OUT.mkdir(exist_ok=True)
FPS, DUR = 30, 60
def page(pw):
    b = pw.chromium.launch(args=['--allow-file-access-from-files']); p = b.new_page(viewport={'width': 1080, 'height': 1920})
    p.goto((ROOT / 'index.html').as_uri()); p.evaluate('ready'); return b, p
def part(a, z, name):
    tmp = OUT / f'_{name}.mp4'
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', str(FPS), '-i', '-', '-vf', 'scale=in_range=pc:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', str(tmp)], stdin=subprocess.PIPE)
    with sync_playwright() as pw:
        b, p = page(pw)
        for n in range(a, z): p.evaluate('t=>seek(t)', n / FPS); ff.stdin.write(p.screenshot(type='jpeg', quality=92))
        b.close()
    ff.stdin.close()
    if ff.wait() == 0: tmp.rename(OUT / f'{name}.mp4')
if sys.argv[1] == 'images':
    with sync_playwright() as pw:
        b, p = page(pw)
        for t in sys.argv[2:]: p.evaluate('t=>seek(t)', float(t)); p.screenshot(path=str(OUT / f'i{float(t):05.2f}.jpg'), type='jpeg', quality=90)
        b.close()
elif sys.argv[1] == 'part': part(int(sys.argv[2]), int(sys.argv[3]), sys.argv[4])
else:
    # Un fichier par groupe de scènes : après une retouche, « film 3 » ne refait que le troisième.
    cuts = [0, 10, 17.5, 27.5, 37.5, 47.5, DUR]; todo = [int(x) for x in sys.argv[2:]] or range(1, len(cuts))
    from concurrent.futures import ThreadPoolExecutor
    run = lambda k: subprocess.run([sys.executable, __file__, 'part', str(int(cuts[k - 1] * FPS)), str(int(cuts[k] * FPS)), f's{k}'], check=True)
    with ThreadPoolExecutor(2) as ex: list(ex.map(run, todo))
    (OUT / 'l.txt').write_text(''.join(f"file '{OUT}/s{k}.mp4'\n" for k in range(1, len(cuts))))
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(OUT / 'l.txt'), '-c', 'copy', str(OUT / 'muet.mp4')], check=True)
    if (OUT / 'musique.wav').exists():
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(OUT / 'muet.mp4'), '-i', str(OUT / 'musique.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', str(OUT / '6R-AGORA-presentation.mp4')], check=True)
