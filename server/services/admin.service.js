import mongoose from "mongoose";
import { AppSetting } from "../models/AppSetting.js";
import { Chapter } from "../models/Chapter.js";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { Subscription } from "../models/Subscription.js";
import { TestAttempt } from "../models/TestAttempt.js";
import { Topic } from "../models/Topic.js";
import { User } from "../models/User.js";
import { ApiError } from "../utils/ApiError.js";

const assertValidId = (id, label = "ID") => {
  if (!mongoose.isValidObjectId(id)) {
    throw new ApiError(400, `Invalid ${label}`);
  }
};

export const getAdminStats = async () => {
  const [
    totalStudents,
    activeStudents,
    totalSubjects,
    totalTopics,
    totalChapters,
    totalQuestions,
    pyqQuestions,
    totalMockTests,
    publishedMockTests,
    totalCurrentAffairs,
    publishedCurrentAffairs,
    totalTestAttempts,
    subjectsList,
    questionAgg,
    testTypeAgg,
  ] = await Promise.all([
    User.countDocuments({ role: "student" }),
    User.countDocuments({ role: "student", isActive: true }),
    Subject.countDocuments({ isActive: true }),
    Topic.countDocuments({ isActive: true }),
    Chapter.countDocuments({ isActive: true }),
    Question.countDocuments({ isActive: true }),
    Question.countDocuments({ isActive: true, category: "official_pyq" }),
    MockTest.countDocuments(),
    MockTest.countDocuments({ isPublished: true }),
    CurrentAffair.countDocuments(),
    CurrentAffair.countDocuments({ isPublished: true }),
    TestAttempt.countDocuments(),
    Subject.find({ isActive: true })
      .sort({ order: 1 })
      .select("code titleMl titleEn marks")
      .lean(),
    Question.aggregate([
      { $match: { isActive: true } },
      {
        $group: {
          _id: "$subjectId",
          total: { $sum: 1 },
          pyqs: {
            $sum: {
              $cond: [{ $eq: ["$category", "official_pyq"] }, 1, 0],
            },
          },
        },
      },
    ]),
    MockTest.aggregate([
      { $match: { isPublished: true } },
      { $group: { _id: "$testType", count: { $sum: 1 } } },
    ]),
  ]);

  const qCountMap = new Map(
    questionAgg.map((row) => [String(row._id), { total: row.total, pyqs: row.pyqs }])
  );
  const bySubject = subjectsList.map((subj) => {
    const counts = qCountMap.get(String(subj._id)) || { total: 0, pyqs: 0 };
    return {
      _id: subj._id,
      code: subj.code,
      titleMl: subj.titleMl,
      titleEn: subj.titleEn,
      marks: subj.marks,
      total: counts.total,
      pyqs: counts.pyqs,
    };
  });

  const testsByType = {
    full_mock: 0,
    subject: 0,
    chapter: 0,
  };
  for (const row of testTypeAgg) {
    if (row._id in testsByType) {
      testsByType[row._id] = row.count;
    }
  }

  return {
    students: { total: totalStudents, active: activeStudents },
    syllabus: {
      subjects: totalSubjects,
      topics: totalTopics,
      chapters: totalChapters,
    },
    assessments: {
      totalQuestions,
      pyqQuestions,
      totalMockTests,
      publishedMockTests,
      totalTestAttempts,
      bySubject,
      testsByType,
    },
    currentAffairs: {
      total: totalCurrentAffairs,
      published: publishedCurrentAffairs,
    },
  };
};

// Students management
export const listStudentsForAdmin = async ({ search, limit = 50 }) => {
  const filter = { role: "student" };
  if (search && search.trim()) {
    const regex = new RegExp(search.trim(), "i");
    filter.$or = [{ name: regex }, { email: regex }];
  }

  const students = await User.find(filter)
    .sort({ createdAt: -1 })
    .limit(Math.min(100, Math.max(1, Number(limit) || 50)))
    .lean();

  const studentIds = students.map((s) => s._id);
  const subs = await Subscription.find({
    userId: { $in: studentIds },
    status: "active",
  })
    .sort({ createdAt: -1 })
    .lean();

  const now = new Date();
  const subMap = new Map();
  for (const sub of subs) {
    const key = sub.userId.toString();
    if (!subMap.has(key)) {
      const isExpired =
        sub.plan !== "free" &&
        sub.expiresAt &&
        new Date(sub.expiresAt) <= now;
      subMap.set(key, {
        _id: sub._id,
        plan: sub.plan,
        status: isExpired ? "expired" : sub.status,
        startsAt: sub.startsAt,
        expiresAt: sub.expiresAt,
        amountInr: sub.amountInr,
        paymentProvider: sub.paymentProvider,
        paymentReference: sub.paymentReference,
      });
    }
  }

  return students.map((stu) => ({
    ...stu,
    subscription: subMap.get(stu._id.toString()) || {
      plan: "free",
      status: "active",
      expiresAt: null,
      amountInr: 0,
      paymentProvider: "",
      paymentReference: "",
    },
  }));
};

