import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { eventConfig } from "@/lib/config";

export const alt = `${eventConfig.title} — ${eventConfig.dateFull}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  const [hagridExtra, hagridBold, inter, interSemi] = await Promise.all([
    readFile(join(process.cwd(), "app/fonts/Hagrid-Extrabold.ttf")),
    readFile(join(process.cwd(), "app/fonts/Hagrid-Bold.ttf")),
    readFile(join(process.cwd(), "app/fonts/Inter-Regular.ttf")),
    readFile(join(process.cwd(), "app/fonts/Inter-SemiBold.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(160deg, #00144a 0%, #002169 48%, #003a8c 100%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Hagrid",
              fontWeight: 800,
              fontSize: 84,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              color: "#fbba00",
            }}
          >
            {eventConfig.dateFull}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Hagrid",
              fontWeight: 700,
              fontSize: 46,
              lineHeight: 1.12,
              color: "#ffffff",
              maxWidth: 980,
            }}
          >
            {eventConfig.title}
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Inter",
              fontWeight: 400,
              fontSize: 24,
              lineHeight: 1.35,
              color: "#fbba00",
              maxWidth: 920,
            }}
          >
            {eventConfig.subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: "24px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontFamily: "Inter",
                fontWeight: 600,
                fontSize: 22,
                color: "#ffffff",
              }}
            >
              {eventConfig.location}
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Inter",
                fontWeight: 400,
                fontSize: 20,
                color: "rgba(244,248,252,0.72)",
              }}
            >
              {eventConfig.welcome} Welcome coffee — {eventConfig.start} Inizio
              dei lavori — {eventConfig.end} Conclusione
            </div>
          </div>
          <div
            style={{
              display: "flex",
              fontFamily: "Inter",
              fontWeight: 600,
              fontSize: 20,
              color: "#009fe3",
            }}
          >
            {eventConfig.lunch}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Hagrid",
          data: hagridExtra,
          style: "normal",
          weight: 800,
        },
        {
          name: "Hagrid",
          data: hagridBold,
          style: "normal",
          weight: 700,
        },
        {
          name: "Inter",
          data: inter,
          style: "normal",
          weight: 400,
        },
        {
          name: "Inter",
          data: interSemi,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );
}
