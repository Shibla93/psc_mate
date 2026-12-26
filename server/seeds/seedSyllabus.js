import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { Chapter } from "../models/Chapter.js";
import { Subject } from "../models/Subject.js";
import { Topic } from "../models/Topic.js";
import { ldcSyllabus } from "./officialLdcSyllabus.data.js";

const upsertTopic = async ({ subjectId, parentTopicId, code, titleMl, order }) => {
  return Topic.findOneAndUpdate(
    { subjectId, code: code.toLowerCase() },
    {
      $set: {
        subjectId,
        parentTopicId: parentTopicId || null,
        code: code.toLowerCase(),
        titleMl,
        order,
        isActive: true,
      },
    },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
  );
};

const upsertChapter = async ({ subjectId, topicId, code, titleMl, order }) => {
  return Chapter.findOneAndUpdate(
    { code: code.toLowerCase() },
    {
      $set: {
        subjectId,
        topicId,
        code: code.toLowerCase(),
        titleMl,
        order,
        isActive: true,
      },
    },
    { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
  );
};

const seedOfficialSyllabus = async () => {
  await connectDB();

  let subjectCount = 0;
  let topicCount = 0;
  let chapterCount = 0;

  for (let sIdx = 0; sIdx < ldcSyllabus.length; sIdx += 1) {
    const subjectItem = ldcSyllabus[sIdx];

    const subjectDoc = await Subject.findOneAndUpdate(
      { code: subjectItem.id.toLowerCase() },
      {
        $set: {
          code: subjectItem.id.toLowerCase(),
          titleMl: subjectItem.title,
          marks: subjectItem.marks,
          order: sIdx + 1,
          isActive: true,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true }
    );
    subjectCount += 1;

    let fallbackMainTopic = null;

    const walkNodes = async (nodes, parentTopicId = null) => {
      for (let i = 0; i < nodes.length; i += 1) {
        const node = nodes[i];
        const hasChildren = Array.isArray(node.children) && node.children.length > 0;

        if (hasChildren) {
          const topicDoc = await upsertTopic({
            subjectId: subjectDoc._id,
            parentTopicId,
            code: node.id,
            titleMl: node.title,
            order: i + 1,
          });
          topicCount += 1;
          await walkNodes(node.children, topicDoc._id);
        } else {
          let targetTopicId = parentTopicId;

          if (!targetTopicId) {
            if (!fallbackMainTopic) {
              fallbackMainTopic = await upsertTopic({
                subjectId: subjectDoc._id,
                parentTopicId: null,
                code: `${subjectItem.id}-main`,
                titleMl: subjectItem.title,
                order: 1,
              });
              topicCount += 1;
            }
            targetTopicId = fallbackMainTopic._id;
          }

          await upsertChapter({
            subjectId: subjectDoc._id,
            topicId: targetTopicId,
            code: node.id,
            titleMl: node.title,
            order: i + 1,
          });
          chapterCount += 1;
        }
      }
    };

    await walkNodes(subjectItem.topics, null);
  }

  console.log(
    `Syllabus seed complete: ${subjectCount} subjects, ${topicCount} topics, ${chapterCount} chapters.`
  );
  await mongoose.connection.close();
};

seedOfficialSyllabus().catch(async (err) => {
  console.error("Syllabus seed failed:", err);
  await mongoose.connection.close();
  process.exit(1);
});
