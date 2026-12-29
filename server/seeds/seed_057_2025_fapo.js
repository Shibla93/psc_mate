import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2025 (057/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "Female APO / 10th Mains 2025 (057/2025-M) — Official PYQ Mock Test (85 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 546–571, Code A)
// Post: Female Assistant Prison Officer - 10th Level Mains (27-May-2025)
// Official Final Answer Key (page 571, Code A). Duration: 75 min (85 general Qs).
// Included Q1–Q80 (general syllabus) + Q86–Q95 (NHRC/SHRC & RTI Act), excluding:
//   - Q1, Q4, Q79, Q92 ('X' deleted in Final Key Code A)
//   - Q44 (graph image question)
//   - Q81–Q85 (Prisons Act) & Q96–Q100 (Psychology)
const QUESTIONS = [
  // Q1 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ശ്രീ ചട്ടമ്പി സ്വാമികളുടെ ഗ്രന്ഥങ്ങളുടെ കൂട്ടത്തിൽ നിന്ന് ശരിയായവ കണ്ടെത്തുക.\n(i) പ്രാചീനമലയാളം\n(ii) ആദിഭാഷ\n(iii) വേദാധികാര നിരൂപണം\n(iv) ആത്മോപദേശശതകം", options: ["(i), (ii), (iv)", "(ii), (iii), (iv)", "(i), (ii), (iii)", "(i), (iii), (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "1941ലെ കയ്യൂർ ലഹളയുമായി ബന്ധപ്പെട്ട് 1943ൽ കണ്ണൂർ സെൻട്രൽ ജയിലിൽ വച്ച് തൂക്കിക്കൊന്നവരുടെ പട്ടികയിൽ നിന്ന് ശരിയായവ തിരഞ്ഞെടുത്തെഴുതുക.\n(i) പൊടവര കുഞ്ഞമ്പു നായർ\n(ii) കോയിത്താറ്റിൽ ചിരുകണ്ടൻ\n(iii) ചൂരിക്കാടൻ കൃഷ്ണൻ നായർ\n(iv) പള്ളിക്കൽ അബൂബക്കർ", options: ["(i), (ii), (iv)", "(i), (ii), (iii)", "(ii), (iii), (iv)", "(i), (iii), (iv)"], correctOptionIndex: 0 },
  // Q4 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "1945 ഒക്ടോബർ 24ന് നിലവിൽ വന്ന ഐക്യരാഷ്ട്ര സംഘടനയുടെ ലക്ഷ്യങ്ങളുടെ കൂട്ടത്തിൽ നിന്ന് ശരിയായവ തിരഞ്ഞെടുത്തെഴുതുക.\n(i) ഭാവി തലമുറയെ യുദ്ധത്തിൽ നിന്ന് രക്ഷിക്കുക\n(ii) ദേശീയ ന്യൂനപക്ഷങ്ങളുടെ പ്രശ്നങ്ങൾ പരിഹരിക്കുക.\n(iii) ലോക ജനതയുടെ സാമൂഹിക സാമ്പത്തിക പുരോഗതി ഉറപ്പുവരുത്തുക.\n(iv) മനുഷ്യന്റെ മൗലികാവകാശങ്ങൾ ഉറപ്പുവരുത്തുക.", options: ["(i), (ii), (iii)", "(i), (ii), (iv)", "(ii), (iii), (iv)", "(i), (iii), (iv)"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "പാമ്പൻ പാലവുമായി ബന്ധപ്പെട്ട് തന്നിരിക്കുന്ന പ്രസ്താവനകളുടെ അടിസ്ഥാനത്തിൽ ശരിയായവ തിരഞ്ഞെടുത്തെഴുതുക.\n(i) രാജ്യത്തെ ആദ്യ വെർട്ടിക്കൽ ലിഫ്റ്റ് കടൽ പാലമാണ് പാമ്പൻ പാലം.\n(ii) 1961ൽ പഴയ പാമ്പൻ പാലത്തിന്റെ നിർമ്മാണം പൂർത്തിയായി.\n(iii) 2025 ഏപ്രിൽ ആറിന് പുതിയ പാമ്പൻ പാലത്തിന്റെ ഉദ്ഘാടനം പ്രധാനമന്ത്രി നിർവഹിച്ചു.\n(iv) പുതിയ പാലത്തിന് സമുദ്രനിരപ്പിൽ നിന്ന് 2.5 മീറ്റർ ഉയരവും 2.08 കിലോമീറ്റർ നീളവും ഉണ്ട്.", options: ["(i), (ii), (iii)", "(ii), (iii), (iv)", "(i), (iii), (iv)", "(i), (ii), (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാമെന്ന് കണ്ടെത്തുക.\n(i) സിന്ധു നദി - നംചബർവ്വയെ കീറി മുറിച്ച് ആഴമേറിയ താഴ്വരകളിലൂടെ ഒഴുകുന്നു.\n(ii) യമുന - ഗംഗയുടെ ഒരു പ്രധാന കൈവഴി, അലഹബാദിൽ വച്ച് കൂടിച്ചേരുന്നു.\n(iii) കോസി - ബീഹാറിന്റെ ദു:ഖം എന്നറിയപ്പെടുന്നു.\n(iv) ബ്രഹ്മപുത്ര - ടിബറ്റിലെ മാനസസരോവർ തടാകത്തിൽ നിന്ന് ഉത്ഭവിക്കുന്നു.", options: ["(i), (ii), (iv)", "(ii), (iii), (iv)", "(ii) & (iii)", "(i) & (iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗൾഫ് സ്ട്രീം എന്ന വേഗതയേറിയ സമുദ്രജലപ്രവാഹം ഏത് സമുദ്രത്തിന്റെ ഭാഗമാണ്?", options: ["ഇന്ത്യൻ മഹാസമുദ്രം", "അറ്റ്ലാന്റിക് സമുദ്രം", "പസഫിക് സമുദ്രം", "ആർട്ടിക് സമുദ്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉഷ്ണമേഖലാ ചക്രവാതങ്ങൾ വിവിധ രാജ്യങ്ങളിലെ / സമുദ്ര മേഖലകളിലെ പേരുകൾ നൽകിയിരിക്കുന്നു. ശരിയായ ജോഡി കണ്ടെത്തുക.\n(i) ഇന്ത്യൻ മഹാസമുദ്രം - സൈക്ലോൺ\n(ii) അറ്റ്ലാന്റിക് സമുദ്രം കരീബിയൻ സമുദ്രം - ഹരിക്കെയ്ൻ\n(iii) ചൈനാ കടൽ, പസഫിക് സമുദ്രം - ടൈഫൂൺ\n(iv) പശ്ചിമഓസ്ട്രേലിയൻ സമുദ്രം - ടൊർണാഡോ", options: ["(i), (ii), (iv)", "(ii) & (iii)", "(i), (ii) & (iii)", "(ii), (iii) & (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "റോഡ് സാന്ദ്രതയുടെ കാര്യത്തിൽ ഏറ്റവും മുൻപന്തിയിലുള്ള സംസ്ഥാനം", options: ["ത്രിപുര", "മഹാരാഷ്ട്ര", "കേരളം", "ആസ്സാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ഏറ്റവും ചെറിയ നാഷണൽ പാർക്ക്", options: ["പാമ്പാടും ഷോല നാഷണൽ പാർക്ക്", "മതി കെട്ടാൻ ഷോല", "മുതുമല നാഷണൽ പാർക്ക്", "ആനമുടി ഷോല നാഷണൽ പാർക്ക്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ധരാതലീയ ഭൂപടങ്ങളിൽ അടുത്തടുത്തായി വരക്കുന്ന കോണ്ടൂർ രേഖകൾ എന്തിനെ പ്രതിനിധാനം ചെയ്യുന്നു?", options: ["നദീതാഴ്വര", "കുത്തനെയുള്ള ചരിവ്", "സമതലം", "നേർത്ത ചരിവ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നികുതി, പൊതുചിലവ് എന്നിവയുമായി ബന്ധപ്പെട്ട് സമ്പദ് വ്യവസ്ഥയിൽ സ്ഥിരത കൈവരിക്കുന്നതിനുള്ള ഗവൺമെന്റ് നയം അറിയപ്പെടുന്നത്", options: ["വില നയം", "ധന നയം", "പണ നയം", "വരുമാന നയം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇറക്കുമതി ചുങ്ക നിരക്ക് കുറച്ചുകൊണ്ടു വരിക എന്ന ലക്ഷ്യം ഏതു പരിഷ്കാരവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["നികുതി പരിഷ്കാരങ്ങൾ", "വിദേശവിനിമയ പരിഷ്കാരങ്ങൾ", "വ്യാപാരനിക്ഷേപനയ പരിഷ്കാരങ്ങൾ", "വ്യവസായ മേഖലാ പരിഷ്കാരങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗ്രാമീണ മേഖലയിലുള്ള എല്ലാ ധനകാര്യപ്രവർത്തനങ്ങളേയും ഏകോപിപ്പിക്കുന്ന ബാങ്ക് ഏത്?", options: ["കാനറ ബാങ്ക്", "സ്റ്റേറ്റ് ബാങ്ക് ഓഫ് ഇൻഡ്യ", "ഫെഡറൽ ബാങ്ക്", "ദേശീയ കാർഷിക ഗ്രാമീണ വികസന ബാങ്ക്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "നിതി ആയോഗിന്റെ സാമ്പത്തിക ആരോഗ്യ സൂചിക - 2025 പ്രകാരം മുന്നിൽ നിൽക്കുന്ന സംസ്ഥാനം ഏത്?", options: ["ജാർഖണ്ഡ്", "ഒഡീഷ", "ഛത്തീസ് ഗഡ്", "ഗോവ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ഇന്ത്യൻ പഞ്ചവത്സര പദ്ധതികളുമായി ബന്ധപ്പെട്ട് ശരിയല്ലാത്ത പ്രസ്താവന ഏത്?", options: ["ഒന്നാം പഞ്ചവത്സരപദ്ധതിയുടെ കാലയളവ് 1951-1956 ആണ്.", "ഹരിതവിപ്ലവത്തിന് തുടക്കം കുറിച്ചത് മൂന്നാം പഞ്ചവത്സരപദ്ധതി കാലത്താണ്.", "ഇൻഡ്യയിൽ റോളിംഗ് പ്ലാൻ നടപ്പിലാക്കിയത് 1968-1970 കാലയളവിലാണ്.", "പതിനൊന്നാം പഞ്ചവത്സരപദ്ധതിയുടെ കാലയളവ് 2007-2012 ആണ്."], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025-2026 കേന്ദ്ര ബജറ്റിൽ ‘പ്രധാന മന്ത്രി ധൻ ധാന്യ കൃഷി യോജന’ പദ്ധതിയിൽ എത്ര കാർഷിക ജില്ലകൾ ഉൾപ്പെടുന്നു?", options: ["100", "150", "200", "50"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ഭരണഘടന തയ്യാറാക്കുന്നതിന് വേണ്ടി രൂപീകരിച്ച ഭരണഘടന നിർമ്മാണ സഭയുടെ ആദ്യത്തെ താൽക്കാലിക പ്രസിഡന്റ് ആരായിരുന്നു?", options: ["ഡോ. രാജേന്ദ്രപ്രസാദ്", "ഹരേന്ദ്രകുമാർ മുഖർജി", "ബി എൻ റാവു", "സച്ചിദാനന്ദ സിൻഹ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്ന ചില വ്യവസ്ഥകളും ആശയങ്ങളും അവ കടമെടുത്ത രാജ്യങ്ങളുടെ പേരുകളും ചുവടെ തന്നിരിക്കുന്നു. ചേരുംപടി ചേർക്കുക?\n(i) നിയമനിർമ്മാണ പ്രക്രിയ — (1) അയർലണ്ട്\n(ii) സ്വതന്ത്ര നീതിന്യായ വ്യവസ്ഥ — (2) കാനഡ\n(iii) അർദ്ധ ഫെഡറൽ സമ്പ്രദായം — (3) അമേരിക്ക\n(iv) നിർദ്ദേശക തത്വങ്ങൾ — (4) ബ്രിട്ടൻ", options: ["(i)-(4) (ii)-(3) (iii)-(1) (iv)-(2)", "(i)-(4) (ii)-(2) (iii)-(1) (iv)-(3)", "(i)-(4) (ii)-(3) (iii)-(2) (iv)-(1)", "(i)-(2) (ii)-(3) (iii)-(4) (iv)-(1)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന പ്രസ്താവനകളിൽ ഇന്ത്യൻ ഭരണഘടനയിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്ന മൗലികാവകാശങ്ങളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന / പ്രസ്താവനകൾ ഏത്?\n(i) മൗലിക അവകാശങ്ങൾ എന്ന ആശയം ഫ്രാൻസിന്റെ ഭരണഘടനയിൽ നിന്നാണ് കടമെടുത്തിരിക്കുന്നത്.\n(ii) 1978ലെ 44-മത് ഭരണഘടന ഭേദഗതിയിലൂടെ സ്വത്തവകാശം മൗലികാവകാശങ്ങളുടെ പട്ടികയിൽ നിന്നും നീക്കം ചെയ്തു.\n(iii) നിലവിൽ ഇന്ത്യൻ ഭരണഘടന ഏഴ് മൗലികാവകാശങ്ങൾ ഉറപ്പു നൽകുന്നു.", options: ["(i) മാത്രം", "(ii) മാത്രം", "(iii) മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിൽ വരുത്തിയ ചില പ്രധാനപ്പെട്ട ഭേദഗതികൾ ചുവടെ തന്നിരിക്കുന്നു. ചേരുംപടി ചേർക്കുക?\n(i) 42-മത് ഭേദഗതി — (1) നിർബന്ധിതവും സൗജന്യവുമായ വിദ്യാഭ്യാസം\n(ii) 86-മത് ഭേദഗതി — (2) പഞ്ചായത്ത് രാജ് നിയമഭേദഗതി\n(iii) 73-മത് ഭേദഗതി — (3) കൂറുമാറ്റ നിരോധന നിയമം\n(iv) 52-മത് ഭേദഗതി — (4) ഭരണഘടനയുടെ ആമുഖത്തിൽ സോഷ്യലിസ്റ്റ് സെക്കുലർ എന്നീ ആശയങ്ങൾ ഉൾപ്പെടുത്തി", options: ["(i)-(4) (ii)-(3) (iii)-(1) (iv)-(2)", "(i)-(4) (ii)-(1) (iii)-(2) (iv)-(3)", "(i)-(4) (ii)-(3) (iii)-(2) (iv)-(1)", "(i)-(2) (ii)-(3) (iii)-(4) (iv)-(1)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഇന്ത്യൻ ഭരണഘടനയിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്ന രാഷ്ട്രനയത്തെ സംബന്ധിക്കുന്ന നിർദേശക തത്വങ്ങളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["സ്ത്രീക്കും പുരുഷനും തുല്യ ജോലിക്ക് തുല്യവേതനം", "രാജ്യത്തിനു മുഴുവൻ ബാധകമായ, ഏകീകൃതമായ ഒരു സിവിൽ നിയമസംഹിത", "ഗ്രാമപഞ്ചായത്തുകളുടെ രൂപീകരണം", "അയിത്താചാര നിർമ്മാർജ്ജനം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ കേന്ദ്ര കാര്യ നിർവഹണ വിഭാഗവുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന / പ്രസ്താവനകൾ ഏത്?\n(i) ഇന്ത്യൻ ഭരണഘടന അനുസരിച്ച് രാഷ്ട്രത്തിന്റെ തലവൻ പ്രസിഡന്റും ഗവൺമെന്റിന്റെ തലവൻ പ്രധാനമന്ത്രിയും ആണ്.\n(ii) ഇന്ത്യൻ പാർലമെന്റ് പാസാക്കുന്ന എല്ലാ ബില്ലുകളും നിയമമാകുന്നത് പ്രസിഡന്റിന്റെ അംഗീകാരത്തോടുകൂടിയാണ്.\n(iii) ഭരണഘടനയുടെ 91മത് ഭേദഗതി അനുസരിച്ച് കേന്ദ്രമന്ത്രി സഭയുടെ പരമാവധി അംഗസംഖ്യ ലോക്സഭയിലെ മൊത്തം അംഗങ്ങളുടെ 20 ശതമാനത്തിൽ കൂടാൻ പാടില്ല.", options: ["(i) (ii) മാത്രം", "(ii) (iii) മാത്രം", "(i) (iii) മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന ഇനങ്ങളിൽ നിന്നും കൺകറണ്ട് ലിസ്റ്റിൽ ഉൾപ്പെട്ട വിഷയം കണ്ടെത്തുക?", options: ["ഇൻഷുറൻസ്", "വനം", "പോലീസ്", "കൃഷി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ എഴുപത്തിമൂന്നാമത് ഭേദഗതി പ്രകാരം ഇന്ത്യയിൽ നടപ്പിലാക്കിയ പഞ്ചായത്തിരാജ് നിയമവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന / പ്രസ്താവനകൾ ഏത്?\n(i) സംസ്ഥാനങ്ങളിൽ ഗ്രാമ, ബ്ലോക്ക്, ജില്ലാ തലങ്ങളിൽ ഒരു ത്രിതല പഞ്ചായത്ത് രാജ് സംവിധാനം സ്ഥാപിക്കുന്നതിന് ഈ നിയമം വ്യവസ്ഥ ചെയ്യുന്നു.\n(ii) സംസ്ഥാനങ്ങളിലെ പ്രാദേശിക ഗവൺമെന്റുകളുടെ ധനസ്ഥിതി പരിശോധിക്കുന്നതിനായി ഓരോ പത്ത് വർഷം കൂടുമ്പോഴും സംസ്ഥാന ഗവൺമെന്റ് ഒരു സംസ്ഥാന ധനകാര്യ കമ്മീഷനെ നിയമിക്കുന്നതിന് ഈ നിയമം വ്യവസ്ഥ ചെയ്യുന്നു.\n(iii) പഞ്ചായത്തുകളുടെ അധികാരങ്ങളും ചുമതലകളുമായി ബന്ധപ്പെട്ട വിഷയങ്ങൾ ഭരണഘടനയുടെ പതിനൊന്നാം പട്ടികയിൽ ഉൾപ്പെടുത്തിയിട്ടുണ്ട്.", options: ["(i) (ii) മാത്രം", "(ii) (iii) മാത്രം", "(i) (iii) മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിൽ എല്ലാ തെരഞ്ഞെടുപ്പുകളും ഒരുമിച്ച് നടത്തുന്നതിനായി അവതരിപ്പിക്കപ്പെട്ട “ഒരു രാജ്യം ഒരു തിരഞ്ഞെടുപ്പ്” എന്ന ആശയത്തെക്കുറിച്ച് പഠിച്ച് റിപ്പോർട്ട് സമർപ്പിക്കുന്നതിനായി കേന്ദ്രസർക്കാർ നിയോഗിച്ച ഉന്നത സമിതിയുടെ അധ്യക്ഷൻ ആരാണ്?", options: ["ഗ്യാനേഷ് കുമാർ", "അമിത് ഷാ", "രാംനാഥ് കോവിന്ദ്", "ഗുലാം നബി ആസാദ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ മുന്നാക്കസമുദായങ്ങളിലെ സാമ്പത്തികമായി പിന്നാക്കം നിൽക്കുന്ന കുടുംബങ്ങളിലുള്ളവർക്ക്, വിദ്യാഭ്യാസത്തിനും പ്രവേശന/മത്സര പരീക്ഷ പരിശീലനത്തിനും കേരളസംസ്ഥാന മുന്നാക്കസമുദായ ക്ഷേമ കോർപ്പറേഷൻ നൽകുന്ന സ്കോളർഷിപ്പിന്റെ പേരെന്താണ്?", options: ["സ്നേഹസ്പർശം", "സ്നേഹപൂർവ്വം", "വിദ്യാകിരണം", "വിദ്യാസമുന്നതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന ആസൂത്രണ ബോർഡിന്റെ അധ്യക്ഷൻ ആരാണ്?", options: ["മുഖ്യമന്ത്രി", "തദ്ദേശ സ്വയംഭരണ വകുപ്പ് മന്ത്രി", "ചീഫ് സെക്രട്ടറി", "ധനകാര്യവകുപ്പ് സെക്രട്ടറി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ നടപ്പിലാക്കിയ പഞ്ചായത്തിരാജ് നിയമവുമായി ബന്ധപ്പെട്ട യോജിക്കുന്ന പ്രസ്താവന / പ്രസ്താവനകൾ കണ്ടെത്തുക?\n(i) ഇന്ത്യൻ പാർലമെന്റ് പാസാക്കിയ ഭരണഘടനയുടെ 73 ഭേദഗതി പഞ്ചായത്തുകളിലെയും 74 ഭേദഗതി മുനിസിപ്പാലിറ്റികളിലെയും പ്രാദേശിക ഗവൺമെന്റുകളെ സംബന്ധിച്ചുള്ളതാണ്.\n(ii) ഒരു ഗ്രാമപഞ്ചായത്തിലെ ഓരോ വാർഡിലെയും മുഴുവൻ സമ്മതിദായകരും അതതു വാർഡിന്റെ ഗ്രാമസഭകളിലെ അംഗങ്ങളാണ്.\n(iii) കേരള സംസ്ഥാനത്തിൽ പഞ്ചായത്തുകളിലെയും മുനിസിപ്പാലിറ്റികളിലെയും എല്ലാ തലങ്ങളിലുമുള്ള മൊത്തം സീറ്റുകളുടെ 50% സ്ത്രീകൾക്കായി സംവരണം ചെയ്തിരിക്കുന്നു.", options: ["(i) മാത്രം", "(ii) (iii) മാത്രം", "(i) (iii) മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മയക്കുമരുന്നുകളുടെ വിതരണവും ഉപയോഗവും വ്യാപനവും തടയാൻ കേരള സംസ്ഥാന പോലീസ് രൂപ നൽകിയ പദ്ധതിയുടെ പേര് എന്താണ്?", options: ["വിമുക്തി", "യോദ്ധാവ്", "കവചം", "പോരാളി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വിറ്റാമിൻ Aയുടെ തുടർച്ചയായ അഭാവം കാരണം കാഴ്ച പൂർണ്ണമായും നഷ്ടപ്പെടുന്ന രോഗാവസ്ഥയുടെ പേരെന്ത്?", options: ["സിറോഫ്താൽമിയ", "ഗ്ലോക്കോമ", "അസ്റ്റിഗ്മാറ്റിസം", "വർണ്ണാന്ധത"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സ്റ്റേറ്റ് എയ്ഡ്സ് കൺട്രോൾ സൊസൈറ്റിയുടെ നേതൃത്വത്തിൽ കേരളത്തിലെ വിദ്യാഭ്യാസസ്ഥാപനങ്ങളിൽ എയ്ഡ്സ് ബോധവൽക്കരണം എന്ന ആശയം മുൻനിർത്തി പ്രവർത്തിക്കുന്ന ക്ലബ് ഏത്?", options: ["നേച്ചർ ക്ലബ്", "സയൻസ് ക്ലബ്", "പിങ്ക് റിബൺ ക്ലബ്", "റെഡ് റിബൺ ക്ലബ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യനിലെ അസ്ഥികളുമായി ബന്ധപ്പെട്ട ചില പ്രസ്താവനകൾ ചുവടെ നൽകിയിരിക്കുന്നു. അവയിൽ നിന്ന് ശരിയായവ തെരഞ്ഞെടുക്കുക.\n(i) പ്രായപൂർത്തിയായ മനുഷ്യ ശരീരത്തിൽ 206 അസ്ഥികളുണ്ട്.\n(ii) മനുഷ്യരിൽ 12 ജോഡി വാരിയെല്ലുകൾ ഉണ്ട്.\n(iii) മനുഷ്യരിൽ തലയോട്ടിയിൽ മാത്രം 32 അസ്ഥികളുണ്ട്.", options: ["(i) & (iii) ശരിയാണ്", "(i) & (ii) ശരിയാണ്", "(ii) & (iii) ശരിയാണ്", "(iii) മാത്രം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അമൃതാദേവി ബിഷ്ണോയ് അവാർഡ് ഏത് മേഖലയുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["തണ്ണീർത്തട സംരക്ഷണം", "വൈദ്യശാസ്ത്രം", "വനസംരക്ഷണം", "ബഹിരാകാശ ഗവേഷണം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സൗത്താഫ്രിക്കയിൽ നിന്ന് അടുത്ത കാലത്തായി കണ്ടെത്തിയ ‘ഹോമോനലേഡി’ എന്ന മനുഷ്യപൂർവ്വികന്റെ അവശിഷ്ടങ്ങൾ ലഭ്യമായത് ഏത് ഗുഹയിൽ നിന്നാണ്?", options: ["കാർല കേവ്", "റൈസിംഗ് സ്റ്റാർ കേവ്", "ബോറാ കേവ്", "വൈറ്റ് സ്കാർ കേവ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "അമേരിക്കൻ പ്രസിഡന്റ് ഡൊണാൾഡ് ട്രംപ്, ‘വുമൻ വിത്ത് വൈൽഡ് ഹെയർ’ എന്ന് വിശേഷിപ്പിച്ചത് ആരെയാണ്?", options: ["ഇന്ദിരാഗാന്ധി", "കല്പന ചൗള", "വൻഗാരി മാതായ്", "സുനിത വില്യംസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ദൃശ്യപ്രകാശത്തിന്റെ ആവൃത്തി f₁ ഉം മൈക്രോവേവിന്റെ ആവൃത്തി f₂ ഉം X കിരണങ്ങളുടെ ആവൃത്തി f₃ ഉം ആണെങ്കിൽ താഴെ തന്നിരിക്കുന്നതിൽ നിന്നും ശരിയായത് തെരഞ്ഞെടുക്കുക.", options: ["f₃ > f₁ > f₂", "f₂ > f₃ > f₁", "f₁ > f₂ > f₃", "f₁ < f₂ < f₃"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു പ്രൊജക്ടൈലിന്റെ പറക്കൽ സമയം 2 sec ആണ്. അതിന്റെ പരമാവധി ഉയരം കണക്കാക്കുക. (g = 10 m/s²)", options: ["10 m", "5 m", "2.5 m", "1.25 m"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ഗുരുത്വാകർഷണം മൂലമുള്ള ത്വരണത്തെ (g) സംബന്ധിച്ച് ശരിയായവ ഏതൊക്കെ?\n(i) ഭൂമോപരിതലത്തിൽ നിന്നും മുകളിലേക്ക് പോകുന്തോറും ‘g’ യുടെ മൂല്യം കുറഞ്ഞു വരുന്നു.\n(ii) ഭൂമോപരിതലത്തിൽ നിന്നും ആഴത്തിലേക്കു പോകുന്തോറും ‘g’ യുടെ മൂല്യം കൂടി വരുന്നു.\n(iii) ധ്രുവപ്രദേശങ്ങളിലാണ് ‘g’ യ്ക്ക് ഏറ്റവും ഉയർന്ന മൂല്യം.", options: ["മൂന്ന് പ്രസ്താവനകളും ശരിയാണ്", "ഒന്നും രണ്ടും പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "ഒന്നും മൂന്നും പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "രണ്ടും മൂന്നും പ്രസ്താവനകൾ മാത്രം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ബഹിരാകാശത്തുവച്ച് ഉപഗ്രഹങ്ങളെ കൂട്ടിയോജിപ്പിക്കുന്ന ‘സ്പേസ് ഡോക്കിംഗ്’ വിജയകരമായി പരീക്ഷിച്ച നാലാമത്തെ രാജ്യമാണ് ഇന്ത്യ. ഏതൊക്കെ ഉപഗ്രഹങ്ങളെയാണ് ‘സ്പേസ് ഡോക്കിംഗ്’ വഴി ബന്ധിപ്പിച്ചത്?", options: ["SDX-01 and SDX-02", "SDS-01 and SDS-02", "SPX-01 and SPX-02", "SPS-01 and SPS-02"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചില മൂലകങ്ങളെ ബ്ലോക്ക് അടിസ്ഥാനത്തിൽ പട്ടികപ്പെടുത്തിയിരിക്കുന്നു (ടൈറ്റാനിയം-d, ഓസ്മിയം-d, തോറിയം-f, ഫെർമിയം-f). ഇതിൽ നിന്നും ട്രാൻസ് യുറേനിയം മൂലകത്തെ കണ്ടെത്തുക?", options: ["തോറിയം", "ഓസ്മിയം", "ഫെർമിയം", "ടൈറ്റാനിയം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിട്ടുള്ള പ്രസ്താവനകളിൽ അമോണിയ എന്ന സംയുക്തത്തിനെക്കുറിച്ച് ശരിയായവ കണ്ടെത്തുക?\n(i) അമോണിയ തന്മാത്രയ്ക്ക് ത്രികോണീയ പിരമിഡ് ആകൃതിയാണ്.\n(ii) രൂക്ഷ ഗന്ധമുള്ള നിറമില്ലാത്ത വാതകമാണ്.\n(iii) അമോണിയ വ്യാവസായികമായി ഉൽപാദിപ്പിക്കുന്നത് സമ്പർക്ക പ്രക്രിയ വഴിയാണ്.", options: ["Only (ii) and (iii)", "Only (i) and (ii)", "All of the above (i) (ii) and (iii)", "Only (i) and (iii)"], correctOptionIndex: 1 },
  // Q44 skipped (graph image question)
  { subjectCode: "current-affairs", questionMl: "ചന്ദ്രന്റെ ദക്ഷിണ ധ്രുവത്തിൽ ഏത് അലോഹ മൂലകത്തിന്റെ സാന്നിധ്യമാണ് ചാന്ദ്രയാൻ-3 കണ്ടെത്തിയത്?", options: ["S", "Al", "Ti", "Ca"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "തൃശൂർപൂരം ആരംഭിച്ച രാജാവ് ആരാണ്?", options: ["കോഴിക്കോട് സാമൂതിരി", "മാർത്താണ്ഡവർമ്മ", "ശക്തൻ തമ്പുരാൻ", "കേരളവർമ്മ മഹാരാജാവ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "താഴെ പറയുന്നവയിൽ 2024ലെ മേജർ ധ്യാൻചന്ദ് ഖേൽരത്ന അവാർഡ് നേടാത്തത് ആര്?", options: ["ഗുകേഷ് ഡി", "മനുഭാക്കർ", "ഹർമൻപ്രീത് സിംഗ്", "സുഖ്ജീത് സിംഗ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ മാർകുര്യാക്കോസ് ഏലിയാസ് ചാവറയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏതൊക്കെ?\n(i) പ്രായംചെന്നവർക്കു വേണ്ടി മധ്യകേരളത്തിൽ അനാഥാലയങ്ങൾ സ്ഥാപിച്ചു.\n(ii) സംസ്കൃത വിദ്യാലയം സ്ഥാപിച്ചു.\n(iii) വേദാധികാരനിരൂപണം എന്ന ഗ്രന്ഥം രചിച്ചു.", options: ["(i), (iii)", "(i), (ii)", "(ii), (iii)", "(i), (ii), (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇരയിമ്മൻ തമ്പി രചിച്ച ആട്ടക്കഥകൾ താഴെപറയുന്നവയിൽ ഏതാണ്?\n(i) കീചകവധം\n(ii) ഉത്തരാസ്വയംവരം\n(iii) നരകാസുരവധം", options: ["(ii), (iii)", "(i), (iii)", "(i), (ii)", "(i), (ii), (iii)"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "നോർവേയുടെ ഉന്നത ബഹുമതിയായ ഹോൾബെർഗ് പുരസ്കാരം നേടിയ ഇന്ത്യക്കാരി ആര്?", options: ["ഗായത്രിസ്പിവാക്ക്", "രശ്മിസിംഹ", "ഇന്ദ്ര കെ. നൂയി", "ഗാർഗീഘോഷ്"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "100നും 200നും ഇടയ്ക്ക് 9 കൊണ്ട് ഹരിക്കാൻ സാധിക്കാത്ത സംഖ്യകളുടെ തുക എത്ര?", options: ["13761", "13617", "13716", "13167"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു വൃത്തത്തിന്റെ വൃത്ത പരിധിയും (ചുറ്റളവ്) പരപ്പളവ് (വിസ്തീർണ്ണം) ഇവ തുല്യമായാൽ അതിന്റെ വ്യാസം എത്ര?", options: ["2 യൂണിറ്റ്", "π യൂണിറ്റ്", "4 യൂണിറ്റ്", "7 യൂണിറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിലെ മിനുട്ട് സൂചിക്ക് 5 cm നീളം ഉണ്ട്. രാവിലെ 6.05 മുതൽ രാവിലെ 6.40 വരെ അത് സഞ്ചരിച്ച ഭാഗത്തിന്റെ പരപ്പളവ് എന്ത്?", options: ["45 5/6 cm²", "45 6/5 cm²", "46 5/6 cm²", "46 6/5 cm²"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "തെറ്റായ പ്രസ്താവന ഏത്?", options: ["n ഒരു എണ്ണൽ സംഖ്യ ആയാൽ n³ − n എന്നത് 6 കൊണ്ട് ഹരിക്കാൻ പറ്റുന്നതായിരിക്കും.", "n ഒരു എണ്ണൽ സംഖ്യ ആയാൽ 12ⁿ ന്റെ ഒറ്റയുടെ സ്ഥാനം ചിലപ്പോൾ പൂജ്യം അല്ലെങ്കിൽ അഞ്ച് വരാവുന്നതാണ്.", "n ഒരു ഒറ്റസംഖ്യ ആയാൽ n² − 1 എന്നതിനെ 8 കൊണ്ട് ഹരിക്കാം.", "ഒരു ഒറ്റസംഖ്യയുടെ വർഗ്ഗം 4M + 1 എന്ന രൂപത്തിൽ എഴുതാം. (M ഒരു എണ്ണൽസംഖ്യ)"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ശ്രേണി പൂർത്തിയാക്കുക.\nBJF, DKH, FMJ, HPL, .......", options: ["KMN", "JIN", "KPO", "JTN"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "16 cm ചുറ്റളവ് ഉള്ള സമചതുരത്തിന്റെ ഉള്ളിൽ കൊള്ളാവുന്ന വൃത്തത്തിന്റെ പരപ്പളവ് എന്ത്?", options: ["18.23 cm²", "14.92 cm²", "12.56 cm²", "15.86 cm²"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "86 + 52 = 5, 63 + 72 = 8 ആയാൽ 83 + 72 എത്ര?", options: ["9", "10", "11", "12"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "34 − [20 ÷ 5 + {17 − 2 × 3 + 18 ÷ 9 − 3} + 10] എത്ര ആയിരിക്കും?", options: ["10", "0", "20", "15"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "x − 1/x = 3; x ≠ 0 ആയാൽ x⁴ + 1/x⁴ ന്റെ വില എന്ത്?", options: ["123", "129", "114", "119"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "PROGRESSന്റെ കോഡ് OQQSNPFHQSDFRTRT ആയാൽ KITEന്റെ കോഡ് എന്ത്?", options: ["JLHJUSDF", "JLHJSUDF", "LJJHUSFD", "EGHJSUDF"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Identify the segment of the sentence that contains a grammatical error.\nIt actually / does take place / and the water on this area / is forbidden.", options: ["is forbidden", "does take place", "and the water on this area", "It actually"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Select the most appropriate antonym of the word, indefatigable", options: ["indolent", "unabated", "intense", "feverish"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Rearrange the parts of the sentence in correct order.\nDue to ___________\n(P) the tsunami of 2004\n(Q) the coastal regions of Tamil Nadu\n(R) the lack of an adequate warning system,\n(S) devastated a large portion of", options: ["PQRS", "PRSQ", "RSPQ", "RPSQ"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: 'Select the correct indirect form of the given sentence.\nJohn said to Teena, "Where were you going?"', options: ["John asked Teena where she was going.", "John asked Teena where she had been going.", "John asked Teena where were she going.", "John asked Teena where was she going."], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct spelling from the options below.", options: ["aquaintance", "acquaintence", "acquaintance", "acquintance"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "If she had taken the medicine, she ___________ better.", options: ["could feel", "would have felt", "could have feel", "would felt"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Every school and college ___________ a library. The students, along with their friends, ___________ the library.", options: ["have, visit", "has, visits", "has, visit", "have, visits"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "His wife can't ___________ his terrible behaviour anymore.", options: ["put in with", "put on", "put out", "put up with"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Find out the compound word.", options: ["whirlwind", "blackboard", "blacksmith", "all of these"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: '“Have the whip hand” means ___________', options: ["to swear falsely", "to be in a position to control", "to smell unpleasant", "to a suspicion"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ഒറ്റപ്പദമാക്കുക :\nസുമിത്രയുടെ പുത്രൻ", options: ["സുമിത്രൻ", "സൗമിത്രി", "സുമത്രർ", "സുമിത്രൻ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "പര്യായപദം :\nതാഴെ തന്നിരിക്കുന്ന സൂചനകളിൽ നിന്നും 'മാവി'ന്റെ പര്യായപദം എടുത്തെഴുതുക.", options: ["പനസം", "മാലതി", "ചൂതം", "നീപം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ സ്ത്രീലിംഗ പ്രത്യയം ഏതാണ്?", options: ["ത്തി", "കൾ", "തു", "അൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "വിപരീതപദം എഴുതുക :\nഗൗരവം × ___________", options: ["സഗൗരവം", "അഗൗരവം", "പിണക്കം", "ലാഘവം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ജീവിതത്തിൽ അപായസാധ്യതകളെ നേരിടാൻ തയാറുള്ളവർ അഭിവൃദ്ധി പ്രാപിക്കും എന്ന അർത്ഥത്തിൽ ഉപയോഗിക്കുന്ന പഴഞ്ചൊല്ല് ഏതാണ്?", options: ["അനുഭവമാണ് ഏറ്റവും നല്ല ഗുരുനാഥൻ", "ഭാഗ്യം ധീരനെ തുണയ്ക്കുന്നു", "സംതൃപ്തിയാണ് നല്ല വേതനം", "ധൃതിയിൽ ചെയ്യുന്നത് പാഴായിപ്പോകും"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'കേട്ടു' എന്ന പദം ശരിയായി പിരിച്ചെഴുതിയാൽ?", options: ["കേൾ + തു", "കേൾ + ടു", "കേൾ + ഇട്ടു", "കേ + ഇട്ടു"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "കണ്ണടച്ചിരുട്ടാക്കുക എന്ന ശൈലി താഴെ തന്നിരിക്കുന്നവയിൽ എന്തിനെ സൂചിപ്പിക്കുന്നു?", options: ["നോട്ടമിടുക", "ആഗ്രഹിക്കുക", "സത്യവിരുദ്ധമായി പ്രവർത്തിക്കുക", "വ്യാമോഹിക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'ആർ'-ഏത് ബഹുവചന പ്രത്യയമാണ്?", options: ["സലിംഗ ബഹുവചനം", "അലിംഗ ബഹുവചനം", "സാമാന്യലിംഗ ബഹുവചനം", "പൂജക ബഹുവചനം"], correctOptionIndex: 3 },
  // Q79 skipped (X in Final Key)
  { subjectCode: "regional-language", questionMl: "ദുഷ്യന്തന്റെ വെള്ളക്കുതിര ഇന്നലെ വേഗം ഓടി. - ഈ വാക്യത്തിലെ ആഖ്യാതം ഏത്?", options: ["ഓടി", "കുതിര", "വേഗം", "ദുഷ്യന്തൻ"], correctOptionIndex: 0 },
  // Q86–Q95 (pages 566–567, NHRC/SHRC & RTI Act; Q92=X skipped)
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യാവകാശ കമ്മീഷന്റെ നേരിട്ടുള്ള അധികാരത്തിൽ വരാത്തത് ഏതാണ്?", options: ["ഏതെങ്കിലും ആളെ അറസ്റ്റ് ചെയ്യുന്നതിന്", "ഏതെങ്കിലും ആളെ സമൻസ് ചെയ്യുകയും, ഹാജരാക്കുകയും, വിസ്തരിക്കുകയും ചെയ്യുന്നത്", "ഏതെങ്കിലും പ്രമാണം കണ്ടെത്തുവാനും ഹാജരാക്കുവാനും ആവശ്യപ്പെടുന്നത്", "ഏതെങ്കിലും ഓഫീസിൽ നിന്നും ഏതെങ്കിലും പൊതു രേഖയോ പകർപ്പോ ആവശ്യപ്പെടുന്നത്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ അംഗങ്ങളിൽപ്പെടാത്തത് ആരാണ്?", options: ["ഒരു ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ് ആയിരുന്ന വ്യക്തി", "ഒരു ഹൈക്കോടതിയിൽ ഒരു ജഡ്ജി ആയിരുന്നതോ ആയിരിക്കുന്നതോ ആയ വ്യക്തി", "കുറഞ്ഞത് 7 വർഷം ആ സംസ്ഥാനത്തെ ജില്ലാ ജഡ്ജി ആയിരുന്ന ഒരു ജില്ലാ ജഡ്ജി", "സുപ്രീം കോടതി ജഡ്ജി ആയിരുന്നതോ ആയ ഒരു വ്യക്തി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ആരോപിക്കപ്പെടുന്ന പ്രവർത്തി ചെയ്ത തിയ്യതി മുതൽ എത്ര കാലാവധി കഴിഞ്ഞ ശേഷം ഏതൊരു സംഗതിയിലും മനുഷ്യാവകാശ കമ്മീഷൻ അന്വേഷണ വിചാരണ നടത്തുവാൻ പാടുള്ളതല്ല?", options: ["6 മാസം", "2 വർഷം", "1 വർഷം", "കാലാവധി ഇല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യാവകാശ കമ്മീഷന്റെ കാര്യക്ഷമമായ നിർവ്വഹണത്തിന് ഏത് റാങ്കിൽ കുറയാത്ത പോലീസ് ഓഫീസറെയാണ് സെക്ഷൻ : 27 പ്രകാരം നിയോഗിക്കേണ്ടത്?", options: ["DGP", "ADGP", "DIG", "IG"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷന്റെ ചെയർ പേഴ്സന്റെയും അംഗങ്ങളുടെയും നിയമനം ഗവർണ്ണർ നടത്തുന്നതിന് ശിപാർശ ചെയ്യേണ്ടുന്ന കമ്മിറ്റിയിൽ അംഗമല്ലാത്ത വ്യക്തി ചുവടെ പറയുന്നതിൽ ആരാണ്?", options: ["മുഖ്യമന്ത്രി", "പ്രതിപക്ഷ നേതാവ്", "നിയമ മന്ത്രി", "നിയമ സഭ സ്പീക്കർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം 2005 പ്രകാരം ആവശ്യപ്പെട്ടിട്ടുള്ള വിവരം ഒരു വ്യക്തിയുടെ ജീവനും സ്വാതന്ത്ര്യവും സംബന്ധിച്ചുള്ളതാണെങ്കിൽ, അപേക്ഷ ലഭിച്ച് എത്ര സമയത്തിനുള്ളിൽ മറുപടി നൽകണം?", options: ["24 മണിക്കൂർ", "72 മണിക്കൂർ", "48 മണിക്കൂർ", "50 മണിക്കൂർ"], correctOptionIndex: 2 },
  // Q92 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "വിവരം ലഭിക്കുവാനുള്ള അവകാശം ഇൻഡ്യൻ ഭരണ ഘടനയുടെ എത്രാമത്തെ അനുച്ഛേദം ഉറപ്പ് വരുത്തുന്നു?", options: ["19", "20", "21", "22"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം 2005 പ്രകാരം ഏതെങ്കിലും വിധത്തിൽ വിവരം നൽകുന്നത് തടസ്സപ്പെടുത്തുകയോ ചെയ്തിട്ടുള്ളപ്പോൾ 250 വീതം ഓരോ ദിവസം പിഴ ചുമത്തേണ്ടതും അത്തരത്തിലുള്ള പിഴ സംഖ്യ എത്ര രൂപയിൽ കവിയാൻ പാടില്ലാത്തതുമാകുന്നു?", options: ["15,000", "20,000", "25,000", "30,000"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം 2005 സെക്ഷൻ 8 പ്രകാരം ചുവടെ പറഞ്ഞിരിക്കുന്നതിൽ വിവരം വെളിപ്പെടുത്തുന്നതിൽ നിന്നും ഒഴിവാക്കൽ ചെയ്തിട്ടുള്ളത്.\n(i) ഭാരതത്തിന്റെ പരമാധികാരത്തെയും അഖണ്ഡതയെയും സുരക്ഷിതത്വത്തെയും മറ്റും ഹാനികരമായി ബാധിക്കുന്നവ.\n(ii) വിദേശസർക്കാരിൽ നിന്നും ലഭിച്ച രഹസ്യ വിവരം.\n(iii) അറസ്റ്റിനെയോ, പ്രോസിക്യൂഷന്റെ നടപടിക്രമത്തെ തടസ്സപ്പെടുത്തുന്ന വിവരം.\n(iv) മന്ത്രിസഭയുടെ തീരുമാനങ്ങളും അവയ്ക്കുള്ള കാരണങ്ങളും.", options: ["(i) & (ii)", "(i), (iii) & (iv)", "(i), (ii) & (iii)", "എല്ലാം ഒഴിവാക്കിയിരിക്കുന്നു"], correctOptionIndex: 2 },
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
      titleEn: "Kerala PSC Female APO / 10th Mains 2025 (057/2025-M)",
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
