import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import Lecturer from "@/models/Lecturer";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

export async function POST(request) {
  try {
    // =========================
    // 1. Get Firebase ID Token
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
    // 4. Find Lecturer
    // =========================

    const lecturer = await Lecturer.findOne({
      firebaseUid: decodedToken.uid,
      role: "lecturer",
      status: "active",
    });

    if (!lecturer) {
      return NextResponse.json(
        {
          success: false,
          message:
            "You are not authorized to access the Lecturer portal.",
        },
        { status: 403 }
      );
    }

    // =========================
    // 5. Update Last Login
    // =========================

    lecturer.lastLogin = new Date();

    await lecturer.save();

    // =========================
    // 6. Return Lecturer Data
    // =========================

    return NextResponse.json(
      {
        success: true,
        message: "Lecturer verified successfully.",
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
          faculty: lecturer.faculty,
          department: lecturer.department,
          designation: lecturer.designation,
          qualification: lecturer.qualification,
          specialization: lecturer.specialization,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Lecturer verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Authentication verification failed.",
      },
      { status: 401 }
    );
  }
}