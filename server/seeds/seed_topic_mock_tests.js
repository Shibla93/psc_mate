import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

// Syllabus-wise Mock Test definitions mapped cleanly from our 195 verified official PYQs
// (094/2024-M LDC TVM Final Key + 40/2025/OL Provisional Key).
// Using unique question substrings guarantees exact, deterministic, zero-hallucination mapping.
const TOPIC_TESTS = [
  {
    titleMl: "ചരിത്രവും കേരള നവോത്ഥാനവും (History) — Official PYQs",
    titleEn: "History & Kerala Renaissance",
    subjectCode: "general-knowledge",
    durationMinutes: 20,
    matchers: [
      "ശരിയായ കാലഗണനാക്രമം",
      "പ്രവർത്തിക്കുക അല്ലെങ്കിൽ മരിക്കുക",
      "നോർത്ത് അറ്റ്ലാന്റിക് ട്രീറ്റി",
      "റോബസ്പിയർ",
      "ഖാൻ അബ്ദുൾ ഗഫാർ",
      "സംസ്ഥാന പുനഃസംഘടനാ കമ്മീഷൻ",
      "അപ്പുക്കിളി",
      "കീലേരി കുഞ്ഞിക്കണ്ണൻ",
      "തിക്കോടിയൻ",
      "പാലിലെ വെണ്ണപോൽ",
      "ജ്ഞാനപീഠം പുരസ്കാരം നേടിയ",
      "മാർ കുര്യാക്കോസ് ഏലിയാസ് ചാവറ",
      "ഇലക്ട്രിസിറ്റി സമരത്തിനു",
      "ഗംഗാ തീരത്തുനിന്നും",
      "ഖുദഖിദ്മത്ഗാർ",
      "മെസപ്പൊട്ടോമിയൻ ജനത",
      "രൂപാർ",
      "തെറ്റായ ജോഡി കണ്ടെത്തുക",
      "കമ്പളത്ത് ഗോവിന്ദൻ നായർ",
      "കുണ്ടറ വിളംബരം",
      "ചരിത്ര സംഭവങ്ങൾ കാലഗണനാ ക്രമത്തിൽ",
      "ആദ്യമായി സമൂഹ ശാസ്ത്ര പഠന വകുപ്പ്",
    ],
  },
  {
    titleMl: "ഭൂമിശാസ്ത്രം (Geography) — Official PYQs",
    titleEn: "Geography",
    subjectCode: "general-knowledge",
    durationMinutes: 10,
    matchers: [
      "ഏറ്റവും താഴത്തെ പാളി സ്ട്രാറ്റോസ്ഫിയർ",
      "അഗുൾഹാസ്",
      "ഇന്ത്യൻ മഹാസമുദ്രത്തിലെ സമുദ്രജലപ്രവാഹമേത്",
      "ഇന്ത്യൻ സ്റ്റാൻഡേർഡ് സമയം",
      "ഉഷ്ണമേഖലാ ചുഴലിക്കാറ്റുകൾ",
      "കൊല്ലം മുതൽ കോട്ടപ്പുറം",
      "കാലാവസ്ഥാ വകുപ്പിന്റെ മഴ മുന്നറിയിപ്പിനെ",
      "പശ്ചിമഘട്ട പർവ്വത നിരകളെ",
      "അവശിഷ്ട പർവ്വതത്തിന് ഉദാഹരണമാണ്",
      "പൂർവ്വഘട്ടത്തെ മുറിച്ചൊഴുകുന്ന",
    ],
  },
  {
    titleMl: "സാമ്പത്തികശാസ്ത്രവും പദ്ധതികളും (Economics) — Official PYQs",
    titleEn: "Economics & Welfare Schemes",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "ഹരിതവിപ്ലവത്തിന്റെ ഭാഗമല്ലാത്ത",
      "ഗോതമ്പ്, നെല്ല്, ചോളം",
      "റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുമായി",
      "ഇന്ത്യൻ സമ്പദ്ഘടനയെ സ്വാധീനിച്ച",
      "സാമ്പത്തിക വളർച്ച കൈവരിക്കുക",
      "നീതി ആയോഗിന്റെ ചില സംരംഭങ്ങളും",
      "പുത്തൻ സാമ്പത്തിക നയവുമായി",
      "സ്നേഹ സാന്ത്വനം",
      "വാത്സല്യ നിധി",
      "വിദ്യാജ്യോതി",
      "പ്രമേഹം ബാധിച്ച കുട്ടികൾക്ക്",
      "പെൺകുട്ടികളുടെ വിദ്യാഭ്യാസവും",
    ],
  },
  {
    titleMl: "ഭരണഘടനയും നിയമങ്ങളും (Constitution & Acts) — Official PYQs",
    titleEn: "Constitution, Polity & Acts",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "ഡ്രാഫ്റ്റിംഗ് കമ്മിറ്റിയെ",
      "സാർവ്വത്രിക വോട്ടവകാശം",
      "രാജ്യസഭയുടെ പ്രത്യേക അധികാരങ്ങളെ",
      "പോക്സോ നിയമവുമായി",
      "വിവരാവകാശ നിയമം, 2005",
      "ഉപഭോക്തൃ സംരക്ഷണ നിയമം 2019",
      "പട്ടിക വർഗ്ഗക്കാർക്കായുള്ള ദേശീയ കമ്മീഷന്റെ",
      "ഗാർഹിക അതിക്രമത്തിന്റെ",
      "POCSO Act",
      "ഭരണഘടനാ നിർമ്മാണ സമിതി",
      "സ്ത്രീ സംരക്ഷണ നിയമങ്ങൾ",
      "വികലാംഗ ആക്ട്",
    ],
  },
  {
    titleMl: "ഭൗതികശാസ്ത്രം (Physics) — Official PYQs",
    titleEn: "Physics",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "0.2 kg മാസ്സുള്ള ഒരു ബ്ലോക്കിന്റെ",
      "നക്ഷത്രങ്ങൾ മിന്നിത്തിളങ്ങുന്നതിന്",
      "32°F താപനിലക്ക്",
      "കലോറികമൂല്യത്തിന്റെ അടിസ്ഥാനത്തിൽ",
      "ലെൻസിന്റെ പവർ -2D",
      "ഫേസ് കറണ്ടും ന്യൂട്രൽ കറണ്ടും",
      "വായുവിൽ 50 kgwt",
      "നിശ്ചലാവസ്ഥയിൽ നിന്നും പുറപ്പെടുന്ന",
      "ഇരട്ടി മാസ്സുള്ള ഒരു ലോറിയും",
      "നീളത്തിന്റെ യൂണിറ്റുകളെ",
      "2024 ഭൗതിക ശാസ്ത്രത്തിനുള്ള നൊബേൽ",
    ],
  },
  {
    titleMl: "രസതന്ത്രം (Chemistry) — Official PYQs",
    titleEn: "Chemistry",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "രാജദ്രാവകം (അക്വാറീജിയ)",
      "യഥാർത്ഥ ലായനി ഏത്",
      "സിങ്ക് ബ്ലെൻഡ്",
      "2023 രസതന്ത്രത്തിനുള്ള നോബൽ",
      "ന്യൂക്ലിയോണുകളുടെ ആകെ എണ്ണമാണ്",
      "¹⁴₆C ലെ പ്രോട്ടോണുകൾ",
      "അലുമിനിയത്തിന്റെ മുഖ്യ അയിര്",
      "എഥനോയിക് ആസിഡ്",
      "ഓക്സിജൻ ഗ്യാസ് കണ്ടുപിടിച്ചത്",
      "ഹൈഡ്രജൻ ഇലക്ട്രോഡിന്റെ",
      "ദ്വിബന്ധനം ഉള്ള കാർബണിക",
      "വാതകത്തിന്റെ ഭാഗിക മർദ്ദത്തിന്",
      "രാസപ്രവർത്തനത്തിന്റെ നിരക്കിനെ",
    ],
  },
  {
    titleMl: "ജീവശാസ്ത്രവും ആരോഗ്യവും (Biology) — Official PYQs",
    titleEn: "Biology & Health",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "പേശികളെ അസ്ഥിയുമായി",
      "ജൈവവൈവിദ്ധ്യ സംരക്ഷണാർത്ഥം",
      "ദ്രാവകാവസ്ഥയിലുള്ള യോജകകലയ്ക്ക്",
      "അമോണിയയെ വിഷാംശം കുറഞ്ഞ യൂറിയയാക്കി",
      "സൊമാറ്റോട്രോപ്പിന്റെ അമിത",
      "ഉമിനീരിൽ അടങ്ങിയിരിക്കുന്ന ഏത് രാസാഗ്നിയാണ്",
      "കർണ്ണത്തിലെ കോർട്ടിയുടെ",
      "ഹ്യൂമൻ ബ്ലാസ്റ്റോസിസ്റ്റിലെ",
      "തുറന്ന രക്ത പര്യയന വ്യവസ്ഥ",
      "കവിൾ ഭാഗത്ത് കാണപ്പെടുന്ന ഉമിനീർ",
      "ജീനിന്റെ ബഹുമുഖത്വം",
      "ലൈംഗിക പകർച്ച വ്യാധികളുടെ",
      "അസ്റ്റാക്സിൻ എന്ന പ്രോട്ടീൻ",
    ],
  },
  {
    titleMl: "ആനുകാലിക വിഷയങ്ങളും ഐടിയും (Current Affairs & IT) — Official PYQs",
    titleEn: "Current Affairs & IT",
    subjectCode: "current-affairs",
    durationMinutes: 20,
    matchers: [
      "2024-ലെ ലോകപരിസ്ഥിതി ദിനാഘോഷങ്ങൾക്ക്",
      "2024-ലെ ലോക പരിസ്ഥിതി ദിന ആഗോള",
      "യുവജനകാര്യ-കായികവകുപ്പ്",
      "ദ്രൗപതി മുർമുവിനെ",
      "അബ്ദുൽ ഫത്താഹ് അൽ-സിസി",
      "യുവജനകാര്യ കമ്മീഷൻ ചെയർമാൻ",
      "കേരള ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ്",
      "ദേശീയ ബഹിരാകാശ ദിനമായി",
      "സൂര്യനെയും ബാഹ്യവലയങ്ങളെയും",
      "നോർവേ ചെസ് ചാമ്പ്യൻഷിപ്പിൽ",
      "മൺസൂർ കോക്ക്സ് ബയോബ്ലിറ്റ്സ്",
      "ബൈറ്റ്, കിലോബൈറ്റ്, മെഗാബൈറ്റ്",
      "സോഫ്റ്റ്‌വെയറും അത് ഉണ്ടാക്കിയ കമ്പനിയും",
      "'മെറ്റ' എന്ന കമ്പനിയുമായി",
      "'ഡീപ്ഫേക്ക്' എന്നാൽ",
      "ദേശീയ വനിതാ കമ്മീഷൻ ചെയർമാൻ",
      "മൂന്ന് യുദ്ധക്കപ്പലുകൾ",
      "ISRO-യും സഹകരിച്ചു നടത്തുന്ന",
      "ക്ലാസിക്കൽ പദവിയിലേക്ക് ഉയർത്തപ്പെട്ട",
      "76-മത് റിപ്പബ്ലിക് ദിനാഘോഷ",
      "രണ്ടാമത്തെ ബഹിരാകാശ തുറമുഖം",
      "ISRO NVS-02",
      "ലിവിംഗ് പ്ലാനറ്റ് റിപ്പോർട്ട്",
    ],
  },
  {
    titleMl: "ലഘുഗണിതവും മാനസികശേഷിയും (Maths & Mental Ability) — Official PYQs",
    titleEn: "Arithmetic & Mental Ability",
    subjectCode: "arithmetic-mental-ability",
    durationMinutes: 30,
    isSubjectAll: true,
  },
  {
    titleMl: "ജനറൽ ഇംഗ്ലീഷ് (General English) — Official PYQs",
    titleEn: "General English",
    subjectCode: "general-english",
    durationMinutes: 20,
    isSubjectAll: true,
  },
  {
    titleMl: "മലയാളം (Regional Language) — Official PYQs",
    titleEn: "Malayalam",
    subjectCode: "regional-language",
    durationMinutes: 20,
    isSubjectAll: true,
  },
  {
    titleMl: "വിദ്യാഭ്യാസവും മനഃശാസ്ത്രവും (Pedagogy) — Official PYQs",
    titleEn: "Education & Child Psychology",
    subjectCode: "general-knowledge",
    durationMinutes: 20,
    matchers: [
      "പഠനപ്രവർത്തനങ്ങൾ ഏറ്റെടുക്കുമ്പോൾ",
      "ഓട്ടിസം ബാധിച്ച കുട്ടികളുടെ",
      "ആമോദിൻ ഏഴാം ക്ലാസിലെ",
      "ഗിൽഫോർഡ് മുന്നോട്ടുവെച്ച",
      "ശരിയായ പട്ടിക ഏത്",
      "മിനസോട്ട മെക്കാനിക്കൽ",
      "അഭിപ്രേരണയെ നിർണ്ണയിക്കുന്നത്",
      "പാരമ്പര്യ നിയമങ്ങൾ ആവിഷ്കരിച്ച",
      "ക്രഷ്മറുടെ വ്യക്തിത്വത്തിന്റെ",
      "സഹവർത്തിത പഠനവുമായി",
      "പാവക്കുട്ടികൾക്ക് ആഹാരം",
      "ആൽപോർട്ടിന്റെ ട്രയിറ്റ് തിയറിയിൽ",
      "1986 ലെ ദേശീയ വിദ്യാഭ്യാസ നയത്തിന്റെ",
      "Learning without burden",
      "1948 ഏപ്രിൽ 7ന്",
      "കേരള പാഠ്യപദ്ധതി സമീപനരേഖയിൽ",
      "ഒരേ വിചാരധാരയിൽ പെടുന്ന ശാസ്ത്രജ്ഞർ",
    ],
  },
];

