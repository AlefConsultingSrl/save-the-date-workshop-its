import { CalendarButton } from "@/components/CalendarButton";
import { LogoSitePreview } from "@/components/LogoSitePreview";
import { eventConfig } from "@/lib/config";

export function SaveTheDatePage() {
  const agenda = [
    { label: "Welcome coffee", value: eventConfig.welcome },
    { label: "Inizio dei lavori", value: eventConfig.start },
    { label: eventConfig.lunch, value: eventConfig.lunchTime },
    { label: "Conclusione", value: eventConfig.end },
  ];

  const rsvpDisabled = !eventConfig.rsvpUrl;

  return (
    <div className="page">
      <h1 className="date reveal" style={{ animationDelay: "0.04s" }}>
        {eventConfig.dateFull}
      </h1>

      <h2 className="title reveal" style={{ animationDelay: "0.22s" }}>
        {eventConfig.title}
      </h2>

      <p className="subtitle reveal" style={{ animationDelay: "0.4s" }}>
        {eventConfig.subtitle}
      </p>

      <section
        className="details reveal"
        aria-label="Dettagli evento"
        style={{ animationDelay: "0.58s" }}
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
        </p>
      </section>

      <section className="agenda" aria-labelledby="agenda-heading">
        <h2
          id="agenda-heading"
          className="section-title agenda-heading reveal"
          style={{ animationDelay: "0.76s" }}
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
        {agenda.map((item, index) => (
          <p
            key={item.value + item.label}
            className="detail reveal"
            style={{ animationDelay: `${0.94 + index * 0.16}s` }}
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
            style={{ animationDelay: "1.58s" }}
            aria-disabled="true"
            title="Link di conferma in arrivo"
          >
            Conferma presenza
          </span>
        ) : (
          <a
            className="btn btn-primary reveal"
            style={{ animationDelay: "1.58s" }}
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
          <p className="value reveal" style={{ animationDelay: "1.94s" }}>
            Point of contact: {eventConfig.contactName}
          </p>
          {eventConfig.contactRole ? (
            <p
              className="contact-role reveal"
              style={{ animationDelay: "2.1s" }}
            >
              {eventConfig.contactRole}
            </p>
          ) : null}
          {eventConfig.contactEmail ? (
            <a
              className="contact-email reveal"
              style={{ animationDelay: "2.26s" }}
              href={`mailto:${eventConfig.contactEmail}`}
            >
              {eventConfig.contactEmail}
            </a>
          ) : null}
        </div>
        <p className="promoters reveal" style={{ animationDelay: "2.42s" }}>
          Il workshop è promosso da {eventConfig.promoters}.
        </p>
      </section>

      <footer className="footer">
        <LogoSitePreview
          kind="mobilita"
          className="reveal"
          style={{ animationDelay: "2.58s" }}
        />
        <LogoSitePreview
          kind="aslam"
          className="reveal"
          style={{ animationDelay: "2.74s" }}
        />
        <LogoSitePreview
          kind="acutis"
          className="reveal"
          style={{ animationDelay: "2.9s" }}
        />
      </footer>
    </div>
  );
}
