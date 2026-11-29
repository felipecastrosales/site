export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactField = keyof ContactInput;

export type FieldError = "required" | "short" | "long" | "invalid";

const letter = /[A-Za-z]/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function textError(
  value: string,
  min: number,
  max: number,
): FieldError | undefined {
  if (!value) {
    return "required";
  }

  if (value.length < min) {
    return "short";
  }

  if (value.length > max) {
    return "long";
  }

  if (!letter.test(value)) {
    return "invalid";
  }
}

export function validateContact(
  input: Partial<ContactInput>,
): Partial<Record<ContactField, FieldError>> {
  const name = (input.name ?? "").trim();
  const email = (input.email ?? "").trim();
  const subject = (input.subject ?? "").trim();
  const message = (input.message ?? "").trim();
  const errors: Partial<Record<ContactField, FieldError>> = {};

  const nameError = textError(name, 3, 50);
  const subjectError = textError(subject, 5, 60);
  const messageError = textError(message, 10, 300);

  if (nameError) {
    errors.name = nameError;
  }

  if (!email) {
    errors.email = "required";
  } else if (!emailPattern.test(email)) {
    errors.email = "invalid";
  }

  if (subjectError) {
    errors.subject = subjectError;
  }

  if (messageError) {
    errors.message = messageError;
  }

  return errors;
}

export function hasContactErrors(
  errors: Partial<Record<ContactField, FieldError>>,
) {
  return Object.keys(errors).length > 0;
}
