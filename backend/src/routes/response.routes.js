import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
import {
  fetchResumeData,
  recommendation,
} from "../controllers/response.controller.js";

const router = Router();

router.route("/resume").post(upload.single("resume"), fetchResumeData);

router.route("/recommend").post(upload.none(), recommendation);

export default router;
