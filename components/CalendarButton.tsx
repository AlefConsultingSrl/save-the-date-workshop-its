"use client";

import { downloadICS } from "@/lib/calendar";
import { eventConfig } from "@/lib/config";

export function CalendarButton() {
  return (
    <button
      type="button"
      className="btn btn-secondary"
      onClick={() => downloadICS(eventConfig)}
    >
      Aggiungi al calendario
    </button>
  );
}
