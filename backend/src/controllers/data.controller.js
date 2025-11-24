import { Recommendation } from "../models/recommendation.model.js";

// for updating step and project status
export const updateStepStatus = async (req, res) => {
  try {
    const uid = req.user._id;
    const { index} = req.body;

    const rec = await Recommendation.findOne({ uid });
    if (!rec) {
      return res.status(404).json({ message: "Recommendation not found" });
    }
    rec.roadmap[index].completed = true;
    rec.updatedAt = Date.now();
    await rec.save();
    return res.json({
      status: "success",
      message: "Step status updated.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
export const updateProjectStatus = async (req, res) => {
  try {
    const uid = req.user._id;
    const { index} = req.body;

    const rec = await Recommendation.findOne({ uid });
    if (!rec)
      return res.status(404).json({ message: "No recommendation found" });

    rec.projects[index].completed = true;
    rec.updatedAt = Date.now();
    await rec.save();

    return res.json({
      status: "success",
      message: "Project status updated",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};
