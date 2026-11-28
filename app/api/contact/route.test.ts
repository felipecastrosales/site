import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "./route";

const valid = {
  name: "Felipe Sales",
  email: "felipe@example.com",
  subject: "Um assunto",
  message: "Uma mensagem longa o bastante.",
  recaptchaToken: "token",
};

function request(body: unknown) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

afterEach(() => {
  vi.unstubAllGlobals();
  delete process.env.RECAPTCHA_SECRET_KEY;
  delete process.env.API_SEND_MAIL;
});

describe("POST /api/contact", () => {
  it("returns field errors before calling the network", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request({ name: "" }));

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toMatchObject({
      ok: false,
      errors: { name: "required" },
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("sends the existing mail payload after a passing score", async () => {
    process.env.RECAPTCHA_SECRET_KEY = "secret";
    process.env.API_SEND_MAIL = "https://mail.example/send";
    const fetchMock = vi.fn(async (url: string, init?: { body?: string }) => {
      if (String(url).includes("siteverify")) {
        return Response.json({ success: true, score: 0.9 });
      }

      void init;
      return new Response("ok", { status: 200 });
    });
    vi.stubGlobal("fetch", fetchMock);

    const response = await POST(request(valid));

    expect(response.status).toBe(200);
    const delivery = fetchMock.mock.calls[1];
    expect(delivery?.[0]).toBe("https://mail.example/send");
    expect(JSON.parse(delivery?.[1]?.body ?? "{}")).toEqual({
      sender_name: valid.name,
      source_email: valid.email,
      template_subject: valid.subject,
      template_body: valid.message,
    });
  });

  it("rejects a low recaptcha score", async () => {
    process.env.RECAPTCHA_SECRET_KEY = "secret";
    process.env.API_SEND_MAIL = "https://mail.example/send";
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => Response.json({ success: true, score: 0.2 })),
    );

    const response = await POST(request(valid));

    expect(response.status).toBe(401);
  });

  it.each([
    [401, 401, "unauthorized"],
    [429, 429, "tooMany"],
    [500, 500, "error"],
  ])("maps delivery status %s", async (upstream, status, code) => {
    process.env.RECAPTCHA_SECRET_KEY = "secret";
    process.env.API_SEND_MAIL = "https://mail.example/send";
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (String(url).includes("siteverify")) {
          return Response.json({ success: true, score: 0.9 });
        }

        return new Response("no", { status: upstream });
      }),
    );

    const response = await POST(request(valid));
    const body = await response.json();

    expect(response.status).toBe(status);
    expect(body.status).toBe(code);
  });

  it("returns an error when delivery cannot be reached", async () => {
    process.env.RECAPTCHA_SECRET_KEY = "secret";
    process.env.API_SEND_MAIL = "https://mail.example/send";
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (String(url).includes("siteverify")) {
          return Response.json({ success: true, score: 0.9 });
        }

        throw new Error("offline");
      }),
    );

    const response = await POST(request(valid));

    expect(response.status).toBe(500);
  });
});
