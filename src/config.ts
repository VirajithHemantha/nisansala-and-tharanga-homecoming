/** Single source of truth for everything specific to this invitation. */
export const wedding = {
  bride: {
    name: 'Nisansala',
    parents: ['Mr. Sarath Hemathilaka', 'Mrs. Thushara Hemakumari'],
  },
  groom: {
    name: 'Tharanga',
    parents: ['Mr. Ananda Rathnadiwakara', 'Mrs. Chandra Kumari Aluvihare'],
  },

  date: {
    /** Countdown target, Sri Lanka time. Update the time part once it is confirmed. */
    iso: '2027-03-12T00:00:00+05:30',
    weekday: 'Friday',
    dayMonth: 'March 12',
    yearInWords: 'The Year Two Thousand Twenty Seven',
    full: 'March 12, 2027',
    monthYear: 'March 2027',
    numeric: '12 . 03 . 2027',
  },

  /** e.g. '10:00 AM'. While empty, no time is shown anywhere. */
  startTime: '',

  /** Event schedule. While empty, the timeline section is hidden. */
  schedule: [] as { time: string; title: string; desc: string }[],

  venue: {
    name: 'Arangala Forest Lodge',
    area: 'Naula, Matale',
    mapQuery: 'Arangala Forest Lodge, Naula, Sri Lanka',
  },

  /** Google Apps Script web app URL (ends in /exec). See google-apps-script/SETUP.md. */
  scriptUrl: 'https://script.google.com/macros/s/AKfycbwJuJDieW3HnzFKZwX0tR1NJC4nTyqn14Ev7F7rR_K1OKkBM3dNkaDK5Wrnxt8aPJn_/exec',
};

export const coupleNames = `${wedding.bride.name} & ${wedding.groom.name}`;
