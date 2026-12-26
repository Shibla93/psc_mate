import { Router } from "express";
import {
  createSession,
  listSessions,
} from "../controllers/planner.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { createSessionSchema } from "../validators/planner.validator.js";

const router = Router();

router.use(protect);
router.get("/", listSessions);
router.post("/", validateBody(createSessionSchema), createSession);

export default router;
