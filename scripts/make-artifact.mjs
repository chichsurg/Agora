// Transforme le build mono-fichier en page complète, publiable comme aperçu privé (Claude Artifact).
// Les images de public/assets/ sont publiées à côté, sous le même chemin.
import { readFileSync, writeFileSync } from 'node:fs'

const html = readFileSync('dist-artifact/index.html', 'utf8')
const grab = (re) => [...html.matchAll(re)].map((m) => m[0]).join('\n')
const out = [
  '<!DOCTYPE html>', '<html lang="fr">', '<head>', '<meta charset="UTF-8">',
  '<title>AGORA</title>',
  '<meta name="claude:search" content="AGORA, prototype de plateforme citoyenne : actualité et dossiers sourcés, débats, consultations pour, contre ou blanc, résultats, carte des territoires et présentation du projet 6ème République. Données de participation fictives. Application web en français, style éditorial ivoire et indigo.">',
  '<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">',
  '<meta name="claude:viewport-fit-sides" content="cover">',
  grab(/<style[\s\S]*?<\/style>/g),
  '</head>', '<body>', '<div id="root"></div>',
  grab(/<script[\s\S]*?<\/script>/g),
  '</body>', '</html>',
].join('\n')
writeFileSync('dist-artifact/agora.html', out)
console.log(`dist-artifact/agora.html : ${(out.length / 1024).toFixed(0)} Ko`)
