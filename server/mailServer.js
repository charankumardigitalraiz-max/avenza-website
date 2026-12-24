import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import multer from "multer";
import nodemailer from "nodemailer";
import { isMongoConfigured, saveFormSubmission } from "./db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, "..");

// Lightweight .env loader (no extra dependency needed)
const envPath = path.join(ROOT_DIR, ".env");
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

const PORT = Number(process.env.PORT || process.env.MAIL_PORT || 3001);
const MAIL_TO = process.env.MAIL_TO || "avenzainnovationsolutions@gmail.com";
const SMTP_HOST = process.env.SMTP_HOST || "smtp.gmail.com";
const SMTP_PORT = Number(process.env.SMTP_PORT || 587);
const SMTP_SECURE = process.env.SMTP_SECURE === "true" || SMTP_PORT === 465;
const SMTP_USER = process.env.SMTP_USER || MAIL_TO;
const SMTP_PASS = process.env.SMTP_PASS || "";
const MAIL_FROM_NAME = process.env.MAIL_FROM_NAME || "Avenza Website";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_CV_EXTS = new Set([".pdf", ".doc", ".docx"]);

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const formatTimestamp = () => {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date()) + " IST";
  } catch {
    return new Date().toISOString();
  }
};

/**
 * Clean, minimal, executive HTML email template (table layout + inline CSS).
 */
const buildEmailTemplate = ({
  badge,
  title,
  subtitle,
  preheader,
  rows = [],
  messageLabel,
  messageBody,
  ctaLabel,
  ctaHref,
}) => {
  const timestamp = formatTimestamp();

  const rowsHtml = rows
    .map(
      ({ label, value, href, isBadge }, idx) => `
      <tr>
        <td style="padding: 12px 0; width: 130px; vertical-align: top; font-size: 13px; color: #64748B; border-bottom: 1px solid #F1F5F9;">
          ${escapeHtml(label)}
        </td>
        <td style="padding: 12px 0; vertical-align: top; font-size: 14px; font-weight: 500; color: #0F172A; word-break: break-word; border-bottom: 1px solid #F1F5F9;">
          ${
            href
              ? `<a href="${escapeHtml(href)}" style="color: #0284C7; text-decoration: none;">${escapeHtml(value)}</a>`
              : isBadge
                ? `<span style="display: inline-block; background-color: #F1F5F9; color: #334155; border: 1px solid #E2E8F0; padding: 2px 9px; border-radius: 4px; font-size: 12px; font-weight: 500;">${escapeHtml(value)}</span>`
                : escapeHtml(value)
          }
        </td>
      </tr>`
    )
    .join("");

  const messageSection = messageBody
    ? `
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top: 24px;">
        <tr>
          <td style="font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: #64748B; padding-bottom: 10px;">
            ${escapeHtml(messageLabel || "Message")}
          </td>
        </tr>
        <tr>
          <td style="background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 6px; padding: 16px 18px; font-size: 14px; line-height: 1.65; color: #1E293B; white-space: pre-wrap;">${escapeHtml(messageBody)}</td>
        </tr>
      </table>`
    : "";

  const ctaSection =
    ctaLabel && ctaHref
      ? `
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin-top: 28px;">
        <tr>
          <td style="border-radius: 6px; background-color: #0F172A;">
            <a href="${escapeHtml(ctaHref)}" style="display: inline-block; padding: 11px 22px; font-size: 13px; font-weight: 600; color: #FFFFFF; text-decoration: none; border-radius: 6px;">
              ${escapeHtml(ctaLabel)}
            </a>
          </td>
        </tr>
      </table>`
      : "";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #0F172A; -webkit-font-smoothing: antialiased;">
  <!-- Hidden Inbox Preheader -->
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0; mso-hide: all;">
    ${escapeHtml(preheader || subtitle || title)}
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #F8FAFC; padding: 40px 16px;">
    <tr>
      <td align="center">
        <!-- Main Card -->
        <table role="presentation" width="580" cellspacing="0" cellpadding="0" border="0" style="width: 100%; max-width: 580px; background-color: #FFFFFF; border: 1px solid #E2E8F0; border-radius: 8px; overflow: hidden;">
          <!-- Top Accent Line -->
          <tr>
            <td style="height: 3px; background-color: #0284C7; font-size: 0; line-height: 0;">&nbsp;</td>
          </tr>

          <!-- Clean Header -->
          <tr>
            <td style="padding: 32px 36px 24px 36px; border-bottom: 1px solid #E2E8F0;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td style="font-size: 13px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; color: #0F172A;">
                    Avenza Innovation Solutions
                  </td>
                  <td align="right" style="font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #0284C7;">
                    ${escapeHtml(badge)}
                  </td>
                </tr>
              </table>

              <h1 style="margin: 20px 0 6px 0; font-size: 20px; font-weight: 600; line-height: 1.35; color: #0F172A; letter-spacing: -0.01em;">
                ${escapeHtml(title)}
              </h1>
              ${
                subtitle
                  ? `<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #64748B;">${escapeHtml(subtitle)}</p>`
                  : ""
              }
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 24px 36px 32px 36px;">
              <!-- Minimal Ruled Key-Value Details -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse: collapse;">
                ${rowsHtml}
              </table>

              ${messageSection}
              ${ctaSection}

              <p style="margin: 28px 0 0 0; font-size: 12px; color: #94A3B8;">
                Submitted ${escapeHtml(timestamp)}
              </p>
            </td>
          </tr>

          <!-- Minimal Footer -->
          <tr>
            <td style="padding: 20px 36px; background-color: #F8FAFC; border-top: 1px solid #E2E8F0;">
              <p style="margin: 0 0 4px 0; font-size: 11px; line-height: 1.5; color: #64748B;">
                #808, 8th floor, Manjeera Majestic Commercial, KPHB-JNTU road, Hyderabad 500085
              </p>
              <p style="margin: 0; font-size: 11px; color: #64748B;">
                <a href="tel:+918978928833" style="color: #64748B; text-decoration: none;">+91 8978928833</a>
                &nbsp;&middot;&nbsp;
                <a href="mailto:avenzainnovationsolutions@gmail.com" style="color: #64748B; text-decoration: none;">avenzainnovationsolutions@gmail.com</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
};

