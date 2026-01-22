// 📁 src/config/siteConfig.ts - HOT BOX TRÉGUEUX
export const siteConfig = {
  clubName: "Hot Box",
  city: "Trégueux - Saint-Brieuc",
  positioning: "Temple du plaisir en Bretagne • 500 m² • Toutes orientations bienvenues",
  accentMode: "dark" as "dark" | "light",

  tone: {
    keywords: [
      "inclusif",
      "vibrant",
      "respectueux",
      "audacieux",
      "tolérant",
      "convivial",
      "festif"
    ],
    promise:
      "Prépare-toi à plonger dans un monde de délices sensuels et de rencontres épanouissantes au Hot Box, le club libertin le plus vibrant de Bretagne. Sur 500 m², notre établissement te promet une expérience inoubliable où l'hétéro, le gay, le bi et toutes les orientations sexuelles sont célébrées. Le respect est sacré et le partage est un art.",
  },

  hero: {
    title: "Bienvenue au Hot Box",
    subtitle: "Temple du Plaisir en Bretagne",
    tagline: "\"Venez comme vous êtes :-p\"",
    description: "500 m² d'espace libertin avec grande piscine, salle de mousse et toutes orientations bienvenues",
    cta: "Découvrir le Temple"
  },

  audience: {
    primary: "Toutes orientations",
    secondary: "Hétéro • Gay • Bi • Curious",
    tertiary: "Couples, hommes et femmes seuls",
    philosophy: "Au Hot Box, toutes les orientations sexuelles sont célébrées dans un esprit de liberté totale. Que tu sois hétéro, gay, bi ou simplement curieux(se), que tu sois en couple ou seul(e), tu trouveras ici un espace où le respect est sacré et le partage est un art. Une ambiance enivrante de liberté d'esprit règne en ce temple du plaisir breton."
  },

  spaces: [
    {
      title: "Grande Piscine",
      emoji: "🏊",
      description: "Avec écran de projection géant",
      details: "La star du Hot Box ! Une grande piscine unique en Bretagne avec écran de projection pour une ambiance immersive. Le kiffe total selon nos clients !"
    },
    {
      title: "Salle de Mousse",
      emoji: "🫧",
      description: "Soirées mousse régulières",
      details: "Salle dédiée aux soirées mousse festives pour des moments de folie collective dans une ambiance déjantée"
    },
    {
      title: "Hammam",
      emoji: "💨",
      description: "Vapeur et chaleur humide",
      details: "Hammam spacieux pour se détendre et faire monter la température dans une atmosphère sensuelle"
    },
    {
      title: "Sauna Sec",
      emoji: "🔥",
      description: "Chaleur sèche intense",
      details: "Sauna traditionnel pour une détente profonde et des rencontres chaleureuses"
    },
    {
      title: "Jacuzzi",
      emoji: "🌊",
      description: "Bain à remous bouillonnant",
      details: "Jacuzzi/bain à remous pour des moments de relaxation et de complicité"
    },
    {
      title: "Labyrinthe Sombre",
      emoji: "🌑",
      description: "Zone très obscure",
      details: "Labyrinthe plongé dans le noir pour explorer vos sens et vivre des rencontres mystérieuses"
    },
    {
      title: "Cabines Équipées",
      emoji: "🚪",
      description: "Multiples espaces privés",
      details: "Cabines bien équipées et confortables pour plus d'intimité et de liberté"
    },
    {
      title: "Backroom & Sling",
      emoji: "⛓️",
      description: "Espaces hard",
      details: "Backroom avec sling et glory holes pour les plus audacieux qui veulent pousser l'expérience"
    },
    {
      title: "Salle TV/Vidéo",
      emoji: "📺",
      description: "Projection continue",
      details: "Salle de projection pour se détendre visuellement entre deux moments chauds"
    },
    {
      title: "Bar",
      emoji: "🍹",
      description: "Boissons rafraîchissantes",
      details: "Bar convivial pour se désaltérer et faire connaissance dans une ambiance décontractée"
    },
    {
      title: "Hot Shop",
      emoji: "🛍️",
      description: "Sex-shop intégré",
      details: "Boutique coquine sur place pour tous vos besoins et envies"
    }
  ],

  values: [
    { text: "500 m² d'espaces", icon: "🏢" },
    { text: "Toutes orientations", icon: "🌈" },
    { text: "Grande piscine", icon: "🏊" },
    { text: "Salle de mousse", icon: "🫧" },
    { text: "Temple du plaisir", icon: "🔥" }
  ],

  dressCode: {
    ladies: "Venez comme vous êtes ! Tenue libre et décontractée",
    gentlemen: "Venez comme vous êtes ! Tenue libre et décontractée",
    spirit: "Au Hot Box, la philosophie c'est 'Venez comme vous êtes :-p'. Pas de dress code strict, l'essentiel est d'être à l'aise et respectueux. Une serviette sera fournie."
  },

  events: [
    {
      title: "Soirées Mousse",
      schedule: "Régulièrement - Consulter le site",
      description: "Les soirées phares du Hot Box !",
      atmosphere: "Ambiance festive et déjantée dans la salle de mousse pour des moments de folie collective"
    },
    {
      title: "Soirées à Thème",
      schedule: "Événements spéciaux réguliers",
      description: "Thématiques variées tout au long de l'année",
      atmosphere: "Soirées spéciales pour pimenter l'expérience et créer des événements mémorables"
    },
    {
      title: "Dimanches Animés",
      schedule: "Chaque dimanche",
      description: "Très fréquenté - Ambiance dynamique",
      atmosphere: "Le dimanche est le jour le plus animé de la semaine au Hot Box avec une forte affluence"
    },
    {
      title: "Mardi Prolongé",
      schedule: "Mardi jusqu'à 01h",
      description: "Ouverture prolongée en milieu de semaine",
      atmosphere: "Profitez d'une soirée étendue le mardi pour décompresser en semaine"
    },
    {
      title: "Week-ends jusqu'à 2h",
      schedule: "Vendredi & Samedi",
      description: "Ouverture jusqu'à 2h du matin",
      atmosphere: "Les grandes soirées du week-end pour profiter pleinement du temple du plaisir"
    }
  ],

  pricing: {
    mardi: [
      { label: "Couple", price: "30€", note: "Toute la soirée" },
      { label: "Homme seul", price: "30€ / 50€", note: "50€ après transition" },
      { label: "Femme seule", price: "15€", note: "Tarif unique" }
    ],
    vendredi: [
      { label: "Couple", price: "30€", note: "Soirée complète" },
      { label: "Homme seul", price: "30€", note: "Tarif unique" },
      { label: "Femme seule", price: "15€", note: "Tarif unique" }
    ],
    samedi: [
      { label: "Couple", price: "30€ / 40€", note: "40€ après transition" },
      { label: "Homme seul", price: "30€ / 50€", note: "50€ après transition" },
      { label: "Femme seule", price: "15€", note: "Tarif unique" }
    ],
    includes: "Vestiaires sécurisés • Casiers • Préservatifs et gels à disposition • Accès à tous les espaces • Bar avec boissons"
  },

  contact: {
    address: {
      street: "15 Avenue Pierre Mendès France",
      city: "22950 Trégueux",
      region: "Côtes-d'Armor - Bretagne",
      access: "Près de Saint-Brieuc"
    },
    phone: "02 96 73 61 19",
    email: "contact@hot-box.fr",
    website: "www.hot-box.fr",
    hours: [
      { day: "Lundi", time: "12h - 22h" },
      { day: "Mardi", time: "12h - 01h (Prolongée)" },
      { day: "Mercredi", time: "12h - 22h" },
      { day: "Jeudi", time: "12h - 22h" },
      { day: "Vendredi", time: "14h - 02h" },
      { day: "Samedi", time: "14h/15h - 02h" },
      { day: "Dimanche", time: "14h - 22h (Très fréquenté)" }
    ],
    parking: "Parking sur place"
  },

  highlights: [
    "Le club libertin le plus vibrant de Bretagne",
    "500 m² d'espaces dédiés au plaisir",
    "Temple du plaisir : venez comme vous êtes !",
    "Grande piscine avec écran de projection géant",
    "Salle de mousse pour soirées festives",
    "Toutes orientations sexuelles célébrées",
    "Hétéro, Gay, Bi et toutes identités bienvenues",
    "Respect sacré et partage comme un art",
    "Décoration contemporaine et soignée",
    "Ambiance feutrée et liberté d'esprit",
    "Hammam spacieux",
    "Sauna sec",
    "Jacuzzi/Bain à remous",
    "Labyrinthe très sombre pour explorer vos sens",
    "Backroom avec sling",
    "Glory holes",
    "Salle TV/vidéo",
    "Bar convivial",
    "Hot Shop (sex-shop intégré)",
    "Vestiaires sécurisés et casiers",
    "Préservatifs et gels partout",
    "Soirées à thème régulières",
    "Clientèle variée de tous horizons",
    "Ambiance conviviale et décontractée",
    "Propreté reconnue",
    "Dimanches très animés"
  ],

  features: [
    "Grande piscine avec écran",
    "Salle de mousse",
    "Hammam",
    "Sauna sec",
    "Jacuzzi",
    "Labyrinthe sombre",
    "Multiples cabines",
    "Backroom",
    "Sling",
    "Glory holes",
    "Salle TV/vidéo",
    "Bar",
    "Hot Shop",
    "Vestiaires sécurisés",
    "Casiers",
    "Douches",
    "Préservatifs & gels"
  ],

  templePhilosophy: {
    title: "Le Temple du Plaisir en Bretagne",
    description: "Le Hot Box n'est pas qu'un simple sauna ou club libertin - c'est un véritable temple dédié au plaisir sous toutes ses formes. Dans cet espace de 500 m², toutes les orientations sexuelles sont non seulement acceptées mais célébrées. L'esprit qui règne ici est celui de la liberté totale : liberté d'être soi-même, liberté d'explorer, liberté de partager. Le respect est la valeur sacrée qui guide chaque interaction, et le partage est élevé au rang d'art.",
    values: [
      {
        icon: "🌈",
        title: "Inclusivité totale",
        description: "Hétéro, gay, bi, trans, curious : tous sont les bienvenus"
      },
      {
        icon: "🙏",
        title: "Respect sacré",
        description: "Le respect mutuel est la valeur fondamentale du temple"
      },
      {
        icon: "🎨",
        title: "Partage comme un art",
        description: "Le partage et l'échange sont célébrés et encouragés"
      },
      {
        icon: "✨",
        title: "Liberté d'esprit",
        description: "Une ambiance enivrante où chacun peut être authentique"
      }
    ]
  },

  strategy: {
    goal:
      "Mettre en avant le concept unique du 'Temple du Plaisir' avec ses 500 m², l'inclusivité totale (toutes orientations célébrées), la grande piscine avec écran, la salle de mousse et l'esprit de liberté et de respect qui règne au Hot Box.",
    explanation:
      "Une présentation qui valorise l'unicité du positionnement (temple du plaisir, venez comme vous êtes), la taille exceptionnelle pour la Bretagne, les équipements remarquables (piscine avec écran géant, salle de mousse) et surtout la philosophie d'inclusivité totale et de respect sacré.",
  },

  disclaimer:
    "Maquette illustrative non contractuelle, destinée à présenter une version moderne du site du Hot Box.",
};