import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import SuperAdmin from "@/models/SuperAdmin";
import Counter from "@/models/Counter";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

export async function POST(request) {
  try {
    const setupKey = request.headers.get("x-super-admin-setup-key");

    if (setupKey !== process.env.SUPER_ADMIN_SETUP_KEY) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized.",
        },
        { status: 401 }
      );
    }
    await connectDB();

    const body = await request.json();

    const { fullName, email, password, phone } = body;

    // Validate required fields
    if (!fullName || !email || !password) {
      return NextResponse.json(
        {
          success: false,
          message: "Full name, email and password are required.",
        },
        { status: 400 }
      );
    }

    // Check if a Super Admin already exists with this email
    const existingSuperAdmin = await SuperAdmin.findOne({
      email: email.toLowerCase(),
    });

    if (existingSuperAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "A Super Admin with this email already exists.",
        },
        { status: 409 }
      );
    }

    // Create Firebase user
    const firebaseUser = await adminAuth.createUser({
      email: email.toLowerCase(),
      password,
      displayName: fullName,
    });

    // Generate next Super Admin ID
    const counter = await Counter.findOneAndUpdate(
      { name: "super_admin" },
      { $inc: { sequence: 1 } },
      {
        new: true,
        upsert: true,
      }
    );

    const superAdminId = `JME/Superadmin/${String(
      counter.sequence
    ).padStart(4, "0")}`;

    // Create MongoDB Super Admin
    const superAdmin = await SuperAdmin.create({
      firebaseUid: firebaseUser.uid,
      fullName,
      email: email.toLowerCase(),
      role: "super_admin",
      status: "active",
      profileCompleted: true,
      superAdminId,
      phone: phone || "",
      lastLogin: null,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Super Admin created successfully.",
        data: {
          id: superAdmin._id,
          superAdminId: superAdmin.superAdminId,
          firebaseUid: firebaseUser.uid,
          fullName: superAdmin.fullName,
          email: superAdmin.email,
          role: superAdmin.role,
          status: superAdmin.status,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Super Admin creation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create Super Admin.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}