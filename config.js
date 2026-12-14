/* =====================================================================
   STEF KARATE STUDIO — alles wat je regelmatig aanpast staat in dit bestand
   ===================================================================== */

window.SKS = {
  // E-mailadres waar boekingen naartoe gaan (via FormSubmit.co, gratis).
  // De eerste boeking stuurt een activatiemail naar dit adres: één keer bevestigen.
  bookingEmail: "stefano.frigo@outlook.com",

  // PayPal.me-gebruikersnaam (paypal.me/<deze naam>). Leeg = PayPal-knop verborgen.
  paypalMe: "stefkaratestudio",

  // Web3Forms access key (gratis, betrouwbaarder dan FormSubmit). Leeg = FormSubmit gebruiken.
  // Aanvragen op https://web3forms.com met stefano.frigo@outlook.com; de sleutel komt per mail.
  web3formsKey: "23b32fc7-32d7-48d9-a88b-044fbcfcbe09",

  // Google Apps Script Web-app URL (eindigt op /exec): zet boekingen in Google Sheets
  // en stuurt de klant een bevestigingsmail. Leeg = uit.
  sheetsWebhook: "https://script.google.com/macros/s/AKfycbyLcYQX9G3EyuVJiZXfPbAptvFFtlhvEtjZKsi2vEwotA66lAYwXw-IHV5GkDtdo-7b6A/exec",

  /* HERO — de grote foto bovenaan.
     mode: "full" (één foto) of "slideshow" (wisselt elke 5 sec., begint met de eerste)
     images: bestandsnamen uit img/full (bij "slideshow" meerdere)
     focus: welk deel van de foto in beeld blijft bij bijsnijden ("50% 30%" = midden, iets boven) */
  hero: { mode: "slideshow", images: ["wk10", "fatima", "wk05", "anastasia"], focus: "50% 30%",
          focusPer: {} },   // eigen uitsnede per foto, bv. { fatima: "40% 30%" } (lager % = onderwerp schuift naar rechts)

  instagram: "https://www.instagram.com/stefkaratestudio/",
  linktree: "https://linktr.ee/stefphotosport",

  /* -------------------------------------------------------------------
     TOERNOOIEN — nieuwste bovenaan zetten mag, de site sorteert zelf op datum.
     Afgelopen toernooien verdwijnen automatisch uit "Upcoming".
     ------------------------------------------------------------------- */
  tournaments: [
    {
      id: "yerevan-2027",
      name: "EKF Cadet, Junior & U21 Championships",
      city: "Yerevan",
      country: "Armenia",
      flag: "🇦🇲",
      start: "2027-02-05",
      end: "2027-02-07",
      poster: "img/full/yerevan-poster.jpg",
      // Optioneel: oude Zoho-link blijft werken als alternatief
      zoho: "https://forms.zohopublic.eu/StefPhotoSport/form/2027EKFCadetJuniorU21ChampionshipYEREVAN/formperma/r-0h2CNdEcXgse5rgTmYQHA3Ts2ScFgWdKP4auPb1_Q",
      packages: ["photo", "video", "photovideo", "top", "coach", "final"],
      // Early-bird: prijs geldt tot en met deze datum, daarna 'after'
      earlyBird: { photovideo: { until: "2027-01-10", after: 100 } }
    }
  ],

  // Toernooien die al gedaan zijn (komen in de strook "Recently on the tatami")
  past: [
    { name: "Youth League & Venice Cup", city: "Jesolo", flag: "🇮🇹", date: "Dec 2026" },
    { name: "World Championships", city: "Bielsko-Biała", flag: "🇵🇱", date: "Oct 2026" },
    { name: "Series A", city: "Salzburg", flag: "🇦🇹", date: "2026" },
    { name: "K1 Premier League", city: "Rabat", flag: "🇲🇦", date: "2026" }
  ],

  /* -------------------------------------------------------------------
     PAKKETTEN — prijzen in euro
     ------------------------------------------------------------------- */
  packages: {
    photo:      { price: 70,  icon: "📸", img: "wk14" },
    video:      { price: 70,  icon: "🎥", img: "wk07", video: "img/pk-video.mp4", poster: "img/pk-video-poster.jpg", focus: "50% 45%" },
    photovideo: { price: 85,  icon: "📸🎥", img: "wk12", featured: true },
    top:        { price: 120, icon: "🥇", img: "nicole1", focus: "50% 8%" },
    coach:      { price: 60,  icon: "🚩", img: "referee", focus: "50% 25%" },
    final:      { price: 60,  icon: "🏆", img: "wk10", focus: "50% 20%" }
  },

  /* -------------------------------------------------------------------
     GALERIJ — bestanden in img/thumb (klein) en img/full (groot)
     tag: worlds | venice | portrait | other
     ------------------------------------------------------------------- */
  gallery: [
    { f: "wk05", tag: "worlds" },
    { f: "wk10", tag: "worlds" },
    { f: "basq", tag: "worlds" },
    { f: "wk06", tag: "worlds" },
    { f: "rayan1", tag: "venice" },
    { f: "wk19", tag: "worlds" },
    { f: "wk12", tag: "worlds" },
    { f: "katarina", tag: "worlds" },
    { f: "fabrizio", tag: "worlds" },
    { f: "wk02", tag: "worlds" },
    { f: "wk09", tag: "worlds" },
    { f: "giorgio", tag: "other" },
    { f: "wk14", tag: "worlds" },
    { f: "anastasia", tag: "worlds" },
    { f: "wk15", tag: "worlds" },
    { f: "wk04", tag: "worlds" },
    { f: "ise1", tag: "venice" },
    { f: "wk07", tag: "worlds" },
    { f: "wk16", tag: "worlds" },
    { f: "carola2", tag: "portrait" },
    { f: "wk11", tag: "worlds" },
    { f: "sanne", tag: "worlds" },
    { f: "wk13", tag: "worlds" },
    { f: "fatima", tag: "worlds" },
    { f: "wk08", tag: "worlds" },
    { f: "edoardo", tag: "worlds" },
    { f: "wk18", tag: "worlds" },
    { f: "lea", tag: "venice" },
    { f: "wk17", tag: "worlds" },
    { f: "wk20", tag: "worlds" },
    { f: "alessia", tag: "venice" },
    { f: "wk03", tag: "worlds" },
    { f: "silvia", tag: "worlds" },
    { f: "marina", tag: "worlds" },
    { f: "gabriele", tag: "venice" },
    { f: "nicole1", tag: "venice" },
    { f: "carola1", tag: "portrait" },
    { f: "vale", tag: "venice" },
    { f: "ilyas", tag: "worlds" },
    { f: "irene", tag: "worlds" },
    { f: "becky", tag: "venice" },
    { f: "paolo", tag: "venice" },
    { f: "raffaele", tag: "worlds" },
    { f: "rayan2", tag: "venice" },
    { f: "noemi", tag: "worlds" },
    { f: "moncef", tag: "worlds" },
    { f: "chris1", tag: "venice" },
    { f: "chris2", tag: "worlds" },
    { f: "vuk", tag: "worlds" },
    { f: "rayan3", tag: "worlds" },
    { f: "ruby", tag: "worlds" }
  ]
};
