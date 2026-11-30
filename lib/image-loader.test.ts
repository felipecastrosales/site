import { describe, expect, it } from "vitest";

import imageLoader from "./image-loader";
import variants from "./image-variants.json";

describe("image loader", () => {
  it("serves the smallest copy at least as wide as asked", () => {
    expect(imageLoader({ src: "/felipe.jpg", width: 500 })).toBe(variants["/felipe.jpg"]["640"]);
    expect(imageLoader({ src: "/felipe.jpg", width: 64 })).toBe(variants["/felipe.jpg"]["128"]);
    expect(imageLoader({ src: "/felipe.jpg", width: 3840 })).toBe(variants["/felipe.jpg"]["1080"]);
  });

  it("leaves images without copies alone", () => {
    expect(imageLoader({ src: "/other.png", width: 640 })).toBe("/other.png");
  });
});