const run = async () => {
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB:", env.mongoUri);

  const subjects = await Subject.find({}).lean();
  const subjectByCode = new Map(subjects.map((s) => [s.code, s._id]));
  const admin = await User.findOne({ role: "admin" }).lean();
  const createdBy = admin?._id || null;

  const allQuestions = await Question.find({ isActive: true }).lean();
  console.log("Total active questions in DB:", allQuestions.length);

  const coveredIds = new Set();

  for (const def of TOPIC_TESTS) {
    const subjectId = subjectByCode.get(def.subjectCode);
    if (!subjectId) {
      throw new Error(`Subject not found: ${def.subjectCode}`);
    }

    let matched = [];
    if (def.isSubjectAll) {
      matched = allQuestions.filter(
        (q) => q.subjectId.toString() === subjectId.toString()
      );
    } else {
      matched = allQuestions.filter((q) =>
        def.matchers.some((m) => q.questionMl.includes(m))
      );
    }

    const uniqueIds = [];
    const seen = new Set();
    for (const q of matched) {
      const idStr = q._id.toString();
      if (!seen.has(idStr)) {
        seen.add(idStr);
        uniqueIds.push(q._id);
        coveredIds.add(idStr);
      }
    }

    if (uniqueIds.length === 0) {
      console.warn("SKIP (0 matched):", def.titleEn);
      continue;
    }

    let test = await MockTest.findOne({ titleMl: def.titleMl });
    if (!test) {
      test = await MockTest.create({
        titleMl: def.titleMl,
        titleEn: def.titleEn,
        testType: "subject",
        subjectId,
        questionIds: uniqueIds,
        durationMinutes: Math.max(5, def.durationMinutes),
        marksPerQuestion: 1,
        negativeMark: 0.33,
        isPublished: true,
        createdBy,
      });
      console.log(`CREATED | ${def.titleEn.padEnd(32)} | ${uniqueIds.length} Qs`);
    } else {
      test.questionIds = uniqueIds;
      test.titleEn = def.titleEn;
      test.subjectId = subjectId;
      test.durationMinutes = Math.max(5, def.durationMinutes);
      test.isPublished = true;
      await test.save();
      console.log(`UPDATED | ${def.titleEn.padEnd(32)} | ${uniqueIds.length} Qs`);
    }
  }

  console.log(
    `Coverage: ${coveredIds.size} / ${allQuestions.length} questions grouped into syllabus-wise tests.`
  );
  if (coveredIds.size < allQuestions.length) {
    const missing = allQuestions.filter((q) => !coveredIds.has(q._id.toString()));
    console.log("Uncategorized questions:");
    for (const m of missing) {
      console.log(" -", m.questionMl.replace(/\n/g, " ").slice(0, 90));
    }
  }

  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error("Failed:", err);
  await mongoose.disconnect();
  process.exit(1);
});
