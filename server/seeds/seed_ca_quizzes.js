import dotenv from "dotenv";
import mongoose from "mongoose";
import { CurrentAffair } from "../models/CurrentAffair.js";

dotenv.config();

/**
 * 30 verified Malayalam MCQs attached directly to existing 2023-2026
 * CurrentAffair entries so students get instant Practice Quiz mode inside /current-affairs.
 */
const CA_QUIZZES = [
  // --- AWARDS ---
  {
    match: "2026 ഫിഫ ലോകകപ്പ്",
    questionMl: "2026 ഫിഫ ലോകകപ്പ് ഫൈനലിൽ അർജന്റീനയെ പരാജയപ്പെടുത്തി ജേതാക്കളായ രാജ്യമേത്?",
    options: ["ഫ്രാൻസ്", "സ്പെയിൻ", "ബ്രസീൽ", "ജർമ്മനി"],
    correctOptionIndex: 1,
    explanationMl: "2026 ജൂലൈ 19-ന് മെറ്റ്‌ലൈഫ് സ്റ്റേഡിയത്തിൽ അർജന്റീനയെ 1-0ന് തോൽപ്പിച്ച് സ്പെയിൻ രണ്ടാം ലോകകപ്പ് നേടി.",
  },
  {
    match: "98-ാമത് ഓസ്കാർ",
    questionMl: "98-ാമത് ഓസ്കാർ പുരസ്കാരങ്ങളിൽ (2026) മികച്ച ചിത്രമായി തിരഞ്ഞെടുക്കപ്പെട്ടത് ഏത്?",
    options: ["Anora", "One Battle After Another", "Sinners", "Hamnet"],
    correctOptionIndex: 1,
    explanationMl: "മികച്ച ചിത്രം: One Battle After Another | നടൻ: മൈക്കിൾ ബി. ജോർദാൻ | നടി: ജെസ്സി ബക്ക്ലി.",
  },
  {
    match: "97-ാമത് ഓസ്കാർ",
    questionMl: "97-ാമത് ഓസ്കാർ പുരസ്കാരങ്ങളിൽ (2025) മികച്ച ചിത്രം ഏതായിരുന്നു?",
    options: ["Oppenheimer", "The Brutalist", "Anora", "Emilia Pérez"],
    correctOptionIndex: 2,
    explanationMl: "2025 മാർച്ച് 2-ന് നടന്ന 97-ാമത് ഓസ്കാറിൽ Anora മികച്ച ചിത്രമായി.",
  },
  {
    match: "96-ാമത് ഓസ്കാർ",
    questionMl: "96-ാമത് ഓസ്കാർ പുരസ്കാരങ്ങളിൽ (2024) മികച്ച ചിത്രമായി തിരഞ്ഞെടുക്കപ്പെട്ടത്?",
    options: ["Oppenheimer", "Poor Things", "Barbie", "Killers of the Flower Moon"],
    correctOptionIndex: 0,
    explanationMl: "ക്രിസ്റ്റഫർ നോളന്റെ Oppenheimer 2024-ലെ മികച്ച ചിത്രത്തിനുള്ള ഓസ്കാർ നേടി.",
  },
  {
    match: "95-ാമത് ഓസ്കാർ",
    questionMl: "95-ാമത് ഓസ്കാർ പുരസ്കാരങ്ങളിൽ (2023) മികച്ച ചിത്രം ഏത്?",
    options: ["The Whale", "Everything Everywhere All at Once", "Top Gun: Maverick", "All Quiet on the Western Front"],
    correctOptionIndex: 1,
    explanationMl: "Everything Everywhere All at Once 2023-ൽ മികച്ച ചിത്രമായി.",
  },
  {
    match: "2026 സമാധാനത്തിനുള്ള നൊബേൽ",
    questionMl: "2026-ലെ സമാധാനത്തിനുള്ള നൊബേൽ പുരസ്കാര ജേതാവ് ആര്?",
    options: ["നവി പിള്ളൈ", "മരിയ കൊറീന മച്ചാഡോ", "നർഗീസ് മുഹമ്മദി", "നിഹോൺ ഹിഡാങ്കിയോ"],
    correctOptionIndex: 0,
    explanationMl: "ദക്ഷിണാഫ്രിക്കയിൽ നിന്നുള്ള നവി പിള്ളൈയ്ക്കാണ് 2026-ലെ സമാധാന നൊബേൽ ലഭിച്ചത്.",
  },
  {
    match: "2025 സമാധാനത്തിനുള്ള നൊബേൽ",
    questionMl: "2025-ലെ സമാധാനത്തിനുള്ള നൊബേൽ പുരസ്കാരം നേടിയ വെനസ്വേലൻ നേതാവ്?",
    options: ["നർഗീസ് മുഹമ്മദി", "നവി പിള്ളൈ", "മരിയ കൊറീന മച്ചാഡോ", "ആൻ കാർസൺ"],
    correctOptionIndex: 2,
    explanationMl: "ജനാധിപത്യ അവകാശങ്ങൾക്കായുള്ള പോരാട്ടത്തിന് മരിയ കൊറീന മച്ചാഡോയ്ക്ക് 2025 സമാധാന നൊബേൽ ലഭിച്ചു.",
  },
  {
    match: "2026 സാഹിത്യത്തിനുള്ള നൊബേൽ",
    questionMl: "2026-ലെ സാഹിത്യത്തിനുള്ള നൊബേൽ പുരസ്കാരം നേടിയ കനേഡിയൻ എഴുത്തുകാരി?",
    options: ["ഹാൻ കാങ്", "ആൻ കാർസൺ", "ലാസ്‌ലോ ക്രാസ്നാഹോർക്കായ്", "ജോൺ ഫോസെ"],
    correctOptionIndex: 1,
    explanationMl: "കനേഡിയൻ കവയിത്രിയായ ആൻ കാർസൺ 2026-ലെ സാഹിത്യ നൊബേൽ നേടി.",
  },
  {
    match: "2025 പത്മവിഭൂഷൺ",
    questionMl: "2025-ൽ മരണാനന്തരമായി പത്മവിഭൂഷൺ ലഭിച്ച മലയാള സാഹിത്യകാരൻ?",
    options: ["തകഴി", "എം. ടി. വാസുദേവൻ നായർ", "ഒ. എൻ. വി. കുറുപ്പ്", "അക്കിത്തം"],
    correctOptionIndex: 1,
    explanationMl: "എം. ടി. വാസുദേവൻ നായർക്ക് 2025-ൽ സാഹിത്യ & വിദ്യാഭ്യാസ മേഖലയിൽ പത്മവിഭൂഷൺ സമ്മാനിച്ചു.",
  },
  {
    match: "2026 പത്മവിഭൂഷൺ",
    questionMl: "താഴെ പറയുന്നവരിൽ 2026-ൽ പത്മവിഭൂഷൺ ലഭിച്ച കേരളീയർ ആരെല്ലാം?",
    options: [
      "വി. എസ്. അച്യുതാനന്ദൻ, കെ. ടി. തോമസ്, പി. നാരായണൻ",
      "എം. ടി. വാസുദേവൻ നായർ മാത്രം",
      "മോഹൻലാൽ, മമ്മൂട്ടി",
      "സത്യൻ അന്തിക്കാട്, അടൂർ ഗോപാലകൃഷ്ണൻ",
    ],
    correctOptionIndex: 0,
    explanationMl: "വി. എസ്. അച്യുതാനന്ദൻ (മരണാനന്തരം), ജസ്റ്റിസ് കെ. ടി. തോമസ്, പി. നാരായണൻ എന്നിവരാണ് 2026-ലെ കേരളത്തിലെ പത്മവിഭൂഷൺ ജേതാക്കൾ.",
  },
  {
    match: "2025 എഴുത്തച്ഛൻ പുരസ്കാരം",
    questionMl: "2025-ലെ എഴുത്തച്ഛൻ പുരസ്കാരത്തിന് അർഹനായത് ആര്?",
    options: ["എൻ. എസ്. മാധവൻ", "കെ. ജി. ശങ്കരപ്പിള്ള", "ഇ. സന്തോഷ് കുമാർ", "സക്കറിയ"],
    correctOptionIndex: 1,
    explanationMl: "2025 എഴുത്തച്ഛൻ പുരസ്കാരം: കെ. ജി. ശങ്കരപ്പിള്ള (2024: എൻ. എസ്. മാധവൻ).",
  },
  {
    match: "2025 വയലാർ അവാർഡ്",
    questionMl: "2025-ലെ വയലാർ അവാർഡ് നേടിയ കൃതി 'തപോമയിയുടെ അച്ഛൻ' രചിച്ചതാര്?",
    options: ["ഇ. സന്തോഷ് കുമാർ", "ബെന്യാമിൻ", "കെ. ആർ. മീര", "ടി. ഡി. രാമകൃഷ്ണൻ"],
    correctOptionIndex: 0,
    explanationMl: "ഇ. സന്തോഷ് കുമാറിന്റെ 'തപോമയിയുടെ അച്ഛൻ' എന്ന നോവലിനാണ് 2025 വയലാർ അവാർഡ് ലഭിച്ചത്.",
  },
  {
    match: "60-ാമത് ജ്ഞാനപീഠ",
    questionMl: "60-ാമത് ജ്ഞാനപീഠ പുരസ്കാരം (2025) നേടിയ പ്രശസ്ത തമിഴ് കവി?",
    options: ["ആർ. വൈരമുത്തു", "എസ്. ജയമോഹൻ", "പെരുമാൾ മുരുകൻ", "ഇളയരാജ"],
    correctOptionIndex: 0,
    explanationMl: "പ്രശസ്ത തമിഴ് കവി ആർ. വൈരമുത്തുവിനാണ് 60-ാമത് ജ്ഞാനപീഠ പുരസ്കാരം ലഭിച്ചത്.",
  },
  {
    match: "55-ാമത് കേരള സംസ്ഥാന ചലച്ചിത്ര",
    questionMl: "55-ാമത് കേരള സംസ്ഥാന ചലച്ചിത്ര അവാർഡുകളിൽ മികച്ച ചിത്രമായി തിരഞ്ഞെടുക്കപ്പെട്ടത്?",
    options: ["ആടുജീവിതം", "മഞ്ഞുമ്മൽ ബോയ്സ്", "ഭ്രമയുഗം", "കാതൽ"],
    correctOptionIndex: 1,
    explanationMl: "മികച്ച ചിത്രം: മഞ്ഞുമ്മൽ ബോയ്സ് | മികച്ച നടൻ: മമ്മൂട്ടി (ഭ്രമയുഗം) | മികച്ച നടി: ഷംല ഹംസ.",
  },
  {
    match: "ദാദാസാഹിബ് ഫാൽക്കെ",
    questionMl: "71-ാമത് ദേശീയ ചലച്ചിത്ര പുരസ്കാര വേദിയിൽ ദാദാസാഹിബ് ഫാൽക്കെ അവാർഡ് നേടിയ മലയാളി താരം?",
    options: ["മമ്മൂട്ടി", "മോഹൻലാൽ", "സുരേഷ് ഗോപി", "അടൂർ ഗോപാലകൃഷ്ണൻ"],
    correctOptionIndex: 1,
    explanationMl: "ഇന്ത്യൻ സിനിമയിലെ പരമോന്നത ബഹുമതിയായ ദാദാസാഹിബ് ഫാൽക്കെ അവാർഡ് മോഹൻലാലിന് ലഭിച്ചു.",
  },

  // --- SPORTS & CUPS ---
  {
    match: "2026 ഐസിസി ടി20 ലോകകപ്പ്",
    questionMl: "2026 ഐസിസി പുരുഷ ടി20 ലോകകപ്പ് ഫൈനലിൽ ഇന്ത്യ പരാജയപ്പെടുത്തിയ ടീം ഏത്?",
    options: ["ഓസ്ട്രേലിയ", "ദക്ഷിണാഫ്രിക്ക", "ന്യൂസിലൻഡ്", "ഇംഗ്ലണ്ട്"],
    correctOptionIndex: 2,
    explanationMl: "2026 ടി20 ലോകകപ്പ് ഫൈനലിൽ ന്യൂസിലൻഡിനെ 96 റൺസിന് തോൽപ്പിച്ച് ഇന്ത്യ മൂന്നാം കിരീടം നേടി.",
  },
  {
    match: "2025 ഐസിസി ചാമ്പ്യൻസ് ട്രോഫി",
    questionMl: "2025 ഐസിസി ചാമ്പ്യൻസ് ട്രോഫി ജേതാക്കൾ ആര്?",
    options: ["ന്യൂസിലൻഡ്", "ഓസ്ട്രേലിയ", "ഇന്ത്യ", "പാകിസ്ഥാൻ"],
    correctOptionIndex: 2,
    explanationMl: "ഫൈനലിൽ ന്യൂസിലൻഡിനെ 4 വിക്കറ്റിന് തോൽപ്പിച്ച് ഇന്ത്യ ചാമ്പ്യന്മാരായി.",
  },
  {
    match: "2023 ഐസിസി ഏകദിന ലോകകപ്പ്",
    questionMl: "2023 ഐസിസി ഏകദിന ലോകകപ്പ് ജേതാക്കൾ ഏത് രാജ്യം?",
    options: ["ഇന്ത്യ", "ഓസ്ട്രേലിയ", "ഇംഗ്ലണ്ട്", "ദക്ഷിണാഫ്രിക്ക"],
    correctOptionIndex: 1,
    explanationMl: "ഇന്ത്യയിൽ നടന്ന 2023 ODI ലോകകപ്പിൽ ഇന്ത്യയെ തോൽപ്പിച്ച് ഓസ്ട്രേലിയ ചാമ്പ്യന്മാരായി.",
  },
  {
    match: "പാരീസ് ഒളിമ്പിക്സ് 2024",
    questionMl: "പാരീസ് ഒളിമ്പിക്സ് 2024-ൽ ഇന്ത്യ ആകെ എത്ര മെഡലുകൾ നേടി?",
    options: ["5", "6", "7", "8"],
    correctOptionIndex: 1,
    explanationMl: "ഇന്ത്യയ്ക്ക് 1 വെള്ളിയും (നീരജ് ചോപ്ര) 5 വെങ്കലവും ഉൾപ്പെടെ 6 മെഡലുകൾ ലഭിച്ചു.",
  },
  {
    match: "IPL 2026 ചാമ്പ്യന്മാർ",
    questionMl: "IPL 2025 & IPL 2026 സീസണുകളിൽ തുടർച്ചയായി കിരീടം നേടിയ ടീം ഏത്?",
    options: ["CSK", "MI", "RCB", "GT"],
    correctOptionIndex: 2,
    explanationMl: "റോയൽ ചലഞ്ചേഴ്സ് ബെംഗളൂരു (RCB) 2025-ലും 2026-ലും IPL ചാമ്പ്യന്മാരായി.",
  },
  {
    match: "79-ാമത് സന്തോഷ് ട്രോഫി",
    questionMl: "79-ാമത് സന്തോഷ് ട്രോഫി (2025-26) ഫൈനലിൽ കേരളത്തെ തോൽപ്പിച്ച് ജേതാക്കളായത്?",
    options: ["പശ്ചിമ ബംഗാൾ", "സർവീസസ്", "ഗോവ", "മണിപ്പൂർ"],
    correctOptionIndex: 1,
    explanationMl: "2025-26-ൽ സർവീസസും 2024-25-ൽ പശ്ചിമ ബംഗാളും കേരളത്തെ ഫൈനലിൽ തോൽപ്പിച്ചു.",
  },
  {
    match: "ഓസ്ട്രേലിയൻ ഓപ്പൺ 2026",
    questionMl: "ഓസ്ട്രേലിയൻ ഓപ്പൺ 2026 പുരുഷ സിംഗിൾസ് ചാമ്പ്യൻ ആര്?",
    options: ["യാനിക് സിന്നർ", "കാർലോസ് അൽകാരസ്", "അലക്സാണ്ടർ സ്വെരെവ്", "നൊവാക് ജോക്കോവിച്ച്"],
    correctOptionIndex: 1,
    explanationMl: "ഫൈനലിൽ നൊവാക് ജോക്കോവിച്ചിനെ തോൽപ്പിച്ച് കാർലോസ് അൽകാരസ് കിരീടം നേടി.",
  },

  // --- SUMMITS ---
  {
    match: "COP30 കാലാവസ്ഥാ ഉച്ചകോടി",
    questionMl: "2025-ലെ COP30 കാലാവസ്ഥാ ഉച്ചകോടിക്ക് ആതിഥേയത്വം വഹിച്ച നഗരം ഏത്?",
    options: ["ബാക്കു", "ബെലെം (ബ്രസീൽ)", "ദുബായ്", "അന്റാലിയ"],
    correctOptionIndex: 1,
    explanationMl: "COP28: ദുബായ് | COP29: ബാക്കു | COP30: ബെലെം, ബ്രസീൽ | COP31: അന്റാലിയ, തുർക്കി.",
  },
  {
    match: "COP31 കാലാവസ്ഥാ ഉച്ചകോടി",
    questionMl: "2026-ലെ COP31 കാലാവസ്ഥാ ഉച്ചകോടി നടന്ന രാജ്യമേത്?",
    options: ["ഓസ്ട്രേലിയ", "തുർക്കി", "ബ്രസീൽ", "ജർമ്മനി"],
    correctOptionIndex: 1,
    explanationMl: "2026-ലെ COP31 തുർക്കിയിലെ അന്റാലിയയിൽ നടന്നു (ചർച്ചകളുടെ അധ്യക്ഷത: ഓസ്ട്രേലിയ).",
  },
  {
    match: "G20 ഉച്ചകോടി \\(2025\\)",
    questionMl: "2025-ലെ G20 ഉച്ചകോടിക്ക് വേദിയായ രാജ്യം ഏത്?",
    options: ["ബ്രസീൽ", "ഇന്ത്യ", "ദക്ഷിണാഫ്രിക്ക", "അമേരിക്ക"],
    correctOptionIndex: 2,
    explanationMl: "G20 2023: ഇന്ത്യ | 2024: ബ്രസീൽ | 2025: ദക്ഷിണാഫ്രിക്ക (ജോഹന്നാസ്ബർഗ്) | 2026: അമേരിക്ക (മയാമി).",
  },

  // --- APPOINTMENTS ---
  {
    match: "53-ാമത് ചീഫ് ജസ്റ്റിസ്",
    questionMl: "2025 നവംബറിൽ ഇന്ത്യയുടെ 53-ാമത് ചീഫ് ജസ്റ്റിസായി ചുമതലയേറ്റത് ആര്?",
    options: ["ജസ്റ്റിസ് സൂര്യ കാന്ത്", "ജസ്റ്റിസ് ഡി. വൈ. ചന്ദ്രചൂഡ്", "ജസ്റ്റിസ് സൗമൻ സെൻ", "ജസ്റ്റിസ് സഞ്ജീവ് ഖന്ന"],
    correctOptionIndex: 0,
    explanationMl: "ജസ്റ്റിസ് സൂര്യ കാന്ത് 2025 നവംബർ 24-ന് 53-ാമത് CJI ആയി ചുമതലയേറ്റു.",
  },
  {
    match: "ISRO ചെയർമാൻ",
    questionMl: "2025 ജനുവരിയിൽ ISRO ചെയർമാനായി ചുമതലയേറ്റ ശാസ്ത്രജ്ഞൻ ആര്?",
    options: ["എസ്. സോമനാഥ്", "ഡോ. വി. നാരായണൻ", "കെ. ശിവൻ", "പി. വീരമുത്തുവേൽ"],
    correctOptionIndex: 1,
    explanationMl: "ഡോ. വി. നാരായണൻ 2025 ജനുവരി 13-ന് ISRO ചെയർമാനായി ചുമതലയേറ്റു.",
  },
  {
    match: "26-ാമത് ഗവർണർ",
    questionMl: "റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ (RBI) 26-ാമത് ഗവർണർ ആര്?",
    options: ["ശക്തികാന്ത ദാസ്", "സഞ്ജയ് മൽഹോത്ര", "രഘുറാം രാജൻ", "ഉർജിത് പട്ടേൽ"],
    correctOptionIndex: 1,
    explanationMl: "2024 ഡിസംബർ 11-ന് സഞ്ജയ് മൽഹോത്ര 26-ാമത് RBI ഗവർണറായി ചുമതലയേറ്റു.",
  },

  // --- SCIENCE / ISRO & DAYS / INDICES ---
  {
    match: "ആക്സിയം-4 ദൗത്യം",
    questionMl: "ആക്സിയം-4 ദൗത്യത്തിലൂടെ 2025-ൽ ISS-ലെത്തിയ ഇന്ത്യൻ ഗഗനയാത്രികൻ ആര്?",
    options: ["പ്രശാന്ത് ബാലകൃഷ്ണൻ", "ശുഭാംശു ശുക്ല", "അംഗദ് പ്രതാപ്", "അജിത് കൃഷ്ണൻ"],
    correctOptionIndex: 1,
    explanationMl: "ശുഭാംശു ശുക്ല 2025 ജൂൺ 25-ന് Axiom-4 മിഷൻ പൈലറ്റായി ISS-ൽ എത്തി.",
  },
  {
    match: "World Happiness Report 2026",
    questionMl: "2026-ലെ ലോക സന്തോഷ സൂചികയിൽ ഇന്ത്യയുടെ റാങ്ക് എത്രയാണ്?",
    options: ["118", "116", "126", "130"],
    correctOptionIndex: 1,
    explanationMl: "2025-ൽ 118-ാം സ്ഥാനത്തായിരുന്ന ഇന്ത്യ 2026-ൽ 116-ാം സ്ഥാനത്തേക്ക് മെച്ചപ്പെട്ടു.",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB:", process.env.MONGO_URI);

  let updated = 0;
  let skipped = 0;
  let notFound = 0;

  for (const q of CA_QUIZZES) {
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
