export const siteUrl = "https://save-the-date-workshop-its.vercel.app";

export const eventConfig = {
  eyebrow: "Workshop 21-01-27",
  eventName: "Workshop filiera informatica",
  title: "Quale profilo per il nuovo ITS della filiera informatica?",
  calendarTitle:
    'Workshop "Quale profilo per il nuovo ITS della filiera informatica?"',
  subtitle:
    "Workshop per raccogliere idee e punti di vista, allo scopo di rendere più innovativa l’offerta della filiera formativa Tech, che vede coinvolte l’Istituto Tecnico Carlo Acutis e Mobilita ITS Academy",
  dateFull: "21.01.2027",
  location: "Via Amoretti 78, Milano",
  mapsUrl: "https://maps.app.goo.gl/sVvMJmZAtKzF9bBs7",
  welcome: "9.30",
  start: "10.00",
  lunchTime: "13.00",
  lunch: "Light lunch",
  end: "17.00",
  startISO: "2027-01-21T09:30:00",
  endISO: "2027-01-21T17:00:00",
  rsvpUrl: "https://forms.gle/94yYm3u4hxxhA9Hd9",
  contactName: "Michele Fabbrini",
  contactRole: "Direttore Funzioni Centrali Aslam",
  contactEmail: "michele.fabbrini@aslam.it",
  contactPhone: "+39 345 453 0448",
  promoters: "Mobilita ITS Academy",
} as const;

export type EventConfig = typeof eventConfig;
