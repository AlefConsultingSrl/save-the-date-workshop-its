export const siteUrl = "https://save-the-date-workshop-its.vercel.app";

export const eventConfig = {
  eyebrow: "Workshop 21-01-27",
  eventName: "Workshop filiera informatica",
  title: "Quale profilo per il nuovo ITS della filiera informatica?",
  subtitle:
    "Workshop per raccogliere idee e punti di vista, allo scopo di rendere più innovativa l’offerta formativa di Mobilita",
  dateFull: "21.01.2027",
  location: "Luogo da definire",
  welcome: "9.30",
  start: "10.00",
  lunchTime: "13.00",
  lunch: "Pranzo offerto",
  end: "16.30",
  startISO: "2027-01-21T09:30:00",
  endISO: "2027-01-21T16:30:00",
  rsvpUrl: "https://forms.gle/94yYm3u4hxxhA9Hd9",
  contactName: "Michele Fabbrini",
  contactRole: "Direttore Funzioni Centrali Aslam",
  contactEmail: "michele.fabbrini@aslam.it",
  contactPhone: "",
  promoters: "Mobilita ITS Academy",
} as const;

export type EventConfig = typeof eventConfig;
