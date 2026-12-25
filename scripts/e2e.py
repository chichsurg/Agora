"""Parcours de bout en bout, accessibilité (axe-core) et débordements, sur le site compilé.
Usage : npm run build && npx vite preview --port 4173 &  puis  python3 scripts/e2e.py [adresse]
Nécessite Playwright pour Python et Chromium."""
import json, sys
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:4173/'
AXE = Path('node_modules/axe-core/axe.min.js').read_text()
ROUTES = ['accueil', 'actualite', 'article-budget-2027', 'article-argent-public', 'dossiers', 'dossier-participation-citoyenne', 'dossier-mix-electrique', 'debats', 'debat-tirage-au-sort', 'consultations', 'consultation-ric', 'propositions', 'proposer', 'resultats', 'carte', 'projet', 'pilier-regalien', 'sources', 'graphiques', 'kit', 'notifications', 'profil', 'regles', 'plus', 'recherche', 'admin', 'bienvenue']
results = []

def step(name):
    def deco(fn):
        def run(*a):
            try: fn(*a); results.append((name, True, ''))
            except Exception as e: results.append((name, False, str(e).split('\n')[0][:300]))
        return run
    return deco

def fresh(b, skip=True, **kw):
    c = b.new_context(locale='fr-FR', **{'reduced_motion': 'reduce', 'viewport': {'width': 390, 'height': 844}, **kw})
    if skip: c.add_init_script("if(!localStorage.getItem('agora.preferences.v1'))localStorage.setItem('agora.preferences.v1','{\"status\":\"passe\"}')")
    p = c.new_page(); p.set_default_timeout(5000); return p
def go(p, r): p.goto(BASE + '#' + r); p.wait_for_timeout(150)
btn = lambda p, n, **k: p.get_by_role('button', name=n, **k)
lnk = lambda p, n, **k: p.get_by_role('link', name=n, **k)

@step('Questionnaire : cinq questions, avance au toucher, récapitulatif, rien avant validation, écran final')
def onboarding(b):
    p = fresh(b, skip=False); p.goto(BASE); btn(p, 'Commencer').click()
    p.get_by_text('Santé', exact=True).click(); expect(p.get_by_text('dès maintenant : 1 dossier')).to_be_visible(); btn(p, 'Continuer').click()
    p.locator('#bv-dep').fill('toulou'); btn(p, 'Haute-Garonne').click(); btn(p, 'Continuer').click()
    p.get_by_text('Une fois par semaine').click(); expect(p.locator('h1')).to_contain_text('rappels')
    btn(p, 'Continuer').click(); btn(p, 'Continuer').click(); expect(p.get_by_text('Haute-Garonne (31)')).to_be_visible()
    assert 'sante' not in (p.evaluate("localStorage.getItem('agora.preferences.v1')") or '')
    btn(p, 'Modifier : Rythme').click(); p.get_by_text('Une fois par mois').click(); expect(p.locator('h1')).to_contain_text('Vérifiez')
    btn(p, 'Enregistrer mes préférences').click(); expect(p.locator('h1')).to_contain_text('est prêt'); expect(p.get_by_text("L’accès aux soins")).to_be_visible()
    btn(p, 'Entrer dans AGORA').click(); expect(p.locator('h1')).to_contain_text('Des citoyens.')
    d = json.loads(p.evaluate("localStorage.getItem('agora.preferences.v1')")); assert (d['territory'], d['frequency']) == ('31', 'mensuelle')
    go(p, 'notifications'); expect(p.get_by_text('2 initiatives dans le département 31.')).to_be_visible()
    go(p, 'bienvenue'); expect(p.locator('h1')).to_have_text('Vos préférences')

@step('Questionnaire au clavier : les flèches ne font pas avancer ; « Passer » efface la réponse')
def onboarding_kb(b):
    p = fresh(b, skip=False); p.goto(BASE); btn(p, 'Commencer').press('Enter')
    for _ in range(2): btn(p, 'Continuer').press('Enter')
    p.locator('#freq-mensuelle').focus(); p.keyboard.press('Space'); p.keyboard.press('ArrowDown'); p.wait_for_timeout(600); expect(p.locator('h1')).to_contain_text('rythme')
    btn(p, 'Continuer').press('Enter'); btn(p, 'Continuer').press('Enter'); btn(p, 'Agent·e du secteur public').click(); btn(p, 'Passer', exact=True).click()
    btn(p, 'Enregistrer').click(); assert json.loads(p.evaluate("localStorage.getItem('agora.preferences.v1')"))['situation'] is None

