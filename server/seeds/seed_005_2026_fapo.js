import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2026 (005/2026-M Final Key)";
const EXAM_YEAR = 2026;
const MOCK_TEST_TITLE =
  "Female APO / 10th Mains 2026 (005/2026-M) — Official PYQ Mock Test (90 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 763–781, Code A)
// Post: Female Assistant Prison Officer - 10th Level Mains (24-Jan-2026)
// Official Final Answer Key (page 781, Code A). Duration: 75 min (90 general Qs).
// Included Q1–Q80 (general syllabus) + Q86–Q95 (NHRC/SHRC & RTI Act), excluding:
//   - Q81–Q85 (Prisons Act) & Q96–Q100 (Psychology)
// Zero deleted ('X') questions in Code A Final Key for Q1–Q80 & Q86–Q95.
const QUESTIONS = [
  // Q1–Q22
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ചട്ടമ്പിസ്വാമികളുടെ കൃതികൾ ഏതെല്ലാം?\n(i) ആത്മോപദേശ ശതകം ആദിഭാഷ\n(ii) പ്രാചീനമലയാളം, ആദി ഭാഷ\n(iii) വേദാധികാരനിരൂപണം, അഖില തിരുട്ട്", options: ["(i) മാത്രം", "(i) ഉം (iii) ഉം", "(ii) മാത്രം", "(iii) മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മലബാർ ജില്ലാ കോൺഗ്രസ്സിന്റെ പ്രഥമ സമ്മേളനം 1916ൽ പാലക്കാട് വച്ച് നടന്നപ്പോൾ അധ്യക്ഷത വഹിച്ചത് ആര്?", options: ["ജവഹർലാൽ നെഹ്റു", "ആനി ബസന്റ്", "കെ.പി. കേശവ മേനോൻ", "ഇ. മൊയ്തു മൗലവി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ നിലവിലെ വിദേശകാര്യ സെക്രട്ടറി ആര്?", options: ["വിക്രം മിസ്രി", "കെ. ജയകുമാർ", "ശശി തരൂർ", "അമിതാഭ് കാന്ത്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1904ൽ ഗാന്ധിജി ഡർബനിൽ നിന്നും ആരംഭിച്ച പത്രം ഏത്?", options: ["യങ്ങ് ഇന്ത്യ", "നവജീവൻ", "ഇന്ത്യൻ ഒപ്പീനിയൻ", "സംവാദ് കൗമുദി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന സംഭവങ്ങളെ അവ നടന്ന വർഷവുമായി ചേരുംപടി ചേർക്കുക.\n(i) ബോസ്റ്റൺ ടീ പാർട്ടി — (a) 1776\n(ii) അമേരിക്കൻ കോണ്ടിനന്റൽ കോൺഗ്രസിന്റെ സ്വാതന്ത്ര്യ പ്രഖ്യാപനം — (b) 1773\n(iii) പാരീസ് ഉടമ്പടി — (c) 1783\n(iv) ടെന്നീസ് കോർട്ട് പ്രതിജ്ഞ — (d) 1789", options: ["i-b, ii-a, iii-c, iv-d", "i-c, ii-a, iii-d, iv-b", "i-d, ii-a, iii-b, iv-c", "i-b, ii-a, iii-d, iv-c"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യ ഐക്യരാഷ്ട്ര സഭയിൽ അംഗമായതെപ്പോൾ?", options: ["1945 ഒക്ടോബർ 30", "1945 ഒക്ടോബർ 24", "1945 ജൂൺ 26", "1945 ഫെബ്രുവരി 20"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലോകത്തിലെ ഏറ്റവും ഉയരം കൂടിയ റെയിൽവേ ആർച്ച് ബ്രിഡ്ജ് (റെയിൽവേ കമാനപാലം) ഏത് നദിക്ക് മുകളിലാണ്?", options: ["സത്ലജ്", "ചെനാബ്", "രവി", "സിന്ധു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഏറ്റവും കൂടുതൽ ജലബാഷ്പം അടങ്ങിയിരിക്കുന്ന അന്തരീക്ഷ മണ്ഡലം?", options: ["മീസോസ്ഫിയർ", "സ്ട്രാറ്റോസ്ഫിയർ", "ട്രോപ്പോസ്ഫിയർ", "ഓസോൺ പാളി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും നീളം കൂടിയ ദേശീയപാത ഏത്?", options: ["NH 44", "NH 19", "NH 16", "NH 48"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "‘ദൊഡ്ഡബെട്ട’ കൊടുമുടി സ്ഥിതിചെയ്യുന്ന പർവ്വതനിര :", options: ["ആനമല", "കാർഡമം കുന്നുകൾ", "നീലഗിരി കുന്നുകൾ", "നല്ലമല കുന്നുകൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "‘ഗോൾഡൻ ഫൈബർ’ എന്നറിയപ്പെടുന്നത് :", options: ["സിൽക്ക്", "ചണം", "പരുത്തി", "കമ്പിളി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ജോഗ് വെള്ളച്ചാട്ടം ഏത് നദിയിലാണ്?", options: ["കാവേരി", "തുംഗഭദ്ര", "കൃഷ്ണ", "ശരാവതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ പഞ്ചവത്സര പദ്ധതികളുമായി ബന്ധപ്പെട്ട് ശരിയായവ ഏതൊക്കെ?\nI. സാമ്പത്തിക വളർച്ച, ആധുനികവൽക്കരണം, സ്വാശ്രയത്വം, സമത്വം എന്നിവ ലക്ഷ്യങ്ങളാണ്.\nII. ഒന്നാം പഞ്ചവത്സര പദ്ധതിയുടെ കാലയളവ് 1951 മുതൽ 1956 വരെയാണ്.\nIII. ഇന്ത്യയിൽ തന്നെ നിർമ്മിക്കാൻ കഴിയുന്ന വസ്തുക്കളുടെ ഇറക്കുമതി ഒഴിവാക്കിക്കൊണ്ടുള്ള സ്വാശ്രയത്വസമീപനത്തിനാണ് ആദ്യ ഏഴ് ഇന്ത്യൻ പഞ്ചവത്സര പദ്ധതികൾ പ്രാധാന്യം നൽകിയത്.", options: ["(II), (III) മാത്രം", "(I), (II) മാത്രം", "(I), (II), (III) ശരിയാണ്", "(I), (III) മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ പി.സി. മഹലനോബിസ് എന്ന ശാസ്ത്രജ്ഞനുമായി ബന്ധപ്പെട്ട് ശരിയായവ ഏതൊക്കെ?\nI. കൽക്കട്ടയിൽ ഇന്ത്യൻ സ്റ്റാറ്റിസ്റ്റിക്കൽ ഇൻസ്റ്റിറ്റ്യൂട്ട് സ്ഥാപിക്കുകയും ‘സാംഖ്യ’ എന്ന ജേണൽ ആരംഭിക്കുകയും ചെയ്തു.\nII. ഇന്ത്യൻ ആസൂത്രണത്തിന്റെ ശിൽപ്പി എന്ന് അറിയപ്പെടുന്നു.\nIII. പി.സി. മഹലനോബിസിന്റെ വികസന ആസൂത്രണനയം രണ്ടാം പഞ്ചവത്സര പദ്ധതിയിലാണ് മുന്നോട്ട് വച്ചത്.", options: ["(II), (III) മാത്രം", "(I), (II) മാത്രം", "(I), (III) മാത്രം", "(I), (II), (III) ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ പുത്തൻ സാമ്പത്തിക നയവുമായി (New Economic Policy) ബന്ധപ്പെട്ട് ശരിയായവ ഏതൊക്കെ?\nI. ലോകബാങ്കിന്റെയും IMF-ന്റെയും നിബന്ധനകൾ അംഗീകരിക്കുകയും അതിന്റെ അടിസ്ഥാനത്തിൽ പുത്തൻ സാമ്പത്തിക നയം പ്രഖ്യാപിക്കുകയും ചെയ്തു.\nII. ഉദാരവൽക്കരണം, സ്വകാര്യവൽക്കരണം, ആഗോളവൽക്കരണം എന്നിവ പുത്തൻ സാമ്പത്തിക നയത്തിന്റെ പ്രധാന ഭാഗങ്ങളാണ്.\nIII. പുത്തൻ സാമ്പത്തിക നയം ഇറക്കുമതി ബദൽ വ്യാപാരനയത്തിന്റെ അടിസ്ഥാനത്തിലാണ് നടപ്പിലാക്കിയത്.", options: ["(II), (III) മാത്രം", "(I), (II) മാത്രം", "(I), (II), (III) ശരിയാണ്", "(I), (III) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ഇന്ത്യയിലെ സ്വകാര്യവൽക്കരണ നയവുമായി ബന്ധപ്പെട്ട് ശരിയായവ ഏതെല്ലാം?\nI. ഒന്നാം പഞ്ചവത്സര പദ്ധതി കാലയളവിൽ സ്വകാര്യവൽക്കരണ നയത്തിന് പ്രാധാന്യം നൽകി.\nII. പൊതുമേഖലാ സ്ഥാപനങ്ങളുടെ ഉടമസ്ഥാവകാശം, നിർവഹണചുമതല എന്നിവയിൽ നിന്നും ഗവൺമെന്റ് പിൻവാങ്ങുക.\nIII. പൊതുമേഖലാ സ്ഥാപനങ്ങളുടെ ഓഹരികൾ ഭാഗികമായി സ്വകാര്യമേഖലയ്ക്ക് വിൽക്കുക.", options: ["(II), (III) മാത്രം", "(I), (II) മാത്രം", "(I), (II), (III) ശരിയാണ്", "(I), (III) മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചെറുകിട വ്യവസായവുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുത്തിരിക്കുന്നവയിൽ യോജിക്കാത്ത പ്രസ്താവന ഏത്?", options: ["1955ൽ കാർവേ കമ്മിറ്റി ഗ്രാമവികസനത്തിൽ ചെറുകിട വ്യവസായങ്ങളുടെ സാധ്യത എടുത്തു പറയുന്നു.", "1950ൽ പരമാവധി 5 ലക്ഷം രൂപ വരെ നിക്ഷേപം നടത്തിയ യൂണിറ്റുകളെയാണ് ചെറുകിട വ്യവസായ യൂണിറ്റുകളായി പരിഗണിച്ചത്.", "ചെറുകിട വ്യവസായങ്ങൾ കൂടുതൽ തൊഴിലവസരങ്ങൾ സൃഷ്ടിക്കുന്നു.", "ചെറുകിട വ്യവസായ മേഖലയുടെ പുരോഗതിക്കായി ഉയർന്ന എക്സൈസ് തീരുവയും ഉയർന്ന പലിശനിരക്കിലുള്ള ബാങ്ക് വായ്പയും ചെറുകിട വ്യവസായങ്ങൾക്ക് നൽകി."], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "താഴെ പറയുന്നവരിൽ ആർക്കാണ് 2024ൽ സാമ്പത്തിക ശാസ്ത്രത്തിന് നോബൽ പുരസ്കാരം ലഭിച്ചത്?", options: ["ഫിലിപ്പ് അഗിയോൺ", "ജോയൽ മോക്കിർ", "ഡേവിഡ് ബേക്കർ", "സൈമൺ ജോൺസൺ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിൽ എത്രാമത്തെ ആർട്ടിക്കിൾ പ്രകാരമാണ് പിന്നോക്ക വിഭാഗങ്ങൾക്ക് അനുകൂലമായ സംരക്ഷിത വിവേചനം നൽകിയിരിക്കുന്നത്?", options: ["ആർട്ടിക്കിൾ 16(6)", "ആർട്ടിക്കിൾ 15(1)", "ആർട്ടിക്കിൾ 16(4)", "ആർട്ടിക്കിൾ 17"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നതിൽ റിട്ടുകളും ലക്ഷ്യങ്ങളുമാണ്. ഇവയിൽ തെറ്റായത് ഏത്?\n(i) മാൻഡമസ് - ഒരു ഉദ്യോഗസ്ഥൻ നിയമപരമായ കർത്തവ്യം ചെയ്യാത്തപ്പോൾ.\n(ii) കോവാറന്റോ - ഒരു വ്യക്തി അർഹതയില്ലാത്ത സ്ഥാനത്ത് ഇരിക്കുമ്പോൾ.\n(iii) സെർഷ്യോററ്റി - ഒരു കീഴ്കോടതി അതിന്റെ അധികാര പരിധിക്കപ്പുറമുള്ള ഒരു കേസ് പരിഗണിക്കുമ്പോൾ.\n(iv) ഹേബിയസ് കോർപ്പസ് - അനധികൃത തടങ്കലിനെതിരെ.", options: ["(ii)", "(i)", "(iv)", "(iii)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ അസംബ്ലിയിൽ ഇവരിൽ ആരാണ് ‘ലക്ഷ്യ പ്രമേയം’ അവതരിപ്പിച്ചത്?", options: ["ഡോ. ബി.ആർ. അംബേദ്കർ", "സർദാർ വല്ലഭ്ഭായ് പട്ടേൽ", "ജവഹർലാൽ നെഹ്റു", "ബി.എൻ. റാവു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇവയിൽ ദ്വിമണ്ഡല നിയമസഭകൾ ഉള്ള സംസ്ഥാനങ്ങൾ ഏതെല്ലാം?", options: ["തമിഴ്നാട്, ആന്ധ്രാപ്രദേശ്", "ഗുജറാത്ത്, ബീഹാർ", "ഉത്തർപ്രദേശ്, തെലുങ്കാന", "മഹാരാഷ്ട്ര, ഡൽഹി"], correctOptionIndex: 2 },
  // Q23–Q70
  { subjectCode: "general-knowledge", questionMl: "തദ്ദേശ ഭരണ സ്ഥാപനങ്ങൾക്ക് ഭരണഘടനാപരമായ അംഗീകാരം ശുപാർശ ചെയ്ത കമ്മിറ്റി ഏതാണ്?", options: ["ബൽവന്ത് റായ് മേത്ത കമ്മിറ്റി", "പി.കെ. തൂംഗൻ കമ്മിറ്റി", "ജി.വി. റാവു കമ്മിറ്റി", "അശോക് മേത്ത കമ്മിറ്റി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആർട്ടിക്കിൾ 19 (സ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം) പ്രകാരം എത്ര അവകാശങ്ങളാണ് ഉറപ്പ് നൽകിയിട്ടുള്ളത്?", options: ["5", "6", "10", "12"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഇന്ത്യൻ പൗരന് എത്ര രീതിയിലാണ് അയാളുടെ പൗരത്വം നഷ്ടപ്പെടുന്നത്?", options: ["2", "3", "4", "നഷ്ടപ്പെടില്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘സാമൂഹിക സുരക്ഷയും സാമൂഹിക ഇൻഷുറൻസും’ താഴെ തന്നിരിക്കുന്നവയിൽ ഏത് വിഷയത്തിൽ പെടുന്നു?", options: ["കേന്ദ്ര ലിസ്റ്റ്", "സംസ്ഥാന ലിസ്റ്റ്", "കൺകറന്റ് ലിസ്റ്റ്", "അവശിഷ്ട അധികാരങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "A, B, C, D – ഇവർ നാലു പേരും സുഹൃത്തുക്കളാണ്. ഇതിൽ D മറ്റ് മൂന്നു പേരോടായി ചോദിച്ചു, ഇന്ത്യയിലെ ഇപ്പോഴത്തെ ദേശീയ മുഖ്യതെരഞ്ഞെടുപ്പ് കമ്മീഷണർ ആരാണ്? A – രാജീവ് കുമാർ, B – ഗ്യാനേഷ് കുമാർ, C – ഡി.വൈ. ചന്ദ്രചൂഡ് എന്നിങ്ങനെ പറഞ്ഞു. ഇവർ മൂവരും Dയോട് ഇതേ ചോദ്യം ചോദിച്ചു. D – പറഞ്ഞു – സഞ്ജീവ് ഖന്ന.\nഇവരിൽ ആര് പറഞ്ഞതാണ് ശരിയുത്തരം?", options: ["A പറഞ്ഞത് ശരി", "B പറഞ്ഞത് ശരി", "C പറഞ്ഞത് ശരി", "D പറഞ്ഞത് ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതൊക്കെയാണ് ഒരു മുനിസിപ്പൽ കോർപ്പറേഷനിൽ അംഗം ആകാൻ വേണ്ടി വരുന്ന ആവശ്യയോഗ്യതകൾ?\n(i) ഇന്ത്യൻ പൗരൻ ആയിരിക്കണം.\n(ii) ഏറ്റവും കുറഞ്ഞത് 25 വയസ്സ് പൂർത്തിയായിരിക്കണം.\n(iii) തിരഞ്ഞെടുക്കപ്പെടേണ്ട പ്രദേശത്തെ വോട്ടർ പട്ടികയിൽ പേര് ഉണ്ടായിരിക്കണം.", options: ["(i), (ii) മാത്രം", "(i), (iii) മാത്രം", "(ii), (iii) മാത്രം", "മുകളിൽ കൊടുത്തിരിക്കുന്നവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതൊക്കെയാണ് തദ്ദേശ സ്വയംഭരണ ഗവൺമെന്റുകളുമായി ബന്ധപ്പെട്ടിരിക്കുന്നത്?\n(i) ബൽവന്ത്റായ് കമ്മീഷൻ\n(ii) അശോക്മേത്ത കമ്മീഷൻ\n(iii) തൂംഗൻ കമ്മിറ്റി\n(iv) സർക്കാരിയ കമ്മീഷൻ", options: ["(i), (ii), (iv) മാത്രം", "(i), (ii), (iii) മാത്രം", "(ii), (iii), (iv) മാത്രം", "മുകളിൽ കൊടുത്തിരിക്കുന്നവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2008ലെ തണ്ണീർത്തട സംരക്ഷണ നിയമത്തിലെ പ്രധാന വ്യവസ്ഥകൾ ഏതൊക്കെയാണ്?\n(i) നെൽവയലുകൾ നികത്തുന്നത് തടയുന്നു.\n(ii) തണ്ണീർത്തടങ്ങളുടെ ഉപയോഗത്തെ നിയന്ത്രിക്കുന്നു.\n(iii) നിയമത്തിലെ വ്യവസ്ഥകൾ അനുസരിക്കാത്തവർക്കെതിരെ നിയമനടപടികൾ സ്വീകരിക്കുന്നു.", options: ["(i), (ii) മാത്രം", "(i), (iii) മാത്രം", "(ii), (iii) മാത്രം", "മുകളിൽ കൊടുത്തിരിക്കുന്നവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "രാഷ്ട്രീയ വയോശ്രീ യോജന പദ്ധതി താഴെ പറയുന്നവയിൽ ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?\n(i) വയോജനങ്ങൾക്ക് വാർദ്ധക്യ പെൻഷൻ നൽകുന്നത് സംബന്ധിച്ച്\n(ii) വാർദ്ധക്യ സഹജമായ വൈകല്യങ്ങൾ അനുഭവിക്കുന്ന മുതിർന്ന പൗരന്മാർക്ക് സഹായകമായ ജീവിത ഉപകരണങ്ങൾ നൽകുന്നത് സംബന്ധിച്ച്\n(iii) ഓരോ ജില്ലയിലും വൃദ്ധസദനങ്ങൾ സ്ഥാപിക്കുന്നത് സംബന്ധിച്ച്", options: ["(i) മാത്രം", "(ii) മാത്രം", "(iii) മാത്രം", "മുകളിൽ കൊടുത്തിരിക്കുന്നവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യശരീരത്തിലെ ഏത് അവയവമാണ് ‘പേയ്സ്മേക്കർ’ (Pacemaker) എന്നറിയപ്പെടുന്നത്?", options: ["സൈനോ ഏട്രിയൽ നോഡ് (SA Node)", "വൃക്ക", "തലച്ചോറ്", "പാൻക്രിയാസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സൂര്യപ്രകാശത്തിൽ നിന്നും ശരീരത്തിൽ സ്വയം നിർമ്മിക്കപ്പെടുന്ന ജീവകം ഏതാണ്?", options: ["വിറ്റാമിൻ സി", "വിറ്റാമിൻ കെ", "വിറ്റാമിൻ ഡി", "വിറ്റാമിൻ ഇ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്രകൃതിയിലെ സൂക്ഷ്മാണുക്കൾ (Micro organisms) ജൈവവസ്തുക്കളെ വിഘടിപ്പിച്ച് മണ്ണിൽ ലയിക്കുന്ന പോഷകങ്ങൾ രൂപപ്പെടുത്തുന്ന പ്രക്രിയയ്ക്ക് പറയുന്ന പേരെന്താണ്?", options: ["പ്രകാശസംശ്ലേഷണം (Photosynthesis)", "വിഘടനം (Decomposition)", "ഓക്സീകരണം (Oxidation)", "ബാഷ്പീകരണം (Evaporation)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘ഡോട്സ്’ (DOTS - Directly Observed Treatment Short-course) എന്ന ചികിത്സാ രീതി ഏത് രോഗവുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["എയ്ഡ്സ് (AIDS)", "പോളിയോ", "ഹെപ്പറ്റൈറ്റിസ് ബി", "ക്ഷയരോഗം (Tuberculosis - TB)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ 30 വയസ്സിന് മുകളിലുള്ളവരുടെ ജീവിതശൈലി രോഗങ്ങൾ സ്ക്രീൻ ചെയ്യുന്നതിനായി ആശാ പ്രവർത്തകർ ഉപയോഗിക്കുന്ന ആപ്ലിക്കേഷൻ ഏതാണ്?", options: ["നിരാമയ", "സമ്പൂർണ്ണ", "ശൈലി (SHAILI)", "ഇ-ഹെൽത്ത്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വ്യക്തിയുടെ രോഗപ്രതിരോധശേഷിയെ (Immune System) നേരിട്ട് തകർക്കുകയും, സെൽ മീഡിയേറ്റഡ് ഇമ്മ്യൂണിറ്റിയെ (Cell-mediated immunity) ബാധിക്കുകയും ചെയ്യുന്ന വൈറസ് ഏതാണ്?", options: ["ചിക്കൻപോക്സ് വൈറസ്", "എച്ച്.ഐ.വി. (HIV)", "പോളിയോ വൈറസ്", "റൈനോവൈറസ് (Rhinovirus)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പ്രവർത്തനവും പ്രതിപ്രവർത്തനവും തമ്മിലുള്ള ബന്ധം :", options: ["രണ്ടും ഒരേ ദിശയിൽ", "രണ്ടും എതിർ ദിശയിൽ", "പ്രവർത്തനം വലിയതും പ്രതിപ്രവർത്തനം ചെറിയതും", "പ്രവർത്തനം ചെറിയതും പ്രതിപ്രവർത്തനം വലിയതും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഫോട്ടോ ഇലക്ട്രിക് ഇഫക്റ്റിൽ പ്രകാശത്തിന്റെ തീവ്രത വർദ്ധിക്കുമ്പോൾ :", options: ["ഉത്സർജ്ജിക്കപ്പെടുന്ന ഇലക്ട്രോണുകളുടെ ഗതികോർജ്ജം കൂടും", "ഉത്സർജ്ജിക്കപ്പെടുന്ന ഇലക്ട്രോണുകളുടെ എണ്ണം കൂടും", "ഉത്സർജ്ജിക്കപ്പെടുന്ന ഇലക്ട്രോണുകളുടെ എണ്ണം കുറയും", "ഇലക്ട്രോണുകൾ നിശ്ചലമാകും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയുടെ ഉപരിതലത്തിൽ നിശ്ചലാവസ്ഥയിൽ ഇരിക്കുന്ന 10 Kg പിണ്ഡം ഉള്ള ഒരു വസ്തുവിന്റെ ഭാരം എത്രയാണ്? (g = 10 m/s²)", options: ["10 N", "1000 N", "100 N", "1 N"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025ൽ ജോൺ ക്ലാർക്ക്, മൈക്കൽ ഡെവോററ്റ്, ജോൺ മാർട്ടിനിസ് എന്നിവർ നേടിയത് ഏതു പുരസ്കാരം?", options: ["ഫീൽഡ്സ് മെഡൽ", "ടെറ്റ്മാൻ അവാർഡ്", "ബ്രേക്ക്ത്രൂ പ്രൈസ്", "നോബൽ സമ്മാനം ഭൗതിക ശാസ്ത്രത്തിൽ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഹൈഡ്രജൻ ആറ്റത്തിന്റെ ഐസോടോപ്പുകളിൽ ഭൂമിയിൽ വളരെ കുറഞ്ഞ അളവിൽ കാണപ്പെടുന്നത് :", options: ["പ്രോട്ടിയം", "ഡ്യൂട്ടീരിയം, ട്രിഷ്യം", "ട്രിഷ്യം", "പ്രോട്ടിയം, ഡ്യൂട്ടീരിയം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'താപനില സ്ഥിരമായിരിക്കുമ്പോൾ ഒരു നിശ്ചിത അളവ് വാതകത്തിന്റെ മർദ്ദം വ്യാപ്തത്തിന് വിപരീതാനുപാതിലായിരിക്കും'. ഈ പ്രസ്താവന ഏത് വാതക നിയമവുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["ബോയിൽ നിയമം", "ചാൾസ് നിയമം", "അവഗാഡ്രോ നിയമം", "ഗേ ലൂസാക് നിയമം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്ന ലവണങ്ങളിൽ ഏതിന്റെ ലവണ ലായനിയുടെ pH മൂല്യമാണ് 7-നെക്കാൾ കുറവ്?", options: ["CH₃COONa", "NH₄Cl", "CH₃COONH₄", "NaCl"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ രസതന്ത്ര നോബൽ സമ്മാനം എന്തിന്റെ കണ്ടുപിടിത്തത്തിനാണ് നൽകപ്പെട്ടത്?", options: ["നോൻ മെറ്റൽ - ഓർഗാനിക് ഫ്രെയിംവർക്ക്", "മെറ്റാലിക് സംയുക്തം", "മെറ്റൽ - ഓർഗാനിക് ഫ്രെയിംവർക്ക്", "ഓർഗാനിക് സംയുക്തം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "“വിദ്യകൊണ്ടറിയേണ്ടതറിയാതെ\nവിദ്വാനെന്നു നടിക്കുന്നിതു ചിലർ\nകുങ്കുമത്തിന്റെ ഗന്ധമറിയാതെ\nകുങ്കുമം ചുമക്കും പോലെ ഗർദ്ദഭം”\n- ഈ വരികൾ ആരുടേതാണ്?", options: ["തുഞ്ചത്തെഴുത്തച്ഛൻ", "കുമാരനാശാൻ", "പൂന്താനം നമ്പൂതിരി", "ചങ്ങമ്പുഴ കൃഷ്ണപിള്ള"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ മികച്ച കായികതാരത്തിനുള്ള 37-ാം ജിമ്മി ജോർജ്ജ് ഫൗണ്ടേഷൻ പുരസ്കാരത്തിന് അർഹനായ; അർജുന അവാർഡ് ജേതാവ് കൂടിയായ കായികതാരം ആരാണ്?", options: ["ഐ.എം. വിജയൻ", "കെ.എം. ബീനാമോൾ", "എം.ഡി. വത്സമ്മ", "എൽദോസ് പോൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള ഫോക്‌ലോർ അക്കാദമിയുടെ ആസ്ഥാനം?", options: ["ചിറയ്ക്കൽ, കണ്ണൂർ", "നളന്ദ, തിരുവനന്തപുരം", "ചെറുതുരുത്തി, തൃശ്ശൂർ", "തിരൂർ, മലപ്പുറം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "“തപ്പുകൊട്ടി മേളമൊരുക്കി; താളവടിവിൽ താവടിതുള്ളി; പുലവൃത്തമാടി; വിനോദ ഭാഷണങ്ങളിലൂടെ പൊട്ടിച്ചിരി വിടർത്തി; അടവി തുള്ളി; കോലം തുള്ളലിലേയ്ക്ക്... കവുങ്ങിൻ പാളയിലാണ് കോലങ്ങൾ.”\n- ഏത് അനുഷ്ഠാനകലാരൂപത്തെക്കുറിച്ചുള്ളതാണ് ഈ വിവരണങ്ങൾ?", options: ["തിറയാട്ടം", "പടയണി", "കളമെഴുത്തും പാട്ടും", "മുടിയേറ്റ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മലയാളത്തിലെ പ്രശസ്തരായ ചില ആട്ടക്കഥാകൃത്തുക്കളേയും അവരുടെ ആട്ടക്കഥകളേയും ചുവടെകൊടുക്കുന്നു. ഇവയിൽ ശരിയായി ചേർത്തെഴുതിയിട്ടുള്ളത് ഏതൊക്കെയാണ്?\n(i) ഇരയിമ്മൻ തമ്പി - അംബരീഷ ചരിതം\n(ii) അശ്വതി തിരുനാൾ - ഉത്തരാ സ്വയംവരം\n(iii) കോട്ടയത്തുതമ്പുരാൻ - കല്യാണ സൗഗന്ധികം\n(iv) ഉണ്ണായിവാര്യർ - നളചരിതം", options: ["(i), (ii)", "(ii), (iii)", "(iii), (iv)", "(i), (iv)"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ലഘൂകരിക്കുക : 36 + 9 × 2/3 − 5²", options: ["18", "19", "17", "16"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "P, Qയെക്കാൾ അഞ്ച് മടങ്ങ് കൂടുതലാണെങ്കിൽ, Q, Pയെക്കാൾ എത്ര ശതമാനം ചെറുതാണ്?", options: ["80%", "75%", "70%", "85%"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A, B എന്നിവ 4:5 എന്ന അനുപാതത്തിലും B, C എന്നിവ 20:30 എന്ന അനുപാതത്തിലുമാണെങ്കിൽ A, C എന്നിവ ഏത് അനുപാതത്തിലായിരിക്കും?", options: ["4:13", "9:15", "8:13", "8:15"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രാമു 36 സെക്കൻഡിൽ 400 മീറ്റർ ഓടുന്നു. അവന്റെ വേഗത മണിക്കൂറിൽ എത്ര കിലോമീറ്ററാണ്?", options: ["40 Km/hr", "35 Km/hr", "45 Km/hr", "50 Km/hr"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ലഘൂകരിക്കുക: (8)^(2/3) × (27)^(2/3)", options: ["32", "36", "30", "40"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "തന്നിരിക്കുന്ന അനുപാതത്തിൽ നിന്ന് ചോദ്യ ചിഹ്നത്തിന് പകരം വരുന്ന സംഖ്യ ഏത്?\n289 : 20 ; 625 : ?", options: ["26", "27", "29", "28"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഇന്ന് തിങ്കളാഴ്ചയാണെങ്കിൽ ഇന്നേയ്ക്ക് 65-ാം ദിവസം ഏത് ആയിരിക്കും?", options: ["ബുധൻ", "ശനി", "ചൊവ്വ", "വ്യാഴം"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വാച്ചിലെ മണിക്കൂർ സൂചി 7 മണി മുതൽ 10 മണി വരെ കറങ്ങുമ്പോൾ ഉണ്ടാക്കുന്ന കോൺ എത്ര ഡിഗ്രി ആയിരിക്കും?", options: ["180°", "90°", "75°", "100°"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "അടുത്ത സംഖ്യ ഏത്?\n6, 12, 36, 144, ____", options: ["720", "1152", "288", "576"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "താഴെ തന്നിരിക്കുന്ന സംഖ്യകളിൽ വേറിട്ടത് ഏത്?", options: ["125", "729", "343", "123"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: 'Choose the appropriate meaning of the idiom, “blue blood” :', options: ["something impossible", "weak person", "an aristocrat", "a funny object"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "If I had known you were in hospital, I ___________ you.", options: ["would visit", "would visited", "would have visited", "would have visit"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Find out the correct answer.\nThis is an achievement ___________ I am proud.", options: ["which", "who", "whose", "of which"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: 'Report the following sentence.\n“Don\'t touch me”, he said to her.', options: ["He asked her whether he touch him.", "He asked her whether he touched him.", "He told her not to touch him.", "He told her don't touch me."], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "The thunder gradually ___________, and its rumbling is heard far away beyond the village.", options: ["abate", "abates", "rotund", "rotunds"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Identify the antonym of the underlined word.\nThe company made an enormous profit last year.", options: ["massive", "colossal", "immense", "diminutive"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Identify the affirmative sentence.", options: ["There is hardly anything good in the fridge.", "There are few snakes in the garden.", "The boys do daring tasks.", "He had scarcely enough money."], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Nobody knows the answer, ___________?", options: ["do they?", "does they?", "don't they?", "shall we?"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct word.", options: ["Simultanious", "Simultaneous", "Symultaneous", "Symultanious"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "A person who studies stars and the universe.", options: ["astronomer", "astronaut", "astrologist", "astronogist"], correctOptionIndex: 0 },
  // Q71–Q80
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം ഏത്?", options: ["വൃഷ്ഠി", "വ്രഷ്ടി", "വ്രഷ്ഠി", "വൃഷ്ടി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "‘സംവൃതം’ എന്ന പദത്തിന്റെ വിപരീതം ഏത്?", options: ["അസംവൃതം", "വിവൃതം", "അവൃതം", "സുവൃതം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താഴെ പറയുന്നവയിൽ തെറ്റായ സ്ത്രീലിംഗ-പുല്ലിംഗ ജോഡി ഏത്?", options: ["വിദ്വാൻ-വിദുഷി", "പത്നി-പതി", "ലേഖകൻ-ലേഖക", "മകൻ-മകൾ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘ഒഴിച്ചുകൂടാനാവാത്തത്’ ഒറ്റപ്പദം ഏത്?", options: ["അത്യാവശ്യം", "അനിഷേധ്യം", "അത്യന്താപേക്ഷിതം", "അനിവാര്യം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ചേർത്തെഴുതുക ‘അ + ആൾ’ :", options: ["ആയാൾ", "അയാൾ", "അവൾ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താഴെ പറയുന്നവയിൽ അലിംഗ ബഹുവചനം അല്ലാത്തത് ഏത്?", options: ["പണിക്കർ", "മക്കൾ", "ഭാരതീയർ", "ആൺമക്കൾ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "‘ശരീരം’ എന്ന വാക്കിന്റെ ശരിയായ പര്യായപദങ്ങൾ ഉൾക്കൊള്ളുന്ന ജോഡി ഏതാണ്?\n(i) ഗാത്രം, മേനി\n(ii) കായം, വപുസ്സ്\n(iii) ആകൃതി, രൂപം", options: ["(i) ഉം (iii) ഉം ശരി", "എല്ലാം ശരി", "(i) ഉം (ii) ഉം ശരി", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "‘ചക്രശ്വാസം വലിക്കുക’ എന്ന ശൈലിയുടെ അർത്ഥം എന്ത്?", options: ["ശ്വാസം നിലയ്ക്കുക", "അത്യധികം വിഷമിക്കുക", "ചക്രം ചവിട്ടുക", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "പിരിച്ചെഴുതുക ‘അത്യന്തം’ :", options: ["അത്യ + അന്തം", "അത്യ + ന്തം", "അതി + അന്തം", "അതി + യന്തം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘Preamble’ ശരിയായ മലയാള പരിഭാഷ ഏത്?", options: ["മുൻഗണന", "ആമുഖം", "ഉത്തരവ്", "ശീർഷകം"], correctOptionIndex: 1 },
  // Q86–Q95 (NHRC/SHRC & RTI Act)
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏതാണ്?", options: ["മനുഷ്യാവകാശങ്ങൾ സർക്കാർ അനുവദിച്ചവയാണ്", "മനുഷ്യാവകാശങ്ങൾ ഭരണഘടനയും അന്താരാഷ്ട്ര ഉടമ്പടികളും ഉറപ്പുനൽകുന്നവയാണ്", "മനുഷ്യാവകാശങ്ങൾ സംസ്ഥാന നിയമസഭ നിർണ്ണയിക്കുന്നു", "മനുഷ്യാവകാശങ്ങൾ നിയമപരമായവല്ല, ധാർമ്മികമായവ മാത്രമാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ രൂപീകൃതമായത് ഏത് നിയമപ്രകാരം ആണ്?", options: ["ഭരണ ഘടനയുടെ അടിസ്ഥാന തത്വങ്ങൾ", "ഭരണ ഘടനയുടെ നിർദ്ദേശക തത്വങ്ങൾ", "മനുഷ്യാവകാശ സംരക്ഷണ നിയമം", "അന്താരാഷ്ട്ര മനുഷ്യാവകാശ പ്രഖ്യാപനം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഏതാണ് മനുഷ്യാവകാശങ്ങളുടെ നിർവചനത്തിന്റെ പരിധിയിൽ ഉൾപ്പെടുന്നത്?", options: ["വ്യക്തിയുടെ ജീവിതം, സ്വാതന്ത്ര്യം, സമത്വം, അന്തസ്സ്", "വോട്ടവകാശം, നികുതി, തൊഴിൽ", "മതപരമായ അവകാശങ്ങൾ", "സാമ്പത്തിക സാമൂഹ്യ അവകാശങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർപേഴ്സന്റെയും അംഗങ്ങളുടെയും ഔദ്യോഗിക കാലാവധി എത്ര വർഷം ആണ്?", options: ["അഞ്ച് വർഷം അല്ലെങ്കിൽ എഴുപത് വയസ്സ് തികയുന്നത് വരെ", "മൂന്ന് വർഷം അല്ലെങ്കിൽ എഴുപത് വയസ്സ് തികയുന്നത് വരെ", "നാല് വർഷം അല്ലെങ്കിൽ അറുപത്തഞ്ച് വയസ്സ് തികയുന്നത് വരെ", "അഞ്ച് വർഷം അല്ലെങ്കിൽ അറുപത് വയസ്സ് തികയുന്നത് വരെ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ അംഗത്തെ കമ്മീഷനിൽ നിന്ന് പുറത്താക്കാൻ അനുവദിക്കുന്നത് എപ്പോഴൊക്കെ ആണ്?", options: ["കമ്മീഷൻ അംഗം പാപ്പരായി പ്രഖ്യാപിക്കപ്പെടുന്നു; ആ കാലയളവിൽ പുറത്തുനിന്നുള്ള ശമ്പളമുള്ള ജോലിയിൽ ഏർപ്പെടുന്നു;", "അംഗം മാനസികമോ ശാരീരികമോ ആയ ബലഹീനത കാരണം അയോഗ്യനായി കണക്കാക്കപ്പെടുന്നു; അംഗത്തിന്റെ മാനസികാവസ്ഥ മോശമാണെങ്കിൽ, ഒരു യോഗ്യതയുള്ള കോടതി അങ്ങനെ പ്രഖ്യാപിച്ചിട്ടുണ്ടെങ്കിൽ; അല്ലെങ്കിൽ;", "അംഗം, ധാർമ്മിക അരാജകത്വം ഉൾപ്പെടുന്ന ഒരു കുറ്റകൃത്യത്തിന് ശിക്ഷിക്കപ്പെടുന്നു എങ്കിൽ.", "മുകളിൽ പറഞ്ഞവയെല്ലാം ശരിയാണ്."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമത്തിലെ ഏത് വകുപ്പ് വിവരങ്ങൾ വെളിപ്പെടുത്തുന്നതിൽ നിന്ന് ഇളവ് നൽകുന്നു?", options: ["വകുപ്പ് 4", "വകുപ്പ് 6", "വകുപ്പ് 8(1)", "വകുപ്പ് 10"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമത്തിലെ വകുപ്പ് 8(1)(g) പ്രകാരം ഏത് വിവരങ്ങൾ വെളിപ്പെടുത്തുന്നതിൽ നിന്നാണ് ഇളവ് അനുവദിക്കുന്നത്?", options: ["രാഷ്ട്രത്തിന്റെ സാമ്പത്തിക താൽപ്പര്യം സംരക്ഷിക്കാൻ", "വ്യക്തികളുടെ ജീവനും ശാരീരിക സുരക്ഷയും സംരക്ഷിക്കാൻ", "സർക്കാരിന്റെ രഹസ്യരേഖകൾ സംരക്ഷിക്കാൻ", "വിദേശരാജ്യങ്ങളുമായുള്ള ബന്ധം നിലനിർത്താൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ വിവരാവകാശ കമ്മീഷണർ നിയമനത്തിനുള്ള കമ്മിറ്റിയുടെ ചെയർമാനായിരിക്കുന്നത് ആരാണ്?", options: ["രാഷ്ട്രപതി", "ലോക്സഭാ സ്പീക്കർ", "പ്രധാനമന്ത്രി", "പ്രതിപക്ഷ നേതാവ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം വകുപ്പ് 9 പ്രകാരമുള്ള ‘വിവരം നിരസിക്കൽ’ ഏതു തരത്തിലുള്ള പകർപ്പവകാശ ലംഘനത്തോടാണ് ബന്ധപ്പെട്ടിരിക്കുന്നത്?", options: ["സ്വകാര്യ വ്യക്തിയുടെ പകർപ്പവകാശം", "സർക്കാർ രേഖകളുടെ പകർപ്പവകാശം", "സംസ്ഥാനത്തിന് പുറത്തുള്ള വ്യക്തിയുടെ പകർപ്പവകാശം", "പ്രസാധകരുടെ പകർപ്പവകാശം മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം, 2005 പ്രകാരം “വിവരം” (Information) എന്നതിൽ ഉൾപ്പെടുന്നത് താഴെ പറയുന്നവയിൽ ഏതെല്ലാമാണ്?", options: ["രേഖകൾ, ഇമെയിലുകൾ, സർക്കുലറുകൾ, ഓർഡറുകൾ, ലോഗ്ബുക്കുകൾ", "പത്രകുറിപ്പുകൾ, റിപ്പോർട്ടുകൾ, സാമ്പിളുകൾ", "ഇലക്ട്രോണിക് രൂപത്തിലുള്ള ഡാറ്റ മെറ്റീരിയൽ", "മേൽപറഞ്ഞവ എല്ലാം"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC Female APO / 10th Mains 2026 (005/2026-M)",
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
