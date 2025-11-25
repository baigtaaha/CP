import { Recommendation } from "../models/recommendation.model.js";
import { Data } from "../models/userDetails.model.js";

export const getUserRecommendation = async (req, res) => {
  try {
    const uid = req.user._id;
    const userData = await Data.findOne({ uid });
    const recommendation = await Recommendation.findOne({ uid });
    if (!recommendation) {
      return res.status(404).json({ message: "Recommendation not found" });
    }
    return res.json({
      status: "success",
      targetGroup: userData?.targetGroup, // sending target gropu from user data table
      data: recommendation,
    });
  } catch (error) {
    console.error("Error fetching user recommendation: ", error);
    return res.status(500).json({ message: "Server Error" });
  }
};
