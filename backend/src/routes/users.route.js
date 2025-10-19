import { registerUser, loginUser, logoutUser } from "../controllers/users.controller.js";
import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(upload.none(), registerUser);

router.route("/login").post(upload.none(), loginUser);

// secured routes
router.route("/logout").post(verifyJWT, logoutUser);

export default router;
