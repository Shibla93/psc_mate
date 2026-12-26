import dotenv from "dotenv";
import mongoose from "mongoose";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";

dotenv.config();

const SUBJECT_ID = new mongoose.Types.ObjectId("6b159c9cc784019967a8cd29"); // general-english
const TOPIC_ID = new mongoose.Types.ObjectId("6b159c9cc784019967a8cd2a"); // english-grammar

/**
 * 25 verified official Kerala PSC Degree Prelims (2021: 075/21 & 096/21) English PYQs
 * extracted visually from ENGLISH_PYQ_DEGREE_PRELIMS_2021_2025.pdf
 * (Deleted Q78 from 075/21 excluded.)
 */
const QUESTIONS = [
  // 075/21
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: 'Add a question tag : "I told you, ______ ?"',
    options: ["Did I", "Didn't I", "Have I", "Haven't I"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Without supervision, children might eat unhealthy food or lead a *sedentary* lifestyle. Identify the meaning of the underlined word.",
    options: ["Inactive", "Energetic", "Stationery", "Mobile"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Identify the correct spelling out of the following.",
    options: ["Oppurtunity, previlege", "Oportunity, priviledge", "Opportunity, privilege", "Oportunity, privilege"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "He said his job is *to attend to the diseases of the eye*. Give a one-word substitute.",
    options: ["Ophthalmologist", "Optician", "Occultist", "Obstetrician"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "What is the meaning of the idiom: 'Our entire class is quaking in its boots.'",
    options: ["To shiver in the legs", "To make squeaking sounds", "To tremble with fear or nervousness", "To laugh out aloud"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Fill in the blank: The manager ______ (to) a pay hike next month.",
    options: ["Elude", "Illusion", "Collude", "Allude"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Choose the word nearly opposite in meaning to the word 'fact'.",
    options: ["lie", "fiction", "imagination", "reality"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "The brothers together with their sister ______ here.",
    options: ["are", "is", "am", "was"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "My mother helped me ______ my homework.",
    options: ["to do", "doing", "did", "do"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Something ______ happened or they would be here by now.",
    options: ["must be", "must have", "must", "must have been"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Mr. Bajaj was ______ very fastidious person who lived in ______ small house with ______ beautiful garden.",
    options: ["the, a, a", "a, the, the", "a, a, a", "no article, a, the"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: 'Kamala took a long flight from Tanzania. She ______ be exhausted after that. I told her, "you ______ rest, dear."',
    options: ["could, might", "should, must", "can, should", "must, should"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Correct the sentence: 'You can pass the examination if you answer the questions with precision, accurately and quickly.'",
    options: ["Precisely, accurately and quickly", "With precision, with accuracy and with quick", "With precisely, accurately and quickly", "No error"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Complete the sentence: If Suhra lent us her car, we ______.",
    options: ["might have gone to Aluva", "could have gone to Aluva", "could go to Aluva", "none of these"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Pick a preposition: I am accustomed ______ hard work.",
    options: ["with", "about", "to", "at"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Single the odd one out.",
    options: ["shipwreck", "plane wreck", "car wreck", "train wreck"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Midhun has a ______ of doctors. Select the correct form of 'trust'.",
    options: ["distrust", "mistrust", "trustworthy", "mistrustful"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Use a phrasal verb: He does not ______ any misbehaviour in his class.",
    options: ["get through", "put up with", "get along with", "put down with"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "What is the meaning of 'prima facie' ?",
    options: ["the most important", "that which comes first", "the face that is young", "at first view"],
    correctOptionIndex: 3,
  },

  // 096/21
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "Write the synonym of 'akin'.",
    options: ["Divergent", "Original", "Similar", "Duplicate"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "I don't know *if* he is coming. Here 'if' is used to:",
    options: ["Describe a permanent situation", "Refer to the past", "Introduce a comparison", "To express a doubt"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "The house is so dirty. I really *must* clean it. What is the use of the Modal auxiliary ?",
    options: ["To express Obligation", "To give Advice", "To give Permission", "To denote Ability"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "He ______ a large bill at the shopping centre yesterday.",
    options: ["run of", "ran out of", "ran up", "ran on"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "The train will arrive at the station at ______ 6:15 PM. Choose the right adverb.",
    options: ["already", "usually", "exactly", "always"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "They can't decide ______ to travel north ______ south. Use the right connective.",
    options: ["both ... and", "either ... or", "whether ... or", "neither ... nor"],
    correctOptionIndex: 2,
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB:", process.env.MONGO_URI);

  const ids = [];
  let inserted = 0;
  let reused = 0;

  for (const q of QUESTIONS) {
    const existing = await Question.findOne({
      questionMl: q.questionMl,
      examName: q.examName,
    }).lean();

    if (existing) {
      ids.push(existing._id);
      reused += 1;
      continue;
    }

    const doc = await Question.create({
      subjectId: SUBJECT_ID,
      topicId: TOPIC_ID,
      category: "official_pyq",
      examName: q.examName,
      examYear: q.examYear,
      questionMl: q.questionMl,
      questionEn: q.questionMl,
      options: q.options.map((textMl) => ({ textMl })),
      correctOptionIndex: q.correctOptionIndex,
      difficulty: "medium",
      isVerified: true,
      isActive: true,
    });
    ids.push(doc._id);
    inserted += 1;
  }

  const testTitle = "General English — Degree Prelims (2021) Official PYQs";
  let test = await MockTest.findOne({ titleMl: testTitle });
  if (test) {
    test.questionIds = ids;
    test.isPublished = true;
    await test.save();
  } else {
    test = await MockTest.create({
      titleMl: testTitle,
      testType: "subject",
      subjectId: SUBJECT_ID,
      questionIds: ids,
      durationMinutes: 20,
      marksPerQuestion: 1,
      negativeMark: 0.33,
      isPublished: true,
    });
  }

  console.log(`Done! Inserted: ${inserted}, Reused: ${reused}, Total in test: ${ids.length}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
