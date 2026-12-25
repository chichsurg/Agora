"""Couverture du post, 1080×1920 : python3 video/couverture.py [sortie.jpg]"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--allow-file-access-from-files']); p = b.new_page(viewport={'width': 1080, 'height': 1920})
    p.goto((Path(__file__).resolve().parent / 'couverture.html').as_uri()); p.wait_for_function('window.info'); p.wait_for_timeout(200)
    print(p.evaluate('info')); p.screenshot(path=sys.argv[1] if len(sys.argv) > 1 else '/tmp/film/6R-AGORA-couverture.jpg', type='jpeg', quality=95); b.close()
