(function () {
  const cfg = window.SAVE_THE_DATE || {};

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && value != null && value !== "") el.textContent = value;
  }

  setText("dateFull", cfg.dateFull || "Giovedì 21 gennaio 2027");
  setText("title", cfg.title);
  setText("subtitle", cfg.subtitle);
  setText("location", cfg.location || "Luogo da definire");
  setText("welcome", cfg.welcome);
  setText("start", cfg.start);
  setText("lunch", cfg.lunch);
  setText("end", cfg.end);

  const contactParts = [cfg.contactName, cfg.contactEmail, cfg.contactPhone].filter(
    Boolean
  );
  setText("contact", contactParts.join(" · ") || "Da definire");

  if (cfg.promoters) {
    setText("promoters", "Il workshop è promosso da " + cfg.promoters + ".");
  }

  const rsvp = document.getElementById("rsvp");
  if (rsvp) {
    if (cfg.rsvpUrl) {
      rsvp.href = cfg.rsvpUrl;
      rsvp.classList.remove("is-disabled");
    } else {
      rsvp.href = "#";
      rsvp.classList.add("is-disabled");
      rsvp.setAttribute("aria-disabled", "true");
      rsvp.title = "Link di conferma in arrivo";
    }
  }

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function toUTCStamp(date) {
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

  function localRomeToUTCStamp(isoLocal) {
    // January is CET (UTC+1)
    return toUTCStamp(new Date(isoLocal + "+01:00"));
  }

  function buildICS() {
    const title = cfg.title || "Workshop ITS filiera informatica";
    const location = cfg.location || "Luogo da definire";
    const description = [
      cfg.subtitle || "",
      "Welcome coffee: " + (cfg.welcome || "9.30"),
      "Inizio: " + (cfg.start || "10.00"),
      cfg.lunch || "Pranzo offerto",
      "Conclusione: " + (cfg.end || "16.30"),
    ]
      .filter(Boolean)
      .join("\\n");

    const dtStart = localRomeToUTCStamp(cfg.startISO || "2027-01-21T09:30:00");
    const dtEnd = localRomeToUTCStamp(cfg.endISO || "2027-01-21T16:30:00");
    const uid = "workshop-its-filiera-" + dtStart + "@alta";

    return [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//ALTA//Save the Date//IT",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:" + uid,
      "DTSTAMP:" + toUTCStamp(new Date()),
      "DTSTART:" + dtStart,
      "DTEND:" + dtEnd,
      "SUMMARY:" + title.replace(/\n/g, " "),
      "DESCRIPTION:" + description,
      "LOCATION:" + location,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
  }

  function downloadICS() {
    const blob = new Blob([buildICS()], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "workshop-its-21-gennaio-2027.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function googleCalendarUrl() {
    const start = (cfg.startISO || "2027-01-21T09:30:00").replace(/[-:]/g, "");
    const end = (cfg.endISO || "2027-01-21T16:30:00").replace(/[-:]/g, "");
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: cfg.title || "Workshop ITS filiera informatica",
      dates: start + "/" + end,
      details: cfg.subtitle || "",
      location: cfg.location || "Luogo da definire",
      ctz: "Europe/Rome",
    });
    return "https://calendar.google.com/calendar/render?" + params.toString();
  }

  const calendarBtn = document.getElementById("calendar");
  if (calendarBtn) {
    calendarBtn.addEventListener("click", function () {
      downloadICS();
    });
  }

  // Optional: long-press / secondary path via data attribute if needed later
  window.__gcalUrl = googleCalendarUrl;
})();
