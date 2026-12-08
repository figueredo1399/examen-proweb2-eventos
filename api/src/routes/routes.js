import { Router } from "express";
import {
  getEventos,
  comprarEntrada,
  cancelarCompra,
} from "../controllers/eventoController.js";

const router = Router();

router.get("/eventos", getEventos);
router.post("/clientes", comprarEntrada);
router.delete("/clientes/:id", cancelarCompra);

export default router;
