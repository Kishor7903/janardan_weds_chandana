/**
 * Central configuration — replace values here for your wedding.
 * See README section in project docs for asset paths.
 */

export const weddingConfig = {
  couple: {
    tagline: "Two hearts, one timeless promise",
    bride: {
      name: "Ananya Sharma",
      familyLine: "Daughter of Mr. & Mrs. Rajesh Sharma",
      intro:
        "With grace in her step and warmth in her smile, she brings light to every room she enters.",
      photo:
        "https://images.unsplash.com/photo-1600685890506-593fdf55949b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      photoAlt: "Portrait of the bride",
    },
    groom: {
      name: "Arjun Mehta",
      familyLine: "Son of Mr. & Mrs. Vikram Mehta",
      intro:
        "Steadfast and kind, he found his home in her laughter and his forever in her eyes.",
      photo:
        "https://media.istockphoto.com/id/2200870595/photo/happy-groom-greeting-in-prayer-pose-at-wedding-ceremony.jpg?s=2048x2048&w=is&k=20&c=orWo9ytOf8WlAU_S889vAUznE6_6xfMr7UKlXER5ST0=",
      photoAlt: "Portrait of the groom",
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
  whatsappPhoneDigits: "919876543210",

  scratchReveal: {
    sectionSubtitle:
      "Glide across the rose-tinted surface to unveil the day we say I do.",
    hint: "Scratch to reveal the date",
    dateLine: "Sunday, 14th December 2025",
    dayLine: "Sunday",
    message: "Save the date — our forever begins here.",
  },

  venue: {
    name: "The Royal Orchid Pavilion",
    address: "42 Garden Avenue, Bandra West, Mumbai 400050, Maharashtra, India",
    /** Google Maps embed URL (Share → Embed map). Replace with your venue's embed. */
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.123!2d72.82!3d19.07!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA0JzEyLjAiTiA3MsKwNDknMTIuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
    /** Full Google Maps URL for “Get directions” (place link). */
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Royal+Orchid+Mumbai",
    guestNote:
      "Valet parking available. Please arrive fifteen minutes before the ceremony.",
  },

  events: [
    {
      id: "engagement",
      name: "Engagement",
      date: "10 Dec 2025",
      time: "6:00 PM onwards",
      venue: "Sharma Residence, Juhu",
      icon: "ring",
    },
    {
      id: "mehendi",
      name: "Mehendi",
      date: "12 Dec 2025",
      time: "4:00 PM – 9:00 PM",
      venue: "The Orchid Lawns",
      icon: "flower",
    },
    {
      id: "haldi",
      name: "Haldi",
      date: "13 Dec 2025",
      time: "10:00 AM – 1:00 PM",
      venue: "The Orchid Lawns",
      icon: "sun",
    },
    {
      id: "sangeet",
      name: "Sangeet",
      date: "13 Dec 2025",
      time: "7:00 PM onwards",
      venue: "The Royal Orchid Pavilion",
      icon: "music",
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      date: "14 Dec 2025",
      time: "7:00 PM onwards",
      venue: "The Royal Orchid Pavilion",
      icon: "heart",
    },
    {
      id: "reception",
      name: "Reception",
      date: "15 Dec 2025",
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
