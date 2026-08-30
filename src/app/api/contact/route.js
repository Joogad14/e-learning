import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import ContactEnquiry from "@/models/ContactEnquiry";
import transporter from "@/lib/mailer";

export async function POST(request) {
  try {
    const { fullName, email, phone, subject, message } =
      await request.json();

    // =========================
    // Validate required fields
    // =========================

    if (!fullName || !email || !subject || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Please fill in all required fields.",
        },
        { status: 400 }
      );
    }

    // =========================
    // Connect to MongoDB
    // =========================

    await connectDB();

    // =========================
    // Generate reference number
    // =========================

    const randomCode = Math.random()
      .toString(36)
      .substring(2, 6)
      .toUpperCase();

    const referenceNumber = `JM-${new Date()
      .toISOString()
      .slice(0, 10)
      .replace(/-/g, "")}-${randomCode}`;

    // =========================
    // Save enquiry
    // =========================

    const enquiry = await ContactEnquiry.create({
      fullName,
      email,
      phone: phone || "",
      subject,
      message,
      referenceNumber,
    });

    // =========================
    // USER CONFIRMATION EMAIL
    // =========================

    await transporter.sendMail({
      from: `"JMEdusphere" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: `We've received your enquiry | ${referenceNumber}`,

      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>JMEdusphere Enquiry Confirmation</title>
</head>

<body style="
  margin:0;
  padding:0;
  background:#f4f4f7;
  font-family:Arial,Helvetica,sans-serif;
  color:#1f2937;
">

<table width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="padding:40px 15px;">

<table
  width="100%"
  cellpadding="0"
  cellspacing="0"
  border="0"
  style="
    max-width:650px;
    background:#ffffff;
    border-radius:20px;
    overflow:hidden;
    box-shadow:0 10px 35px rgba(0,0,0,0.08);
  "
>

<!-- HEADER -->

<tr>
<td style="
  background:linear-gradient(135deg,#6d28d9,#4338ca);
  padding:35px 30px;
  text-align:center;
">

  <div style="
    display:inline-block;
    background:rgba(255,255,255,0.15);
    border:1px solid rgba(255,255,255,0.25);
    padding:10px 18px;
    border-radius:12px;
    color:#ffffff;
    font-size:18px;
    font-weight:bold;
    letter-spacing:0.5px;
  ">
    JMEdusphere
  </div>

  <h1 style="
    margin:25px 0 8px;
    color:#ffffff;
    font-size:30px;
    line-height:1.3;
  ">
    We've Received Your Enquiry
  </h1>

  <p style="
    margin:0;
    color:#e9d5ff;
    font-size:15px;
  ">
    Thank you for reaching out to us.
  </p>

</td>
</tr>


<!-- CONTENT -->

<tr>
<td style="padding:35px 30px;">

  <p style="
    margin:0 0 18px;
    font-size:16px;
    line-height:1.7;
  ">
    Hello <strong>${fullName}</strong>,
  </p>

  <p style="
    margin:0 0 25px;
    font-size:15px;
    line-height:1.8;
    color:#4b5563;
  ">
    Thank you for contacting <strong>JMEdusphere</strong>.
    Your enquiry has been successfully received by our team.
  </p>


  <!-- REFERENCE CARD -->

  <div style="
    background:#f5f3ff;
    border:1px solid #ddd6fe;
    border-radius:16px;
    padding:24px;
    text-align:center;
    margin-bottom:28px;
  ">

    <p style="
      margin:0 0 8px;
      color:#6b7280;
      font-size:12px;
      font-weight:bold;
      text-transform:uppercase;
      letter-spacing:1.5px;
    ">
      Your Reference Number
    </p>

    <p style="
      margin:0;
      color:#6d28d9;
      font-size:24px;
      font-weight:bold;
      letter-spacing:1px;
    ">
      ${referenceNumber}
    </p>

  </div>


  <!-- RESPONSE NOTICE -->

  <div style="
    background:#ecfdf5;
    border:1px solid #a7f3d0;
    border-radius:14px;
    padding:18px 20px;
    margin-bottom:28px;
  ">

    <p style="
      margin:0;
      color:#065f46;
      font-size:15px;
      line-height:1.6;
    ">
      <strong>✓ Enquiry received</strong><br />
      Our team will review your message and you can expect
      a response <strong>within 24 hours</strong>.
    </p>

  </div>


  <!-- ENQUIRY DETAILS -->

  <h2 style="
    margin:0 0 15px;
    font-size:18px;
    color:#111827;
  ">
    Enquiry Details
  </h2>

  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="
      background:#f9fafb;
      border-radius:14px;
      overflow:hidden;
      margin-bottom:28px;
    "
  >

    <tr>
      <td style="
        padding:14px 16px;
        color:#6b7280;
        font-size:14px;
        width:35%;
      ">
        Enquiry Type
      </td>

      <td style="
        padding:14px 16px;
        color:#111827;
        font-size:14px;
        font-weight:bold;
      ">
        ${subject}
      </td>
    </tr>

    <tr>
      <td style="
        padding:14px 16px;
        color:#6b7280;
        font-size:14px;
      ">
        Email
      </td>

      <td style="
        padding:14px 16px;
        color:#111827;
        font-size:14px;
      ">
        ${email}
      </td>
    </tr>

    ${
      phone
        ? `
    <tr>
      <td style="
        padding:14px 16px;
        color:#6b7280;
        font-size:14px;
      ">
        Phone
      </td>

      <td style="
        padding:14px 16px;
        color:#111827;
        font-size:14px;
      ">
        ${phone}
      </td>
    </tr>
    `
        : ""
    }

  </table>


  <!-- MESSAGE -->

  <h2 style="
    margin:0 0 15px;
    font-size:18px;
    color:#111827;
  ">
    Your Message
  </h2>

  <div style="
    background:#ffffff;
    border:1px solid #e5e7eb;
    border-left:4px solid #6d28d9;
    border-radius:12px;
    padding:20px;
    margin-bottom:30px;
  ">

    <p style="
      margin:0;
      font-size:15px;
      line-height:1.8;
      color:#4b5563;
      white-space:pre-line;
    ">
      ${message}
    </p>

  </div>


  <p style="
    margin:0;
    font-size:14px;
    line-height:1.8;
    color:#6b7280;
  ">
    Please keep your reference number
    <strong>${referenceNumber}</strong>
    for future communication regarding this enquiry.
  </p>

</td>
</tr>


<!-- FOOTER -->

<tr>
<td style="
  background:#111827;
  padding:28px 30px;
  text-align:center;
">

  <p style="
    margin:0 0 8px;
    color:#ffffff;
    font-size:16px;
    font-weight:bold;
  ">
    JMEdusphere
  </p>

  <p style="
    margin:0 0 12px;
    color:#9ca3af;
    font-size:13px;
  ">
    Intelligent Education. Connected Learning.
  </p>

  <p style="
    margin:0;
    color:#6b7280;
    font-size:12px;
  ">
    This is an automated confirmation email.
  </p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
      `,
    });


    // =========================
    // ADMIN NOTIFICATION EMAIL
    // =========================

    await transporter.sendMail({
      from: `"JMEdusphere Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,

      // Very important:
      // Admin clicking Reply will reply directly to the user.
      replyTo: email,

      subject: `📩 New Enquiry | ${subject} | ${referenceNumber}`,

      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New JMEdusphere Enquiry</title>
</head>

<body style="
  margin:0;
  padding:0;
  background:#f4f4f7;
  font-family:Arial,Helvetica,sans-serif;
  color:#1f2937;
">

<table width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="padding:40px 15px;">

<table
  width="100%"
  cellpadding="0"
  cellspacing="0"
  border="0"
  style="
    max-width:700px;
    background:#ffffff;
    border-radius:20px;
    overflow:hidden;
    box-shadow:0 10px 35px rgba(0,0,0,0.08);
  "
>

<!-- HEADER -->

<tr>
<td style="
  background:linear-gradient(135deg,#6d28d9,#4338ca);
  padding:30px;
">

  <p style="
    margin:0 0 8px;
    color:#ddd6fe;
    font-size:13px;
    font-weight:bold;
    text-transform:uppercase;
    letter-spacing:2px;
  ">
    JMEdusphere Admin
  </p>

  <h1 style="
    margin:0;
    color:#ffffff;
    font-size:28px;
  ">
    New Contact Enquiry 📩
  </h1>

  <p style="
    margin:12px 0 0;
    color:#e9d5ff;
    font-size:14px;
  ">
    A new enquiry has been submitted through the website.
  </p>

</td>
</tr>


<!-- CONTENT -->

<tr>
<td style="padding:32px;">

  <!-- REFERENCE -->

  <div style="
    background:#f5f3ff;
    border:1px solid #ddd6fe;
    border-radius:14px;
    padding:18px 20px;
    margin-bottom:25px;
  ">

    <p style="
      margin:0 0 6px;
      color:#6b7280;
      font-size:12px;
      font-weight:bold;
      text-transform:uppercase;
      letter-spacing:1px;
    ">
      Reference Number
    </p>

    <p style="
      margin:0;
      color:#6d28d9;
      font-size:21px;
      font-weight:bold;
    ">
      ${referenceNumber}
    </p>

  </div>


  <!-- USER DETAILS -->

  <h2 style="
    margin:0 0 15px;
    font-size:18px;
    color:#111827;
  ">
    Contact Information
  </h2>

  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    style="
      background:#f9fafb;
      border-radius:14px;
      margin-bottom:28px;
    "
  >

    <tr>
      <td style="
        padding:14px 16px;
        color:#6b7280;
        font-size:14px;
        width:30%;
      ">
        Name
      </td>

      <td style="
        padding:14px 16px;
        color:#111827;
        font-size:14px;
        font-weight:bold;
      ">
        ${fullName}
      </td>
    </tr>

    <tr>
      <td style="
        padding:14px 16px;
        color:#6b7280;
        font-size:14px;
      ">
        Email
      </td>

      <td style="
        padding:14px 16px;
        color:#111827;
        font-size:14px;
      ">
        ${email}
      </td>
    </tr>

    <tr>
      <td style="
        padding:14px 16px;
        color:#6b7280;
        font-size:14px;
      ">
        Phone
      </td>

      <td style="
        padding:14px 16px;
        color:#111827;
        font-size:14px;
      ">
        ${phone || "Not provided"}
      </td>
    </tr>

    <tr>
      <td style="
        padding:14px 16px;
        color:#6b7280;
        font-size:14px;
      ">
        Enquiry Type
      </td>

      <td style="
        padding:14px 16px;
        color:#111827;
        font-size:14px;
        font-weight:bold;
      ">
        ${subject}
      </td>
    </tr>

  </table>


  <!-- MESSAGE -->

  <h2 style="
    margin:0 0 15px;
    font-size:18px;
    color:#111827;
  ">
    Message
  </h2>

  <div style="
    background:#ffffff;
    border:1px solid #e5e7eb;
    border-left:4px solid #6d28d9;
    border-radius:12px;
    padding:20px;
    margin-bottom:28px;
  ">

    <p style="
      margin:0;
      color:#4b5563;
      font-size:15px;
      line-height:1.8;
      white-space:pre-line;
    ">
      ${message}
    </p>

  </div>


  <!-- REPLY NOTICE -->

  <div style="
    background:#ecfdf5;
    border:1px solid #a7f3d0;
    border-radius:14px;
    padding:18px 20px;
  ">

    <p style="
      margin:0;
      color:#065f46;
      font-size:14px;
      line-height:1.6;
    ">
      <strong>Reply directly to the user</strong><br />
      Simply click <strong>Reply</strong> in your email client.
      The reply address has been configured to send directly to
      <strong>${email}</strong>.
    </p>

  </div>

</td>
</tr>


<!-- FOOTER -->

<tr>
<td style="
  background:#111827;
  padding:24px;
  text-align:center;
">

  <p style="
    margin:0;
    color:#9ca3af;
    font-size:12px;
  ">
    JMEdusphere Website • Contact Enquiry System
  </p>

</td>
</tr>

</table>

</td>
</tr>
</table>

</body>
</html>
      `,
    });


    // =========================
    // SUCCESS
    // =========================

    return NextResponse.json({
      success: true,
      message:
        "Your enquiry has been received successfully. A confirmation email has been sent to you. Our team will respond within 24 hours.",
      referenceNumber: enquiry.referenceNumber,
    });

  } catch (error) {

    console.error("Contact enquiry error:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          "Something went wrong while sending your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}