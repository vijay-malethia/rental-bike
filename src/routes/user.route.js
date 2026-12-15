import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { getUser } from "../controllers/user.controller.js";

const router = Router();

router.get("/profile", authenticate, getUser);

export default router;
