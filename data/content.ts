// =============================================================
// ALL TEXT, DATES, PHOTOS, AND MUSIC ARE CONFIGURED FROM THIS FILE ONLY.
// Change the values below to personalize the website.
// See README.md for the full guide.
// =============================================================

export type Photo = {
  /** Path to a photo file inside /public, e.g. "/photos/1.jpg". Leave "" if there's no photo yet. */
  src: "/photos/azna maba.jpg";
  alt: "1";
  caption: "2";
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
    src: "/photos/7.mp4",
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
      src: "/photos/5.jpeg",
      alt: "Little her, long before us",
      caption: "Little her, long before us",
    },
    {
      src: "/photos/3.jpeg",
      alt: "The first flowers I ever gave you",
      caption: "The first flowers I ever gave you",
    },
    {
      src: "/photos/4.jpeg",
      alt: "A moment I never want to forget",
      caption: "A moment I never want to forget",
    },
    {
      src: "/photos/2.jpeg",
      alt: "Just us, being us",
      caption: "Just us, being us",
    },
  ] as Photo[],

  // --- Relationship timeline ---
  timeline: [
    { date: "December 12, 2025", description: "The start of our story" },
    {
      date: "Somewhere in between",
      description:
        "Countless small moments that made me fall for you more than the last",
    },
    {
      date: "Every day since",
      description:
        "Learning what it means to actually love someone, one ordinary day at a time",
    },
    {
      date: "Today",
      description: "Still so many stories left for us to write together",
    },
  ] as TimelineEvent[],

  // --- Reasons why (each item becomes one flip card) ---
  reasonsWhy: [
    "The way you laugh at your own jokes before you even finish telling them.",
    "How you check in on me even on your busiest, most tiring days.",
    "You remember tiny little things I mention once and never bring up again.",
    "You're kind to people even when you think no one's watching.",
    "You make far away feel a little less far.",
    "You're just you, and somehow that's already more than enough.",
  ] as string[],

  // --- About the distance (each item becomes one short paragraph) ---
  distanceParagraphs: [
    "Being far from you isn't easy, Bubul. Some days it's just a text that takes a little longer to send. Other days it's really feeling every kilometer that's between us.",
    "But distance hasn't shrunk how much I care, it's actually made me notice it more. Every call, every good morning text, every little update about your day means more than you probably know.",
    "This part is temporary though. This October in Malang isn't just a date on a countdown, it's us finally getting to be in the same place again.",
  ] as string[],

  // --- When we meet again (bucket list for the reunion) ---
  reunionBucketList: [
    "Hug you first before saying anything else.",
    "Find whatever food you've been wanting to try there.",
    "Walk around slowly, no rush, just us.",
    "Take way too many photos we'll never actually post.",
    "Just sit somewhere quiet together and not have to say goodbye at the end.",
  ] as string[],

  // --- Surprise interactions ---
  hugMessage:
    "Sending you a warm hug, Bubul. Even from far away, it still feels close.",
  secretButtonLabel: "One more thing",
  secretMessage: "I love you, Bubul, today and every day.",
  /** Tapping the generator button below shows a random line from this list. */
  sweetLines: [
    "You're my favorite notification.",
    "Distance is just a math problem, my feelings for you aren't.",
    "If missing you was a sport, I'd have a trophy by now.",
    "You make ordinary Tuesdays feel like something.",
    "I'd cross time zones just to hear you laugh.",
    "You're the best part of my day, every single day.",
    "Home isn't a place, it's wherever you are.",
    "Still not tired of you. Never will be.",
  ] as string[],

  // --- Background music ---
  // Put an audio file in public/music/ and fill in the path here, e.g. "/music/song.mp3"
  // A direct URL to an audio file also works — but it must point straight at
  // the audio file itself, not a YouTube/Spotify/Apple Music page. A page
  // link (like music.youtube.com/watch?v=...) will not play; the <audio>
  // tag can only stream an actual .mp3/.ogg/.wav file.
  songUrl: "/music/about-you.mp3" as string,
  songTitle: "About You by The 1975",
};

export type Content = typeof content;