export const updateStudentSubscriptionForAdmin = async ({
  studentId,
  payload,
}) => {
  assertValidId(studentId, "student ID");
  const user = await User.findOne({ _id: studentId, role: "student" });
  if (!user) throw new ApiError(404, "Student account not found");

  // Deactivate previous active subscriptions so only one current record stays active
  await Subscription.updateMany(
    { userId: user._id, status: "active" },
    { $set: { status: "expired" } }
  );

  const now = new Date();
  let expiresAt = null;
  if (payload.plan === "exam_pass") {
    const examSetting = await AppSetting.findOne({ key: "ldc_2027_exam" }).lean();
    if (examSetting?.isExamDateAnnounced && examSetting?.officialExamDate) {
      // Valid through the official exam day (+1 day buffer)
      expiresAt = new Date(
        new Date(examSetting.officialExamDate).getTime() + 24 * 60 * 60 * 1000
      );
    }
  } else if (payload.plan === "monthly") {
    const days = payload.durationDays || 30;
    expiresAt = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  } else if (payload.plan === "yearly") {
    const days = payload.durationDays || 365;
    expiresAt = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  }

  const subscription = await Subscription.create({
    userId: user._id,
    plan: payload.plan,
    status: "active",
    startsAt: now,
    expiresAt,
    amountInr: payload.plan === "free" ? 0 : payload.amountInr || 0,
    paymentProvider: payload.plan === "free" ? "" : "gpay_manual",
    paymentReference: payload.paymentReference || "",
  });

  return subscription.toJSON();
};

export const updateStudentStatusForAdmin = async ({
  studentId,
  isActive,
  adminId,
}) => {
  assertValidId(studentId, "student ID");
  if (studentId === adminId.toString()) {
    throw new ApiError(400, "You cannot deactivate your own account");
  }

  const user = await User.findOneAndUpdate(
    { _id: studentId, role: "student" },
    { $set: { isActive } },
    { returnDocument: "after" }
  );

  if (!user) throw new ApiError(404, "Student account not found");
  return user.toJSON();
};

// Syllabus CRUD
export const createSubjectAdmin = async (payload) => Subject.create(payload);

export const updateSubjectAdmin = async (id, payload) => {
  assertValidId(id, "subject ID");
  const updated = await Subject.findByIdAndUpdate(
    id,
    { $set: payload },
    { returnDocument: "after", runValidators: true }
  );
  if (!updated) throw new ApiError(404, "Subject not found");
  return updated;
};

export const deleteSubjectAdmin = async (id) => {
  assertValidId(id, "subject ID");
  const hasChapters = await Chapter.exists({ subjectId: id });
  if (hasChapters) {
    throw new ApiError(
      400,
      "Delete or reassign chapters under this subject before deleting it"
    );
  }
  await Topic.deleteMany({ subjectId: id });
  const deleted = await Subject.findByIdAndDelete(id);
  if (!deleted) throw new ApiError(404, "Subject not found");
  return deleted;
};

export const createTopicAdmin = async (payload) => {
  assertValidId(payload.subjectId, "subject ID");
  return Topic.create(payload);
};

export const updateTopicAdmin = async (id, payload) => {
  assertValidId(id, "topic ID");
  const updated = await Topic.findByIdAndUpdate(
    id,
    { $set: payload },
    { returnDocument: "after", runValidators: true }
  );
  if (!updated) throw new ApiError(404, "Topic not found");
  return updated;
};

export const deleteTopicAdmin = async (id) => {
  assertValidId(id, "topic ID");
  const hasChapters = await Chapter.exists({ topicId: id });
  if (hasChapters) {
    throw new ApiError(400, "Delete chapters inside this topic first");
  }
  const deleted = await Topic.findByIdAndDelete(id);
  if (!deleted) throw new ApiError(404, "Topic not found");
  return deleted;
};

export const createChapterAdmin = async (payload) => {
  assertValidId(payload.subjectId, "subject ID");
  assertValidId(payload.topicId, "topic ID");
  return Chapter.create(payload);
};

export const updateChapterAdmin = async (id, payload) => {
  assertValidId(id, "chapter ID");
  const updated = await Chapter.findByIdAndUpdate(
    id,
    { $set: payload },
    { returnDocument: "after", runValidators: true }
  );
  if (!updated) throw new ApiError(404, "Chapter not found");
  return updated;
};

