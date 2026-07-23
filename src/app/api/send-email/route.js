import { NextResponse } from "next/server";
import transporter from "@/lib/mailer";
import welcomeEmail from "@/templates/welcomeEmail";

export async function POST(request) {
  try {
    const { email, fullName } = await request.json();

    await transporter.sendMail({
      from: `"JMEdusphere" <${process.env.EMAIL_USER}>`,
      to: email,
      subject: "🎉 Welcome to JMEdusphere",
      html: welcomeEmail(fullName),
    });

    return NextResponse.json({
      success: true,
      message: "Email sent successfully.",
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to send email.",
      },
      {
        status: 500,
      }
    );
  }
}