import express from "express";
import { register, login, verificarMFA } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/mfa", verificarMFA);

export default router;