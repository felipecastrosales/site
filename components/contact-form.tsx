"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import {
  hasContactErrors,
  validateContact,
  type ContactField,
  type ContactInput,
  type FieldError,
} from "@/lib/contact/validate";

type Labels = Record<
  | "name"
  | "email"
  | "subject"
  | "message"
  | "send"
  | "sending"
  | "success"
  | "unauthorized"
  | "tooMany"
  | "error"
  | "nameRequired"
  | "nameShort"
  | "nameLong"
  | "nameInvalid"
  | "emailRequired"
  | "emailInvalid"
  | "subjectRequired"
  | "subjectShort"
  | "subjectLong"
  | "subjectInvalid"
  | "messageRequired"
  | "messageShort"
  | "messageLong"
  | "messageInvalid",
  string
>;

const errorKey: Record<ContactField, Record<FieldError, keyof Labels>> = {
  name: {
    required: "nameRequired",
    short: "nameShort",
    long: "nameLong",
    invalid: "nameInvalid",
  },
  email: {
    required: "emailRequired",
    short: "emailInvalid",
    long: "emailInvalid",
    invalid: "emailInvalid",
  },
  subject: {
    required: "subjectRequired",
    short: "subjectShort",
    long: "subjectLong",
    invalid: "subjectInvalid",
  },
  message: {
    required: "messageRequired",
    short: "messageShort",
    long: "messageLong",
    invalid: "messageInvalid",
  },
};

declare global {
  interface Window {
    grecaptcha?: {
      ready: (callback: () => void) => void;
      execute: (
        siteKey: string,
        options: { action: string },
      ) => Promise<string>;
    };
  }
}

let recaptchaLoader: Promise<void> | null = null;

function loadRecaptcha(siteKey: string) {
  if (!siteKey) {
    return Promise.resolve();
  }

  if (window.grecaptcha) {
    return Promise.resolve();
  }

  recaptchaLoader ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("recaptcha"));
    document.head.appendChild(script);
  });

  return recaptchaLoader;
}

async function recaptchaToken(siteKey: string) {
  await loadRecaptcha(siteKey);

  if (!siteKey || !window.grecaptcha) {
    return "";
  }

  await new Promise<void>((resolve) => {
    window.grecaptcha?.ready(() => resolve());
  });

  return window.grecaptcha.execute(siteKey, { action: "submit" });
}

const fields: Array<{
  name: ContactField;
  type?: string;
  multiline?: boolean;
  max?: number;
}> = [
  { name: "name" },
  { name: "email", type: "email" },
  { name: "subject" },
  { name: "message", multiline: true, max: 300 },
];

export function ContactForm({
  siteKey,
  labels,
}: {
  siteKey: string;
  labels: Labels;
}) {
  const [values, setValues] = useState<ContactInput>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState(validateContact({}));
  const [showErrors, setShowErrors] = useState(false);
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "unauthorized" | "tooMany" | "error"
  >("idle");
  const done = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (status === "success") {
      done.current?.focus();
    }
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateContact(values);
    setErrors(nextErrors);
    setShowErrors(true);

    if (hasContactErrors(nextErrors)) {
      setStatus("idle");
      return;
    }

    setStatus("sending");

    try {
      const token = await recaptchaToken(siteKey);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, recaptchaToken: token }),
      });
      const body = (await response.json()) as { status?: string };

      if (response.ok) {
        setStatus("success");
        return;
      }

      if (body.status === "unauthorized" || response.status === 401) {
        setStatus("unauthorized");
        return;
      }

      if (body.status === "tooMany" || response.status === 429) {
        setStatus("tooMany");
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p className="form-done" ref={done} tabIndex={-1} role="status">
        {labels.success}
      </p>
    );
  }

  const failed =
    status === "unauthorized" || status === "tooMany" || status === "error";

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {fields.map((field) => {
        const error = showErrors ? errors[field.name] : undefined;
        const errorId = `${field.name}-error`;
        const countId = `${field.name}-count`;
        const length = values[field.name].length;
        const describedBy =
          [error ? errorId : null, field.max ? countId : null]
            .filter(Boolean)
            .join(" ") || undefined;
        const shared = {
          id: field.name,
          name: field.name,
          value: values[field.name],
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy,
          onChange: (
            event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
          ) => {
            setValues((current) => ({
              ...current,
              [field.name]: event.target.value,
            }));
          },
        };

        return (
          <div className="field" key={field.name}>
            <label htmlFor={field.name}>{labels[field.name]}</label>
            {field.multiline ? (
              <textarea {...shared} rows={8} />
            ) : (
              <input
                {...shared}
                type={field.type ?? "text"}
                autoComplete={
                  field.name === "email"
                    ? "email"
                    : field.name === "name"
                      ? "name"
                      : undefined
                }
              />
            )}
            {error || field.max ? (
              <div className="field-meta small">
                {error ? (
                  <p className="field-error" id={errorId}>
                    {labels[errorKey[field.name][error]]}
                  </p>
                ) : null}
                {field.max ? (
                  <p
                    className="count"
                    id={countId}
                    data-over={length > field.max ? "true" : undefined}
                  >
                    {length}/{field.max}
                  </p>
                ) : null}
              </div>
            ) : null}
          </div>
        );
      })}
      {failed ? (
        <p className="form-status" role="alert">
          {labels[status]}
        </p>
      ) : null}
      <button type="submit" disabled={status === "sending"}>
        {status === "sending" ? labels.sending : labels.send}
      </button>
    </form>
  );
}
