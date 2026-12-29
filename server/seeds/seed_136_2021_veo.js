import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC VEO 2021 (136/2021-M Final Key)";
const EXAM_YEAR = 2021;
const MOCK_TEST_TITLE =
  "VEO 2021 (136/2021-M) — Official PYQ Mock Test (100 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 109–125, Code A).
// Post: Village Extension Officer Gr II (Rural Development, 27-Dec-2021).
// Official Final Answer Key (page 125, Code A). Duration: 75 min.
// Zero deleted questions — all 100 official questions included (Q81–Q100 cover Kerala schemes & Panchayati Raj).
const QUESTIONS = [
  // Q1–Q13 (pages 111–112)
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ ഉത്തരം കണ്ടെത്തുക.\n1) കേരളത്തിലെ ഔഷധസസ്യങ്ങളെക്കുറിച്ച് എഴുതിയ ഗ്രന്ഥമാണ് ഹോർത്തൂസ് മലബാറിക്കസ്.\n2) ഡച്ച് ഗവർണർ ആയ വാൻറീഡ് ആണ് ഈ ഗ്രന്ഥം രചിച്ചത്.\n3) ഈ ഗ്രന്ഥത്തിന് അനുബന്ധമായി തയ്യാറാക്കിയതാണ് പ്രയോഗസമുച്ചയം.\n4) 1678 നും 1703 നും ആംസ്റ്റർ ഡാമിൽ നിന്നാണ് ഈ ഗ്രന്ഥം പുറത്തിറക്കിയത്.", options: ["4, 3, 2", "2, 3, 4", "1, 2, 4", "1, 2, 3"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തെറ്റായ ജോഡി അടയാളപ്പെടുത്തുക.\n1) ലാറ്റിനമേരിക്കൻ വിപ്ലവം — സൈമൺ ബൊളിവർ\n2) റഷ്യൻ വിപ്ലവം — ലെനിൻ\n3) മഹത്തായ വിപ്ലവം — ജെയിംസ് II\n4) ഫ്രഞ്ചുവിപ്ലവം — ആർതർ വെല്ലസ്ലി", options: ["1, 3, 4", "1, 2, 3", "2, 3, 4", "4, 3, 2"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി തിരഞ്ഞെടുക്കുക.\n1) ലോങ് വാക് ടു ഫ്രീഡം — a) ഹെൻറി ഡ്യൂനന്റ്\n2) എ മെമ്മറി ഓഫ് സോൾ ഫെറിനോ — b) അഡോൾഫ് ഹിറ്റ്‌ലർ\n3) മെയിൻ കാംഫ് — c) വിൻസ്റ്റന്റ് ചർച്ചിൽ\n4) മൈ ഏർളി ലൈഫ് — d) നെൽസൺ മണ്ടേല", options: ["1a, 2b, 3c, 4d", "1d, 2a, 3b, 4c", "1a, 2b, 3d, 4c", "1c, 2b, 3a, 4d"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ നിന്ന് ശരിയായ ജോഡി തിരഞ്ഞെടുക്കുക.\n1) പ്രധാനമന്ത്രി വയാവന്ദന യോജന 2017മേയ്‌മാസം ആരംഭിച്ചു.\n2) 60 വയസ്സോ അതിന് മുകളിലോ ഉള്ള സീനിയർ സിറ്റിസണിന് വേണ്ടിയുള്ളതാണ് ഈ പദ്ധതി.\n3) ഉത്തർപ്രദേശിലെ ജോൻപൂർ ജില്ലയിലാണ് ഈ പദ്ധതി തുടങ്ങിയത്.\n4) ഇന്ത്യൻ പൗരന്മാർക്ക് മാത്രമുള്ളതാണീ പദ്ധതി.", options: ["3, 2, 1", "1, 2, 3", "2, 3, 1", "1, 2, 4"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന സംഘടനകൾ രൂപകൊണ്ട ക്രമത്തിൽ ശരിയായ ഓപ്ഷൻ കണ്ടെത്തുക.\n1) ഇന്ത്യൻ അസോസിയേഷൻ.\n2) ബോംബെ പ്രസിഡൻസി അസോസിയേഷൻ.\n3) ഈസ്റ്റ് ഇന്ത്യ അസോസിയേഷൻ\n4) ഓൾ ഇന്ത്യ കിസാൻ സഭ.", options: ["3, 1, 2, 4", "1, 2, 3, 4", "4, 2, 1, 3", "2, 3, 1, 4"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഗോദാവരി നദിയുടെ പോഷകനദി ഏത് ?", options: ["കബനി", "ശബരി", "ഭീമ", "ടെൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ലക്ഷദ്വീപിന്റെ തലസ്ഥാനം.", options: ["മിനിക്കോയ്", "കൽപേനി", "കവരത്തി", "ബംഗാരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഹിമാചൽ പ്രദേശിനെയും ടിബറ്റിനെയും ബന്ധിപ്പിക്കുന്ന ചുരം.", options: ["ഷിപ്കിലാ", "ലിപു ലേഖ്", "സോജിലാ", "നാഥുലാ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ധ്രുവങ്ങളിലെ ഉച്ചമർദ്ദ കേന്ദ്രത്തിൽ നിന്നും ഉപോഷ്ണ മേഖലയിലേക്ക് വീശുന്ന ഹിമകാറ്റ് ഏത് ?", options: ["വാണിജ്യവാതങ്ങൾ", "പ്രാദേശികവാതങ്ങൾ", "പശ്ചിമവാതങ്ങൾ", "ധ്രുവീയ പൂർവവാതങ്ങൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഏറ്റവും കൂടുതൽ തേയില ഉത്പാദിപ്പിക്കുന്ന സംസ്ഥാനം.", options: ["കേരളം", "കർണ്ണാടക", "അസം", "അരുണാചൽ പ്രദേശ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ദാദാഭായ് നവറോജിയുടെ പുസ്തകമേത് ?", options: ["പ്ലാൻഡ് ഇക്കോണമി ഫോർ ഇന്ത്യ", "വെൽത്ത് ഓഫ് നേഷൻസ്", "പോവർട്ടി ആൻഡ് അൺബ്രിട്ടീഷ് റൂൾ ഇൻ ഇന്ത്യ", "പോവർട്ടി ആൻഡ് ഫാമിൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "നീതി ആയോഗിന്റെ ഇപ്പോഴത്തെ വൈസ് ചെയർമാൻ ആരാണ് ?", options: ["രമേശ് ചന്ദ്", "വി. കെ. പോൾ", "വി. കെ. സരസ്വത്", "രാജീവ് കുമാർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ പഞ്ചവത്സര പദ്ധതികളുമായി ബന്ധപ്പെട്ട് താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ തെറ്റായത് കണ്ടെത്തുക.", options: ["‘ഗരീബി ഹാഠാവോ’എന്ന മുദ്രാവാക്യം നാലാം പഞ്ചവത്സര പദ്ധതിയുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു.", "രണ്ടാം പഞ്ചവത്സര പദ്ധതി മഹാലനോബിസ് മാതൃക അനുസരിച്ചാണ് നടപ്പാക്കിയത്.", "1966 മുതൽ 1969 വരെയുള്ള കാലഘട്ടം ഇന്ത്യയിൽ പ്ലാൻ ഹോളിഡേ എന്നറിയപ്പെടുന്നു.", "1978 ൽ ഇന്ത്യയിൽ റോളിങ്ങ് പ്ലാൻ നടപ്പിലാക്കി."], correctOptionIndex: 0 },
  // Q14–Q43 (pages 113–116)
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\n1) 1949 ൽ റിസർവ്വ് ബാങ്ക് ഓഫ് ഇന്ത്യ ദേശസാൽക്കരിച്ചു.\n2) 1969 ൽ 14 ബാങ്കുകൾ ദേശസാൽക്കരിച്ചു.\n3) 1980 ൽ 6 സ്വകാര്യ മേഖല ബാങ്കുകൾ ദേശസാൽക്കരിച്ചു.\n4) റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യക്ക് പുറമെ ഇപ്പോൾ ഇന്ത്യയിൽ 20 ദേശസാൽകൃത ബാങ്കുകൾ ഉണ്ട്.", options: ["1 & 2", "1, 2, 3 & 4", "1 മാത്രം", "1, 2 & 3"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക.\n1) പുതിയ സാമ്പത്തിക നയം — I) 1950\n2) ആസൂത്രണ കമ്മീഷൻ സ്ഥാപിതമായി — II) 1982\n3) നബാർഡ് നിലവിൽ വന്നു — III) 2015\n4) നീതി ആയോഗ് — IV) 1991", options: ["1-I, 2-III, 3-IV, 4-II", "1-IV, 2-I, 3-II, 4-III", "1-I, 2-II, 3-III, 4-IV", "1-IV, 2-II, 3-I, 4-III"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടന ബ്രിട്ടനിൽ നിന്നും കടം കൊണ്ട വ്യവസ്ഥകൾ തിരിച്ചറിയുക.", options: ["നിയമവാഴ്ച, മൗലികാവകാശങ്ങൾ", "പാർലമെന്ററി ഭരണസമ്പ്രദായം, നിയമവാഴ്ച", "മൗലികാവകാശങ്ങൾ, അർദ്ധഫെഡറൽ സമ്പ്രദായം", "അവശിഷ്ടാധികാരങ്ങൾ, റിപ്പബ്ലിക്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഉപരാഷ്ട്രപതിയെ തെരഞ്ഞെടുക്കുന്നത് ആരെല്ലാമാണ് ?", options: ["ലോക്സഭയും രാജ്യസഭയും ചേർന്ന്", "രാഷ്ട്രപതിയും ലോക്സഭയും ചേർന്ന്", "രാഷ്ട്രപതിയും രാജ്യസഭയും ചേർന്ന്", "ലോക്സഭയും രാജ്യസഭയും സംസ്ഥാനനിയമസഭകളും ചേർന്ന്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പഞ്ചായത്ത് രാജ് സമ്പ്രദായവുമായി ബന്ധപ്പെട്ടു നിൽക്കുന്ന രണ്ടു വ്യക്തിത്വങ്ങളെ തിരിച്ചറിയുക.", options: ["ബി. പി. മണ്ഡൽ, കാക്കാ കലേൽക്കർ", "ഫസൽ അലി, സർദാർ കെ. എം. പണിക്കർ", "ആർ. എസ്. സർക്കാരിയ, ബി. ശിവരാമൻ", "അശോക്മേത്ത, ബൽവന്ത് റായ് മേത്ത"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "നിർദ്ദേശക തത്വങ്ങളിൽ പെടാത്തവ കണ്ടുപിടിക്കുക.", options: ["മദ്യനിരോധനവും കുടിൽ വ്യവസായങ്ങളുടെ വികസനവും", "ഏകീകൃത സിവിൽ കോഡും അന്താരാഷ്ട്ര സമാധാനവും സുരക്ഷിതത്വവും", "നിയമത്തിനു മുന്നിലുള്ള സമത്വവും വിവേചനങ്ങളിൽ നിന്നുള്ള സംരക്ഷണവും", "ഗ്രാമപഞ്ചായത്തുകളുടെ രൂപീകരണവും തുല്യജോലിക്ക് തുല്യവേതനവും"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേന്ദ്രഗവൺമെന്റ് “ദേശീയ വിദ്യാഭ്യാസ നയം 2020” ന് (NEP 2020) അംഗീകാരം നൽകിയ വർഷം തിരിച്ചറിയുക.", options: ["2020 ജൂൺ 29", "2021 ജൂൺ 29", "2020 ജൂലായ് 29", "2021 ജൂലായ് 20"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കിഫ്ബി (KIIFB) യുടെ പൂർണ്ണരൂപം കണ്ടുപിടിക്കുക.", options: ["കേരളാ ഇൻഡസ്ട്രിയൽ ഇൻവെസ്റ്റ്മെന്റ് ഫണ്ട് ബോർഡ്", "കേരളാ ഇൻഫ്രാസ്ട്രക്ചർ ഇൻവെസ്റ്റ്മെന്റ് ഫണ്ട് ബോർഡ്", "കേരളാ ഇൻഡസ്ട്രിയൽ ഇൻവെസ്റ്റ്മെന്റ് ഫിനാൻഷ്യൽ ബോർഡ്", "കേരളാ ഇൻഫ്രാസ്ട്രക്ചർ ആന്റ് ഇൻഡസ്ട്രിയൽ ഫിനാൻഷ്യൽ ബോർഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളാ സർക്കാരിന്റെ അവയവദാന പദ്ധതിയുടെ പേരും അതിന്റെ ഗുഡ്‌വിൽ അംബാസിഡറേയും തിരിച്ചറിയുക.", options: ["മൃതസഞ്ജീവനി : മമ്മൂട്ടി", "സഞ്ജീവനി : മഞ്ജു വാര്യർ", "മൃതസഞ്ജീവനി : മോഹൻലാൽ", "സഞ്ജീവനി : ടൊവിനോ തോമസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ നിലവിൽ വന്ന വർഷം കണ്ടുപിടിക്കുക.", options: ["1998 ഡിസംബർ", "1993 ഡിസംബർ", "1996 ഡിസംബർ", "1995 ജനുവരി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മുസിരിസ് പൈതൃക പദ്ധതി പ്രദേശങ്ങൾ കേരളത്തിൽ ഏതു ജില്ലകളിലായി വ്യാപിച്ചു കിടക്കുന്നു ?", options: ["ആലപ്പുഴ, എറണാകുളം", "എറണാകുളം, തൃശൂർ", "തൃശൂർ, പാലക്കാട്", "പാലക്കാട്, കോഴിക്കോട്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യനിൽ ന്യൂമോണിയ ബാധിക്കുന്നത് ഏത് ശരീരഭാഗത്തെയാണ് ?", options: ["കരൾ", "ശ്വാസകോശം", "തലച്ചോർ", "വൃക്ക"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യനിൽ നിറങ്ങളെ തിരിച്ചറിയാൻ സഹായിക്കുന്ന കണ്ണിലെ പ്രകാശഗ്രാഹി ഏത് ?", options: ["കോർണിയ", "റോഡ്കോശങ്ങൾ", "കോൺകോശങ്ങൾ", "ഐറിസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് രോഗത്തെയാണ് “ഹാൻസെൻസ് രോഗം” എന്ന് അറിയപ്പെടുന്നത് ?", options: ["കുഷ്ഠരോഗം", "ക്ഷയരോഗം", "ഡിഫ്തീരിയ", "എയ്ഡ്സ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യ ശരീരത്തിലെ ഏറ്റവും വലിയ ഗ്രന്ഥി ഏത് ?", options: ["തൈമസ്", "പിയൂഷഗ്രന്ഥി", "പാൻക്രിയാസ്", "കരൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യനിൽ വിറ്റാമിൻ എ യുടെ അഭാവത്തിൽ ഉണ്ടാകുന്ന രോഗമേത് ?", options: ["നിശാന്ധത", "ദീർഘദൃഷ്ടി", "തിമിരം", "വിഷമദൃഷ്ടി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏറ്റവും ചെറിയ യൂണിറ്റ് ഏത് ?", options: ["മില്ലി മീറ്റർ", "ഫെർമി", "ആങ്സ്ട്രം", "മീറ്റർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മഴവില്ല് ഉണ്ടാകുന്നത് പ്രകാശത്തിന്റെ ഏതെല്ലാം പ്രതിഭാസങ്ങൾ മൂലമാണ് ?", options: ["അപവർത്തനം, പ്രകീർണ്ണനം", "ആന്തരപ്രതിപതനം, വിസരണം, പ്രകീർണ്ണനം", "അപവർത്തനം, ആന്തരപ്രതിപതനം, പ്രകീർണ്ണനം", "അപവർത്തനം, വിസരണം, ആന്തരപ്രതിപതനം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2021 ആഗസ്റ്റിൽ ISRO വിക്ഷേപിച്ച ബഹിരാകാശ പേടകത്തിന്റെ പേര് ?", options: ["EOS – 03", "CMS – 01", "GSAT – 30", "RISAT – 2B"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ലായനിയിലേക്ക് ഒരു ആസിഡ് ചേർക്കുമ്പോൾ ലായനിയുടെ pH മൂല്യം.", options: ["കൂടുന്നു", "കുറയുന്നു", "ആദ്യം കൂടുകയും പിന്നെ കുറയുകയും ചെയ്യുന്നു", "മാറ്റം വരുന്നില്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "———— “രാസവസ്തുക്കളുടെ രാജാവ്”എന്ന പേരിൽ അറിയപ്പെടുന്നു.", options: ["സോഡിയം ക്ലോറൈഡ്", "ഹൈഡ്രോക്ലോറിക് ആസിഡ്", "കോപ്പർ സൾഫേറ്റ്", "സൾഫ്യൂരിക് ആസിഡ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പ്രപഞ്ചത്തിൽ ഏറ്റവും കൂടുതൽ കാണപ്പെടുന്ന മൂലകം.", options: ["ഹൈഡ്രജൻ", "കാർബൺ", "ഓക്സിജൻ", "ഹീലിയം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ കേരള സാഹിത്യ അക്കാദമിയുടെ പ്രസിദ്ധീകരണങ്ങൾ ഏവ ?\n1) സാഹിത്യ ലോകം.\n2) സാഹിത്യ വിമർശനം.\n3) സാഹിത്യ ചക്രവാളം.\n4) മലയാളം ലിറ്റററി സർവേ", options: ["1, 2 എന്നിവ", "1, 2, 3 എന്നിവ", "1, 2, 4 എന്നിവ", "1, 3, 4 എന്നിവ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "‘ഞാൻ’ എന്ന ആത്മകഥ എഴുതിയത്.", options: ["എൻ. എൻ. പിള്ള", "ജി. പി. പിള്ള", "തകഴി ശിവശങ്കരപ്പിള്ള", "ജി. ശങ്കരപ്പിള്ള"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സ്വദേശാഭിമാനി പത്രം സ്ഥാപിച്ചതാര് ?", options: ["വക്കം അബ്ദുൽ ഖാദർ", "വക്കം അബ്ദുൽ ഖാദർ മൗലവി", "കെ. രാമകൃഷ്ണപിള്ള", "കെ. ബാലകൃഷ്ണൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള ചലച്ചിത്ര അക്കാദമി സംഘടിപ്പിക്കുന്ന അന്താരാഷ്ട്ര ചലച്ചിത്രമേള (iffk)യിൽ ഏറ്റവും മികച്ച ചിത്രത്തിന് ലഭിക്കുന്ന പുരസ്കാരം.", options: ["ജെ. സി. ഡാനിയേൽ അവാർഡ്", "അരവിന്ദൻ പുരസ്കാരം", "സുവർണ മയൂരം", "സുവർണ ചകോരം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മാരിയപ്പൻ തങ്കവേലു – ഏത് മേഖലയിൽ അറിയപ്പെടുന്നു ?", options: ["ശാസ്ത്രം", "സിനിമ", "സ്പോർട്സ്", "സംഗീതം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2021 ൽ യു. എസ്. ഓപ്പൺ ടെന്നീസ് വനിതാ വിഭാഗം ചാമ്പ്യൻ ആര് ?", options: ["എമ്മാ റഡുകാനു", "നവോമി ഒസാക്ക", "ലെയ്ല ഫെർണാണ്ടസ്", "വീനസ് വില്യംസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ പോയിന്റിംഗ് ഉപകരണം അല്ലാത്തത് ഏത് ?", options: ["മൗസ്", "ടച്ച് സ്ക്രീൻ", "ബാർ കോഡ് റീഡർ", "ജോയ് സ്റ്റിക്ക്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു പ്രോഗ്രാമിംഗ് ഭാഷയിൽ പ്രഖ്യാപന പ്രസ്താവനകൾ ഉപയോഗിക്കുന്നത് എന്തിനാണ് ?", options: ["ഒരു വേരിയബിളിലേക്ക് വില നൽകുന്നതിന്", "മെമ്മറിയിൽ ഡാറ്റ സംഭരിക്കുന്നതിന്", "വേരിയബിളിന്റെ വില ഉപഭോക്താവിനോട് പ്രഖ്യാപിക്കുന്നതിന്", "ഉപഭോക്തൃ നിർവ്വചിത വാക്കുകൾ നിർവ്വചിക്കുന്നതിന്"], correctOptionIndex: 3 },
  // Q44–Q80 (pages 117–120)
  { subjectCode: "general-knowledge", questionMl: "കേബിൾ ടി.വി. ശൃംഖല ഏതുതരം നെറ്റ്‌വർക്കിന് ഉദാഹരണമാണ് ?", options: ["ലോക്കൽ ഏരിയ നെറ്റ്‌വർക്ക്", "മെട്രോ പൊളിറ്റൻ ഏരിയ നെറ്റ്‌വർക്ക്", "വൈഡ് ഏരിയ നെറ്റ്‌വർക്ക്", "പീർ ടു പീർ നെറ്റ്‌വർക്ക്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ജനപ്രിയമായ ഒരു മൈക്രോബ്ലോഗിങ്ങ് സൈറ്റ് ആണ്.", options: ["facebook.com", "twitter.com", "whatsapp", "instagram.com"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നതിൽ വിവരാവകാശ നിയമത്തിന്റെ പരിധിയിൽ വരാത്തത് ഏത് ?", options: ["മന്ത്രിസഭാ തീരുമാനങ്ങൾ", "രാജ്യസുരക്ഷയെ സംബന്ധിക്കുന്ന വിവരങ്ങൾ", "15 വർഷം പഴക്കമുള്ള രേഖകൾ", "അർദ്ധ സർക്കാർ സ്ഥാപനങ്ങളിലെ വിവരങ്ങൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിരോധന നിയമപ്രകാരം പരാതിക്കാരിയ്ക്കു ലഭിക്കുന്ന നിയമ പരിഹാരങ്ങളിൽ പെടാത്തത് ഏത് ?", options: ["താമസ സൗകര്യം", "സംരക്ഷണം", "നഷ്ട പരിഹാരം", "വിവാഹ മോചനം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംസ്ഥാന ചീഫ് ഇൻഫർമേഷൻ കമ്മീഷണർ.", options: ["സിബി മാത്യു", "വിശ്വാസ് മേത്ത", "ലോക്‌നാഥ് ബെഹ്റ", "വിൻസൻ എം. പോൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മുതിർന്ന പൗരന്മാരുടെ സംരക്ഷണ നിയമപ്രകാരം ഒരാളെ മുതിർന്ന പൗരനായി കണക്കാക്കുന്നതിനുള്ള പ്രായപരിധി.", options: ["70 വയസ്സ്", "65 വയസ്സ്", "60 വയസ്സ്", "56 വയസ്സ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നതിൽ ഉപഭോക്തൃ നിയമത്തിന്റെ പരിധിയിൽ വരാത്തത് ഏത് ?", options: ["ആശുപത്രി-രോഗിബന്ധം", "ഇൻഷുറൻസ് കമ്പനിയും ഇൻഷുർ ചെയ്ത വ്യക്തിയും തമ്മിലുള്ള ബന്ധം", "വിദ്യാഭ്യാസ സ്ഥാപനവും വിദ്യാർത്ഥിയുമായുള്ള ബന്ധം", "ഉല്പാദകനും വിതരണക്കാരനും തമ്മിലുള്ള ബന്ധം"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(−1)¹³⁸ + (−1)⁵²¹ + (1)³⁶⁰ + (1)⁻²⁰⁰ =", options: ["0", "−1", "1", "2"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "25 കിലോഗ്രാമിന്റെ എത്ര ശതമാനമാണ് 3.5 കി. ഗ്രാം ?", options: ["14%", "10%", "28%", "0.1%"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രണ്ടു സംഖ്യകളുടെ തുക 75 ഉം അവയുടെ വ്യത്യാസം 20 ഉം ആണ്. എങ്കിൽ ആ സംഖ്യകളുടെ വർഗ്ഗത്തിന്റെ വ്യത്യാസം എന്ത് ?", options: ["1500", "5225", "5625", "3025"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു വൃത്തത്തിന്റെ വ്യാസവും പരിധിയും തമ്മിലുള്ള അംശബന്ധം.", options: ["π : 1", "π : 2", "1 : π", "2 : π"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "അവധികാലത്ത് ബന്ധുവീട്ടിൽ പോയ രാമു ആ വീട്ടിലെ മാവിൽ നിന്നും ആദ്യത്തെ ദിവസം 21ഉം, രണ്ടാമത്തെ ദിവസം 19 ഉം, മൂന്നാമത്തെ ദിവസം 17ഉം അങ്ങനെ അവസാനത്തെ ദിവസം 5 ഉം മാങ്ങകൾ വീതം പറിക്കുന്നു. എങ്കിൽ രാമു പറിച്ച മൊത്തം മാങ്ങകളുടെ എണ്ണം ?", options: ["261", "117", "107", "100"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "മറ്റുള്ളവയിൽ നിന്നും വ്യത്യസ്തമായ അക്ഷരക്കൂട്ടം ഏത് ?", options: ["CEB", "UVT", "SUR", "HJG"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "‘<’ എന്നത് ‘+’ നെയും ; ‘≠’ എന്നത് ‘−’ നെയും ; ‘#’ എന്നത് ‘÷’ നെയും ; ‘>’ എന്നത് ‘×’ നെയും ; ‘∝’ എന്നത് ‘=’ നെയും ; സൂചിപ്പിക്കുന്നുവെങ്കിൽ ; താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായത് ഏത് ?", options: ["4 > 1 ≠ 9 # 3 < 4 ∝ −4", "4 > 1 ≠ 9 # 3 < 4 ∝ 12", "4 > 1 ≠ 9 # 3 < 4 ∝ −3", "4 > 1 ≠ 9 # 3 < 4 ∝ 5"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ വീട്ടിൽ നിന്നും വടക്കോട്ട് യാത്ര ആരംഭിച്ചു. പിന്നീട് വലത്തോട്ടും അതിനെ തുടർന്ന് ഇടത്തോട്ടും തിരിഞ്ഞ് യാത്ര തുടർന്നാൽ ഏതു ദിക്കിലേക്കായിരിക്കും അയാൾ ഇപ്പോൾ യാത്ര ചെയ്യുന്നത് ?", options: ["കിഴക്കോട്ട്", "പടിഞ്ഞാറോട്ട്", "വടക്കോട്ട്", "തെക്കോട്ട്"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2021ജനുവരി 1 വെള്ളിയാഴ്ചയാണെങ്കിൽ 2021ഫെബ്രുവരി 1 ഏതു ദിവസമായിരിക്കും ?", options: ["തിങ്കൾ", "ശനി", "വെള്ളി", "വ്യാഴം"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിലെ സമയം 4 : 20 എങ്കിൽ അതിലെ മണിക്കൂർ മിനിറ്റ് സൂചികൾക്കിടയിലുള്ള കോണളവെത്ര ?", options: ["15°", "20°", "5°", "10°"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Please bottle all these strawberries after washing and drying (Identify the underlined word's part of speech: bottle).", options: ["noun", "verb", "adjective", "none of these"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Nowadays, trucks of this company ———— preferred by most of the drivers.", options: ["are", "is", "had been", "none of these"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "The questions in the exam will be confined ———— the syllabus prescribed.", options: ["on", "in", "of", "none of these"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "If they ———— the market in time, they could get fresh vegetables.", options: ["reach", "had reached", "reached", "none of these"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "John has never had a quarrel with his wife, ———— ? (Select the suitable question tag).", options: ["has he", "hasn't he", "had he", "none of these"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "She made the announcement in camera (Choose the word which can replace the one underlined: in camera).", options: ["publicly", "proudly", "to the media", "none of these"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "We were surprised by his temerity (Select the word which has the same meaning as the one underlined: temerity).", options: ["generosity", "carefulness", "rashness", "none of these"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "John is a person who hates women (Select the one word equivalent to the underlined part: person who hates women).", options: ["philogynist", "gynephile", "misandrist", "none of these"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Select the correctly spelt word(s) :\na) Cadaver   b) Superintendent", options: ["a only", "b only", "both", "neither"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Affluent patients go to this hospital (Choose the word opposite to the one underlined: Affluent).", options: ["Intelligent", "Poor", "Stupid", "None of these"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "വിദുഷി എന്ന പദത്തിന് അനുയോജ്യമായ പുല്ലിംഗ രൂപം ഏത് ?", options: ["വിദ്വാൻ", "ആചാര്യൻ", "പണ്ഡിതൻ", "വിദുരൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "പൂജകബഹുവചനത്തിന് ഉദാഹരണം ഏത് ?", options: ["അധ്യാപകർ", "ആചാര്യന്മാർ", "വൈദ്യർ", "ഡോക്ടർ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ തന്നിട്ടുള്ള വാക്കുകളിൽ തേനിന് പര്യായം അല്ലാത്ത പദം ഏത് ?", options: ["മധു", "മധുപൻ", "പീയൂഷം", "അമൃതം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "വാഗതീതം പിരിച്ചെഴുതുന്നതെങ്ങനെ ?", options: ["വാഗ് + അതീതം", "വാക്ക് + അതീതം", "വാക് + അതീതം", "വാഗ + തീതം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "കേവല ക്രിയയ്ക്ക് ഉദാഹരണം അല്ലാത്തത് ഏത് ?", options: ["പഠിക്കുന്നു", "ചിരിക്കുന്നു", "ഓടുന്നു", "ഉറക്കുന്നു"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "സ്നേഹധനൻ ഏത് സമാസം ആണ് ?", options: ["തൽപുരുഷൻ", "ബഹുവ്രീഹി", "കർമ്മധാരയൻ", "ദ്വന്ദ്വസമാസം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിട്ടുള്ളവയിൽ ഒരെണ്ണം വർഗ്ഗാക്ഷരങ്ങളുടെ ചില്ലാണ്. ഏതാണത് ?", options: ["ൻ", "ർ", "ൾ", "ൽ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "പ്രേക്ഷകൻ എന്ന പദത്തിന് കാഴ്ചക്കാരൻ എന്നാണ് അർത്ഥം. എന്നാൽ പ്രേഷകൻ എന്ന പദത്തിന് എന്താണർത്ഥം ?", options: ["പറഞ്ഞയച്ചവൻ", "കേൾക്കുന്നവൻ", "കാണുന്നവൻ", "കാണപ്പെട്ടവൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "സന്ധി അനുസരിച്ച് കൂട്ടത്തിൽ പെടാത്ത പദം ഏത് ?", options: ["തിരശ്ശീല", "മടിശ്ശീല", "കുടശ്ശീല", "പട്ടുശീല"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിട്ടുള്ള വാക്യങ്ങളിൽ ഏതിലാണ് കണ്ണടയ്ക്കുക എന്നതിന് ആ ക്രിയ തീരെ പ്രകടമല്ലാത്തത് ?", options: ["ഞാൻ മുഖത്ത് ഊതിയപ്പോൾ കുട്ടി കണ്ണടച്ചു.", "ആദ്യമൊക്കെ മകൻ കക്കാൻ പോകുമ്പോൾ അമ്മ കണ്ണടയ്ക്കുമായിരുന്നു.", "അച്ഛൻ കണ്ണടച്ചതിനുശേഷമാണ് കുട്ടി ഇത്ര വഷളായത്.", "പതിനാലുവർഷം ലക്ഷ്മണൻ കണ്ണടയ്ക്കാതെ കാത്തിരുന്നത് കൊണ്ടാണ് രാമന് ശത്രുഭയം കൂടാതെ കാട്ടിൽ കഴിച്ചുകൂട്ടാൻ കഴിഞ്ഞത്."], correctOptionIndex: 2 },
  // Q81–Q100 (pages 121–123 — Kerala Governance, Panchayati Raj & Welfare Schemes)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ പഞ്ചായത്ത്‌രാജ് സ്ഥാപനങ്ങൾക്ക് ഭരണഘടനാ പദവി ലഭിച്ചത് ഏത് ഭേദഗതിയിലൂടെയാണ് ?", options: ["അറുപത്തിമൂന്നാം ഭരണഘടനാ ഭേദഗതി", "എഴുപത്തിമൂന്നാം ഭരണഘടനാ ഭേദഗതി", "എഴുപത്തിനാലാം ഭരണഘടനാ ഭേദഗതി", "എൺപത്തിനാലാം ഭരണഘടനാ ഭേദഗതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അന്ത്യോദയ അന്നയോജന (AAY) ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["കുടിവെള്ളം", "ആരോഗ്യ ഇൻഷുറൻസ്", "വീട്", "ഭക്ഷ്യ ധാന്യം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കണക്റ്റിവിറ്റി ഇല്ലാത്ത ഗ്രാമങ്ങളെ തമ്മിൽ ബന്ധിപ്പിക്കുന്നതിനു റോഡ് നിർമ്മിക്കുക എന്ന ലക്ഷ്യത്തോടെ ആവിഷ്ക്കരിച്ചിട്ടുള്ള കേന്ദ്രാവിഷ്കൃത പദ്ധതി ഏത് ?", options: ["ഇന്റഗ്രേറ്റഡ് റൂറൽ ഡെവലപ്മെന്റ് പ്രോഗ്രാം (IRDP)", "പ്രധാനമന്ത്രി ആവാസ് യോജന (PMAY)", "പ്രധാനമന്ത്രി ഗ്രാമ സഡക് യോജന (PMGSY)", "ദേശീയ ഗ്രാമീണ ഉപജീവന ദൗത്യം (NRLM)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യക്കു സ്വാതന്ത്ര്യം കിട്ടുന്നതിന് മുൻപുള്ള ഒരു ഗ്രാമ വികസന പരീക്ഷണം ഏത് ?", options: ["ശ്രീനികേതൻ പ്രൊജക്ട്", "ജവഹർ റോസ്ഗാർ യോജന", "നാഷണൽ റൂറൽ എംപ്ലോയ്മെന്റ് പ്രോഗ്രാം", "ഇന്റഗ്രേറ്റഡ് റൂറൽ ഡെവലപ്മെന്റ് പ്രോഗ്രാം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സ്വതന്ത്രാനന്തര ഭാരതത്തിലെ ആദ്യകാല ഗ്രാമവികസന പരീക്ഷണങ്ങളിൽ ഒന്ന് താഴെ പറയുന്നവയിൽ ഏതാണ് ?", options: ["ഗർഗാവോൺ പ്രോജക്ട്", "മാർത്താണ്ഡം പ്രോജക്ട്", "ഗാന്ധിയൻ പരീക്ഷണം", "നീലോക്കേരി പ്രോജക്ട്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ കമ്മ്യൂണിറ്റി ഡെവലപ്മെന്റ് പ്രോഗ്രാം ആരംഭിച്ച വർഷം.", options: ["1950", "1952", "1954", "1962"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് പദ്ധതി പുനരാവിഷ്ക്കരിച്ചാണ് പ്രധാനമന്ത്രി ആവാസ് യോജന – ഗ്രാമീൺ പദ്ധതിക്ക് രൂപം നൽകിയത് ?", options: ["രാജീവ് ആവാസ് യോജന", "വാല്മീകി അംബേദ്കർ ആവാസ് യോജന", "ഇന്ദിര ആവാസ് യോജന", "ഇന്റഗ്രേറ്റഡ് ഹൗസിംഗ് ആൻഡ് സ്ലം ഡെവലപ്മെന്റ് പ്രോഗ്രാം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "മഹാത്മാഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതിയിലെ അവിദഗ്ദ തൊഴിലിനുള്ള വേതനത്തിന്റെ 2021 ഏപ്രിൽ 1 മുതലുള്ള കേരളത്തിലെ നിരക്ക് ?", options: ["291രൂപ", "289 രൂപ", "315 രൂപ", "294 രൂപ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏതു മുഖ്യ പദ്ധതിയുടെ ഉപഘടകമാണ് ‘മഹിളാ കിസാൻ സശാക്തീകരണ പരിയോജന’ ?", options: ["പ്രധാനമന്ത്രി ഗ്രാമ സഡക് യോജന (PMGSY)", "സ്വച്ഛ് ഭാരത് മിഷൻ (SBM)", "സ്വർണജയന്തി ഗ്രാമ സ്വരോസ്ഗാർ യോജന (SGSY)", "ദേശീയ ഗ്രാമീണ ഉപജീവന ദൗത്യം (NRLM)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഏതു പദ്ധതി പുനരാവിഷ്ക്കരിച്ചാണ് ദേശീയ ഗ്രാമീണ ഉപജീവന ദൗത്യത്തിന് (NRLM) രൂപം നൽകിയത് ?", options: ["സ്വർണജയന്തി ഗ്രാമ സ്വരോസ്ഗാർ യോജന", "ജവഹർ റോസ്ഗാർ യോജന", "നാഷണൽ ഫുഡ് ഫോർ വർക്ക് പ്രോഗ്രാം", "ഇന്ദിര ആവാസ് യോജന"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലൈഫ് മിഷൻ ഭവന പദ്ധതി കേരളസർക്കാരിന്റെ ഏത് മുഖ്യപദ്ധതിയുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["സുഭിക്ഷ കേരളം പദ്ധതി", "നവകേരളം കർമ്മ പദ്ധതി", "വിശപ്പ് രഹിത കേരളം പദ്ധതി", "വയോമിത്രം പദ്ധതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1994-ലെ കേരള പഞ്ചായത്ത് രാജ് നിയമത്തിന്റെ മൂന്നാം പട്ടിക പ്രകാരം ഗ്രാമ പഞ്ചായത്തുകളുടെ അനിവാര്യ ചുമതലയിൽ ഉൾപ്പെടാത്തത് ഏത് ?", options: ["തെരുവ് വിളക്കുകൾ കത്തിക്കുകയും പരിപാലിക്കുകയും ചെയ്യുക", "ജനനവും മരണവും രജിസ്റ്റർ ചെയ്യുക", "കെട്ടിട നിർമ്മാണം നിയന്ത്രിക്കുക", "മുഖ്യമന്ത്രിയുടെ ദുരിതാശ്വാസ നിധിയിൽ നിന്നുള്ള ധനസഹായത്തിന് അർഹരായവരെ കണ്ടെത്തുക."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ജനകീയാസൂത്രണം ആരംഭിച്ചത് ഏതു പഞ്ചവത്സര പദ്ധതി ക്കാലത്താണ് ?", options: ["എട്ടാം പഞ്ചവത്സര പദ്ധതി", "ഒൻപതാം പഞ്ചവത്സര പദ്ധതി", "പത്താം പഞ്ചവത്സര പദ്ധതി", "പതിനൊന്നാം പഞ്ചവത്സര പദ്ധതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗ്രാമപഞ്ചായത്തുകളുടെ വാർഷിക പദ്ധതിക്ക് അംഗീകാരം നല്കുന്നത് ആര് ?", options: ["ബ്ലോക്ക് പഞ്ചായത്ത്", "ജില്ലാ പഞ്ചായത്ത്", "ജില്ലാ ഗ്രാമ വികസന ഏജൻസി", "ജില്ലാ ആസൂത്രണ സമിതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗ്രാമപഞ്ചായത്തുകളിലെ വർക്കിംഗ് ഗ്രൂപ്പുകളുടെ ചുമതല അല്ലാത്തത് ഏത് ?", options: ["പദ്ധതി ആസൂത്രണത്തിന് നേതൃത്വം നൽകുക", "പ്രോജക്ടുകൾ എഴുതി തയ്യാറാക്കുക", "വസ്തു നികുതി (Property Tax) പിരിക്കുക", "അവസ്ഥാ രേഖ (Status Report) തയ്യാറാക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "1994-ലെ കേരള പഞ്ചായത്ത് രാജ് നിയമ പ്രകാരം ഗ്രാമസഭയുടെ യോഗം ചേരേണ്ടത് ?", options: ["കുറഞ്ഞപക്ഷം മൂന്ന് മാസത്തിൽ ഒരിക്കലെങ്കിലും", "കുറഞ്ഞപക്ഷം നാല് മാസത്തിൽ ഒരിക്കലെങ്കിലും", "കുറഞ്ഞപക്ഷം അഞ്ച് മാസത്തിൽ ഒരിക്കലെങ്കിലും", "കുറഞ്ഞപക്ഷം ആറ് മാസത്തിൽ ഒരിക്കലെങ്കിലും"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മഹാത്മാഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതി പ്രകാരം 100 ദിവസത്തെ തൊഴിൽ ലഭിച്ച പട്ടിക വർഗക്കാർക്ക് ഇതിനു പുറമെ 100 ദിവസത്തെ തൊഴിൽ കൂടി ലഭ്യമാക്കുന്നതിന് കേരള സർക്കാർ ആവിഷ്ക്കരിച്ച പദ്ധതിയുടെ പേര് ?", options: ["ഗോത്ര സാരഥി", "ഗദ്ദിക", "ട്രൈബൽ പ്ലസ്", "പി. കെ. കാളൻ പദ്ധതി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാർ കുടുംബശ്രീ മുഖേന നടപ്പാക്കി വരുന്ന ‘അഗതിരഹിത കേരളം പദ്ധതിയുടെ’ ആദ്യകാല പേര്.", options: ["താലോലം", "ആശ്രയ", "കാരുണ്യ", "പ്രത്യാശ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കുടുംബശ്രീ ത്രിതല സംഘടനാ സംവിധാനത്തിന്റെ അടിസ്ഥാന ഘടകത്തിന്റെ പേര്.", options: ["കമ്മ്യൂണിറ്റി ഡെവലപ്മെന്റ് സൊസൈറ്റി", "ഏരിയ ഡെവലപ്മെന്റ് സൊസൈറ്റി", "അയൽക്കൂട്ടം", "വർക്കിംഗ് ഗ്രൂപ്പ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത കേരളം മിഷന്റെ കാര്യത്തിൽ താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായിട്ടുള്ളത് എന്താണ്/ഏതൊക്കെയാണ് ?\n1) ജലസംരക്ഷണം ഹരിത കേരളം മിഷന്റെ ഒരു ഉപ ദൗത്യമാണ്.\n2) ഹരിത കേരളം മിഷന്റെ നേതൃത്വത്തിൽ നടപ്പാക്കിയ ഒരു പരിപാടിയാണ് പച്ചത്തുരുത്ത്.\n3) ഹരിതകേരളം മിഷന് മൂന്ന് ഉപദൗത്യങ്ങളാണുള്ളത്.", options: ["1 ഉം 2 ഉം മാത്രം", "2 ഉം 3 ഉം മാത്രം", "1 ഉം 3 ഉം മാത്രം", "1 ഉം 2 ഉം 3 ഉം മാത്രം"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC VEO (136/2021-M, 27-Dec-2021) Official Final Key",
      testType: "full_mock",
      subjectId: null,
      questionIds,
      durationMinutes: 75,
      marksPerQuestion: 1,
      negativeMark: 0.33,
      isPublished: true,
      createdBy,
    });
    console.log("Created published MockTest:", test._id.toString());
  } else {
    test.questionIds = questionIds;
    test.durationMinutes = 75;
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
