import { NextResponse } from "next/server";
import mongoose from "mongoose";

import { adminAuth } from "@/lib/firebaseAdmin";
import SuperAdmin from "@/models/SuperAdmin";
import SchoolAdmin from "@/models/SchoolAdmin";
import SchoolAdminCounter from "@/models/SchoolAdminCounter";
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
          message: "Only an active Super Admin can create School Admin accounts.",
        },
        { status: 403 }
      );
    }

    // 5. Read request body
    const body = await request.json();

    const {
      fullName,
      email,
      password,
      phone,
      institutionId,
    } = body;

    // 6. Validate required fields
    if (!fullName || !email || !password || !institutionId) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Full name, email, password and institution are required.",
        },
        { status: 400 }
      );
    }

    // 7. Find the institution
    const institution = await Institution.findOne({
      _id: institutionId,
      status: "active",
    });

    if (!institution) {
      return NextResponse.json(
        {
          success: false,
          message: "Selected institution was not found or is inactive.",
        },
        { status: 404 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    // 8. Check if email already exists in MongoDB
    const existingSchoolAdmin = await SchoolAdmin.findOne({
      email: normalizedEmail,
    });

    if (existingSchoolAdmin) {
      return NextResponse.json(
        {
          success: false,
          message: "A School Admin with this email already exists.",
        },
        { status: 409 }
      );
    }

    // 9. Check Firebase for existing account
    try {
      await adminAuth.getUserByEmail(normalizedEmail);

      return NextResponse.json(
        {
          success: false,
          message: "A Firebase account with this email already exists.",
        },
        { status: 409 }
      );
    } catch (firebaseError) {
      if (firebaseError.code !== "auth/user-not-found") {
        throw firebaseError;
      }
    }

    // 10. Create Firebase account
    const firebaseUser = await adminAuth.createUser({
      email: normalizedEmail,
      password,
      displayName: fullName.trim(),
    });

    try {
      // 11. Generate institution-specific School Admin number
      const counter = await SchoolAdminCounter.findOneAndUpdate(
        {
          institutionId: institution._id,
        },
        {
          $inc: {
            sequence: 1,
          },
        },
        {
          new: true,
          upsert: true,
        }
      );

      const schoolAdminId = `JME/${institution.institutionCode}/Schooladmin/${String(
        counter.sequence
      ).padStart(4, "0")}`;

      // 12. Create MongoDB School Admin record
      const schoolAdmin = await SchoolAdmin.create({
        firebaseUid: firebaseUser.uid,
        fullName: fullName.trim(),
        email: normalizedEmail,
        role: "school_admin",
        status: "active",
        profileCompleted: false,

        schoolAdminId,

        institutionId: institution._id,
        institution: institution.institutionName,
        institutionCode: institution.institutionCode,

        phone: phone || "",
        lastLogin: null,
      });

      // 13. Return success
      return NextResponse.json(
        {
          success: true,
          message: "School Admin created successfully.",
          data: {
            id: schoolAdmin._id,
            schoolAdminId: schoolAdmin.schoolAdminId,
            firebaseUid: schoolAdmin.firebaseUid,
            fullName: schoolAdmin.fullName,
            email: schoolAdmin.email,
            role: schoolAdmin.role,
            status: schoolAdmin.status,
            institutionId: schoolAdmin.institutionId,
            institution: schoolAdmin.institution,
            institutionCode: schoolAdmin.institutionCode,
          },
        },
        { status: 201 }
      );
    } catch (databaseError) {
      // If MongoDB creation fails after Firebase account creation,
      // remove the Firebase account so we don't leave an orphan account.
      try {
        await adminAuth.deleteUser(firebaseUser.uid);
      } catch (deleteError) {
        console.error(
          "Failed to rollback Firebase user:",
          deleteError
        );
      }

      throw databaseError;
    }
  } catch (error) {
    console.error("School Admin creation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create School Admin.",
        error: error.message,
      },
      { status: 500 }
    );
  }
}