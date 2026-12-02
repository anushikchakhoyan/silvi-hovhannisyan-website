import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

async function loadLogoFont() {
  const css = await fetch(
    "https://fonts.googleapis.com/css2?family=Luckiest+Guy&display=swap"
  ).then((res) => res.text());

  const fontUrl = css.match(/src: url\((.+?)\) format\('(woff2|truetype|opentype)'\)/)?.[1];
  if (!fontUrl) return null;

  return fetch(fontUrl).then((res) => res.arrayBuffer());
}

export default async function Icon() {
  const fontData = await loadLogoFont();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "9999px",
          background: "#c42d27",
          color: "#ffffff",
          fontFamily: fontData ? '"Luckiest Guy", sans-serif' : "sans-serif",
          fontSize: 18,
          letterSpacing: "0.03em",
          lineHeight: 1,
        }}
      >
        Ktav
      </div>
    ),
    {
      ...size,
      fonts: fontData
        ? [
            {
              name: "Luckiest Guy",
              data: fontData,
              style: "normal",
              weight: 400,
            },
          ]
        : [],
    }
  );
}