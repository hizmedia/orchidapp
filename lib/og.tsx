import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Shared 1200 x 630 link-preview image: one of Orchid's own photos under navy, the
// Lady Justice mark, a gold kicker, the page title and the address. Rendered at build time.
export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

export async function ogImage({
  kicker,
  title,
  subtitle,
  path,
  photo = "platform-workflow.jpg",
}: {
  kicker: string;
  title: string;
  subtitle: string;
  path: string;
  photo?: string;
}) {
  // Paths stay scoped to their folders so only these files are bundled with the image route.
  const [regular, semibold, photoBuf, markBuf] = await Promise.all([
    readFile(join(process.cwd(), "public", "orchid", "fonts", "HostGrotesk_Regular.ttf")),
    readFile(join(process.cwd(), "public", "orchid", "fonts", "HostGrotesk_SemiBold.ttf")),
    readFile(join(process.cwd(), "public", "orchid", photo)),
    readFile(join(process.cwd(), "public", "orchid", "orchid-symbol.png")),
  ]);
  const bg = `data:image/jpeg;base64,${photoBuf.toString("base64")}`;
  const mark = `data:image/png;base64,${markBuf.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", backgroundColor: "#0b1837", fontFamily: "Host" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bg} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: "flex",
            backgroundImage: "linear-gradient(90deg, rgba(11,24,55,0.97) 0%, rgba(11,24,55,0.92) 58%, rgba(11,24,55,0.6) 100%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "52px 64px", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={mark} alt="" width={64} height={64} style={{ width: 64, height: 64 }} />
            <div style={{ fontSize: 30, color: "#FAF8FC", fontWeight: 600, letterSpacing: -0.5 }}>Orchid AI</div>
            <div style={{ width: 1, height: 26, backgroundColor: "rgba(250,248,252,0.35)" }} />
            <div style={{ fontSize: 18, letterSpacing: 4, color: "#D1AC5B", fontWeight: 400 }}>BY HIZMEDIA</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 880 }}>
            <div style={{ fontSize: 22, letterSpacing: 5, color: "#D1AC5B", textTransform: "uppercase", fontWeight: 600 }}>{kicker}</div>
            <div style={{ marginTop: 18, fontSize: title.length > 34 ? 60 : 72, lineHeight: 1.04, color: "#FAF8FC", fontWeight: 600, letterSpacing: -1.5 }}>{title}</div>
            <div style={{ marginTop: 22, fontSize: 27, lineHeight: 1.4, color: "rgba(250,248,252,0.82)", fontWeight: 400 }}>{subtitle}</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 56, height: 4, backgroundColor: "#D1AC5B" }} />
            <div style={{ fontSize: 22, color: "rgba(250,248,252,0.75)", fontWeight: 400 }}>{`orchid.hizmedia.com${path === "/" ? "" : path}`}</div>
          </div>
        </div>
      </div>
    ),
    {
      ...ogSize,
      fonts: [
        { name: "Host", data: regular, style: "normal", weight: 400 },
        { name: "Host", data: semibold, style: "normal", weight: 600 },
      ],
    }
  );
}
