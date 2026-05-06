import express from "express";
import {
  crearRol,
  obtenerRoles,
  actualizarRol,
  eliminarRol
} from "../controllers/rolController.js";

const router = express.Router();

router.post("/", crearRol);
router.get("/", obtenerRoles);
router.put("/:id", actualizarRol);
router.delete("/:id", eliminarRol);

export default router;