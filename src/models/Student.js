
import mongoose from "mongoose";

const StudentSchema = new mongoose.Schema(
  {
    // =========================
    // Account Information
    // =========================
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
    },

    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    role: {
      type: String,
      default: "student",
    },

    status: {
      type: String,
      default: "active",
    },

    profileCompleted: {
      type: Boolean,
      default: false,
    },

    jmesId: {
      type: String,
      default: "",
    },

    // =========================
    // Personal Information
    // =========================

    passport: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    gender: {
      type: String,
      default: "",
    },

    dateOfBirth: {
      type: String,
      default: "",
    },

    country: {
      type: String,
      default: "",
    },

    state: {
      type: String,
      default: "",
    },

    lga: {
      type: String,
      default: "",
    },

    address: {
      type: String,
      default: "",
    },

    // =========================
    // Academic Information
    // =========================

    institution: {
      type: String,
      default: "",
    },

    institutionCode: {
      type: String,
      default: "",
    },

    programmeType: {
      type: String,
      default: "",
    },

    faculty: {
      type: String,
      default: "",
    },

    department: {
      type: String,
      default: "",
    },

    programme: {
      type: String,
      default: "",
    },

    level: {
      type: String,
      default: "",
    },

    matricNumber: {
      type: String,
      default: "",
    },

    // =========================
    // Guardian Information
    // =========================

    guardianName: {
      type: String,
      default: "",
    },

    guardianRelationship: {
      type: String,
      default: "",
    },

    guardianPhone: {
      type: String,
      default: "",
    },

    guardianEmail: {
      type: String,
      default: "",
    },

    // =========================
    // System Information
    // =========================

    lastLogin: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Student ||
  mongoose.model("Student", StudentSchema);