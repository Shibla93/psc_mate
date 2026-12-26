import dotenv from "dotenv";
import mongoose from "mongoose";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";

dotenv.config();

const SUBJECT_ID = new mongoose.Types.ObjectId("6b159c9cc784019967a8cd47"); // regional-language
const TOPIC_ID = new mongoose.Types.ObjectId("6b159c9cc784019967a8cd48"); // malayalam

/**
 * 30 verified official Kerala PSC Degree Prelims (2021-2022) Malayalam PYQs
 * extracted visually from MALAYALAM_PYQ_DEGREE_PRELIMS_2021_-_2025.pdf
 * Papers: 075/21, 096/21, 101/22, 116/22, 127/22
 */
const QUESTIONS = [
  // 075/21 (2021 Phase 1)
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "ശരിയായ രൂപമേത് ?",
    options: ["ജീവശ്ശവം", "ജീവച്ഛവം", "ജീവശ്ചവം", "ജീവത്ച്ഛവം"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "'സഹിതം' - വിപരീത പദം.",
    options: ["അഹിതം", "ദുർഹിതം", "രഹിതം", "അപഹിതം"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "പറയുന്ന ആൾ - ഒറ്റപ്പദമേത് ?",
    options: ["വിവക്ഷിതാവ്", "വക്താവ്", "പ്രേഷിതൻ", "പ്രയോക്താവ്"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "Strike breaker - സമാനമായ മലയാള ശൈലി",
    options: ["കാലുവാരുക", "ഇരട്ടത്താപ്പ്", "കരിങ്കാലി", "അടിയറവെയ്ക്കുക"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "'ജലം' പര്യായപദമേത് ?",
    options: ["നീരജം", "മരന്ദം", "അംബുദം", "ആപ്പ്"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "കണ്ടു - പിരിച്ചെഴുതുക.",
    options: ["കൺ + ടൂ", "കൺ + തു", "കൺ + ണ്ടു", "ക + ണ്ടു"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "'കഷ്ടപ്പെടുത്തുക' എന്ന അർത്ഥത്തിൽ പ്രയോഗിക്കുന്ന ശൈലി ഏത് ?",
    options: ["നക്ഷത്രമെണ്ണിക്കുക", "കാടുകയറുക", "ഉമ്മാക്കി കാട്ടുക", "കണ്ണിൽ മണ്ണിടുക"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "അ + കാലം - ചേർത്തെഴുതുക.",
    options: ["അകാലം", "ആക്കാലം", "അക്കാലം", "ആകാലം"],
    correctOptionIndex: 2,
  },

  // 096/21 (2021 Phase 2)
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "ശരിയായ പദമേത് ?",
    options: ["അവധൂതൻ", "അവദൂതൻ", "അവധൂധൻ", "അവധുദൻ"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "In accordance with - ഉചിതമായ മലയാള പരിഭാഷയേത് ?",
    options: ["അതത് സമയത്ത്", "അതാണാവശ്യം", "അതനുസരിച്ച്", "അതിനുപുറമെ"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "ഒറ്റപ്പദമെഴുതുക - ഗുരുവിന്റെ ഭാവം",
    options: ["ഗാംഭീര്യം", "ഗൗരവം", "ഗംഭീരം", "ഗൗരം"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "ഉറുമ്പ് എന്നർത്ഥം വരുന്ന പദമേത് ?",
    options: ["വർവണ", "ചർവണ", "മക്ഷിക", "വമ്രി"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "വിപരീത പദമെഴുതുക - രസം",
    options: ["വിരസം", "നിരസം", "അതിരസം", "സരസം"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "അറിഞ്ഞുകൊണ്ട് തെറ്റുചെയ്യുക - എന്നർത്ഥം വരുന്ന ശൈലി ഏത് ?",
    options: ["ഇലയിട്ടു ചവിട്ടുക", "പൊടിയിട്ടു വിളക്കുക", "കടുവാക്കൂട്ടിൽ തലയിടുക", "അടിക്കല്ല് മാന്തുക"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "'യാചകൻ' - എതിർലിംഗം എഴുതുക.",
    options: ["യാചിക", "യാചിനി", "യാചകി", "യാചി"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "സലിംഗ ബഹുവചനമേത് ?",
    options: ["മിടുക്കന്മാർ", "കുട്ടികൾ", "ജനങ്ങൾ", "അധ്യാപകർ"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "പിരിച്ചെഴുതുക - ഇന്നീ",
    options: ["ഇന്ന് + ഇ", "ഇ + ന്നീ", "ഇൻ + നീ", "ഇ + നീ"],
    correctOptionIndex: 3,
  },

  // 101/22 (2022 Phase 1)
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "ചലച്ചിത്രം എന്ന പദം പിരിച്ചെഴുതുമ്പോൾ യോജിക്കുന്നത്:\n1) ചലത് + ചിത്രം  2) ചല + ചിത്രം  3) ചലനം + ചിത്രം  4) ചല + ച്ചിത്രം",
    options: ["എല്ലാം ശരിയാണ്", "1 മാത്രം", "3, 4 എന്നിവ", "4 മാത്രം"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "തിന്നതു തീരും കൊടുത്തതു തീരില്ല എന്ന പഴഞ്ചൊല്ല് അർത്ഥമാക്കുന്നത്:\n1) തീറ്റയുടെ മാഹാത്മ്യമാണ്  2) ദാനത്തിന്റെ മാഹാത്മ്യമാണ്  3) തിന്നുന്നതു കൊടുക്കണമെന്നാണ്  4) തീറ്റയും കൊടുക്കലും വെറുതെയാണ്",
    options: ["1 മാത്രം ശരി", "2 മാത്രം ശരി", "എല്ലാം ശരി", "ഒന്നും ശരിയല്ല"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "കഠിനം എന്ന പദത്തിന് വിപരീതമായി വരാവുന്നവ:\n1) ലളിതം  2) മൃദു  3) കർക്കശം  4) ദൃഢം",
    options: ["1, 2 എന്നിവ", "3, 4 എന്നിവ", "4 മാത്രം", "എല്ലാം"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "കടൽ പര്യായപദമല്ലാത്തത്:\n1) പാരാവാരം  2) അർണ്ണവം  3) ആഴി  4) നിമ്നഗ",
    options: ["1 മാത്രം", "2 മാത്രം", "എല്ലാം", "4 മാത്രം"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "സൃഷ്ടി നടത്തുന്നവൻ ഒറ്റപ്പദമാക്കുമ്പോൾ യോജിക്കുന്നത്:\n1) സ്രഷ്ടാവ്  2) സൃഷ്ടാവ്  3) സ്രഷ്ടാവ്  4) സൃഷ്ടാവ്",
    options: ["എല്ലാം ശരിയാണ്", "2, 3 എന്നിവ", "3, 4 എന്നിവ", "1 മാത്രം"],
    correctOptionIndex: 3,
  },

  // 116/22 (2022 Phase 2)
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "താഴെത്തന്നിരിക്കുന്നതിൽ പൂജക ബഹുവചനത്തിന് ഉദാഹരണം അല്ലാത്തത് ഏത് ?",
    options: ["അദ്ധ്യാപകർ", "നിങ്ങൾ", "മാരാർ", "ശാസ്ത്രികൾ"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "നിങ്ങൾ എന്ന പദം പിരിച്ചെഴുതുക.",
    options: ["നീ + കൾ", "നീർ + കൾ", "നിങ്ങ + അൾ", "നിൻ + കൾ"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "അതിഥിയെ സ്വീകരിക്കുന്നയാൾ എന്നർത്ഥം വരുന്ന പദം ഏത് ?",
    options: ["ആദിനേയൻ", "ആദിഥേയൻ", "ആദിധേയൻ", "ആതിഥേയൻ"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "ശരിയായ പദം കണ്ടെത്തുക.",
    options: ["ഘഡാകാരം", "ഘണ്ടാഗാരം", "ഖണ്ടാഗാരം", "ഖണ്ടാകാരം"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "'പുഞ്ച' എന്ന പദത്തിന്റെ വിപരീതപദം കണ്ടെത്തുക.",
    options: ["പഞ്ച", "നഞ്ച", "തുഞ്ച", "മഞ്ച"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "നടക്കാൻ പ്രയാസമുള്ള വഴി - ഒറ്റപ്പദമെഴുതുക.",
    options: ["നിഷ്ടപഥം", "കഷ്ടപഥം", "നീചപഥം", "ദുർഗപഥം"],
    correctOptionIndex: 3,
  },

  // 127/22 (2022 Phase 3)
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 3 (127/22)",
    examYear: 2022,
    questionMl: "'ക്ഷമിക്കാൻ പറ്റാത്തത്' എന്നതിന്റെ ഒറ്റപ്പദമേത് ?",
    options: ["അക്ഷമം", "അക്ഷന്തവ്യം", "അക്ഷോഭ്യം", "അസഹനീയം"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 3 (127/22)",
    examYear: 2022,
    questionMl: "ഇടശ്ശേരി ഗോവിന്ദൻ നായർ രചിച്ച നാടകം ഏത് ?",
    options: ["കാഞ്ചന സീത", "ദൈവത്താർ", "കൂട്ടുകൃഷി", "പാട്ടബാക്കി"],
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
      options: q.options.map((textMl) => ({ textMl })),
      correctOptionIndex: q.correctOptionIndex,
      difficulty: "medium",
      isVerified: true,
      isActive: true,
    });
    ids.push(doc._id);
    inserted += 1;
  }

  const testTitle = "മലയാളം — Degree Prelims (2021–2022) Official PYQs";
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
      durationMinutes: 25,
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
