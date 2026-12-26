import { Router } from "express";
import {
  checkPracticeAnswer,
  getAttemptDetail,
  getMyAttempts,
  getPracticeQuestions,
  getTests,
  startTest,
  submitTest,
} from "../controllers/test.controller.js";
import { protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import {
  checkPracticeAnswerSchema,
  submitMockTestSchema,
} from "../validators/test.validator.js";

const router = Router();

router.use(protect);
router.get("/", getTests);
router.get("/attempts", getMyAttempts);
router.get("/attempts/:attemptId", getAttemptDetail);
router.get("/practice", getPracticeQuestions);
router.post(
  "/practice/check",
  validateBody(checkPracticeAnswerSchema),
  checkPracticeAnswer
);
router.get("/:id/start", startTest);
router.post("/:id/submit", validateBody(submitMockTestSchema), submitTest);

export default router;
