import nodemailer from "nodemailer";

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

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getGmailCredentials() {
  const user = process.env.GMAIL_USER?.trim() || DEFAULT_OWNER_EMAIL;
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "").trim() || "";
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || user;

  return { user, pass, toEmail };
}

export function isMailConfigured(): boolean {
  const { user, pass } = getGmailCredentials();
  return Boolean(user && pass);
}

function createGmailTransporter() {
  const { user, pass } = getGmailCredentials();

  if (!user || !pass) {
    throw new Error(
      "Missing GMAIL_USER or GMAIL_APP_PASSWORD environment variable.",
    );
  }

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user,
      pass,
    },
  });
}

/**
 * Send the portfolio owner notification first, then send the visitor auto-reply.
 */
export async function sendContactEmails(input: {
  email: string;
  message: string;
}): Promise<{ autoReplySent: boolean }> {
  const { user, toEmail } = getGmailCredentials();
  const transporter = createGmailTransporter();

  const escapedEmail = escapeHtml(input.email);
  const escapedMessage = escapeHtml(input.message);
  const submittedAt = `${new Date().toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  })} IST`;

  await transporter.sendMail({
    from: `"Portfolio Contact" <${user}>`,
    to: toEmail,
    replyTo: input.email,
    subject: `New portfolio message from ${input.email}`,
    text: [
      "You received a new message from your portfolio contact page.",
      "",
      `From: ${input.email}`,
      `Received: ${submittedAt}`,
      "",
      "Message:",
      input.message,
    ].join("\n"),
    html: `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #22201d; max-width: 600px; margin: 0 auto; line-height: 1.6;">
        <h2 style="font-size: 18px; margin: 0 0 16px;">New Portfolio Message</h2>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
          <tr>
            <td style="padding: 6px 0; color: #6e6962; width: 90px; vertical-align: top;">From</td>
            <td style="padding: 6px 0;"><a href="mailto:${escapedEmail}" style="color: #22201d;">${escapedEmail}</a></td>
          </tr>
          <tr>
            <td style="padding: 6px 0; color: #6e6962; vertical-align: top;">Received</td>
            <td style="padding: 6px 0;">${escapeHtml(submittedAt)}</td>
          </tr>
        </table>
        <div style="border: 1px solid #e6e2d8; border-radius: 12px; padding: 16px; background: #fbf9f4;">
          <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #6e6962; margin-bottom: 8px;">Message</div>
          <div style="white-space: pre-wrap;">${escapedMessage}</div>
        </div>
      </div>
    `,
  });

  try {
    await transporter.sendMail({
      from: `"Yash Patel" <${user}>`,
      to: input.email,
      replyTo: user,
      subject: "Thank you for reaching out — Yash Patel",
      text: [
        "Hello,",
        "",
        "Thank you for connecting. I have received your message and will be in touch with you within 24 hours.",
        "",
        "Best regards,",
        "Yash Patel",
        "",
        "---",
        "Your message:",
        input.message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #22201d; max-width: 600px; margin: 0 auto; line-height: 1.6;">
          <p style="margin: 0 0 14px;">Hello,</p>
          <p style="margin: 0 0 14px;">
            Thank you for connecting. I have received your message and will be in touch with you within 24 hours.
          </p>
          <p style="margin: 0 0 24px;">
            Best regards,<br />
            <strong>Yash Patel</strong>
          </p>
          <div style="border-top: 1px solid #e6e2d8; padding-top: 14px; color: #6e6962; font-size: 13px;">
            <div style="margin-bottom: 6px;">Your message:</div>
            <div style="white-space: pre-wrap;">${escapedMessage}</div>
          </div>
        </div>
      `,
    });

    return { autoReplySent: true };
  } catch (error) {
    console.error("Failed to send contact auto-reply:", error);
    return { autoReplySent: false };
  }
}
