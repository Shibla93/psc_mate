import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2025 (089/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "APO cum Driver General Set 2025 (089/2025-M) — Official PYQ Mock Test (58 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 618–634, Code A)
// Post: Assistant Prison Officer cum Driver - 10th Level Mains (16-Aug-2025)
// Official Final Answer Key (page 634, Code A). Duration: 45 min (58 general Qs).
// Included Q1–Q60 (GK, CA, Science, Maths, RTI Act & Human Rights), excluding:
//   - Q21, Q51 ('X' deleted in Final Key Code A)
//   - Q61–Q100 (Prisons Act, Psychology & Driving/Motor Vehicles section)
const QUESTIONS = [
  // Q1–Q22 (pages 620–622; Q21=X skipped)
  { subjectCode: "general-knowledge", questionMl: "ഏതു വിഭാഗവുമായാണ് മാർത്താണ്ഡവർമ്മ 1741-ൽ കുളച്ചൽ യുദ്ധത്തിൽ ഏർപ്പെട്ടത് ?", options: ["ബ്രിട്ടീഷുകാർ", "ഫ്രഞ്ചുകാർ", "ഡച്ചുകാർ", "പോർച്ചുഗീസുകാർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചൈനയിലെ ലോങ്ങ് മാർച്ച് താഴെപറയുന്നവരിൽ ആരുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["സൺയാത്‌സെൻ", "ചിയാങ് കൈഷേക്ക്", "യുയാൻ ഷിക്കായ്", "മാവോസെതുങ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വ്യാവസായിക വിപ്ലവത്തിനു നേതൃത്വം നൽകിയ യൂറോപ്യൻ രാജ്യം ഏതാണ് ?", options: ["ഇറ്റലി", "ബ്രിട്ടൻ", "ജർമ്മനി", "ഫ്രാൻസ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗാന്ധിജി പങ്കെടുത്ത വട്ടമേശ സമ്മേളനം ഏതായിരുന്നു ?", options: ["ഒന്നാം വട്ടമേശ സമ്മേളനം", "രണ്ടാം വട്ടമേശ സമ്മേളനം", "മൂന്നാം വട്ടമേശ സമ്മേളനം", "ഒന്നാം വട്ടമേശ സമ്മേളനവും മൂന്നാം വട്ടമേശ സമ്മേളനവും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മാറക്കാന ഫുട്ബോൾ സ്റ്റേഡിയം ഏതു രാജ്യത്താണ് ?", options: ["ഫ്രാൻസ്", "അർജന്റീന", "ബ്രസീൽ", "ഇംഗ്ലണ്ട്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\ni. ശിലകളെക്കുറിച്ചുള്ള പഠനം പെഡോളജി എന്നറിയപ്പെടുന്നു.\nii. സമുദ്രങ്ങളുടെ അടിത്തട്ടിലുള്ള ഭൂവൽക്കത്തിന് വൻകരകളിലെ ഭൂവൽക്കത്തിനെക്കാൾ കട്ടി കുറവാണ്.\niii. ട്രോപ്പോസ്ഫിയറിൽ ഉയരം കൂടും തോറും ഊഷ്മാവ് കുറയുന്നു.\niv. സൗരവികിരണങ്ങൾക്ക് ഭൗമവികിരണങ്ങളേക്കാൾ തരംഗദൈർഘ്യം കുറവാണ്.", options: ["i, ii, iii എന്നിവ", "i, ii, iv എന്നിവ", "ii, iii, iv എന്നിവ", "i, iii, iv എന്നിവ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ തെറ്റായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\ni. മാർബിൾ ഒരു തരം ആഗ്നേയ ശിലയാണ്.\nii. ഇന്ത്യയിൽ ടോപ്പോഗ്രഫിക് മാപ്പുകൾ തയ്യാറാക്കുന്നത് അതാത് സംസ്ഥാനങ്ങളാണ്.\niii. ഇന്ത്യയിൽ ഏറ്റവും കൂടുതൽ കാപ്പി ഉല്പാദിപ്പിക്കുന്ന സംസ്ഥാനം കേരളമാണ്.\niv. കൊൽക്കത്ത നഗരം ഹൂഗ്ലി നദിയുടെ തീരത്ത് സ്ഥിതി ചെയ്യുന്നു.", options: ["i, ii, iii, iv എന്നിവ", "i, iii, iv എന്നിവ", "ii, iii, iv എന്നിവ", "i, ii, iii എന്നിവ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കാറ്റിന്റെ ഗതിയെയോ വേഗതയെയോ സ്വാധീനിക്കാത്ത ഘടകം ഏത് ?", options: ["കോറിയോലിസ് ബലം", "വേലി ബലം", "ഘർഷണ ബലം", "മർദ്ദവ്യത്യാസം കാരണം ഉണ്ടാകുന്ന ബലം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ തെറ്റായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\ni. റായ്പ്പൂർ ജാർഖണ്ഡിന്റെ തലസ്ഥാനമാണ്.\nii. പാമ്പാർ കിഴക്കോട്ട് ഒഴുകുന്ന നദിയാണ്.\niii. ഉപദ്വീപീയ ഇന്ത്യയിലെ ഏറ്റവും ഉയരം കൂടിയ കൊടുമുടി ആനമുടിയാണ്.\niv. കേരളത്തിന്റെ ആകെ വിസ്തീർണ്ണത്തിന്റെ 37% പ്രദേശം വനങ്ങളാണ്.", options: ["i, iii എന്നിവ", "i, ii എന്നിവ", "ii, iv എന്നിവ", "i, iv എന്നിവ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "സ്ലിം മിഷൻ ഏതു രാജ്യത്തിന്റെ ചാന്ദ്രദൗത്യമാണ് ?", options: ["ചൈന", "ജപ്പാൻ", "റഷ്യ", "യുണൈറ്റഡ് സ്റ്റേറ്റ്സ് ഓഫ് അമേരിക്ക"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒന്നാം പഞ്ചവൽസര പദ്ധതി രൂപീകരണത്തിൽ പ്രധാന പങ്കുവഹിച്ച മലയാളി", options: ["കെ. എൻ. രാജ്", "അമർത്യ സെൻ", "വി. കെ. ആർ. വി. റാവു", "എം. കുഞ്ഞാമൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കാർഷിക മേഖലാ വികസനം, ചെറുകിട-കുടിൽ വ്യവസായങ്ങളുടെ വികസനം, കൈത്തൊഴിൽ വികസനം തുടങ്ങിയവ ലക്ഷ്യമാക്കി 1982-ൽ നിലവിൽ വന്ന സ്ഥാപനം", options: ["ഗ്രാമീണ ബാങ്ക്", "സ്വയം സഹായ സംഘം", "NABARD", "കുടുംബശ്രീ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'ദാരിദ്ര്യ നിർമ്മാർജ്ജനം', 'ജോലിക്ക് കൂലി ഭക്ഷണം', 'നീതി' എന്നിവ മുഖ്യ ലക്ഷ്യങ്ങളാക്കിയ പഞ്ചവൽസര പദ്ധതി", options: ["ഒന്ന്", "മൂന്ന്", "അഞ്ച്", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "നിതി ആയോഗിന്റെ ഇപ്പോഴത്തെ ഉപാദ്ധ്യക്ഷൻ", options: ["സുമൻ ബെറി", "നരേന്ദ്രമോദി", "അരവിന്ദ് പനഗരിയ", "ഇവരൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത വിപ്ലവത്തിന്റെ നേട്ടങ്ങൾ", options: ["ഭക്ഷ്യക്ഷാമം ഇല്ലാതായി, ഉല്പാദനം വർദ്ധിച്ചു", "സാങ്കേതിക വിദ്യകൾ ഉപയോഗിച്ചതിലൂടെ ഉല്പാദനം വർദ്ധിച്ചു", "ധാന്യശേഖരം വർദ്ധിച്ചു, വിദേശ ആശ്രയത്വം ഇല്ലാതായി", "ഇതെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടന അമേരിക്കൻ ഭരണഘടനയിൽ നിന്നും കടമെടുത്തത് താഴെകൊടുത്തവയിൽ ഏതൊക്കെയാണ് ?\ni. ഭരണഘടന പുനരവലോകനം\nii. സ്പീക്കർ പദവിയും അധികാരങ്ങളും\niii. സ്വതന്ത്ര നീതിന്യായ സംവിധാനം\niv. നിർദ്ദേശക തത്വങ്ങൾ", options: ["i, iv", "i, iii", "ii, iii, iv", "ii, iv"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഹൈക്കോടതികളുടെ റിട്ട് അധികാരം", options: ["അനുച്ഛേദം – 226", "അനുച്ഛേദം – 32", "അനുച്ഛേദം – 250", "അനുച്ഛേദം – 314"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മൗലിക കടമകൾ ഭരണഘടനയിൽ ചേർക്കപ്പെട്ട ഭേദഗതി", options: ["73-ാം ഭേദഗതി", "44-ാം ഭേദഗതി", "42-ാം ഭേദഗതി", "74-ാം ഭേദഗതി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആനുപാതിക പ്രാതിനിധ്യം എന്നതുകൊണ്ട് ഉദ്ദേശിക്കുന്നത്\na. ജയിക്കാൻ ഭൂരിപക്ഷ വോട്ടു വേണം\nb. വോട്ട് സ്ഥാനാർത്ഥിക്ക്\nc. ഒരു സമയം ഒരു സ്ഥാനാർത്ഥിക്ക് വിജയം\nd. വോട്ട് പാർട്ടിക്ക്", options: ["a യും c യും", "b യും d യും", "a യും d യും", "ഇവയെല്ലാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കൺകറന്റ് ലിസ്റ്റിൽ പെടാത്തത് താഴെ പറയുന്നവയിൽ ഏതൊക്കെയാണ് ?\ni. തൊഴിൽ സംഘടനകൾ\nii. പൊതുജനാരോഗ്യം\niii. മൃഗസംരക്ഷണം\niv. മായം ചേർക്കൽ", options: ["i, iv", "ii, iii", "ii, iv", "i, ii"], correctOptionIndex: 1 },
  // Q21 skipped (X in Final Key)
  { subjectCode: "current-affairs", questionMl: "2024 റിപ്പബ്ലിക്ക് ദിന പരേഡിന്റെ തീം എന്താണ് ?", options: ["സ്ത്രീശാക്തീകരണം", "ദാരിദ്ര്യ നിർമ്മാർജ്ജനം", "ഇന്ത്യ ജനാധിപത്യത്തിന്റെ മാതാവ്", "സാങ്കേതികവിദ്യയും നവീകരണവും"], correctOptionIndex: 2 },
  // Q23–Q60 (pages 623–627; Q51=X skipped)
  { subjectCode: "general-knowledge", questionMl: "1975-ൽ ദേശീയ അടിയന്തരാവസ്ഥ പ്രഖ്യാപിച്ചപ്പോൾ കേരളത്തിലെ മുഖ്യമന്ത്രി താഴെ പറയുന്നവയിൽ ആരായിരുന്നു ?", options: ["കെ. കരുണാകരൻ", "സി. അച്യുതമേനോൻ", "പി. കെ. വാസുദേവൻ നായർ", "ഇ. കെ. നായനാർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കുടുംബശ്രീ സംവിധാനത്തിലെ മധ്യതലമായ ADS ഭരണസമിതിയിലെ ആകെ അംഗങ്ങൾ", options: ["ഒൻപത്", "പതിനൊന്ന്", "പതിനഞ്ച്", "ഇരുപത്തിയൊന്ന്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024-ഫെബ്രുവരി, രാജ്യത്തെ ആദ്യ സമ്പൂർണ്ണ ഡിജിറ്റൽ സാക്ഷരത നിയോജക മണ്ഡലമായി പ്രഖ്യാപിക്കപ്പെട്ടത്", options: ["കഴക്കൂട്ടം", "തളിപറമ്പ്", "ആലുവ", "തൃക്കരിപ്പൂർ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇപ്പോഴത്തെ കേരള നിയമസഭ ഡെപ്യൂട്ടി സ്പീക്കർ ആര് ?", options: ["എം. സ്വരാജ്", "എം. എൻ. ഷംസീർ", "ചിറ്റയം ഗോപകുമാർ", "എം. ബി. രാജേഷ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ ഫംഗസ് മൂലമുണ്ടാകുന്ന രോഗം ഏത് ?", options: ["മന്ത്", "മലേറിയ", "വട്ടച്ചൊറി", "ന്യൂമോണിയ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പേശി പ്രവർത്തനങ്ങൾ ഏകോപിപ്പിച്ച് ശരീര തുലനനില പാലിക്കാൻ സഹായിക്കുന്ന തലച്ചോറിന്റെ ഭാഗമേത് ?", options: ["സെറിബെല്ലം", "തലാമസ്", "മെഡുല്ല ഒബ്ലോംഗേറ്റ", "സെറിബ്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "റെറ്റിനോൾ എന്ന പേരിൽ അറിയപ്പെടുന്ന വിറ്റാമിൻ ഏത് ?", options: ["വിറ്റാമിൻ K", "വിറ്റാമിൻ A", "വിറ്റാമിൻ D", "വിറ്റാമിൻ E"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "AI അധിഷ്ഠിത റിയൽ ടൈം ഫോറസ്റ്റ് അലേർട്ട് സിസ്റ്റം ആരംഭിച്ച ആദ്യസംസ്ഥാനം ഏത് ?", options: ["ഉത്തർപ്രദേശ്", "രാജസ്ഥാൻ", "മധ്യപ്രദേശ്", "മഹാരാഷ്ട്ര"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഗ്ലാസ്സ് ദണ്ഡ് സിൽക്ക് കൊണ്ട് ഉരസിയാൽ അത്", options: ["സിൽക്കിൽ നിന്നും ഇലക്ട്രോൺ നേടുന്നു", "സിൽക്കിന് ഇലക്ട്രോൺ നൽകുന്നു", "സിൽക്കിൽ നിന്നും പ്രോട്ടോൺ നേടുന്നു", "സിൽക്കിന് പ്രോട്ടോൺ നൽകുന്നു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭ്രമണ ചലനത്തിൽ ബലത്തിനോട് തുല്യമായത്", options: ["ഊർജ്ജം", "പ്രവൃത്തി", "ജഡത്വം", "ടോർക്ക്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഏറ്റവും ഉയർന്ന വിശിഷ്ട താപധാരിത ഉള്ള പദാർത്ഥത്തിന്റെ പേര്", options: ["ഇരുമ്പ്", "സ്വർണ്ണം", "ജലം", "വെള്ളി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഹൈഡ്രജൻ സ്പെക്ട്രത്തിലെ 'ലൈമെൻ' ശ്രേണി കാണപ്പെടുന്ന മേഖല ഏത് ?", options: ["അൾട്രാ വയലറ്റ് മേഖല", "ദൃശ്യമേഖല", "ഇൻഫ്രാറെഡ് മേഖല", "മൈക്രോവേവ് മേഖല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'അമ്ലമെന്നാൽ ഹൈഡ്രജൻ അയോൺ ദാതാവ്' ആണ് എന്ന ആശയം മുന്നോട്ടു വച്ച ശാസ്ത്രജ്ഞൻ", options: ["ലൂയിസ്", "അറീനിയസ്", "ബ്രോൺസ്റ്റഡ് -ലോറി", "ലാവോസിയർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കാർബണിന്റെ രൂപാന്തരത്തിൽ തെർമോഡൈനാമിക്സ് അനുസരിച്ച് ഏറ്റവും സ്ഥിരതയുള്ള രൂപമേത് ?", options: ["ഫുള്ളറീൻ", "വജ്രം", "ഗ്രാഫൈറ്റ്", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ സാമൂഹിക രാഷ്ട്രീയ നാടക രംഗത്തെ പ്രശസ്ത കലാകാരി നിലമ്പൂർ ആയിഷക്ക് ലഭിച്ച അവാർഡുകൾ ഏതെല്ലാം ?\ni. എസ്. എൽ. പുരം സദാനന്ദൻ പുരസ്ക്കാരം\nii. തോപ്പിൽഭാസി പുരസ്ക്കാരം\niii. കേരള സംഗീതനാടക അക്കാദമി അവാർഡ്\niv. കേരള സംസ്ഥാന ചലച്ചിത്ര അവാർഡ്", options: ["ii, iii എന്നിവ", "i, iii, iv എന്നിവ", "ii, iv എന്നിവ", "ഇവ നാലും ലഭിച്ചിട്ടുണ്ട്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കായികപ്രതിഭകളുടെയും ആത്മകഥകളുടെയും പേര് നൽകിയിരിക്കുന്നതിൽ ശരിയായി യോജിപ്പിച്ച ജോഡി കണ്ടെത്തുക.\ni. സുനിൽ ഗവാസ്കർ — സണ്ണി ഡെയ്സ്\nii. മേരികോം — പ്ലെയിങ്ങ് ഇറ്റ് മൈ വേ\niii. സച്ചിൻ ടെണ്ടുൽക്കർ — അൺബ്രേക്കബിൾ\niv. സൈന നെഹ്‌വാൾ — പ്ലെയിങ്ങ് ടു വിൻ", options: ["i and iv", "i and ii", "ii and iii", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നോവലിന്റെയും നോവലിസ്റ്റിന്റെയും പേരുകൾ ചേർത്തു നൽകിയതിൽ ശരിയായി യോജിപ്പിച്ച ജോഡി കണ്ടെത്തുക.\ni. ബുധിനി — സാറാ ജോസഫ്\nii. മീശ — സുഭാഷ് ചന്ദ്രൻ\niii. റാം C/o ആനന്ദി — അഖിൽ പി. ധർമ്മജൻ\niv. സമുദ്രശില — എസ്. ഹരീഷ്", options: ["ii and iv", "i and ii", "i and iii", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "പ്രമുഖ സാമ്പത്തികശാസ്ത്ര പണ്ഡിതനായിരുന്ന ഡോ. എം. കുഞ്ഞാമനെ സംബന്ധിച്ച് ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\ni. കോട്ടയം ജില്ലയിലെ പാലായിൽ ജനിച്ചു.\nii. 'എതിർ' എന്ന ആത്മകഥക്ക് ലഭിച്ച കേരള സാഹിത്യ അക്കാദമി അവാർഡ് നിരസിച്ചു.\niii. ദീർഘകാലം കേരള സർവകലാശാലയിൽ അധ്യാപകനായിരുന്നു.\niv. 'ഒറ്റയാൾ' എന്ന ഡോക്യുമെന്ററി അദ്ദേഹത്തിന്റെ ജീവിതത്തെ ആസ്പദമാക്കിയുള്ളതാണ്.", options: ["i, iv എന്നിവ", "iii, iv എന്നിവ", "ii, iii എന്നിവ", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "0, 7, 26, 63, _____ എന്ന ശ്രേണിയിലെ അടുത്ത സംഖ്യ ഏത് ?", options: ["121", "124", "130", "125"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "സമയം 4.20 ആണെങ്കിൽ ക്ലോക്കിന്റെ മിനിറ്റ് സൂചിക്കും മണിക്കൂർ സൂചിക്കും ഇടയിലുള്ള കോണളവ് എത്ര ?", options: ["20°", "0°", "5°", "10°"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2001 ജനുവരി 5 വെള്ളിയാഴ്ചയാണെങ്കിൽ 2010 ജനുവരി 5 ഏത് ദിവസമായിരിക്കും ?", options: ["ചൊവ്വ", "ഞായർ", "വെള്ളി", "തിങ്കൾ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ക്ലോക്കിലെ സമയം 5.10 ആണെങ്കിൽ കണ്ണാടിയിലെ പ്രതിബിംബത്തിൽ സമയം എത്രയായിരിക്കും ?", options: ["7.50", "6.50", "6.10", "7.10"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ ഒരു സ്ഥലത്തു നിന്ന് കിഴക്കോട്ട് 60 മീറ്റർ സഞ്ചരിച്ചു. അവിടെ നിന്ന് വലത്തോട്ട് തിരിഞ്ഞ് 80 മീറ്ററും തുടർന്ന് ഇടത്തോട്ട് തിരിഞ്ഞ് 20 മീറ്ററും വീണ്ടും ഇടത്തോട്ട് തിരിഞ്ഞ് 20 മീറ്ററും സഞ്ചരിച്ചു. ഇപ്പോൾ അയാൾ യാത്രയാരംഭിച്ച സ്ഥലത്തു നിന്ന് എത്ര ദൂരത്തായിരിക്കും ?", options: ["100 മീറ്റർ", "180 മീറ്റർ", "120 മീറ്റർ", "140 മീറ്റർ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ചതുരത്തിന്റെ നീളം 30% വർദ്ധിപ്പിക്കുകയും വീതി 30% കുറയ്ക്കുകയും ചെയ്താൽ പരപ്പളവിൽ (area) എന്ത് മാറ്റമുണ്ടാകും ?", options: ["9% കൂടും", "9% കുറയും", "മാറ്റമുണ്ടാകില്ല", "10% കൂടും"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A ഒരു ജോലി 20 ദിവസം കൊണ്ടും B അതേ ജോലി 12 ദിവസം കൊണ്ടും ചെയ്തു തീർക്കും. A, 5 ദിവസം ജോലി ചെയ്തതിന് ശേഷം നിർത്തിപോയി. ബാക്കി ജോലി ചെയ്തു തീർക്കാൻ B ക്ക് എത്ര ദിവസം വേണം ?", options: ["10 ദിവസം", "7 ദിവസം", "8 ദിവസം", "9 ദിവസം"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "15 പേരുടെ ശരാശരി ഭാരം 50 Kg എന്ന് കിട്ടി. പിന്നീട് രണ്ട് പേരുടെ ഭാരങ്ങൾ 48 Kg, 57 Kg എന്ന് രേഖപ്പെടുത്തിയത് തെറ്റാണെന്നും ശരിയായ ഭാരങ്ങൾ 56 Kg, 64 Kg ആണെന്നും മനസ്സിലായി. എങ്കിൽ ശരിയായ ശരാശരി ഭാരം എത്ര ?", options: ["50 Kg", "66 Kg", "51 Kg", "58 Kg"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "12 cm നീളവും 10 cm വീതിയുമുള്ള ഒരു ചതുരത്തിൽ ഉൾക്കൊള്ളിക്കാൻ കഴിയുന്ന ഏറ്റവും വലിയ വൃത്തത്തിന്റെ പരപ്പളവ് (area) എത്ര ?", options: ["100π cm²", "25π cm²", "144π cm²", "36π cm²"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ ഒരു സാധനം 20% നഷ്ടത്തിൽ വിറ്റു. 180 രൂപ വില കൂട്ടി വിറ്റിരുന്നെങ്കിൽ 10% ലാഭം കിട്ടുമായിരുന്നു. അതിന്റെ വാങ്ങിയ വിലയെത്ര ?", options: ["1,800 രൂപ", "1,200 രൂപ", "1,000 രൂപ", "600 രൂപ"], correctOptionIndex: 3 },
  // Q51 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ബി. പി. എൽ. വിഭാഗത്തിൽപ്പെട്ട അപേക്ഷകൻ വിവരാവകാശ നിയമപ്രകാരം ഒടുക്കേണ്ട ഫീസ്", options: ["രണ്ട് രൂപ", "അഞ്ച് രൂപ", "ഫീസ് ഒടുക്കേണ്ടതില്ല", "പത്ത് രൂപ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമപ്രകാരം അധികഫീസ് ഒടുക്കാൻ ആവശ്യപ്പെട്ടാൽ അപേക്ഷകൻ എത്ര ദിവസങ്ങൾക്കുള്ളിൽ ഫീസ് ഒടുക്കണം ?", options: ["30 ദിവസം", "5 ദിവസം", "45 ദിവസം", "കാലയളവ് നിഷ്കർഷിച്ചിട്ടില്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ചീഫ് ഇൻഫർമേഷൻ കമ്മീഷണറുടെ ഔദ്യോഗിക കാലാവധി", options: ["3 വർഷം", "2 വർഷം", "5 വർഷം", "4 വർഷം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമപ്രകാരമുള്ള അപേക്ഷ സ്വീകരിക്കുന്നതിന് വിസമ്മതിക്കുകയോ നിർദ്ദേശിച്ചിട്ടുള്ള സമയപരിധിയിൽ വിവരം നൽകാതിരിക്കുകയോ അഥവാ അപേക്ഷ ഉത്തമവിശ്വാസമില്ലാതെ നിഷേധിക്കുകയോ അഥവാ അറിഞ്ഞുകൊണ്ട് തെറ്റായതും അപൂർണ്ണമായതും തെറ്റിദ്ധരിപ്പിക്കുന്ന വിവരം നൽകുകയോ ഏതെങ്കിലും തരത്തിൽ വിവരം നൽകുന്നതിനെ തടസ്സപ്പെടുത്തുകയോ ചെയ്യുന്ന ഉദ്യോഗസ്ഥർക്ക് നിയമപ്രകാരം ചുമത്തപ്പെടുന്ന പിഴസംഖ്യ എത്രയാണ് ?", options: ["10,000 രൂപ", "20,000 രൂപ", "25,000 രൂപ", "ഒരു ലക്ഷം രൂപ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാർവ്വദേശീയ മനുഷ്യാവകാശ ദിനം", options: ["ജൂൺ 21", "ഡിസംബർ 10", "നവംബർ 26", "ഡിസംബർ 1"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർപേഴ്സണായി നിയമിക്കപ്പെടുന്ന വ്യക്തിയുടെ ഔദ്യോഗിക കാലാവധി", options: ["3 വർഷം", "2 വർഷം", "5 വർഷം", "4 വർഷം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കസ്റ്റഡി മരണങ്ങൾ __________ മണിക്കൂറിനുള്ളിൽ മനുഷ്യാവകാശ കമ്മീഷന്റെ മുമ്പാകെ ബന്ധപ്പെട്ട ഏജൻസികൾ റിപ്പോർട്ട് ചെയ്യണം.", options: ["48 മണിക്കൂർ", "24 മണിക്കൂർ", "12 മണിക്കൂർ", "72 മണിക്കൂർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "“നെൽസൺ മണ്ടേല റൂൾ” എന്ന് ഇപ്പോൾ അറിയപ്പെടുന്ന പ്രമാണം", options: ["1955-ലെ സ്റ്റാൻഡേർഡ് മിനിമം റൂൾസ് ഫോർ ട്രീറ്റ്മെന്റ് ഓഫ് പ്രിസണേഴ്സ്", "ICCPR", "ICESCR", "UDHR"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യാവകാശ ലംഘനമാകുന്നതായി ആരോപിക്കപ്പെടുന്ന പ്രവൃത്തി ചെയ്ത തീയ്യതി മുതൽ __________ വർഷം കഴിഞ്ഞ ശേഷം ഒരു സംഗതിയിലും കമ്മീഷനോ സംസ്ഥാന കമ്മീഷനോ അന്വേഷണ വിചാരണ നടത്തുവാൻ പാടുള്ളതല്ല.", options: ["ഒരു വർഷം", "3 വർഷം", "രണ്ട് വർഷം", "4 വർഷം"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC APO cum Driver General Set 2025 (089/2025-M, Q1-Q60)",
      testType: "full_mock",
      subjectId: null,
      questionIds,
      durationMinutes: 45,
      marksPerQuestion: 1,
      negativeMark: 0.33,
      isPublished: true,
      createdBy,
    });
    console.log("Created published MockTest:", test._id.toString());
  } else {
    test.questionIds = questionIds;
    test.durationMinutes = 45;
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
