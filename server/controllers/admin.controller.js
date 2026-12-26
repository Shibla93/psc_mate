import {
  bulkCreateQuestionsAdmin,
  createChapterAdmin,
  createCurrentAffairAdmin,
  createMockTestAdmin,
  createQuestionAdmin,
  createSubjectAdmin,
  createTopicAdmin,
  deleteChapterAdmin,
  deleteCurrentAffairAdmin,
  deleteMockTestAdmin,
  deleteQuestionAdmin,
  deleteSubjectAdmin,
  deleteTopicAdmin,
  getAdminStats,
  getExamSettingAdmin,
  listCurrentAffairsAdmin,
  listMockTestsAdmin,
  listQuestionsAdmin,
  listStudentsForAdmin,
  updateChapterAdmin,
  updateCurrentAffairAdmin,
  updateMockTestAdmin,
  updateQuestionAdmin,
  updateStudentStatusForAdmin,
  updateStudentSubscriptionForAdmin,
  updateSubjectAdmin,
  updateTopicAdmin,
  upsertExamSettingAdmin,
} from "../services/admin.service.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getStats = asyncHandler(async (_req, res) => {
  const stats = await getAdminStats();
  res.status(200).json(new ApiResponse(200, "Admin statistics loaded", stats));
});

export const getStudents = asyncHandler(async (req, res) => {
  const students = await listStudentsForAdmin({
    search: req.query.search,
    limit: req.query.limit,
  });
  res.status(200).json(new ApiResponse(200, "Students loaded", { students }));
});

export const toggleStudentActive = asyncHandler(async (req, res) => {
  const student = await updateStudentStatusForAdmin({
    studentId: req.params.id,
    isActive: req.body.isActive,
    adminId: req.user._id,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Student account updated", { student }));
});

export const updateStudentSubscription = asyncHandler(async (req, res) => {
  const subscription = await updateStudentSubscriptionForAdmin({
    studentId: req.params.id,
    payload: req.body,
  });
  res
    .status(200)
    .json(
      new ApiResponse(200, "Student subscription updated", { subscription })
    );
});

export const createSubject = asyncHandler(async (req, res) => {
  const subject = await createSubjectAdmin(req.body);
  res.status(201).json(new ApiResponse(201, "Subject created", { subject }));
});

export const updateSubject = asyncHandler(async (req, res) => {
  const subject = await updateSubjectAdmin(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, "Subject updated", { subject }));
});

export const deleteSubject = asyncHandler(async (req, res) => {
  await deleteSubjectAdmin(req.params.id);
  res.status(200).json(new ApiResponse(200, "Subject deleted"));
});

export const createTopic = asyncHandler(async (req, res) => {
  const topic = await createTopicAdmin(req.body);
  res.status(201).json(new ApiResponse(201, "Topic created", { topic }));
});

export const updateTopic = asyncHandler(async (req, res) => {
  const topic = await updateTopicAdmin(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, "Topic updated", { topic }));
});

export const deleteTopic = asyncHandler(async (req, res) => {
  await deleteTopicAdmin(req.params.id);
  res.status(200).json(new ApiResponse(200, "Topic deleted"));
});

export const createChapter = asyncHandler(async (req, res) => {
  const chapter = await createChapterAdmin(req.body);
  res.status(201).json(new ApiResponse(201, "Chapter created", { chapter }));
});

export const updateChapter = asyncHandler(async (req, res) => {
  const chapter = await updateChapterAdmin(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, "Chapter updated", { chapter }));
});

export const deleteChapter = asyncHandler(async (req, res) => {
  await deleteChapterAdmin(req.params.id);
  res.status(200).json(new ApiResponse(200, "Chapter deleted"));
});

export const getQuestions = asyncHandler(async (req, res) => {
  const questions = await listQuestionsAdmin({
    subjectId: req.query.subjectId,
    category: req.query.category,
    search: req.query.search,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Questions loaded", { questions }));
});

export const createQuestion = asyncHandler(async (req, res) => {
  const question = await createQuestionAdmin(req.body);
  res.status(201).json(new ApiResponse(201, "Question added", { question }));
});

export const bulkImportQuestions = asyncHandler(async (req, res) => {
  const created = await bulkCreateQuestionsAdmin(req.body.questions);
  res.status(201).json(
    new ApiResponse(201, `Imported ${created.length} questions`, {
      count: created.length,
    })
  );
});

export const updateQuestion = asyncHandler(async (req, res) => {
  const question = await updateQuestionAdmin(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, "Question updated", { question }));
});

export const deleteQuestion = asyncHandler(async (req, res) => {
  await deleteQuestionAdmin(req.params.id);
  res.status(200).json(new ApiResponse(200, "Question deleted"));
});

export const getMockTests = asyncHandler(async (_req, res) => {
  const tests = await listMockTestsAdmin();
  res.status(200).json(new ApiResponse(200, "Mock tests loaded", { tests }));
});

export const createMockTest = asyncHandler(async (req, res) => {
  const test = await createMockTestAdmin({
    payload: req.body,
    adminId: req.user._id,
  });
  res.status(201).json(new ApiResponse(201, "Mock test created", { test }));
});

export const updateMockTest = asyncHandler(async (req, res) => {
  const test = await updateMockTestAdmin(req.params.id, req.body);
  res.status(200).json(new ApiResponse(200, "Mock test updated", { test }));
});

export const deleteMockTest = asyncHandler(async (req, res) => {
  await deleteMockTestAdmin(req.params.id);
  res.status(200).json(new ApiResponse(200, "Mock test deleted"));
});

export const getCurrentAffairs = asyncHandler(async (_req, res) => {
  const items = await listCurrentAffairsAdmin();
  res
    .status(200)
    .json(new ApiResponse(200, "Current affairs loaded", { items }));
});

export const createCurrentAffair = asyncHandler(async (req, res) => {
  const item = await createCurrentAffairAdmin({
    payload: req.body,
    adminId: req.user._id,
  });
  res
    .status(201)
    .json(new ApiResponse(201, "Current affair created", { item }));
});

export const updateCurrentAffair = asyncHandler(async (req, res) => {
  const item = await updateCurrentAffairAdmin(req.params.id, req.body);
  res
    .status(200)
    .json(new ApiResponse(200, "Current affair updated", { item }));
});

export const deleteCurrentAffair = asyncHandler(async (req, res) => {
  await deleteCurrentAffairAdmin(req.params.id);
  res.status(200).json(new ApiResponse(200, "Current affair deleted"));
});

export const getExamSetting = asyncHandler(async (_req, res) => {
  const setting = await getExamSettingAdmin();
  res
    .status(200)
    .json(new ApiResponse(200, "Exam setting loaded", { setting }));
});

export const updateExamSetting = asyncHandler(async (req, res) => {
  const setting = await upsertExamSettingAdmin({
    payload: req.body,
    adminId: req.user._id,
  });
  res
    .status(200)
    .json(new ApiResponse(200, "Exam setting saved", { setting }));
});
