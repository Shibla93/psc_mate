import dotenv from "dotenv";
import mongoose from "mongoose";
import { CurrentAffair } from "../models/CurrentAffair.js";

dotenv.config();

/**
 * Batch 2: 22 more verified Malayalam MCQs attached to existing 2024-2026
 * CurrentAffair entries (bringing the in-page CA Quiz Bank to 52 MCQs).
 */
const CA_QUIZZES_BATCH2 = [
  {
    match: "G20 ഉച്ചകോടി \\(2026\\)",
    questionMl: "2026-ലെ G20 ഉച്ചകോടിക്ക് ആതിഥേയത്വം വഹിച്ച നഗരം ഏത്?",
    options: ["റിയോ ഡി ജനീറോ", "മയാമി (അമേരിക്ക)", "ജോഹന്നാസ്ബർഗ്", "ന്യൂഡൽഹി"],
    correctOptionIndex: 1,
    explanationMl: "G20 2023: ന്യൂഡൽഹി | 2024: റിയോ | 2025: ജോഹന്നാസ്ബർഗ് | 2026: മയാമി, അമേരിക്ക.",
  },
  {
    match: "NVS-03 / GSLV-F18",
    questionMl: "സ്വദേശി റൂബിഡിയം ആറ്റോമിക് ക്ലോക്ക് അടങ്ങിയ NVS-03 ഉപഗ്രഹം വിക്ഷേപിച്ച റോക്കറ്റ്?",
    options: ["PSLV-C60", "GSLV-F16", "GSLV-F17", "GSLV-F18"],
    correctOptionIndex: 3,
    explanationMl: "2026 ഒക്ടോബറിൽ GSLV-F18 വഴിയാണ് NVS-03 NavIC ഉപഗ്രഹം വിക്ഷേപിച്ചത്.",
  },
  {
    match: "EOS-05 / GISAT-1A",
    questionMl: "2026 സെപ്റ്റംബറിൽ EOS-05 (GISAT-1A) വിക്ഷേപിച്ച ISRO റോക്കറ്റ്?",
    options: ["GSLV-F17", "GSLV-F18", "LVM3-M5", "PSLV-C60"],
    correctOptionIndex: 0,
    explanationMl: "കാലാവസ്ഥാ-ദുരന്ത നിരീക്ഷണത്തിനുള്ള EOS-05 (GISAT-1A) GSLV-F17 വഴിയാണ് വിക്ഷേപിച്ചത്.",
  },
  {
    match: "വിംബിൾഡൺ 2026",
    questionMl: "2026 വിംബിൾഡൺ പുരുഷ സിംഗിൾസ് ചാമ്പ്യൻ ആര്?",
    options: ["കാർലോസ് അൽകാരസ്", "യാനിക് സിന്നർ", "അലക്സാണ്ടർ സ്വെരെവ്", "നൊവാക് ജോക്കോവിച്ച്"],
    correctOptionIndex: 1,
    explanationMl: "ഫൈനലിൽ അലക്സാണ്ടർ സ്വെരെവിനെ തോൽപ്പിച്ച് യാനിക് സിന്നർ 2026 വിംബിൾഡൺ കിരീടം നിലനിർത്തി.",
  },
  {
    match: "ഫ്രഞ്ച് ഓപ്പൺ 2026",
    questionMl: "2026 ഫ്രഞ്ച് ഓപ്പൺ പുരുഷ സിംഗിൾസ് കിരീടം നേടിയ താരം?",
    options: ["അലക്സാണ്ടർ സ്വെരെവ്", "ഫ്ലാവിയോ കൊബോളി", "യാനിക് സിന്നർ", "കാർലോസ് അൽകാരസ്"],
    correctOptionIndex: 0,
    explanationMl: "ഫൈനലിൽ ഫ്ലാവിയോ കൊബോളിയെ തോൽപ്പിച്ച് അലക്സാണ്ടർ സ്വെരെവ് 2026 ഫ്രഞ്ച് ഓപ്പൺ നേടി.",
  },
  {
    match: "യുഎസ് ഓപ്പൺ 2026",
    questionMl: "2026 യുഎസ് ഓപ്പൺ പുരുഷ സിംഗിൾസ് ജേതാവ് ആര്?",
    options: ["ബെൻ ഷെൽട്ടൺ", "കാർലോസ് അൽകാരസ്", "അലക്സാണ്ടർ സ്വെരെവ്", "യാനിക് സിന്നർ"],
    correctOptionIndex: 2,
    explanationMl: "ഫൈനലിൽ ബെൻ ഷെൽട്ടനെ തോൽപ്പിച്ച് അലക്സാണ്ടർ സ്വെരെവ് 2026 യുഎസ് ഓപ്പൺ നേടി.",
  },
  {
    match: "അന്താരാഷ്ട്ര യോഗാ ദിനം 2026",
    questionMl: "2026 ജൂൺ 21-ലെ അന്താരാഷ്ട്ര യോഗാ ദിനത്തിന്റെ പ്രമേയം ഏത്?",
    options: [
      "Yoga for One Earth, One Health",
      "Yoga for Healthy Ageing",
      "Yoga for Self and Society",
      "Yoga for Vasudhaiva Kutumbakam",
    ],
    correctOptionIndex: 1,
    explanationMl: "2025: Yoga for One Earth, One Health | 2026: Yoga for Healthy Ageing.",
  },
  {
    match: "ലോക പരിസ്ഥിതി ദിനം 2026",
    questionMl: "2026-ലെ ലോക പരിസ്ഥിതി ദിനാഘോഷങ്ങൾക്ക് ആതിഥേയത്വം വഹിച്ച നഗരം?",
    options: ["റിയാദ്", "സിയോൾ", "ബാക്കു (അസർബൈജാൻ)", "ദുബായ്"],
    correctOptionIndex: 2,
    explanationMl: "2025 ആതിഥേയർ: ദക്ഷിണ കൊറിയ | 2026 ആതിഥേയർ: ബാക്കു, അസർബൈജാൻ.",
  },
  {
    match: "കേരള ഹൈക്കോടതിയുടെ പുതിയ ചീഫ് ജസ്റ്റിസ്",
    questionMl: "കേരള ഹൈക്കോടതിയുടെ പുതിയ ചീഫ് ജസ്റ്റിസ് (2026) ആരാണ്?",
    options: ["ജസ്റ്റിസ് സൗമൻ സെൻ", "ജസ്റ്റിസ് നിതിൻ ജാംദാർ", "ജസ്റ്റിസ് സൂര്യ കാന്ത്", "ജസ്റ്റിസ് ആശിഷ് ദേശായ്"],
    correctOptionIndex: 0,
    explanationMl: "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key.",
  },
  {
    match: "മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ",
    questionMl: "ഇന്ത്യയിലെ ഇപ്പോഴത്തെ (2026) മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ ആര്?",
    options: ["രാജീവ് കുമാർ", "ഗ്യാനേഷ് കുമാർ", "വി. ഹരി നായർ", "സുഖ്ബീർ സിംഗ് സന്ധു"],
    correctOptionIndex: 1,
    explanationMl: "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key.",
  },
  {
    match: "മുഖ്യ വിവരാവകാശ കമ്മീഷണർ",
    questionMl: "കേരള സംസ്ഥാന മുഖ്യ വിവരാവകാശ കമ്മീഷണർ (2026) ആര്?",
    options: ["വി. ഹരി നായർ", "വിശ്വാസ് മേത്ത", "ടി. കെ. രാമകൃഷ്ണൻ", "വി. പി. ജോയ്"],
    correctOptionIndex: 0,
    explanationMl: "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key.",
  },
  {
    match: "ഓടക്കുഴൽ പുരസ്കാരം",
    questionMl: "2025-ലെ ഓടക്കുഴൽ പുരസ്കാരത്തിന് അർഹനായത് ആര്?",
    options: ["ഇ. പി. രാജഗോപാലൻ", "എൻ. എസ്. മാധവൻ", "കെ. ജി. ശങ്കരപ്പിള്ള", "ഇ. സന്തോഷ് കുമാർ"],
    correctOptionIndex: 0,
    explanationMl: "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key.",
  },
  {
    match: "നാനാജി ദേശ്മുഖ്",
    questionMl: "2025-ലെ മികച്ച ബ്ലോക്ക് പഞ്ചായത്തിനുള്ള നാനാജി ദേശ്മുഖ് പുരസ്കാരം നേടിയ കേരളത്തിലെ ബ്ലോക്ക്?",
    options: ["ഹരിപ്പാട്", "നെയ്യാറ്റിൻകര", "തലശ്ശേരി", "ചാലക്കുടി"],
    correctOptionIndex: 0,
    explanationMl: "ഹരിപ്പാട് ബ്ലോക്ക് പഞ്ചായത്തിനാണ് 2025-ലെ ഈ ദേശീയ പുരസ്കാരം ലഭിച്ചത്.",
  },
  {
    match: "ഏഷ്യൻ ഗെയിംസിന് വേദിയാകുന്ന രാജ്യം",
    questionMl: "2026-ലെ ഏഷ്യൻ ഗെയിംസിന് വേദിയാകുന്ന രാജ്യമേത്?",
    options: ["ചൈന", "ജപ്പാൻ", "ദക്ഷിണ കൊറിയ", "ഖത്തർ"],
    correctOptionIndex: 1,
    explanationMl: "2026 ഏഷ്യൻ ഗെയിംസിന് ജപ്പാനാണ് ആതിഥേയത്വം വഹിക്കുന്നത്.",
  },
  {
    match: "AI & ഡിജിറ്റൽ വാട്ടർ ഉച്ചകോടി-2026",
    questionMl: "ഇന്ത്യയിലെ ആദ്യ ദേശീയ AI & ഡിജിറ്റൽ വാട്ടർ ഉച്ചകോടി-2026 നടന്നതെവിടെ?",
    options: ["കൊച്ചി", "ബെംഗളൂരു", "ന്യൂഡൽഹി", "മുംബൈ"],
    correctOptionIndex: 2,
    explanationMl: "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key.",
  },
  {
    match: "ഇൻവെസ്റ്റ് കേരള ഗ്ലോബൽ സമ്മിറ്റ്",
    questionMl: "2025 ഫെബ്രുവരിയിൽ ഇൻവെസ്റ്റ് കേരള ഗ്ലോബൽ സമ്മിറ്റ് നടന്ന നഗരം?",
    options: ["തിരുവനന്തപുരം", "കൊച്ചി", "കോഴിക്കോട്", "തൃശ്ശൂർ"],
    correctOptionIndex: 1,
    explanationMl: "നിക്ഷേപം ആകർഷിക്കാനായി 2025 ഫെബ്രുവരിയിൽ കൊച്ചിയിലാണ് ഉച്ചകോടി നടന്നത്.",
  },
  {
    match: "അർജ്ജുന അവാർഡ് നേടിയ മലയാളി നീന്തൽ താരം",
    questionMl: "2024-ൽ അർജ്ജുന അവാർഡ് കരസ്ഥമാക്കിയ മലയാളി നീന്തൽ താരം ആര്?",
    options: ["സാജൻ പ്രകാശ്", "മുരളി ശ്രീശങ്കർ", "എച്ച്. എസ്. പ്രണോയ്", "പി. ആർ. ശ്രീജേഷ്"],
    correctOptionIndex: 0,
    explanationMl: "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key.",
  },
  {
    match: "കേരള സംസ്ഥാന ഗവർണർ \\(2025\\)",
    questionMl: "2025-ൽ കേരള സംസ്ഥാന ഗവർണറായി ചുമതലയേറ്റത് ആര്?",
    options: ["ആരിഫ് മുഹമ്മദ് ഖാൻ", "രാജേന്ദ്ര വിശ്വനാഥ് ആർലേക്കർ", "പി. സദാശിവം", "ആർ. എൻ. രവി"],
    correctOptionIndex: 1,
    explanationMl: "ഉറവിടം: Kerala PSC 32/2025-M VFA Final Answer Key.",
  },
  {
    match: "2024-ലെ എഴുത്തച്ഛൻ പുരസ്കാരം",
    questionMl: "2024-ലെ എഴുത്തച്ഛൻ പുരസ്കാരം നേടിയ സാഹിത്യകാരൻ ആര്?",
    options: ["എൻ. എസ്. മാധവൻ", "കെ. ജി. ശങ്കരപ്പിള്ള", "എസ്. കെ. വസന്തൻ", "സേതു"],
    correctOptionIndex: 0,
    explanationMl: "2024: എൻ. എസ്. മാധവൻ | 2025: കെ. ജി. ശങ്കരപ്പിള്ള.",
  },
  {
    match: "ഒരുമിച്ച് കമ്മീഷൻ ചെയ്ത മൂന്ന് ഇന്ത്യൻ യുദ്ധക്കപ്പലുകൾ",
    questionMl: "2025 ജനുവരിയിൽ ഒരുമിച്ച് കമ്മീഷൻ ചെയ്ത മൂന്ന് ഇന്ത്യൻ യുദ്ധക്കപ്പലുകൾ ഏവ?",
    options: [
      "INS നീലഗിരി, INS സൂററ്റ്, INS വാഗ്‌ഷീർ",
      "INS വിക്രാന്ത്, INS കൊച്ചി, INS കൽവരി",
      "INS ചെന്നൈ, INS കൊൽക്കത്ത, INS വാഗിർ",
      "INS ഉദയഗിരി, INS ഇംഫാൽ, INS വേല",
    ],
    correctOptionIndex: 0,
    explanationMl: "ഉറവിടം: Kerala PSC 40/2025/OL Final Answer Key.",
  },
  {
    match: "70-ാമത് ദേശീയ ചലച്ചിത്ര അവാർഡുകൾ",
    questionMl: "70-ാമത് ദേശീയ ചലച്ചിത്ര അവാർഡുകളിൽ മികച്ച ഫീച്ചർ ഫിലിമായി തിരഞ്ഞെടുക്കപ്പെട്ട മലയാള ചിത്രം?",
    options: ["ആട്ടം", "ഉള്ളൊഴുക്ക്", "മഞ്ഞുമ്മൽ ബോയ്സ്", "ഭ്രമയുഗം"],
    correctOptionIndex: 0,
    explanationMl: "70-ാമത്: ആട്ടം | 71-ാമത് മികച്ച മലയാള ചിത്രം: ഉള്ളൊഴുക്ക്.",
  },
  {
    match: "2025 സാഹിത്യത്തിനുള്ള നൊബേൽ",
    questionMl: "2025-ലെ സാഹിത്യത്തിനുള്ള നൊബേൽ പുരസ്കാരം നേടിയ ഹംഗേറിയൻ എഴുത്തുകാരൻ?",
    options: ["ലാസ്‌ലോ ക്രാസ്നാഹോർക്കായ്", "ജോൺ ഫോസെ", "ഹാൻ കാങ്", "ആൻ കാർസൺ"],
    correctOptionIndex: 0,
    explanationMl: "ഉറവിടം: Nobel Foundation (nobelprize.org).",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB:", process.env.MONGO_URI);

  let updated = 0;
  let skipped = 0;
  let notFound = 0;

  for (const q of CA_QUIZZES_BATCH2) {
    const doc = await CurrentAffair.findOne({
      titleMl: { $regex: q.match, $options: "i" },
    });
    if (!doc) {
      console.log("Not found:", q.match);
      notFound += 1;
      continue;
    }

    const exists = (doc.quizQuestions || []).some(
      (existing) => existing.questionMl === q.questionMl
    );
    if (exists) {
      skipped += 1;
      continue;
    }

    doc.quizQuestions.push({
      questionMl: q.questionMl,
      options: q.options,
      correctOptionIndex: q.correctOptionIndex,
      explanationMl: q.explanationMl,
    });
    await doc.save();
    updated += 1;
  }

  console.log(`Done! Added quizzes: ${updated}, Skipped: ${skipped}, Not found: ${notFound}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
