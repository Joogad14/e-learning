import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import SuperAdmin from "@/models/SuperAdmin";
import Institution from "@/models/Institution";

const connectDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  await mongoose.connect(process.env.MONGODB_URI);
};

export async function POST(request) {
  try {
    // 1. Get Firebase ID token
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

    // 2. Verify Firebase token
    const decodedToken = await adminAuth.verifyIdToken(idToken);

    // 3. Connect to MongoDB
    await connectDB();

    // 4. Confirm requester is an active Super Admin
    const superAdmin = await SuperAdmin.findOne({
      firebaseUid: decodedToken.uid,
      role: "super_admin",
      status: "active",
    });

    if (!superAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "Only an active Super Admin can create institutions.",
        },
        { status: 403 }
      );
    }

    // 5. Read request body
    const body = await request.json();

    const {
      institutionName,
      institutionCode,
      email,
      phone,
      address,
      poBox,
      state,
      country,
      logo,
    } = body;

    // 6. Validate required fields
    if (!institutionName || !institutionCode) {
      return NextResponse.json(
        {
          success: false,
          message: "Institution name and institution code are required.",
        },
        { status: 400 }
      );
    }

    const normalizedCode = institutionCode.trim().toUpperCase();

    // 7. Check if institution code already exists
    const existingInstitution = await Institution.findOne({
      institutionCode: normalizedCode,
    });

    if (existingInstitution) {
      return NextResponse.json(
        {
          success: false,
          message: "An institution with this code already exists.",
        },
        { status: 409 }
      );
    }

    // 8. Create institution
    const institution = await Institution.create({
      institutionName: institutionName.trim(),
      institutionCode: normalizedCode,
      email: email ? email.toLowerCase().trim() : "",
      phone: phone || "",
      address: address || "",
      poBox: poBox || "",
      state: state || "",
      country: country || "Nigeria",
      logo: logo || "",
      status: "active",
      createdBy: superAdmin.firebaseUid,
    });

    // 9. Return success
    return NextResponse.json(
      {
        success: true,
        message: "Institution created successfully.",
        data: {
          id: institution._id,
          institutionName: institution.institutionName,
          institutionCode: institution.institutionCode,
          email: institution.email,
          phone: institution.phone,
          address: institution.address,
          poBox: institution.poBox,
          state: institution.state,
          country: institution.country,
          status: institution.status,
          createdBy: institution.createdBy,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Institution creation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create institution.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}