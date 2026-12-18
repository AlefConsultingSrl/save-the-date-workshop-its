"use client";

import {
  calendarFilePath,
  downloadICS,
  isMobileCalendarDevice,
} from "@/lib/calendar";
import { eventConfig } from "@/lib/config";
import { revealDelay } from "@/lib/reveal";

export function CalendarButton() {
  return (
    <button
      type="button"
      className="btn btn-secondary reveal"
      style={{ animationDelay: revealDelay(5) }}
      onClick={() => {
        if (isMobileCalendarDevice()) {
          window.location.assign(calendarFilePath);
          return;
        }
        downloadICS(eventConfig);
      }}
    >
      Aggiungi al calendario
    </button>
  );
}
