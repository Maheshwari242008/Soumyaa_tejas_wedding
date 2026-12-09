// Edit this file to customise the invitation.
// Anything left empty ('') is simply not shown, so nothing is ever invented.

export const wedding = {
  bride: { name: 'Soumya', photo: '/images/bride-parents.jpg', parents: 'Vijay & Vandana', relation: 'Daughter of Vijay & Vandana' },
  groom: { name: 'Tejas', photo: '/images/groom-parents.jpg', parents: 'Ambadas & Aruna', relation: 'Son of Ambadas & Aruna' },

  // Wedding year. Drives the countdown,
  // weekdays and the calendar download. Set to '' to switch these off.
  year: '2027',
  timezoneOffset: '+05:30',

  // time: text shown on the card. startTime: 24h "HH:MM", used only for the countdown/calendar.
  // Leave time/startTime empty for any function whose time is not confirmed.
  // image: optional round photo for a function, e.g. '/images/events/haldi.jpg' (add the file to public/images/events/).
  // Left empty, the card shows its illustrated 3D icon.
  events: [
    { id: 'poshamma', name: 'Poshamma', day: 14, month: 2, kind: 'poshamma', image: '', tagline: 'A traditional family function', time: '', period: '', startTime: '' },
    { id: 'sangeet', name: 'Sangeet', day: 19, month: 2, kind: 'sangeet', image: '', tagline: 'An evening of music and dance', time: '', period: '', startTime: '' },
    { id: 'haldi', name: 'Haldi', day: 20, month: 2, kind: 'haldi', image: '', tagline: 'A ceremony of turmeric and blessings', time: '', period: 'Evening', startTime: '17:00' },
    { id: 'wedding', name: 'Wedding', day: 22, month: 2, kind: 'wedding', image: '', tagline: 'The main wedding ceremony', time: '', period: '', startTime: '' }
  ],
  mainEventId: 'wedding',
  eventsNote: 'Timings for the remaining functions will be shared by the families.',

  venue: {
    name: 'Padmavati Conventions',
    // Google Maps reference supplied by the couple. Used for "Get directions".
    mapsUrl: 'https://share.google/F8HRLeaFxCn347SCL',
    // The street address could not be verified from the share link. Paste it here when confirmed.
    address: '',
    // Optional: paste a Google Maps "Embed a map" src URL to show a live map instead of the preview.
    mapEmbedUrl: ''
  },

  blessing: 'May our journey together be filled with love, laughter, understanding, and countless beautiful memories. With the blessings of our families, we begin a new chapter together.',
  hiddenMessage: 'Your love and blessings are the most precious gift we could ask for. Thank you for being part of the story that brings our two families together.',
  postWeddingMessage: 'The celebration has become a beautiful memory. Thank you for being part of our story.',

  musicPath: '/music/wedding.mp3',
  images: {
    // Photo shown inside the hero arch. If the file is missing, the lotus illustration is shown instead.
    hero: '/images/4.jpeg',
    gallery: ['/images/1.jpeg', '/images/2.jpeg', '/images/3.jpeg', '/images/4.jpeg', '/images/5.jpeg', '/images/6.jpeg']
  },
  // One caption per gallery photo, in the same order.
  captions: ['Two hearts', 'Laughter shared', 'Side by side', 'Every little moment', 'Hand in hand', 'Always you']
}