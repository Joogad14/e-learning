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

    const superAdmin = await SuperAdmin.findOne({
      firebaseUid: decodedToken.uid,
      role: "super_admin",
      status: "active",
    }).select(
      "fullName email superAdminId firebaseUid role status passport phone"
    );

    if (!superAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "Super Admin account not found.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          fullName: superAdmin.fullName,
          email: superAdmin.email,
          superAdminId: superAdmin.superAdminId,
          firebaseUid: superAdmin.firebaseUid,
          role: superAdmin.role,
          status: superAdmin.status,
          passport: superAdmin.passport || "",
          phone: superAdmin.phone || "",
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Super Admin profile error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to retrieve Super Admin profile.",
      },
      { status: 401 }
    );
  }
}