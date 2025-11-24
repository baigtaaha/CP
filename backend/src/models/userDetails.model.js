import mongoose, { Schema, Types } from "mongoose";

const dataSchema = new Schema(
  {
    uid: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },
    currentStatus: {
      type: String,
      required: true,
    },
    targetGroup: {
      type: String,
      required: true,
    },
    yearsOfExperience: {
      type: Number,
      required: true,
    },
    skills: {
      type: [String],
      required: true,
    },
    projects: {
      type: [String],
      default: [],
    },
    workExperience: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

export const Data = mongoose.model("Data", dataSchema);
