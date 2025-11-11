import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
// import { verifyJWT } from "../middlewares/auth.middleware.js";
import { fetchResumeData } from "../controllers/response.controller.js";

const router = Router();

// router.route("/upload").get(fetchResumeData);

router.route("/recommend").post(upload.single("resume"), fetchResumeData);

export default router;
