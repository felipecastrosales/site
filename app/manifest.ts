import type { MetadataRoute } from "next";

import { siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} · Desenvolvedor de apps e sites`,
    short_name: siteName,
    description:
      "Felipe Sales, desenvolvedor de aplicativos iOS e Android, sites e apps desktop. Fundador da Família Católica.",
    start_url: "/",
    display: "browser",
    background_color: "#f1f4f7",
    theme_color: "#1f5b8c",
    lang: "pt-BR",
    icons: [
      { src: "/icon.png", sizes: "any", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
