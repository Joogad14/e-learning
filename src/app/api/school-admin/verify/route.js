import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import SchoolAdmin from "@/models/SchoolAdmin";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

export async function POST(request) {
  try {
    // ===============================
    // 1. CHECK AUTHENTICATION TOKEN
    // ===============================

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

    // ===============================
    // 2. VERIFY FIREBASE TOKEN
    // ===============================

    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // ===============================
    // 3. CONNECT TO DATABASE
    // ===============================

    await connectDB();

    // ===============================
    // 4. FIND SCHOOL ADMIN
    // ===============================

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
            "You are not authorized to access the School Admin portal.",
        },
        { status: 403 }
      );
    }

    // ===============================
    // 5. UPDATE LAST LOGIN
    // ===============================

    schoolAdmin.lastLogin = new Date();

    await schoolAdmin.save();

    // ===============================
    // 6. RETURN SCHOOL ADMIN DETAILS
    // ===============================

    return NextResponse.json(
      {
        success: true,
        message: "School Admin verified successfully.",
        data: {
          schoolAdminId: schoolAdmin.schoolAdminId,
          firebaseUid: schoolAdmin.firebaseUid,
          fullName: schoolAdmin.fullName,
          email: schoolAdmin.email,
          role: schoolAdmin.role,
          status: schoolAdmin.status,
          institutionId: schoolAdmin.institutionId,
          institution: schoolAdmin.institution,
          institutionCode: schoolAdmin.institutionCode,
          profileCompleted: schoolAdmin.profileCompleted,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("School Admin verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Authentication verification failed.",
      },
      { status: 401 }
    );
  }
}