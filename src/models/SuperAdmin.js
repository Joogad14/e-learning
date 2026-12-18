import mongoose from "mongoose";

const SuperAdminSchema = new mongoose.Schema(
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
      default: "super_admin",
    },

    status: {
      type: String,
      default: "active",
    },

    profileCompleted: {
      type: Boolean,
      default: true,
    },

    superAdminId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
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
    // Administrative Information
    // =========================

    designation: {
      type: String,
      default: "System Administrator",
    },

    department: {
      type: String,
      default: "",
    },

    qualification: {
      type: String,
      default: "",
    },

    specialization: {
      type: String,
      default: "",
    },

    // =========================
    // System Permissions
    // =========================

    permissions: {
      manageSchoolAdmins: {
        type: Boolean,
        default: true,
      },

      manageLecturers: {
        type: Boolean,
        default: true,
      },

      manageStudents: {
        type: Boolean,
        default: true,
      },

      manageInstitutions: {
        type: Boolean,
        default: true,
      },

      managePayments: {
        type: Boolean,
        default: true,
      },

      manageSystemSettings: {
        type: Boolean,
        default: true,
      },

      viewReports: {
        type: Boolean,
        default: true,
      },

      manageSupport: {
        type: Boolean,
        default: true,
      },
    },

    // =========================
    // Security Information
    // =========================

    lastLogin: {
      type: Date,
      default: null,
    },

    lastLoginIp: {
      type: String,
      default: "",
    },

    passwordChangedAt: {
      type: Date,
      default: null,
    },

    // =========================
    // System Information
    // =========================

    createdBy: {
      type: String,
      default: "system",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.SuperAdmin ||
  mongoose.model("SuperAdmin", SuperAdminSchema);