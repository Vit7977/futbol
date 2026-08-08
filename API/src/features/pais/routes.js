import { Router } from 'express'
import { validate } from '../../middlewares/validate.js';
import { idSchema } from './dto.js';
import PaisController from './controller.js';

const router = Router();

router.get("/")
router.get("/:id", validate(idSchema, "params"), PaisController)

export default router;