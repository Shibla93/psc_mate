import { Router } from "express";
import {
  getRemainingChapters,
  updateChapterProgress,
} from "../controllers/progress.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { upsertProgressSchema } from "../validators/progress.validator.js";

const router = Router();

router.use(protect);
router.get("/remaining", getRemainingChapters);
router.put(
  "/:chapterId",
  validateBody(upsertProgressSchema),
  updateChapterProgress
);

export default router;
