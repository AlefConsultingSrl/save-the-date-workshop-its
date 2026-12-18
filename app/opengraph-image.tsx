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

const agenda = [
  { value: eventConfig.welcome, label: "Welcome coffee" },
  { value: eventConfig.start, label: "Inizio dei lavori" },
  { value: eventConfig.lunchTime, label: eventConfig.lunch },
  { value: eventConfig.end, label: "Conclusione" },
];

function svgDataUri(svg: string) {
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}

export default async function Image() {
  const [hagridExtra, hagridBold, inter, mobilitaSvg, aslamPng, acutisPng] =
    await Promise.all([
      readFile(join(process.cwd(), "app/fonts/Hagrid-Extrabold.ttf")),
      readFile(join(process.cwd(), "app/fonts/Hagrid-Bold.ttf")),
      readFile(join(process.cwd(), "app/fonts/Inter-Regular.ttf")),
      readFile(join(process.cwd(), "public/assets/mobilita-logo.svg"), "utf8"),
      readFile(join(process.cwd(), "public/assets/aslam-logo.png")),
      readFile(join(process.cwd(), "public/assets/acutis-logo.png")),
    ]);

  const mobilitaSrc = svgDataUri(
    mobilitaSvg.replaceAll("#002169", "#ffffff"),
  );
  const aslamSrc = `data:image/png;base64,${aslamPng.toString("base64")}`;
  const acutisSrc = `data:image/png;base64,${acutisPng.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          position: "relative",
          padding: "40px 64px 0",
          background:
            "linear-gradient(160deg, #00144a 0%, #002169 48%, #003a8c 100%)",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "22px",
            gap: "16px",
          }}
        >
          <img src={mobilitaSrc} width={190} height={43} alt="" />
          <img src={aslamSrc} width={150} height={33} alt="" />
          <img src={acutisSrc} width={168} height={57} alt="" />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Hagrid",
              fontWeight: 800,
              fontSize: 120,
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
              fontSize: 42,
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
              fontSize: 22,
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
            flexDirection: "column",
            gap: "8px",
            marginTop: "22px",
            paddingTop: "18px",
            borderTop: "1px solid rgba(255,255,255,0.18)",
          }}
        >
          <div
            style={{
              display: "flex",
              fontFamily: "Inter",
              fontWeight: 600,
              fontSize: 24,
              color: "#ffffff",
              filter: "blur(1.4px)",
              opacity: 0.88,
            }}
          >
            {eventConfig.location}
          </div>
          {agenda.map((item, index) => {
            const blur = 2.6 + index * 1.8;
            const opacity = 0.72 - index * 0.14;
            return (
              <div
                key={item.value}
                style={{
                  display: "flex",
                  fontFamily: "Inter",
                  fontWeight: item.label ? 400 : 600,
                  fontSize: 22,
                  color: "#f4f8fc",
                  filter: `blur(${blur}px)`,
                  opacity,
                }}
              >
                {item.label ? `${item.value} — ${item.label}` : item.value}
              </div>
            );
          })}
        </div>

        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 240,
            display: "flex",
            background:
              "linear-gradient(to bottom, rgba(0,20,74,0) 0%, rgba(0,33,105,0.45) 48%, rgba(0,20,74,0.92) 100%)",
          }}
        />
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
      ],
    },
  );
}
