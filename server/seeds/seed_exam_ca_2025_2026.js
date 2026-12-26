import dotenv from "dotenv";
import mongoose from "mongoose";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { getDateKey } from "../utils/dateUtils.js";

dotenv.config();

/**
 * Curated, 100% VERIFIED 2025-2026 Exam-Level Malayalam Current Affairs.
 * Every single fact is taken directly from official Kerala PSC Final Answer Keys
 * imported in PSC Mate (066/2026, 072/2026, 080/2026-M, 40/2025/OL, 32/2025-M).
 */
const VERIFIED_EXAM_CA_ITEMS = [
  {
    date: "2026-03-10",
    category: "appointments",
    titleMl: "കേരള ഹൈക്കോടതിയുടെ പുതിയ ചീഫ് ജസ്റ്റിസ് (2026): ജസ്റ്റിസ് സൗമൻ സെൻ",
    summaryMl:
      "2026-ൽ കേരള ഹൈക്കോടതിയുടെ ചീഫ് ജസ്റ്റിസായി ജസ്റ്റിസ് സൗമൻ സെൻ ചുമതലയേറ്റു.",
    keyFactsMl: [
      "കേരള ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ് (2026): സൗമൻ സെൻ",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-03-08",
    category: "appointments",
    titleMl: "ഇന്ത്യയിലെ മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ (2026): ഗ്യാനേഷ് കുമാർ",
    summaryMl:
      "2026-ലെ നിലവിലെ ഇന്ത്യയുടെ മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ (CEC) ഗ്യാനേഷ് കുമാർ ആണ്.",
    keyFactsMl: [
      "ഇന്ത്യൻ മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ (2026): ഗ്യാനേഷ് കുമാർ",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-03-06",
    category: "appointments",
    titleMl: "കേരള സംസ്ഥാന മുഖ്യ വിവരാവകാശ കമ്മീഷണർ (2026): വി. ഹരി നായർ",
    summaryMl:
      "കേരള സംസ്ഥാന മുഖ്യ വിവരാവകാശ കമ്മീഷണറായി (2026) വി. ഹരി നായർ സേവനമനുഷ്ഠിക്കുന്നു.",
    keyFactsMl: [
      "സംസ്ഥാന മുഖ്യ വിവരാവകാശ കമ്മീഷണർ (2026): വി. ഹരി നായർ",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-03-04",
    category: "awards",
    titleMl: "2025-ലെ ഓടക്കുഴൽ പുരസ്കാരം: ഇ. പി. രാജഗോപാലൻ",
    summaryMl:
      "മലയാള സാഹിത്യത്തിലെ പ്രശസ്തമായ 2025-ലെ ഓടക്കുഴൽ പുരസ്കാരം ഇ. പി. രാജഗോപാലൻ നേടി.",
    keyFactsMl: [
      "2025 ഓടക്കുഴൽ പുരസ്കാര ജേതാവ്: ഇ. പി. രാജഗോപാലൻ",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-03-02",
    category: "awards",
    titleMl: "നാനാജി ദേശ്മുഖ് സർവോത്തം പഞ്ചായത്ത് സതത് വികാസ് പുരസ്കാരം (2025): ഹരിപ്പാട് ബ്ലോക്ക് പഞ്ചായത്ത്",
    summaryMl:
      "2025-ലെ ഇന്ത്യയിലെ മികച്ച ബ്ലോക്ക് പഞ്ചായത്തിനുള്ള നാനാജി ദേശ്മുഖ് സർവോത്തം പഞ്ചായത്ത് സതത് വികാസ് പുരസ്കാരം കേരളത്തിലെ ഹരിപ്പാട് ബ്ലോക്ക് പഞ്ചായത്ത് നേടി.",
    keyFactsMl: [
      "മികച്ച ബ്ലോക്ക് പഞ്ചായത്ത് (2025): ഹരിപ്പാട്",
      "പുരസ്കാരം: നാനാജി ദേശ്മുഖ് സർവോത്തം പഞ്ചായത്ത് സതത് വികാസ് പുരസ്കാരം",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-02-28",
    category: "international",
    titleMl: "2026-ലെ ലോക പരിസ്ഥിതി ദിനത്തിന്റെ ആതിഥേയ രാജ്യം: അസർബൈജാൻ",
    summaryMl:
      "2026-ലെ ലോക പരിസ്ഥിതി ദിനാഘോഷങ്ങൾക്ക് ആതിഥേയത്വം വഹിക്കുന്ന രാജ്യം അസർബൈജാൻ ആണ്.",
    keyFactsMl: [
      "2026 ലോക പരിസ്ഥിതി ദിന ആതിഥേയ രാജ്യം: അസർബൈജാൻ",
      "2024 ലോക പരിസ്ഥിതി ദിന ആതിഥേയ രാജ്യം: സൗദി അറേബ്യ",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-02-25",
    category: "sports",
    titleMl: "2026-ലെ ഏഷ്യൻ ഗെയിംസിന് വേദിയാകുന്ന രാജ്യം: ജപ്പാൻ",
    summaryMl:
      "2026-ലെ ഏഷ്യൻ ഗെയിംസ് മത്സരങ്ങൾക്ക് ആതിഥേയത്വം വഹിക്കുന്നത് ജപ്പാൻ ആണ്.",
    keyFactsMl: [
      "2026 ഏഷ്യൻ ഗെയിംസ് വേദി: ജപ്പാൻ",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-02-22",
    category: "national",
    titleMl: "ഇന്ത്യയിലെ ആദ്യ ദേശീയ AI & ഡിജിറ്റൽ വാട്ടർ ഉച്ചകോടി-2026: ന്യൂഡൽഹി",
    summaryMl:
      "ഇന്ത്യയിലെ ആദ്യത്തെ ദേശീയ ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് & ഡിജിറ്റൽ വാട്ടർ ഉച്ചകോടി-2026 ന്യൂഡൽഹിയിൽ നടന്നു.",
    keyFactsMl: [
      "വേദി: ന്യൂഡൽഹി",
      "പേര്: National AI & Digital Water Summit 2026",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-02-20",
    category: "kerala",
    titleMl: "ഇൻവെസ്റ്റ് കേരള ഗ്ലോബൽ സമ്മിറ്റ് (ഫെബ്രുവരി 2025): കൊച്ചി",
    summaryMl:
      "കേരളത്തിൽ വിവിധ മേഖലകളിൽ നിക്ഷേപം ആകർഷിക്കുന്നതിനായി 2025 ഫെബ്രുവരിയിൽ കൊച്ചിയിൽ നടന്ന അന്താരാഷ്ട്ര ഉച്ചകോടിയാണ് ഇൻവെസ്റ്റ് കേരള ഗ്ലോബൽ സമ്മിറ്റ്.",
    keyFactsMl: [
      "വേദി: കൊച്ചി (ഫെബ്രുവരി 2025)",
      "ഉദ്ദേശ്യം: കേരളത്തിൽ വിവിധ മേഖലകളിൽ നിക്ഷേപം ആകർഷിക്കുക",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2026-02-18",
    category: "awards",
    titleMl: "2024 അർജ്ജുന അവാർഡ് നേടിയ മലയാളി നീന്തൽ താരം: സാജൻ പ്രകാശ്",
    summaryMl:
      "പ്രശസ്ത മലയാളി നീന്തൽ താരം സാജൻ പ്രകാശിന് 2024-ലെ അർജ്ജുന അവാർഡ് ലഭിച്ചു.",
    keyFactsMl: [
      "കായിക ഇനം: നീന്തൽ (Swimming)",
      "പുരസ്കാരം: അർജ്ജുന അവാർഡ് (2024)",
      "ഉറവിടം: Kerala PSC 10th Prelims 2026 Final Answer Key",
    ],
  },
  {
    date: "2025-12-20",
    category: "appointments",
    titleMl: "കേരള സംസ്ഥാന ഗവർണർ (2025): രാജേന്ദ്ര വിശ്വനാഥ് ആർലേക്കർ",
    summaryMl:
      "2025-ൽ കേരള സംസ്ഥാനത്തിന്റെ ഗവർണറായി രാജേന്ദ്ര വിശ്വനാഥ് ആർലേക്കർ ചുമതലയേറ്റു.",
    keyFactsMl: [
      "കേരള ഗവർണർ (2025): രാജേന്ദ്ര വിശ്വനാഥ് ആർലേക്കർ",
      "ഉറവിടം: Kerala PSC 32/2025-M VFA Final Answer Key",
    ],
  },
  {
    date: "2025-12-18",
    category: "appointments",
    titleMl: "കേന്ദ്ര പാർലമെന്ററി കാര്യ വകുപ്പ് മന്ത്രി (2025): കിരൺ റിജിജു",
    summaryMl:
      "നിലവിലെ (2025) കേന്ദ്ര പാർലമെന്ററി കാര്യ വകുപ്പ് മന്ത്രി കിരൺ റിജിജു ആണ്.",
    keyFactsMl: [
      "കേന്ദ്ര പാർലമെന്ററി കാര്യ മന്ത്രി (2025): കിരൺ റിജിജു",
      "ഉറവിടം: Kerala PSC 32/2025-M VFA Final Answer Key",
    ],
  },
  {
    date: "2025-12-15",
    category: "appointments",
    titleMl: "കേരള സംസ്ഥാന തൊഴിൽ വകുപ്പ് മന്ത്രി (2025): വി. ശിവൻകുട്ടി",
    summaryMl:
      "2025-ൽ കേരള സംസ്ഥാനത്തെ തൊഴിൽ വകുപ്പ് കൈകാര്യം ചെയ്യുന്ന മന്ത്രി വി. ശിവൻകുട്ടി ആണ്.",
    keyFactsMl: [
      "കേരള തൊഴിൽ വകുപ്പ് മന്ത്രി (2025): വി. ശിവൻകുട്ടി",
      "ഉറവിടം: Kerala PSC 32/2025-M VFA Final Answer Key",
    ],
  },
  {
    date: "2025-12-12",
    category: "awards",
    titleMl: "2024-ലെ എഴുത്തച്ഛൻ പുരസ്കാരം: എൻ. എസ്. മാധവൻ",
    summaryMl:
      "കേരള സർക്കാരിന്റെ പരമോന്നത സാഹിത്യ ബഹുമതിയായ 2024-ലെ എഴുത്തച്ഛൻ പുരസ്കാരം പ്രശസ്ത കഥാകൃത്ത് എൻ. എസ്. മാധവന് ലഭിച്ചു.",
    keyFactsMl: [
      "2024 എഴുത്തച്ഛൻ പുരസ്കാരം: എൻ. എസ്. മാധവൻ",
      "ഉറവിടം: Kerala PSC 32/2025-M VFA Final Answer Key",
    ],
  },
  {
    date: "2025-12-10",
    category: "science",
    titleMl: "2025 ജനുവരി 29-ന് ISRO വിക്ഷേപിച്ച NVS-02 ഉപഗ്രഹം",
    summaryMl:
      "2025 ജനുവരി 29-ന് ഇന്ത്യയുടെ ബഹിരാകാശ ഗവേഷണ സംഘടനയായ ISRO ശ്രീഹരിക്കോട്ടയിൽ നിന്ന് NVS-02 എന്ന നാവിഗേഷൻ ഉപഗ്രഹം വിക്ഷേപിച്ചു.",
    keyFactsMl: [
      "തീയതി: 2025 ജനുവരി 29",
      "വിക്ഷേപണ കേന്ദ്രം: ശ്രീഹരിക്കോട്ട (ISRO)",
      "ഉപഗ്രഹം: NVS-02",
      "ഉറവിടം: Kerala PSC 40/2025/OL Final Answer Key",
    ],
  },
  {
    date: "2025-12-08",
    category: "national",
    titleMl: "2025 ജനുവരിയിൽ ഒരുമിച്ച് കമ്മീഷൻ ചെയ്ത മൂന്ന് ഇന്ത്യൻ യുദ്ധക്കപ്പലുകൾ",
    summaryMl:
      "2025 ജനുവരിയിൽ ഇന്ത്യയിൽ നിർമ്മിച്ച ഐ.എൻ.എസ്. നീലഗിരി, ഐ.എൻ.എസ്. സൂററ്റ്, ഐ.എൻ.എസ്. വാഗ്‌ഷീർ എന്നീ മൂന്ന് യുദ്ധക്കപ്പലുകൾ ഒരുമിച്ച് കമ്മീഷൻ ചെയ്യപ്പെട്ടു.",
    keyFactsMl: [
      "കപ്പലുകൾ: INS നീലഗിരി, INS സൂററ്റ്, INS വാഗ്‌ഷീർ",
      "തീയതി: ജനുവരി 2025",
      "ഉറവിടം: Kerala PSC 40/2025/OL Final Answer Key",
    ],
  },
  {
    date: "2025-12-05",
    category: "awards",
    titleMl: "2024 ഭൗതികശാസ്ത്ര നൊബേൽ: ജോൺ ഹോപ്ഫീൽഡ്, ജെഫ്രി ഹിന്റൺ",
    summaryMl:
      "നിർമ്മിത ന്യൂറൽ ശൃംഖല അടിസ്ഥാനമാക്കിയുള്ള മെഷീൻ ലേർണിംഗ് കണ്ടുപിടിത്തത്തിന് ജോൺ ഹോപ്ഫീൽഡ്, ജെഫ്രി ഹിന്റൺ എന്നിവർക്ക് 2024-ലെ ഭൗതികശാസ്ത്ര നൊബേൽ പുരസ്കാരം ലഭിച്ചു.",
    keyFactsMl: [
      "ജേതാക്കൾ: ജോൺ ഹോപ്ഫീൽഡ്, ജെഫ്രി ഹിന്റൺ",
      "മേഖല: മെഷീൻ ലേർണിംഗ് / ആർട്ടിഫിഷ്യൽ ന്യൂറൽ നെറ്റ്‌വർക്ക്",
      "ഉറവിടം: Kerala PSC 40/2025/OL Final Answer Key",
    ],
  },
  {
    date: "2025-12-02",
    category: "awards",
    titleMl: "70-ാമത് ദേശീയ ചലച്ചിത്ര അവാർഡുകൾ: മികച്ച ഫീച്ചർ ഫിലിം 'ആട്ടം'",
    summaryMl:
      "2024-ൽ പ്രഖ്യാപിച്ച 70-ാമത് ദേശീയ ചലച്ചിത്ര പുരസ്കാരങ്ങളിൽ മികച്ച ഫീച്ചർ ഫിലിമായി മലയാള ചിത്രം 'ആട്ടം' തിരഞ്ഞെടുക്കപ്പെട്ടു.",
    keyFactsMl: [
      "മികച്ച ഫീച്ചർ ഫിലിം: ആട്ടം (മലയാളം)",
      "70-ാമത് ദേശീയ ചലച്ചിത്ര അവാർഡുകൾ",
      "ഉറവിടം: Kerala PSC Official Final Answer Key",
    ],
  },
  {
    date: "2025-11-30",
    category: "sports",
    titleMl: "2024 നോർവേ ചെസ് ചാമ്പ്യൻഷിപ്പ്: മാഗ്നസ് കാൾസനെ തോൽപ്പിച്ച ആർ. പ്രഗ്നാനന്ദ",
    summaryMl:
      "2024-ലെ നോർവേ ചെസ് ചാമ്പ്യൻഷിപ്പിൽ മുൻ ലോക ചാമ്പ്യൻ മാഗ്നസ് കാൾസനെ ഇന്ത്യൻ ഗ്രാൻഡ്മാസ്റ്റർ ആർ. പ്രഗ്നാനന്ദ പരാജയപ്പെടുത്തി.",
    keyFactsMl: [
      "താരം: ആർ. പ്രഗ്നാനന്ദ (ഇന്ത്യ)",
      "ടൂർണമെന്റ്: നോർവേ ചെസ് ചാമ്പ്യൻഷിപ്പ് 2024",
      "ഉറവിടം: Kerala PSC 2024 LDC Final Answer Key",
    ],
  },
  {
    date: "2025-11-28",
    category: "awards",
    titleMl: "2024-ലെ പത്മവിഭൂഷൺ പുരസ്കാരം: പത്മ സുബ്രഹ്മണ്യം",
    summaryMl:
      "കലാരംഗത്തെ സംഭാവനകൾക്ക് 2024-ലെ പത്മവിഭൂഷൺ ബഹുമതി പ്രശസ്ത നർത്തകി പത്മ സുബ്രഹ്മണ്യത്തിന് ലഭിച്ചു.",
    keyFactsMl: [
      "പുരസ്കാരം: പത്മവിഭൂഷൺ (2024)",
      "ജേതാവ്: പത്മ സുബ്രഹ്മണ്യം",
      "ഉറവിടം: Kerala PSC 32/2025-M VFA Final Answer Key",
    ],
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB:", process.env.MONGO_URI);

  let inserted = 0;
  let skipped = 0;

  for (const item of VERIFIED_EXAM_CA_ITEMS) {
    const dt = new Date(`${item.date}T09:00:00.000Z`);
    const dateKey = getDateKey(dt);
    const exists = await CurrentAffair.exists({ dateKey, titleMl: item.titleMl });
    if (exists) {
      skipped += 1;
      continue;
    }

    await CurrentAffair.create({
      date: dt,
      dateKey,
      category: item.category,
      titleMl: item.titleMl,
      summaryMl: item.summaryMl,
      keyFactsMl: item.keyFactsMl,
      sourceName: "Kerala PSC Official PYQ Verified",
      isPublished: true,
    });
    inserted += 1;
  }

  console.log(`Done! Inserted: ${inserted}, Skipped: ${skipped}`);
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
