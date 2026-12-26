import { Chapter } from "../models/Chapter.js";
import { StudentProgress } from "../models/StudentProgress.js";
import { Subject } from "../models/Subject.js";
import { Topic } from "../models/Topic.js";

export const getSyllabusTreeForUser = async (userId) => {
  const [subjects, topics, chapters, progressDocs] = await Promise.all([
    Subject.find({ isActive: true }).sort({ order: 1 }).lean(),
    Topic.find({ isActive: true }).sort({ order: 1 }).lean(),
    Chapter.find({ isActive: true }).sort({ order: 1 }).lean(),
    StudentProgress.find({ userId }).lean(),
  ]);

  const progressByChapterId = new Map(
    progressDocs.map((p) => [p.chapterId.toString(), p])
  );

  const chaptersByTopicId = new Map();
  for (const ch of chapters) {
    const topicKey = ch.topicId.toString();
    const prog = progressByChapterId.get(ch._id.toString());

    const enrichedChapter = {
      _id: ch._id,
      code: ch.code,
      titleMl: ch.titleMl,
      titleEn: ch.titleEn,
      subtopics: ch.subtopics || [],
      estimatedMinutes: ch.estimatedMinutes,
      order: ch.order,
      progress: {
        status: prog?.status || "not_started",
        priority: prog?.priority || "medium",
        personalNote: prog?.personalNote || "",
        completedAt: prog?.completedAt || null,
      },
    };

    if (!chaptersByTopicId.has(topicKey)) {
      chaptersByTopicId.set(topicKey, []);
    }
    chaptersByTopicId.get(topicKey).push(enrichedChapter);
  }

  const topicsBySubjectId = new Map();
  for (const topic of topics) {
    const subjKey = topic.subjectId.toString();
    if (!topicsBySubjectId.has(subjKey)) {
      topicsBySubjectId.set(subjKey, []);
    }
    topicsBySubjectId.get(subjKey).push(topic);
  }

  const buildTopicTree = (subjectTopics) => {
    const nodeMap = new Map();
    for (const t of subjectTopics) {
      nodeMap.set(t._id.toString(), {
        _id: t._id,
        code: t.code,
        titleMl: t.titleMl,
        titleEn: t.titleEn,
        order: t.order,
        parentTopicId: t.parentTopicId ? t.parentTopicId.toString() : null,
        topics: [],
        chapters: chaptersByTopicId.get(t._id.toString()) || [],
      });
    }

    const roots = [];
    for (const node of nodeMap.values()) {
      if (node.parentTopicId && nodeMap.has(node.parentTopicId)) {
        nodeMap.get(node.parentTopicId).topics.push(node);
      } else {
        roots.push(node);
      }
    }

    const computeCounts = (node) => {
      let total = node.chapters.length;
      let completed = node.chapters.filter(
        (c) => c.progress.status === "completed"
      ).length;
      let inProgress = node.chapters.filter(
        (c) => c.progress.status === "in_progress"
      ).length;

      for (const child of node.topics) {
        const childStats = computeCounts(child);
        total += childStats.totalChapters;
        completed += childStats.completedChapters;
        inProgress += childStats.inProgressChapters;
      }

      node.stats = {
        totalChapters: total,
        completedChapters: completed,
        inProgressChapters: inProgress,
        completionPercent: total > 0 ? Math.round((completed / total) * 100) : 0,
      };
      return node.stats;
    };

    roots.forEach(computeCounts);
    return roots;
  };

  let overallTotal = 0;
  let overallCompleted = 0;
  let overallInProgress = 0;

  const syllabusSubjects = subjects.map((subject) => {
    const subjectTopics = topicsBySubjectId.get(subject._id.toString()) || [];
    const topicTree = buildTopicTree(subjectTopics);

    const totalChapters = topicTree.reduce(
      (sum, t) => sum + t.stats.totalChapters,
      0
    );
    const completedChapters = topicTree.reduce(
      (sum, t) => sum + t.stats.completedChapters,
      0
    );
    const inProgressChapters = topicTree.reduce(
      (sum, t) => sum + t.stats.inProgressChapters,
      0
    );

    overallTotal += totalChapters;
    overallCompleted += completedChapters;
    overallInProgress += inProgressChapters;

    return {
      _id: subject._id,
      code: subject.code,
      titleMl: subject.titleMl,
      titleEn: subject.titleEn,
      marks: subject.marks,
      order: subject.order,
      stats: {
        totalChapters,
        completedChapters,
        inProgressChapters,
        completionPercent:
          totalChapters > 0
            ? Math.round((completedChapters / totalChapters) * 100)
            : 0,
      },
      topics: topicTree,
    };
  });

  return {
    summary: {
      totalSubjects: syllabusSubjects.length,
      totalChapters: overallTotal,
      completedChapters: overallCompleted,
      inProgressChapters: overallInProgress,
      pendingChapters: Math.max(0, overallTotal - overallCompleted),
      completionPercent:
        overallTotal > 0
          ? Math.round((overallCompleted / overallTotal) * 100)
          : 0,
    },
    subjects: syllabusSubjects,
  };
};
