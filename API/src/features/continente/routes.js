import { Router } from "express";
import ContinenteController from "./controller.js";

const router = Router();

router.get("/", ContinenteController.getAll);
router.get("/:id", ContinenteController.getById);

export default router;