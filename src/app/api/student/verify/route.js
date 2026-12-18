import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import Student from "@/models/Student";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

export async function POST(request) {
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

    const student = await Student.findOne({
      firebaseUid: decodedToken.uid,
      role: "student",
      status: "active",
    });

    if (!student) {
      return NextResponse.json(
        {
          success: false,
          message:
            "You are not authorized to access the Student portal.",
        },
        { status: 403 }
      );
    }

    student.lastLogin = new Date();

    await student.save();

    return NextResponse.json(
      {
        success: true,
        message: "Student verified successfully.",
        data: {
          firebaseUid: student.firebaseUid,
          fullName: student.fullName,
          email: student.email,
          role: student.role,
          status: student.status,
          profileCompleted: student.profileCompleted,

          jmesId: student.jmesId,
          passport: student.passport,
          phone: student.phone,
          gender: student.gender,
          dateOfBirth: student.dateOfBirth,

          country: student.country,
          state: student.state,
          lga: student.lga,
          address: student.address,

          institution: student.institution,
          institutionCode: student.institutionCode,

          programmeType: student.programmeType,
          faculty: student.faculty,
          department: student.department,
          programme: student.programme,
          level: student.level,
          matricNumber: student.matricNumber,

          guardianName: student.guardianName,
          guardianRelationship: student.guardianRelationship,
          guardianPhone: student.guardianPhone,
          guardianEmail: student.guardianEmail,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Student verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Authentication verification failed.",
      },
      { status: 401 }
    );
  }
}