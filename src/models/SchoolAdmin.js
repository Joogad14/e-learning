import mongoose from "mongoose";

const SchoolAdminSchema = new mongoose.Schema(
  {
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
      default: "school_admin",
    },

    status: {
      type: String,
      default: "active",
    },

    profileCompleted: {
      type: Boolean,
      default: false,
    },

    schoolAdminId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    phone: {
      type: String,
      default: "",
    },

    passport: {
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

    institutionId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Institution",
  default: null,
},

    institution: {
      type: String,
      default: "",
    },

    institutionCode: {
      type: String,
      default: "",
    },

    lastLogin: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.SchoolAdmin ||
  mongoose.model("SchoolAdmin", SchoolAdminSchema);