const createTransporter = () => {
  if (!SMTP_PASS) {
    return null;
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
};

const sendEmail = async ({ subject, html, text, replyTo, attachments }) => {
  const transporter = createTransporter();
  if (!transporter) {
    throw new Error(
      "SMTP_PASS is not configured. Add your Gmail App Password to .env and restart the server."
    );
  }

  await transporter.sendMail({
    from: `"${MAIL_FROM_NAME}" <${SMTP_USER}>`,
    to: MAIL_TO,
    replyTo,
    subject,
    text,
    html,
    attachments,
  });
};

const app = express();
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_CV_EXTS.has(ext)) {
      cb(new Error("Only PDF, DOC, and DOCX files are allowed."));
      return;
    }
    cb(null, true);
  },
});

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    smtpConfigured: Boolean(SMTP_PASS),
    mongoConfigured: isMongoConfigured(),
    mailTo: MAIL_TO,
  });
});

// 1. Contact Form
app.post("/api/contact", async (req, res) => {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim();
    const phone = String(req.body?.phone || "").trim();
    const message = String(req.body?.message || "").trim();

    if (!name || name.length < 2) {
      return res.status(400).json({ success: false, error: "Full name is required (min 2 characters)." });
    }
    const digits = phone.replace(/\D/g, "");
    if (!phone || !/^[+\d\s\-()]+$/.test(phone) || digits.length < 10 || digits.length > 15) {
      return res.status(400).json({ success: false, error: "Please enter a valid phone number (10–15 digits)." });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({ success: false, error: "Please enter a valid email address." });
    }
    if (!message || message.length < 10) {
      return res.status(400).json({ success: false, error: "Project details must be at least 10 characters." });
    }

    const text = [
      "New Contact Form Submission",
      "---------------------------",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "",
      "Message:",
      message,
    ].join("\n");

    const html = buildEmailTemplate({
      badge: "Contact Inquiry",
      title: `New message from ${name}`,
      subtitle: "Someone submitted the project inquiry form on your website.",
      preheader: `${name} (${email}): ${message.slice(0, 90)}`,
      rows: [
        { label: "Full Name", value: name },
        { label: "Email", value: email, href: `mailto:${email}` },
        { label: "Phone", value: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
      ],
      messageLabel: "Project Details",
      messageBody: message,
      ctaLabel: `Reply to ${name}`,
      ctaHref: `mailto:${email}?subject=${encodeURIComponent("Re: Your inquiry with Avenza Innovation Solutions")}`,
    });

    try {
      await saveFormSubmission("contacts", { name, email, phone, message });
    } catch (dbErr) {
      console.error("[/api/contact] MongoDB save error:", dbErr);
    }

    await sendEmail({
      subject: `New Contact Inquiry from ${name}`,
      text,
      html,
      replyTo: `${name} <${email}>`,
    });

    return res.json({ success: true, message: "Message sent successfully." });
  } catch (err) {
    console.error("[/api/contact] Error:", err);
    return res.status(500).json({
      success: false,
      error: err.message || "Unable to send message right now.",
    });
  }
});

