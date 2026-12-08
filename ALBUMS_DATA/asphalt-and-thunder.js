window.ALBUMS_DATA = Array.isArray(window.ALBUMS_DATA) ? window.ALBUMS_DATA : [];

window.ALBUMS_DATA.push({
  id: "asphalt-and-thunder",
  year: 2026,
  cover: "./covers/asphalt-and-thunder.jpg",
  audioFolder: "./audio/asphalt-and-thunder",
  price: "9,99 $",
  title: { fr: "Asphalt and Thunder", en: "Asphalt and Thunder" },
  genreLabel: { fr: "Hard Rock & Americana", en: "Hard Rock & Americana" },
  artists: "Production Pierre Ladouceur",
  description: {
    fr: "Des guitares incisives, une rythmique lourde et l'esprit des grandes routes nord-américaines.",
    en: "Driving electric guitars, heavy drums, and the spirit of North American open highways."
  },
  tracks: [
    { number: 1, title: "Asphalt and Thunder", vocals: "Lead Rock Vocal", style: { fr: "Hard Rock", en: "Hard Rock" }, lang: "EN", audioFile: "01-asphalt-and-thunder.mp3", price: "1,29 $", lyrics: "Paroles à venir..." },
    { number: 2, title: "Wrong Side of the Weekend", vocals: "Lead Rock Vocal", style: { fr: "Americana Rock", en: "Americana Rock" }, lang: "EN", audioFile: "02-wrong-side-of-the-weekend.mp3", price: "1,29 $", lyrics: "Paroles à venir..." },
    { number: 3, title: "Tires On The Line", vocals: "Lead Rock Vocal", style: { fr: "Rock énergique", en: "Driving Rock" }, lang: "EN", audioFile: "03-tires-on-the-line.mp3", price: "1,29 $", lyrics: "Paroles à venir..." },

  ]
});
