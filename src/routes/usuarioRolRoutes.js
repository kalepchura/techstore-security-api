import express from "express";
import { asignarRol } from "../controllers/usuarioRolController.js";

const router = express.Router();

router.post("/", asignarRol);

export default router;