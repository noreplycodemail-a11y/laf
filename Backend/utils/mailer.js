import nodemailer from "nodemailer";

/* ==========================================
   TRANSPORTER — Gmail App Password
========================================== */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/* ==========================================
   VERIFY ON STARTUP (non-blocking)
========================================== */
transporter
  .verify()
  .then(() => console.log("✅ Mailer is ready"))
  .catch((err) =>
    console.error("❌ Mailer verification failed:", err.message)
  );

/* ==========================================
   SEND EMAIL — never throws
========================================== */
export const sendEmail = async ({ to, subject, html, text, replyTo, cc }) => {
  try {
    if (!to || !subject || !html) {
      console.warn("⚠️ sendEmail skipped: missing to/subject/html");
      return { success: false, error: "Missing required fields" };
    }

    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM || process.env.SMTP_USER,
      to,
      cc: cc || undefined,
      subject,
      html,
      text:
        text ||
        html
          .replace(/<[^>]*>/g, " ")
          .replace(/\s+/g, " ")
          .trim(),
      replyTo: replyTo || undefined,
    });

    console.log(`📧 Email sent: ${info.messageId} → ${to}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`❌ Email failed → ${to}:`, error.message);
    return { success: false, error: error.message };
  }
};