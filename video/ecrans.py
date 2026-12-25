"""Capture les vrais écrans d'AGORA utilisés dans la vidéo (site compilé servi sur le port 4173)."""
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, reduced_motion='reduce', color_scheme='light')
    c.add_init_script("localStorage.setItem('agora.preferences.v1','{\"status\":\"passe\"}')"); p = c.new_page()
    def go(r): p.goto('http://localhost:4173/#' + r); p.reload(); p.wait_for_timeout(500); p.evaluate("document.querySelectorAll('.reveal,[data-chart]').forEach(e=>e.setAttribute('data-in',''))")
    def shot(n): p.wait_for_timeout(500); p.screenshot(path=f'video/ecrans/{n}.jpg', type='jpeg', quality=90)
    go('accueil'); shot('accueil')
    go('dossier-mix-electrique'); p.evaluate('scrollTo(0,560)'); shot('comprendre')
    go('dossier-vote-blanc'); p.get_by_role('tab', name='Arguments').click(); p.get_by_text('Proposition examinée').evaluate("e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-110)"); shot('comparer')
    go('debat-tirage-au-sort'); p.evaluate('scrollTo(0,330)'); shot('debattre')
    go('consultation-ric'); p.get_by_role('button', name='Lire les arguments').click(); p.get_by_role('button', name='Donner mon avis').click(); shot('participer')
    b.close()
