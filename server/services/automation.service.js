import mongoose from "mongoose";
import { PDFParse } from "pdf-parse";
import Parser from "rss-parser";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { ApiError } from "../utils/ApiError.js";
import { getDateKey } from "../utils/dateUtils.js";

const LETTER_TO_INDEX = { A: 0, B: 1, C: 2, D: 3 };

const DEFAULT_RSS_FEEDS = [
  {
    name: "The Hindu - Kerala",
    url: "https://www.thehindu.com/news/national/kerala/feeder/default.rss",
    category: "kerala",
  },
  {
    name: "The Hindu - National",
    url: "https://www.thehindu.com/news/national/feeder/default.rss",
    category: "national",
  },
  {
    name: "24 News - Malayalam",
    url: "https://www.twentyfournews.com/feed",
    category: "kerala",
  },
];

const sanitizeXmlEntities = (xml) =>
  xml.replace(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g, "&amp;");

const stripHtml = (html = "") =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();

/**
 * Extract numbered MCQs + optional inline/trailing answer key from PSC PDF text.
 */
export const parseQuestionsFromPdfText = (rawText) => {
  const normalized = rawText.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  // Extract trailing answer key pairs like "1. B", "2) A", "3 - C"
  const answerKeyMap = new Map();
  const keySectionMatch = normalized.match(
    /(?:answer\s*key|answers|ഉത്തരസൂചിക|ഉത്തരങ്ങൾ)[\s\S]{0,4000}$/i
  );
  if (keySectionMatch) {
    const keyText = keySectionMatch[0];
    const keyRegex = /\b(\d{1,3})\s*[.):\-–]\s*\(?([A-Da-d])\)?\b/g;
    let m;
    while ((m = keyRegex.exec(keyText)) !== null) {
      answerKeyMap.set(
        Number(m[1]),
        LETTER_TO_INDEX[m[2].toUpperCase()] ?? 0
      );
    }
  }

  // Split text into numbered question blocks: "1. ..." or "1) ..." or "Q1. ..."
  const blockRegex =
    /(?:^|\n)\s*(?:Q\.?\s*)?(\d{1,3})\s*[.)]\s+([\s\S]*?)(?=(?:\n\s*(?:Q\.?\s*)?\d{1,3}\s*[.)]\s+)|$)/g;

  const parsedQuestions = [];
  let match;

  while ((match = blockRegex.exec(normalized)) !== null) {
    const qNumber = Number(match[1]);
    const block = match[2].trim();
    if (!block || block.length < 10) continue;

    // Locate options (A)...(B)...(C)...(D)... or A)...B)...C)...D)...
    const optMatch = block.match(
      /([\s\S]*?)(?:\n|\s)\(?[Aa]\)\s*([\s\S]*?)(?:\n|\s)\(?[Bb]\)\s*([\s\S]*?)(?:\n|\s)\(?[Cc]\)\s*([\s\S]*?)(?:\n|\s)\(?[Dd]\)\s*([\s\S]*)$/
    );
    if (!optMatch) continue;

    const questionText = optMatch[1].replace(/\s+/g, " ").trim();
    const optA = optMatch[2].replace(/\s+/g, " ").trim();
    const optB = optMatch[3].replace(/\s+/g, " ").trim();
    const optC = optMatch[4].replace(/\s+/g, " ").trim();
    let optDChunk = optMatch[5].trim();

    let correctOptionIndex = answerKeyMap.get(qNumber) ?? 0;
    let explanationText = "";

    // Check for inline answer / explanation after option D
    const inlineAnsMatch = optDChunk.match(
      /(?:Ans(?:wer)?|ഉത്തരം)\s*[:\-–]?\s*\(?([A-Da-d])\)?([\s\S]*)$/i
    );
    if (inlineAnsMatch) {
      correctOptionIndex =
        LETTER_TO_INDEX[inlineAnsMatch[1].toUpperCase()] ?? correctOptionIndex;
      optDChunk = optDChunk.slice(0, inlineAnsMatch.index).trim();
      explanationText = inlineAnsMatch[2]
        .replace(/^[\s.:;\-–]+/, "")
        .replace(/\s+/g, " ")
        .trim();
    }

    const optD = optDChunk.replace(/\s+/g, " ").trim();
    if (!questionText || !optA || !optB || !optC || !optD) continue;

    parsedQuestions.push({
      questionNumber: qNumber,
      questionMl: questionText,
      options: [
        { textMl: optA },
        { textMl: optB },
        { textMl: optC },
        { textMl: optD },
      ],
      correctOptionIndex,
      explanationMl: explanationText,
    });
  }

  return parsedQuestions;
};

export const extractQuestionsFromPdfBuffer = async (buffer) => {
  if (!buffer || buffer.length === 0) {
    throw new ApiError(400, "Uploaded PDF file is empty");
  }

  const parser = new PDFParse({ data: buffer });
  try {
    const textResult = await parser.getText();
    const rawText = textResult.text || "";
    const parsedQuestions = parseQuestionsFromPdfText(rawText);

    return {
      totalPages: textResult.total || 0,
      totalExtracted: parsedQuestions.length,
      rawTextPreview: rawText.slice(0, 1500),
      parsedQuestions,
    };
  } finally {
    await parser.destroy();
  }
};

