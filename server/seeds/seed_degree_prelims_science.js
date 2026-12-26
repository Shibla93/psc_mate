import dotenv from "dotenv";
import mongoose from "mongoose";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";

dotenv.config();

const SUBJECT_ID = new mongoose.Types.ObjectId("6b159c9bc784019967a8cc3a"); // general-knowledge
const TOPIC_ID = new mongoose.Types.ObjectId("6b159c9cc784019967a8ccb4"); // biology & public health / science

/**
 * 20 verified official Kerala PSC Degree Prelims (2021-2023) Science & Tech PYQs
 * extracted visually from SCIENCE___TECHNOLOGY_PYQ_DEGREE_PRELIMS_2021_-_2025.pdf
 */
const QUESTIONS = [
  // 075/21
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "ഇന്റർനാഷണൽ യൂണിയൻ ഫോർ കോൺവർസേഷൻ ഓഫ് നേച്ചർ (IUCN) ന്റെ ഹെഡ് ക്വാർട്ടേഴ്സ് സ്ഥിതി ചെയ്യുന്നതെവിടെയാണ്?",
    questionEn: "The Headquarters of International Union for Conservation of Nature (IUCN) is at",
    options: ["ന്യൂയോർക്ക്", "സ്വിറ്റ്സർലാൻഡ്", "നൈറോബി", "പാരീസ്"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "പരിസ്ഥിതി മാനേജ്മെന്റ് സിസ്റ്റത്തിന്റെ നിയന്ത്രണ ചട്ടക്കൂട് താഴെ പറയുന്നവയിൽ ഏതാണ്?",
    questionEn: "____ specifies a framework of control of Environmental Management System.",
    options: ["ISO 14001", "ISO 14011", "ISO 14021", "ISO 14061"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "ബയോ ഇന്ധനംകൊണ്ട് ഓടിച്ച ആദ്യത്തെ റോക്കറ്റ് ഏതാണ്?",
    questionEn: "Which is the first rocket that run on bio fuel?",
    options: ["CMS-01", "STARDUST 1.0", "EOS-01", "Cartosat-3"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "DRDO ഇന്ത്യൻ ആർമിക്കുവേണ്ടി നിർമ്മിച്ചെടുത്ത ഒരേ സമയം ഒന്നിലധികം റോക്കറ്റുകൾ വിക്ഷേപിക്കാവുന്ന ലോഞ്ചർ ഏതാണ്?",
    questionEn: "____ is a multiple rocket launcher produced in India and developed by the DRDO for the Indian Army.",
    options: ["ത്രിശൂൽ", "കോബ്ര", "അർജുൻ", "പിനാക (Pinaka)"],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 1 (075/21)",
    examYear: 2021,
    questionMl: "താഴെ പറയുന്നവയിൽ ഏതാണ് പുതുക്കാവുന്ന ഊർജ്ജത്തിന്റെ ഉറവിടം?",
    questionEn: "Which of the following is a renewable source of energy?",
    options: ["നാച്ചുറൽ ഗ്യാസ്", "ഫോസിൽ ഫ്യൂവൽ", "ന്യൂക്ലിയർ എനർജി", "സോളാർ എനർജി"],
    correctOptionIndex: 3,
  },

  // 096/21
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "ഇന്ത്യൻ ബഹിരാകാശ ഗവേഷണ സംഘടന (ISRO) രൂപീകരിച്ച വർഷം:",
    questionEn: "Indian Space Research Organization, formed in the year",
    options: ["1962", "1960", "1969", "1966"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2021 Phase 2 (096/21)",
    examYear: 2021,
    questionMl: "ലൂയിസ് പാസ്റ്റർ ആദ്യം വാക്സിൻ കണ്ടുപിടിച്ചത് ഏതു രോഗത്തെ പ്രതിരോധിക്കാനാണ്?",
    questionEn: "Louis Pasteur created the first vaccines for",
    options: ["റേബീസ്", "കോളറ", "അന്ത്രാക്സ്", "മുകളിൽ കൊടുത്തിരിക്കുന്നവയെല്ലാം"],
    correctOptionIndex: 3,
  },

  // 101/22
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "ആഗോളതാപനം നിയന്ത്രിക്കുവാൻ ചെയ്യാവുന്നത്:",
    questionEn: "Global warming can be controlled by",
    options: [
      "വന നശീകരണം വർദ്ധിപ്പിക്കുക, ഊർജ്ജ ഉപയോഗത്തിന്റെ കാര്യക്ഷമത കുറയ്ക്കുക",
      "വന നശീകരണം കുറയ്ക്കുക, ജൈവ ഇന്ധന ഉപയോഗം കൂട്ടുക",
      "വന നശീകരണം വർദ്ധിപ്പിക്കുക ജനസംഖ്യ വർദ്ധനവ് മെല്ലെ കുറയ്ക്കുക",
      "വന നശീകരണം കുറയ്ക്കുക, ജൈവ ഇന്ധന ഉപയോഗത്തിന്റെ കാര്യക്ഷമത കുറയ്ക്കുക",
    ],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "ഇന്ത്യൻ സ്പേസ് റിസർച്ച് ഓർഗനൈസേഷനെ കുറിച്ച് താഴെ പറഞ്ഞിരിക്കുന്നതിൽ തെറ്റായത് ഏത്?",
    questionEn: "Which of the following is not true about Indian Space Research?",
    options: [
      "ഇന്ത്യ വിക്ഷേപിച്ച ആദ്യ ഉപഗ്രഹം ആര്യഭട്ട ആണ്",
      "ഇന്ത്യൻ സ്പേസ് റിസർച്ചിന്റെ ഫാദർ ഡോ. വിക്രം സാരാഭായ് ആണ്",
      "ഐ.എസ്.ആർ.ഒ. സ്ഥാപിച്ചത് 1962-ൽ ആണ്",
      "ഐ.എസ്.ആർ.ഒ. ഇന്ത്യൻ ഡിപ്പാർട്ട്മെന്റ് ഓഫ് സ്പേസിന് റിപ്പോർട്ട് ചെയ്യുന്നു",
    ],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "ആർ ആൻഡ് ഡി പ്രോത്സാഹിപ്പിക്കുവാനായി 2007-ൽ മുന്നോട്ടുവെച്ച അംബ്രല്ല പദ്ധതി ഏതാണ്?",
    questionEn: "Name an Umbrella Programme that was launched in 2007 to promote R & D.",
    options: [
      "ഇന്റർനാഷണൽ എസ് ആൻഡ് ടി കോർപ്പറേഷൻ",
      "സയന്റിഫിക് എക്സലൻസ്",
      "എസ് ആൻഡ് ടി മാനവ വിഭവശേഷി",
      "നാനോ സയൻസ് ആൻഡ് ടെക്നോളജി",
    ],
    correctOptionIndex: 3,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 1 (101/22)",
    examYear: 2022,
    questionMl: "REDD പ്ലസ് പദ്ധതി താഴെ പറയുന്നതിൽ എന്തുമായി ബന്ധപ്പെട്ടതാണ്?",
    questionEn: "REDD Plus Programme is concerned with which of the following?",
    options: [
      "മില്ലേനിയം ഡെവലപ്മെന്റ് ഗോൾസ് (MDG)",
      "ന്യൂക്ലിയർ നോൺ പോളിഫെറേഷൻ ട്രീറ്റി (NPT)",
      "കൺവെൻഷൻ ഓൺ ബയോളജിക്കൽ ഡൈവേഴ്സിറ്റി (CBD)",
      "എർത്ത് സമ്മിറ്റ്",
    ],
    correctOptionIndex: 2,
  },

  // 116/22
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "മെർക്കുറസ് നൈട്രേറ്റ് എന്ന സംയുക്തം കണ്ടുപിടിച്ച ഇന്ത്യൻ ശാസ്ത്രജ്ഞൻ:",
    questionEn: "The Indian Scientist who discovered the compound Mercurous Nitrite is",
    options: ["മേഘനാഥ് സാഹ", "പ്രഫുല്ല ചന്ദ്ര റായ്", "ഹോമി ജെ. ബാബ", "സത്യേന്ദ്രനാഥ് ബോസ്"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "______ ISRO യുടെ വിപണന വിഭാഗമാണ്.",
    questionEn: "______ is the marketing arm of ISRO which markets space products and services.",
    options: ["ISTRAC", "ANTRIX", "CENTRIX", "ISMARKET"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "താഴെപ്പറയുന്നവയിൽ പുനരുപയോഗിക്കാവുന്ന ഊർജ്ജ സ്രോതസ്സല്ലാത്തത്?",
    questionEn: "Which among the following is not a renewable energy source?",
    options: ["ജല ഊർജ്ജം", "ജിയോ താപ ഊർജ്ജം", "പ്രകൃതി വാതക ഊർജ്ജം", "ബയോമാസ് ഊർജ്ജം"],
    correctOptionIndex: 2,
  },
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 2 (116/22)",
    examYear: 2022,
    questionMl: "ഹരിതഗൃഹ വാതക ഉദ്വമനത്തിന്റെ പ്രധാന പങ്ക് ______ ആണ്.",
    questionEn: "______ makes up the major share of greenhouse gas emissions.",
    options: ["കാർബൺ ഡൈ ഓക്സൈഡ്", "കാർബൺ മോണോക്സൈഡ്", "നൈട്രജൻ", "നൈട്രസ് ഓക്സൈഡ്"],
    correctOptionIndex: 0,
  },

  // 127/22
  {
    examName: "Kerala PSC Degree Prelims 2022 Phase 3 (127/22)",
    examYear: 2022,
    questionMl: "ISRO യുടെ നാഷണൽ റിമോട്ട് സെൻസിംഗ് സെന്റർ (NRSC) സ്ഥിതി ചെയ്യുന്നത്:",
    questionEn: "The National Remote Sensing Centre (NRSC) of ISRO is situated in",
    options: ["അഹമ്മദാബാദ്", "ഹൈദരാബാദ്", "ശ്രീഹരിക്കോട്ട", "തിരുവനന്തപുരം"],
    correctOptionIndex: 1,
  },

  // 031/23
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 1 (031/23)",
    examYear: 2023,
    questionMl: "'ഫൈബർ ഒപ്റ്റിക്സിന്റെ പിതാവ്' എന്നറിയപ്പെടുന്ന ഇന്ത്യൻ ഭൗതികശാസ്ത്രജ്ഞൻ ആര്?",
    questionEn: "The Indian Physicist who is considered as the 'Father of Fiber Optics'",
    options: ["നരീന്ദർ സിംഗ് കപാനി", "സത്യേന്ദ്ര നാഥ് ബോസ്", "താണു പത്മനാഭൻ", "ജഗദീഷ് ചന്ദ്രബോസ്"],
    correctOptionIndex: 0,
  },
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 1 (031/23)",
    examYear: 2023,
    questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ സമർപ്പിത ജ്യോതിശാസ്ത്ര നിരീക്ഷണാലയം ഏതാണ്?",
    questionEn: "Which is India's first dedicated Space Astronomy Observatory?",
    options: ["XPoSat", "ആസ്ട്രോസാറ്റ് (AstroSat)", "ആദിത്യ-എൽ 1", "ചന്ദ്രയാൻ-2"],
    correctOptionIndex: 1,
  },
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 1 (031/23)",
    examYear: 2023,
    questionMl: "താഴെപ്പറയുന്നവയിൽ ഏതാണ് പുനരുപയോഗിക്കാൻ പറ്റാത്ത ഊർജ്ജസ്രോതസ്സ്?",
    questionEn: "Which of the following is a non-renewable energy source?",
    options: ["ജലവൈദ്യുതി", "കാറ്റ് ഊർജ്ജം", "ബയോ എനർജി", "ആണവോർജ്ജം"],
    correctOptionIndex: 3,
  },

  // 037/23
  {
    examName: "Kerala PSC Degree Prelims 2023 Phase 2 (037/23)",
    examYear: 2023,
    questionMl: "താഴെപ്പറയുന്നവയിൽ ബാക്ടീരിയ മൂലം ഉണ്ടാകാത്ത അസുഖം ഏതാണ്?",
    questionEn: "Which of the following disease is NOT caused by bacteria?",
    options: ["കോളറ", "മെനിഞ്ചൈറ്റിസ്", "പോളിയോമൈലൈറ്റിസ്", "ക്ഷയരോഗം"],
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
      questionEn: q.questionEn,
      options: q.options.map((textMl) => ({ textMl })),
      correctOptionIndex: q.correctOptionIndex,
      difficulty: "medium",
      isVerified: true,
      isActive: true,
    });
    ids.push(doc._id);
    inserted += 1;
  }

  const testTitle = "ശാസ്ത്രവും സാങ്കേതികവിദ്യയും — Degree Prelims (2021–2023) Official PYQs";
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
      durationMinutes: 15,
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
