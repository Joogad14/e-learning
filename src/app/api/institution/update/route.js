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

export async function PUT(request) {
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
          message: "Only an active Super Admin can update institutions.",
        },
        { status: 403 }
      );
    }

    // 5. Read request body
    const body = await request.json();

    const {
      institutionId,
      institutionName,
      institutionCode,
      email,
      phone,
      address,
      poBox,
      state,
      country,
      logo,
      status,
    } = body;

    // 6. Validate institution ID
    if (!institutionId) {
      return NextResponse.json(
        {
          success: false,
          message: "Institution ID is required.",
        },
        { status: 400 }
      );
    }

    // 7. Find institution
    const institution = await Institution.findById(institutionId);

    if (!institution) {
      return NextResponse.json(
        {
          success: false,
          message: "Institution not found.",
        },
        { status: 404 }
      );
    }

    // 8. Check institution code if it is being changed
    if (
      institutionCode &&
      institutionCode.trim().toUpperCase() !== institution.institutionCode
    ) {
      const normalizedCode = institutionCode.trim().toUpperCase();

      const existingInstitution = await Institution.findOne({
        institutionCode: normalizedCode,
        _id: { $ne: institutionId },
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

      institution.institutionCode = normalizedCode;
    }

    // 9. Update institution details
    if (institutionName !== undefined) {
      institution.institutionName = institutionName.trim();
    }

    if (email !== undefined) {
      institution.email = email.toLowerCase().trim();
    }

    if (phone !== undefined) {
      institution.phone = phone;
    }

    if (address !== undefined) {
      institution.address = address;
    }

    if (poBox !== undefined) {
      institution.poBox = poBox;
    }

    if (state !== undefined) {
      institution.state = state;
    }

    if (country !== undefined) {
      institution.country = country;
    }

    if (logo !== undefined) {
      institution.logo = logo;
    }

    if (status !== undefined) {
      institution.status = status;
    }

    // 10. Save changes
    await institution.save();

    // 11. Return updated institution
    return NextResponse.json(
      {
        success: true,
        message: "Institution updated successfully.",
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
          logo: institution.logo,
          status: institution.status,
          createdBy: institution.createdBy,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Institution update error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update institution.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}