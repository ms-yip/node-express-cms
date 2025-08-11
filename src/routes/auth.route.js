import { Router } from "express";
const router = Router();

import { getCaptcha, login } from "../controllers/user.controller.js";
import { loginValidation } from "../validators/validation.js";

router.post("/auth/token", loginValidation, login);
router.get("/captcha", getCaptcha);

export default router;
