"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 5000;

interface FieldErrors {
  email?: string;
  message?: string;
}

function validateEmail(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Please enter your email address.";
  }
  if (trimmed.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(trimmed)) {
    return "Enter an email address in the format you@example.com.";
  }
  return undefined;
}

function validateMessage(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return "Please enter a message.";
  }
  if (trimmed.length > MAX_MESSAGE_LENGTH) {
    return `Message must be ${MAX_MESSAGE_LENGTH} characters or fewer.`;
  }
  return undefined;
}

export function ContactForm() {
  const emailId = useId();
  const emailHintId = useId();
  const emailErrorId = useId();
  const messageId = useId();
  const messageErrorId = useId();
  const honeypotId = useId();

  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [edited, setEdited] = useState({ email: false, message: false });
  const [blurred, setBlurred] = useState({ email: false, message: false });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [serverFieldErrors, setServerFieldErrors] = useState<FieldErrors>({});

  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [liveErrorAnnouncement, setLiveErrorAnnouncement] = useState("");

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) {
        clearTimeout(announceTimerRef.current);
      }
    };
  }, []);

  const clientEmailError = validateEmail(email);
  const clientMessageError = validateMessage(message);

  const showEmailError = Boolean(
    serverFieldErrors.email ||
      ((submitAttempted || (blurred.email && edited.email)) &&
        clientEmailError),
  );
  const showMessageError = Boolean(
    serverFieldErrors.message ||
      ((submitAttempted || (blurred.message && edited.message)) &&
        clientMessageError),
  );

  const emailErrorText = serverFieldErrors.email ?? clientEmailError;
  const messageErrorText = serverFieldErrors.message ?? clientMessageError;

  const scheduleErrorAnnouncement = (label: string, errorText?: string) => {
    if (!errorText) return;
    if (announceTimerRef.current) {
      clearTimeout(announceTimerRef.current);
    }
    setLiveErrorAnnouncement("");
    announceTimerRef.current = setTimeout(() => {
      setLiveErrorAnnouncement(`${label}: ${errorText}`);
    }, 450);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setEdited((prev) => ({ ...prev, email: true }));
    if (serverFieldErrors.email) {
      setServerFieldErrors((prev) => ({ ...prev, email: undefined }));
    }
    if (status !== "idle" && status !== "submitting") {
      setStatus("idle");
      setFeedbackMessage("");
    }
    if (!validateEmail(value)) {
      setLiveErrorAnnouncement("");
    }
  };

  const handleMessageChange = (value: string) => {
    setMessage(value);
    setEdited((prev) => ({ ...prev, message: true }));
    if (serverFieldErrors.message) {
      setServerFieldErrors((prev) => ({ ...prev, message: undefined }));
    }
    if (status !== "idle" && status !== "submitting") {
      setStatus("idle");
      setFeedbackMessage("");
    }
    if (!validateMessage(value)) {
      setLiveErrorAnnouncement("");
    }
  };

  const handleEmailBlur = () => {
    if (!edited.email) return;
    setBlurred((prev) => ({ ...prev, email: true }));
    const err = validateEmail(email);
    if (err) {
      scheduleErrorAnnouncement("Email", err);
    }
  };

  const handleMessageBlur = () => {
    if (!edited.message) return;
    setBlurred((prev) => ({ ...prev, message: true }));
    const err = validateMessage(message);
    if (err) {
      scheduleErrorAnnouncement("Message", err);
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    setSubmitAttempted(true);
    setServerFieldErrors({});
    setFeedbackMessage("");

    const nextEmailError = validateEmail(email);
    const nextMessageError = validateMessage(message);

    if (nextEmailError) {
      emailInputRef.current?.focus();
      return;
    }

    if (nextMessageError) {
      messageInputRef.current?.focus();
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        autoReplySent?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
      } | null;

      if (!response.ok || !payload?.ok) {
        if (payload?.fieldErrors) {
          setServerFieldErrors(payload.fieldErrors);
          if (payload.fieldErrors.email) {
            emailInputRef.current?.focus();
          } else if (payload.fieldErrors.message) {
            messageInputRef.current?.focus();
          }
        }
        setStatus("error");
        setFeedbackMessage(
          payload?.error ||
            "Could not send your message right now. Please try again or email patelyash8938@gmail.com directly.",
        );
        return;
      }

      setEmail("");
      setMessage("");
      setWebsite("");
      setEdited({ email: false, message: false });
      setBlurred({ email: false, message: false });
      setSubmitAttempted(false);
      setServerFieldErrors({});
      setLiveErrorAnnouncement("");
      setStatus("success");
      setFeedbackMessage(
        payload.autoReplySent === false
          ? "Your message has been delivered to Yash Patel. A confirmation email could not be sent to that address, so please double-check it if you need a reply."
          : "Message sent! A confirmation email has been sent to you, and I will connect within 24 hours.",
      );
    } catch {
      setStatus("error");
      setFeedbackMessage(
        "Network error while sending your message. Please check your connection and try again.",
      );
    }
  };

  const isSubmitting = status === "submitting";
  const emailDescribedBy = showEmailError
    ? `${emailHintId} ${emailErrorId}`
    : emailHintId;

  return (
    <div className="rounded-2xl border border-border bg-foreground/[0.03] p-6 sm:p-8 max-w-2xl">
      <h2 className="text-xs uppercase tracking-widest text-muted font-mono mb-6">
        Send a Message
      </h2>

      <form
        method="POST"
        action="/api/contact"
        noValidate
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <div className="visually-hidden" aria-hidden="true">
          <label htmlFor={honeypotId}>Website</label>
          <input
            id={honeypotId}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor={emailId}
            className="block text-sm font-sans font-medium text-foreground"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <span
            id={emailHintId}
            className="block text-xs font-sans text-muted mt-1 mb-2"
          >
            Format: you@example.com
          </span>
          <input
            ref={emailInputRef}
            id={emailId}
            name="email"
            type="email"
            required
            maxLength={MAX_EMAIL_LENGTH}
            autoComplete="email"
            inputMode="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            enterKeyHint="next"
            value={email}
            onChange={(event) => handleEmailChange(event.target.value)}
            onBlur={handleEmailBlur}
            aria-invalid={showEmailError ? "true" : "false"}
            aria-describedby={emailDescribedBy}
            placeholder="you@example.com"
            className="contact-control w-full min-h-[48px] rounded-xl border border-border bg-background/80 px-4 py-3 font-sans text-base text-foreground placeholder:text-muted/60"
          />
          {showEmailError && emailErrorText && (
            <p
              id={emailErrorId}
              className="mt-2 flex items-start gap-2 text-xs font-sans text-red-700 dark:text-red-400"
            >
              <AlertCircle
                size={14}
                className="shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{emailErrorText}</span>
            </p>
          )}
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-4 mb-2">
            <label
              htmlFor={messageId}
              className="block text-sm font-sans font-medium text-foreground"
            >
              Message <span aria-hidden="true">*</span>
            </label>
            <span className="text-xs font-mono text-muted">
              {message.length}/{MAX_MESSAGE_LENGTH}
            </span>
          </div>
          <textarea
            ref={messageInputRef}
            id={messageId}
            name="message"
            required
            rows={5}
            maxLength={MAX_MESSAGE_LENGTH}
            value={message}
            onChange={(event) => handleMessageChange(event.target.value)}
            onBlur={handleMessageBlur}
            aria-invalid={showMessageError ? "true" : "false"}
            aria-describedby={showMessageError ? messageErrorId : undefined}
            placeholder="Write your message here..."
            className="contact-control w-full min-h-[136px] resize-y rounded-xl border border-border bg-background/80 px-4 py-3 font-sans text-base text-foreground placeholder:text-muted/60 leading-relaxed"
          />
          {showMessageError && messageErrorText && (
            <p
              id={messageErrorId}
              className="mt-2 flex items-start gap-2 text-xs font-sans text-red-700 dark:text-red-400"
            >
              <AlertCircle
                size={14}
                className="shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{messageErrorText}</span>
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-xl bg-foreground text-background font-sans text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2
                  size={16}
                  className="animate-spin"
                  aria-hidden="true"
                />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <Send size={15} aria-hidden="true" />
                <span>Send message</span>
              </>
            )}
          </button>
          <p className="text-xs font-sans text-muted">
            You&apos;ll receive a confirmation email right away.
          </p>
        </div>

        <div aria-live="polite" className="visually-hidden">
          {liveErrorAnnouncement}
        </div>

        {feedbackMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`rounded-xl border px-4 py-3 text-sm font-sans flex items-start gap-2.5 ${
              status === "success"
                ? "border-emerald-700/25 bg-emerald-500/10 text-emerald-900 dark:border-emerald-400/25 dark:text-emerald-200"
                : "border-red-700/25 bg-red-500/10 text-red-900 dark:border-red-400/25 dark:text-red-200"
            }`}
          >
            {status === "success" ? (
              <CheckCircle2
                size={18}
                className="shrink-0 mt-0.5"
                aria-hidden="true"
              />
            ) : (
              <AlertCircle
                size={18}
                className="shrink-0 mt-0.5"
                aria-hidden="true"
              />
            )}
            <span>{feedbackMessage}</span>
          </div>
        )}
      </form>
    </div>
  );
}