@step('Première visite : « moins de 15 ans » non conservé')
def minor(b):
    p = fresh(b, skip=False); p.goto(BASE); btn(p, 'Commencer').click()
    for _ in range(4): btn(p, 'Continuer').click()
    btn(p, 'En études').click(); btn(p, 'Moins de 15').click(); btn(p, 'Continuer').click()
    btn(p, 'Enregistrer mes préférences').click(); d = json.loads(p.evaluate("localStorage.getItem('agora.preferences.v1')"))
    assert d['age'] is None and d['situation'] is None

@step('Mode clair, sombre, auto : bascule, persistance, conservé en quittant le questionnaire')
def theme(b):
    attr = lambda p: p.evaluate("document.documentElement.getAttribute('data-theme')")
    p = fresh(b, color_scheme='light'); go(p, 'debats'); btn(p, 'Passer en mode sombre').click(); assert attr(p) == 'dark'
    p.reload(); assert attr(p) == 'dark'; btn(p, 'Passer en mode clair').click(); assert attr(p) == 'light'
    go(p, 'plus'); p.get_by_role('radio', name='Auto').click(); assert attr(p) is None
    q = fresh(b, skip=False, color_scheme='light'); q.goto(BASE); btn(q, 'Passer en mode sombre').click(); assert attr(q) == 'dark'; btn(q, 'Quitter').click(); assert attr(q) == 'dark'

@step('« Retour » : la lecture reprend au même endroit ; un lien ouvre en haut')
def scroll(b):
    p = fresh(b); go(p, 'actualite'); p.evaluate('scrollTo(0,900)'); p.wait_for_timeout(100); p.locator('main a[href="#article-argent-public"]').click(); p.wait_for_timeout(200)
    assert p.evaluate('scrollY') == 0; p.go_back(); p.wait_for_timeout(300); y = p.evaluate('scrollY'); assert y > 700, y

@step('Animations actives : navigation rapide sans erreur ni écran bloqué')
def animated(b):
    p = fresh(b, reduced_motion='no-preference'); errs = []; p.on('pageerror', lambda e: errs.append(str(e))); p.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
    p.goto(BASE); p.wait_for_timeout(300)
    for r in ['actualite', 'debats', 'consultations', 'accueil'] * 2: p.locator(f'.tabbar a[href="#{r}"]').click(); p.wait_for_timeout(70)
    p.wait_for_timeout(700); expect(p.locator('h1')).to_contain_text('Des citoyens.'); p.locator('main a[href="#dossier-mix-electrique"]').first.click(); p.wait_for_timeout(700)
    expect(p.locator('h1')).to_have_text('Le mix électrique'); btn(p, 'Enregistrer').click(); expect(p.get_by_role('status').get_by_text('Enregistré')).to_be_visible(); assert not errs, errs

@step('Vote : aucun choix présélectionné, même taille, confirmation, résultat, persistance, retrait')
def vote(b):
    p = fresh(b); go(p, 'consultation-ric'); btn(p, 'Lire les arguments').click(); btn(p, 'Donner mon avis').click()
    assert p.locator('input[type=radio]:checked').count() == 0
    h = {round(p.locator('label.choice').nth(i).bounding_box()['height']) for i in range(3)}; assert len(h) == 1, h
    cont = p.locator('.action-bar').get_by_role('button', name='Continuer'); expect(cont).to_be_disabled()
    p.get_by_text('Blanc', exact=True).click(); cont.click()
    assert '"ric"' not in (p.evaluate("localStorage.getItem('agora.demo.v1')") or '')
    btn(p, 'Confirmer mon vote').click(); expect(p.get_by_text('Vote enregistré : Blanc')).to_be_visible(); expect(p.get_by_text('231')).to_be_visible()
    p.reload(); expect(p.get_by_text('visible de vous seul').first).to_be_visible(); btn(p, 'Retirer').click(); expect(p.get_by_text('Résultats provisoires masqués')).to_be_visible()

