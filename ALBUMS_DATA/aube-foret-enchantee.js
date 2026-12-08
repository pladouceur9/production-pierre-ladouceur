window.ALBUMS_DATA = window.ALBUMS_DATA || [];

window.ALBUMS_DATA.push({
  id: "aube-foret-enchantee",
  year: 2026,
  genreLabel: {
    fr: "Opéra Classique (2 Actes)",
    en: "Classical Opera (2 Acts)"
  },
  title: {
    fr: "L'Aube sur la forêt enchantée",
    en: "Dawn Over the Enchanted Forest"
  },
  artists: "Ensemble Lyrique",
  cover: "./covers/aube-foret-enchantee.jpg",
  audioFolder: "./audio/aube-foret-enchantee",
  price: "15,00 $ CAD",
  buyUrl: "https://payhip.com/votre-lien-opera",
  streamUrl: "https://open.spotify.com",
  description: {
    fr: "Une œuvre lyrique en deux actes et 16 mouvements inspirée de la tradition mozartienne.",
    en: "A two-act, 16-movement classical opera inspired by the Mozartian tradition."
  },
  tracks: [
    {
      number: 1,
      title: "Ouverture — L'Éveil de la forêt",
      lang: "Instrumental",
      vocals: "Orchestre symphonique",
      style: { fr: "Ouverture classique", en: "Classical Overture" },
      audioFile: "01-ouverture.mp3",
      lyrics: "(Mouvement instrumental d'ouverture)"
    }
    // Ajoute tes pistes 02 à 16 ici en copiant le bloc ci-dessus
  ]
});