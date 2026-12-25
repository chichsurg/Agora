import { photos } from '../data/media'
import { PageHeader } from '../ui/kit'

const RULES: { title: string; items: string[] }[] = [
  {
    title: 'Ce prototype',
    items: [
      'Les votes, les participants, les arguments et les propositions affichés au départ sont fictifs. Ils servent à montrer le fonctionnement.',
      "Il n'y a ni serveur ni compte : ce que vous saisissez reste dans votre navigateur et n'est vu par personne d'autre.",
      'Les dossiers et les articles ont été rédigés avec assistance IA à partir de sources publiques. Ils attendent une relecture humaine.',
    ],
  },
  {
    title: 'Pluralisme',
    items: [
      "AGORA ne défend aucune conclusion politique. Chaque sujet présente des arguments favorables et défavorables.",
      "AGORA est liée intellectuellement au laboratoire 6ÈME RÉPUBLIQUE, mais reste un projet distinct.",
      "Aucune source, citation, statistique ou analyse d'expert n'est inventée. Une information non vérifiée est signalée comme telle.",
    ],
  },
  {
    title: 'Consultations et comptage',
    items: [
      "Une consultation AGORA est indicative. Ce n'est pas un scrutin officiel et elle n'entraîne aucune décision publique.",
      'Trois choix : pour, contre, blanc. Le vote blanc est une participation, distincte de l’abstention.',
      'Les pourcentages sont calculés sur toutes les participations, votes blancs compris. L’abstention n’est ni comptée ni estimée.',
      'Les participants sont volontaires : les résultats ne sont pas représentatifs de la population.',
      "Sans vérification d'identité, AGORA ne peut pas garantir un vote par personne. Un vrai scrutin exigerait une architecture, des audits et un cadre juridique spécifiques.",
      'La reformulation lorsque le vote blanc arrive en tête est une règle validée du projet 6ÈME RÉPUBLIQUE. Sur AGORA, elle ne s’applique qu’aux consultations portant sur le modèle 6ÈME RÉPUBLIQUE.',
    ],
  },
  {
    title: 'Débats et modération',
    items: [
      'On critique les idées, pas les personnes. Injures, attaques personnelles, publicité et hors-sujet peuvent être masqués.',
      "Un signalement est examiné par un modérateur. Il ne masque rien automatiquement.",
      'Toute décision de modération affiche son motif et peut être contestée.',
      "Le nombre de soutiens d'un argument mesure l'adhésion, pas l'exactitude.",
      'Les opérations de modération sont inscrites dans un journal.',
    ],
  },
  {
    title: 'Vos données',
    items: [
      'La lecture est libre, sans compte.',
      'Vos votes relèvent de vos opinions politiques : ils ne sont jamais affichés publiquement.',
      'Vous pouvez consulter, copier et effacer vos données depuis votre profil.',
      'Le questionnaire de bienvenue est facultatif. Vos thèmes composent l’espace « Pour vous » ; vos votes ne servent jamais à vous recommander un contenu.',
      'Vos préférences sont enregistrées à part de vos votes. En dessous de 15 ans, ni l’âge ni la situation ne sont conservés.',
      'AGORA n’envoie aucune notification : les rappels s’affichent dans l’application, et le rythme choisi règle seulement le nombre de consultations mises en avant.',
      "Aucun justificatif d'identité n'est demandé, et aucun contenu n'est envoyé à un service d'IA.",
    ],
  },
]

export function Regles() {
  return (
    <>
      <PageHeader eyebrow="Transparence" title="Règles d'AGORA" intro="Comment fonctionnent les consultations, la modération et la gestion de vos données." />
      <div className="flex justify-center rounded-3xl border border-line bg-surface px-6 py-8">
        <img src={`${import.meta.env.BASE_URL}assets/brand/agora-logo-clair.png`} alt="AGORA — La place publique, réinventée." width={952} height={696} className="theme-light h-auto w-56" />
        <img src={`${import.meta.env.BASE_URL}assets/brand/agora-logo-sombre.png`} alt="AGORA — La place publique, réinventée." width={952} height={696} className="theme-dark h-auto w-56" />
      </div>
      {RULES.map((r) => (
        <section key={r.title} className="flex flex-col gap-2">
          <h2 className="text-lg font-bold text-ink">{r.title}</h2>
          <ul className="flex max-w-[68ch] list-disc flex-col gap-1.5 pl-5 text-[0.97rem] text-ink2">
            {r.items.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </section>
      ))}
      <section className="flex flex-col gap-2">
        <h2 className="text-lg font-bold text-ink">Crédits des images</h2>
        <p className="max-w-[68ch] text-[0.97rem] text-ink2">Les images illustrent les sujets sans les documenter. Les photographies viennent de Wikimedia Commons et ont été recadrées.</p>
        <ul className="flex max-w-[68ch] list-disc flex-col gap-1.5 pl-5 text-[0.97rem] text-ink2">
          {Object.values(photos).map((p) => p.kind === 'photo' && (
            <li key={p.file}><a href={p.source} target="_blank" rel="noopener noreferrer" className="font-semibold text-accentink underline">{p.subject}</a>, {p.author}, <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">{p.license}</a>.</li>
          ))}
          <li>Les autres visuels sont des images de synthèse issues des planches d'identité du projet. Les lieux et les personnes représentés n'existent pas.</li>
          <li>Contours de la carte : MapSVG, licence CC BY 4.0.</li>
        </ul>
      </section>
    </>
  )
}
