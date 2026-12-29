import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC Caretaker 10th Mains 2026 (115/2025-M Final Key)";
const EXAM_YEAR = 2026;
const MOCK_TEST_TITLE =
  "Caretaker 10th Mains 2026 (115/2025-M) — Official PYQ Mock Test (100 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 681–701, Code A).
// Post: Caretaker (SSLC Level Main Examination, 21-Jan-2026).
// Official Final Answer Key (page 701, Code A). Duration: 90 min.
// Zero deleted questions — all 100 official questions included.
const QUESTIONS = [
  // Q1–Q10 (pages 683–684)
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഗാന്ധിജിയുമായി ബന്ധമില്ലാത്ത സമരം :", options: ["ചമ്പാരൻ സത്യാഗ്രഹം", "അഹമ്മദാബാദ് മിൽ പണിമുടക്ക്", "സ്വദേശി പ്രസ്ഥാനം", "നിസ്സഹകരണ പ്രസ്ഥാനം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "1857 ലെ കലാപവുമായി ബന്ധപ്പെട്ട നേതാക്കളുടെയും അവർ നേതൃത്വം കൊടുത്ത സ്ഥലങ്ങളും താഴെ സൂചിപ്പിക്കുന്നു. ശരിയായ ജോഡി കണ്ടെത്തുക.", options: ["കാൺപൂർ - നാനാസാഹിബ്", "ആറാ (ബീഹാർ) - വാജിദ് അലി ഷാ", "ലഖ്നൗ - കുൻവർ സിംഗ്", "ഫൈസാബാദ് - ഷാമൽ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ ജോഡി കണ്ടെത്തുക.\n(i) സത്യശോധക് സമാജ് - ജ്യോതിറാവു ഫൂലെ\n(ii) ഹിതകാരിണി സമാജം - വീരേശ ലിംഗം\n(iii) പ്രാർത്ഥനാ സമാജം - ആത്മറാം പാണ്ഡുരംഗ്\n(iv) ബ്രഹ്മസമാജം - രാജാ റാം മോഹൻ റോയി", options: ["(i) ഉം (iii) ഉം ശരി", "(i) ഉം (iv) ഉം ശരി", "(iii) മാത്രം ശരി", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോങ്ങ് മാർച്ച് ഏത് വിപ്ലവവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["റഷ്യൻ വിപ്ലവം", "ചൈനീസ് വിപ്ലവം", "ഫ്രഞ്ച് വിപ്ലവം", "ഇംഗ്ലണ്ടിലെ മഹത്തായ വിപ്ലവം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1936 ൽ കണ്ണൂരിൽ നിന്നും മദ്രാസിലേക്ക് പട്ടിണിജാഥ നയിച്ചത് :", options: ["മുഹമ്മദ് അബ്ദുൽ റഹ്മാൻ സാഹിബ്", "കെ. കേളപ്പൻ", "എ.കെ. ഗോപാലൻ", "മന്നത്ത് പത്മനാഭൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "എവറസ്റ്റ് കീഴടക്കിയ ആദ്യ മലയാളി വനിത :", options: ["സഫ്രീന ലത്തീഫ്", "ദിൽന കൃഷ്ണൻ", "രൂപ എ", "സജന സജീവൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹവായ്, ഫ്രഞ്ച് പോളിനേഷ്യ, സോമോഅ എന്നീ ദ്വീപ സമൂഹങ്ങൾ ഏത് സമുദ്രത്തിന്റെ ഭാഗമാണ്?", options: ["ശാന്തസമുദ്രം", "ഇന്ത്യൻ മഹാസമുദ്രം", "അറ്റ്ലാന്റിക് സമുദ്രം", "ആർട്ടിക് സമുദ്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വടക്കേ അമേരിക്കയിലെ സാൻ ആൻഡ്രിയാസ് ഭ്രംശ മേഖല കൂടുതൽ ഭൂകമ്പങ്ങൾക്ക് വിധേയമാകുന്നതിന്റെ കാരണങ്ങൾ ശരിയായവ കണ്ടെത്തുക.\n(i) ഭൂഗുരുത്വാകർഷണ ബലം\n(ii) ഉപരിതല ഫലകങ്ങളുടെ ചലനം\n(iii) ചന്ദ്രനിൽ നിന്നുള്ള ആകർഷണം\n(iv) ദുർബലമായ ഫലക അതിരുകൾ", options: ["(i), (ii) & (iii)", "(i) & (iii)", "(ii) & (iv)", "(i), (iii) & (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ബഹിരാകാശ സംഘടന വികസിപ്പിച്ചെടുത്ത ആസ്ഥാനിക ജിയോ പ്ലാറ്റ്ഫോം എന്ത് പേരിൽ അറിയപ്പെടുന്നു?", options: ["ഭുവൻ", "വേദാസ്", "മോസ് ഡാക്ക്", "മേപ്പ് മൈ ഇന്ത്യ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ജലപാതകളുടെ പ്രാധാന്യം വർദ്ധിക്കുകയും പുതിയ പ്രദേശങ്ങൾ ജലപാതകളുടെ ഭാഗമാവുകയും ചെയ്യുന്നു. ഇതിൽ ദേശീയ ജലപാത 5 - (NW - 5) ബന്ധിപ്പിക്കുന്ന പ്രധാന മേഖലകൾ :", options: ["കൊല്ലം - കോട്ടപ്പുറം", "സാദിയ - ധുബ്രി", "ഗോദാവരി - കൃഷ്ണ", "ബ്രാഹ്മണി - മഹാനദിഡൽറ്റ"], correctOptionIndex: 3 },
  // Q11–Q32 (pages 685–688)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ധാതു സമ്പത്തിന്റെ നല്ലൊരു ഭാഗവും ചോട്ടാ നാഗ്പ്പൂർ പീഠഭൂമിയുടെ ഭാഗമായി കാണപ്പെടുന്നു. കോർബ, ദന്തേവാഡ തുടങ്ങിയ ഖനന മേഖലകൾ ഏത് സംസ്ഥാനത്തിന്റെ ഭാഗമാണ്?", options: ["ഒഡിഷ", "ഝാർഖണ്ഡ്", "ഛത്തീസ്ഗഡ്", "ബിഹാർ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2024 ജനുവരിയിൽ വീശിയടിച്ച ചുഴലിക്കാറ്റ് മഡഗാസ്കർ ദ്വീപസമൂഹങ്ങളിൽ നാശനഷ്ടം വിതച്ചിരുന്നു. ഈ ചുഴലിക്കാറ്റ് ഏത് പേരിൽ അറിയപ്പെടുന്നു?", options: ["ബിപർ ജോയ്", "അൽവാരോ", "റിമാൽ", "ഡാന"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിട്ടുള്ളവയിൽ തെറ്റായ ജോഡിയേത്?", options: ["ദേശീയ ആസൂത്രണ സമിതി - 1938", "ബോംബെ പദ്ധതി - 1944", "ആസൂത്രണ കമ്മീഷൻ രൂപീകരണം - 1950", "സ്വതന്ത്ര ഭാരതത്തിലെ ആദ്യത്തെ വ്യാവസായിക നയം - 1956"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ബാങ്കിങ് മേഖലയുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) 1969-ൽ 14 ബാങ്കുകൾ ദേശസാൽക്കരിക്കപ്പെട്ടു\n(ii) 1993-ൽ ന്യൂ ബാങ്ക് ഓഫ് ഇന്ത്യ പഞ്ചാബ് നാഷണൽ ബാങ്കിൽ ലയിപ്പിച്ചു\n(iii) 1770-ൽ ആരംഭിച്ച ബാങ്കാണ് ബാങ്ക് ഓഫ് ഹിന്ദുസ്ഥാൻ", options: ["(ii) & (iii)", "(i) & (ii)", "(i), (ii) & (iii)", "(i) & (iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിട്ടുള്ളവയിൽ സാമ്പത്തിക ശാസ്ത്രജ്ഞനായ ആഡംസ്മിത്തുമായി ബന്ധപ്പെട്ട ആശയമേത്?\n(i) സമ്പത്തിനെക്കുറിച്ചുള്ള പഠനം\n(ii) ലെസേ ഫെയർ സിദ്ധാന്തം\n(iii) മിച്ചമൂല്യ സിദ്ധാന്തം", options: ["(i) & (ii)", "(ii) & (iii)", "(i) & (iii)", "(i), (ii) & (iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത വിപ്ലവത്തിന്റെ നേട്ടങ്ങളിൽ ഉൾപ്പെടുന്ന പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) ഭക്ഷ്യ ധാന്യങ്ങളുടെ ഉല്പാദന വർദ്ധനവ്\n(ii) ഭക്ഷ്യ സ്വയം പര്യാപ്തത\n(iii) ഭക്ഷ്യ ധാന്യങ്ങളുടെ വില കുറഞ്ഞു", options: ["(ii) & (iii)", "(i) & (ii)", "(i), (ii) & (iii)", "(i) & (iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിട്ടുള്ളവരിൽ റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ ഗവർണർ സ്ഥാനം വഹിച്ചിട്ടുള്ളവർ ആരെല്ലാം?\n(i) ശക്തികാന്ത ദാസ്\n(ii) കെ.ആർ. പുരി\n(iii) മൻമോഹൻ സിംഗ്", options: ["(i) & (ii)", "(i), (ii) & (iii)", "(i) & (iii)", "(ii) & (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിട്ടുള്ളവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) ടാറ്റ ഇരുമ്പുരുക്ക് കമ്പനി ഇന്ത്യയിലെ ഏറ്റവും വലിയ പൊതു മേഖലാ ഇരുമ്പുരുക്ക് വ്യവസായ ശാലയാണ്\n(ii) ഇന്ത്യയിലെ ഏറ്റവും വലിയ ധാതു അധിഷ്ഠിത വ്യവസായമാണ് ഇരുമ്പുരുക്ക് വ്യവസായം\n(iii) ഇരുമ്പുരുക്ക് വ്യവസായത്തിന്റെ ഒരു പ്രധാന അസംസ്കൃതവസ്തുവാണ് കൽക്കരി", options: ["(i) & (ii)", "(ii) & (iii)", "(i) & (iii)", "(i), (ii) & (iii)"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ചുവടെ തന്നിട്ടുള്ളവയിൽ 2024-ൽ അവതരിപ്പിച്ച കേന്ദ്ര ബജറ്റിലെ ആദായനികുതിയുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) മൂന്നു ലക്ഷം രൂപവരെയുള്ള വരുമാനത്തിന് നികുതിയില്ല.\n(ii) 7 ലക്ഷം മുതൽ 10 ലക്ഷം രൂപ വരെയുള്ള വരുമാനത്തിന് 15% നികുതി.\n(iii) 15 ലക്ഷം രൂപയ്ക്കു മുകളിലുള്ള വരുമാനത്തിന് 30% നികുതി.", options: ["(i) & (iii)", "(ii) & (iii)", "(i) & (ii)", "(i), (ii) & (iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവരിൽ ആരൊക്കെയാണ് ഭരണഘടന നിർമ്മാണ സഭയുടെ ഉപാദ്ധ്യക്ഷന്മാർ?", options: ["എച്ച്.സി. മുഖർജി, വി.ടി. കൃഷ്ണമാചാരി", "എച്ച്.സി. മുഖർജി, ജെ.ബി. കൃപലാനി", "എച്ച്.സി. മുഖർജി, ഡോ. സച്ചിദാനന്ദ സിൻഹ", "എച്ച്.സി. മുഖർജി, ഡോ. രാജേന്ദ്രപ്രസാദ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് രാജ്യത്തിന്റെ ഭരണഘടനയിൽ നിന്നാണ് മാർഗ്ഗനിർദ്ദേശക തത്വങ്ങൾ ഇന്ത്യ കടം കൊണ്ടിട്ടുള്ളത്?", options: ["ദക്ഷിണാഫ്രിക്ക", "അയർലൻഡ്", "അമേരിക്ക", "ആസ്ട്രേലിയ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പ്രസിഡന്റിന് പ്രഖ്യാപിക്കാൻ കഴിയുന്ന സാമ്പത്തിക അടിയന്തരാവസ്ഥ ഭരണഘടനയുടെ എത്രാമത്തെ അനുച്ഛേദത്തിലാണ് ഉൾപ്പെടുത്തിയിരിക്കുന്നത്?", options: ["അനുച്ഛേദം - 368", "അനുച്ഛേദം - 356", "അനുച്ഛേദം - 360", "അനുച്ഛേദം - 352"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "1985-ൽ പാസ്സാക്കപ്പെടുകയും നിലവിൽ വരുകയും ചെയ്ത 52-ാം ഭേദഗതി ഏത് വിഷയമാണ് പ്രതിപാദിക്കുന്നത്?", options: ["പഞ്ചായത്തിരാജ്", "നഗര തദ്ദേശസ്വയംഭരണം", "മിനി കോൺസ്റ്റിറ്റ്യൂഷൻ എന്നറിയപ്പെടുന്ന ഭരണഘടനാ ഭേദഗതി", "കൂറുമാറ്റ നിരോധന നിയമം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കൺകറന്റ് ലിസ്റ്റിൽ ഉൾപ്പെടുന്ന വിഷയങ്ങൾ ചുവടെ തന്നിരിക്കുന്നവയിൽ ഏതാണ് ശരിയായിട്ടുള്ളത്?", options: ["വനം, വൈദ്യുതി", "വാഹന നികുതി, ജലസേചനം", "ഇൻഷുറൻസ്, കറൻസി, നാണയങ്ങൾ", "വിദേശ വായ്പകൾ, നിധിശേഖരങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇപ്പോഴത്തെ (2025) ദേശീയ വിവരാവകാശ കമ്മീഷൻ ചെയർമാൻ ആരാണ്?", options: ["വൈ.കെ. സിൻഹ", "ഹീരാലാൽ സമരിയ", "വിജയ്‌ശർമ്മ", "വിമൽ ജെൽക്ക"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "നിലവിലെ കേന്ദ്രറെയിൽവേ മന്ത്രി ആരാണ്?", options: ["പിയൂഷ് ഗോയൽ", "സുരേഷ് പ്രഭു", "അശ്വനി വൈഷ്ണവ്", "മല്ലികാർജുന ഖാർഗെ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കൂറുമാറ്റം മൂലം അംഗത്തിന് അയോഗ്യത കൽപ്പിക്കുന്നതിന് 10-ാം ഷെഡ്യൂളിലെ വ്യവസ്ഥകൾ പ്രകാരം ചുവടെ തന്നിരിക്കുന്നവരിൽ ആർക്കാണ് അധികാരമുള്ളത്?", options: ["സ്പീക്കർ", "ഗവർണർ", "മുഖ്യമന്ത്രി", "ഹൈക്കോടതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ആരോഗ്യവകുപ്പ് നഗരങ്ങളിലെ ചേരികളിൽ താമസിക്കുന്ന സാധാരണക്കാരുടെ ആരോഗ്യ സംരക്ഷണത്തിനായി നടപ്പിലാക്കുന്ന പദ്ധതിയേത്?", options: ["സ്നേഹസാന്ത്വനം", "ഉഷസ്സ്", "താലോലം", "വയോമിത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെത്തന്നിരിക്കുന്നതിൽ ഏത് ജില്ലയിലാണ് മനസ്വനി എന്ന പേരിൽ ആദ്യത്തെ ട്രാൻസ്ജെൻഡർ അയൽക്കൂട്ടം രൂപീകരിക്കപ്പെട്ടിട്ടുള്ളത്?", options: ["കാസർഗോഡ്", "വയനാട്", "കോട്ടയം", "പാലക്കാട്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാർ സംസ്ഥാന രൂപീകരണത്തിന്റെ വജ്രജൂബിലി ആഘോഷങ്ങളുടെ ഭാഗമായി ആരംഭിച്ച നവകേരള മിഷൻ ഉത്ഘാടനം ചെയ്തത് ഇവരിൽ ആരാണ്?", options: ["പിണറായി വിജയൻ", "പി. സദാശിവം", "വി.എസ്. അച്യുതാനന്ദൻ", "ആരിഫ് മുഹമ്മദ് ഖാൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരുന്നവരിൽ ആരാണ് 2 തവണ സംസ്ഥാന വനിതാ കമ്മീഷൻ അധ്യക്ഷ പദവി വഹിച്ചിട്ടുള്ളത്?", options: ["സുഗതകുമാരി", "എം കമലം", "പി. സതീദേവി", "ജസ്റ്റിസ് ഡി. ശ്രീദേവി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംസ്ഥാനത്തിലെ ഇപ്പോഴത്തെ (2025) പട്ടികജാതി-പട്ടികവർഗ്ഗ കമ്മീഷൻ ചെയർമാൻ ആരാണ്?", options: ["ജസ്റ്റിസ് പി.എൻ. വിജയകുമാർ", "ജസ്റ്റിസ് ജി. ശശിധരൻ", "കിഷോർ മക്കുവാന", "സത്യാനന്ദ മിത്ര"], correctOptionIndex: 1 },
  // Q33–Q60 (pages 689–692)
  { subjectCode: "current-affairs", questionMl: "ഇപ്പോഴത്തെ (2025) കേരള സാഹിത്യ അക്കാദമി പ്രസിഡന്റ് ആരാണ്?", options: ["പ്രൊഫ. എം.കെ. സാനു", "കെ. സച്ചിദാനന്ദൻ", "വൈശാഖൻ", "എൻ.പി. മുഹമ്മദ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "തലച്ചോറിനേയും, സുഷുമ്നയേയും ആവരണം ചെയ്തുകാണുന്ന സ്തരം :", options: ["മെനിഞ്ചസ്", "മയലിൻ ഷീത്ത്", "പെരികാർഡിയം", "പ്ലൂറാസ്തരം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കാത്സ്യം കുറയുന്നതുമൂലം ഉണ്ടാകുന്ന രോഗം ഏതാണ്?", options: ["പെല്ലാഗ്ര", "ഓസ്റ്റിയോപോറോസിസ്", "ബെറിബെറി", "മെഗാലോബ്ലാസ്റ്റിക് അനീമിയ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ നൽകിയിരിക്കുന്നവയിൽ ബാക്ടീരിയ രോഗം അല്ലാത്തത് ഏത്?", options: ["ക്ഷയരോഗം", "നിപ", "ഡിഫ്തീരിയ", "ആന്ത്രാക്സ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘വൺ ഹെൽത്ത്’ പ്രോഗ്രാമിന്റെ പ്രധാന ലക്ഷ്യം ഏതാണ്?", options: ["കുട്ടികളുടെ വിദ്യാഭ്യാസം ഉയർത്തുക", "ഭക്ഷ്യവിതരണം ശക്തമാക്കൽ", "കാർഷിക വിളകളുടെ ഉൽപാദന ശേഷികൂട്ടുക", "മനുഷ്യൻ, മൃഗങ്ങൾ, പരിസ്ഥിതി എന്നിങ്ങനെ മൂന്ന് മേഖലകളുടെ ആരോഗ്യസംരക്ഷണം ഏകോപിപ്പിച്ചുള്ള സംയുക്തപ്രവർത്തനം ഉറപ്പാക്കുകയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കൊഴുപ്പടിഞ്ഞ് രക്തധമനികളുടെ വ്യാസം കുറയുന്നതുമൂലമുണ്ടാകുന്ന രോഗം :", options: ["പക്ഷാഘാതം", "പ്രമേഹം", "അതിറോസ്ക്ലിറോസിസ്", "ഹൃദയാഘാതം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ കടലിന്റെ സംഭരണശേഷി കുറയുന്നതിനുള്ള പ്രധാന കാരണം ഏതാണ്?", options: ["വനനശീകരണം", "അത്യാവശ്യമല്ലാത്ത മരങ്ങൾ", "മണൽ ഖനനം", "മണ്ണിന്റെ ഉയർച്ച"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "“ജെനസിസ് ആന്റ് എവലൂഷൻ ഓഫ് ഓർഗാനിക്സ് ഇൻ സ്പെയ്സ്” എന്ന രണ്ടാം സിംപോസിയം ഏത് നഗരത്തിലാണ് സംഘടിപ്പിച്ചത്?", options: ["ബംഗളൂരു", "ഹൈദരാബാദ്", "ചെന്നൈ", "ദില്ലി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിൽ ഇന്ത്യയുടെ ആദ്യത്തെ ബട്ടർഫ്ലൈ സങ്കേതമായത് ഏത് പ്രദേശത്തിലാണ്?", options: ["മോട്ടൂർ പുൽത്തൂണൽ", "അരളം വന്യജീവി സങ്കേതം", "ശൈലോം ദേശീയ ഉദ്യാനം", "സൈലന്റ് വാലി നാഷണൽ പാർക്ക്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "റഡാറിൽ ഉപയോഗിച്ചിരിക്കുന്ന വൈദ്യുതകാന്തിക തരംഗം :", options: ["റേഡിയോവേവ്", "മൈക്രോവേവ്", "അൾട്രാവയലറ്റ്", "ഇൻഫ്രാറെഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പർവ്വത പ്രദേശങ്ങളിൽ വെള്ളത്തിന്റെ തിളനില (Boiling point) :", options: ["കൂടുന്നു", "വ്യത്യാസമില്ല", "കുറയുന്നു", "ആദ്യം കൂടുന്നു. പിന്നെ കുറയുന്നു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയുടെ ഗ്രാവിറ്റി മൂലം ഉള്ള ത്വരണം ‘g’ ആണെങ്കിൽ ഭൂമിയുടെ അതേ ഭാരവും ഇരട്ടി ആരവുമുള്ള ഒരു ഗ്രഹത്തിന്റെ ഗ്രാവിറ്റി മൂലം ഉള്ള ത്വരണം :", options: ["g/4", "2 g", "4 g", "g/2"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "അതിഥി തൊഴിലാളികളുടെ കുട്ടികളുടെ വിദ്യാഭ്യാസ പുരോഗതിക്കുവേണ്ടി കേരള സർക്കാർ ആവിഷ്കരിച്ച പദ്ധതി :", options: ["സഹായഹസ്തം", "വിദ്യാജ്യോതി", "കരുത്ത്", "ജ്യോതി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ലോകത്തിലെ ഏറ്റവും ഉയരം കൂടിയ റെയിൽപാലം ആയ ചെനാബ് റെയിൽപാലം ഇന്ത്യയിലെ ഏതു സംസ്ഥാനത്താണ് സ്ഥിതി ചെയ്യുന്നത്?", options: ["ഹിമാചൽ പ്രദേശ്", "മേഘാലയ", "ജമ്മുകാശ്മീർ", "ഉത്തരാഖണ്ഡ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരേ തന്മാത്രാ സൂത്രവും വ്യത്യസ്ത രാസഭൗതിക സ്വഭാവവുമുള്ള സംയുക്തങ്ങളെ വിളിക്കുന്ന പേര് :", options: ["ഐസോമറുകൾ", "ഐസോടോപ്പുകൾ", "ഐസോബാറുകൾ", "ഐസോടോണുകൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വാതകമർദ്ദം അളക്കാനുപയോഗിക്കുന്ന ഉപകരണം :", options: ["ബാരോമീറ്റർ", "മാനോമീറ്റർ", "തെർമോമീറ്റർ", "സ്ഫിഗ്മോമാനോമീറ്റർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആവർത്തനപട്ടികയിൽ 17-ാം ഗ്രൂപ്പിൽ വരുന്ന മൂലകകുടുംബത്തിന് പറയുന്ന പേരെന്ത്?", options: ["അലസവാതകങ്ങൾ", "ചാൽകോജനുകൾ", "ഹാലോജനുകൾ", "ഉത്കൃഷ്ടവാതകങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് ഡാറ്റാസെന്റർ പാർക്ക് സ്ഥിതി ചെയ്യുന്ന സംസ്ഥാനം :", options: ["ചത്തീസ്ഗഡ്", "മഹാരാഷ്ട്ര", "ഉത്തർപ്രദേശ്", "തെലുങ്കാന"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "രസതന്ത്രത്തിനുള്ള നോബൽ സമ്മാനം ലഭിച്ച ഇന്ത്യക്കാരൻ :", options: ["സി.വി. രാമൻ", "വെങ്കിട്ടരാമൻ രാമകൃഷ്ണൻ", "കൈലാഷ് സത്യാർത്ഥി", "അഭിജിത്ത് ബാനർജി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ വൈകുണ്ഠ സ്വാമികളെ കുറിച്ചുള്ള ശരിയായ പ്രസ്താവനകൾ ഏതൊക്കെ?\n(i) ബ്രിട്ടീഷുകാരെ 'വെൺനീച'നെന്ന് വിളിച്ചു.\n(ii) 'സഹോദരസംഘം' സ്ഥാപിച്ചു\n(iii) മോക്ഷപ്രദീപം ഇദ്ദേഹത്തിന്റെ കൃതിയാണ്\n(iv) സ്വാമിതോപ്പിൽ ജനിച്ചു", options: ["(i) ഉം (ii) ഉം", "(ii) ഉം (iv) ഉം", "(ii) ഉം (iii) ഉം", "(i) ഉം (iv) ഉം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2026-ലെ ഏഷ്യൻ ഗെയിംസിന് വേദിയാകുന്ന രാജ്യം ഏത്?", options: ["ചൈന", "ഖത്തർ", "ജപ്പാൻ", "ഒമാൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംഗീതത്തിന്റെ 'അഗസ്റ്റൻയുഗം' എന്ന് വിശേഷിപ്പിക്കുന്നത് ആരുടെ ഭരണകാലത്തെയാണ്?", options: ["ധർമ്മരാജ", "സ്വാതിതിരുനാൾ", "മാർത്താണ്ഡവർമ്മ", "രവിവർമ്മ കുലശേഖരൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ മലയാളത്തിലെ ആദ്യത്തെ സാഹിത്യമാസിക എന്ന് സാഹിത്യചരിത്രകാരന്മാർ രേഖപ്പെടുത്തിയിട്ടുള്ള ഒരു ആനുകാലികമേത്?", options: ["വിദ്യാവിലാസിനി", "ഭാഷാപോഷിണി", "രാജ്യസമാചാരം", "ഗ്രന്ഥാലോകം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ ജോഡികൾ ഏതൊക്കെയാണ്?\n(i) കല്യാണമൽ - സർദാർ കെ.എം. പണിക്കർ\n(ii) പ്രേമാമൃതം - സി.വി. രാമൻപിള്ള\n(iii) പറങ്കി പടയാളി - അപ്പൻ തമ്പുരാൻ\n(iv) വെള്ളുവക്കമ്മാരൻ - ടി. രാമൻ നമ്പീശൻ", options: ["(i) & (ii)", "(ii) & (iii)", "(iii) & (iv)", "(i) & (iv)"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഏത് ബഹിരാകാശ പേടകംവഴിയാണ് സുനിതാ വില്യംസും സഹയാത്രികരും അന്താരാഷ്ട്ര ബഹിരാകാശ നിലയത്തിലെത്തിയത്?", options: ["സ്പേസ് എക്സ് ക്രൂ ഡ്രാഗൺ", "സോയൂസ് ടി 11 പേടകം", "അപ്പോളോ", "ബോയിങ് സ്റ്റാർ ലൈനർ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ സാഹിത്യത്തിനുള്ള നോബൽ സമ്മാനം ലഭിച്ചത് ആർക്കാണ്?", options: ["പിയറി അഗോസ്റ്റിനി", "നിഹോൺ ഹിഡാൻ ക്യാ", "നർഗസ് മുഹമ്മദ്", "ഹാൻ കാങ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തവയിൽ മെയിൻ മെമ്മറി എന്നറിയപ്പെടുന്നത് ഏത്?", options: ["ഹാർഡ് ഡിസ്ക്", "സി.ഡി.", "റാം", "ഡി.വി.ഡി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തവ പൊരുത്തപ്പെടുക.\n(i) ഓപ്പറേറ്റിംഗ് സിസ്റ്റം — (a) ലിബർ ഓഫീസ് ഇംപ്രസ്സ്\n(ii) DBMS പാക്കേജ് — (b) ഉബുണ്ടു\n(iii) ഇമേജ് എഡിറ്റർ — (c) MySQL\n(iv) പ്രസന്റേഷൻ സോഫ്റ്റ്‌വെയർ — (d) ജിംപ്", options: ["(i)-(a), (ii)-(d), (iii)-(c), (iv)-(b)", "(i)-(b), (ii)-(a), (iii)-(d), (iv)-(c)", "(i)-(b), (ii)-(c), (iii)-(d), (iv)-(a)", "(i)-(c), (ii)-(b), (iii)-(d), (iv)-(a)"], correctOptionIndex: 2 },
  // Q61–Q90 (pages 693–696)
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഗൈഡഡ് മീഡിയ അല്ലാത്തത് ഏത്?\n(i) ഒപ്ടിക്കൽ ഫൈബർ\n(ii) മൈക്രോവേവ്\n(iii) കൊയാക്സിയൽ കേബിൾ\n(iv) ഇൻഫ്രാറെഡ് വേവ്", options: ["(ii) മാത്രം", "(ii) & (iv) മാത്രം", "(i) & (iv) മാത്രം", "(i) & (iii) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "MS Edge എന്നത് എന്താണ്?", options: ["വെബ് ബ്രൗസർ", "ഹാർഡ്‌വെയർ", "സെർച്ച് എൻജിൻ", "ഓപ്പറേറ്റിംഗ് സിസ്റ്റം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നമ്മുടെ വിവരങ്ങൾ സോഷ്യൽ മീഡിയയിലൂടെ ശേഖരിച്ചു ഭീഷണിപ്പെടുത്തുന്നത് ഏതുതരം സൈബർ കുറ്റകൃത്യമാണ്?", options: ["വൈറസ്", "ക്രിപ്റ്റോ ഹാക്കിങ്", "ഫിഷിങ്", "സൈബർ സ്റ്റാക്കിങ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശനിയമം, 2005 പ്രകാരം ഒഴിവാക്കപ്പെട്ട വിവരം ആവശ്യപ്പെട്ടുകൊണ്ടുള്ള അപേക്ഷ നിരസിക്കുന്ന ഉത്തരവിൽ വ്യക്തമാക്കേണ്ട വസ്തുത :", options: ["അപേക്ഷ നിരസിക്കുന്നതിനുള്ള കാരണങ്ങൾ", "അപ്പീലധികാരിയുടെ വിലാസം", "അപ്പീൽ സമർപ്പിക്കുന്നതിനുള്ള സമയപരിധി", "മേൽ പറഞ്ഞവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ ഉപഭോക്തൃ സംരക്ഷണ നിയമം സംബന്ധിച്ച് ശരിയായ പ്രസ്താവന ഏത്?\n(i) ഉപഭോക്തൃ സംരക്ഷണനിയമം, 2019, ലോക്സഭയിൽ 2019 ജൂലൈ 8ന് അവതരിപ്പിച്ചു\n(ii) ഉപഭോക്തൃ സംരക്ഷണനിയമം, 2019, ആഗസ്റ്റ് 20, 2020 മുതൽ പ്രാബല്യത്തിൽ വന്നു\n(iii) ഉപഭോക്തൃ സംരക്ഷണനിയമം, 2019, 1986-ലെ ഉപഭോക്തൃ സംരക്ഷണനിയമത്തെ റദ്ദാക്കി", options: ["(i), (ii)", "(i), (iii)", "(ii), (iii)", "(i), (ii), (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് പദവിയിലിരുന്ന ആളായിരിക്കണം സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷന്റെ അദ്ധ്യക്ഷൻ?", options: ["ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ്", "സബ് ജഡ്ജി", "ജില്ലാ ജഡ്ജി", "ഇവരാരുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ ഗാർഹിക പീഡന നിയമത്തിൽ ഉൾക്കൊള്ളിച്ചിട്ടുള്ള അധ്യായങ്ങളുടെയും വകുപ്പുകളുടെയും എണ്ണം :", options: ["അധ്യായങ്ങൾ 5 വകുപ്പുകൾ 37", "അധ്യായങ്ങൾ 5 വകുപ്പുകൾ 38", "അധ്യായങ്ങൾ 6 വകുപ്പുകൾ 37", "അധ്യായങ്ങൾ 6 വകുപ്പുകൾ 38"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ നിയമപ്രകാരം വിവരങ്ങൾ നൽകേണ്ടത് :", options: ["എക്സിക്യൂട്ടീവ് മജിസ്ട്രേറ്റ്", "ലോക്കൽ പോലീസ്", "സ്പെഷ്യൽ ജുവനൈൽ പോലീസ് യൂണിറ്റ്", "(B) അല്ലെങ്കിൽ (C)"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2025 ജൂലൈ 1 മുതലുള്ള സാമ്പത്തിക കാര്യസെക്രട്ടറി :", options: ["രാജീവ് രഞ്ജൻ", "അനുരാധ താക്കൂർ", "അനന്ത നാഗേശ്വരൻ", "അജയ് സേത്ത്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "സ്വച്ഛതാ ഹി സേവ, 2024 കാമ്പയിൻ നടന്നത് :", options: ["സെപ്റ്റംബർ 15 മുതൽ സെപ്റ്റംബർ 30 വരെ", "സെപ്റ്റംബർ 16 മുതൽ ഒക്ടോബർ 1 വരെ", "സെപ്റ്റംബർ 17 മുതൽ ഒക്ടോബർ 2 വരെ", "സെപ്റ്റംബർ 18 മുതൽ ഒക്ടോബർ 3 വരെ"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "22 cm വ്യാസമുള്ള അർദ്ധ വൃത്തം, വൃത്ത സ്തൂപികാകൃതിയിൽ മടക്കിയാൽ അതിന്റെ ചെരിവ് ഉയരം എന്താകും?", options: ["11 cm", "12 cm", "10 cm", "22 cm"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "തന്നിരിക്കുന്ന സംഖ്യാ ക്രമത്തിലെ 5-ാമത്തെ സംഖ്യ ഏത്?\n4, 7, 12, 19, —", options: ["28", "21", "35", "32"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4 പേരുടെ ശരാശരി വയസ്സ് 15. ഒരാൾ കൂടി വന്നാൽ ശരാശരി 16. പുതുതായി വന്ന ആളുടെ വയസ്സെത്ര?", options: ["20", "30", "15", "25"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(2⁶ × 5⁴ × 7⁴) / (10⁴ × 14²) ന്റെ വില കാണുക.", options: ["28", "49", "19", "10"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5 : 4 :: 35 : x ആയാൽ x-ന്റെ വില :", options: ["28", "25", "20", "32"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "തന്നിരിക്കുന്ന സമവാക്യത്തിലെ 'n'-ന്റെ വില എത്ര?\n4^(2+n) × 4³ = 4⁸", options: ["2", "3", "4", "1"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "40 ന്റെ എത്ര ശതമാനമാണ് 28?", options: ["55%", "70%", "65%", "60%"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "‘HELP’ എന്ന വാക്ക് ‘LIPT’ എന്ന് കോഡ് ചെയ്യപ്പെടുന്നു. എന്നാൽ ‘WORD’ എന്ന വാക്കിന്റെ കോഡ് ഏത്?", options: ["AVST", "ASVH", "ATUH", "ZUTJ"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വിജയി 12 km തെക്കോട്ട് യാത്ര ചെയ്ത്, വലത്തോട്ട് തിരിഞ്ഞ് 10 km യാത്ര ചെയ്യുന്നു. വീണ്ടും വലത്തോട്ട് തിരിഞ്ഞ് 12 km യാത്ര ചെയ്തു എങ്കിൽ വിജയി തുടങ്ങിയടത്തു നിന്ന് എത്ര അകലെയാണ്?", options: ["12 km", "10 km", "44 km", "22 km"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിൽ സമയം 3 മണി ആകുമ്പോൾ മണിക്കൂർ സൂചിയും മിനിട്ട് സൂചിയും തമ്മിലുള്ള കോണളവ് എന്ത്?", options: ["120°", "90°", "100°", "60°"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Neither of the two men ———— very tall.", options: ["were", "has", "was", "be"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "I have been living in this city ———— 2015.", options: ["till", "since", "by", "for"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "———— rose is the loveliest of all flowers.", options: ["The", "An", "A", "If"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Pick out the correct spelling from the choices given below.", options: ["Oppurtunity", "Opportunity", "Oppertunity", "Opportunety"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Pick the correct question tag:\nYour brother plays well ————?", options: ["Did he?", "Aren't he?", "Isn't he?", "Doesn't he?"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "What do you mean by the idiom, ‘a piece of cake’?", options: ["a tasty snack", "something that is very easy", "which is soft", "a small piece of cake"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Pick the word that is opposite in meaning to the word ‘profound’", options: ["Intense", "Superficial", "Deep", "Complete"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Find the correct tense form:\nBy the end of this week I ———— here for ten years.", options: ["will have worked", "had have worked", "may have worked", "could have worked"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "What do you mean by the term ‘magnum opus’?", options: ["very wealthy", "something very expensive", "a great work", "very little"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "What do you call someone who is a beginner in any profession?", options: ["veteran", "novice", "adept", "ace"], correctOptionIndex: 1 },
  // Q91–Q100 (pages 697–698)
  { subjectCode: "regional-language", questionMl: "‘ചേട്ടൻ’ പര്യായപദമേത്?", options: ["അഗ്രജൻ", "കനിഷ്ഠൻ", "സഹജൻ", "അർഭകൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "‘അയയ്ക്കുന്നവൻ’ എന്ന അർത്ഥം വരുന്ന പദമേത്?", options: ["പ്രേക്ഷിതാവ്", "പ്രേക്ഷകൻ", "പ്രേഷിതൻ", "പ്രേഷകൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "‘Might is right’ - സമാനമായ മലയാളത്തിലെ ചൊല്ല് ഏത്?", options: ["ചൊട്ടയിലെ ശീലം ചുടല വരെ", "കയ്യൂക്കുള്ളവൻ കാര്യക്കാരൻ", "ആകെ മുങ്ങിയാൽ കുളിരില്ല", "തീയിൽ കുരുത്തത് വെയിലത്ത് വാടില്ല"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "വിപരീതപദം - തെറ്റായ ജോഡി ഏത്?", options: ["രാഗം × ദ്വേഷം", "ഹ്രസ്വം × ദീർഘം", "കാമം × ക്രോധം", "സഹിതം × രഹിതം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ഭൂമി - സമാനർത്ഥമുള്ള പദമേത്?", options: ["നളിനി", "നിശീഥിനി", "രജനി", "മേദിനി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "താഴെത്തന്നിരിക്കുന്നതിൽ പൂജക ബഹുവചനം ഏത്?\n(i) അധ്യാപകർ\n(ii) മാന്യർ\n(iii) സ്വാമികൾ\n(iv) ഗുരുക്കൾ", options: ["(ii) & (iii)", "(i) & (iv)", "(iii) & (iv)", "(ii) & (iv)"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ആഗമസന്ധിക്കുദാഹരണം ഏത്?", options: ["വെണ്ണീറ്", "തിരുവോണം", "പാലക്കാട്", "ചെന്നില്ല"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദമേത്?", options: ["മടയൻ", "പീഢനം", "ചിലവ്", "പിന്നോക്കം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "‘എവൾ’ - പിരിച്ചെഴുതുക.", options: ["എ + അൾ", "എ + അവൾ", "ഏ + അൾ", "ഏ + വൾ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘നിരൂപകൻ’ - സ്ത്രീലിംഗ പദമേത്?", options: ["നിരൂപിക", "നിരൂപിണി", "നിരൂപകി", "നിരൂപക"], correctOptionIndex: 3 },
];

const run = async () => {
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB");

  const subjects = await Subject.find({}).lean();
  const subjectByCode = new Map(subjects.map((s) => [s.code, s._id]));
  const admin = await User.findOne({ role: "admin" }).lean();
  const createdBy = admin?._id || null;

  const questionIds = [];
  let inserted = 0;
  let reused = 0;

  for (const item of QUESTIONS) {
    const subjectId = subjectByCode.get(item.subjectCode);
    if (!subjectId) {
      throw new Error(`Subject code not found: ${item.subjectCode}`);
    }

    const existing = await Question.findOne({
      examName: EXAM_NAME,
      questionMl: item.questionMl,
    }).lean();

    if (existing) {
      questionIds.push(existing._id);
      reused += 1;
      continue;
    }

    const created = await Question.create({
      subjectId,
      category: "official_pyq",
      examName: EXAM_NAME,
      examYear: EXAM_YEAR,
      questionMl: item.questionMl,
      options: item.options.map((textMl) => ({ textMl })),
      correctOptionIndex: item.correctOptionIndex,
      explanationMl: `Official Final Answer Key (Code A): Option ${String.fromCharCode(65 + item.correctOptionIndex)}`,
      difficulty: "medium",
      isVerified: true,
      isActive: true,
    });
    questionIds.push(created._id);
    inserted += 1;
  }

  let test = await MockTest.findOne({ titleMl: MOCK_TEST_TITLE });
  if (!test) {
    test = await MockTest.create({
      titleMl: MOCK_TEST_TITLE,
      titleEn: "Kerala PSC Caretaker 10th Mains (115/2025-M, 21-Jan-2026) Official Final Key",
      testType: "full_mock",
      subjectId: null,
      questionIds,
      durationMinutes: 90,
      marksPerQuestion: 1,
      negativeMark: 0.33,
      isPublished: true,
      createdBy,
    });
    console.log("Created published MockTest:", test._id.toString());
  } else {
    test.questionIds = questionIds;
    test.durationMinutes = 90;
    test.isPublished = true;
    await test.save();
    console.log("Updated published MockTest:", test._id.toString());
  }

  console.log(
    `Done! Inserted: ${inserted}, Reused: ${reused}, Total in test: ${questionIds.length}`
  );
  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error("Seed failed:", err);
  await mongoose.disconnect();
  process.exit(1);
});
