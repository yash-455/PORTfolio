const DEFAULT_OWNER_EMAIL = "patelyash8938@gmail.com";
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const CONTROL_CHAR_PATTERN = /[\r\n]/;

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function constantTimeEquals(a, b) {
  if (typeof a !== "string" || typeof b !== "string") {
    return false;
  }
  const len = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < len; i++) {
    const ca = i < a.length ? a.charCodeAt(i) : 0;
    const cb = i < b.length ? b.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

function formatFallbackTimestamp() {
  return (
    Utilities.formatDate(new Date(), "Asia/Kolkata", "dd MMM yyyy, h:mm a") +
    " IST"
  );
}

function doGet() {
  return jsonResponse({
    ok: false,
    error: "Method not allowed. Send a POST request.",
  });
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request body." });
    }

    let payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (_) {
      return jsonResponse({ ok: false, error: "Invalid JSON payload." });
    }

    if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
      return jsonResponse({ ok: false, error: "Invalid request payload." });
    }

    const expectedSecret =
      PropertiesService.getScriptProperties().getProperty("WEBHOOK_SECRET");
    if (!expectedSecret) {
      return jsonResponse({
        ok: false,
        error: "Server misconfigured: missing WEBHOOK_SECRET script property.",
      });
    }

    const providedSecret =
      typeof payload.secret === "string" ? payload.secret.trim() : "";
    if (!constantTimeEquals(providedSecret, expectedSecret.trim())) {
      return jsonResponse({ ok: false, error: "Unauthorized." });
    }

    const email = typeof payload.email === "string" ? payload.email.trim() : "";
    const message =
      typeof payload.message === "string" ? payload.message.trim() : "";
    const toEmailCandidate =
      typeof payload.toEmail === "string" ? payload.toEmail.trim() : "";
    const toEmail =
      toEmailCandidate &&
      toEmailCandidate.length <= MAX_EMAIL_LENGTH &&
      !CONTROL_CHAR_PATTERN.test(toEmailCandidate) &&
      EMAIL_PATTERN.test(toEmailCandidate)
        ? toEmailCandidate
        : DEFAULT_OWNER_EMAIL;
    const submittedAt =
      typeof payload.submittedAt === "string" && payload.submittedAt.trim()
        ? payload.submittedAt.trim()
        : formatFallbackTimestamp();

    if (
      !email ||
      email.length > MAX_EMAIL_LENGTH ||
      CONTROL_CHAR_PATTERN.test(email) ||
      !EMAIL_PATTERN.test(email)
    ) {
      return jsonResponse({ ok: false, error: "Invalid sender email address." });
    }

    if (!message || message.length > MAX_MESSAGE_LENGTH) {
      return jsonResponse({ ok: false, error: "Invalid message content." });
    }

    const escapedEmail = escapeHtml(email);
    const escapedMessage = escapeHtml(message);
    const escapedTimestamp = escapeHtml(submittedAt);

    // 1. Send notification email to portfolio owner.
    MailApp.sendEmail({
      to: toEmail,
      replyTo: email,
      name: "Yash Patel",
      subject: "New portfolio message from " + email,
      body: [
        "You received a new message from your portfolio contact page.",
        "",
        "From: " + email,
        "Received: " + submittedAt,
        "",
        "Message:",
        message,
      ].join("\n"),
      htmlBody: [
        '<div style="font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif; color: #22201d; line-height: 1.6;">',
        '  <p style="margin: 0 0 12px;"><strong>New Portfolio Message</strong></p>',
        '  <p style="margin: 0 0 6px;">From: <a href="mailto:' +
          escapedEmail +
          '" style="color: #22201d;">' +
          escapedEmail +
          "</a></p>",
        '  <p style="margin: 0 0 16px;">Received: ' + escapedTimestamp + "</p>",
        '  <div style="border: 1px solid #e6e2d8; border-radius: 10px; padding: 14px; background: #fbf9f4; max-width: 600px;">',
        '    <div style="white-space: pre-wrap;">' + escapedMessage + "</div>",
        "  </div>",
        "</div>",
      ].join("\n"),
    });

    // 2. Send confirmation auto-reply to the visitor.
    try {
      MailApp.sendEmail({
        to: email,
        name: "Yash Patel",
        subject: "Message received — Yash Patel",
        body: [
          "Hello,",
          "",
          "Thank you for your message through my portfolio website. I have received it and will get back to you within 24 hours.",
          "",
          "Best regards,",
          "Yash Patel",
        ].join("\n"),
        htmlBody: [
          '<div style="font-family: -apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, sans-serif; color: #22201d; line-height: 1.6;">',
          '  <p style="margin: 0 0 12px;">Hello,</p>',
          '  <p style="margin: 0 0 12px;">',
          "    Thank you for your message through my portfolio website. I have received it and will get back to you within 24 hours.",
          "  </p>",
          '  <p style="margin: 0;">',
          "    Best regards,<br />",
          "    Yash Patel",
          "  </p>",
          "</div>",
        ].join("\n"),
      });

      return jsonResponse({ ok: true, autoReplySent: true });
    } catch (autoReplyError) {
      console.error("Failed to send contact auto-reply:", autoReplyError);
      return jsonResponse({ ok: true, autoReplySent: false });
    }
  } catch (error) {
    console.error("Failed to process contact webhook:", error);
    return jsonResponse({
      ok: false,
      error: error && error.message ? error.message : "Failed to send email.",
    });
  }
}