@step('Vote au clavier seul')
def keyboard(b):
    p = fresh(b); go(p, 'consultation-budgets-participatifs'); btn(p, 'Lire les arguments').press('Enter'); btn(p, 'Donner mon avis').press('Enter')
    p.locator('input[value=contre]').focus(); p.keyboard.press('Space'); p.locator('.action-bar').get_by_role('button', name='Continuer').press('Enter')
    btn(p, 'Confirmer mon vote').press('Enter'); expect(p.get_by_text('Vote enregistré : Contre')).to_be_visible()

@step('Consultation close : pas de bulletin, règle du blanc affichée')
def closed(b):
    p = fresh(b); go(p, 'consultation-vote-blanc-6r'); btn(p, 'Lire les arguments').click(); btn(p, 'Voir le résultat').click()
    assert p.locator('input[type=radio]').count() == 0; expect(p.get_by_text('la question doit être reformulée')).to_be_visible()

@step('Débat : refus du texte court et du lien javascript:, publication, signalement, modération, appel, rétablissement')
def debate(b):
    p = fresh(b); go(p, 'debat-tirage-au-sort'); f = p.locator('form').last
    f.locator('textarea').fill('court'); f.locator('input[type=url]').fill('javascript:alert(1)'); f.get_by_role('button', name='Publier').click()
    expect(f.get_by_text('20 caractères')).to_be_visible(); expect(f.get_by_text('pas valide')).to_be_visible()
    f.locator('textarea').fill('Un argument de test assez long pour être publié.'); f.locator('input[type=url]').fill(''); f.get_by_role('button', name='Publier').click()
    expect(p.get_by_text('Un argument de test')).to_be_visible()
    btn(p, 'Signaler').first.click(); btn(p, 'Autre').click(); go(p, 'admin'); btn(p, 'Activer le mode').click(); btn(p, "Masquer l'argument").click()
    go(p, 'debat-tirage-au-sort'); expect(p.get_by_text('Masqué par la modération')).to_be_visible(); btn(p, 'Contester').click()
    p.get_by_label('Pourquoi contestez-vous').fill('Je conteste cette décision.'); btn(p, 'Envoyer').click()
    go(p, 'admin'); btn(p, "Rétablir l'argument").click(); expect(p.get_by_text('Argument rétabli')).to_be_visible()

@step('Administration : relecture impossible sans sources vérifiées')
def review(b):
    p = fresh(b); go(p, 'admin'); btn(p, 'Activer le mode').click(); d = p.locator('details').filter(has_text='Dossier · Le vote blanc'); d.locator('summary').click()
    m = d.get_by_role('button', name='Marquer comme relu'); expect(m).to_be_disabled()
    for c in d.locator('input').all(): c.check()
    m.click(); expect(d.get_by_text('Relu (démonstration)')).to_be_visible()

@step('Proposition : formulaire vide refusé, puis création')
def proposal(b):
    p = fresh(b); go(p, 'proposer'); btn(p, 'Publier la proposition').click(); assert p.locator('[aria-invalid=true]').count() >= 4
    for i, t in {'title': 'Une proposition de test', 'problem': 'Un problème décrit en plus de trente caractères.', 'solution': 'Une solution décrite en plus de trente caractères.', 'risks': 'Un risque identifié.'}.items(): p.locator('#prop-' + i).fill(t)
    btn(p, 'Publier la proposition').click(); expect(p.locator('h1')).to_have_text('Une proposition de test')

@step('Dossier : onglets, graphique et tableau, enregistrement retrouvé dans le profil')
def dossier(b):
    p = fresh(b); go(p, 'dossier-mix-electrique'); btn(p, 'Enregistrer').click(); btn(p, 'Afficher le tableau').click(); expect(p.get_by_role('cell', name='Nucléaire')).to_be_visible()
    for t, x in [('Arguments', 'Proposition examinée'), ('Conséquences', 'Indicateurs à suivre'), ('Sources', 'Bilan électrique 2025')]: p.get_by_role('tab', name=t).click(); expect(p.get_by_text(x).first).to_be_visible()
    go(p, 'profil'); expect(lnk(p, 'Le mix électrique')).to_be_visible()

@step('Carte : recherche de commune, zoom, retour')
def carte(b):
    p = fresh(b); go(p, 'carte'); p.locator('#carte-q').fill('toulou'); btn(p, 'Toulouse').click()
    expect(p.locator('#carte-lieu')).to_have_text('Haute-Garonne (31)'); expect(p.get_by_text('Colomiers').first).to_be_visible()
    btn(p, 'Occitanie').click(); btn(p, 'France').click(); expect(p.locator('#carte-lieu')).to_have_text('France')

