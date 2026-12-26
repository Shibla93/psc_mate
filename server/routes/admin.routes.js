import { Router } from "express";
import {
  bulkImportQuestions,
  createChapter,
  createCurrentAffair,
  createMockTest,
  createQuestion,
  createSubject,
  createTopic,
  deleteChapter,
  deleteCurrentAffair,
  deleteMockTest,
  deleteQuestion,
  deleteSubject,
  deleteTopic,
  getCurrentAffairs,
  getExamSetting,
  getMockTests,
  getQuestions,
  getStats,
  getStudents,
  toggleStudentActive,
  updateChapter,
  updateCurrentAffair,
  updateExamSetting,
  updateMockTest,
  updateQuestion,
  updateSubject,
  updateTopic,
} from "../controllers/admin.controller.js";
import { authorizeRoles, protect } from "../middleware/auth.middleware.js";
import { validateBody } from "../middleware/validate.middleware.js";
import {
  bulkQuestionsSchema,
  chapterSchema,
  currentAffairSchema,
  examSettingSchema,
  mockTestSchema,
  questionSchema,
  subjectSchema,
  topicSchema,
  updateStudentStatusSchema,
} from "../validators/admin.validator.js";

const router = Router();

router.use(protect, authorizeRoles("admin"));

router.get("/stats", getStats);

// Students
router.get("/students", getStudents);
router.patch(
  "/students/:id/status",
  validateBody(updateStudentStatusSchema),
  toggleStudentActive
);

// Syllabus CRUD
router.post("/subjects", validateBody(subjectSchema), createSubject);
router.patch("/subjects/:id", validateBody(subjectSchema.partial()), updateSubject);
router.delete("/subjects/:id", deleteSubject);

router.post("/topics", validateBody(topicSchema), createTopic);
router.patch("/topics/:id", validateBody(topicSchema.partial()), updateTopic);
router.delete("/topics/:id", deleteTopic);

router.post("/chapters", validateBody(chapterSchema), createChapter);
router.patch("/chapters/:id", validateBody(chapterSchema.partial()), updateChapter);
router.delete("/chapters/:id", deleteChapter);

// Questions & Mock Tests
router.get("/questions", getQuestions);
router.post("/questions", validateBody(questionSchema), createQuestion);
router.post(
  "/questions/bulk",
  validateBody(bulkQuestionsSchema),
  bulkImportQuestions
);
router.patch("/questions/:id", validateBody(questionSchema.partial()), updateQuestion);
router.delete("/questions/:id", deleteQuestion);

router.get("/tests", getMockTests);
router.post("/tests", validateBody(mockTestSchema), createMockTest);
router.patch("/tests/:id", validateBody(mockTestSchema.partial()), updateMockTest);
router.delete("/tests/:id", deleteMockTest);

// Current Affairs
router.get("/current-affairs", getCurrentAffairs);
router.post(
  "/current-affairs",
  validateBody(currentAffairSchema),
  createCurrentAffair
);
router.patch(
  "/current-affairs/:id",
  validateBody(currentAffairSchema.partial()),
  updateCurrentAffair
);
router.delete("/current-affairs/:id", deleteCurrentAffair);

// Official Exam Date Configuration
router.get("/exam-setting", getExamSetting);
router.put("/exam-setting", validateBody(examSettingSchema), updateExamSetting);

export default router;
