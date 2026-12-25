// Produit docs/BIBLE-6EME-REPUBLIQUE.md à partir de src/data/projet.ts (source unique).
import { writeFileSync } from 'node:fs'
import { VISION, charter, comparison, decisions, lawPath, pillars, roadmap } from '../src/data/projet.ts'
const L = { validee: 'Règles validées du projet', hypothese: 'Hypothèses de travail', ouverte: 'Questions à arbitrer' }
const out = ['# Bible du projet 6ÈME RÉPUBLIQUE', '', '> Fichier généré par `npm run docs:bible`. Modifier `src/data/projet.ts`, pas ce fichier.', '>', "> Ces règles décrivent un modèle à l'étude, pas le droit français en vigueur.", '', `**Principe.** ${VISION.principle}`, '', VISION.intro, '', VISION.agora, '', '## Cinq piliers', '']
for (const p of pillars) out.push(`### ${p.num}. ${p.title}`, '', p.summary, '', 'Questions à instruire :', ...p.questions.map((q) => `- ${q}`), '', `Avis à solliciter : ${p.expertise.join(' ; ')}.`, '')
out.push('## Registre des décisions', '')
for (const s of ['validee', 'hypothese', 'ouverte']) {
  out.push(`### ${L[s]}`, '')
  for (const d of decisions.filter((x) => x.status === s)) { out.push(`- **${d.id}. ${d.title}** ${d.text}`); for (const o of d.options ?? []) out.push(`  - *${o.label}* : en faveur, ${o.pro} En défaveur, ${o.con}`) }
  out.push('')
}
out.push("## Parcours d'une loi", '', ...lawPath.map((l, i) => `${i + 1}. **${l.title}** (${l.actor}) : ${l.text} [${l.refs.join(', ')}]`), '', '## Droit actuel et projet', '', '| Sujet | Ve République | Projet | Difficulté |', '| --- | --- | --- | --- |', ...comparison.map((c) => `| ${c.topic} | ${c.current} | ${c.project} | ${c.tension} |`), '', '## Étapes', '', ...roadmap.map((r) => `- **${r.title}** (${{ fait: 'fait', 'en-cours': 'en cours', 'a-venir': 'à venir' }[r.state]}) : ${r.text}`), '', '## Charte', '', ...charter.map((c) => `- **${c.title}.** ${c.text}`), '')
writeFileSync('docs/BIBLE-6EME-REPUBLIQUE.md', out.join('\n'))
console.log('docs/BIBLE-6EME-REPUBLIQUE.md')