@step('Projet : simulateur (majorité relative, BLANC en tête) et registre filtré')
def projet(b):
    p = fresh(b); go(p, 'projet'); p.get_by_role('tab', name='Institutions').click(); expect(p.get_by_text('sans atteindre la moitié')).to_be_visible()
    p.locator('#sim-blanc').fill('100'); expect(p.get_by_text('puis un nouveau vote a lieu')).to_be_visible()
    p.get_by_role('tab', name='Registre').click(); btn(p, 'À arbitrer').click(); assert p.get_by_text('Règle validée du projet').count() == 0

@step('Kit : modification du titre visible dans le SVG, lecture du Reel')
def kit(b):
    p = fresh(b); go(p, 'kit'); p.locator('#k-title').fill('Titre modifié'); expect(p.locator('#kit-edit svg').first).to_contain_text('Titre'); btn(p, 'Lire (30').click(); expect(btn(p, 'Pause')).to_be_visible()

@step('Recherche sans accents, articles compris')
def recherche(b):
    p = fresh(b); go(p, 'recherche'); p.locator('#q').fill('presidentielle'); expect(p.get_by_text('Présidentielle 2027').first).to_be_visible()

@step('Données : préférences effacées sans toucher aux votes, puis effacement total')
def erase(b):
    p = fresh(b); go(p, 'accueil'); p.evaluate("localStorage.setItem('agora.demo.v1',JSON.stringify({v:1,votes:{ric:{choice:'pour',at:'2026-12-01'}}}));localStorage.setItem('agora.preferences.v1',JSON.stringify({status:'termine',themes:['sante']}))")
    go(p, 'profil'); p.reload(); btn(p, 'Effacer mes préférences').click(); btn(p, 'Oui, effacer mes préférences').click(); expect(p.get_by_text('Votre vote : Pour')).to_be_visible()
    btn(p, 'Effacer mes données').click(); btn(p, 'Oui, tout effacer').click(); expect(p.get_by_text("Vous n'avez encore participé")).to_be_visible()

@step('Hors ligne après une première visite')
def offline(b):
    p = fresh(b); p.goto(BASE); p.wait_for_function('navigator.serviceWorker && navigator.serviceWorker.ready.then(()=>true)'); p.reload(); p.wait_for_timeout(600)
    p.context.set_offline(True); p.reload(); expect(p.locator('h1')).to_contain_text('Des citoyens.')

def audit(b):
    for w, h in [(390, 844), (768, 1024), (1440, 900)]:
        for dark in ([False, True] if w != 768 else [False]):
            p = fresh(b, viewport={'width': w, 'height': h}, color_scheme='dark' if dark else 'light'); errs = []
            p.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None); p.on('pageerror', lambda e: errs.append(str(e)))
            bad = []
            for r in ROUTES:
                go(p, r); p.evaluate("document.querySelectorAll('.reveal,[data-chart]').forEach(e=>e.setAttribute('data-in',''))")
                if p.evaluate('document.documentElement.scrollWidth>innerWidth'): bad.append(f'{r}: déborde')
                if p.locator('h1').count() != 1: bad.append(f'{r}: {p.locator("h1").count()} h1')
                p.evaluate(AXE)
                v = p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21aa']}).then(r=>r.violations.map(v=>v.id+' x'+v.nodes.length+' '+v.nodes[0].target+' '+(v.nodes[0].any[0]?.message||'').slice(0,140)))")
                bad += [f'{r}: {x}' for x in v]
            bad += errs
            results.append((f'{len(ROUTES)} écrans, {w} px, {"sombre" if dark else "clair"} : axe AA, débordement, console', not bad, '\n    '.join(sorted(set(bad))[:25])))

with sync_playwright() as pw:
    b = pw.chromium.launch()
    for f in [onboarding, onboarding_kb, minor, theme, scroll, animated, vote, keyboard, closed, debate, review, proposal, dossier, carte, projet, kit, recherche, erase, offline]: f(b)
    audit(b); b.close()
for n, ok, d in results: print('OK   ' if ok else 'ÉCHEC', n, ('\n    ' + d) if d else '')
print(f'{sum(o for _, o, _ in results)}/{len(results)} réussis'); sys.exit(0 if all(o for _, o, _ in results) else 1)
