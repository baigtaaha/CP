import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import { fetchResumeData } from "../controllers/resume.controller.js";
import { saveUserDetails } from "../controllers/recommendation.controller.js";
import { getUserRecommendation } from "../controllers/userRecommendation.controller.js";
import {
  updateStepStatus,
  updateProjectStatus,
} from "../controllers/data.controller.js";

const router = Router();
// resume parsing
router.route("/resume").post(upload.single("resume"), fetchResumeData);
// user details submission
router.post("/submit-details", verifyJWT, saveUserDetails);
// get user recommendation
router.get("/user-recommendation", verifyJWT, getUserRecommendation);
// updating step and project status
router.patch("/update-step-status", verifyJWT, updateStepStatus);
router.patch("/update-project-status", verifyJWT, updateProjectStatus);

export default router;
