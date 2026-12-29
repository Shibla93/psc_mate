import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2023 (024/2023/OL Final Key)";
const EXAM_YEAR = 2023;
const MOCK_TEST_TITLE =
  "Assistant Salesman KSCSC OL 2023 (024/2023/OL) — Official PYQ Mock Test (97 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 126–146, inline Final Answer Key)
// Post: Assistant Salesman (KSCSC Ltd.) - SSLC Level Main Exam (27-Apr-2023, Online Malayalam)
// Duration: 1 hr 30 min (90 min).
// 3 page-split questions excluded cleanly: Q20, Q51, Q89.
const QUESTIONS = [
  // Q1–Q19 (pages 126–130, inline Final Answer Key)
  { subjectCode: "general-knowledge", questionMl: "1857 ലെ ഒന്നാം സ്വാതന്ത്ര്യസമരത്തോട് അനുബന്ധിച്ച് ഇന്ത്യയുടെ ചക്രവർത്തിയായി പ്രഖ്യാപിക്കപ്പെട്ട മുഗളവംശജൻ ആരായിരുന്നു?", options: ["നാനാ സാഹിബ്", "താന്തിയാതോപ്പി", "ബഹദൂർഷാ രണ്ടാമൻ", "മൗലവി അഹമ്മദുള്ള"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാമ്പത്തിക ചോർച്ചാസിദ്ധാന്തം ആദ്യമായി അവതരിപ്പിച്ച ഇന്ത്യാക്കാരൻ ആരായിരുന്നു?", options: ["രമേഷ് ചന്ദ്രദത്ത്", "ഗോപാലകൃഷ്ണ ഗോഖലെ", "മഹാത്മാഗാന്ധി", "ദാദാബായ് നവറോജി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "അമേരിക്കൻ ഭരണഘടന തയ്യാറാക്കുന്നതിന് ചേർന്ന ഭരണഘടനാ കൺവൻഷന് നേതൃത്വം നൽകിയതാര്?", options: ["ജയിംസ് മാഡിസൺ", "ജോർജ്ജ് വാഷിംഗ്ടൺ", "ജോൺ ലോക്ക്", "തോമസ്പെയിൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'രക്തരൂഷിതമായ ഞായറാഴ്ച' ഏത് രാജ്യത്തിലെ സമരങ്ങളുമായി ബന്ധപ്പെട്ടതായിരുന്നു?", options: ["അമേരിക്ക", "ബ്രിട്ടൺ", "ചൈന", "റഷ്യ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2021 ലെ ടോക്യോ ഒളിമ്പിക്സിൽ ഇന്ത്യക്ക് വേണ്ടി അത് ലറ്റിക്സിൽ ആദ്യ സ്വർണ്ണം നേടിയ നീരജ് ചോപ്ര ഏത് സംസ്ഥാനക്കാരനാണ്?", options: ["കർണ്ണാടക", "ഗുജറാത്ത്", "പഞ്ചാബ്", "ഹരിയാന"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂഘടനയിൽ മോഹോ വിച്ഛിന്നതയെ സംബന്ധിച്ച് ചുവടെ നൽകിയിട്ടുള്ളവയിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\ni. ഭൂമിയുടെ പുറം പാളിയായ ഭൂവൽക്കത്തെ മാന്റിലിൽ നിന്നും വേർതിരിക്കുന്നു.\nii. മോഹോ വിച്ഛിന്നതയിൽ തുടങ്ങി 2900 കിലോമീറ്റർ ആഴം വരെ മാന്റിൽ വ്യാപിച്ചിരിക്കുന്നു.\niii. ശിലാമണ്ഡലത്തിന് തൊട്ടുതാഴെ അർദ്ധദ്രവാവസ്ഥയിൽ കാണുന്ന ഭാഗമാണ് മോഹോ വിച്ഛിന്നത.\niv. ശിലാദ്രവത്തിന്റെ പ്രഭവമണ്ഡലമാണ് മോഹോ വിച്ഛിന്നത.", options: ["(i) ഉം (ii) ഉം പ്രസ്താവനകൾ മാത്രമാണ് ശരി", "(iii) ഉം (iv) ഉം പ്രസ്താവനകൾ മാത്രമാണ് ശരി", "പ്രസ്താവന (iv) മാത്രമാണ് ശരി", "നൽകിയിട്ടുള്ള എല്ലാ പ്രസ്താവനകളും ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ നല്കിയിട്ടുള്ളവയിൽ ഏത് നദിയാണ് വടക്ക് പടിഞ്ഞാറു ദിശയിലേക്ക് ലഡാക്ക്, സൻസ്കാർ എന്നീ മലനിരകൾക്കിടയിലൂടെ ഒഴുകുന്നത്?", options: ["ബിയാസ്", "സാങ്പോ", "സത്ലജ്", "സിന്ധു"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "തിരുവനന്തപുരത്ത് ഭൗമോപരിതലത്തിൽ സ്ഥാപിച്ചിരിക്കുന്ന ഒരു തെർമോമീറ്ററിൽ ഇന്ന് ഉച്ചക്ക് 2 മണിക്ക് അന്തരീക്ഷ ഊഷ്മാവ് 25 ഡിഗ്രി സെൽഷ്യസ് രേഖപ്പെടുത്തുന്നുവെങ്കിൽ ക്രമമായ താപനഷ്ടനിരക്ക് അനുസരിച്ച് നേരെ 165 മീറ്റർ ഉയരത്തിൽ അന്തരീക്ഷ ഊഷ്മാവ് എത്രയായിരിക്കും?", options: ["22 ഡിഗ്രി സെൽഷ്യസ്", "23 ഡിഗ്രി സെൽഷ്യസ്", "24 ഡിഗ്രി സെൽഷ്യസ്", "25 ഡിഗ്രി സെൽഷ്യസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ അച്ചൻകോവിൽ ഏത് ജൈവമണ്ഡല സംരക്ഷിത മേഖലയിൽ (Biosphere Reserve) ഉൾപ്പെടുന്നു?", options: ["തെന്മല", "നീലഗിരി", "നെയ്യാർ", "അഗസ്ത്യമലൈ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ആദ്യ ഗ്രീൻ ഹൈഡ്രജൻ മൊബിലിറ്റി പദ്ധതി നടപ്പിലാക്കുന്നതിന് എൻ.ടി.പി.സി. (NTPC) യുമായി കരാറൊപ്പിട്ട സംസ്ഥാനം/കേന്ദ്ര ഭരണ പ്രദേശം", options: ["പുതുച്ചേരി", "ലഡാക്ക്", "ഡൽഹി", "ഹിമാചൽ പ്രദേശ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\ni. ഇന്ത്യയിൽ പ്ലാനിങ്ങ് കമ്മീഷൻ സ്ഥാപിതമായത് 1950 ലാണ്\nii. പ്ലാനിങ്ങ് കമ്മീഷൻ ഒരു ഭരണഘടനാ സ്ഥാപനമാണ്\niii. പ്ലാനിങ്ങ് കമ്മീഷൻ ഒരു ഉപദേശക സമിതിയാണ്\niv. പ്ലാനിങ്ങ് കമ്മീഷന് പകരം നീതി ആയോഗ് എന്ന സ്ഥാപനം നിലവിൽ വന്നത് 2018 ൽ ആണ്.", options: ["i, ii and iii", "i and iii", "i, ii, iii and iv", "i, iii and iv"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\nA. ഹരിത വിപ്ലവം — i. മത്സ്യ ഉൽപാദനം\nB. ധവള വിപ്ലവം — ii. പഴം, പച്ചക്കറി ഉൽപാദനം\nC. നീല വിപ്ലവം — iii. ഭക്ഷ്യ ഉൽപാദനം\nD. മഞ്ഞ വിപ്ലവം — iv. പാൽ ഉൽപാദനം\nE. സുവർണ്ണ വിപ്ലവം — v. എണ്ണക്കുരു ഉൽപാദനം", options: ["A-iii B-iv C-v D-i E-ii", "A-iii B-iv C-ii D-v E-i", "A-iv B-ii C-v D-i E-iii", "A-iii B-iv C-i D-v E-ii"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2011 ലെ സെൻസസ് റിപ്പോർട്ട് അനുസരിച്ച് സ്ത്രീ-പുരുഷ അനുപാതത്തിന്റെ അടിസ്ഥാനത്തിൽ ഇന്ത്യൻ സംസ്ഥാനങ്ങളെ/കേന്ദ്രഭരണ പ്രദേശങ്ങളെ ക്രമപ്പെടുത്തുക.\ni. ആന്ധ്രാപ്രദേശ്  ii. തമിഴ്നാട്  iii. പുതുച്ചേരി  iv. കേരളം  v. ഛത്തീസ്ഗഡ്", options: ["iv, i, iii, v and ii", "iv, v, i, iii and ii", "iv, iii, ii, i and v", "iv, iii, v, i and ii"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "റിസർവ്വ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ ഇപ്പോഴത്തെ ഗവർണ്ണർ", options: ["ഊർജ്ജിത് പട്ടേൽ", "ഡി. സുബ്ബറാവു", "ശക്തികാന്ത ദാസ്", "രഘുറാം രാജൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഇന്ത്യൻ പഞ്ചവത്സര പദ്ധതികളുടെ അടിസ്ഥാന ലക്ഷ്യങ്ങൾ ഏതെല്ലാം?\ni. സാമ്പത്തിക വളർച്ച  ii. സ്വാശ്രയത്വം  iii. ആധുനികവൽക്കരണം  iv. കയറ്റുമതി", options: ["i, ii and iii", "i, ii and iv", "i, iii and iv", "ii, iii and iv"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ജനാധിപത്യേതര ഗവൺമെന്റ് എന്നാൽ;\ni. ജനങ്ങൾ തിരഞ്ഞെടുക്കുന്ന ജനപ്രതിനിധികളുടെ ഭരണം\nii. ജനങ്ങൾക്ക് അഭിപ്രായ സ്വാതന്ത്ര്യവും അവകാശങ്ങളും പരിമിതമാണ്\niii. ഭരണാധികാരികളും നിയമത്തിന് വിധേയരായി പ്രവർത്തിക്കുന്നു\niv. ഭരണാധികാരികൾ നിയമത്തിന് അതീതമായി പ്രവർത്തിക്കുന്നു", options: ["i, iv എന്നിവ ശരിയാണ്", "i, iii എന്നിവ ശരിയാണ്", "iii, iv എന്നിവ ശരിയാണ്", "ii, iv എന്നിവ ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായത് കണ്ടെത്തുക\ni. ഇൻഡ്യയിൽ നിയമനിർമ്മാണ വിഭാഗം എന്നാൽ രാഷ്ട്രപതി, രാജ്യസഭ, ലോകസഭ എന്നിവ ഉൾപ്പെടുന്നു\nii. ഇൻഡ്യയിൽ കാര്യനിർവ്വഹണ വിഭാഗം എന്നാൽ രാഷ്ട്രപതി, ഉപരാഷ്ട്രപതി, പ്രധാനമന്ത്രി, മന്ത്രിസഭ, ഉദ്യോഗസ്ഥവൃന്ദം എന്നിവ ഉൾപ്പെടുന്നു\niii. ഇൻഡ്യയിൽ നിയമനിർമ്മാണ വിഭാഗം എന്നാൽ രാജ്യസഭ, ലോകസഭ എന്നിവ ഉൾപ്പെടുന്നു\niv. ഇൻഡ്യയിൽ കാര്യനിർവ്വഹണ വിഭാഗം എന്നാൽ രാഷ്ട്രപതി, പ്രധാനമന്ത്രി, മന്ത്രിസഭ എന്നിവ ഉൾപ്പെടുന്നു", options: ["i, iv എന്നിവ ശരിയാണ്", "ii, iii എന്നിവ ശരിയാണ്", "i, ii എന്നിവ ശരിയാണ്", "iii, iv എന്നിവ ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ തെരഞ്ഞെടുപ്പ് പ്രക്രിയയിൽ നിർബന്ധമായും പാലിക്കേണ്ട ഘട്ടങ്ങൾ ക്രമപ്പെടുത്തുക\ni. നാമനിർദ്ദേശപത്രികകളുടെ സൂക്ഷ്മ പരിശോധന\nii. നാമനിർദ്ദേശ പത്രിക പിൻവലിക്കൽ\niii. തിരഞ്ഞെടുപ്പ് വിജ്ഞാപനം പുറപ്പെടുവിക്കൽ\niv. നാമനിർദ്ദേശ പത്രിക സമർപ്പിക്കൽ", options: ["iii, ii, i, iv", "iii, iv, i, ii", "iv, iii, ii, i", "iii, ii, iv, i"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിൽ മൗലിക അവകാശങ്ങളിൽ സ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം എന്നതിൽ ഉൾപ്പെടുന്നത് ഏവയെന്ന് കണ്ടെത്തുക\ni. സ്ഥാനപേരുകൾ നിർത്തലാക്കൽ\nii. സംഘടനകൾ രൂപീകരിക്കുവാനുള്ള അവകാശം\niii. അന്യായമായ അറസ്റ്റിൽ നിന്നും സംരക്ഷണം\niv. സ്വതന്ത്രമായി ഏതു മതത്തിലും വിശ്വസിക്കുന്നതിനുള്ള അവകാശം", options: ["ii, iii എന്നിവ ശരിയാണ്", "i, ii എന്നിവ ശരിയാണ്", "iii, iv എന്നിവ ശരിയാണ്", "ii, iv എന്നിവ ശരിയാണ്"], correctOptionIndex: 0 },
  // Q20 skipped (split across pages 130–131)
  // Q21–Q50 (pages 131–136, inline Final Answer Key)
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ പ്രസ്താവന എന്തെന്ന് കണ്ടെത്തുക\ni. കേരള സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റി ഒരു ഭരണഘടനാ സ്ഥാപനമാണ്\nii. സംസ്ഥാന മുഖ്യമന്ത്രിയാണ് കേരള സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റിയുടെ ചെയർമാൻ\niii. സംസ്ഥാന ധനകാര്യമന്ത്രി കേരള സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റി അംഗമാണ്\niv. സംസ്ഥാന റവന്യൂ മന്ത്രി കേരള സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റി അംഗമാണ്", options: ["i, ii എന്നിവ ശരിയാണ്", "iii, i എന്നിവ ശരിയാണ്", "i, iv എന്നിവ ശരിയാണ്", "ii, iv എന്നിവ ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ പ്രസ്താവന എന്തെന്ന് വ്യക്തമാക്കുക\ni. ശ്രേണിപരമായ സംഘാടനവും രാഷ്ട്രീയ നിഷ്പക്ഷതയും ഉദ്യോഗസ്ഥവൃന്ദത്തിന്റെ സവിശേഷതകളിൽ പെടുന്നു\nii. കൂട്ടുത്തരവാദിത്തവും വൈദഗ്ധ്യവും ഉദ്യോഗസ്ഥവൃന്ദത്തെ കാര്യക്ഷമമാക്കുന്നതിന് സഹായിക്കുന്നു", options: ["i ശരിയാണ്", "ii ശരിയാണ്", "i, ii എന്നിവ ശരിയാണ്", "i, ii എന്നിവ ശരിയല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം 2005 പ്രകാരം വെളിപ്പെടുത്തുവാൻ കഴിയുന്ന പൊതുവിവരത്തിൽ പെടുന്ന കാര്യങ്ങൾ ഏവയെന്ന് കണ്ടെത്തുക\ni. ഫയലുകൾ\nii. കോടതി പരിഗണനയിലുള്ളവ\niii. രാജ്യസുരക്ഷയെയും അഖണ്ഡതയെയും ബാധിക്കുന്ന വിവരങ്ങൾ\niv. ലോഗ് ബുക്ക്", options: ["ii, iii എന്നിവ", "i, iv എന്നിവ", "ii, iv എന്നിവ", "iii, i എന്നിവ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത കേരള മിഷൻ ഊന്നൽ നല്കുന്ന മേഖല എന്തെന്ന് കണ്ടെത്തുക", options: ["ജലസംരക്ഷണം", "ശുചിത്വം", "വനവല്ക്കരണം", "കൃഷി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദഹനരസത്തിൽ രാസാഗ്നികൾ ഒന്നും ഇല്ലാത്ത ദഹനഗ്രന്ഥി", options: ["കരൾ", "ആഗ്നേയഗ്രന്ഥി", "ആമാശയ ഗ്രന്ഥി", "ഉമിനീർ ഗ്രന്ഥി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "രക്തത്തിൽ കാൽസ്യത്തിന്റെ അളവ് കുറയുന്നതു മൂലം ഉണ്ടാകുന്ന രോഗം", options: ["ടെറ്റനസ്", "ടെറ്റനി", "ഡിഫ്ത്തീരിയ", "ക്ഷയം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "എലിപ്പനിക്ക് കാരണമായ രോഗകാരി", options: ["കോറിനി ബാക്ടീരിയം", "മൈക്കോ ബാക്ടീരിയം", "ലെപ്റ്റോ സ്പൈറ", "ന്യൂമോ കോക്കസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "എംഫിസിമ എന്ന രോഗത്തിനു കാരണം", options: ["മദ്യപാനം", "രക്തസമ്മർദ്ദം", "ഫാറ്റിലിവർ", "പുകവലി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "നാലാമത് ഇന്തോ-യു.എസ്. ഹെൽത്ത് ഡയലോഗിന് വേദിയാകുന്ന ഇന്ത്യൻ നഗരം", options: ["ന്യൂഡൽഹി", "പൂനെ", "ലക്നൗ", "ബോംബെ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഗോളീയ ദർപ്പണത്തിന്റെ വക്രത ആരം 30 cm ആണ്. ഈ ദർപ്പണത്തിന്റെ ഫോക്കസ് ദൂരം കണക്കാക്കുക", options: ["10 cm", "30 cm", "15 cm", "5 cm"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തുലനസ്ഥാനത്തുനിന്നും ഒരു കണികയ്ക്ക് ഉണ്ടാകുന്ന ഏറ്റവും കൂടിയ സ്ഥാനാന്തരമാണ്", options: ["ആയതി", "തരംഗദൈർഘ്യം", "ആവൃത്തി", "തരംഗവേഗം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ദിവസത്തെ ശരാശരി അന്തരീക്ഷതാപനില 35°C ആണെങ്കിൽ ഫാരൻഹീറ്റ് സ്കെയിലിൽ ഈ താപനില എത്രയായിരിക്കും?", options: ["91°F", "95°F", "35°F", "81°F"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉരുളക്കിഴങ്ങ് കൃഷിക്ക് അനുയോജ്യമായ മണ്ണിന്റെ പി എച്ച് (pH) മൂല്യം എത്ര?", options: ["1", "3", "5", "7"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആവർത്തനപ്പട്ടികയിലെ കൃത്യമായ സ്ഥാനം നിർണ്ണയിക്കാത്ത മൂലകം ഏത്?", options: ["ഹീലിയം", "ഹൈഡ്രജൻ", "കാർബൺ", "നൈട്രജൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന ഏത് രാസവസ്തുവിനെ നിർജലീകരിക്കാനാണ് (dehydrating agent) സൾഫ്യൂറിക് ആസിഡ് ഉപയോഗിക്കാത്തത്?", options: ["ക്ലോറിൻ", "സൾഫർ ഡൈ ഓക്സൈഡ്", "അമോണിയ", "ഹൈഡ്രജൻ ക്ലോറൈഡ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇതിൽ ഏതു കായികതാരം ആണ് ഗോൾഡൻ സ്ലാം കരസ്ഥമാക്കിയത്?", options: ["റോജൻ ഫെഡറർ", "നോവാക്ക് ജോക്കോവിച്ച്", "സ്റ്റെഫി ഗ്രാഫ്", "മാർട്ടിന നവരത്തിലോവ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സ്വതന്ത്രഭാരതത്തിൽ ആദ്യമായി ഒളിമ്പിക്സ് വ്യക്തിഗത മെഡൽ നേടിയ കായികതാരം", options: ["നീരജ് ചോപ്ര", "ലിയാൻഡർ പയസ്", "കർണ്ണം മല്ലേശ്വരി", "കെ.ഡി. ജാദവ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇതിൽ ജ്ഞാനപീഠം അവാർഡ് നേടാത്തത് ആര്?", options: ["വയലാർ രാമവർമ്മ", "ഒ.എൻ.വി. കുറുപ്പ്", "എം.ടി. വാസുദേവൻ നായർ", "അക്കിത്തം അച്യുതൻ നമ്പൂതിരി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭാരതരത്ന അവാർഡ് കിട്ടിയ കായികതാരം", options: ["ധ്യാൻ ചന്ദ്", "സച്ചിൻ തെൻഡുൽക്കർ", "കപിൽ ദേവ്", "മിൽക്കാസിംഗ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2021 ഐ.സി.സി. T 20 പുരുഷ ലോകകപ്പ് ക്രിക്കറ്റ് നടന്ന സ്ഥലം", options: ["ഇന്ത്യ", "ആസ്ട്രേലിയ", "യുണൈറ്റഡ് അറബ് എമറൈറ്റ്സ് & ഒമാൻ", "വെസ്റ്റ് ഇൻഡീസ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ടോക്കിയോ 2020 ഒളിമ്പിക്സിൽ ഏറ്റവും കൂടുതൽ മെഡൽ നേടിയ രാജ്യം", options: ["ജപ്പാൻ", "ചൈന", "ഗ്രേറ്റ് ബ്രിട്ടൻ", "അമേരിക്ക"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ സെർച്ച് എൻജിൻ ഏതാണ്?", options: ["ഗൂഗിൾ ക്രോം", "മോസില്ല ഫയർ ഫോക്സ്", "ഗൂഗിൾ", "ഇന്റർനെറ്റ് എക്സ്പ്ലോറർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ബൂട്ട് അപ് പ്രോഗ്രാം സൂക്ഷിച്ചു വയ്ക്കുന്ന കമ്പ്യൂട്ടർ മെമ്മറി", options: ["റാൻഡം ആക്സസ് മെമ്മറി", "റീഡ് ഓൺലി മെമ്മറി", "കാഷ് മെമ്മറി", "ഹാർഡ് ഡിസ്ക്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ട്രാൻസ്‌ലേറ്റർ എന്ന് പറയുന്നത് താഴെ പറയുന്നവയിൽ ഏതാണ്?", options: ["ഓപ്പറേറ്റിംഗ് സിസ്റ്റം", "ലാംഗ്വേജ് പ്രോസസ്സർ", "ആപ്ലിക്കേഷൻ സോഫ്റ്റ് വെയർ", "കോഡിംഗ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വ്യക്തിയുടെ യൂസർനെയിമുകളും പാസ് വേർഡുകളും ക്രെഡിറ്റ് കാർഡ് വിവരങ്ങളുമെല്ലാം വ്യാജവെബ്സൈറ്റ് മുഖേന മോഷ്ടിക്കപ്പെടുന്ന രീതിക്ക് പറയുന്ന പേര്", options: ["ഹാക്കിങ്ങ്", "സ്പാം", "ഫിഷിങ്ങ്", "വൈറസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ വിവരാവകാശ നിയമപ്രകാരം 'വിവരം' എന്നതിന്റെ പരിധിയിൽ പരിഗണിക്കപ്പെടുന്നവ ഏതെല്ലാം?\ni. സർക്കാരിന്റെ സർക്കുലറുകൾ, കുറിപ്പുകൾ, ഉത്തരവുകൾ\nii. സർക്കാരിന്റെ വിവിധ കരാറുകൾ\niii. ആ പൊതു അധികാരിക്ക് പ്രാപ്യമായ സ്വകാര്യസ്ഥാപനത്തിലെ രേഖകൾ\niv. ഔദ്യോഗിക ഇ-മെയിൽ സന്ദേശങ്ങൾ", options: ["i, ii, iv എന്നിവ", "i മുതൽ iv വരെയുള്ളവ", "i, iii, iv എന്നിവ", "i മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമത്തിന്റെ പരിധിയിൽ താഴെ പറയുന്നവരിൽ ഉപഭോക്താവായി പരിഗണിക്കപ്പെടുന്നവർ ആരെല്ലാം?\ni. തവണ വ്യവസ്ഥയിൽ ഒരുൽപ്പന്നം വാങ്ങുന്ന വ്യക്തി\nii. ഉപജീവനത്തിനല്ലാതെ വാണിജ്യ ആവശ്യത്തിനുവേണ്ടി മാത്രം ഉൽപ്പന്നങ്ങൾ വാങ്ങുന്ന വ്യക്തി\niii. ഒരുൽപ്പന്നം വാങ്ങിയ വ്യക്തിയുടെ അനുമതിയോടെ പ്രസ്തുത ഉൽപ്പന്നം ഉപയോഗിക്കുന്നയാൾ\niv. സൗജന്യ നിരക്കിൽ സേവനങ്ങൾ ലഭിക്കുന്ന വ്യക്തി", options: ["സൂചനകൾ i, iii, iv എന്നിവ", "സൂചനകൾ i മുതൽ iv വരെ", "സൂചന ii, iii എന്നിവ", "സൂചന i, iii എന്നിവ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2005 ലെ ബാലാവകാശങ്ങൾ സംരക്ഷിക്കുന്നതിന് വേണ്ടിയുള്ള കമ്മീഷനുകൾ ആക്ട് പ്രകാരം താഴെ പറയുന്നവയിൽ ഏതാണ് ബാലാവകാശങ്ങൾ എന്നതിനുള്ള നിർവ്വചനം", options: ["1989 ലെ ബാലാവകാശ ഉടമ്പടിയിലെ അവകാശങ്ങൾ", "ഇന്ത്യൻ ഭരണഘടന അംഗീകരിച്ചിട്ടുള്ള ബാലാവകാശങ്ങൾ മാത്രം", "1989 ലെ ബാലാവകാശ ഉടമ്പടിയിൽ അംഗീകരിക്കപ്പെട്ടതും ഇന്ത്യ സ്ഥിരീകരിച്ചതുമായ അവകാശങ്ങൾ", "മേൽ സൂചനകളെല്ലാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിരോധന നിയമത്തിന്റെ അടിസ്ഥാനത്തിൽ ഗാർഹിക പീഡനത്തിന്റെ പരിധിയിൽ വരാത്തത് താഴെ പറയുന്നതിൽ ഏതാണ്?\ni. ശാരീരിക പീഡനം\nii. വൈകാരിക പീഡനം\niii. സാമ്പത്തിക പീഡനം\niv. ലൈംഗിക പീഡനം", options: ["സൂചന ii", "സൂചന iii", "സൂചന ii, iii", "എല്ലാ സൂചനകളും പീഡനത്തിന്റെ പരിധിയിൽ വരുന്നതാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2019 ലെ മനുഷ്യാവകാശ സംരക്ഷണ ഭേദഗതി നിയമത്തിലൂടെ ദേശീയ മനുഷ്യാവകാശ കമ്മീഷനിൽ പ്രാതിനിധ്യം കൊടുത്തത് താഴെ പറയുന്നവരിൽ ആർക്കാണ്?", options: ["ദേശീയ ബാലാവകാശ കമ്മീഷൻ ചെയർപേഴ്സൺ", "ദേശീയ വനിതാ കമ്മീഷൻ ചെയർപേഴ്സൺ", "പട്ടിക വർഗ്ഗ കമ്മീഷൻ ചെയർപേഴ്സൺ", "മേൽ പ്രസ്താവിച്ച എല്ലാവരും"], correctOptionIndex: 0 },
  // Q51 skipped (split across pages 136–137)
  // Q52–Q88 (pages 137–143, inline Final Answer Key)
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു വർഷത്തിൽ ഓഗസ്റ്റ് 24 ബുധൻ ആണെങ്കിൽ ആ മാസത്തിൽ ആകെ എത്ര തിങ്കളാഴ്ചകൾ ഉണ്ട്?", options: ["4", "3", "5", "6"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "45 മീറ്റർ ഉയരമുള്ള ഒരു തൂണിൽ കയറാൻ ശ്രമിക്കുന്ന ഒരാൾ ഒരു മിനിട്ടിൽ 5 മീറ്റർ മുകളിലേക്ക് കയറുകയും 3 മീറ്റർ താഴോട്ടിറങ്ങുകയും ചെയ്യുന്നു. എങ്കിൽ എത്രാമത്തെ മിനിട്ടിൽ അയാൾ മുകളിലെത്തും?", options: ["21 മിനിട്ടിൽ", "22 മിനിട്ടിൽ", "23 മിനിട്ടിൽ", "20 മിനിട്ടിൽ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രമേഷ് ഒരു സ്ഥലത്തുനിന്ന് തെക്കോട്ട് 7 കി.മി. സഞ്ചരിച്ചതിനുശേഷം വലത്തോട്ട് തിരിഞ്ഞ് 5 കി.മി. സഞ്ചരിക്കുന്നു. വീണ്ടും വലതുവശത്തേക്ക് തിരിഞ്ഞ് 7 കി.മി. സഞ്ചരിക്കുന്നു. അവിടെ നിന്നും ഇടത്തോട്ട് തിരിഞ്ഞ് 4 കി.മി. സഞ്ചരിക്കുന്നു. എന്നാൽ അയാൾ യാത്ര തിരിച്ചിടത്തുനിന്ന് ഏതു ദിശയിൽ എത്ര അകലത്തിലാണ് നിൽക്കുന്നത്?", options: ["5 കി.മി. പടിഞ്ഞാറ്", "4 കി.മി. കിഴക്ക്", "11 കി.മി. പടിഞ്ഞാറ്", "9 കി.മി. പടിഞ്ഞാറ്"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ക്ലോക്കിലെ സമയം 12.45 ആണ്. ഒരു കണ്ണാടിയിൽ അതിന്റെ പ്രതിബിംബം കാണിക്കുന്ന സമയം എത്ര?", options: ["12.15", "11.15", "11.45", "1.15"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "51 + 52 + 53 + .... + 100 = ?", options: ["3675", "3575", "3775", "3785"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "36 കുട്ടികളുടെയും ഒരു അദ്ധ്യാപകന്റെയും കൂടി ശരാശരി വയസ്സ് 15 ആണ്. ഇതിൽ നിന്നും അദ്ധ്യാപകന്റെ വയസ്സ് ഒഴിവാക്കിയപ്പോൾ ശരാശരി 1 കുറയുന്നു. അദ്ധ്യാപകന്റെ വയസ്സ് എത്ര?", options: ["50 വയസ്സ്", "48 വയസ്സ്", "52 വയസ്സ്", "51 വയസ്സ്"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ 20,000 രൂപ 10% കൂട്ടുപലിശ കണക്കാക്കുന്ന ഒരു ബാങ്കിൽ 2 വർഷത്തേക്ക് നിക്ഷേപിച്ചു. എന്നാൽ രണ്ടു വർഷം കഴിയുമ്പോൾ അയാൾക്ക് എത്ര രൂപ തിരിച്ചു കിട്ടും?", options: ["22,000 രൂപ", "24,200 രൂപ", "22,400 രൂപ", "22,200 രൂപ"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3, 6, 12, 24, ...., 384 എന്ന സംഖ്യാശ്രേണിയിൽ എത്ര സംഖ്യകൾ ഉണ്ട്?", options: ["8", "7", "6", "9"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ചതുരാകൃതിയിലുള്ള ഒരു പുരയിടത്തിന്റെ ചുറ്റളവ് 560 മീറ്ററാണ്. അതിന്റെ നീളവും വീതിയും തമ്മിലുള്ള അംശബന്ധം 4 : 3 ആയാൽ, ഈ ചതുരാകൃതിയിലുള്ള പുരയിടത്തിന്റെ പരപ്പളവ് എത്ര?", options: ["18200 ച.മി.", "19200 ച.മി.", "19800 ച.മി.", "18600 ച.മി."], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Gitanjali is the ____________ of Rabindranath Tagore.", options: ["bonafide", "magnum opus", "alma mater", "ad hoc"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "A place where birds are kept is called an __________.", options: ["aquarium", "aviary", "burrow", "apiary"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "The chief guest ____________ in time.", options: ["turned out", "turned down", "came across", "turned up"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Identify the word with correct spelling", options: ["Occassion", "occation", "ocassion", "occasion"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Choose the correct passive form of the following :\n'Manoj has read many good books.'", options: ["Many good books has been read by Manoj", "Many good books had been read by Manoj", "Many good books have been read by Manoj", "Many good books were read by Manoj"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Identify the word which does not mean amend", options: ["Join", "Change", "Improve", "Modify"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "If I had time, ____________.", options: ["I would watch a film", "I would have watched a film", "I watch a film", "I will watch a film"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "He asked ____________.", options: ["whether she could sing", "whether she can sing", "that she could sing", "whether could she sing"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Read the sentence given below to find out whether there is any grammatical error in it. The error if any will be in one part of the sentence. If there is no error the answer is 4.", options: ["One of our students", "have won", "the first place in the competition", "No error"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "In the question below there is a sentence of which some parts have been jumbled up. Rearrange these parts labelled P, Q, R and S to produce the correct sentence:\nP. by people who do amazing things\nQ. but what is more inspiring\nR. is how they got there\nS. We are inspired", options: ["QRPS", "PRQS", "SPQR", "PRSQ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ പറയുന്നതിൽ ശരിയായ രൂപം ഏത്?", options: ["ഹാർദം", "ഹാർധം", "ഹാർദവം", "ഹാർദ്ദവം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നതിൽ പൂജകബഹുവചനത്തിന് ഉദാഹരണം", options: ["അദ്ധ്യാപകർ", "സ്വാമികൾ", "വിദ്യാർത്ഥികൾ", "ദൈവങ്ങൾ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'ബഹുളം' എന്ന പദത്തിന്റെ വിപരീതപദം", options: ["കഠിനം", "മൃദുലം", "വിരളം", "ആധിക്യം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'Beat the iron when it is hot' എന്നതിന് സമാനമായ മലയാളത്തിലെ ചൊല്ല് ഏത്?", options: ["ഒത്തുപിടിച്ചാൽ മലയും പോരും", "മെല്ലെത്തിന്നാൽ മുള്ളും തിന്നാം", "അടിച്ചതിന്മേലടിച്ചാൽ അമ്മിയും പറക്കും", "കാറ്റുള്ളപ്പോൾ പാറ്റണം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'അഞ്ചാറ് ദിവസമായല്ലോ ഈ തിണ്ണയിലിരിക്കാൻ തുടങ്ങിയിട്ട്' - എന്ന വാക്യത്തിൽ 'അഞ്ചാറ്' എന്നത് ഏത് സമാസത്തെ കുറിക്കുന്നു?", options: ["തൽപ്പുരുഷൻ", "അവ്യയീഭാവൻ", "ബഹുവ്രീഹി", "ദ്വന്ദൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "താഴെ പറയുന്നതിൽ പര്യായമല്ലാത്ത പദമേത്?", options: ["കാനനം", "ആനനം", "വിപിനം", "ആരണ്യം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ വാക്യമേത്?", options: ["അയാൾ സ്വയം ആത്മഹത്യ ചെയ്തു", "തൊഴിൽ ലഭിച്ചവരിൽത്തന്നെ നൂറിന് തൊണ്ണൂറു ശതമാനവും നിരാശരാണ്", "അദ്ധ്യാപകൻ നന്നായി പഠിച്ചതിന് കുട്ടിക്ക് സമ്മാനം നൽകി", "ഉദാരമതികളായ നാട്ടുകാരോടുള്ള കൃതജ്ഞത രേഖപ്പെടുത്തിക്കൊള്ളുന്നു"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നതിൽ ലോപസന്ധിച്ച് ഉദാഹരണമേത്?", options: ["തണുപ്പുണ്ട്", "മരക്കൊമ്പ്", "നെന്മണി", "മനയോല"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "'ശോണിമ' എന്ന പദത്തിന്റെ അർത്ഥം", options: ["കറുപ്പ്", "വെളുപ്പ്", "ചുവപ്പ്", "പച്ച"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'മായൻ' ഏത് നോവലിലെ കഥാപാത്രമാണ്?", options: ["മിണ്ടാപ്പെണ്ണ്", "അണിയറ", "ഉമ്മാച്ചു", "സുന്ദരികളും സുന്ദരന്മാരും"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഭക്ഷ്യ ഭദ്രതാ നിയമം 2013 പ്രാബല്യത്തിൽ വന്നത്", options: ["2013 ജനുവരി 1", "2013 മെയ് 31", "2013 ജൂലൈ 5", "2013 നവംബർ 4"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഭക്ഷ്യ ഭദ്രതാ നിയമം 2013 സെക്ഷൻ 10 പ്രകാരം മുൻഗണനാ വിഭാഗത്തിൽ ഉൾപ്പെടുന്ന കുടുംബങ്ങളെ കണ്ടെത്തേണ്ടത്", options: ["കേന്ദ്രസർക്കാർ", "സംസ്ഥാന സർക്കാർ", "തദ്ദേശസ്വയംഭരണ സ്ഥാപനങ്ങൾ", "സാമൂഹ്യ നീതി വകുപ്പ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സ്റ്റേറ്റ് ഫുഡ് കമ്മീഷൻ ചെയർമാൻ", options: ["ശ്രീ. കെ. ജയകുമാർ", "ശ്രീ. തേജ് ലോഹിത് റ്റി.എൽ. റെഡ്ഡി", "ശ്രീ. കെ. വേണുഗോപാൽ", "ശ്രീ. കെ.വി. മോഹൻകുമാർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "അന്ത്യോദയ അന്നയോജന സ്കീം കേന്ദ്രസർക്കാർ നടപ്പിലാക്കിയ തീയ്യതി", options: ["2010 ജനുവരി 1", "2000 ഡിസംബർ 25", "2002 നവംബർ 1", "2000 ജനുവരി 1"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള ലക്ഷ്യാധിഷ്ഠിത പൊതുവിതരണ സമ്പ്രദായ (നിയന്ത്രണ) ഉത്തരവ് 2021 ഏത് ഉത്തരവിന്റെ പരിഷ്കരിച്ച രൂപമാണ്?", options: ["കേരള റേഷനിംഗ് ഓർഡർ 1966", "ദേശീയ ഭക്ഷ്യ ഭദ്രതാ നിയമം 2013", "കേരള ഭക്ഷ്യ ഭദ്രതാ ചട്ടം 2018", "അവശ്യ സാധന നിയമം 1995"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കൺസ്യൂമർ പ്രൊട്ടക്ഷൻ ആക്ട് 2019 നിലവിൽ വന്നത്", options: ["2019 ആഗസ്റ്റ് 9", "2019 ഡിസംബർ 24", "2019 ഒക്ടോബർ 10", "2019 ജനുവരി 1"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കൺസ്യൂമർ പ്രൊട്ടക്ഷൻ ആക്ട് 2019 പ്രകാരം ദേശീയ ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷനിൽ എത്ര തുകയ്ക്ക് മുകളിൽ പ്രതിപാദിക്കുന്ന പരാതികളാണ് ഫയൽ ചെയ്യാൻ കഴിയുന്നത്?", options: ["ഒരു കോടി", "പത്തു കോടി", "അഞ്ച് കോടി", "പരിധിയില്ല"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2021-ലെ World Food Prize പുരസ്കാരം നേടിയത്", options: ["ശകുന്തള ഹരക്സിംഗ് തിൽസ്റ്റെഡ്", "ഡോ. എം.എസ്. സ്വാമിനാഥൻ", "ക്യൂ ഡോങ്ക്യൂ", "ഹെൻറീറ്റ എച്ച് ഫോറെ"], correctOptionIndex: 0 },
  // Q89 skipped (split across pages 143–144)
  // Q90–Q100 (pages 144–146, inline Final Answer Key)
  { subjectCode: "general-knowledge", questionMl: "കെ.ടി.പി.ഡി.എസ്. (കൺട്രോൾ) ഓർഡർ 2021 പ്രകാരം റേഷൻ ഡിപ്പോയ്ക്ക് അനുവദിക്കുന്ന ലൈസൻസിന്റെ കാലാവധി", options: ["5 വർഷം", "1 വർഷം", "10 വർഷം", "കാലാവധി നിശ്ചയിച്ചിട്ടില്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "GST (Goods & Service Tax) നിലവിൽ വന്നത്", options: ["2017 ജൂലൈ 1", "2017 ആഗസ്റ്റ് 1", "2017 ജൂൺ 1", "2017 സെപ്റ്റംബർ 1"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഭക്ഷ്യ ഭദ്രത നിയമ പ്രകാരം കേരളത്തിൽ മുൻഗണനാ വിഭാഗത്തിൽ ഉൾപ്പെടുത്തുന്നതിന് അനുവദിച്ചു നൽകിയ അംഗങ്ങളുടെ സംഖ്യാ പരിധി", options: ["95 ലക്ഷം", "2.10 കോടി", "1.48 കോടി", "1.54 കോടി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കൗൺസിൽ ഫോർ ഫുഡ് റിസർച്ച് ആൻഡ് ഡവലപ്പ്മെന്റ് (CFRD) എന്ന സ്ഥാപനം കേരളത്തിൽ എവിടെ സ്ഥിതിചെയ്യുന്നു?", options: ["തിരുവനന്തപുരം", "കൊച്ചി", "കോന്നി", "കൊല്ലം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷന്റെ തലവൻ", options: ["ഹൈക്കോടതിയിലെ നിലവിലെ ജഡ്ജി ആയിരിക്കണം", "ഹൈക്കോടതിയിലെ വിരമിച്ച ജഡ്ജി ആയിരിക്കണം", "ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ് ആയിരിക്കണം", "സുപ്രീംകോടതിയിലെ നിലവിലെ ജഡ്ജിയോ അല്ലെങ്കിൽ വിരമിച്ച ജഡ്ജിയോ ആയിരിക്കണം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സ്റ്റേറ്റ് സിവിൽ സപ്ലൈസ് കോർപ്പറേഷൻ ലിമിറ്റഡ് എന്ന സ്ഥാപനം ആരംഭിച്ച വർഷം", options: ["1980", "1974", "1964", "1975"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആരുടെ ശുപാർശപ്രകാരമാണ് കേന്ദ്രസർക്കാർ നെല്ല് സംഭരണത്തിന് മിനിമം സപ്പോർട്ട് പ്രൈസ് (MSP) പ്രഖ്യാപിക്കുന്നത്?", options: ["അതാതു സംസ്ഥാനങ്ങളിലെ ഭക്ഷ്യ പൊതുവിതരണ വകുപ്പുകൾ", "കമ്മീഷൻ ഫോർ അഗ്രിക്കൾച്ചറൽ കോസ്റ്റ്സ് ആന്റ് പ്രൈസസ്", "കേന്ദ്രകൃഷി മന്ത്രാലയം", "കേന്ദ്ര ധന മന്ത്രാലയം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഉപഭോക്തൃ തർക്ക പരിഹാരകമ്മീഷൻ്റെ ആദ്യത്തെ പ്രസിഡന്റ്", options: ["ജസ്റ്റിസ് വി. ബാലകൃഷ്ണ ഏറാടി", "ജസ്റ്റിസ് ആർ.കെ. അഗർവാൾ", "ജസ്റ്റിസ് ദീപ ശർമ്മ", "ജസ്റ്റിസ് ഡി.കെ. ജയിൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഭക്ഷ്യ ഭദ്രതാ നിയമം 2013 പ്രകാരം റേഷൻ കാർഡുടമയാകാനുള്ള ഏറ്റവും കുറഞ്ഞ പ്രായപരിധി", options: ["21 വയസ്സ്", "25 വയസ്സ്", "18 വയസ്സ്", "30 വയസ്സ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സ്റ്റേറ്റ് സിവിൽ സപ്ലൈസ് കോർപ്പറേഷൻ ലിമിറ്റഡിന്റെ ആദ്യത്തെ സബർബൻ മാൾ (Suburban Mall) എവിടെയാണ്?", options: ["പിറവം", "കൊച്ചി", "ഫോർട്ട്, തിരുവനന്തപുരം", "കോഴിക്കോട്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കെ.ടി.പി.ഡി.എസ്. (കൺട്രോൾ) ഓർഡർ 2021 പ്രകാരം താലൂക്ക് സപ്ലൈ ആഫീസർ തീർപ്പ് കൽപ്പിച്ച കേസിന്റെ അപ്പീൽ അധികാരി", options: ["ജില്ലാ സപ്ലൈ ആഫീസർ", "സിവിൽ സപ്ലൈസ് കമ്മീഷണർ", "ജില്ലാ കളക്ടർ", "ഡിസ്ട്രിക്റ്റ് ഗ്രീവൻസ് റിഡ്രസ്സൽ ആഫീസർ"], correctOptionIndex: 2 },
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
      explanationMl: `Official Final Answer Key: Option ${String.fromCharCode(65 + item.correctOptionIndex)}`,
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
      titleEn: "Kerala PSC Assistant Salesman KSCSC OL 2023 (024/2023/OL) Final Key",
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