export const deleteChapterAdmin = async (id) => {
  assertValidId(id, "chapter ID");
  const deleted = await Chapter.findByIdAndDelete(id);
  if (!deleted) throw new ApiError(404, "Chapter not found");
  return deleted;
};

// Questions & Mock Tests
export const listQuestionsAdmin = async ({ subjectId, category, search }) => {
  const filter = {};
  if (subjectId && mongoose.isValidObjectId(subjectId)) {
    filter.subjectId = subjectId;
  }
  if (category && ["official_pyq", "verified_practice", "model"].includes(category)) {
    filter.category = category;
  }
  if (search && search.trim()) {
    filter.questionMl = new RegExp(search.trim(), "i");
  }

  return Question.find(filter)
    .sort({ createdAt: -1 })
    .limit(100)
    .populate("subjectId", "titleMl")
    .lean();
};

export const createQuestionAdmin = async (payload) => {
  assertValidId(payload.subjectId, "subject ID");
  return Question.create(payload);
};

export const bulkCreateQuestionsAdmin = async (questions) => {
  return Question.insertMany(questions, { ordered: true });
};

export const updateQuestionAdmin = async (id, payload) => {
  assertValidId(id, "question ID");
  const updated = await Question.findByIdAndUpdate(
    id,
    { $set: payload },
    { returnDocument: "after", runValidators: true }
  );
  if (!updated) throw new ApiError(404, "Question not found");
  return updated;
};

export const deleteQuestionAdmin = async (id) => {
  assertValidId(id, "question ID");
  const deleted = await Question.findByIdAndDelete(id);
  if (!deleted) throw new ApiError(404, "Question not found");
  return deleted;
};

export const listMockTestsAdmin = async () =>
  MockTest.find()
    .sort({ createdAt: -1 })
    .populate("subjectId", "titleMl")
    .lean();

export const createMockTestAdmin = async ({ payload, adminId }) =>
  MockTest.create({ ...payload, createdBy: adminId });

export const updateMockTestAdmin = async (id, payload) => {
  assertValidId(id, "mock test ID");
  const updated = await MockTest.findByIdAndUpdate(
    id,
    { $set: payload },
    { returnDocument: "after", runValidators: true }
  );
  if (!updated) throw new ApiError(404, "Mock test not found");
  return updated;
};

export const deleteMockTestAdmin = async (id) => {
  assertValidId(id, "mock test ID");
  const deleted = await MockTest.findByIdAndDelete(id);
  if (!deleted) throw new ApiError(404, "Mock test not found");
  return deleted;
};

// Current Affairs
export const listCurrentAffairsAdmin = async () =>
  CurrentAffair.find().sort({ date: -1, createdAt: -1 }).limit(100).lean();

export const createCurrentAffairAdmin = async ({ payload, adminId }) =>
  CurrentAffair.create({
    ...payload,
    date: new Date(`${payload.dateKey}T00:00:00.000Z`),
    publishedBy: adminId,
  });

export const updateCurrentAffairAdmin = async (id, payload) => {
  assertValidId(id, "current affair ID");
  const updateData = { ...payload };
  if (payload.dateKey) {
    updateData.date = new Date(`${payload.dateKey}T00:00:00.000Z`);
  }
  const updated = await CurrentAffair.findByIdAndUpdate(
    id,
    { $set: updateData },
    { returnDocument: "after", runValidators: true }
  );
  if (!updated) throw new ApiError(404, "Current affair not found");
  return updated;
};

export const deleteCurrentAffairAdmin = async (id) => {
  assertValidId(id, "current affair ID");
  const deleted = await CurrentAffair.findByIdAndDelete(id);
  if (!deleted) throw new ApiError(404, "Current affair not found");
  return deleted;
};

// Official Exam Date Config
export const getExamSettingAdmin = async () => {
  const setting = await AppSetting.findOne({ key: "ldc_2027_exam" }).lean();
  return (
    setting || {
      key: "ldc_2027_exam",
      examTitle: "Kerala PSC LDC 2027",
      isExamDateAnnounced: false,
      officialExamDate: null,
      announcementNote: "",
    }
  );
};

export const upsertExamSettingAdmin = async ({ payload, adminId }) => {
  return AppSetting.findOneAndUpdate(
    { key: "ldc_2027_exam" },
    {
      $set: {
        examTitle: payload.examTitle || "Kerala PSC LDC 2027",
        isExamDateAnnounced: payload.isExamDateAnnounced,
        officialExamDate:
          payload.isExamDateAnnounced && payload.officialExamDate
            ? new Date(payload.officialExamDate)
            : null,
        announcementNote: payload.announcementNote || "",
        updatedBy: adminId,
      },
    },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
  );
};