export const autoGenerateMockTestAdmin = async ({ payload, adminId }) => {
  const {
    titleMl,
    testType,
    subjectId,
    questionCount,
    durationMinutes,
    negativeMark,
    category,
    isPublished,
  } = payload;

  const baseFilter = { isActive: true };
  if (category !== "all") {
    baseFilter.category = category;
  }

  let selectedIds = [];

  if (testType === "subject") {
    if (!subjectId || !mongoose.isValidObjectId(subjectId)) {
      throw new ApiError(400, "Please select a valid subject for subject-wise mock test");
    }
    const sampled = await Question.aggregate([
      {
        $match: {
          ...baseFilter,
          subjectId: new mongoose.Types.ObjectId(subjectId),
        },
      },
      { $sample: { size: questionCount } },
      { $project: { _id: 1 } },
    ]);
    selectedIds = sampled.map((q) => q._id);
  } else {
    // Full LDC pattern proportional distribution using subject marks (50/20/10/10/10)
    const subjects = await Subject.find({ isActive: true }).sort({ order: 1 }).lean();
    const totalMarks = subjects.reduce((s, x) => s + (x.marks || 0), 0) || 100;
    const pickedSet = new Set();

    for (const subj of subjects) {
      const targetForSubject = Math.max(
        1,
        Math.round(((subj.marks || 10) / totalMarks) * questionCount)
      );
      const sampled = await Question.aggregate([
        { $match: { ...baseFilter, subjectId: subj._id } },
        { $sample: { size: targetForSubject } },
        { $project: { _id: 1 } },
      ]);
      for (const q of sampled) {
        if (selectedIds.length < questionCount) {
          const idStr = q._id.toString();
          if (!pickedSet.has(idStr)) {
            pickedSet.add(idStr);
            selectedIds.push(q._id);
          }
        }
      }
    }

    // Fill remaining slots if any subject had fewer questions than its target quota
    if (selectedIds.length < questionCount) {
      const remainingNeeded = questionCount - selectedIds.length;
      const excludeIds = selectedIds;
      const extra = await Question.aggregate([
        { $match: { ...baseFilter, _id: { $nin: excludeIds } } },
        { $sample: { size: remainingNeeded } },
        { $project: { _id: 1 } },
      ]);
      selectedIds.push(...extra.map((q) => q._id));
    }
  }

  if (selectedIds.length === 0) {
    throw new ApiError(
      400,
      "No matching verified questions found in the Question Bank. Import PYQs or add questions first."
    );
  }

  const test = await MockTest.create({
    titleMl,
    testType,
    subjectId: testType === "subject" ? subjectId : null,
    questionIds: selectedIds,
    durationMinutes,
    marksPerQuestion: 1,
    negativeMark,
    isPublished,
    createdBy: adminId,
  });

  return {
    test,
    selectedQuestionCount: selectedIds.length,
    requestedCount: questionCount,
  };
};

export const fetchRssCurrentAffairsDrafts = async ({
  feedUrl,
  category = "national",
  limit = 10,
  adminId = null,
  autoPublish = false,
}) => {
  const parser = new Parser({
    timeout: 12000,
    headers: { "User-Agent": "PSCMate-RSS-Reader/1.0" },
  });

  const targetUrl = feedUrl || DEFAULT_RSS_FEEDS[0].url;
  let feed;
  try {
    const response = await fetch(targetUrl, {
      headers: { "User-Agent": "PSCMate-RSS-Reader/1.0" },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      throw new Error(`Status code ${response.status}`);
    }
    const rawXml = await response.text();
    feed = await parser.parseString(sanitizeXmlEntities(rawXml));
  } catch (err) {
    throw new ApiError(
      502,
      `Could not fetch RSS feed (${err.message}). Try another public RSS feed URL.`
    );
  }

  const sourceName = feed.title?.trim() || "Official RSS Feed";
  const items = (feed.items || []).slice(0, limit);

  let createdCount = 0;
  let skippedDuplicates = 0;
  const createdItems = [];

  for (const item of items) {
    const titleMl = stripHtml(item.title || "");
    const summaryMl =
      stripHtml(item.contentSnippet || item.content || item.summary || "") ||
      titleMl;

    if (!titleMl) continue;

    const pubDate = item.isoDate || item.pubDate ? new Date(item.isoDate || item.pubDate) : new Date();
    const validDate = Number.isNaN(pubDate.getTime()) ? new Date() : pubDate;
    const dateKey = getDateKey(validDate);

    const duplicate = await CurrentAffair.exists({ dateKey, titleMl });
    if (duplicate) {
      skippedDuplicates += 1;
      continue;
    }

    const doc = await CurrentAffair.create({
      date: validDate,
      dateKey,
      category,
      titleMl,
      summaryMl: summaryMl.slice(0, 2000),
      keyFactsMl: item.link ? [`Source link: ${item.link}`] : [],
      sourceName,
      isPublished: Boolean(autoPublish),
      publishedBy: adminId,
    });

    createdCount += 1;
    createdItems.push(doc);
  }

  return {
    sourceName,
    fetchedTotal: items.length,
    createdDrafts: createdCount,
    skippedDuplicates,
    items: createdItems,
  };
};
