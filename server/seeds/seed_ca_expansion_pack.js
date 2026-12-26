import dotenv from "dotenv";
import mongoose from "mongoose";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { getDateKey } from "../utils/dateUtils.js";

dotenv.config();

/**
 * Verified 2023-2026 Current Affairs Expansion Pack:
 * - Tennis Grand Slams (2025 & 2026 Men's Singles)
 * - ISRO & Space Missions (2023-2026)
 * - Important Days & Themes (2025-2026)
 * - Global Indices & India Ranks (2025-2026)
 */
const EXPANSION_CA_ITEMS = [
  // --- TENNIS GRAND SLAMS 2025 ---
  {
    date: "2025-01-26",
    category: "sports",
    titleMl: "ഓസ്ട്രേലിയൻ ഓപ്പൺ 2025 (പുരുഷ സിംഗിൾസ്): യാനിക് സിന്നർ",
    summaryMl:
      "2025 ഓസ്ട്രേലിയൻ ഓപ്പൺ പുരുഷ സിംഗിൾസ് ഫൈനലിൽ അലക്സാണ്ടർ സ്വെരെവിനെ പരാജയപ്പെടുത്തി യാനിക് സിന്നർ കിരീടം നേടി.",
    keyFactsMl: [
      "ജേതാവ്: Jannik Sinner",
      "റണ്ണർ-അപ്പ്: Alexander Zverev",
      "വർഷം: 2025",
    ],
  },
  {
    date: "2025-06-08",
    category: "sports",
    titleMl: "ഫ്രഞ്ച് ഓപ്പൺ 2025 (പുരുഷ സിംഗിൾസ്): കാർലോസ് അൽകാരസ്",
    summaryMl:
      "2025 ഫ്രഞ്ച് ഓപ്പൺ പുരുഷ സിംഗിൾസ് ഫൈനലിൽ യാനിക് സിന്നറെ പരാജയപ്പെടുത്തി കാർലോസ് അൽകാരസ് ചാമ്പ്യനായി.",
    keyFactsMl: [
      "ജേതാവ്: Carlos Alcaraz",
      "റണ്ണർ-അപ്പ്: Jannik Sinner",
      "വർഷം: 2025",
    ],
  },
  {
    date: "2025-07-13",
    category: "sports",
    titleMl: "വിംബിൾഡൺ 2025 (പുരുഷ സിംഗിൾസ്): യാനിക് സിന്നർ",
    summaryMl:
      "2025 വിംബിൾഡൺ പുരുഷ സിംഗിൾസ് ഫൈനലിൽ കാർലോസ് അൽകാരസിനെ പരാജയപ്പെടുത്തി യാനിക് സിന്നർ കിരീടം നേടി.",
    keyFactsMl: [
      "ജേതാവ്: Jannik Sinner",
      "റണ്ണർ-അപ്പ്: Carlos Alcaraz",
      "വർഷം: 2025",
    ],
  },
  {
    date: "2025-09-07",
    category: "sports",
    titleMl: "യുഎസ് ഓപ്പൺ 2025 (പുരുഷ സിംഗിൾസ്): കാർലോസ് അൽകാരസ്",
    summaryMl:
      "2025 യുഎസ് ഓപ്പൺ പുരുഷ സിംഗിൾസ് ഫൈനലിൽ യാനിക് സിന്നറെ പരാജയപ്പെടുത്തി കാർലോസ് അൽകാരസ് കിരീടം നേടി.",
    keyFactsMl: [
      "ജേതാവ്: Carlos Alcaraz",
      "റണ്ണർ-അപ്പ്: Jannik Sinner",
      "വർഷം: 2025",
    ],
  },

  // --- TENNIS GRAND SLAMS 2026 ---
  {
    date: "2026-01-25",
    category: "sports",
    titleMl: "ഓസ്ട്രേലിയൻ ഓപ്പൺ 2026 (പുരുഷ സിംഗിൾസ്): കാർലോസ് അൽകാരസ്",
    summaryMl:
      "2026 ഓസ്ട്രേലിയൻ ഓപ്പൺ പുരുഷ സിംഗിൾസ് ഫൈനലിൽ നൊവാക് ജോക്കോവിച്ചിനെ പരാജയപ്പെടുത്തി കാർലോസ് അൽകാരസ് ചാമ്പ്യനായി.",
    keyFactsMl: [
      "ജേതാവ്: Carlos Alcaraz",
      "റണ്ണർ-അപ്പ്: Novak Djokovic",
      "വർഷം: 2026",
    ],
  },
  {
    date: "2026-06-07",
    category: "sports",
    titleMl: "ഫ്രഞ്ച് ഓപ്പൺ 2026 (പുരുഷ സിംഗിൾസ്): അലക്സാണ്ടർ സ്വെരെവ്",
    summaryMl:
      "2026 ഫ്രഞ്ച് ഓപ്പൺ പുരുഷ സിംഗിൾസ് ഫൈനലിൽ ഫ്ലാവിയോ കൊബോളിയെ പരാജയപ്പെടുത്തി അലക്സാണ്ടർ സ്വെരെവ് ചാമ്പ്യനായി.",
    keyFactsMl: [
      "ജേതാവ്: Alexander Zverev",
      "റണ്ണർ-അപ്പ്: Flavio Cobolli",
      "വർഷം: 2026",
    ],
  },
  {
    date: "2026-07-12",
    category: "sports",
    titleMl: "വിംബിൾഡൺ 2026 (പുരുഷ സിംഗിൾസ്): യാനിക് സിന്നർ",
    summaryMl:
      "2026 വിംബിൾഡൺ പുരുഷ സിംഗിൾസ് ഫൈനലിൽ അലക്സാണ്ടർ സ്വെരെവിനെ പരാജയപ്പെടുത്തി യാനിക് സിന്നർ കിരീടം നിലനിർത്തി.",
    keyFactsMl: [
      "ജേതാവ്: Jannik Sinner",
      "റണ്ണർ-അപ്പ്: Alexander Zverev",
      "വർഷം: 2026",
    ],
  },
  {
    date: "2026-09-13",
    category: "sports",
    titleMl: "യുഎസ് ഓപ്പൺ 2026 (പുരുഷ സിംഗിൾസ്): അലക്സാണ്ടർ സ്വെരെവ്",
    summaryMl:
      "2026 യുഎസ് ഓപ്പൺ പുരുഷ സിംഗിൾസ് ഫൈനലിൽ ബെൻ ഷെൽട്ടനെ പരാജയപ്പെടുത്തി അലക്സാണ്ടർ സ്വെരെവ് കിരീടം നേടി.",
    keyFactsMl: [
      "ജേതാവ്: Alexander Zverev",
      "റണ്ണർ-അപ്പ്: Ben Shelton",
      "വർഷം: 2026",
    ],
  },

  // --- ISRO & SPACE MISSIONS (2023-2026) ---
  {
    date: "2023-08-23",
    category: "science",
    titleMl: "ചന്ദ്രയാൻ-3 (2023): ചന്ദ്രന്റെ ദക്ഷിണധ്രുവത്തിൽ ഇറങ്ങിയ ആദ്യ രാജ്യം ഇന്ത്യ",
    summaryMl:
      "2023 ഓഗസ്റ്റ് 23-ന് വിക്രം ലാൻഡറും പ്രഗ്യാൻ റോവറും ചന്ദ്രന്റെ ദക്ഷിണധ്രുവത്തിന് സമീപം വിജയകരമായി സോഫ്റ്റ്-ലാൻഡ് ചെയ്തു.",
    keyFactsMl: [
      "വിക്ഷേപണം: 2023 ജൂലൈ 14",
      "ലാൻഡിംഗ്: 2023 ഓഗസ്റ്റ് 23 (ദേശീയ ബഹിരാകാശ ദിനം)",
      "ലാൻഡർ: വിക്രം | റോവർ: പ്രഗ്യാൻ",
      "ഉറവിടം: isro.gov.in",
    ],
  },
  {
    date: "2023-09-02",
    category: "science",
    titleMl: "ആദിത്യ-L1 (2023): ഇന്ത്യയുടെ ആദ്യ സൗര നിരീക്ഷണ ദൗത്യം",
    summaryMl:
      "സൂര്യനെ പഠിക്കുന്നതിനായുള്ള ഇന്ത്യയുടെ ആദ്യ ബഹിരാകാശ നിരീക്ഷണാലയമായ ആദിത്യ-L1 2023 സെപ്റ്റംബർ 2-ന് വിക്ഷേപിച്ചു (ലഗ്രാഞ്ച് പോയിന്റ് L1-ൽ 2024 ജനുവരിയിൽ എത്തി).",
    keyFactsMl: [
      "വിക്ഷേപണം: 2023 സെപ്റ്റംബർ 2",
      "ഭ്രമണപഥം: L1 (ഭൂമിയിൽ നിന്ന് ~15 ലക്ഷം കി.മീ.)",
      "ഉറവിടം: isro.gov.in",
    ],
  },
  {
    date: "2024-01-01",
    category: "science",
    titleMl: "XPoSat (2024): ഇന്ത്യയുടെ ആദ്യ എക്സ്-റേ പോളാരിമെട്രി ഉപഗ്രഹം",
    summaryMl:
      "തമോദ്വാരങ്ങൾ, ന്യൂട്രോൺ നക്ഷത്രങ്ങൾ തുടങ്ങിയ ബഹിരാകാശ പ്രതിഭാസങ്ങളെ പഠിക്കാനായി 2024 ജനുവരി 1-ന് ISRO വിക്ഷേപിച്ച ഉപഗ്രഹമാണ് XPoSat.",
    keyFactsMl: [
      "വിക്ഷേപണം: 2024 ജനുവരി 1",
      "ഉദ്ദേശ്യം: X-ray Polarimetry",
      "ഉറവിടം: isro.gov.in",
    ],
  },
  {
    date: "2024-12-30",
    category: "science",
    titleMl: "SpaDeX / PSLV-C60 (2024-25): ബഹിരാകാശ ഡോക്കിംഗ് നേടിയ നാലാമത്തെ രാജ്യം ഇന്ത്യ",
    summaryMl:
      "PSLV-C60 വഴി 2024 ഡിസംബർ 30-ന് വിക്ഷേപിച്ച SpaDeX ഇരട്ട ഉപഗ്രഹങ്ങൾ 2025 ജനുവരിയിൽ ബഹിരാകാശത്ത് വിജയകരമായി ഡോക്ക് ചെയ്തു.",
    keyFactsMl: [
      "റോക്കറ്റ്: PSLV-C60 (2024 ഡിസംബർ 30)",
      "ഉപഗ്രഹങ്ങൾ: Chaser & Target",
      "ബഹിരാകാശ ഡോക്കിംഗ് നേടിയ നാലാമത്തെ രാജ്യം ഇന്ത്യ",
      "ഉറവിടം: isro.gov.in",
    ],
  },
  {
    date: "2025-06-25",
    category: "science",
    titleMl: "ആക്സിയം-4 ദൗത്യം (2025): ISS-ലെത്തിയ ഇന്ത്യൻ ഗഗനയാത്രികൻ ശുഭാംശു ശുക്ല",
    summaryMl:
      "NASA-Axiom Space സംയുക്ത ദൗത്യമായ ആക്സിയം-4-ന്റെ പൈലറ്റായി ഇന്ത്യൻ വ്യോമസേനാ ഗ്രൂപ്പ് ക്യാപ്റ്റൻ ശുഭാംശു ശുക്ല 2025 ജൂൺ 25-ന് ISS-ലേക്ക് യാത്ര തിരിച്ചു.",
    keyFactsMl: [
      "ബഹിരാകാശ സഞ്ചാരി: ശുഭാംശു ശുക്ല (Mission Pilot)",
      "കാലയളവ്: ജൂൺ 25 – ജൂലൈ 15, 2025 (~18 ദിവസം ISS-ൽ)",
      "40 വർഷത്തിന് ശേഷം ബഹിരാകാശത്തെത്തിയ ആദ്യ ഇന്ത്യൻ പൗരൻ",
    ],
  },
  {
    date: "2025-07-30",
    category: "science",
    titleMl: "NISAR / GSLV-F16 (2025): ലോകത്തിലെ ആദ്യ ഡ്യുവൽ-ഫ്രീക്വൻസി റഡാർ ഉപഗ്രഹം",
    summaryMl:
      "NASA-യും ISRO-യും സംയുക്തമായി നിർമ്മിച്ച NISAR ഉപഗ്രഹം 2025 ജൂലൈ 30-ന് GSLV-F16 വഴി വിക്ഷേപിച്ചു.",
    keyFactsMl: [
      "വിക്ഷേപണം: 2025 ജൂലൈ 30 (GSLV-F16)",
      "സാങ്കേതികവിദ്യ: NASA L-band & ISRO S-band റഡാർ",
      "ഉറവിടം: isro.gov.in / pib.gov.in",
    ],
  },
  {
    date: "2026-09-15",
    category: "science",
    titleMl: "EOS-05 / GISAT-1A (2026): GSLV-F17 ഭൗമനിരീക്ഷണ ദൗത്യം",
    summaryMl:
      "ഇന്ത്യൻ ഉപഭൂഖണ്ഡത്തിന്റെ തുടർച്ചയായ കാലാവസ്ഥാ-ദുരന്ത നിരീക്ഷണത്തിനായി 2026 സെപ്റ്റംബറിൽ ISRO EOS-05 (GISAT-1A) വിക്ഷേപിച്ചു.",
    keyFactsMl: [
      "റോക്കറ്റ്: GSLV-F17",
      "ഉദ്ദേശ്യം: കാലാവസ്ഥാ & ദുരന്ത നിരീക്ഷണം",
    ],
  },
  {
    date: "2026-10-20",
    category: "science",
    titleMl: "NVS-03 / GSLV-F18 (2026): NavIC നാവിഗേഷൻ ഉപഗ്രഹം",
    summaryMl:
      "സ്വദേശി റൂബിഡിയം ആറ്റോമിക് ക്ലോക്കും സിവിലിയൻ L1 ബാൻഡും അടങ്ങിയ NVS-03 ഉപഗ്രഹം 2026 ഒക്ടോബറിൽ GSLV-F18 വഴി വിക്ഷേപിച്ചു.",
    keyFactsMl: [
      "റോക്കറ്റ്: GSLV-F18",
      "സവിശേഷത: സ്വദേശി റൂബിഡിയം ക്ലോക്ക്, L1 ബാൻഡ്",
    ],
  },

  // --- IMPORTANT DAYS & THEMES (2025-2026) ---
  {
    date: "2025-06-05",
    category: "days",
    titleMl: "ലോക പരിസ്ഥിതി ദിനം 2025 (ജൂൺ 5): പ്രമേയം & ആതിഥേയർ",
    summaryMl:
      "2025 ജൂൺ 5-ലെ ലോക പരിസ്ഥിതി ദിനത്തിന്റെ ആതിഥേയ രാജ്യം ദക്ഷിണ കൊറിയ ആയിരുന്നു. പ്രമേയം: 'Putting an End to Plastic Pollution'.",
    keyFactsMl: [
      "തീയതി: ജൂൺ 5, 2025",
      "ആതിഥേയ രാജ്യം: ദക്ഷിണ കൊറിയ (Republic of Korea)",
      "പ്രമേയം: Putting an End to Plastic Pollution (#BeatPlasticPollution)",
    ],
  },
  {
    date: "2026-06-05",
    category: "days",
    titleMl: "ലോക പരിസ്ഥിതി ദിനം 2026 (ജൂൺ 5): പ്രമേയം & ആതിഥേയർ",
    summaryMl:
      "2026 ജൂൺ 5-ലെ ലോക പരിസ്ഥിതി ദിനത്തിന് അസർബൈജാനിലെ ബാക്കു ആതിഥേയത്വം വഹിച്ചു. പ്രമേയം: 'Inspired by Nature. For Climate. For Our Future'.",
    keyFactsMl: [
      "തീയതി: ജൂൺ 5, 2026",
      "ആതിഥേയ നഗരം: ബാക്കു, അസർബൈജാൻ",
      "പ്രമേയം: Inspired by Nature. For Climate. For Our Future",
    ],
  },
  {
    date: "2025-06-21",
    category: "days",
    titleMl: "അന്താരാഷ്ട്ര യോഗാ ദിനം 2025 (ജൂൺ 21): 'Yoga for One Earth, One Health'",
    summaryMl:
      "2025 ജൂൺ 21-ന് ആചരിച്ച അന്താരാഷ്ട്ര യോഗാ ദിനത്തിന്റെ പ്രമേയം 'Yoga for One Earth, One Health' എന്നതായിരുന്നു.",
    keyFactsMl: [
      "തീയതി: ജൂൺ 21, 2025",
      "പ്രമേയം: Yoga for One Earth, One Health",
    ],
  },
  {
    date: "2026-06-21",
    category: "days",
    titleMl: "അന്താരാഷ്ട്ര യോഗാ ദിനം 2026 (ജൂൺ 21): 'Yoga for Healthy Ageing'",
    summaryMl:
      "2026 ജൂൺ 21-ലെ അന്താരാഷ്ട്ര യോഗാ ദിനത്തിന്റെ പ്രമേയം 'Yoga for Healthy Ageing' എന്നതാണ്.",
    keyFactsMl: [
      "തീയതി: ജൂൺ 21, 2026",
      "പ്രമേയം: Yoga for Healthy Ageing",
      "ഉറവിടം: United Nations (un.org)",
    ],
  },

  // --- GLOBAL INDICES & INDIA RANKS (2025-2026) ---
  {
    date: "2025-03-20",
    category: "international",
    titleMl: "ലോക സന്തോഷ സൂചിക (World Happiness Report 2025): ഇന്ത്യ 118-ാം റാങ്ക്",
    summaryMl:
      "2025-ലെ ലോക സന്തോഷ സൂചികയിൽ 147 രാജ്യങ്ങളിൽ ഇന്ത്യ 118-ാം സ്ഥാനത്താണ്.",
    keyFactsMl: [
      "ഇന്ത്യൻ റാങ്ക് (2025): 118 / 147",
      "ഉറവിടം: Testbook / WHR 2025",
    ],
  },
  {
    date: "2026-03-20",
    category: "international",
    titleMl: "ലോക സന്തോഷ സൂചിക (World Happiness Report 2026): ഇന്ത്യ 116-ാം റാങ്ക്",
    summaryMl:
      "2026-ലെ ലോക സന്തോഷ സൂചികയിൽ 147 രാജ്യങ്ങളിൽ ഇന്ത്യ 116-ാം സ്ഥാനത്തേക്ക് മെച്ചപ്പെട്ടു.",
    keyFactsMl: [
      "ഇന്ത്യൻ റാങ്ക് (2026): 116 / 147",
      "ഉറവിടം: Drishti IAS / WHR 2026",
    ],
  },
  {
    date: "2025-05-06",
    category: "international",
    titleMl: "മാനവ വികസന സൂചിക (HDI 2025): ഇന്ത്യ 127-ാം റാങ്ക് (High Human Development)",
    summaryMl:
      "UNDP-യുടെ 2025 മാനവ വികസന സൂചികയിൽ (HDI) 0.700 മൂല്യത്തോടെ 193 രാജ്യങ്ങളിൽ ഇന്ത്യ 127-ാം റാങ്ക് നേടി 'High Human Development' വിഭാഗത്തിലേക്ക് പ്രവേശിച്ചു.",
    keyFactsMl: [
      "ഇന്ത്യൻ റാങ്ക് (2025): 127 / 193",
      "HDI മൂല്യം: 0.700",
      "ഉറവിടം: UNDP / PIB",
    ],
  },
  {
    date: "2025-05-03",
    category: "international",
    titleMl: "ലോക പത്രസ്വാതന്ത്ര്യ സൂചിക (2025): ഇന്ത്യ 151-ാം റാങ്ക്",
    summaryMl:
      "2025-ലെ ലോക പത്രസ്വാതന്ത്ര്യ സൂചികയിൽ 180 രാജ്യങ്ങളിൽ ഇന്ത്യ 151-ാം സ്ഥാനത്താണ് (2024-ൽ 159).",
    keyFactsMl: [
      "ഇന്ത്യൻ റാങ്ക് (2025): 151 / 180",
      "2024-ലെ റാങ്ക്: 159",
    ],
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB:", process.env.MONGO_URI);

  let inserted = 0;
  let skipped = 0;

  for (const item of EXPANSION_CA_ITEMS) {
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
      sourceName: "Verified Exam CA Pack 2023-2026",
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
