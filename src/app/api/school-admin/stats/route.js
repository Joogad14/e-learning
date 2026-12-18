import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import SchoolAdmin from "@/models/SchoolAdmin";
import Student from "@/models/Student";
import Lecturer from "@/models/Lecturer";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

export async function GET(request) {
  try {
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

    const decodedToken = await adminAuth.verifyIdToken(idToken);

    await connectDB();

    const schoolAdmin = await SchoolAdmin.findOne({
      firebaseUid: decodedToken.uid,
      role: "school_admin",
      status: "active",
    });

    if (!schoolAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "You are not authorized to access this dashboard.",
        },
        { status: 403 }
      );
    }

    const institutionCode = schoolAdmin.institutionCode;

    console.log("School Admin institutionCode:", institutionCode);

    const studentRecords = await Student.find(
  {},
  {
    fullName: 1,
    jmesId: 1,
    institution: 1,
    institutionCode: 1,
  }
).lean();

console.log("Student records:", studentRecords);

    const totalStudents = await Student.countDocuments({
      institutionCode,
    });

    const lecturerRecords = await Lecturer.find(
  {},
  {
    fullName: 1,
    lecturerId: 1,
    institution: 1,
    institutionCode: 1,
  }
).lean();

console.log("Lecturer records:", lecturerRecords);

    const totalLecturers = await Lecturer.countDocuments({
      institutionCode,
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          totalStudents,
          totalLecturers,
          totalCourses: 0,
          totalRevenue: 0,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("School Admin stats error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load dashboard statistics.",
      },
      { status: 500 }
    );
  }
}