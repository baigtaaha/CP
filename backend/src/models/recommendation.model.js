import mongoose, { Schema, Types } from "mongoose";

const recommendationSchema = new Schema(
  {
    uid: {
      type: Types.ObjectId,
      ref: "User",
      required: true,
    },
    roadmap: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        completed: { type: Boolean, default: false },
      },
    ],
    projects: [
      {
        title: { type: String, required: true },
        tech: { type: [String], default: [] },
        completed: { type: Boolean, default: false },
      },
    ],
    courses: [
      {
        title: { type: String, required: true },
        source: { type: String, required: true },
        link: { type: String, default: "" },
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Recommendation = mongoose.model(
  "Recommendation",
  recommendationSchema
);
