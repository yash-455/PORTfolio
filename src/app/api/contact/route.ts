import {
  DEFAULT_OWNER_EMAIL,
  isMailConfigured,
  sendContactEmails,
  validateContactInput,
} from "@/lib/contact-mail";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipSubmissions = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }

  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSeconds: number } {
  const now = Date.now();

  for (const [key, entry] of ipSubmissions.entries()) {
    if (entry.resetAt <= now) {
      ipSubmissions.delete(key);
    }
  }

  const current = ipSubmissions.get(ip);
  if (!current || current.resetAt <= now) {
    ipSubmissions.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((current.resetAt - now) / 1000),
    );
    return { allowed: false, retryAfterSeconds };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  // Silently accept bot submissions that populate the hidden honeypot field.
  if (
    body &&
    typeof body === "object" &&
    !Array.isArray(body) &&
    typeof (body as Record<string, unknown>).website === "string" &&
    ((body as Record<string, unknown>).website as string).trim().length > 0
  ) {
    return Response.json({ ok: true, autoReplySent: true }, { status: 200 });
  }

  const validation = validateContactInput(body);
  if (!validation.ok) {
    return Response.json(
      {
        ok: false,
        error: validation.error,
        fieldErrors: validation.fieldErrors,
      },
      { status: 400 },
    );
  }

  const ip = getClientIp(request);
  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    return Response.json(
      {
        ok: false,
        error: `Too many messages sent recently. Please try again in a few minutes or email ${DEFAULT_OWNER_EMAIL} directly.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  if (!isMailConfigured()) {
    console.error(
      "Contact form email delivery is not configured: missing GOOGLE_APPS_SCRIPT_URL or GOOGLE_APPS_SCRIPT_SECRET.",
    );
    return Response.json(
      {
        ok: false,
        error: `Message service is temporarily unavailable. Please email ${DEFAULT_OWNER_EMAIL} directly.`,
      },
      { status: 500 },
    );
  }

  try {
    const { autoReplySent } = await sendContactEmails({
      email: validation.data.email,
      message: validation.data.message,
    });

    return Response.json(
      { ok: true, autoReplySent },
      { status: 200 },
    );
  } catch (error) {
    console.error("Failed to send contact notification email:", error);
    return Response.json(
      {
        ok: false,
        error: `Could not send your message right now. Please try again or email ${DEFAULT_OWNER_EMAIL} directly.`,
      },
      { status: 500 },
    );
  }
}
