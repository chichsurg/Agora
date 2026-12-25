"""Exporte les modèles de la page #kit en SVG autonomes et en JPEG dans docs/social/.
Le site compilé doit être servi (npx vite preview --port 4173)."""
import base64, re
from pathlib import Path
from playwright.sync_api import sync_playwright

NAMES = {'c': 'carrousel', 'r': 'reel', 's': 'modele'}
OUT = Path('docs/social'); OUT.mkdir(parents=True, exist_ok=True)
data_uri = lambda m: 'href="data:image/jpeg;base64,' + base64.b64encode(Path('public/assets/' + m.group(1)).read_bytes()).decode() + '"'
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': 1440, 'height': 1000})
    c.add_init_script("localStorage.setItem('agora.preferences.v1','{\"status\":\"passe\"}')")
    p = c.new_page(); p.goto('http://localhost:4173/#kit'); p.wait_for_timeout(800)
    posts = p.evaluate("""()=>[...document.querySelectorAll('svg[data-post^="v-"]')].map(s=>{const c=s.cloneNode(true);c.removeAttribute('class');return [s.dataset.post.slice(2),new XMLSerializer().serializeToString(c)]})""")
    for i, x in posts:
        x = re.sub(r'href="\./assets/([^"]+)"', data_uri, x); f = OUT / f'{NAMES[i[0]]}-{i[1:]}'
        f.with_suffix('.svg').write_text(x)
        p.set_viewport_size({'width': 1080, 'height': 1350 if '0 0 1080 1350' in x else 1920})
        p.evaluate("x=>{const d=document.createElement('div');d.id='X';d.style.cssText='position:fixed;inset:0;z-index:999';d.innerHTML=x;document.body.append(d);d.firstChild.style.width='1080px'}", x)
        p.wait_for_timeout(150); p.screenshot(path=str(f.with_suffix('.jpg')), type='jpeg', quality=80); p.evaluate("document.getElementById('X').remove()")
    print(len(posts), 'modèles'); b.close()
