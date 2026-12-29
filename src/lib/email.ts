export interface EmailPayload {
  to: string;
  subject: string;
  text: string;
}

/**
 * Modular email notification helper.
 * When SMTP credentials are configured in .env, wire your preferred provider (Nodemailer/Resend/SES).
 * In local environments without SMTP, notifications are safely logged to server console.
 */
export async function sendNotificationEmail(payload: EmailPayload): Promise<{ queued: boolean; mode: string }> {
  const configured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER);
  if (!configured) {
    console.info("[WHITEFIRE EMAIL - DEV LOG]", {
      to: payload.to,
      subject: payload.subject,
      preview: payload.text.slice(0, 140),
    });
    return { queued: true, mode: "console-log" };
  }
  // Ready for SMTP/Resend integration in production deployment
  console.info("[WHITEFIRE EMAIL - SMTP READY]", payload.subject, "->", payload.to);
  return { queued: true, mode: "smtp-configured" };
}
