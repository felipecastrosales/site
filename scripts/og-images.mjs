// Makes the share images (public/og/{locale}.png, 1200×630) used for
// og:image and twitter:image. Run after changing the portrait or the lines:
//   node scripts/og-images.mjs
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { createElement as h } from "react";
import { ImageResponse } from "next/og.js";

const root = join(import.meta.dirname, "..");
const lines = {
  pt: [["Desenvolvedor", "de apps e sites"], "Fundador da Família Católica · Desenvolvedor na Sua Música"],
  en: [["App and web", "developer"], "Founder of Família Católica · Developer at Sua Música"],
  es: [["Desarrollador de", "apps y sitios web"], "Fundador de Família Católica · Desarrollador en Sua Música"],
};

const portrait = `data:image/jpeg;base64,${(await readFile(join(root, "public/felipe.jpg"))).toString("base64")}`;
const font = await readFile(
  join(root, "node_modules/next/dist/compiled/@vercel/og/Geist-Regular.ttf"),
);

await mkdir(join(root, "public/og"), { recursive: true });

for (const [locale, [title, sub]] of Object.entries(lines)) {
  const image = new ImageResponse(
    h(
      "div",
      {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#f1f4f7",
          color: "#111821",
          fontFamily: "Geist",
          padding: "0 72px",
        },
      },
      h(
        "div",
        { style: { display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 } },
        h("div", { style: { fontSize: 92, letterSpacing: -3, lineHeight: 1 } }, "Felipe Sales"),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", fontSize: 44, color: "#1f5b8c", marginTop: 28, lineHeight: 1.15 } },
          ...title.map((line) => h("div", { key: line }, line)),
        ),
        h(
          "div",
          { style: { display: "flex", flexDirection: "column", fontSize: 26, color: "#55606c", marginTop: 24, lineHeight: 1.35 } },
          ...sub.split(" · ").map((line) => h("div", { key: line }, line)),
        ),
        h("div", { style: { fontSize: 24, color: "#55606c", marginTop: 56 } }, "felipecastrosales.com"),
      ),
      h(
        "div",
        { style: { display: "flex", position: "relative", width: 400, height: 400 } },
        h("div", {
          style: {
            position: "absolute",
            left: 28,
            top: 28,
            width: 400,
            height: 400,
            borderRadius: 32,
            background: "#1f5b8c",
          },
        }),
        h("img", {
          src: portrait,
          width: 400,
          height: 400,
          style: { borderRadius: 32, objectFit: "cover" },
        }),
      ),
    ),
    {
      width: 1200,
      height: 630,
      fonts: [{ name: "Geist", data: font, weight: 400, style: "normal" }],
    },
  );

  const file = join(root, `public/og/${locale}.png`);
  await writeFile(file, Buffer.from(await image.arrayBuffer()));
  console.log(file);
}
