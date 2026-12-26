import dotenv from "dotenv";
import mongoose from "mongoose";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";

dotenv.config();

const SUBJECT_ID = new mongoose.Types.ObjectId("6b159c9bc784019967a8cc3a"); // general-knowledge
const TOPIC_ID = new mongoose.Types.ObjectId("6b159c9bc784019967a8cc3c"); // kerala-history

/**
 * 8 verified official Kerala PSC Degree Prelims (2021-2025) Kerala History PYQs
 * extracted visually from KERALA_HISTORY_-27-04-26.pdf
 */
const QUESTIONS = [
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/2021)",
    examYear: 2021,
    questionMl:
      "താഴെ പറയുന്നവയിൽ ഏതാണ് കേരളത്തിലെ സാമൂഹിക പരിഷ്കരണ പ്രസ്ഥാനത്തെ സംബന്ധിച്ച ശരിയായ പ്രസ്താവന?\n(i) പാശ്ചാത്യരുടെ സ്വാധീനത്തിൽ മധ്യവർഗ്ഗമാണ് ഇത് ആരംഭിക്കുകയും നയിക്കുകയും ചെയ്തത്.\n(ii) അവർക്ക് പരമ്പരാഗത സ്ഥാപനങ്ങൾ, വിശ്വാസങ്ങൾ, സാമൂഹിക ബന്ധങ്ങൾ എന്നിവയോട് വിമർശനാത്മക മനോഭാവം ഉണ്ടായിരുന്നു.\n(iii) അവർ ജാതിവ്യവസ്ഥയെ അപൂർവ്വമായി വിമർശിച്ചു.",
    options: ["(i) ഉം (ii) ഉം.", "(i) ഉം (iii) ഉം മാത്രം", "(ii) ഉം (iii) ഉം.", "മേൽപ്പറഞ്ഞവ എല്ലാം (i, ii and iii)"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2025 Phase 1 (056/2025)",
    examYear: 2025,
    questionMl:
      "താഴെപ്പറയുന്നവരിൽ ആരൊക്കെയായിരുന്നു വൈക്കം സത്യാഗ്രഹത്തിലെ പ്രധാന നേതാക്കൾ?\n(i) ടി.കെ. മാധവൻ  (ii) കെ.പി. കേശവ മേനോൻ  (iii) മന്നത്തു പത്മനാഭൻ  (iv) ചങ്ങനാശ്ശേരി പരമേശ്വരൻ പിള്ള  (v) സി.വി. കുഞ്ഞിരാമൻ",
    options: ["(i), (ii), (iii) മാത്രം", "(i), (ii), (iv), (v) മാത്രം", "(i), (iii), (iv), (v) മാത്രം", "മുകളിൽ പറഞ്ഞവരെല്ലാം"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2024 Phase 3 (71/2024)",
    examYear: 2024,
    questionMl:
      "വൈക്കം സത്യാഗ്രഹത്തെക്കുറിച്ച് താഴെപ്പറയുന്ന വസ്തുതകളിൽ ഏതൊക്കെയാണ് ശരി?\nI. വൈക്കം സത്യാഗ്രഹവുമായി ബന്ധപ്പെട്ട് ഇ. വി. രാമസ്വാമി നായ്ക്കർ അറസ്റ്റിലായി.\nII. 1924-ലെ വെള്ളപ്പൊക്ക സമയത്തും വൈക്കം സത്യാഗ്രഹം തുടർന്നു.\nIII. നിയമസഭ 1925 ഫെബ്രുവരി 7 ന് വോട്ട് ചെയ്തു. 22 പേരെ പിന്തുണച്ചു, 21 പേരെ നിരസിച്ചു.",
    options: ["Only I and III", "Only I and II", "Only II and III", "I, II and III"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/2022)",
    examYear: 2022,
    questionMl: "തൊട്ടുകൂടായ്മയ്ക്കും ജാതി വ്യവസ്ഥയ്ക്കുമെതിരായ പോരാട്ടത്തിന്റെ ഭാഗമായി 1921-ൽ തിരുനെൽവേലിയിൽ വച്ച് ഗാന്ധിജിയെ കണ്ട കേരള നേതാവ്:",
    options: ["ഡോ. ടി. എം. നായർ", "സി. ശങ്കരൻ നായർ", "ടി. കെ. മാധവൻ", "കെ.പി. രാമൻ മേനോൻ"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 3 (047/2023)",
    examYear: 2023,
    questionMl: "കേരള ഗാന്ധി എന്നറിയപ്പെടുന്നത് ആരാണ്?",
    options: ["കെ. കേളപ്പൻ", "കെ പി കേശവമേനോൻ", "വക്കം മൗലവി", "കെ. മാധവൻ"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2025 Phase 1 (056/2025)",
    examYear: 2025,
    questionMl: "കേരളത്തിലെ സാമൂഹിക-മത നവീകരണ പ്രസ്ഥാനത്തെക്കുറിച്ചുള്ള ഇനിപ്പറയുന്ന പ്രസ്താവനകളിൽ ഏതാണ് തെറ്റ്?",
    options: [
      "1903-ൽ ശ്രീനാരായണ ഗുരുവിന്റെ ആഭിമുഖ്യത്തിൽ എസ്.എൻ.ഡി.പി യോഗം രൂപീകരിച്ചു.",
      "1905-ൽ ഡോ. പൽപുവാണ് സാധുജനപരിപാലന സഭ സ്ഥാപിച്ചത്.",
      "1908-ൽ യോഗ ക്ഷേമ സഭ സ്ഥാപിതമായി.",
      "1914-ൽ മന്നത്തു പത്മനാഭനാണ് എൻ.എസ്.എസ് സ്ഥാപിച്ചത്.",
    ],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2025 Phase 2 (72/2025)",
    examYear: 2025,
    questionMl:
      "താഴെ തന്നിരിക്കുന്നവയിൽ കേരള-പോർച്ചുഗീസ് ബന്ധങ്ങളെ സംബന്ധിച്ചുള്ള ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\ni) 1498 മെയ് മാസത്തിൽ വാസ്കോ ഡ ഗാമ കോഴിക്കോട് എത്തി\nii) 1500 പെദ്രോ അൽവാരസ് കബ്രാളിന്റെ നേതൃത്വത്തിൽ രണ്ടാം പോർച്ചുഗീസ് സംഘം കേരളത്തിലെത്തി\niii) 1502-ൽ വാസ്കോ ഡ ഗാമ രണ്ടാം തവണ കേരളത്തിൽ എത്തി\niv) പോർച്ചുഗീസുകാർ കേരളം വിടുന്നതു വരെ കോലത്തിരിമാരുമായി സ്ഥിരവും തുടർച്ചയുള്ളതുമായ സൗഹൃദമാണ് ഉണ്ടായിരുന്നത്",
    options: ["i, ii പ്രസ്താവനകൾ മാത്രം", "i, iii പ്രസ്താവനകൾ മാത്രം", "iii, iv പ്രസ്താവനകൾ മാത്രം", "എല്ലാം ശരിയാണ്"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 3 (047/2023)",
    examYear: 2023,
    questionMl: "വാസ്കോഡ ഗാമ ആദ്യമായി കോഴിക്കോട്ടെത്തിയ വർഷം:",
    options: ["1453", "1498", "1503", "1524"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2025 Phase 2 (72/2025)",
    examYear: 2025,
    questionMl:
      "കേരളത്തിലെ ഒന്നാമത്തെ ഇ.എം.എസ്. നമ്പൂതിരിപ്പാടിന്റെ കീഴിലുള്ള മന്ത്രിസഭയുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\ni) ജോസഫ് മുണ്ടശ്ശേരിയായിരുന്നു വിദ്യാഭ്യാസ മന്ത്രി\nii) പി.കെ. ചാത്തൻ വ്യവസായ വകുപ്പ് മന്ത്രിയായിരുന്നു\niii) കെ.ആർ. ഗൗരി ആയിരുന്നു റവന്യൂ വകുപ്പ് മന്ത്രി\niv) കെ.പി. ഗോപാലൻ തദ്ദേശ സ്വയംഭരണ വകുപ്പ് മന്ത്രിയായിരുന്നു",
    options: ["i, ii, iv പ്രസ്താവനകൾ മാത്രം", "ii, iv പ്രസ്താവനകൾ മാത്രം", "i, iii പ്രസ്താവനകൾ മാത്രം", "i, iii, iv പ്രസ്താവനകൾ മാത്രം"],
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

  const testTitle = "കേരള ചരിത്രം — Degree Prelims (2021–2025) Official PYQs";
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
      durationMinutes: 10,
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
