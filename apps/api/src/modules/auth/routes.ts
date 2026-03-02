import { Router } from "express";
import * as AuthController from "./controllers";
import { validateRequest } from "../../middleware/validate";
import { RegisterSchema, LoginSchema } from "@repo/validators";

const router = Router();

router.post("/register", validateRequest(RegisterSchema), AuthController.register);
router.post("/login", validateRequest(LoginSchema), AuthController.login);
router.get("/me", AuthController.me);
router.post("/logout", AuthController.logout);

export default router;
