export const DEFAULT_OWNER_EMAIL = "patelyash8938@gmail.com";
export const MAX_EMAIL_LENGTH = 254;
export const MAX_MESSAGE_LENGTH = 5000;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHAR_PATTERN = /[\r\n]/;

export interface ContactPayload {
  email: string;
  message: string;
  website: string;
}

export interface ContactFieldErrors {
  email?: string;
  message?: string;
}

export type ValidationResult =
  | { ok: true; data: ContactPayload }
  | { ok: false; error: string; fieldErrors: ContactFieldErrors };

/**
 * Validate and normalize an incoming contact form submission.
 */
export function validateContactInput(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {
      ok: false,
      error: "Invalid request payload.",
      fieldErrors: {},
    };
  }

  const record = raw as Record<string, unknown>;
  const rawEmail = typeof record.email === "string" ? record.email.trim() : "";
  const rawMessage =
    typeof record.message === "string" ? record.message.trim() : "";
  const website =
    typeof record.website === "string" ? record.website.trim() : "";

  const fieldErrors: ContactFieldErrors = {};

  if (!rawEmail) {
    fieldErrors.email = "Please enter your email address.";
  } else if (
    rawEmail.length > MAX_EMAIL_LENGTH ||
    CONTROL_CHAR_PATTERN.test(rawEmail) ||
    !EMAIL_PATTERN.test(rawEmail)
  ) {
    fieldErrors.email =
      "Enter an email address in the format you@example.com.";
  }

  if (!rawMessage) {
    fieldErrors.message = "Please enter a message.";
  } else if (rawMessage.length > MAX_MESSAGE_LENGTH) {
    fieldErrors.message = `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }

  if (fieldErrors.email || fieldErrors.message) {
    return {
      ok: false,
      error:
        fieldErrors.email ||
        fieldErrors.message ||
        "Please check the form fields.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      email: rawEmail,
      message: rawMessage,
      website,
    },
  };
}

function isValidHttpsUrl(value: string): boolean {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function getAppsScriptConfig() {
  const url = process.env.GOOGLE_APPS_SCRIPT_URL?.trim() || "";
  const secret = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim() || "";
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_OWNER_EMAIL;

  return { url, secret, toEmail };
}

export function isMailConfigured(): boolean {
  const { url, secret } = getAppsScriptConfig();
  return isValidHttpsUrl(url) && Boolean(secret);
}

interface AppsScriptResponse {
  ok?: boolean;
  autoReplySent?: boolean;
  error?: string;
}

/**
 * Forward the validated contact submission to the Google Apps Script Web App,
 * which sends the owner notification first and then the visitor auto-reply.
 */
export async function sendContactEmails(input: {
  email: string;
  message: string;
}): Promise<{ autoReplySent: boolean }> {
  const { url, secret, toEmail } = getAppsScriptConfig();

  if (!isValidHttpsUrl(url) || !secret) {
    throw new Error(
      "Missing or invalid GOOGLE_APPS_SCRIPT_URL or GOOGLE_APPS_SCRIPT_SECRET environment variable.",
    );
  }

  const submittedAt = `${new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  })} IST`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret,
      email: input.email,
      message: input.message,
      toEmail,
      submittedAt,
    }),
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
  });

  const rawBody = await response.text();
  let payload: AppsScriptResponse | null = null;

  try {
    payload = JSON.parse(rawBody) as AppsScriptResponse;
  } catch {
    throw new Error(
      `Apps Script returned a non-JSON response (HTTP ${response.status}). Check that the Web App is deployed with access set to "Anyone".`,
    );
  }

  if (!response.ok || !payload?.ok) {
    throw new Error(
      payload?.error ||
        `Apps Script request failed with HTTP ${response.status}.`,
    );
  }

  return { autoReplySent: Boolean(payload.autoReplySent) };
}
