import mongoose from "mongoose";

const SchoolAdminCounterSchema = new mongoose.Schema(
  {
    institutionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Institution",
      required: true,
      unique: true,
    },

    sequence: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.SchoolAdminCounter ||
  mongoose.model("SchoolAdminCounter", SchoolAdminCounterSchema);