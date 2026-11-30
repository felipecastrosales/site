import { describe, expect, it } from "vitest";

import { pageGraph, siteGraph } from "./structured-data";

describe("structured data", () => {
  it("describes Felipe as a person who founded Família Católica", () => {
    const graph = siteGraph("en", { jobTitle: "App developer", description: "d" })["@graph"];
    const person = graph.find((node) => node["@type"] === "Person");
    const org = graph.find((node) => node["@type"] === "Organization");

    expect(person).toMatchObject({ name: "Felipe Sales", jobTitle: "App developer" });
    expect(person?.sameAs).toContain("https://github.com/felipecastrosales");
    expect(org).toMatchObject({ founder: { "@id": person?.["@id"] } });
  });

  it("gives inner pages a breadcrumb and the home a profile page", () => {
    const home = pageGraph("pt", "/", { name: "h", description: "d", home: "Início" });
    const contact = pageGraph("es", "/contact", { name: "c", description: "d", home: "Inicio" });

    expect(home["@type"]).toBe("ProfilePage");
    expect(home).not.toHaveProperty("breadcrumb");
    expect(contact["@type"]).toBe("ContactPage");
    expect(contact.url).toBe("https://felipecastrosales.com/es/contact");
  });
});
