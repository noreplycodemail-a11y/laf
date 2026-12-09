/* ==========================================
   LABELS (re-used in templates)
========================================== */
const LABELS = {
  registration: "Registration Only",
  registration_plus_stay: "Registration + Stay",
  laa_members: "LAA Members",
  non_laa_members: "Non-LAA Members",
  students: "Students",
  supporting_organisation: "Supporting Organisation",
  other_architects: "Other Architects",
  early_bird: "Early Bird",
  standard: "Standard",
  govt_sponsored_architects: "Govt. Sponsored Architects",
  architects: "Architects",
  accompanying_partner_spouse: "Accompanying Partner / Spouse",
  accompanying_child_under_10: "Accompanying Child (under 10 yrs)",
  accompanying_child_over_10: "Accompanying Child (over 10 yrs)",
  package_a: "Package A (20th Jan)",
  package_b: "Package B (21st Jan)",
  package_c: "Package C (20th–23rd Jan)",
};

const BRAND = {
  primary: "#a92200",
  primaryDark: "#8a1c00",
  success: "#16a34a",
  danger: "#dc2626",
  warning: "#f59e0b",
  ink: "#111827",
  muted: "#6b7280",
  border: "#e5e7eb",
  soft: "#f9fafb",
};

/* ==========================================
   SAFE HTML ESCAPE
========================================== */
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[c])
  );

/* ==========================================
   UTILS
========================================== */
const formatINR = (n) =>
  n === 0 ? "FREE" : `₹ ${Number(n || 0).toLocaleString("en-IN")}`;

const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const fullName = (s1) =>
  `${s1?.title || ""} ${s1?.full_name || ""}`.trim() || "Applicant";

/* ==========================================
   BASE LAYOUT
========================================== */
const baseLayout = ({
  preheader,
  headerTitle,
  headerSubtitle,
  headerColor = BRAND.primary,
  body,
}) => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>${esc(headerTitle)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${esc(preheader || "")}</div>

  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f4f4f7;padding:24px 12px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.05);">

          <tr>
            <td style="background-color:${headerColor};padding:30px 28px 24px;text-align:center;">
              <h1 style="margin:0;color:#ffffff;font-size:22px;font-weight:700;letter-spacing:0.3px;line-height:1.3;">
                ${esc(headerTitle)}
              </h1>
              ${
                headerSubtitle
                  ? `<p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:13px;line-height:1.4;">${esc(headerSubtitle)}</p>`
                  : ""
              }
            </td>
          </tr>

          <tr>
            <td style="padding:28px 28px 8px;">
              ${body}
            </td>
          </tr>

          <tr>
            <td style="background-color:${BRAND.soft};padding:18px 28px;border-top:1px solid ${BRAND.border};text-align:center;">
              <p style="margin:0 0 4px;color:${BRAND.muted};font-size:12px;font-weight:600;">
                Lucknow Architecture Festival 2027
              </p>
              <p style="margin:0;color:#9ca3af;font-size:11px;line-height:1.5;">
                This is an automated email. Please do not reply directly.
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

/* ==========================================
   REUSABLE BLOCKS
========================================== */
const infoTable = (rows) => `
<table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:${BRAND.soft};border:1px solid ${BRAND.border};border-radius:10px;margin:16px 0 22px;">
  ${rows
    .map(
      ([label, value], i) => `
    <tr>
      <td style="padding:11px 16px;border-bottom:${i < rows.length - 1 ? `1px solid ${BRAND.border}` : "none"};font-size:12px;color:${BRAND.muted};width:45%;">
        ${esc(label)}
      </td>
      <td style="padding:11px 16px;border-bottom:${i < rows.length - 1 ? `1px solid ${BRAND.border}` : "none"};font-size:13px;color:${BRAND.ink};font-weight:600;text-align:right;">
        ${esc(value)}
      </td>
    </tr>
  `
    )
    .join("")}
</table>
`;

const reasonBox = (reason) =>
  reason
    ? `
<div style="background-color:#fef2f2;border:1px solid #fecaca;border-radius:10px;padding:14px 16px;margin:0 0 20px;">
  <p style="margin:0 0 6px;color:#991b1b;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;">
    Reason
  </p>
  <p style="margin:0;color:#7f1d1d;font-size:13px;line-height:1.55;">
    ${esc(reason)}
  </p>
</div>`
    : "";

