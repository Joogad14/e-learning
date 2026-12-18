import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";

import SuperAdmin from "@/models/SuperAdmin";
import Institution from "@/models/Institution";
import SchoolAdmin from "@/models/SchoolAdmin";
import Lecturer from "@/models/Lecturer";
import Student from "@/models/Student";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

export async function GET(request) {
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
    // 4. VERIFY SUPER ADMIN
    // ===============================

    const superAdmin = await SuperAdmin.findOne({
      firebaseUid: decodedToken.uid,
      role: "super_admin",
      status: "active",
    });

    if (!superAdmin) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Only an active Super Admin can access dashboard statistics.",
        },
        { status: 403 }
      );
    }

    // ===============================
    // 5. GET LIVE DATABASE COUNTS
    // ===============================

    const [
      totalInstitutions,
      totalSchoolAdmins,
      totalLecturers,
      totalStudents,
    ] = await Promise.all([
      Institution.countDocuments(),
      SchoolAdmin.countDocuments(),
      Lecturer.countDocuments(),
      Student.countDocuments(),
    ]);

    // ===============================
    // 6. RETURN STATISTICS
    // ===============================

    return NextResponse.json(
      {
        success: true,
        message: "Dashboard statistics retrieved successfully.",
        data: {
          totalInstitutions,
          totalSchoolAdmins,
          totalLecturers,
          totalStudents,

          // These will be connected later
          // when the corresponding systems are built.
          totalRevenue: 0,
          monthlyRevenue: 0,
          pendingPayments: 0,
          totalCourses: 0,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Super Admin statistics error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve dashboard statistics.",
      },
      { status: 500 }
    );
  }
}