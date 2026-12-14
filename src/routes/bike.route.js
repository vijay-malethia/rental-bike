import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { authorize } from "../middlewares/role.middleware.js";
import { USER_ROLE } from "../constants/user.constants.js";
import { createBike, getBikes } from "../controllers/bike.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { createBikeValidation } from "../validators/bike.validation.js";

const router = Router();

router.post(
  "/",
  authenticate,
  authorize(USER_ROLE.OWNER),
  validate(createBikeValidation),
  createBike,
);

router.get("/", getBikes);

export default router;
