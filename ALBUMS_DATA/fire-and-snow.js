window.ALBUMS_DATA = Array.isArray(window.ALBUMS_DATA) ? window.ALBUMS_DATA : [];

window.ALBUMS_DATA.push({
  id: "fire-and-snow",
  year: 2026,
  cover: "./covers/fire-and-snow.jpg",
  audioFolder: "./audio/fire-and-snow",
  price: "9,99 $",
  title: {
    fr: "Fire and Snow",
    en: "Fire and Snow"
  },
  genreLabel: {
    fr: "Rock-Funk",
    en: "Rock-Funk"
  },
  artists: "Production Pierre Ladouceur",
  description: {
    fr: "Contrastes entre riffs incandescents, groove serré et atmosphères hivernales portées par une guitare talkbox en voix principale.",
    en: "Contrasts of fiery riffs, tight groove, and wintry atmospheres led by talkbox vocals."
  },
  tracks: [
    {
      number: 1,
      title: "Cold Spark",
      vocals: "Talkbox Lead",
      style: { fr: "Rock-Funk", en: "Rock-Funk" },
      lang: "EN",
      audioFile: "01-cold-spark.mp3",
      price: "1,29 $",
      lyrics: "Paroles à venir..."
    },
    {
      number: 2,
      title: "Frostbite Groove",
      vocals: "Talkbox Lead",
      style: { fr: "Rock-Funk", en: "Rock-Funk" },
      lang: "EN",
      audioFile: "02-frostbite-groove.mp3",
      price: "1,29 $",
      lyrics: "Paroles à venir..."
    },
    {
      number: 3,
      title: "Embers on Glass",
      vocals: "Talkbox Lead",
      style: { fr: "Ballade Rock-Funk", en: "Rock-Funk Ballad" },
      lang: "EN",
      audioFile: "03-embers-on-glass.mp3",
      price: "1,29 $",
      lyrics: "Paroles à venir..."
    }
  ]
});