import { Router } from "express";
import {
  checkCurrentAffairQuiz,
  getCurrentAffairs,
} from "../controllers/currentAffair.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import { checkCaQuizSchema } from "../validators/content.validator.js";

const router = Router();

router.use(protect);
router.get("/", getCurrentAffairs);
router.post(
  "/:id/quiz/:quizId/check",
  validateBody(checkCaQuizSchema),
  checkCurrentAffairQuiz
);

export default router;
