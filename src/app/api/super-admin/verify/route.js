import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import SuperAdmin from "@/models/SuperAdmin";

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

    // Verify Firebase ID token
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    await connectDB();

    // Check whether this Firebase user is actually a Super Admin
    const superAdmin = await SuperAdmin.findOne({
      firebaseUid: decodedToken.uid,
      role: "super_admin",
      status: "active",
    });

    if (!superAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "You are not authorized to access the Super Admin portal.",
        },
        { status: 403 }
      );
    }

    // Update last login
    superAdmin.lastLogin = new Date();
    await superAdmin.save();

    return NextResponse.json(
      {
        success: true,
        message: "Super Admin verified successfully.",
        data: {
          superAdminId: superAdmin.superAdminId,
          firebaseUid: superAdmin.firebaseUid,
          fullName: superAdmin.fullName,
          email: superAdmin.email,
          role: superAdmin.role,
          status: superAdmin.status,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Super Admin verification error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Authentication verification failed.",
      },
      { status: 401 }
    );
  }
}