import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Student from "@/models/Student";

export async function POST(request) {
  try {
    await connectDB();

    const body = await request.json();

    const {
      firebaseUid,
      fullName,
      email,
    } = body;

    // Check if student already exists
    const existingStudent = await Student.findOne({
      $or: [
        { firebaseUid },
        { email }
      ]
    });

    if (existingStudent) {
      return NextResponse.json(
        {
          success: false,
          message: "Student already exists.",
        },
        { status: 409 }
      );
    }

    const student = await Student.create({
      firebaseUid,
      fullName,
      email,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Student registered successfully.",
        student,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Server Error",
      },
      { status: 500 }
    );
  }
}