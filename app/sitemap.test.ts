import { describe, expect, it } from "vitest";

import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists the twelve localized urls", () => {
    const entries = sitemap();

    expect(entries).toHaveLength(12);
    expect(entries.map((entry) => entry.url)).toEqual(
      expect.arrayContaining([
        "https://felipecastrosales.com",
        "https://felipecastrosales.com/contact",
        "https://felipecastrosales.com/en",
        "https://felipecastrosales.com/en/contact",
        "https://felipecastrosales.com/es/content",
      ]),
    );
  });
});
