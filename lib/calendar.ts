import type { EventConfig } from "./config";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function toUTCStamp(date: Date) {
  return (
    date.getUTCFullYear() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    "T" +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    "Z"
  );
}

/** January CET = UTC+1 */
function localRomeToUTCStamp(isoLocal: string) {
  return toUTCStamp(new Date(`${isoLocal}+01:00`));
}

export function buildICS(cfg: EventConfig) {
  const description = [
    cfg.subtitle,
    `Welcome coffee: ${cfg.welcome}`,
    `Inizio: ${cfg.start}`,
    `${cfg.lunch}: ${cfg.lunchTime}`,
    `Conclusione: ${cfg.end}`,
  ].join("\\n");

  const dtStart = localRomeToUTCStamp(cfg.startISO);
  const dtEnd = localRomeToUTCStamp(cfg.endISO);

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mobilita//Save the Date//IT",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:workshop-its-filiera-${dtStart}@mobilita`,
    `DTSTAMP:${toUTCStamp(new Date())}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${cfg.title.replace(/\n/g, " ")}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${cfg.location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function toLocalStamp(isoLocal: string) {
  return isoLocal.replace(/[-:]/g, "").slice(0, 15);
}

export function googleCalendarUrl(cfg: EventConfig) {
  const details = [
    cfg.subtitle,
    `Welcome coffee: ${cfg.welcome}`,
    `Inizio: ${cfg.start}`,
    `${cfg.lunch}: ${cfg.lunchTime}`,
    `Conclusione: ${cfg.end}`,
  ].join("\n");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: cfg.title,
    dates: `${toLocalStamp(cfg.startISO)}/${toLocalStamp(cfg.endISO)}`,
    ctz: "Europe/Rome",
    details,
    location: cfg.location,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export const calendarFilePath = "/workshop-its-21-gennaio-2027.ics";

export function isMobileCalendarDevice() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const iOS =
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  return iOS || /Android/i.test(ua);
}

export function downloadICS(cfg: EventConfig) {
  const blob = new Blob([buildICS(cfg)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "workshop-its-21-gennaio-2027.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