// 2. Career Application Form (with CV attachment)
app.post("/api/apply", (req, res) => {
  upload.single("cv")(req, res, async (uploadErr) => {
    if (uploadErr) {
      return res.status(400).json({
        success: false,
        error:
          uploadErr.code === "LIMIT_FILE_SIZE"
            ? "CV file must be smaller than 5 MB."
            : uploadErr.message || "File upload failed.",
      });
    }

    try {
      const name = String(req.body?.name || "").trim();
      const email = String(req.body?.email || "").trim();
      const whyApplying = String(req.body?.why_applying || "").trim();

      if (!name || name.length < 2) {
        return res.status(400).json({ success: false, error: "Full name is required." });
      }
      if (!email || !EMAIL_REGEX.test(email)) {
        return res.status(400).json({ success: false, error: "Please enter a valid email address." });
      }
      if (!whyApplying) {
        return res.status(400).json({ success: false, error: "Please tell us why you are applying." });
      }
      if (!req.file) {
        return res.status(400).json({ success: false, error: "Please upload your CV file (.pdf, .doc, or .docx)." });
      }

      const safeFileName = req.file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");

      const text = [
        "New Career Application",
        "----------------------",
        `Name: ${name}`,
        `Email: ${email}`,
        `CV Attached: ${safeFileName}`,
        "",
        "Why are you applying:",
        whyApplying,
      ].join("\n");

      const html = buildEmailTemplate({
        badge: "Career Application",
        title: `New application from ${name}`,
        subtitle: "A candidate submitted an application with their CV attached.",
        preheader: `${name} applied with CV: ${safeFileName}`,
        rows: [
          { label: "Candidate", value: name },
          { label: "Email", value: email, href: `mailto:${email}` },
          { label: "CV Attached", value: safeFileName, isBadge: true },
        ],
        messageLabel: "Why Are You Applying?",
        messageBody: whyApplying,
        ctaLabel: `Reply to ${name}`,
        ctaHref: `mailto:${email}?subject=${encodeURIComponent("Re: Your application at Avenza Innovation Solutions")}`,
      });

      try {
        await saveFormSubmission("applications", {
          name,
          email,
          whyApplying,
          cv: {
            filename: safeFileName,
            contentType: req.file.mimetype,
            size: req.file.size,
            data: req.file.buffer,
          },
        });
      } catch (dbErr) {
        console.error("[/api/apply] MongoDB save error:", dbErr);
      }

      await sendEmail({
        subject: `New Job Application from ${name}`,
        text,
        html,
        replyTo: `${name} <${email}>`,
        attachments: [
          {
            filename: safeFileName,
            content: req.file.buffer,
            contentType: req.file.mimetype,
          },
        ],
      });

      return res.json({ success: true, message: "Application submitted successfully." });
    } catch (err) {
      console.error("[/api/apply] Error:", err);
      return res.status(500).json({
        success: false,
        error: err.message || "Unable to submit application right now.",
      });
    }
  });
});

// 3. Lead Generation Form
app.post("/api/lead", async (req, res) => {
  try {
    const name = String(req.body?.name || "").trim();
    const email = String(req.body?.email || "").trim();

    if (!name || name.length < 2) {
      return res.status(400).json({ success: false, error: "Please enter your name." });
    }
    if (!email || !EMAIL_REGEX.test(email)) {
      return res.status(400).json({ success: false, error: "Please enter a valid email address." });
    }

    const text = [
      "New Lead Form Submission",
      "------------------------",
      `Name: ${name}`,
      `Email: ${email}`,
    ].join("\n");

    const html = buildEmailTemplate({
      badge: "New Lead",
      title: `Free checklist request from ${name}`,
      subtitle: "A visitor requested your architecture & security checklist.",
      preheader: `${name} (${email}) requested the free checklist`,
      rows: [
        { label: "Name", value: name },
        { label: "Email", value: email, href: `mailto:${email}` },
      ],
      ctaLabel: `Follow up with ${name}`,
      ctaHref: `mailto:${email}?subject=${encodeURIComponent("Your Free Checklist from Avenza Innovation Solutions")}`,
    });

    try {
      await saveFormSubmission("leads", { name, email });
    } catch (dbErr) {
      console.error("[/api/lead] MongoDB save error:", dbErr);
    }

    await sendEmail({
      subject: `New Free Checklist Lead: ${name}`,
      text,
      html,
      replyTo: `${name} <${email}>`,
    });

    return res.json({ success: true, message: "Request received successfully." });
  } catch (err) {
    console.error("[/api/lead] Error:", err);
    return res.status(500).json({
      success: false,
      error: err.message || "Unable to submit request right now.",
    });
  }
});

// Serve built Vite SPA in production
const distDir = path.join(ROOT_DIR, "dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    res.sendFile(path.join(distDir, "index.html"));
  });
}

app.listen(PORT, () => {
  console.log(`Mail server running on http://localhost:${PORT}`);
  if (!SMTP_PASS) {
    console.warn(
      "[Warning] SMTP_PASS is empty. Add your Gmail App Password to .env before sending emails."
    );
  }
  if (!isMongoConfigured()) {
    console.warn(
      "[Warning] MONGODB_URI is empty. Form submissions will not be stored in MongoDB."
    );
  }
});
