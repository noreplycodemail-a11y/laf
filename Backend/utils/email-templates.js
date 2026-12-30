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
  package_a: "Package A (22nd Jan 2027)",
  package_b: "Package B (23rd Jan 2027)",
  package_c: "Package C (22nd & 23rd Jan 2027)",
  package_d: "Package D (23rd & 24th Jan 2027)",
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
  footerTitle = "Lucknow Architecture Festival 2027",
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
                ${esc(footerTitle)}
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

const buildRegistrationDetails = (doc) => {
  const s1 = doc.step1 || {};
  const s2 = doc.step2 || {};
  const isFree = s1.price == null || s1.price === 0;

  const rows = [
    ["Registration ID", String(doc._id).slice(-8).toUpperCase()],
    ["Full Name", fullName(s1)],
    ["Email", s1.email],
    ["Phone", s1.phone],
  ];

  if (s1.coa_number) rows.push(["COA Number", s1.coa_number]);
 if (s1.firm_name_and_address) {
  rows.push([
    s1.membership_type === "students"
      ? "College Name & Address"
      : "Firm Name & Address",
    s1.firm_name_and_address,
  ]);
}

  rows.push([
    "Registration Type",
    LABELS[s1.registration_type] || s1.registration_type,
  ]);
  rows.push([
    "Membership Type",
    LABELS[s1.membership_type] || s1.membership_type,
  ]);

  if (s1.membership_type === "non_laa_members" && s1.non_laa_sub_type) {
    rows.push([
      "Sub-Category",
      LABELS[s1.non_laa_sub_type] || s1.non_laa_sub_type,
    ]);
  }

  if (s1.membership_type === "laa_members") {
    if (s1.proposer_laa_name) {
      rows.push(["Proposer LAA Member", s1.proposer_laa_name]);
    }
    if (s1.laa_membership_no) {
      rows.push(["LAA Membership No", s1.laa_membership_no]);
    }
  }

  if (s1.membership_type === "students") {
  if (s1.faculty_name) {
    rows.push([
      "Faculty Reference Name (Must Be an LAA Member)",
      s1.faculty_name,
    ]);
  }
  if (s1.faculty_number) {
    rows.push(["Faculty Number", s1.faculty_number]);
  }
}

  if (s1.registration_type === "registration_plus_stay") {
    const stayCategories = Array.isArray(s1.stay_category)
      ? s1.stay_category
      : s1.stay_category
        ? [s1.stay_category]
        : [];
    if (stayCategories.length) {
      rows.push([
        "Stay Categories",
        stayCategories.map((category) => LABELS[category] || category).join(", "),
      ]);
    }
    if (s1.package) {
      rows.push(["Package", LABELS[s1.package] || s1.package]);
    }
  }

  rows.push(["Pricing Tier", LABELS[s1.pricing_type] || s1.pricing_type]);
  rows.push(["Amount", isFree ? "Free" : formatINR(s1.price)]);
  rows.push(["Payment Status", isFree ? "Free Entry" : "Paid"]);

  if (!isFree && s2.txn_id) {
    rows.push(["Transaction / Payment ID", s2.txn_id]);
  }
  if (!isFree && (s2.payment_date || doc.payment_status_actionAt)) {
    rows.push([
      "Payment Date",
      formatDate(s2.payment_date || doc.payment_status_actionAt),
    ]);
  }
  if (s2.utr_number) rows.push(["UTR / Cheque No", s2.utr_number]);
  rows.push(["Registered On", formatDate(doc.createdAt || new Date())]);

  const docs = [];
  const coaUrl = s1.coa_certificate?.url || s1.coa_certificate?.public_url;
  if (coaUrl) {
    docs.push({
      label: "COA Certificate",
      name: s1.coa_certificate?.name || "View COA Certificate",
      url: coaUrl,
    });
  }

  const studentIdUrl = s1.student_id?.url || s1.student_id?.public_url;
if (studentIdUrl) {
  docs.push({
    label: "Student ID",
    name: s1.student_id?.name || "View Student ID",
    url: studentIdUrl,
  });
}
  const receiptUrl = s2.payment_receipt?.url || s2.payment_receipt?.public_url;
  if (receiptUrl) {
    docs.push({
      label: "Payment Receipt",
      name: s2.payment_receipt?.name || "View Payment Receipt",
      url: receiptUrl,
    });
  }

  return { rows, docs, isFree, s1 };
};

const documentsBox = (docs) =>
  docs.length
    ? `
<div style="background-color:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px;padding:14px 16px;margin:0 0 20px;">
  <p style="margin:0 0 8px;color:#166534;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;">
    Uploaded Documents
  </p>
  ${docs
    .map(
      (d) => `
    <div style="margin:8px 0 0;padding:12px 14px;background-color:#ffffff;border:1px solid ${BRAND.border};border-radius:8px;">
      <p style="margin:0 0 4px;color:${BRAND.ink};font-size:13px;font-weight:700;">
        ${esc(d.label)}
      </p>
      <p style="margin:0 0 10px;color:${BRAND.muted};font-size:12px;line-height:1.5;word-break:break-word;">
        ${esc(d.name)}
      </p>
      <a href="${esc(d.url)}" target="_blank" rel="noreferrer" style="display:inline-block;padding:8px 14px;background-color:${BRAND.success};color:#ffffff;font-size:12px;font-weight:700;text-decoration:none;border-radius:6px;">
        Download file
      </a>
    </div>`
    )
    .join("")}
</div>`
    : "";

