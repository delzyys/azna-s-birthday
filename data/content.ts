// =============================================================
// ALL TEXT, DATES, PHOTOS, AND MUSIC ARE CONFIGURED FROM THIS FILE ONLY.
// Change the values below to personalize the website.
// See README.md for the full guide.
// =============================================================

export type Photo = {
  /** Path to a photo file inside /public, e.g. "/photos/1.jpg". Leave "" if there's no photo yet. */
  src: "/photos/azna maba.jpg";
  alt: string;
  caption: string;
};

export type TimelineEvent = {
  date: string;
  description: string;
};

export const content = {
  // --- Identity ---
  partnerName: "Aznaidza Arvinazela Hartanto Binti Ari Hartanto",
  senderName: "Fidel Adhi",
  age: "19",
  birthdayDate: "December 11",
  relationshipStartDate: "December 12, 2025",
  /**
   * The anniversary date in ISO format "YYYY-MM-DD", used to compute the
   * live "days together" counter automatically and in real time.
   * Leave "" if you don't want to show this counter.
   */
  relationshipStartDateISO: "2025-12-12" as string,

  /**
   * Optional countdown to when you'll next see each other in person, shown
   * next to the days-together counter. Since you only know the month (not
   * the exact day), this counts down to the 1st of that month rather than
   * pretending to know a precise date. Leave nextMeetupDateISO as "" to
   * hide this countdown entirely.
   */
  nextMeetupDateISO: "2026-12-17" as string,
  nextMeetupLocation: "Bekasi",
  nextMeetupWhenLabel: "This December",

  /**
   * Optional PIN code (any number of digits). When set, visitors must enter
   * this code on a lock screen before the site unlocks — a nice way to make
   * sure only the right person opens it. Leave "" to skip the PIN screen
   * entirely.
   */
  accessPin: "061225" as string,
  /** Optional hint shown on the lock screen to help them guess the PIN. Leave "" to hide it. */
  pinHint: "Hint: Hari pertama kita ketemuan 💛",

  // --- Love letter (each item becomes one short paragraph) ---
  loveLetterParagraphs: [
    "Bibup, my sugarcane, my chef ajuna, my therapist certified, my kodok juma, my bini gweh, HAPPY BIRTHDAY!!!, its been a journey selama setahun kamu survive dan tetap bertahan sampai di titik umur kamu sekarang, UDAH 19 BEJIR",
    "Semoga semua kerja keras kamu, jerih payah kamu, semua tangis kamu berubah jadi saldo ATM ya, AHAHAHAH, semoga jadi berkah buat diri kamu sendiri dan orang terdekat kamu",
    "Kamu perfect in every angle, ur eyes, ur smile, ur cheeks, ur personality, ur knowledge, literally everything woilah cik, semoga selama setahun ini ada pelajaran yang kamu ambil dan tanam itu lagi serta kamu rawat itu sampai tahun depan lagi okay?",
    "So today is about you. every bit of it. kurang kurangin overthinkingnya, kurang kurangin jajannya, kurang kurangin marahnya biar stress level kamu ga naik turun setiap hari okayy, jaga kesehatan, panjang umur until we married and enjoy life okay? from ur lovely man, fidel",
  ] as string[],

  // --- Wishes & prayers ---
  wishesIntro: "Harapan dan doa untuk Azna di tahun berikutnya",
  wishes: [
    "Semoga sehat dan bahagia",
    "Semoga segala impian dapat terwujud satu persatu",
    "Semoga kamu dicintai oleh orang disekitar kamu",
    "Semoga kamu menemukan alasan untuk tersenyum setiap hari (best medicine btw)",
    "Semoga kedepannya kamu bisa bertanggung jawab atas angka di umurmu, AMIIIIINNN ",
  ] as string[],

  // --- Photos ---
  heroPhoto: {
    src: "/photos/azna kecil.jpg",
    alt: "Ihzra and Jani smiling together",
    caption: "",
  } as Photo,
  closingPhoto: {
    src: "/photos/1.jpeg",
    alt: "A warm closing photo",
    caption: "",
  } as Photo,
  galleryPhotos: [
    {
      src: "/photos/azna kecil.jpg",
      alt: "Little Azna, long before us",
      caption: "Little Azna, long before us",
    },
    {
      src: "/photos/azna tidur.jpeg",
      alt: "momen webcam laptop masih bener",
      caption: "momen webcam laptop masih bener",
    },
    {
      src: "/photos/first met.jpeg",
      alt: "baru kenal udh kihh kihh aja",
      caption: "baru kenal udh kihh kihh aja",
    },
    {
      src: "/photos/date 1 (2).jpeg",
      alt: "our awkward first date ahahah",
      caption: "our awkward first date ahahah",
    },
    {
      src: "/photos/date 1.jpeg",
      alt: "our first photo booth!",
      caption: "our first photo booth!",
    },
    {
      src: "/photos/date 3.jpeg",
      alt: "Azna my capiii, moooo..!!",
      caption: "Azna my capiii, moooo..!!",
    },
    {
      src: "/photos/date 3 (2).jpeg",
      alt: "Azna my bunniiii",
      caption: "Azna my bunniiii",
    },
     {
      src: "/photos/date 3 (3).jpeg",
      alt: "eskrim mixuee!! azna fav wajib pake cone",
      caption: "eskrim mixuee!! azna fav wajib pake cone",
    },
     {
      src: "/photos/family mart date.jpeg",
      alt: "we both against familymart matcha ahahah",
      caption: "we both against familymart matcha ahahah",
    },
     {
      src: "/photos/gacoan date (2).jpeg",
      alt: "mau piknik lagi deh -Azna",
      caption: "mau piknik lagi deh -Azna",
    },
     {
      src: "/photos/gacoan date.jpeg",
      alt: "Gacoan date!!",
      caption: "Gacoan date!!",
    },
     {
      src: "/photos/priv cinema date.jpeg",
      alt: "Our first Private Cinema Date, it was...AMAZING",
      caption: "Our first Private Cinema Date, it was...AMAZING",
    },
     {
      src: "/photos/library date.jpeg",
      alt: "Azna bareng Gibran?!",
      caption: "Azna bareng Gibran?!",
    },
     {
      src: "/photos/library date (2).jpeg",
      alt: "LRT date 💏",
      caption: "LRT date 💏",
    },
     {
      src: "/photos/say no.jpeg",
      alt: "AHAHAHAHAHHA",
      caption: "AHAHAHAHAHHA",
    },
     {
      src: "/photos/the nuruls azna.jpeg",
      alt: "Azna versi the nuruls",
      caption: "Azna versi the nuruls",
    },
  ] as Photo[],

  // --- Relationship timeline ---
  timeline: [
    { date: "December 06, 2025", description: "Awal kita ketemu" },
    {
      date: "December 12, 2025",
      description:
        "She said YES!",
    },
    {
      date: "Every day since",
      description:
        "Ngelewatin berbagai fase bersama, jujur kita gonjang ganjing",
    },
    {
      date: "Today",
      description: "Still here with my favorite person",
    },
  ] as TimelineEvent[],

  // --- Reasons why (each item becomes one flip card) ---
  reasonsWhy: [
    "Cara kamu ketawa, menangis, marah, tidur, cemberut",
    "Cara kamu support aku di berbagai kondisi",
    "Cara kamu memperlakukan orang lain dengan sangat amat baik",
    "Kamu buat hubungan LDR ini kerasa lebih dekat",
    "Azna just being azna, jangan pernah jadi orang lain ya :)",
    "Azna yang selalu cukup (my favorite)",
  ] as string[],

  // --- About the distance (each item becomes one short paragraph) ---
  distanceParagraphs: [
    "Being far from you isn't easy, Bibup. kita terpisah paling jauh saat kamu ke palembang, 600 km, even saat kita paling terdekat itu sekitar 30km, jarak bukan halangan buat mengukur intensitas kita untuk saling mencintai, yang terpenting (Azna) orangnya",
    "Setiap chat, telefon, ucapan selamat pagi, pap, itu sangat teramat membuat hari aku menjadi lebih lega, bahwa aku punya kamu, begitupun sebaliknya",
    "Selama penantian setahun ini semoga kita bisa rayakan dengan seromantis mungkin di tanggal 17 desember nanti",
  ] as string[],

  // --- When we meet again (bucket list for the reunion) ---
  reunionBucketList: [
    "Peluk kamu",
    "Makan di tempat yang kamu mau",
    "Jalan jalan santai di sekitar bekasi",
    "Take foto sebanyak banyaknya karna ini momen spesial",
    "Duduk di kursi kayak momen kita habis naik LRT makan bekel hehe",
  ] as string[],

  // --- Surprise interactions ---
  hugMessage:
    "Sending you a warm hug, Bibup. Even from far away, it still feels close.",
  secretButtonLabel: "One more thing",
  secretMessage: "I love you, Bibup, today and every day.",
  /** Tapping the generator button below shows a random line from this list. */
  sweetLines: [
    "You're my favorite notification.",
    "Jarak hanyalah angka, cinta kita gabisa diukur",
    "You make ordinary days feel like something.",
    "You're the best part of my day, every single day.",
    "Home isn't a place, it's wherever you are.",
    "Selamanya sampai maut memisahkan",
  ] as string[],

  // --- Background music ---
  // Put an audio file in public/music/ and fill in the path here, e.g. "/music/song.mp3"
  // A direct URL to an audio file also works — but it must point straight at
  // the audio file itself, not a YouTube/Spotify/Apple Music page. A page
  // link (like music.youtube.com/watch?v=...) will not play; the <audio>
  // tag can only stream an actual .mp3/.ogg/.wav file.
  songUrl: "/music/mari berceritamp3" as string,
  songTitle: "Mari Bercerita (feat. Ichamalia)",
};

export type Content = typeof content;