const button = (text, href, color = BRAND.primary) => `
<table cellpadding="0" cellspacing="0" border="0" style="margin:22px 0;">
  <tr>
    <td align="left">
      <a href="${esc(href)}" style="display:inline-block;padding:11px 22px;background-color:${color};color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;border-radius:8px;">
        ${esc(text)}
      </a>
    </td>
  </tr>
</table>
`;

const paragraph = (text, color = BRAND.ink, size = 14) => `
<p style="margin:0 0 14px;color:${color};font-size:${size}px;line-height:1.6;">
  ${text}
</p>
`;

const h2 = (text) => `
<h2 style="margin:0 0 12px;color:${BRAND.ink};font-size:17px;font-weight:700;line-height:1.4;">
  ${esc(text)}
</h2>
`;

/* ==========================================
   1. REGISTRATION SUCCESS
========================================== */
export const registrationSuccessEmail = (doc) => {
  const s1 = doc.step1 || {};
  const s2 = doc.step2 || {};

  const rows = [
    ["Registration ID", String(doc._id).slice(-8).toUpperCase()],
    ["Name", fullName(s1)],
    ["Email", s1.email],
    ["Phone", s1.phone],
    ["Registration Type", LABELS[s1.registration_type] || s1.registration_type],
    ["Membership Type", LABELS[s1.membership_type] || s1.membership_type],
  ];
  if (s1.membership_type === "non_laa_members") {
    rows.push([
      "Sub-Category",
      LABELS[s1.non_laa_sub_type] || s1.non_laa_sub_type,
    ]);
  }
  if (s1.registration_type === "registration_plus_stay") {
    rows.push([
      "Stay Category",
      LABELS[s1.stay_category] || s1.stay_category,
    ]);
    rows.push(["Package", LABELS[s1.package] || s1.package]);
  }
  rows.push(["Pricing Tier", LABELS[s1.pricing_type] || s1.pricing_type]);
  rows.push(["Amount", formatINR(s1.price)]);
  if (s2.utr_number) rows.push(["UTR / Txn ID", s2.utr_number]);

  return {
    subject: "Registration Received — Lucknow Architecture Festival 2027",
    html: baseLayout({
      preheader: `Hi ${fullName(s1)}, your registration has been received.`,
      headerTitle: "Registration Received",
      headerSubtitle: "Lucknow Architecture Festival 2027",
      headerColor: BRAND.primary,
      body: `
        ${h2(`Hello ${fullName(s1)},`)}
        ${paragraph(
          "Thank you for registering for the <strong>Lucknow Architecture Festival 2027</strong>. We have received your submission and our team will now verify your payment details."
        )}
        ${infoTable(rows)}
        ${paragraph(
          "<strong>What happens next?</strong>",
          BRAND.ink,
          13
        )}
        ${paragraph(
          s1.price === 0
            ? "Your registration is <strong>free</strong> under the Early Bird offer. Our team will review your application and update you shortly."
            : "Our admin team will verify your payment within <strong>24–48 hours</strong>. Once verified, your application will move to the review stage.",
          BRAND.muted,
          13
        )}
        ${paragraph(
          "If you have any questions, please reply to this email or contact us at the numbers listed on our website.",
          BRAND.muted,
          13
        )}
      `,
    }),
  };
};

/* ==========================================
   2. PAYMENT VERIFIED
========================================== */
export const paymentVerifiedEmail = (doc) => {
  const s1 = doc.step1 || {};

  const rows = [
    ["Registration ID", String(doc._id).slice(-8).toUpperCase()],
    ["Name", fullName(s1)],
    ["Amount Verified", formatINR(s1.price)],
    ["Verified On", formatDate(doc.payment_status_actionAt)],
  ];

  return {
    subject: "Payment Verified — Lucknow Architecture Festival 2027",
    html: baseLayout({
      preheader: "Your payment has been successfully verified.",
      headerTitle: "Payment Verified ✓",
      headerSubtitle: "Lucknow Architecture Festival 2027",
      headerColor: BRAND.success,
      body: `
        ${h2(`Great news, ${fullName(s1)}!`)}
        ${paragraph(
          "Your payment has been <strong>successfully verified</strong> by our team. Your application is now under final review."
        )}
        ${infoTable(rows)}
        ${paragraph(
          "<strong>What happens next?</strong>",
          BRAND.ink,
          13
        )}
        ${paragraph(
          "Our team will review your application and confirm your registration shortly. You will receive another email once your application is approved.",
          BRAND.muted,
          13
        )}
      `,
    }),
  };
};

