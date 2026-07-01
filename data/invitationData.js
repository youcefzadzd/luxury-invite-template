/**
 * ============================================================
 *  INVITATION CONFIG — the only file you need to edit.
 *  Change names, date, location, text, images and music here.
 *  Every component on the site reads its content from this file.
 * ============================================================
 */

const invitationData = {
  // Shown in the browser tab and when the link is shared.
  seo: {
    title: "Amira & Yacine — Wedding Invitation",
    description: "Join us as we celebrate our wedding day.",
  },

  couple: {
    brideName: "Amira",
    groomName: "Yacine",
    // Order the names appear in on the envelope monogram and hero title.
    order: ["groom", "bride"], // e.g. ["bride", "groom"] to flip
  },

  event: {
    // ISO date-time used by the countdown timer — keep the format exact.
    dateTimeISO: "2026-09-12T16:00:00",
    // Freely-styled text shown under the date.
    displayDate: "12 September 2026",
    displayDay: "Saturday",
    tagline: "Together with their families",
    invitationLine: "request the pleasure of your company",
  },

  envelope: {
    monogramFallback: "A & Y",
    tapText: "Tap to Open",
    subText: "You're Invited",
  },

  music: {
    // Place an mp3 in /public/audio and point this at it.
    src: "/audio/wedding-song.mp3",
    title: "Our Song",
    // Starts playing automatically the moment the envelope opens
    // (this counts as a user gesture so autoplay is allowed).
    autoPlayOnOpen: true,
  },

  invitationMessage: {
    heading: "With Joyful Hearts",
    body:
      "We, together with our families, joyfully invite you to share in the " +
      "celebration of our marriage. Your presence would mean the world to " +
      "us as we begin this beautiful new chapter, surrounded by the people " +
      "we love most.",
    signature: "Amira & Yacine",
  },

  schedule: [
    {
      time: "3:30 PM",
      title: "Guest Arrival",
      description: "Please arrive a little early to find your seats.",
    },
    {
      time: "4:00 PM",
      title: "Wedding Ceremony",
      description: "Exchange of vows in the garden pavilion.",
    },
    {
      time: "5:30 PM",
      title: "Cocktail Hour",
      description: "Drinks and canapés on the terrace.",
    },
    {
      time: "7:00 PM",
      title: "Reception & Dinner",
      description: "Dinner service followed by speeches.",
    },
    {
      time: "9:30 PM",
      title: "Dancing & Celebration",
      description: "First dance followed by an evening of celebration.",
    },
  ],

  location: {
    venueName: "The Grand Ballroom",
    address: "123 Luxury Avenue, Algiers, Algeria",
    // Google Maps → Share → Embed a map → copy the src URL below.
    mapEmbedUrl:
      "https://www.google.com/maps?q=Algiers%2C+Algeria&output=embed",
    // Google Maps → Share → copy link, used for "Get Directions".
    mapLinkUrl: "https://maps.google.com/?q=Algiers,+Algeria",
  },

  dressCode: {
    title: "Dress Code",
    style: "Black Tie Optional",
    description:
      "We kindly invite you to dress in elegant evening attire. " +
      "Please avoid white and ivory, reserved for the bride.",
    palette: [
      { name: "Burgundy", hex: "#6E1F2B" },
      { name: "Gold", hex: "#B99348" },
      { name: "Ivory", hex: "#FBF7F0" },
      { name: "Charcoal", hex: "#3A2E26" },
    ],
  },

  gift: {
    title: "Gift Preference",
    message:
      "Your presence at our wedding is the greatest gift of all. Should " +
      "you wish to honor us further, a contribution towards our new home " +
      "would be cherished.",
    // Leave blank ("") to hide a card entirely.
    registry: {
      label: "",
      url: "",
    },
    bankTransfer: {
      accountName: "",
      iban: "",
      bankName: "",
    },
  },

  rsvp: {
    heading: "Kindly RSVP",
    subheading: "We look forward to celebrating with you.",
    deadline: "By 1 August 2026",
    // Leave blank to store responses locally in the browser only.
    // Set to a URL to POST the RSVP JSON payload to your own endpoint.
    submitEndpoint: "",
    confirmationMessage: "Thank you! Your RSVP has been received with love.",
  },

  footer: {
    monogram: "A & Y",
    note: "We can't wait to celebrate with you.",
    hashtag: "#AmiraAndYacine2026",
  },
};

export default invitationData;