/* ==========================================
   1. REGISTRATION SUCCESSFUL (USER)
========================================== */
export const registrationSuccessEmail = (doc) => {
  const s1 = doc.step1 || {};
  const s2 = doc.step2 || {};
  const isFree = s1.price == null || s1.price === 0;
  const registrationId = doc._id
    ? String(doc._id).slice(-8).toUpperCase()
    : "—";
  // const paymentId = s2.txn_id ? String(s2.txn_id).slice(-8) : "—";
  const paymentId = s2.txn_id || "—";
  const membershipCategory =
    s1.membership_type === "non_laa_members" && s1.non_laa_sub_type
      ? `${LABELS[s1.membership_type]} (${LABELS[s1.non_laa_sub_type] || s1.non_laa_sub_type})`
      : LABELS[s1.membership_type] || s1.membership_type || "—";
  const registrationDetails = [
    `Participant Name: ${esc(s1.full_name || "—")}`,
    `Registration ID: ${esc(registrationId)}`,
    `Membership Category: ${esc(membershipCategory)}`,
    `Registration Type: ${esc(LABELS[s1.registration_type] || s1.registration_type || "—")}`,
    `Selected Package: ${esc(LABELS[s1.package] || s1.package || "—")}`,
    `Registration Amount: ${esc(formatINR(s1.price))}`,
    `Payment Status: ${isFree ? "FREE ENTRY" : "SUCCESSFUL"}`,
    `Payment ID: ${esc(paymentId)}`,
    `Payment Date: ${esc(formatDate(s2.payment_date || doc.payment_status_actionAt))}`,
  ].join("<br />");

  return {
    subject: "Registration Confirmed – Lucknow Architecture Festival 3.O",
    html: baseLayout({
      preheader: `Your registration for Lucknow Architecture Festival 3.O is confirmed.`,
      headerTitle: "Registration Confirmation",
      headerSubtitle: "Lucknow Architecture Festival 3.O",
      headerColor: BRAND.success,
      footerTitle: "Lucknow Architecture Festival 3.O",
      body: `
        ${paragraph(`Dear ${esc(s1.full_name || "Applicant")},<br /><br />Greetings from Lucknow Architecture Festival 3.O!`)}
        ${paragraph(
          isFree
            ? "We are delighted to inform you that your registration for Lucknow Architecture Festival 3.O has been successfully confirmed. No payment is required for this registration. Please find your registration details below:"
            : "We are delighted to inform you that your registration for Lucknow Architecture Festival 3.O has been successfully confirmed. We have successfully received your payment. Please find your registration and payment details below:"
        )}
        ${paragraph("<strong>REGISTRATION CONFIRMATION</strong>")}
        ${paragraph(registrationDetails)}
        ${paragraph("Your registration is now confirmed!")}
        ${paragraph(
          "We sincerely appreciate your interest in being a part of Lucknow Architecture Festival 3.O. We look forward to welcoming you and making this event a memorable experience."
        )}
        ${paragraph(
          "For any queries or assistance, please feel free to contact our organizing team."
        )}
        ${paragraph(
          "Warm Regards,<br />Team Lucknow Architecture Festival 3.O<br /><br /><strong>Website</strong> : <a href=\"https://lucknowarchitects.com/\">https://lucknowarchitects.com/</a>, <a href=\"https://lucknowarchitecturefestival.in/\">https://lucknowarchitecturefestival.in/</a><br /><strong>Email</strong> : <a href=\"mailto:lucknowarchitecturefestival@gmail.com\">lucknowarchitecturefestival@gmail.com</a>, <a href=\"mailto:lucknowarchitects@gmail.com\">lucknowarchitects@gmail.com</a><br /><strong>Contact</strong> : +91 70079 73079, +91 84001 12222"
        )}
      `,
    }),
  };
};

/* ==========================================
   2. NEW REGISTRATION NOTIFICATION (SENDER / ADMIN)
========================================== */
export const newRegistrationAdminEmail = (doc) => {
  const { rows, docs, isFree, s1 } = buildRegistrationDetails(doc);
  const categoryLabel = LABELS[s1.membership_type] || s1.membership_type;
  const regTypeLabel = LABELS[s1.registration_type] || s1.registration_type;

  return {
    subject: `New Registration: ${fullName(s1)} (${categoryLabel}) — LAF 2027`,
    html: baseLayout({
      preheader: `New ${isFree ? "free" : "paid"} registration from ${fullName(s1)} (${regTypeLabel}).`,
      headerTitle: "New Registration Received ✓",
      headerSubtitle: "Lucknow Architecture Festival 2027",
      headerColor: BRAND.success,
      body: `
        ${h2(`New ${isFree ? "Free" : "Paid"} Registration`)}
        ${paragraph(
          `A new <strong>${esc(categoryLabel)}</strong> registration (<strong>${esc(regTypeLabel)}</strong>) has been successfully completed. Complete details are below:`
        )}
        ${infoTable(rows)}
        ${documentsBox(docs)}
      `,
    }),
  };
};

/* ==========================================
   COMMENTED OUT TEMPLATES (Kept for future use)
========================================== */
/*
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
*/