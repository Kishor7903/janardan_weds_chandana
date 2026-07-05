/**
 * Central configuration — replace values here for your wedding.
 * See README section in project docs for asset paths.
 */

export const weddingConfig = {
  couple: {
    tagline: "Two hearts, one timeless promise",
    bride: {
      name: "Chandana Kumari",
      familyLine: "Daughter of Mr. & Mrs. Bajinath Mahto",
      intro:
        "With grace in her step and warmth in her smile, she brings light to every room she enters.",
      photo:
        "./bride_pic.jpeg",
      photoAlt: "Portrait of the bride",
    },
    groom: {
      name: "Janardan Prasad",
      familyLine: "Son of Mr. & Mrs. Anil Mahto",
      intro:
        "Steadfast and kind, he found his home in her laughter and his forever in her eyes.",
      photo:
        "./groom_pic.jpeg",
    },
    announcement:
      "Together with our families, we invite you to celebrate our wedding — an evening of love, tradition, and new beginnings.",
  },

  heroVideo: {
    /** Replace with your hosted pre-wedding / cinematic clip (MP4, HTTPS). */
    src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    poster:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80",
  },

  /** Optional: URL to an MP3/OGG for background music. Leave empty to hide the music control. */
  backgroundMusicUrl: "",

  /** WhatsApp country code + number, digits only (e.g. India 919876543210). */
  whatsappPhoneDigits: "918709702242",

  scratchReveal: {
    sectionSubtitle:
      "Glide across the rose-tinted surface to unveil the day we say I do.",
    hint: "Scratch to reveal the date",
    dateLine: "Sunday, 12th July 2026",
    dayLine: "Sunday",
    message: "Save the date — our forever begins here.",
  },

  venue: {
    name: "Chilgadda",
    /** Google Maps embed URL (Share → Embed map). Replace with your venue's embed. */
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d1243.6217726681884!2d86.01227174695663!3d23.566285611045483!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjPCsDMzJzU3LjgiTiA4NsKwMDAnNDQuMyJF!5e1!3m2!1sen!2sin!4v1783272544159!5m2!1sen!2sin",
    /** Full Google Maps URL for “Get directions” (place link). */
    directionsUrl: "https://maps.app.goo.gl/LecZXipToyagQCWH6?g_st=ac",
  },

  events: [
    {
      id: "haldi",
      name: "Haldi",
      date: "10 Jul 2026",
      time: "10:00 AM – 1:00 PM",
      venue: "The Orchid Lawns",
      icon: "sun",
    },
    {
      id: "mehendi",
      name: "Mehendi",
      date: "11 July 2026",
      time: "4:00 PM – 9:00 PM",
      venue: "The Orchid Lawns",
      icon: "flower",
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      date: "12 Jul 2026",
      time: "7:00 PM onwards",
      venue: "The Royal Orchid Pavilion",
      icon: "heart",
    },
    {
      id: "reception",
      name: "Reception",
      date: "13 Jul 2026",
      time: "8:00 PM onwards",
      venue: "The Royal Orchid Pavilion",
      icon: "sparkles",
    },
  ],

  blessingSuggestions: [
    "Wishing you both a lifetime of happiness",
    "May your journey be filled with love and joy",
    "Congratulations on your beautiful beginning",
    "Rab ne bana di jodi",
  ],
}
