import mongoose from "mongoose";

const ContactEnquirySchema = new mongoose.Schema(
  {
    // =========================
    // Contact Information
    // =========================
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },

    phone: {
      type: String,
      default: "",
      trim: true,
    },

    // =========================
    // Enquiry Information
    // =========================
    subject: {
      type: String,
      required: true,
      trim: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
    },

    // =========================
    // Enquiry Tracking
    // =========================
    referenceNumber: {
      type: String,
      required: true,
      unique: true,
    },

    status: {
      type: String,
      enum: ["pending", "in-progress", "replied", "closed"],
      default: "pending",
    },

    repliedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.ContactEnquiry ||
  mongoose.model("ContactEnquiry", ContactEnquirySchema);