/**
 * wedding-data.js — Customer-facing editable data layer for ivory-waltz
 * Edit this file to update couple names, parents, dates, venue, Islamic verse, schedule, and photos.
 */

window.WEDDING_DATA = {
  couple: {
    bride: "Fathima Hiba",
    groom: "Mohammed Lishan",
    brideFull: "Fathima Hiba C",
    groomFull: "Mohammed Lishan",
    brideParents:
      "D/o Mr. Sheik Mohamed & Mrs. Sajna\nGrand d/o Late Cheppuly Mohammed & Late TP Mohamed\nCheppuly House, First Mile, Gudalur",
    groomParents:
      "S/o Mr. Lukman Ponneth & Mrs. Fousiya Kappurath\nGrand s/o Late Ponneth Koyamutty Haji & Kappurath Kuttyrayin Haji\nPonneth House, Malappuram",
    familiesLine: "With love, the Cheppuly & Ponneth families",
    hashtag: "#HibaWedsLishan",
    monogram: "H · L",
  },

  wedding: {
    dateISO: "2027-01-03T18:00:00+05:30",
    dateLabel: "Sunday, 3rd January 2027",
    timeLabel: "At 6:00 PM · Nikkah at 6:30 PM",
  },

  venue: {
    name: "Malabar Marina Convention Centre",
    address: "Cheruvannur, Feroke, Kozhikode, Kerala 673631",
    mapsQuery: "Malabar Marina Convention Centre, Feroke, Kozhikode, Kerala 673631",
    mapsUrl: "https://maps.app.goo.gl/XkiWqs5NsUVj3oRx8?g_st=ic",
  },

  verse: {
    arabic: "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ",
    text: "Together with their families, you are cordially invited to the Nikkah of",
  },

  events: [
    {
      name: "Nikkah",
      icon: "heart",
      date: "Sunday, 3rd January 2027",
      dayLabel: "Sunday",
      dayNum: "3",
      monthLabel: "January 2027",
      time: "6:00 PM · Nikkah at 6:30 PM",
      venue: "Malabar Marina Convention Centre, Kozhikode",
      note: "A gentle ceremony of vows, prayer, and celebration — in the blessed month of Rajab.",
    },
  ],

  program: [
    { name: "Guest Arrival", time: "6:00 PM" },
    { name: "Maghrib Prayer", time: "6:10 PM" },
    { name: "Nikkah Ceremony", time: "6:30 PM" },
    { name: "Dua & Dinner", time: "7:15 PM" },
  ],

  sections: {
    events: true,
    venue: true,
    countdown: true,
  },

  bgm: "./editable/assets/bgm.mp3",

  images: {
    couple: "./editable/assets/layer-couple.png",
    background: "./editable/assets/layer-01-background.png",
    shadows: "./editable/assets/layer-02-shadows.png",
    groom: "./editable/assets/layer-03-groom.png",
    bride: "./editable/assets/layer-04-bride.png",
    bouquet: "./editable/assets/layer-05-bouquet.png",
    heroComposite: "./editable/assets/hero-composite.jpg",
    logo: "./editable/assets/logo-ggt.png",
  },
};