/* ==========================================
   3. PAYMENT REJECTED
========================================== */
export const paymentRejectedEmail = (doc) => {
  const s1 = doc.step1 || {};

  const rows = [
    ["Registration ID", String(doc._id).slice(-8).toUpperCase()],
    ["Name", fullName(s1)],
    ["Amount", formatINR(s1.price)],
    ["Status", "Payment Rejected"],
  ];

  return {
    subject: "Payment Could Not Be Verified — LAF 2027",
    html: baseLayout({
      preheader: "Action required: Your payment could not be verified.",
      headerTitle: "Payment Rejected",
      headerSubtitle: "Action required",
      headerColor: BRAND.danger,
      body: `
        ${h2(`Hi ${fullName(s1)},`)}
        ${paragraph(
          "We were unable to verify the payment details submitted with your registration. Please review the reason below and take the necessary action."
        )}
        ${reasonBox(doc.payment_rejection_reason)}
        ${infoTable(rows)}
        ${paragraph(
          "<strong>What should you do?</strong>",
          BRAND.ink,
          13
        )}
        ${paragraph(
          "Please re-upload a clear copy of your payment receipt or contact us with the correct transaction details. If you believe this is a mistake, reply to this email with your UTR / transaction ID.",
          BRAND.muted,
          13
        )}
      `,
    }),
  };
};

/* ==========================================
   4. APPLICATION APPROVED
========================================== */
export const applicationApprovedEmail = (doc) => {
  const s1 = doc.step1 || {};

  const rows = [
    ["Registration ID", String(doc._id).slice(-8).toUpperCase()],
    ["Name", fullName(s1)],
    ["Registration Type", LABELS[s1.registration_type] || s1.registration_type],
    ["Amount Paid", formatINR(s1.price)],
  ];

  return {
    subject: "🎉 Your Registration is Approved — LAF 2027",
    html: baseLayout({
      preheader: "Congratulations! Your registration has been approved.",
      headerTitle: "Application Approved 🎉",
      headerSubtitle: "Welcome to Lucknow Architecture Festival 2027",
      headerColor: BRAND.success,
      body: `
        ${h2(`Congratulations, ${fullName(s1)}!`)}
        ${paragraph(
          "We are delighted to inform you that your registration for the <strong>Lucknow Architecture Festival 2027</strong> has been <strong>approved</strong>."
        )}
        ${infoTable(rows)}
        ${paragraph(
          "<strong>What's next?</strong>",
          BRAND.ink,
          13
        )}
        ${paragraph(
          "You will receive event details, venue information, and your entry pass closer to the festival date. Keep an eye on your inbox.",
          BRAND.muted,
          13
        )}
        ${paragraph(
          "Thank you for being a part of the festival. We look forward to seeing you there!",
          BRAND.muted,
          13
        )}
      `,
    }),
  };
};

/* ==========================================
   5. APPLICATION REJECTED
========================================== */
export const applicationRejectedEmail = (doc) => {
  const s1 = doc.step1 || {};

  const rows = [
    ["Registration ID", String(doc._id).slice(-8).toUpperCase()],
    ["Name", fullName(s1)],
    ["Status", "Not Approved"],
  ];

  return {
    subject: "Application Status Update — LAF 2027",
    html: baseLayout({
      preheader: "Update regarding your registration application.",
      headerTitle: "Application Not Approved",
      headerSubtitle: "Lucknow Architecture Festival 2027",
      headerColor: BRAND.danger,
      body: `
        ${h2(`Hi ${fullName(s1)},`)}
        ${paragraph(
          "After careful review, we regret to inform you that your registration application for the <strong>Lucknow Architecture Festival 2027</strong> could not be approved."
        )}
        ${reasonBox(doc.rejection_reason)}
        ${infoTable(rows)}
        ${paragraph(
          "<strong>What can you do?</strong>",
          BRAND.ink,
          13
        )}
        ${paragraph(
          "If you believe this decision was made in error or would like to appeal, please reply to this email with additional information and our team will review your case.",
          BRAND.muted,
          13
        )}
        ${paragraph(
          "We appreciate your interest in the festival and wish you the best.",
          BRAND.muted,
          13
        )}
      `,
    }),
  };
};