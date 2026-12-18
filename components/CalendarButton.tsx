"use client";

import {
  calendarFilePath,
  downloadICS,
  isMobileCalendarDevice,
} from "@/lib/calendar";
import { eventConfig } from "@/lib/config";

export function CalendarButton() {
  return (
    <button
      type="button"
      className="btn btn-secondary reveal"
      style={{ animationDelay: "1.76s" }}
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
