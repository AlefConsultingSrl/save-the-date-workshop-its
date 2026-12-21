import { CalendarButton } from "@/components/CalendarButton";
import { LogoSitePreview } from "@/components/LogoSitePreview";
import { eventConfig } from "@/lib/config";
import { revealDelay } from "@/lib/reveal";

export function SaveTheDatePage() {
  const agenda = [
    { label: "Welcome coffee", value: eventConfig.welcome },
    { label: "Inizio dei lavori", value: eventConfig.start },
    { label: eventConfig.lunch, value: eventConfig.lunchTime },
    { label: "Fine dei lavori", value: eventConfig.end },
  ];

  const rsvpDisabled = !eventConfig.rsvpUrl;

  return (
    <div className="page">
      <h1 className="date reveal" style={{ animationDelay: revealDelay(0) }}>
        {eventConfig.dateFull}
      </h1>

      <h2 className="title reveal" style={{ animationDelay: revealDelay(1) }}>
        {eventConfig.title.startsWith("Quale profilo per il nuovo") ? (
          <>
            Quale profilo per il nuovo{" "}
            <span className="title-line">
              {eventConfig.title.slice("Quale profilo per il nuovo".length).trim()}
            </span>
          </>
        ) : (
          eventConfig.title
        )}
      </h2>

      <p className="subtitle reveal" style={{ animationDelay: revealDelay(2) }}>
        {eventConfig.subtitle.startsWith("Workshop") ? (
          <>
            <strong>Workshop</strong>
            {eventConfig.subtitle.slice("Workshop".length)}
          </>
        ) : (
          eventConfig.subtitle
        )}
      </p>

      <section
        className="details reveal"
        aria-label="Dettagli evento"
        style={{ animationDelay: revealDelay(3) }}
      >
        <p className="value location-line">
          <svg
            className="location-icon"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="currentColor"
              d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"
            />
          </svg>
          <span>{eventConfig.location}</span>
          <a
            className="directions-link"
            href={eventConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="directions-icon"
              viewBox="0 0 24 24"
              width="18"
              height="18"
              aria-hidden="true"
              focusable="false"
            >
              <path
                fill="currentColor"
                d="M21.7 11.3 12.7 2.3a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5L14 14.5z"
              />
            </svg>
            Indicazioni
          </a>
        </p>
      </section>

      <section className="agenda" aria-labelledby="agenda-heading">
        <h2
          id="agenda-heading"
          className="section-title agenda-heading reveal"
          style={{ animationDelay: revealDelay(4) }}
        >
          <svg
            className="agenda-icon"
            viewBox="0 0 24 24"
            width="22"
            height="22"
            aria-hidden="true"
            focusable="false"
          >
            <path
              fill="currentColor"
              d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10zm0-12H5V6h14v2zM7 12h5v5H7v-5z"
            />
          </svg>
          Agenda
        </h2>
        {agenda.map((item) => (
          <p
            key={item.value + item.label}
            className="detail reveal"
            style={{ animationDelay: revealDelay(4) }}
          >
            <span className={item.label ? "value" : "label agenda-solo"}>
              {item.value}
            </span>
            {item.label ? (
              <>
                <span className="agenda-dash" aria-hidden="true">
                  —
                </span>
                <span className="label">{item.label}</span>
              </>
            ) : null}
          </p>
        ))}
      </section>

      <div className="actions">
        {rsvpDisabled ? (
          <span
            className="btn btn-primary is-disabled reveal"
            style={{ animationDelay: revealDelay(5) }}
            aria-disabled="true"
            title="Link di conferma in arrivo"
          >
            Conferma presenza
          </span>
        ) : (
          <a
            className="btn btn-primary reveal"
            style={{ animationDelay: revealDelay(5) }}
            href={eventConfig.rsvpUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Conferma presenza
          </a>
        )}
        <CalendarButton />
      </div>

      <section className="meta">
        <div className="contact">
          <p className="value reveal" style={{ animationDelay: revealDelay(6) }}>
            Point of contact: {eventConfig.contactName}
          </p>
          {eventConfig.contactRole ? (
            <p
              className="contact-role reveal"
              style={{ animationDelay: revealDelay(6) }}
            >
              {eventConfig.contactRole}
            </p>
          ) : null}
          {eventConfig.contactEmail ? (
            <a
              className="contact-email reveal"
              style={{ animationDelay: revealDelay(6) }}
              href={`mailto:${eventConfig.contactEmail}`}
            >
              {eventConfig.contactEmail}
            </a>
          ) : null}
          {eventConfig.contactPhone ? (
            <a
              className="contact-phone reveal"
              style={{ animationDelay: revealDelay(6) }}
              href={`tel:${eventConfig.contactPhone.replace(/\s/g, "")}`}
            >
              {eventConfig.contactPhone}
            </a>
          ) : null}
        </div>
        <p className="promoters reveal" style={{ animationDelay: revealDelay(7) }}>
          Il workshop è promosso da {eventConfig.promoters}.
        </p>
      </section>

      <footer className="footer">
        <LogoSitePreview
          kind="mobilita"
          className="reveal"
          style={{ animationDelay: revealDelay(8) }}
        />
        <LogoSitePreview
          kind="acutis"
          className="reveal"
          style={{ animationDelay: revealDelay(8) }}
        />
      </footer>
    </div>
  );
}
