import { NextResponse } from "next/server";

import {
  hasContactErrors,
  validateContact,
  type ContactInput,
} from "@/lib/contact/validate";

const verifyUrl = "https://www.google.com/recaptcha/api/siteverify";

type Payload = Partial<ContactInput> & {
  recaptchaToken?: string;
};

function jsonError(status: number, body: Record<string, unknown>) {
  return NextResponse.json({ ok: false, ...body }, { status });
}

export async function POST(request: Request) {
  let payload: Payload;

  try {
    payload = (await request.json()) as Payload;
  } catch {
    return jsonError(400, { status: "error" });
  }

  const errors = validateContact(payload);

  if (hasContactErrors(errors)) {
    return jsonError(400, { errors });
  }

  const secret = process.env.RECAPTCHA_SECRET_KEY;
  const endpoint = process.env.API_SEND_MAIL;
  const token = payload.recaptchaToken?.trim() ?? "";

  if (!secret || !endpoint || !token) {
    return jsonError(401, { status: "unauthorized" });
  }

  const verificationBody = new URLSearchParams({
    secret,
    response: token,
  });

  let verification: { success?: boolean; score?: number };

  try {
    const response = await fetch(verifyUrl, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: verificationBody,
    });
    verification = (await response.json()) as {
      success?: boolean;
      score?: number;
    };
  } catch {
    return jsonError(500, { status: "error" });
  }

  if (!verification.success || (verification.score ?? 0) < 0.5) {
    return jsonError(401, { status: "unauthorized" });
  }

  let delivery: Response;

  try {
    delivery = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        sender_name: payload.name?.trim(),
        source_email: payload.email?.trim(),
        template_subject: payload.subject?.trim(),
        template_body: payload.message?.trim(),
      }),
    });
  } catch {
    return jsonError(500, { status: "error" });
  }

  if (delivery.status === 401) {
    return jsonError(401, { status: "unauthorized" });
  }

  if (delivery.status === 429) {
    return jsonError(429, { status: "tooMany" });
  }

  if (!delivery.ok) {
    return jsonError(500, { status: "error" });
  }

  return NextResponse.json({ ok: true });
}
