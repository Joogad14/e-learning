import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import SchoolAdmin from "@/models/SchoolAdmin";
import Lecturer from "@/models/Lecturer";
import Counter from "@/models/Counter";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

export async function POST(request) {
  try {
    // =========================
    // 1. Get School Admin Token
    // =========================

    const authHeader = request.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        {
          success: false,
          message: "Authentication token is required.",
        },
        { status: 401 }
      );
    }

    const idToken = authHeader.split("Bearer ")[1];

    // =========================
    // 2. Verify Firebase Token
    // =========================

    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // =========================
    // 3. Connect to MongoDB
    // =========================

    await connectDB();

    // =========================
    // 4. Verify School Admin
    // =========================

    const schoolAdmin = await SchoolAdmin.findOne({
      firebaseUid: decodedToken.uid,
      role: "school_admin",
      status: "active",
    });

    if (!schoolAdmin) {
      return NextResponse.json(
        {
          success: false,
          message:
            "You are not authorized to create lecturer accounts.",
        },
        { status: 403 }
      );
    }

    // =========================
    // 5. Check Institution
    // =========================

    if (!schoolAdmin.institutionId || !schoolAdmin.institutionCode) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Your School Admin account is not linked to an institution.",
        },
        { status: 400 }
      );
    }

    // =========================
    // 6. Get Request Data
    // =========================

    const body = await request.json();

    const { fullName, email, password } = body;

    if (!fullName || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Full name, email and password are required.",
        },
        { status: 400 }
      );
    }

    const normalizedEmail = email.trim().toLowerCase();

    // =========================
    // 7. Check MongoDB
    // =========================

    const existingLecturer = await Lecturer.findOne({
      email: normalizedEmail,
    });

    if (existingLecturer) {
      return NextResponse.json(
        {
          success: false,
          message:
            "A lecturer with this email already exists.",
        },
        { status: 409 }
      );
    }

    // =========================
    // 8. Create Firebase Account
    // =========================

    const firebaseUser = await adminAuth.createUser({
      email: normalizedEmail,
      password,
      displayName: fullName.trim(),
    });

    // =========================
    // 9. Generate Lecturer ID
    // =========================

    const counterName = `lecturer_${schoolAdmin.institutionCode}`;

    const counter = await Counter.findOneAndUpdate(
      {
        name: counterName,
      },
      {
        $inc: {
          sequence: 1,
        },
      },
      {
        new: true,
        upsert: true,
      }
    );

    const lecturerId = `JME/${schoolAdmin.institutionCode}/Lecturer/${String(
      counter.sequence
    ).padStart(4, "0")}`;

    // =========================
    // 10. Create Lecturer Record
    // =========================

    const lecturer = await Lecturer.create({
      firebaseUid: firebaseUser.uid,

      fullName: fullName.trim(),

      email: normalizedEmail,

      role: "lecturer",

      status: "active",

      profileCompleted: false,

      lecturerId,

      institution: schoolAdmin.institution,

      institutionCode: schoolAdmin.institutionCode,

      lastLogin: null,
    });

    // =========================
    // 11. Success Response
    // =========================

    return NextResponse.json(
      {
        success: true,

        message: "Lecturer account created successfully.",

        data: {
          lecturerId: lecturer.lecturerId,
          firebaseUid: lecturer.firebaseUid,
          fullName: lecturer.fullName,
          email: lecturer.email,
          role: lecturer.role,
          status: lecturer.status,
          profileCompleted: lecturer.profileCompleted,
          institution: lecturer.institution,
          institutionCode: lecturer.institutionCode,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Lecturer creation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create lecturer account.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}