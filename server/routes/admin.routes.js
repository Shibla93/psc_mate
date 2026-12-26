import multer from "multer";
import { Router } from "express";
import {
  autoGenerateMockTest,
  fetchCurrentAffairsFromRss,
  importQuestionsFromPdf,
} from "../controllers/automation.controller.js";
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
  updateStudentSubscription,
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
  updateStudentSubscriptionSchema,
} from "../validators/admin.validator.js";

import {
  autoGenerateTestSchema,
  fetchRssCaSchema,
} from "../validators/automation.validator.js";
import { ApiError } from "../utils/ApiError.js";

const pdfUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new ApiError(400, "Only PDF files are supported"), false);
    }
  },
});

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
router.put(
  "/students/:id/subscription",
  validateBody(updateStudentSubscriptionSchema),
  updateStudentSubscription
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
router.post(
  "/questions/parse-pdf",
  pdfUpload.single("pdf"),
  importQuestionsFromPdf
);
router.patch("/questions/:id", validateBody(questionSchema.partial()), updateQuestion);
router.delete("/questions/:id", deleteQuestion);

router.get("/tests", getMockTests);
router.post(
  "/tests/auto-generate",
  validateBody(autoGenerateTestSchema),
  autoGenerateMockTest
);
router.post("/tests", validateBody(mockTestSchema), createMockTest);
router.patch("/tests/:id", validateBody(mockTestSchema.partial()), updateMockTest);
router.delete("/tests/:id", deleteMockTest);

// Current Affairs
router.get("/current-affairs", getCurrentAffairs);
router.post(
  "/current-affairs/fetch-rss",
  validateBody(fetchRssCaSchema),
  fetchCurrentAffairsFromRss
);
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
