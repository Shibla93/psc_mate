import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2021 (134/2021-M Final Key)";
const EXAM_YEAR = 2021;
const MOCK_TEST_TITLE =
  "Field Worker 10th Level Mains 2021 (134/2021-M) — Official PYQ Mock Test (99 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 95–108, Code A)
// Post: Field Worker (Health Services) - 10th Level Mains (23-Dec-2021)
// Official Final Answer Key (page 108, Code A). Duration: 1 hr 15 min (75 min).
// 1 officially deleted question ('X' in Final Key Code A) excluded: Q8.
const QUESTIONS = [
  // Q1–Q6 (page 95)
  { subjectCode: "general-knowledge", questionMl: "i) ഇരവികുളം   ii) പാമ്പാടും ചോല\niii) സൈലന്റ് വാലി   iv) മതികെട്ടാൻ ചോല\nഇവയിൽ വേറിട്ട ജില്ലയിൽ സ്ഥിതി ചെയ്യുന്ന ദേശീയോദ്യാനം.", options: ["(i)", "(iv)", "(ii)", "(iii)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "U. വിമൽകുമാർ 1992 ലെ ബാഴ്സലോണ ഒളിമ്പിക്സിൽ ഇന്ത്യയെ പ്രതിനിധീകരിച്ച് മത്സരിച്ച ഇനം.", options: ["ഫുട്ബോൾ", "വോളിബോൾ", "ബാഡ്മിന്റൻ", "അത്‌ലറ്റിക്സ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "i) തെരഞ്ഞെടുപ്പ് കമ്മീഷൻ നൽകുന്നതോ/അംഗീകരിച്ചതോ ആയ തിരിച്ചറിയൽ കാർഡ്\nii) വോട്ടർ പട്ടികയിൽ പേര്\niii) കരം ഒടുക്കിയ രസീത്\niv) പതിനെട്ട് വയസ്സ് പൂർത്തീകരിക്കുക\nതദ്ദേശസ്വയംഭരണ സ്ഥാപനത്തിലേക്ക് വോട്ട് രേഖപ്പെടുത്തുന്നതിന് മേൽപ്പറഞ്ഞവയിൽ ആവശ്യമായത്/ആവശ്യമായവ.", options: ["(i)", "(i), (ii) & (iv)", "(ii)", "ഇവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പൂർണ്ണമായും ഇന്ത്യയിലൂടെ ഒഴുകുന്ന നദികൾ\ni) സിന്ധു - ഗംഗ - ബ്രഹ്മപുത്ര\nii) സിന്ധു - ബ്രഹ്മപുത്ര\niii) ഗംഗ - ബ്രഹ്മപുത്ര", options: ["(iii)", "(ii)", "(i)", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "തദ്ദേശസ്വയംഭരണ സ്ഥാപനങ്ങളിലേക്ക് തെരഞ്ഞെടുക്കപ്പെട്ട അംഗങ്ങൾക്ക് പരിശീലനം നൽകുന്ന സ്ഥാപനം.", options: ["കില", "കേരളായൂണിവേഴ്സിറ്റി", "കിൻഫ്ര", "കിഫ്ബി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "i) ആന - വേഴാമ്പൽ - കണിക്കൊന്ന - തെങ്ങ്\nii) കടുവ - മയിൽ - കണിക്കൊന്ന - അരയാൽ\niii) ആന - മയിൽ - അശോകം - ചന്ദനം\niv) ആന - വേഴാമ്പൽ - നീലക്കുറിഞ്ഞി - തെങ്ങ്\nമേൽപ്പറഞ്ഞവയിൽ കേരളത്തിന് ഏറ്റവും അനുയോജ്യമായ ശ്രേണി കണ്ടെത്തുക.", options: ["(iv)", "(i)", "(iii)", "(ii)"], correctOptionIndex: 1 },
  // Q7–Q42 (pages 96–100; Q8=X skipped)
  { subjectCode: "general-knowledge", questionMl: "i) എവറസ്റ്റ് - വിന്ധ്യാ പർവതം\nii) വിന്ധ്യാ പർവതം - ഉപദ്വീപീയ പീഠഭൂമി\niii) ആരവല്ലി - പശ്ചിമഘട്ടം\niv) പൂർവഘട്ടം - സിവാലിക്\nഇവയിൽ ശരിയായ ജോഡി ഏത് ?", options: ["(ii)", "(i)", "(i) & (iii)", "(ii) & (iv)"], correctOptionIndex: 0 },
  // Q8 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ കേരളത്തിന്റെ ശരിയായ അതിരുകൾ ഏത് ?\ni) അറബിക്കടൽ - പശ്ചിമഘട്ടം - പൂർവ്വഘട്ടം\nii) കർണാടക - തമിഴ്നാട് - മഹാരാഷ്ട്ര\niii) ഇന്ത്യൻമഹാസമുദ്രം - കർണാടക - തമിഴ്നാട്\niv) കർണാടക - തമിഴ്നാട് - അറബിക്കടൽ", options: ["(i)", "(ii)", "(iii)", "(iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗ്രാമപഞ്ചായത്ത് അദ്ധ്യക്ഷൻ - പ്രസിഡന്റ്;\nമുനിസിപ്പാലിറ്റി അദ്ധ്യക്ഷൻ - ________ ?", options: ["മേയർ", "ചെയർമാൻ", "കൗൺസിലർ", "കമ്മീഷണർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിന്റെ ഭൂമിശാസ്ത്രവിഭാഗമായ 'ഇടനാട്' സ്ഥിതി ചെയ്യുന്നത്.", options: ["മലനാടിനും തീരപ്രദേശത്തിനും മദ്ധ്യേ", "മലനാടിനും അറബിക്കടലിനും മദ്ധ്യേ", "അറബിക്കടലിനും തീരപ്രദേശത്തിനും മദ്ധ്യേ", "തീരപ്രദേശത്തിനും കായലുകൾക്കും മദ്ധ്യേ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സുന്ദരവനം ഡെൽറ്റയെ സംബന്ധിച്ച് താഴെപ്പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏത് ?", options: ["മഹാനദി കടലിൽ ചേരുന്ന ഭാഗത്ത് രൂപം കൊണ്ടത്.", "കാവേരിയുടെ ഉദ്ഭവസ്ഥാനത്ത് രൂപം കൊണ്ടത്.", "ഗംഗയും ബ്രഹ്മപുത്രയും ബംഗാൾ ഉൾക്കടലിൽ ചേരുന്ന ഭാഗത്ത് രൂപം കൊണ്ടത്.", "സിന്ധുനദി കടലിൽ ചേരുന്ന ഭാഗത്ത് രൂപം കൊണ്ടത്."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇവരിൽ ആർക്കാണ് 2015 ൽ അർജ്ജുന അവാർഡ് ലഭിച്ചത് ?", options: ["വലിയ വീട്ടിൽ ദിജു", "സജി തോമസ്", "ടോം ജോസഫ്", "പി. ആർ. ശ്രീജേഷ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറഞ്ഞിരിക്കുന്നവയിൽ ഏത് വിഭാഗത്തിലാണ് കൃഷ്ണാനദി ഉൾപ്പെടുന്നത് ?", options: ["ഹിമാലയൻ നദികൾ", "ഡക്കാൻ നദികൾ", "തീരദേശ നദികൾ", "ഉൾനാടൻ നദികൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "i) ലൈഫ് മിഷൻ   ii) പുനർഗേഹം\niii) സുരക്ഷാഭവന പദ്ധതി   iv) ലക്ഷംവീട് പദ്ധതി\nകേരളത്തിലെ ചില ഭവന പദ്ധതികളാണ് ഇവ. മത്സ്യത്തൊഴിലാളികൾക്കുവേണ്ടിയുള്ള ഭവനപദ്ധതി ഇവയിൽ ഏതാണ് ?", options: ["(ii)", "(i)", "(iv)", "(iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "i) കല്ലട   ii) പേപ്പാറ\niii) മലമ്പുഴ   iv) പള്ളിവാസൽ\nകേരളത്തിലെ ചില ജലവൈദ്യുത പദ്ധതികളാണിവ. ഇവയിൽ ഒരെണ്ണം മറ്റുള്ളവയിൽ നിന്നും വ്യത്യസ്തത പുലർത്തുന്നു. അത് ഏതാണ് ?", options: ["(i)", "(iii)", "(iv)", "(ii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2017-ലെ ഫിഷറീസ് സ്റ്റാറ്റിസ്റ്റിക്സ് അനുസരിച്ച് കേരളത്തിലെ മത്സ്യോത്പാദനത്തിന്റെ കണക്കാണ് പട്ടികയിൽ (2012-13: 5.31 ടൺ, 2013-14: 5.22 ടൺ, 2014-15: 5.24 ടൺ, 2015-16: 5.17 ടൺ, 2016-17: 4.88 ടൺ) തന്നിട്ടുള്ളത്. മത്സ്യോത്പാദനത്തിൽ വർദ്ധനവ് രേഖപ്പെടുത്തിയത് ഏത് വർഷം ?", options: ["2012-13", "2013-14", "2015-16", "2014-15"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിട്ടുള്ളവയിൽ KSEB യുടെ ഉടമസ്ഥതയിലുള്ള വൈദ്യുത പദ്ധതി ഏത്/ഏതെല്ലാം ?\ni) ശബരിഗിരി   ii) കുറ്റ്യാടി\niii) ഇടമലയാർ   iv) പെരിങ്ങൽക്കൂത്ത്", options: ["(iii)", "ഇവയെല്ലാം", "(i) & (iv)", "(i), (ii) & (iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ശുദ്ധജല തടാകങ്ങളാണ് ചുവടെ തന്നിട്ടുള്ളത്. ഇവയിൽ വ്യത്യസ്തത പുലർത്തുന്ന തടാകം ഏതാണ് ?", options: ["മാനാഞ്ചിറ", "ശാസ്താംകോട്ട", "പൂക്കോട്", "വെള്ളായണി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1857 ലെ ഒന്നാം ഇന്ത്യൻ സ്വാതന്ത്ര്യസമരത്തിൽ ആദ്യമായി പ്രതിഷേധം ഉയർത്തിയ ആൾ ?", options: ["മംഗൾ പാണ്ഡെ", "ഗാന്ധിജി", "നെഹ്റു", "സുഭാഷ് ചന്ദ്രബോസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ നവോത്ഥാനത്തിന്റെ പിതാവ്.", options: ["അംബേദ്കർ", "രാജാറാം മോഹൻ റോയ്", "ലാലാലജ്പത്റായ്", "ടാഗോർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആര്യസമാജം എന്ന സംഘടനയുടെ സ്ഥാപകൻ.", options: ["ബിപിൻചന്ദ്രപാൽ", "ശ്രീനാരായണഗുരു", "ചട്ടമ്പിസ്വാമികൾ", "സ്വാമി ദയാനന്ദ സരസ്വതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ബംഗാളിനെ രണ്ടായി വിഭജിച്ച വൈസ്രോയി.", options: ["വെല്ലിംഗ്ടൺ പ്രഭു", "മെക്കാളെ പ്രഭു", "കഴ്സൺ പ്രഭു", "ജനറൽ ഡയർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'സ്വാതന്ത്ര്യം എന്റെ ജന്മാവകാശമാണ് ഞാനത് നേടുക തന്നെ ചെയ്യും' എന്ന പ്രസിദ്ധമായ പ്രഖ്യാപനം ആരുടെ ?", options: ["ഭഗത്‌സിംഗ്", "ബാലഗംഗാധര തിലക്", "നാനാസാഹിബ്", "ഝാൻസി റാണി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന രൂപീകരണം.", options: ["1956 നവംബർ 1", "1956 ജനുവരി 1", "1946 നവംബർ 1", "1946 ജനുവരി 1"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വയനാടൻ വനങ്ങൾ കേന്ദ്രീകരിച്ച് ബ്രിട്ടീഷുകാർക്കെതിരെ ഒളിപ്പോർ യുദ്ധം നടത്തിയത്.", options: ["പാലിയത്തച്ചൻ", "ശക്തൻ തമ്പുരാൻ", "പഴശ്ശിരാജ", "മാർത്താണ്ഡവർമ്മ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പുന്നപ്ര-വയലാർ സമരം.", options: ["1906", "1916", "1936", "1946"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ജാതിവ്യവസ്ഥയുടെ കാർക്കശ്യം കണ്ട് 'കേരളം ഒരു ഭ്രാന്താലയം' എന്ന് വിശേഷിപ്പിച്ചത്.", options: ["ചട്ടമ്പിസ്വാമികൾ", "സ്വാമി വിവേകാനന്ദൻ", "അയ്യങ്കാളി", "ശ്രീരാമകൃഷ്ണ പരമഹംസൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1931-ലെ ഗുരുവായൂർ സത്യഗ്രഹത്തിനു നേതൃത്വം നൽകിയത്.", options: ["കെ. കേളപ്പൻ", "ടി. കെ. മാധവൻ", "മന്നത്ത് പത്മനാഭൻ", "കെ. മാധവൻ നായർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വാർഡു തലത്തിലുള്ള വികസന പ്രവർത്തനങ്ങൾ തീരുമാനിക്കാനുള്ള വേദി.", options: ["ലോക്‌സഭ", "രാജ്യസഭ", "ഗ്രാമസഭ", "നിയമസഭ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ജനാധിപത്യഭരണം ജനങ്ങളുടെ ആഗ്രഹങ്ങൾക്ക് അനുസൃതമായിരിക്കണം എന്നു പറഞ്ഞത്.", options: ["ജവഹർലാൽ നെഹ്റു", "ഇന്ദിരാഗാന്ധി", "ഡോ. രാജേന്ദ്രപ്രസാദ്", "മഹാത്മാഗാന്ധി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "നിയമവാഴ്ച എന്നാൽ", options: ["എല്ലാവരും നിയമത്തിനു മുന്നിൽ തുല്യരല്ല", "എല്ലാവരും നിയമത്തിനു മുന്നിൽ തുല്യരാണ്", "നിയമങ്ങൾ അനുസരിക്കാൻ എല്ലാവർക്കും ബാധ്യതയില്ല", "നിയമം ചില പ്രത്യേക വിഭാഗങ്ങൾക്കു മാത്രം ബാധകം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗവൺമെന്റിന്റെ പ്രവർത്തനത്തിലെ പാളിച്ചകൾ തുറന്നുകാട്ടി നല്ല രീതിയിൽ പ്രവർത്തിക്കാൻ ഗവൺമെന്റിനെ പ്രേരിപ്പിക്കുന്നത്.", options: ["മത സംഘടന", "സാമൂഹ്യ സംഘടന", "പ്രതിപക്ഷം", "സാംസ്കാരിക സംഘടന"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനാ ശിൽപി.", options: ["ഡോ. ബി. ആർ. അംബേദ്കർ", "സർദാർ വല്ലഭായ് പട്ടേൽ", "ഡോ. എസ്. രാധാകൃഷ്ണൻ", "വി. പി. മേനോൻ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "രണ്ട് ഒളിമ്പിക് മെഡൽ നേടുന്ന ആദ്യ ഇന്ത്യൻ വനിത.", options: ["റാണി രാംപാൽ", "അദിതി അശോക്", "പി. വി. സിന്ധു", "പി. ടി. ഉഷ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ടോക്കിയോ ഒളിമ്പിക്സിൽ വെങ്കലം നേടിയ ഇന്ത്യൻ ഹോക്കി ടീമിലെ മലയാളി ഗോൾകീപ്പർ.", options: ["പി. ആർ. സന്തോഷ്", "പി. ആർ. ശ്രീജേഷ്", "മാസുവൽ ഫെഡറിക്സ്", "വരുൺ കുമാർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മിശ്രിത സമ്പദ്‌വ്യവസ്ഥയുമായി ബന്ധപ്പെടുന്ന പ്രസ്താവനയേത് ?\ni) പൊതുമേഖലയ്ക്ക് പ്രാധാന്യം   ii) സ്വകാര്യമേഖലയ്ക്ക് പ്രാധാന്യം", options: ["(i) മാത്രം", "(ii) മാത്രം", "(i) & (ii)", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതാണ് സ്വതന്ത്ര ഇന്ത്യയിലെ ഗവേഷണ സ്ഥാപനങ്ങളിൽ പെടാത്തത് ?", options: ["ICAR", "ICMR", "CISR", "CSIR"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യാ ഗവൺമെന്റിന്റെ 'Make in India' പോളിസിയെ സാമ്പത്തികാസൂത്രണത്തിന്റെ ഏത് ലക്ഷ്യവുമായി ഏറ്റവും അനുയോജ്യമായി ബന്ധിപ്പിക്കപ്പെടുന്നു ?", options: ["വളർച്ച", "തുല്യത", "സ്വാശ്രയത്വം", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യ പിന്തുടരുന്ന ആസൂത്രണ മാതൃക ഏത് രാജ്യത്തിന്റേതാണ് ?", options: ["അമേരിക്ക", "സോവിയറ്റ് യൂണിയൻ", "ചൈന", "ജർമ്മനി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "രണ്ടാം പഞ്ചവത്സര പദ്ധതി ശ്രദ്ധ കേന്ദ്രീകരിച്ചത് താഴെപ്പറയുന്നതിൽ ഏതെല്ലാം ഭാഗങ്ങളിലാണ് ?\ni) കനത്ത വ്യവസായം   ii) വലിയ ഡാമുകളുടെ നിർമ്മാണം\niii) ഇൻഷുറൻസ്   iv) രാജ്യസുരക്ഷ", options: ["(i) മാത്രം", "(ii) മാത്രം", "(i) & (ii)", "മുകളിൽ ഉള്ള എല്ലാം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2021 ഇന്ത്യ വികസിപ്പിച്ച അഗ്നി പ്രൈം മിസൈൽ ഏതു സംസ്ഥാനത്ത് നിന്നാണ് വിക്ഷേപിച്ചത് ?", options: ["കേരളം", "മഹാരാഷ്ട്ര", "ഒഡീഷ", "തെലുങ്കാന"], correctOptionIndex: 2 },
  // Q43–Q80 (pages 101–105)
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യ സ്വന്തമായി വികസിപ്പിച്ച കോവിഷീൽഡ് വാക്സിൻ നിർമ്മിച്ച സ്ഥാപനമേത് ?", options: ["ഗമലയ റിസർച്ച് സെന്റർ", "നാഷണൽ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് വൈറോളജി", "സെറം ഇൻസ്റ്റിറ്റ്യൂട്ട്", "നാഷണൽ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് സയൻസ് & ടെക്നോളജി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗുരു ഗോപിനാഥ് രൂപം നൽകിയ നൃത്തരൂപത്തിന്റെ പേര്.", options: ["കൂടിയാട്ടം", "കഥകളി", "ഓട്ടൻതുള്ളൽ", "കേരളനടനം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "'എയർബാൾ' ഏത് കായികയിനവുമായി ബന്ധപ്പെട്ടതാണ് ?", options: ["വോളിബോൾ", "ഫുട്ബോൾ", "ഹാൻഡ്ബോൾ", "ബാസ്ക്കറ്റ് ബാൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ആദ്യത്തെ കൃത്രിമ ഉപഗ്രഹം ഏത് ?", options: ["രോഹിണി", "ഭാസ്കര I", "ആര്യഭട്ട", "എഡ്യൂസാറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: '"അമ്പിളി ചിരിക്കും മാനത്ത്, തുമ്പ ചിരിക്കും താഴത്ത്" ഈ വരികൾ ആരെഴുതിയതാണ് ?', options: ["ഉള്ളൂർ", "കുമാരനാശാൻ", "ഒ. എൻ. വി. കുറുപ്പ്", "കുഞ്ഞുണ്ണി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ജ്ഞാനപീഠം അവാർഡ് ലഭിച്ചിട്ടില്ലാത്തത് താഴെ കൊടുത്തിരിക്കുന്നവരിൽ ആർക്കാണ് ?", options: ["എം. ടി. വാസുദേവൻ നായർ", "വയലാർ രാമവർമ്മ", "ജി. ശങ്കരക്കുറുപ്പ്", "മഹാകവി അക്കിത്തം അച്യുതൻ നമ്പൂതിരി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2019-ലെ ദാദാസാഹിബ് ഫാൽക്കേ അവാർഡ് നേടിയ വ്യക്തി.", options: ["അമിതാഭ് ബച്ചൻ", "രജനികാന്ത്", "കമലഹാസൻ", "ലതാമങ്കേഷ്കർ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2020-ലെ ടോക്യോ ഒളിമ്പിക്സിൽ രണ്ടാംസ്ഥാനം ലഭിച്ച രാജ്യം ഏത് ?", options: ["അമേരിക്ക", "ജപ്പാൻ", "ചൈന", "ബ്രിട്ടൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2020-ലെ വയലാർ പുരസ്കാര ജേതാവ് ആര് ?", options: ["കെ. വി. മോഹൻ കുമാർ", "വി. ജെ. ജെയിംസ്", "ഏഴാച്ചേരി രാമചന്ദ്രൻ", "ആലങ്കോട് ലീലാകൃഷ്ണൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2021-ലെ കേരള സയൻസ് കോൺഗ്രസ് നടന്ന സ്ഥലം ഏത് ?", options: ["കൊച്ചി", "കോഴിക്കോട്", "കണ്ണൂർ", "തിരുവനന്തപുരം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സങ്കരയിനം ചെടികൾ ഉൽപ്പാദിപ്പിക്കുന്ന രീതി താഴെ കൊടുത്തിട്ടുള്ളവയിൽ ഏതാണ് ?", options: ["വിത്തുകൾ സംയോജിപ്പിച്ച്", "കാണ്ഡങ്ങൾ സംയോജിപ്പിച്ച്", "പരപരാഗണം നടത്തിയിട്ട്", "മുകുളം ഒട്ടിച്ച്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയിലെ ജലസ്രോതസ്സിൽ ഭൂഗർഭ ജലത്തിന്റെ സാന്നിധ്യം എത്ര ?", options: ["2 ശതമാനത്തിൽ കുറവ്", "5-10 ശതമാനത്തിനിടയിൽ", "10-15 ശതമാനത്തിനിടയിൽ", "15 ശതമാനത്തിന് മുകളിൽ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മുറിവുകളിൽ രക്തം കട്ടപിടിക്കാൻ സഹായിക്കുന്ന ജീവകം ഏത് ?", options: ["E", "D", "A", "K"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഡയഫ്രം എന്ന ശരീരഭാഗം ഏത് അവയവവുമായി ബന്ധപ്പെട്ടതാണ് ?", options: ["ചെവി", "ഹൃദയം", "ശ്വാസകോശം", "വൃഷണം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വനംവകുപ്പിന്റെ വനശ്രീസെൽ കൈകാര്യം ചെയ്യുന്ന വിഷയം.", options: ["വനവിഭവങ്ങളുടെ വിപണനം", "വനഭൂമി സംരക്ഷണം", "വനസംരക്ഷണം", "സ്വകാര്യവൽക്കരണം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കോവിഡ് 19 നേരിട്ട് ബാധിക്കുന്ന ശരീരഭാഗം.", options: ["വൃക്ക", "ശ്വാസകോശം", "തലച്ചോറ്", "ഹൃദയം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ചായ എത്തിയത് ഏത് രാജ്യത്ത് നിന്നാണ് ?", options: ["അമേരിക്ക", "ബ്രസീൽ", "ചൈന", "ഡെൻമാർക്ക്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അന്തരീക്ഷത്തിലെ ജലകണികകളിലൂടെ സൂര്യപ്രകാശം കടന്നു പോകുമ്പോൾ ഉണ്ടാകുന്ന വർണവിസ്മയമാണ് മഴവില്ല്. മഴവില്ലിന് കാരണമായ പ്രകാശ പ്രതിഭാസം ഏത് ?", options: ["അപവർത്തനം", "പ്രകീർണ്ണനം", "വിസരണം", "ആന്തര പ്രതിപതനം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പദാർത്ഥങ്ങളിൽ അടങ്ങിയിരിക്കുന്ന ഊർജ്ജം ഏതാണ് ?", options: ["താപോർജ്ജം", "യാന്ത്രികോർജ്ജം", "രാസോർജ്ജം", "പ്രകാശോർജ്ജം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദ്രാവകങ്ങളിലും വാതകങ്ങളിലും തന്മാത്രകളുടെ യഥാർത്ഥ സ്ഥാനമാറ്റം മുഖേന താപം പ്രേഷണം ചെയ്യപ്പെടുന്ന രീതി ഏത് പേരിൽ അറിയപ്പെടുന്നു ?", options: ["ചാലനം", "സംവഹനം", "വിക്ഷേപണം", "വികിരണം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആപ്പിളിൽ അടങ്ങിയിരിക്കുന്ന ആസിഡ് ഏതാണ് ?", options: ["മാലിക് ആസിഡ്", "ടാർടാറിക് ആസിഡ്", "ലാക്ടിക് ആസിഡ്", "അസറ്റിക് ആസിഡ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പാരക്കോൽ ഉപയോഗിച്ച് ഒരാൾ വലിയ ഒരു പാറക്കല്ല് ഉയർത്തുന്നു. ഈ സന്ദർഭത്തിൽ താഴെ തന്നിരിക്കുന്നതിൽ ശരിയായ ഉത്തരം കണ്ടെത്തുക.", options: ["രോധത്തിനും ധാരത്തിനും ഇടയിൽ യത്നം", "യത്നത്തിനും ധാരത്തിനും ഇടയിൽ രോധം", "രോധത്തിനും യത്നത്തിനും ഇടയിൽ ധാരം", "രോധം, ധാരം, യത്നം നിർണ്ണയിക്കാൻ സാധ്യമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പാചക വാതകമായ LPG യുടെ പ്രധാന ഘടകം ഏതാണ് ?", options: ["പ്രൊപ്പെയ്ൻ", "ബ്യൂട്ടെയ്ൻ", "മീഥെയ്ൻ", "ഹെക്സെയ്ൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "“അന്താരാഷ്ട്ര പിരിയോഡിക്കൽ ടേബിൾ വർഷം” ആയി UN ആചരിച്ച വർഷം ഏതാണ് ?", options: ["2020", "2018", "2019", "2000"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതെല്ലാമാണ് കൊതുക് പരത്തുന്ന രോഗങ്ങൾ ?\ni) മലേറിയ   ii) മന്ത് രോഗം   iii) സിക്കാവൈറസ് രോഗം", options: ["(i) മാത്രം ശരി", "(i) & (ii) മാത്രം ശരി", "(i) & (iii) മാത്രം ശരി", "(i), (ii) & (iii) ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇവയിൽ കൈകളുടെ ശുചിത്വകുറവ് കാരണം ഉണ്ടാകുന്ന രോഗം ഏതാണ് ?", options: ["പ്രമേഹം", "ഡെങ്കിപനി", "ടൈഫോയ്ഡ്", "കുരങ്ങുപനി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വാക്സിൻ സംബന്ധിച്ച ശരിയായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക.\ni) ഏതു താപനിലയിലും സൂക്ഷിക്കാൻ പറ്റും.\nii) പോളിയോ തുള്ളിമരുന്ന് ഒരു തരം വാക്സിൻ ആണ്.\niii) എല്ലാ വാക്സിനും കുത്തിവെപ്പ് രൂപത്തിൽ മാത്രമാണ് ലഭ്യമാകുന്നത്.", options: ["(i) & (ii) ശരി", "(ii) മാത്രം ശരി", "(iii) മാത്രം ശരി", "(i), (ii) & (iii) ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉയർന്ന രക്തസമ്മർദ്ദത്തെ കുറിച്ചുള്ള തെറ്റായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക.", options: ["പുകവലി രക്തസമ്മർദ്ദം വർദ്ധിപ്പിക്കുന്നു", "രക്തസമ്മർദ്ദം പരിശോധിക്കാൻ രക്ത സാമ്പിൾ ആവശ്യമില്ല", "ഉപ്പ് അധികം ഉള്ള ഭക്ഷണം കഴിച്ചാൽ രക്തസമ്മർദ്ദം കുറയും", "രക്തസമ്മർദ്ദം വീട്ടിലിരുന്ന് പരിശോധിക്കാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്രമേഹത്തെക്കുറിച്ചുള്ള ശരിയായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക.", options: ["ദിവസേന മധുരം കഴിക്കുന്നവർക്ക് മാത്രമേ പ്രമേഹം ബാധിക്കുകയുള്ളൂ.", "പ്രമേഹ രോഗത്തിൽ രക്തത്തിലെ പഞ്ചസാരയുടെ അളവ് കുറയും.", "പ്രമേഹം പരിശോധിക്കാൻ രക്തം, മൂത്രം സാമ്പിൾ ആവശ്യമില്ല.", "ഗ്ലൂക്കോമീറ്റർ ഉപയോഗിച്ച് വീട്ടിലിരുന്ന് തന്നെ രക്തത്തിലെ പഞ്ചസാരയുടെ അളവ് പരിശോധിക്കാം."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പാലിയേറ്റീവ് പരിചരണത്തെപ്പറ്റിയുള്ള ശരിയായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക.", options: ["തീവ്രരോഗ ബാധിതർക്കും അവരുടെ കുടുംബത്തിന്റെയും ജീവിത ഗുണമേന്മ വർദ്ധിപ്പിക്കുന്നു.", "പാലിയേറ്റീവ് പരിചരണം ആശുപത്രികളിൽ മാത്രമാണ് ലഭ്യം.", "പാലിയേറ്റീവ് പരിചരണം ലഭ്യമാവാൻ പണം അടക്കേണ്ടതാണ്.", "ക്യാൻസർ രോഗികൾക്ക് മാത്രമാണ് പാലിയേറ്റീവ് പരിചരണം ലഭിക്കുന്നത്."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ആശ്വാസകിരണം പദ്ധതി ഉപഭോക്താക്കൾ ആരാണ് ?", options: ["ആശാ പ്രവർത്തകർക്ക്", "അങ്കണവാടി പ്രവർത്തകർക്ക്", "രോഗികളെ പരിചരിക്കുന്നവർക്ക്", "തീവ്ര രോഗ ബാധിതർക്ക്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിൽ നിർമ്മിക്കുന്ന കോവിഡ് വാക്സിൻ, കോവാക്സിൻ രണ്ടാം ഡോസ് എത്ര ദിവസം കഴിഞ്ഞാണ് എടുക്കുന്നത് ?", options: ["28 ദിവസം കഴിഞ്ഞ്", "60 ദിവസം കഴിഞ്ഞ്", "84 ദിവസം കഴിഞ്ഞ്", "14 ദിവസം കഴിഞ്ഞ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ആദ്യമായി കോവിഡ്-19 സ്ഥിരീകരിച്ചത് ഏതു സംസ്ഥാനത്താണ് ?", options: ["ഗുജറാത്ത്", "മഹാരാഷ്ട്ര", "കേരളം", "തമിഴ്നാട്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്ലാസ്റ്റിക് മാലിന്യം നിർമ്മാർജ്ജനം ചെയ്യുന്ന ശരിയായ രീതി ഏതാണ് ?", options: ["കത്തിക്കുക", "കുഴിച്ച് മൂടുക", "വലിച്ചെറിയുക", "പുനരുപയോഗിക്കുക"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തവയിൽ സംക്രമിക രോഗം ഏതാണ് ?", options: ["ക്യാൻസർ", "ക്ഷയരോഗം", "ഹൃദയാഘാതം", "പൊണ്ണത്തടി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു പ്രാഥമിക ആരോഗ്യകേന്ദ്രത്തിൽ ലഭ്യമല്ലാത്ത സേവനം ഏതാണ് ?", options: ["പ്രതിരോധ കുത്തിവെപ്പ്", "ഡോക്ടറുടെ സേവനം", "സി. ടി. സ്കാൻ", "പാലിയേറ്റീവ് പരിചരണം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഡെങ്കിപനി പരത്തുന്നത് ഏത് ജീവിയാണ് ?", options: ["കൊതുക്", "ഈച്ച", "കുരങ്ങ്", "പക്ഷികൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നവകേരളം കർമ്മപദ്ധതിയിൽ ഉൾപ്പെടാത്തത് തിരഞ്ഞെടുക്കുക.", options: ["ഹരിതകേരളം പദ്ധതി", "ആർദ്രം പദ്ധതി", "പൊതു വിദ്യാഭ്യാസ സംരക്ഷണ പദ്ധതി", "തൊഴിലുറപ്പ് പദ്ധതി"], correctOptionIndex: 3 },
  // Q81–Q100 (pages 106–107)
  { subjectCode: "arithmetic-mental-ability", questionMl: "101 × 99 =", options: ["99", "9999", "909", "9901"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാളുടെ 8 ദിവസത്തെ ആകെ വരുമാനം 4,880 രൂപയാണ്. എങ്കിൽ അയാളുടെ ഒരു ദിവസത്തെ ശരാശരി വരുമാനം എത്ര രൂപയായിരിക്കും ?", options: ["600", "601", "610", "608"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3/7 ÷ 2/7 =", options: ["3/2", "2/3", "5/14", "6/49"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "0.5-ന് തുല്യമല്ലാത്തത് ഏത് ?", options: ["5/10", "5/100", "50/100", "500/1000"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4 : 19 :: 7 : ________", options: ["19", "20", "22", "29"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3, 5, 15 എന്നീ സംഖ്യകളുടെ ലസാഗു.", options: ["3", "5", "15", "45"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "1, 2, 3, 5, 8, .... എന്ന സംഖ്യാശ്രേണിയിലെ അടുത്ത പദം ഏത് ?", options: ["10", "11", "12", "13"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "45 − 12 × 24 ÷ 8 + 6 =", options: ["15", "3", "105", "297"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4 വർഷം മുമ്പ് അച്ഛന്റെ വയസ്സ് മകന്റെ വയസ്സിന്റെ 3 മടങ്ങായിരുന്നു. അച്ഛന് ഇപ്പോൾ 52 വയസ്സുണ്ടെങ്കിൽ മകന്റെ ഇപ്പോഴത്തെ വയസ്സ് എത്ര ?", options: ["48", "14", "16", "20"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "13, 17, 19, 21, 23 ഇവയിൽ കൂട്ടത്തിൽപെടാത്ത സംഖ്യ ഏത് ?", options: ["23", "21", "19", "13"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ജൈവീക കൊതുകു നിയന്ത്രണ പ്രവർത്തനങ്ങൾക്ക് ഉപയോഗിക്കുന്നത്.", options: ["ഗപ്പി", "ഗമ്പൂസിയ", "മാനത്തു കണ്ണി", "മുകളിൽ പറഞ്ഞതെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോക ടോയ്ലറ്റ് ദിനം എന്ന് ?", options: ["ഒക്ടോബർ 10", "നവംബർ 9", "നവംബർ 19", "ജൂൺ 5"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സ്ക്രബ് ടൈഫസ് രോഗത്തിന് പ്രത്യേകമായുള്ള ലാബോറട്ടറി പരിശോധന.", options: ["വിൽഫെലിക്സ് ടെസ്റ്റ്", "വെസ്റ്റേൺ ബ്ലോട്ട്", "വൈഡൽ ടെസ്റ്റ്", "മാന്റോ ടെസ്റ്റ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സുസ്ഥിര വികസന ലക്ഷ്യ പ്രകാരം 2030 ഓടെ ഇന്ത്യയിൽ നിന്നും നിവാരണം ചെയ്യേണ്ട പ്രാണിജന്യരോഗങ്ങൾ ഏതെല്ലാം ?", options: ["കുരങ്ങുപനി, സിക്കാ, ഡെങ്കിപ്പനി", "മലമ്പനി, മന്തുരോഗം, കരിമ്പനി", "ചിക്കുൻഗുനിയ, മഞ്ഞപ്പനി, സ്ക്രബ് ടൈഫസ്", "ജപ്പാൻ ജ്വരം, സിക്കാ, മന്തുരോഗം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഈച്ചയുടെ ജീവിത ചക്രം.", options: ["മുട്ട, പ്യൂപ്പ, ലാർവ, മുതിർന്ന ഈച്ച", "ലാർവ, പ്യൂപ്പ, മുട്ട, മുതിർന്ന ഈച്ച", "മുട്ട, ലാർവ, പ്യൂപ്പ, മുതിർന്ന ഈച്ച", "മുകളിൽ പറഞ്ഞതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോക കൊതുകുദിനം.", options: ["ആഗസ്റ്റ് 20", "ആഗസ്റ്റ് 28", "ഒക്ടോബർ 20", "മെയ് 1"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സാന്റ്ഫ്ളൈ പരത്തുന്ന രോഗം.", options: ["കല-അസർ", "ഓറിയന്റൽ സോർ", "സാന്റ്ഫ്ളൈ ഫീവർ", "മുകളിൽ പറഞ്ഞതെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മലമ്പനി രോഗാണുക്കൾ ഏത് അവയവത്തെ ബാധിക്കുന്നു ?", options: ["കരൾ", "ലസികവ്യൂഹം", "കണ്ണ്", "ശ്വസനവ്യൂഹം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കോളറ ബാധയുണ്ടാക്കുന്ന രോഗാണു.", options: ["ഷിഗല്ല", "എസ്ചെരിഷ്യ കോളൈ", "സാൽമൊണല്ല", "വിബ്രിയോ കോളറ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നതിൽ പകൽ സമയം കടിക്കുന്ന കൊതുക്.", options: ["ക്യൂലക്സ്", "മാൻസോണിയ", "ഈഡിസ്", "അനോഫിലിസ്"], correctOptionIndex: 2 },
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
      titleEn: "Kerala PSC Field Worker 10th Level Mains 2021 (134/2021-M) Final Key",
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
