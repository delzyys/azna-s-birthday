// =============================================================
// ALL TEXT, DATES, PHOTOS, AND MUSIC ARE CONFIGURED FROM THIS FILE ONLY.
// Change the values below to personalize the website.
// See README.md for the full guide.
// =============================================================

export type Photo = {
  /** Path to a photo file inside /public, e.g. "/photos/1.jpg". Leave "" if there's no photo yet. */
  src: string;
  alt: string;
  caption: string;
};

export type TimelineEvent = {
  date: string;
  description: string;
};

export const content = {
  // --- Identity ---
  partnerName: "[PARTNER'S NAME]",
  senderName: "[YOUR NAME]",
  age: "[AGE]",
  birthdayDate: "[BIRTHDAY DATE]",
  relationshipStartDate: "[DATE YOU GOT TOGETHER]",
  /**
   * The anniversary date in ISO format "YYYY-MM-DD", used to compute the
   * live "days together" counter automatically and in real time.
   * Leave "" if you don't want to show this counter.
   */
  relationshipStartDateISO: "" as string,

  /**
   * Optional 4-digit PIN code. When set, visitors must enter this code
   * (e.g. a meaningful date like "1402" for Feb 14th) on a lock screen
   * before the site unlocks — a nice way to make sure only the right
   * person opens it. Leave "" to skip the PIN screen entirely.
   */
  accessPin: "1234" as string,

  // --- Love letter (each item becomes one short paragraph) ---
  loveLetterParagraphs: ["[WRITE YOUR PERSONAL BIRTHDAY MESSAGE]"] as string[],

  // --- Wishes & prayers ---
  wishesIntro: "[WRITE YOUR WISHES AND PRAYERS]",
  wishes: [
    "May you always be healthy and happy.",
    "May all your dreams come true, one by one.",
    "May you always be surrounded by people who love you.",
    "May we keep finding reasons to smile together.",
    "[ADD ANOTHER WISH]",
  ] as string[],

  // --- Photos ---
  // Put photo files in the public/photos/ folder, then fill in the path here.
  heroPhoto: { src: "", alt: `Photo of [PARTNER'S NAME]`, caption: "" } as Photo,
  closingPhoto: { src: "", alt: "A warm closing photo", caption: "" } as Photo,
  galleryPhotos: [
    { src: "", alt: "[PHOTO 1]", caption: "The day we first met" },
    { src: "", alt: "[PHOTO 2]", caption: "My favorite moment" },
    { src: "", alt: "[PHOTO 3]", caption: "[PHOTO CAPTION]" },
    { src: "", alt: "[PHOTO 4]", caption: "[PHOTO CAPTION]" },
  ] as Photo[],

  // --- Relationship timeline ---
  timeline: [
    { date: "[DATE YOU GOT TOGETHER]", description: "The start of our story" },
    { date: "[MOMENT 2 DATE]", description: "[MOMENT 2 DESCRIPTION]" },
    { date: "[MOMENT 3 DATE]", description: "[MOMENT 3 DESCRIPTION]" },
    { date: "[TODAY'S DATE]", description: "Still so many stories left for us to write together" },
  ] as TimelineEvent[],

  // --- Surprise interactions ---
  hugMessage: "Sending you a warm hug — far away, but it still feels close.",
  secretButtonLabel: "One more thing",
  secretMessage: "I love you, today and every day.",

  // --- Background music ---
  // Put an audio file in public/music/ and fill in the path here, e.g. "/music/song.mp3"
  // A direct URL to an audio file also works.
  songUrl: "" as string,
  songTitle: "[SONG URL OR FILE]",
};

export type Content = typeof content;
