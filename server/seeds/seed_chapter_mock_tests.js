import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

// Chapter-wise Mini Mock Tests built strictly from our 740 verified official LDC PYQs
// (094, 109, 117, 122, 128, 133, 140/2024-M Final Keys + 40/2025/OL Provisional Key).
const CHAPTER_TESTS = [
  {
    titleMl: "കേരള നവോത്ഥാനവും സ്വാതന്ത്ര്യസമരവും (Chapter Quiz)",
    titleEn: "Kerala Renaissance & Freedom Struggle",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "വൈക്കം സത്യാഗ്രഹം",
      "ഗുരുവായൂർ സത്യാഗ്രഹ",
      "സമത്വസമാജം",
      "ആത്മവിദ്യാസംഘ",
      "വിദ്യാപോഷിണി",
      "കുണ്ടറ വിളംബരം",
      "ചാന്നാർ ലഹള",
      "കുളച്ചൽ യുദ്ധം",
      "ഐക്യ കേരള",
      "ഐക്യകേരളം",
      "കേരള ദേശീയ പ്രസ്ഥാനത്തിന്റെ",
      "ചാവറ",
      "ഇലക്ട്രിസിറ്റി സമരത്തിനു",
      "മലബാർ കലാപം",
    ],
  },
  {
    titleMl: "ഇന്ത്യൻ സ്വാതന്ത്ര്യ സമരം & ലോകചരിത്രം (Chapter Quiz)",
    titleEn: "Indian Freedom Movement & World History",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "ഖാൻ അബ്ദുൾ ഗഫാർ",
      "ഖുദഖിദ്മത്ഗാർ",
      "സ്വരാജ് പാർട്ടി",
      "നിയമലംഘന പ്രസ്ഥാനം",
      "ഖിലാഫത്ത് പ്രസ്ഥാനത്തിന്റെ",
      "ചമ്പാരൻ",
      "ക്വിറ്റ് ഇന്ത്യ",
      "മൗണ്ട് ബാറ്റൺ",
      "വല്ലഭായ് പട്ടേലിനെ",
      "വി.പി. മേനോൻ",
      "ചേറ്റൂർ ശങ്കരൻ",
      "ഫ്രഞ്ച് വിപ്ലവ",
      "ഫ്രഞ്ചുവിപ്ലവ",
      "അമേരിക്കൻ സ്വാതന്ത്ര്യ",
      "ഹിറ്റ്ലർ",
      "കറുപ്പ് യുദ്ധം",
      "സൺയാത് സെൻ",
      "ഗ്ലോറിയസ് റവലൂഷൻ",
    ],
  },
  {
    titleMl: "കേരള കല, സാഹിത്യം & സംസ്കാരം (Chapter Quiz)",
    titleEn: "Kerala Arts, Literature & Culture",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "പൊറ്റെക്കാടിന്റെ",
      "അപ്പുക്കിളി",
      "കീലേരി",
      "തിക്കോടിയൻ",
      "നന്തനാർ",
      "മുഹിയുദ്ദീൻ മാല",
      "പാലിലെ വെണ്ണപോൽ",
      "ഭൂതരായർ",
      "കൂത്തിന് ഉപയോഗിക്കുന്ന",
      "വെട്ടത്തു സമ്പ്രദായം",
      "കഥകളിക്ക്",
      "മുടിയേറ്റ്",
      "ഇരയിമ്മൻതമ്പി",
      "സംക്ഷേപവേദാർത്ഥം",
      "മനുഷ്യാലയ ചന്ദ്രിക",
      "സി. ജെ. തോമസ്",
      "രാമപുരത്തു വാര്യർ",
      "ഋശ്യശൃംഗനും",
      "പശ്ചിമോദയം",
      "ചലച്ചിത്ര അക്കാദമി",
    ],
  },
  {
    titleMl: "ഇന്ത്യൻ ഭൂമിശാസ്ത്രം — നദികൾ, പർവ്വതങ്ങൾ & മണ്ണ് (Chapter Quiz)",
    titleEn: "Indian Geography: Rivers, Mountains & Soil",
    subjectCode: "general-knowledge",
    durationMinutes: 12,
    matchers: [
      "പശ്ചിമഘട്ട",
      "പൂർവ്വഘട്ട",
      "അവശിഷ്ട പർവ്വത",
      "ഹിമാലയ",
      "ഡോഡാബേട്ട",
      "ഗോദാവരി",
      "ഹൂഗ്ലി",
      "ആനർ, ഗിർന",
      "താപ്തി",
      "പരുത്തികൃഷി",
      "ഡെക്കാൻ ട്രാപ്പ്",
      "ഉത്തരായനരേഖ",
      "ദേശീയജലപാത",
      "ദേശീയ ജലപാത",
      "ചിന്നാർ",
      "ഇൽമനൈറ്റ്",
      "ഇരുമ്പുരുക്കുശാല",
      "സൗരോർജ്ജ വിമാനത്താവളം",
      "റോഡ് ടണൽ",
    ],
  },
  {
    titleMl: "അന്തരീക്ഷം, കാലാവസ്ഥ & ഭൂപടവിജ്ഞാനം (Chapter Quiz)",
    titleEn: "Atmosphere, Climate & Maps",
    subjectCode: "general-knowledge",
    durationMinutes: 10,
    matchers: [
      "സ്ട്രാറ്റോസ്ഫിയർ",
      "ഓസോൺ പാളി",
      "ഉഷ്ണമേഖലാ ചുഴലിക്കാറ്റുകൾ",
      "അഗുൾഹാസ്",
      "എൽ നിനോ",
      "ലൂ",
      "ഹോഴ്സ് ലാറ്റിറ്റ്യൂഡ്",
      "Perihelion",
      "ആർദ്രത",
      "സമമർദ്ദരേഖകൾ",
      "MASCARENE HIGH",
      "താഴ്വാരക്കാറ്റ്",
      "ഈസ്റ്റിങ്സ്",
      "കോണ്ടൂർ",
      "സ്റ്റീരിയോസ്കോപ്പ്",
      "റിമോട്ട് സെൻസിംഗ്",
      "ക്യോട്ടോ പ്രോട്ടോക്കോൾ",
      "SPI",
      "മഴ മുന്നറിയിപ്പിനെ",
    ],
  },
  {
    titleMl: "പഞ്ചവത്സര പദ്ധതികൾ, നീതി ആയോഗ് & സാമ്പത്തിക പരിഷ്കാരങ്ങൾ (Chapter Quiz)",
    titleEn: "Five Year Plans, NITI Aayog & Reforms",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "പഞ്ചവത്സര പദ്ധതി",
      "ആസൂത്രണ കമ്മീഷൻ",
      "ആസൂത്രണക്കമ്മീഷൻ",
      "നീതി ആയോഗ്",
      "ഹരിതവിപ്ലവ",
      "ഹരിത വിപ്ലവ",
      "1991",
      "ഉദാരവൽക്കരണ",
      "ബാലൻസ് ഓഫ് പേയ്മെന്റ്",
      "പുറംകരാർ",
      "WTO",
      "ലോക ബാങ്കിന്റെ",
      "NSSO",
      "റിസർവ് ബാങ്ക്",
      "റിസർവ്വ് ബാങ്ക്",
      "ദ്വിമേഖലാ",
      "തൃതീയമേഖല",
      "ഭൂവുടമാ സമ്പ്രദായം",
      "ബാങ്കിംഗ് ഇതര",
    ],
  },
  {
    titleMl: "കേരള-കേന്ദ്ര ക്ഷേമപദ്ധതികൾ (Chapter Quiz)",
    titleEn: "Kerala & Central Welfare Schemes",
    subjectCode: "general-knowledge",
    durationMinutes: 12,
    matchers: [
      "സ്നേഹ സാന്ത്വനം",
      "സ്നേഹപൂർവ്വം",
      "വാത്സല്യ നിധി",
      "വിദ്യാജ്യോതി",
      "ജീവാനന്ദം",
      "ആരോഗ്യകിരണം",
      "തൊഴിലുറപ്പ്",
      "MUDRA",
      "SWAYAM",
      "മേക്ക് ഇൻ ഇന്ത്യ",
      "ഡിജിറ്റൽ ഇന്ത്യ",
      "ജൻധൻയോജന",
      "മഹിള സമ്മാൻ",
      "ജനനി ജന്മ രക്ഷ",
      "തെളിനീരൊഴുകും",
      "കാതോർത്ത്",
      "നയനാമൃതം",
      "വയോമിത്രം",
      "താലോലം",
      "ശലഭം",
      "മിഠായി",
      "കുടുംബശ്രീ",
      "സുകന്യ സമൃദ്ധി",
    ],
  },
  {
    titleMl: "ഇന്ത്യൻ ഭരണഘടന — മൗലികാവകാശങ്ങൾ, ഭേദഗതികൾ & സമിതികൾ (Chapter Quiz)",
    titleEn: "Constitution: Rights, Amendments & Bodies",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "ഡ്രാഫ്റ്റിംഗ് കമ്മിറ്റി",
      "ഭരണഘടനാ നിർമ്മാണ",
      "ആമുഖ",
      "ലക്ഷ്യപ്രമേയ",
      "മൗലിക അവകാശ",
      "മൗലിക കർത്തവ്യ",
      "നിർദ്ദേശക തത്വ",
      "റിട്ടുകളുമായി",
      "42-ാം",
      "73-ാം",
      "കടമെടുത്ത",
      "പൗരത്വ",
      "വോട്ടവകാശം",
      "രാജ്യസഭ",
      "ഉപരാഷ്ട്രപതി",
      "സുപ്രീംകോടതി",
      "തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ",
      "ഫിനാൻസ് കമ്മീഷൻ",
      "ധനകാര്യ കമ്മീഷൻ",
      "പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ",
      "ഓൾ ഇന്ത്യ സർവ്വീസ്",
      "കേന്ദ്ര ലിസ്റ്റ്",
      "സംസ്ഥാന ലിസ്റ്റ്",
      "ഏഴാമത്തെ പട്ടിക",
      "ദുരന്ത നിവാരണ അതോറിറ്റി",
    ],
  },
  {
    titleMl: "സുപ്രധാന നിയമങ്ങൾ — RTI, POCSO, DV & Consumer Act (Chapter Quiz)",
    titleEn: "Important Acts: RTI, POCSO, DV & Consumer",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "പോക്സോ",
      "POCSO",
      "വിവരാവകാശ",
      "ഉപഭോക്തൃ",
      "ഗാർഹിക പീഡന",
      "ഗാർഹിക അതിക്രമ",
      "DV നിയമ",
      "മനുഷ്യാവകാശ കമ്മീഷൻ",
      "NHRC",
      "ദേശീയ വനിതാ കമ്മീഷൻ",
      "ന്യൂനപക്ഷ കമ്മീഷൻ",
      "പിന്നോക്ക വിഭാഗ കമ്മീഷൻ",
      "പട്ടിക വർഗ്ഗക്കാർക്കായുള്ള",
      "പട്ടികജാതി വിഭാഗത്തിൽ",
      "മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും",
      "വോയൂറിസം",
      "ലീഗൽ സർവ്വീസ് അതോറിറ്റി",
    ],
  },
  {
    titleMl: "ജീവശാസ്ത്രം — മനുഷ്യശരീരം, വിറ്റാമിനുകൾ & രോഗങ്ങൾ (Chapter Quiz)",
    titleEn: "Biology: Human Body, Vitamins & Diseases",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "രക്ത",
      "ഹൃദയ",
      "മസ്തിഷ്ക",
      "സെറിബെല്ലം",
      "ഹോർമോൺ",
      "ഡോപമിൻ",
      "ജീവകം",
      "വിറ്റാമിൻ",
      "നിശാന്ധത",
      "കാൽസ്യത്തിന്റെ",
      "ഡെങ്കി",
      "നിപ്പ",
      "മന്തുരോഗം",
      "പ്രമേഹം",
      "ബാക്ടീരിയ",
      "ഹാൻഡ് ഫൂട്ട്",
      "വർണ്ണാന്ധത",
      "കൊറോണറി",
      "D.N.A.",
      "പേശികളെ",
      "ദഹന",
      "ഉമിനീർ",
      "കവിൾ ഭാഗത്ത്",
      "പുകവലി",
      "ജീവിതശൈലി",
      "തൊഴിൽ ജന്യരോഗം",
    ],
  },
  {
    titleMl: "ഭൗതികശാസ്ത്രം — ചലനം, പ്രകാശം, ശബ്ദം & ഊർജ്ജം (Chapter Quiz)",
    titleEn: "Physics: Motion, Light, Sound & Energy",
    subjectCode: "general-knowledge",
    durationMinutes: 12,
    matchers: [
      "ന്യൂട്ടന്റെ",
      "Law of inertia",
      "സ്ഥിതികോർജ്ജം",
      "ഗതികോർജ്ജം",
      "ഗുരുത്വാകർഷണം",
      "പാസ്കൽ",
      "പാസ്ക്കൽസ്",
      "അഭികേന്ദ്ര ബലം",
      "ദർപ്പണം",
      "ലെൻസിന്റെ",
      "മഴവില്ല്",
      "പ്രിസത്തിൽ",
      "മിന്നിത്തിളങ്ങുന്നതിന്",
      "ശബ്ദ",
      "ഇൻഫ്രാ സൗണ്ട്",
      "ഡെസിബൽ",
      "ദൂരത്തിന്റെ യൂണിറ്റ്",
      "നീളത്തിന്റെ യൂണിറ്റ്",
      "സാന്ദ്രത",
      "കേവലപൂജ്യം",
      "32°F",
      "കലോറികമൂല്യ",
      "RCCB",
    ],
  },
  {
    titleMl: "രസതന്ത്രം — ആവർത്തനപ്പട്ടിക, ആസിഡുകൾ & ലോഹങ്ങൾ (Chapter Quiz)",
    titleEn: "Chemistry: Elements, Acids & Metals",
    subjectCode: "general-knowledge",
    durationMinutes: 12,
    matchers: [
      "അക്വാറീജിയ",
      "അക്വ റീജിയ",
      "ആസിഡ്",
      "pH",
      "മൂലക",
      "അലോഹ",
      "ലോഹങ്ങൾ",
      "അയിര്",
      "അയിരാണ്",
      "ഗൺമെറ്റൽ",
      "സ്പോഞ്ചി അയൺ",
      "കാർബണിന്റെ",
      "ദ്വിബന്ധനം",
      "ഓക്സിജൻ ഗ്യാസ്",
      "രാസമാറ്റം",
      "രാസപ്രവർത്തന",
      "ഹെൻറി നിയമം",
      "ലായനി",
      "ഫ്രീസിങ്",
      "സിങ്ക് ബ്ലെൻഡ്",
      "ന്യൂക്ലിയോൺ",
      "¹⁴₆C",
      "ഹൈഡ്രജൻ ഇലക്ട്രോഡ്",
      "ലിഥിയം",
    ],
  },
  {
    titleMl: "കമ്പ്യൂട്ടർ & സൈബർ സുരക്ഷ (Chapter Quiz)",
    titleEn: "Computer Basics & Cyber Security",
    subjectCode: "general-knowledge",
    durationMinutes: 10,
    matchers: [
      "ഫിഷിംഗ്",
      "റൂട്ടർ",
      "ഹബ്ബിന്റെ",
      "സ്പ്രെഡ്ഷീറ്റ്",
      "വയർലെസ്സ്",
      "പോയിന്റിങ്ങ്",
      "വെബ് ബ്രൗസർ",
      "ഔട്ട്പുട്ട്",
      "PDF-ന്റെ",
      "ഇ-മെയിൽ",
      "ഇമെയിലിന്",
      "html",
      "66 A",
      "66(F)",
      "എൻഐസി",
      "IOT",
      "ഒറാക്കിൾ",
      "LAN",
      "WAN",
      "ബൈറ്റ്, കിലോബൈറ്റ്",
      "സോഫ്റ്റ്‌വെയറും",
      "മെറ്റ",
      "ഡീപ്ഫേക്ക്",
      "ഓഗ്മെന്റഡ് റിയാലിറ്റി",
      "മായ OS",
      "Daam",
      "ഒപ്റ്റിക്കൽ സ്റ്റോറേജ്",
      "ഒപ്റ്റിക്കൽ ഫൈബർ",
      "പാന്തർ, ജാഗ്വർ",
    ],
  },
  {
    titleMl: "ഇംഗ്ലീഷ് വ്യാകരണം — Prepositions, Tags, Voice & Speech (Chapter Quiz)",
    titleEn: "English Grammar Essentials",
    subjectCode: "general-english",
    durationMinutes: 15,
    matchers: [
      "?",
      "speech",
      "voice",
      "preposition",
      "If I",
      "If she",
      "belongs",
      "accused",
      "fell ______",
      "spying",
      "fond ______",
      "along with",
      "One of my",
      "Neither",
      "Either",
      "article",
      "bird in hand",
      "book that I wanted",
      "past tense",
      "modal verb",
      "comparative",
      "Gerund",
      "auxiliary",
      "Determiner",
      "phrasal verb",
      "put up",
      "looks upto",
      "punctuation",
    ],
  },
  {
    titleMl: "ഇംഗ്ലീഷ് പദസമ്പത്ത് — Synonyms, Antonyms & Idioms (Chapter Quiz)",
    titleEn: "English Vocabulary & Idioms",
    subjectCode: "general-english",
    durationMinutes: 12,
    matchers: [
      "synonym",
      "antonym",
      "opposite",
      "similar in meaning",
      "same meaning",
      "idiom",
      "dog in the manger",
      "piece of cake",
      "blue moon",
      "bone of contention",
      "thinking out of the box",
      "spelling",
      "group of",
      "of wolves",
      "one word",
      "someone who doesn't believe",
      "Magnum Opus",
      "Craze for",
      "fear of the dark",
      "male swan",
      "complement",
      "singular form",
      "Expansion of",
    ],
  },
  {
    titleMl: "മലയാളം — സന്ധി, സമാസം, ഒറ്റപ്പദം & പര്യായം (Chapter Quiz)",
    titleEn: "Malayalam Grammar & Vocabulary",
    subjectCode: "regional-language",
    durationMinutes: 15,
    matchers: [
      "ചേർത്തെഴുതുക",
      "ചേർത്തെഴുതുമ്പോൾ",
      "പിരിച്ചെഴുതുക",
      "പിരിച്ചെഴുതിയാൽ",
      "പിരിച്ചെഴുതുമ്പോൾ",
      "സമാസം",
      "വിഗ്രഹ",
      "ഘടകപദങ്ങളേത്",
      "ഒറ്റപ്പദ",
      "പര്യായ",
      "വിപരീത",
      "സമാനമായ പദം",
      "അർത്ഥം",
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
  let createdCount = 0;

  for (const def of CHAPTER_TESTS) {
    const subjectId = subjectByCode.get(def.subjectCode);
    if (!subjectId) {
      throw new Error(`Subject not found: ${def.subjectCode}`);
    }

    const matched = allQuestions.filter((q) => {
      if (
        (def.subjectCode === "general-english" ||
          def.subjectCode === "regional-language") &&
        q.subjectId.toString() !== subjectId.toString()
      ) {
        return false;
      }
      const haystack = `${q.questionMl}\n${(q.options || [])
        .map((o) => o.textMl || "")
        .join(" ")}`.toLowerCase();
      return def.matchers.some((m) => haystack.includes(m.toLowerCase()));
    });

    const uniqueIds = [];
    const seen = new Set();
    for (const q of matched) {
      const idStr = q._id.toString();
      if (!seen.has(idStr)) {
        seen.add(idStr);
        uniqueIds.push(q._id);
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
        testType: "chapter",
        subjectId,
        chapterId: null,
        questionIds: uniqueIds,
        durationMinutes: Math.max(
          5,
          Math.min(60, Math.round(uniqueIds.length * 0.8))
        ),
        marksPerQuestion: 1,
        negativeMark: 0.33,
        isPublished: true,
        createdBy,
      });
      createdCount += 1;
      console.log(`CREATED | ${def.titleEn.padEnd(46)} | ${uniqueIds.length} Qs`);
    } else {
      test.questionIds = uniqueIds;
      test.titleEn = def.titleEn;
      test.testType = "chapter";
      test.subjectId = subjectId;
      test.durationMinutes = Math.max(
        5,
        Math.min(60, Math.round(uniqueIds.length * 0.8))
      );
      test.isPublished = true;
      await test.save();
      console.log(`UPDATED | ${def.titleEn.padEnd(46)} | ${uniqueIds.length} Qs`);
    }
  }

  console.log(`Done! Chapter-wise quizzes created/updated: ${CHAPTER_TESTS.length} (new: ${createdCount})`);
  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error("Failed:", err);
  await mongoose.disconnect();
  process.exit(1);
});
