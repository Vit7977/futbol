import { Router } from "express";
import { validate } from "../../middlewares/validate.js";
import { idSchema } from "./dto.js";
import ContinenteController from "./controller.js";

const router = Router();

router.get("/", ContinenteController.getAll);
router.get("/:id", validate(idSchema, "params"), ContinenteController.getById);

export default router;