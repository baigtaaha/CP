import { Recommendation } from "../models/recommendation.model.js";

export const getUserRecommendation = async (req, res) => {
  try {
    const uid = req.user._id;
    const recommendation = await Recommendation.findOne({ uid });
    if (!recommendation) {
      return res.status(404).json({ message: "Recommendation not found" });
    }
    return res.json({
      status: "success",
      data: recommendation,
    });
  } catch (error) {
    console.error("Error fetching user recommendation: ", error);
    return res.status(500).json({ message: "Server Error" });
  }
};
