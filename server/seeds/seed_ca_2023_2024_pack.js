import dotenv from "dotenv";
import mongoose from "mongoose";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { getDateKey } from "../utils/dateUtils.js";

dotenv.config();

/**
 * Verified 2023-2024 Awards, Sports Cups & Summits Pack so students have
 * complete 2023 -> 2024 -> 2025 -> 2026 year-wise revision in one place.
 */
const PACK_2023_2024_ITEMS = [
  // --- 2023 AWARDS ---
  {
    date: "2023-03-12",
    category: "awards",
    titleMl: "95-ാമത് ഓസ്കാർ പുരസ്കാരങ്ങൾ (2023): മികച്ച ചിത്രം 'Everything Everywhere All at Once'",
    summaryMl:
      "2023 മാർച്ച് 12-ന് നടന്ന 95-ാമത് അക്കാദമി അവാർഡുകളിൽ 'Everything Everywhere All at Once' മികച്ച ചിത്രമായി.",
    keyFactsMl: [
      "മികച്ച ചിത്രം: Everything Everywhere All at Once",
      "മികച്ച നടൻ: ബ്രണ്ടൻ ഫ്രേസർ (The Whale)",
      "മികച്ച നടി: മിഷേൽ യോ (Everything Everywhere All at Once)",
      "ഉറവിടം: Academy of Motion Picture Arts and Sciences (oscars.org)",
    ],
  },
  {
    date: "2023-10-06",
    category: "awards",
    titleMl: "2023 സമാധാനത്തിനുള്ള നൊബേൽ: നർഗീസ് മുഹമ്മദി (ഇറാൻ)",
    summaryMl:
      "ഇറാനിലെ സ്ത്രീകളുടെ അവകാശങ്ങൾക്കും സ്വാതന്ത്ര്യത്തിനും വേണ്ടിയുള്ള പോരാട്ടത്തിന് നർഗീസ് മുഹമ്മദിക്ക് 2023-ലെ സമാധാനത്തിനുള്ള നൊബേൽ ലഭിച്ചു.",
    keyFactsMl: [
      "ജേതാവ്: Narges Mohammadi (Iran)",
      "ഉറവിടം: Nobel Foundation (nobelprize.org)",
    ],
  },
  {
    date: "2023-10-05",
    category: "awards",
    titleMl: "2023 സാഹിത്യത്തിനുള്ള നൊബേൽ: ജോൺ ഫോസെ (നോർവേ)",
    summaryMl:
      "2023-ലെ സാഹിത്യത്തിനുള്ള നൊബേൽ പുരസ്കാരം നോർവീജിയൻ നാടകകൃത്തും എഴുത്തുകാരനുമായ ജോൺ ഫോസെ നേടി.",
    keyFactsMl: [
      "ജേതാവ്: Jon Fosse (Norway)",
      "ഉറവിടം: Nobel Foundation (nobelprize.org)",
    ],
  },

  // --- 2024 AWARDS ---
  {
    date: "2024-03-10",
    category: "awards",
    titleMl: "96-ാമത് ഓസ്കാർ പുരസ്കാരങ്ങൾ (2024): മികച്ച ചിത്രം 'Oppenheimer'",
    summaryMl:
      "2024 മാർച്ച് 10-ന് നടന്ന 96-ാമത് അക്കാദമി അവാർഡുകളിൽ ക്രിസ്റ്റഫർ നോളന്റെ 'Oppenheimer' മികച്ച ചിത്രമായി.",
    keyFactsMl: [
      "മികച്ച ചിത്രം: Oppenheimer",
      "മികച്ച നടൻ: കിലിയൻ മർഫി (Oppenheimer)",
      "മികച്ച നടി: എമ്മ സ്റ്റോൺ (Poor Things)",
      "ഉറവിടം: Academy of Motion Picture Arts and Sciences (oscars.org)",
    ],
  },
  {
    date: "2024-10-11",
    category: "awards",
    titleMl: "2024 സമാധാനത്തിനുള്ള നൊബേൽ: നിഹോൺ ഹിഡാങ്കിയോ (ജപ്പാൻ)",
    summaryMl:
      "ആണവായുധ വിമുക്ത ലോകത്തിനായുള്ള പ്രവർത്തനങ്ങൾക്ക് ഹിരോഷിമ, നാഗസാക്കി ദുരന്ത അതിജീവിതരുടെ സംഘടനയായ നിഹോൺ ഹിഡാങ്കിയോയ്ക്ക് 2024-ലെ സമാധാനത്തിനുള്ള നൊബേൽ ലഭിച്ചു.",
    keyFactsMl: [
      "ജേതാവ്: Nihon Hidankyo (Japan)",
      "ഉറവിടം: Nobel Foundation (nobelprize.org)",
    ],
  },
  {
    date: "2024-10-10",
    category: "awards",
    titleMl: "2024 സാഹിത്യത്തിനുള്ള നൊബേൽ: ഹാൻ കാങ് (ദക്ഷിണ കൊറിയ)",
    summaryMl:
      "2024-ലെ സാഹിത്യത്തിനുള്ള നൊബേൽ പുരസ്കാരം ദക്ഷിണ കൊറിയൻ എഴുത്തുകാരിയായ ഹാൻ കാങ് നേടി.",
    keyFactsMl: [
      "ജേതാവ്: Han Kang (South Korea)",
      "ഉറവിടം: Nobel Foundation (nobelprize.org)",
    ],
  },

  // --- 2023 & 2024 SPORTS & CUPS ---
  {
    date: "2023-11-19",
    category: "sports",
    titleMl: "2023 ഐസിസി ഏകദിന ലോകകപ്പ് ജേതാക്കൾ: ഓസ്ട്രേലിയ (റണ്ണർ-അപ്പ്: ഇന്ത്യ)",
    summaryMl:
      "ഇന്ത്യ ആതിഥേയത്വം വഹിച്ച 2023 ഐസിസി പുരുഷ ഏകദിന ലോകകപ്പ് ഫൈനലിൽ ഇന്ത്യയെ പരാജയപ്പെടുത്തി ഓസ്ട്രേലിയ ചാമ്പ്യന്മാരായി.",
    keyFactsMl: [
      "ജേതാക്കൾ: ഓസ്ട്രേലിയ",
      "റണ്ണർ-അപ്പ്: ഇന്ത്യ",
      "ആതിഥേയ രാജ്യം: ഇന്ത്യ",
    ],
  },
  {
    date: "2024-06-29",
    category: "sports",
    titleMl: "2024 ഐസിസി ടി20 ലോകകപ്പ് ജേതാക്കൾ: ഇന്ത്യ (റണ്ണർ-അപ്പ്: ദക്ഷിണാഫ്രിക്ക)",
    summaryMl:
      "അമേരിക്കയും വെസ്റ്റ് ഇൻഡീസും സംയുക്തമായി ആതിഥേയത്വം വഹിച്ച 2024 ഐസിസി ടി20 ലോകകപ്പ് ഫൈനലിൽ ദക്ഷിണാഫ്രിക്കയെ പരാജയപ്പെടുത്തി ഇന്ത്യ ചാമ്പ്യന്മാരായി.",
    keyFactsMl: [
      "ജേതാക്കൾ: ഇന്ത്യ",
      "റണ്ണർ-അപ്പ്: ദക്ഷിണാഫ്രിക്ക",
      "ആതിഥേയർ: അമേരിക്ക & വെസ്റ്റ് ഇൻഡീസ്",
    ],
  },
  {
    date: "2024-08-11",
    category: "sports",
    titleMl: "പാരീസ് ഒളിമ്പിക്സ് 2024: ഇന്ത്യയ്ക്ക് 6 മെഡലുകൾ (1 വെള്ളി, 5 വെങ്കലം)",
    summaryMl:
      "പാരീസ് ഒളിമ്പിക്സ് 2024-ൽ ഇന്ത്യ ആകെ 6 മെഡലുകൾ നേടി. ജാവലിൻ ത്രോയിൽ നീരജ് ചോപ്ര വെള്ളിയും, ഷൂട്ടിംഗിൽ മനു ഭാക്കർ ഇരട്ട വെങ്കലവും നേടി ചരിത്രം കുറിച്ചു.",
    keyFactsMl: [
      "വെള്ളി: നീരജ് ചോപ്ര (ജാവലിൻ ത്രോ — 89.45m)",
      "വെങ്കലം (2): മനു ഭാക്കർ (10m എയർ പിസ്റ്റൾ & മിക്സഡ് ടീം with സരബ്ജോത് സിംഗ്)",
      "മറ്റ് വെങ്കലങ്ങൾ: സ്വപ്നിൽ കുശാലെ (ഷൂട്ടിംഗ്), ഇന്ത്യൻ ഹോക്കി ടീം, അമൻ സെഹ്രാവത്ത് (ഗുസ്തി)",
    ],
  },

  // --- 2023 & 2024 SUMMITS ---
  {
    date: "2023-09-09",
    category: "international",
    titleMl: "G20 ഉച്ചകോടി (2023): ന്യൂഡൽഹി, ഇന്ത്യ",
    summaryMl:
      "2023-ലെ G20 ഉച്ചകോടി ഇന്ത്യയിലെ ന്യൂഡൽഹിയിലുള്ള ഭാരത് മണ്ഡപത്തിൽ നടന്നു.",
    keyFactsMl: [
      "വേദി: ന്യൂഡൽഹി, ഇന്ത്യ (ഭാരത് മണ്ഡപം)",
      "വർഷം: 2023",
    ],
  },
  {
    date: "2023-11-30",
    category: "international",
    titleMl: "COP28 കാലാവസ്ഥാ ഉച്ചകോടി (2023): ദുബായ്, യുഎഇ",
    summaryMl:
      "2023-ലെ ഐക്യരാഷ്ട്രസഭയുടെ COP28 കാലാവസ്ഥാ ഉച്ചകോടി യുഎഇയിലെ ദുബായിൽ (Expo City) നടന്നു.",
    keyFactsMl: [
      "വേദി: ദുബായ്, യുഎഇ",
      "വർഷം: 2023",
    ],
  },
  {
    date: "2024-11-18",
    category: "international",
    titleMl: "G20 ഉച്ചകോടി (2024): റിയോ ഡി ജനീറോ, ബ്രസീൽ",
    summaryMl:
      "2024-ലെ G20 ഉച്ചകോടി ബ്രസീലിലെ റിയോ ഡി ജനീറോയിൽ നടന്നു.",
    keyFactsMl: [
      "വേദി: റിയോ ഡി ജനീറോ, ബ്രസീൽ",
      "വർഷം: 2024",
    ],
  },
  {
    date: "2024-11-11",
    category: "international",
    titleMl: "COP29 കാലാവസ്ഥാ ഉച്ചകോടി (2024): ബാക്കു, അസർബൈജാൻ",
    summaryMl:
      "2024-ലെ ഐക്യരാഷ്ട്രസഭയുടെ COP29 കാലാവസ്ഥാ ഉച്ചകോടി അസർബൈജാനിലെ ബാക്കുവിൽ നടന്നു.",
    keyFactsMl: [
      "വേദി: ബാക്കു, അസർബൈജാൻ",
      "വർഷം: 2024",
    ],
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB:", process.env.MONGO_URI);

  let inserted = 0;
  let skipped = 0;

  for (const item of PACK_2023_2024_ITEMS) {
    const dt = new Date(`${item.date}T09:00:00.000Z`);
    const dateKey = getDateKey(dt);
    const exists = await CurrentAffair.exists({ titleMl: item.titleMl });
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
      sourceName: "Verified Exam CA Pack 2023-2024",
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
