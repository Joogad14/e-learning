import mongoose from "mongoose";

const LecturerSchema = new mongoose.Schema(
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
      default: "lecturer",
    },

    status: {
      type: String,
      default: "active",
    },

    profileCompleted: {
      type: Boolean,
      default: false,
    },

    lecturerId: {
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
// Academic / Institutional Information
// =========================

institution: {
  type: String,
  default: "",
},

institutionCode: {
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

designation: {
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

export default mongoose.models.Lecturer ||
  mongoose.model("Lecturer", LecturerSchema);