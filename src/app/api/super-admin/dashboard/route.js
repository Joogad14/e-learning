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
    // Get Firebase ID token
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

    // Verify Firebase token
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // Connect to MongoDB
    await connectDB();

    // Verify Super Admin
    const superAdmin = await SuperAdmin.findOne({
      firebaseUid: decodedToken.uid,
      role: "super_admin",
      status: "active",
    });

    if (!superAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "You are not authorized to access this dashboard.",
        },
        { status: 403 }
      );
    }

    // Get platform counts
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

    return NextResponse.json(
      {
        success: true,
        data: {
          totalInstitutions,
          totalSchoolAdmins,
          totalLecturers,
          totalStudents,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Super Admin dashboard error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load dashboard statistics.",
      },
      { status: 500 }
    );
  }
}