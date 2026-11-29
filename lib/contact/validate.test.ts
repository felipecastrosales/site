import { describe, expect, it } from "vitest";

import { hasContactErrors, validateContact } from "./validate";

const valid = {
  name: "Felipe Sales",
  email: "felipe@example.com",
  subject: "Um assunto",
  message: "Uma mensagem longa o bastante.",
};

describe("validateContact", () => {
  it("accepts a complete message", () => {
    expect(hasContactErrors(validateContact(valid))).toBe(false);
  });

  it("requires every field", () => {
    expect(validateContact({})).toEqual({
      name: "required",
      email: "required",
      subject: "required",
      message: "required",
    });
  });

  it("rejects short and long text", () => {
    expect(
      validateContact({
        ...valid,
        name: "Al",
        subject: "Oi",
        message: "curta",
      }),
    ).toMatchObject({
      name: "short",
      subject: "short",
      message: "short",
    });

    expect(
      validateContact({
        ...valid,
        name: "A".repeat(51),
        subject: "A".repeat(61),
        message: "A".repeat(301),
      }),
    ).toMatchObject({
      name: "long",
      subject: "long",
      message: "long",
    });
  });

  it("rejects an email and text without letters", () => {
    expect(
      validateContact({
        ...valid,
        name: "1234",
        email: "felipe",
        subject: "12345",
        message: "1234567890",
      }),
    ).toMatchObject({
      name: "invalid",
      email: "invalid",
      subject: "invalid",
      message: "invalid",
    });
  });
});
