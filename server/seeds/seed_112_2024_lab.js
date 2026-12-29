import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2024 (112/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "Laboratory Attender / 10th Mains 2024 (112/2024-M) — Official PYQ Mock Test (92 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 366–384, Code A)
// Post: Laboratory Attender (Drugs Control) - 10th Level Mains (22-Aug-2024)
// Official Final Answer Key (page 384, Code A). Duration: 1 hr 30 min (90 min).
// 8 officially deleted questions ('X' in Final Key Code A) excluded:
//   Q1, Q10, Q24, Q69, Q72, Q74, Q78, Q87.
const QUESTIONS = [
  // Q1 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിട്ടുള്ളവയെ കാലഗണനയനുസരിച്ച് ക്രമപ്പെടുത്തുക :\n(i) ഗുരുവായൂർ സത്യാഗ്രഹം\n(ii) പാലിയം സത്യാഗ്രഹം\n(iii) ചാന്നാർ കലാപം\n(iv) കുട്ടംകുളം സമരം", options: ["(iii), (i), (iv), (ii)", "(iii), (i), (ii), (iv)", "(i), (iii), (iv), (ii)", "(i), (iii), (ii), (iv)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക :\n1857 ലെ കലാപ സ്ഥലം — നേതാക്കൾ\n(i) ബറേലി — (1) ഷാമൽ\n(ii) ബറൗട്ട് പർഗാന — (2) ഖാൻ ബഹദൂർ\n(iii) ഫൈസാബാദ് — (3) ബീഗം ഹസ്രത്ത് മഹൽ\n(iv) ബീഹാർ — (4) മൗലവി അഹമ്മദുള്ള\n(5) കൻവർ സിംഗ്", options: ["(i)-(2), (ii)-(1), (iii)-(4), (iv)-(5)", "(i)-(5), (ii)-(3), (iii)-(2), (iv)-(4)", "(i)-(3), (ii)-(1), (iii)-(4), (iv)-(2)", "(i)-(1), (ii)-(4), (iii)-(2), (iv)-(3)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മഹാത്മാഗാന്ധി അദ്ധ്യക്ഷത വഹിച്ച ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ്സ് സമ്മേളനം :", options: ["സൂററ്റ് സമ്മേളനം 1907", "ലക്നൗ സമ്മേളനം 1916", "ബൽഗാം സമ്മേളനം 1924", "ഹരിപുര സമ്മേളനം 1938"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "‘പ്രാതിനിധ്യമില്ലാതെ നികുതിയില്ല’. ഈ മുദ്രാവാക്യം ഏതു സംഭവവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["ഫ്രഞ്ച് വിപ്ലവം", "റഷ്യൻ വിപ്ലവം", "ചൈനീസ് വിപ്ലവം", "അമേരിക്കൻ സ്വാതന്ത്ര്യസമരം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിൽ ആദ്യമായി യുനെസ്കോയുടെ സാഹിത്യനഗരപദവി സ്വന്തമാക്കിയ നഗരം :", options: ["കൊൽക്കത്ത", "കോഴിക്കോട്", "വാരണാസി", "ജയ്പൂർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂസ്ഥിര ഉപഗ്രഹങ്ങളുടെ പ്രത്യേകതകൾ കണ്ടെത്തുക :\n(i) സഞ്ചാരപഥം ഭൂമിയിൽ നിന്ന് ഏകദേശം 36000 km ഉയരത്തിലാണ്\n(ii) ഭൂഗർഭജലം, പ്രകൃതി വിഭവങ്ങൾ, ഭൂവിനിയോഗം എന്നീ വിവര ശേഖരണത്തിന് ഉപയോഗിക്കുന്നു\n(iii) സഞ്ചാരപഥം ഭൂമിയിൽ നിന്ന് 900 km ഉയരത്തിലാണ്\n(iv) വാർത്താവിനിമയത്തിനും ദിനാന്തരീക്ഷ സ്ഥിതി മനസ്സിലാക്കുന്നതിനും പ്രയോജനപ്പെടുത്തുന്നു", options: ["(i) & (iv)", "(iii)", "(i) & (ii)", "(ii) & (iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ബ്രഹ്മപുത്രയുടെ പോഷകനദികളിൽ ശരിയായ ജോഡി ഏത്?", options: ["മാനസ്, സുബൻസിരി", "ഗോമതി, ടിസ്ത", "സോൺ, ലോഹിത്", "ഘാഗ്ര, ലോഹിത്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭവാനി പുഴയിൽ എത്തിച്ചേരുന്ന കൊടുങ്ങരപ്പള്ളം പുഴ ഒഴുകുന്ന പ്രദേശം :", options: ["തോൽപ്പെട്ടി", "മൂന്നാർ", "അട്ടപ്പാടി", "മുതുമല"], correctOptionIndex: 2 },
  // Q10 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും ദൈർഘ്യമേറിയ പാലം :", options: ["ഭൂപൻ ഹസാരിക സേതു", "അടൽ സേതു", "മഹാത്മാ ഗാന്ധി സേതു", "വിക്രമ ശില സേതു"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുഴലിക്കാറ്റുകളും പേരു നൽകിയ രാജ്യങ്ങളും ശരിയായ ജോഡി കണ്ടെത്തുക :", options: ["താനെ, നിഷ — മ്യാൻമർ", "രശ്മി, മാല — ശ്രീലങ്ക", "വാർദാ, ജവാദ് — സൗദി അറേബ്യ", "ഫാനൂസ്, നിവർ — ഇറാൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1991-ൽ ഇന്ത്യയിൽ നടപ്പിലാക്കിയ പുത്തൻ സാമ്പത്തിക നയത്തിന്റെ സവിശേഷതകൾ എന്തെല്ലാം?\n(i) ഉദാരവൽക്കരണവും സ്വകാര്യവൽക്കരണവും\n(ii) ആഗോളവൽക്കരണം\n(iii) ദേശസാൽക്കരണം", options: ["Only (i)", "Only (ii)", "Only (i) & (ii)", "All the above ((i), (ii) & (iii))"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "NABARD സ്ഥാപിതമായ വർഷം :", options: ["1982", "1981", "1990", "1991"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത വിപ്ലവത്തിന്റെ സവിശേഷതകളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["അത്യുല്പാദന ശേഷിയുള്ള വിത്തിനങ്ങൾ", "രാസവളങ്ങളുടെ ഉപയോഗം", "യന്ത്രവൽക്കരണം", "കർഷകരുടെ കുടിയേറ്റം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കൽക്കരി നിക്ഷേപം ഏറ്റവും കൂടുതൽ ഉള്ള ഇന്ത്യയിലെ സംസ്ഥാനം ഏത്?", options: ["ഒറിസ്സ", "ബീഹാർ", "മദ്ധ്യപ്രദേശ്", "ജാർഖണ്ഡ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1991-ൽ പുത്തൻ സാമ്പത്തിക നയം നടപ്പിലാക്കിയപ്പോൾ ഇന്ത്യയുടെ ധനകാര്യ വകുപ്പ് മന്ത്രി ആരായിരുന്നു?", options: ["പ്രണാബ് മുഖർജി", "പി. ചിദംബരം", "ഡോ. മൻ മോഹൻ സിംഗ്", "നിർമ്മല സീതാരാമൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇപ്പോഴത്തെ ഇന്ത്യയുടെ ധനകാര്യ വകുപ്പ് സഹമന്ത്രി ആരാണ്?", options: ["സുരേഷ് ഗോപി", "പങ്കജ് ചൗധരി", "ജോർജ്ജ് കുര്യൻ", "ജയന്ത് ചൗധരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നാഷണൽ സ്റ്റോക്ക് എക്സ്ചേഞ്ച് സൂചികയുടെ പേര് എന്താണ്?", options: ["CPI", "WPI", "NIFTY", "SENSEX"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന അവകാശങ്ങളിൽ കോടതി മുഖേന പേരന്റ് സ്ഥാപിച്ചു കിട്ടുന്ന അവകാശം ഏത്?", options: ["തുല്യ ജോലിക്ക് തുല്യ വേതനം", "ജീവനോപാധികൾ ലഭിക്കാനുള്ള അവകാശം", "സാമ്പത്തിക ചൂഷണത്തിനെതിരായുള്ള അവകാശം", "സമാധാനപരമായി യോഗം ചേരാനുള്ള അവകാശം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "നിയമനിർമ്മാണത്തിനുള്ള അധികാരം പാർലമെന്റിനാണ്. താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായത് ഏതെല്ലാം?\n(i) നിയമനിർമ്മാണത്തിൽ രാജ്യസഭയ്ക്കും ലോകസഭയ്ക്കും തുല്യ അധികാരമാണ്\n(ii) ധനകാര്യ ബില്ലുകൾ ആരംഭിക്കുന്നത് രാജ്യസഭയിലായിരിക്കും\n(iii) നിയമനിർമ്മാണത്തിൽ രാഷ്ട്രപതിക്ക് പരിമിതമായ ‘വീറ്റോ’ അധികാരമുണ്ട്", options: ["(i) & (iii) മാത്രം", "(ii) & (iii) മാത്രം", "(i) & (ii) മാത്രം", "മുകളിൽ പറഞ്ഞവയെല്ലാം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന സംസ്ഥാനങ്ങളിൽ ‘ദ്വിമണ്ഡല’ സമ്പ്രദായം (Bicameralism) നിലനിൽക്കുന്ന സംസ്ഥാനം ഏത്?", options: ["കർണ്ണാടക", "മണിപ്പൂർ", "തമിഴ്നാട്", "ഗുജറാത്ത്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിലെ ‘നിയമവാഴ്ച’ എന്ന ആശയം ഏത് വിദേശ ഭരണഘടനയുടെ സ്വാധീനത്താൽ ഉൾപ്പെടുത്തിയതാണ്?", options: ["ഫ്രാൻസ്", "അമേരിക്ക", "ബ്രിട്ടൻ", "കാനഡ"], correctOptionIndex: 2 },
  // Q24 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ക്രിമിനൽ പ്രൊസീജ്യർ കോഡ് (CrPC) ക്ക് പകരമായി വന്ന ഇന്ത്യൻ ശിക്ഷാനിയമം ഏത്?", options: ["ഭാരതീയ ന്യായ സംഹിത", "ഭാരതീയ നഗരിക് സുരക്ഷാ സംഹിത", "ഭാരതീയ സാക്ഷ്യ അധിനിയം", "ഭാരതീയ സുരക്ഷാ ന്യായ സംഹിത"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "നാറ്റോ (NATO) സൈനികസഖ്യത്തിന്റെ സെക്രട്ടറി ജനറൽ ആരാണ്?", options: ["ജെൻസ് സ്റ്റോർട്ടർ ബർഗ്", "മാർക്ക് റുട്ടേ", "ജെ.ബി. പ്രിറ്റ്സ്കർ", "ഷെറോഡ് ബ്രൗൺ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന രണ്ട് പ്രസ്താവനകൾ പരിഗണിക്കുക :\n(i) കേരള ഭൂപരിഷ്കരണ നിയമം പാസ്സാക്കിയപ്പോൾ മുഖ്യമന്ത്രി ശ്രീ. പട്ടം താണുപിള്ള ആയിരുന്നു\n(ii) 1963 ലെ കേരള ഭൂപരിഷ്കരണ നിയമത്തിൽ ഭൂവുടമസ്ഥയിൽ പരിധി നിശ്ചയിക്കൽ, മിച്ചഭൂമികൾ നൽകൽ, കുടിയാനാധാരം നിർത്തലാക്കൽ, കൃഷി ചെയ്യുന്ന കുടിയാന്മാർക്ക് ഭൂമിയുടെ ഉടമാവകാശം നൽകൽ എന്നിവയുമായി ബന്ധപ്പെട്ട വ്യവസ്ഥകൾ ഉണ്ടായിരുന്നു", options: ["(i) ഉം (ii) ഉം ശരി", "(i) ഉം (ii) ഉം തെറ്റ്", "(i) ശരി (ii) തെറ്റ്", "(i) തെറ്റ് (ii) ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കാലക്രമത്തിൽ എഴുതുക :\n(i) MGNREGS\n(ii) JRY\n(iii) SGRY\n(iv) IRDP", options: ["(ii), (iv), (iii), (i)", "(i), (ii), (iii), (iv)", "(iv), (ii), (iii), (i)", "(iv), (iii), (ii), (i)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2008 ലെ കേരള നെൽവയൽ തണ്ണീർത്തട സംരക്ഷണ നിയമത്തെ സംബന്ധിക്കുന്ന തെറ്റായ പ്രസ്താവന/പ്രസ്താവനകൾ കണ്ടെത്തുക :\n(i) നെൽവയൽ എന്നതിൽ ചിറകളും ചാലുകളും കുളങ്ങളും കൈത്തോടുകളും ഉൾപ്പെടുന്നു\n(ii) ജില്ലാതല അധികൃത സമിതി രൂപീകരിക്കുന്നത് ജില്ലാ കളക്ടർ ആണ്\n(iii) പ്രാദേശിക നിരീക്ഷണ സമിതിയുടെ കാലാവധി രൂപീകരണ തീയതി മുതൽ 5 വർഷമായിരിക്കും\n(iv) പ്രാദേശികതല നിരീക്ഷണ സമിതിയുടെ കൺവീനർ വില്ലേജ് ഓഫീസറാണ്", options: ["(iii) & (iv)", "(i) & (ii)", "(i), (ii) & (iv)", "എല്ലാം തെറ്റ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടന അനുച്ഛേദവും അനുബന്ധ കമ്മീഷനും കണ്ടെത്തുക :\n(i) അനുച്ഛേദം 315 — (1) ദേശീയ പട്ടികജാതി കമ്മീഷൻ\n(ii) അനുച്ഛേദം 243 K — (2) സംസ്ഥാന ധനകാര്യ കമ്മീഷൻ\n(iii) അനുച്ഛേദം 243 I — (3) സംസ്ഥാന തെരഞ്ഞെടുപ്പ് കമ്മീഷൻ\n(iv) അനുച്ഛേദം 338 — (4) സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ", options: ["(i)-(2), (ii)-(3), (iii)-(1), (iv)-(4)", "(i)-(3), (ii)-(1), (iii)-(2), (iv)-(4)", "(i)-(2), (ii)-(3), (iii)-(4), (iv)-(1)", "(i)-(4), (ii)-(3), (iii)-(2), (iv)-(1)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വനിത ശിശുക്ഷേമ വകുപ്പ് സ്ത്രീകളുടെ സുരക്ഷയ്ക്കായും ക്ഷേമത്തിനായും നടപ്പിലാക്കിയ പദ്ധതികൾ തെരഞ്ഞെടുക്കുക :\n(i) അഭയകിരണം\n(ii) മംഗല്യ\n(iii) ആശ്വാസനിധി\n(iv) സഹായഹസ്തം", options: ["(iii) & (iv)", "(i), (ii) & (iii)", "(i), (ii) & (iv)", "എല്ലാം ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ആദ്യമായി ജലബഡ്ജറ്റ് തയ്യാറാക്കിയ സംസ്ഥാനം :", options: ["കർണ്ണാടക", "കേരളം", "മദ്ധ്യപ്രദേശ്", "ഉത്തർപ്രദേശ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ എംപ്ലോയ്മെന്റ് എക്സ്ചേഞ്ചുകളിൽ പേര് രജിസ്റ്റർ ചെയ്തിട്ടും തൊഴിൽ ലഭിക്കാത്ത മുതിർന്ന പൗരന്മാർക്കായുള്ള സ്വയം തൊഴിൽ പദ്ധതി ഏത്?", options: ["നവജീവൻ", "വയോരക്ഷക", "മന്ദഹാസം", "സ്വയംപ്രഭ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് ഗ്രന്ഥിയാണ് മനുഷ്യശരീരത്തിലെ ഉറക്കരീതികളെ നിയന്ത്രിക്കുന്നത്, ഇത് ബോഡി ക്ലോക്ക് എന്ന് അറിയപ്പെടുന്നു :", options: ["തൈറോയ്ഡ് ഗ്രന്ഥി", "പിനിയൽ ഗ്രന്ഥി", "പാൻക്രിയാസ് ഗ്രന്ഥി", "പിയൂഷ ഗ്രന്ഥി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതാണ് നിയാസിൻ അടങ്ങിയിരിക്കുന്ന വിറ്റാമിൻ?", options: ["വിറ്റാമിൻ A", "വിറ്റാമിൻ C", "വിറ്റാമിൻ B", "വിറ്റാമിൻ D"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചിക്കൻ പോക്സ് വൈറസിന്റെ ശാസ്ത്രീയനാമം എന്താണ്?", options: ["എന്റമീബ ഹിസ്റ്റോലിറ്റിക്ക", "വിബ്രിയോ കോളറ", "ബാസിലസ് ടൈഫോസസ്", "വരിസെല്ല സോസ്റ്റർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ശരീരത്തിലെ കാർബോഹൈഡ്രേറ്റിന്റെ പ്രധാന പ്രവർത്തനം എന്താണ്?", options: ["ഊർജ്ജം നൽകുക", "പേശികൾ നിർമ്മിക്കുക", "ശരീര താപനില നിയന്ത്രിക്കുക", "തലച്ചോറിന്റെ പ്രവർത്തനം മെച്ചപ്പെടുത്തുക"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "3R തത്വത്തിന്റെ ശരിയായ ക്രമം ഏതാണ്?", options: ["റീസൈക്കിൾ ചെയ്യുക, വീണ്ടും ഉപയോഗിക്കുക, കുറക്കുക", "വീണ്ടും ഉപയോഗിക്കുക, കുറക്കുക, റീസൈക്കിൾ ചെയ്യുക", "കുറക്കുക, വീണ്ടും ഉപയോഗിക്കുക, റീസൈക്കിൾ ചെയ്യുക", "മുകളിൽ കൊടുത്തിരിക്കുന്നവയിൽ ഒന്നും അല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "എല്ലുകളെ തമ്മിൽ ബന്ധിപ്പിച്ചിരിക്കുന്ന ഇലാസ്റ്റിക് ടിഷ്യൂ ________ ആണ്.", options: ["ഫൈബ്രസ് ടിഷ്യൂ", "ടെൻഡനുകൾ", "ഫൈബ്രിൻ", "ലിഗമെന്റുകൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ അനിയന്ത്രിതമായ കോശ വളർച്ചമൂലം ഉണ്ടാകുന്ന രോഗം എന്താണ്?", options: ["ക്യാൻസർ", "മെനിഞ്ചൈറ്റിസ്", "ഹാർട്ട് അറ്റാക്ക്", "സ്ട്രോക്ക്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മഹാത്മാഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് നിയമത്തിൽ നിന്ന് പ്രയോജനം നേടാൻ യോഗ്യരായവർ താഴെ പറയുന്നവരിൽ ആരാണ്?", options: ["ഏതെങ്കിലും ഗ്രാമീണ കുടുംബത്തിലെ മുതിർന്ന അംഗങ്ങൾ", "ദാരിദ്ര്യരേഖക്ക് താഴെയുള്ള വീട്ടിലെ മുതിർന്ന അംഗങ്ങൾ", "എല്ലാ പിന്നോക്ക സമുദായത്തിലെയും മുതിർന്ന അംഗങ്ങൾ", "ഇതൊന്നും അല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂഗുരുത്വാകർഷണം മൂലമുള്ള ത്വരണത്തിന്റെ കൂടിയ വില അനുഭവപ്പെടുന്നതെവിടെ?", options: ["ഭൂമധ്യരേഖയിൽ", "ധ്രുവങ്ങളിൽ", "ഭൂകേന്ദ്രത്തിൽ", "ഭൂമിയുടെ ഉപരിതലത്തിന് അല്പം മുകളിൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മാധ്യമത്തിന്റെ സഹായമില്ലാതെ താപം ഒരിടത്തു നിന്ന് മറ്റൊരിടത്തേക്ക് പ്രവഹിക്കുന്ന രീതി ഏതാണ്?", options: ["വികിരണം", "ചാലനം", "അപവർത്തനം", "സംവഹനം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യന്റെ ശ്രവണപരിധി :", options: ["2 Hz − 20 Hz", "20 Hz − 2000 Hz", "20 Hz − 20000 Hz", "2 Hz − 200 Hz"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ മൂന്നാമത് ചാന്ദ്രദൗത്യമായ ചന്ദ്രയാൻ-3 വിക്ഷേപിച്ചത് എന്ന്?", options: ["23 ജൂലൈ 2023", "14 ജൂലൈ 2023", "11 ജൂലൈ 2023", "20 ജൂലൈ 2023"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ബഹിരാകാശത്ത് കൂടുതൽ സമയം ചെലവഴിച്ച ആദ്യ ഇന്ത്യൻ വനിത ആര്?", options: ["കല്പന ചൗള", "സുനിത വില്യംസ്", "വാലന്റീന തെരഷ്കോവ", "സാലി റൈഡ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഓസോൺ പാളിയിൽ വിള്ളൽ ഉണ്ടാക്കുന്ന വാതകം :", options: ["ക്ലോറോഫോം", "കാർബൺ ടെട്രാക്ലോറൈഡ്", "ക്ലോറിൻ", "ക്ലോറോഫ്ലൂറോകാർബൺ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "STP യിൽ സ്ഥിതിചെയ്യുന്ന ഏതൊരു വാതകത്തിന്റെയും ഒരു മോളിന് ഉണ്ടായിരിക്കേണ്ട വ്യാപ്തം :", options: ["21.2 L", "25.2 L", "22.4 L", "16.4 L"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വൈദ്യുതിയുടെ പിതാവ് എന്നറിയപ്പെടുന്നതാര്?", options: ["ജൂലിയസ് പ്ലക്കർ", "മൈക്കൽ ഫാരഡെ", "ഹംഫ്രിഡേവി", "റൂഥർ ഫോർഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പുതുതായി കണ്ടുപിടിച്ച അറ്റോമിക നമ്പർ 118 ഉള്ള മൂലകത്തിന്റെ പേര് :", options: ["ഒഗനേസൻ", "മെൻഡലീവിയം", "കാലിഫോർണിയം", "ലോറൻഷ്യം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ആറ്റം എന്ന പദം നിർദേശിച്ച ശാസ്ത്രജ്ഞൻ ആര്?", options: ["ജോൺ ഡാൾട്ടൺ", "റൂഥർ ഫോർഡ്", "ഡെമോക്രിറ്റസ്", "മെൻഡലീഫ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംഗീത നാടക അക്കാദമിയുടെ മുഖമാസിക ഏത്?", options: ["കേളി", "കൈരളി", "വിജ്ഞാന കൈരളി", "പൊലി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കുമാരനാശാന്റെ പേരിലുള്ള സ്മാരകം സ്ഥിതിചെയ്യുന്നത് എവിടെ?", options: ["അമ്പലപ്പുഴ", "തോന്നയ്ക്കൽ", "ചെറായി", "ഇരിങ്ങാലക്കുട"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മലയാളത്തിലെ ആദ്യ ചെറുകഥയായ ‘വാസനാവികൃതി’ ഏത് മാസികയിലാണ് പ്രസിദ്ധീകരിച്ചത്?", options: ["വിദ്യാവിലാസിനി", "വിദ്യാവിനോദിനി", "രസികരഞ്ജിനി", "ഭാഷാപോഷിണി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വയനാട് ദേശം പശ്ചാത്തലമായി വരുന്ന ഷീല ടോമിയുടെ നോവൽ ഏത്?", options: ["നെല്ല്", "ആ നദിയോട് പേര് ചോദിക്കരുത്", "വല്ലി", "മാവേലിമന്റം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭാർഗ്ഗവീനിലയം എന്ന മലയാള സിനിമയ്ക്ക് ആധാരമായ ചെറുകഥയുടെ പേര് :", options: ["എന്റെ ഗന്ധർവ്വ സ്നേഹിതൻ", "നീലവെളിച്ചം", "തേന്മാവ്", "യക്ഷി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ ശരിയായത് ഏതൊക്കെ?\n(i) ഒളിമ്പിക്സിൽ മെഡൽ നേടിയ ആദ്യ മലയാളിയാണ് മാനുവൽ ഫ്രഡറിക്സ്\n(ii) ഒളിമ്പിക്സ് സെമി ഫൈനലിൽ എത്തിയ ആദ്യ മലയാളി വനിതയാണ് ഷൈനി വിൽസൺ\n(iii) പി.ടി. ഉഷയാണ് ഒളിമ്പിക്സ് ഫൈനലിൽ എത്തിയ ആദ്യ ഇന്ത്യൻ വനിത", options: ["(iii) മാത്രം ശരി", "(ii) ഉം (iii) ഉം മാത്രം ശരി", "(i) ഉം (ii) ഉം മാത്രം ശരി", "ഇവ മൂന്നും ശരി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ ശരിയായത് ഏതൊക്കെ?\n(i) ഇന്ത്യയുടെ ഏറ്റവും ഉയർന്ന കായിക ബഹുമതിയാണ് അർജ്ജുന അവാർഡ്\n(ii) 2023 ൽ അർജ്ജുന അവാർഡ് ലഭിച്ച ലോങ്ജമ്പ് താരമാണ് മുരളി ശ്രീശങ്കർ\n(iii) 2023 ൽ അർജ്ജുന അവാർഡ് ലഭിച്ച ക്രിക്കറ്റ് താരമാണ് മുഹമ്മദ് ഷമി", options: ["(iii) മാത്രം ശരി", "(ii) ഉം (iii) ഉം മാത്രം ശരി", "(ii) ഉം (i) ഉം മാത്രം ശരി", "ഇവ മൂന്നും ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കമ്പ്യൂട്ടറിന്റെ ഇൻപുട്ട് ഉപകരണങ്ങളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["കീബോർഡ്", "ട്രാക്ക്ബോൾ", "പ്ലോട്ടർ", "ബാർകോഡ് റീഡർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "GPS – ന്റെ പൂർണ്ണരൂപം :", options: ["ഗൂഗിൾ പൊസിഷനിംഗ് സിസ്റ്റം", "ഗ്ലോബൽ പെർമനന്റ് സിസ്റ്റം", "ഗൂഗിൾ പെർമനന്റ് സിസ്റ്റം", "ഗ്ലോബൽ പൊസിഷനിംഗ് സിസ്റ്റം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വെബ് ബ്രൌസറിന് ഉദാഹരണം അല്ലാത്തത് ഏത്?", options: ["സഫാരി", "ഒപേര", "ഫയർ ഫോക്സ്", "കുക്കി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "മൈക്രോസോഫ്റ്റിന്റെ പുതിയ എ ഐ സംവിധാനം :", options: ["ചാറ്റ് ജി പി റ്റി", "കോപൈലറ്റ്", "മൈക്രോ എ ഐ", "ജമിനി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസിന്റെ പൊതുവായ ഭാഷ ഏതാണ്?", options: ["പൈത്തൺ", "ജാവ", "ലിസ്പ്", "പി എച്ച് പി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വ്യക്തിക്ക് വിവരാവകാശ നിയമം, 2005 പ്രകാരം തൊഴിലിടങ്ങളിൽ നിന്ന് അല്ലെങ്കിൽ സർക്കാർ സ്ഥാപനങ്ങളിൽ നിന്നോ വിവരം ലഭിക്കണമെന്നുണ്ടെങ്കിൽ ആരെയാണ് സമീപിക്കുന്നത്?", options: ["സ്ഥാപന മേധാവി", "പബ്ലിക് ഇൻഫർമേഷൻ ഓഫീസർ", "സ്ഥാപനത്തിലെ ഏതെങ്കിലും ഉദ്യോഗസ്ഥനെ", "ഇവരിൽ ആരുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2012 - ലെ പോക്സോ നിയമം ബാധകമാകുന്നത് :", options: ["ഇന്ത്യ മുഴുവൻ", "ജമ്മു കാശ്മീർ ഒഴികെ ഇന്ത്യയിൽ എല്ലായിടത്തും", "ഇന്ത്യയിലെ സംസ്ഥാനങ്ങളിൽ മാത്രം", "ഇവരിൽ ആരുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കുട്ടികളെ ലൈംഗികമായി ദുരുപയോഗം ചെയ്യുന്ന കാര്യം പോലീസ് ചൈൽഡ് വെൽഫെയർ കമ്മിറ്റിക്ക് (CWC) എപ്പോഴാണ് റിപ്പോർട്ട് ചെയ്യേണ്ടത്?", options: ["പ്രവൃത്തിയുടെ 24 മണിക്കൂർ", "റിപ്പോർട്ട് ലഭിച്ച 24 മണിക്കൂർ", "കുറ്റകൃത്യത്തിന്റെ 18 മണിക്കൂർ", "റിപ്പോർട്ട് ലഭിച്ച 48 മണിക്കൂർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് അന്താരാഷ്ട്ര സംഘടനയാണ് കുട്ടികളുടെ സംരക്ഷണത്തിന് വേണ്ടി നിലനിൽക്കുന്നത്?", options: ["UNESCO", "ICCPR", "UNICEF", "Security Council"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിയമം, 2005, ഗാർഹിക പീഡനം എന്നാൽ എന്താണ്?", options: ["സാമ്പത്തിക ദുരുപയോഗം", "ശാരീരികമായി ബുദ്ധിമുട്ടിക്കുക", "ലൈംഗികമായി ബുദ്ധിമുട്ടിക്കുക", "(A), (B) & (C)"], correctOptionIndex: 3 },
  // Q69 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ഏത് വർഷമാണ് പട്ടികജാതി-പട്ടികവർഗ്ഗ (അതിക്രമങ്ങൾ തടയൽ) നിയമം, നിലവിൽ വന്നത്?", options: ["1956", "2005", "1989", "2000"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2ⁿ − 2ⁿ⁻² = 96 ആയാൽ nന്റെ വില എന്ത്?", options: ["8", "9", "6", "ഇവ ഒന്നും അല്ല"], correctOptionIndex: 3 },
  // Q72 skipped (X in Final Key)
  { subjectCode: "arithmetic-mental-ability", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനയിൽ ശരി ഏത്?\n(i) 1 മുതൽ 100 വരെ ആകെ 26 അഭാജ്യസംഖ്യകൾ ഉണ്ട്\n(ii) 1 മുതൽ 100 വരെ ആകെ 25 അഭാജ്യസംഖ്യകൾ ഉണ്ട്\n(iii) അഭാജ്യസംഖ്യകളിൽ ഒരു ഇരട്ടസംഖ്യ പോലും ഇല്ല\n(iv) അഭാജ്യസംഖ്യകളിൽ ഒരു ഇരട്ടസംഖ്യ ഉണ്ട്", options: ["(i), (iv) ശരി", "(ii), (iii) ശരി", "(ii), (iv) ശരി", "(iv) മാത്രം ശരി"], correctOptionIndex: 2 },
  // Q74 skipped (X in Final Key)
  { subjectCode: "arithmetic-mental-ability", questionMl: "തുടർച്ചയായ 5 ഒറ്റസംഖ്യകൾ ആണ് a, b, c, d, e താഴെ തന്നിരിക്കുന്നതിൽ ഏത് ആയിരിക്കും ഇവയുടെ ശരാശരി?", options: ["(a+e)/2", "(a+b+c+d+e)/5", "c", "മൂന്നും ശരി ആണ്"], correctOptionIndex: 3 },
  // Q76–Q100 (pages 379–381; Q78=X, Q87=X skipped)
  { subjectCode: "arithmetic-mental-ability", questionMl: "250 മീറ്റർ, 320 മീറ്റർ നീളമുള്ള എതിർദിശയിൽ സഞ്ചരിക്കുന്ന രണ്ട് തീവണ്ടികളുടെ വേഗത മണിക്കൂറിൽ 60 km, 50 km എന്നീ ക്രമത്തിൽ ആണ്. രണ്ടും പരസ്പരം കടന്നുപോകാൻ എത്ര സമയം വേണ്ടിവരും?", options: ["16.8 sec", "17.8 sec", "18.1 sec", "18.6 sec"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4⁸⁸ + 4⁸⁸ + 4⁸⁸ + 4⁸⁸ = 4ᴷ ആയാൽ K യുടെ വില എത്ര?", options: ["89", "88", "87", "22"], correctOptionIndex: 0 },
  // Q78 skipped (X in Final Key)
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ദിവസത്തിൽ ഒരു ക്ലോക്കിലെ സമയവും പ്രതിബിംബത്തിലെ സമയവും എത്ര തവണ തുല്യമാകും?", options: ["6", "4", "5", "8"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "'×' എന്ന ചിഹ്നം '+' നെയും '+' ചിഹ്നം '÷' നെയും '−' ചിഹ്നം '×' നെയും '÷' ചിഹ്നം '−' നെയും സൂചിപ്പിച്ചാൽ താഴെ തന്ന പ്രസ്താവനയിൽ തെറ്റ് ഏത്?", options: ["6×4−5+2÷1=15", "5×4−5+2÷1=14", "6×4−5+2÷2=14", "6×4−5+2÷3=12"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Which of the following sentences use correct subject-verb agreement?", options: ["The team plays well together", "The team play well together", "The team playing well together", "The team is play well together"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: 'Identify the correct transformation of the following sentence from direct to indirect speech :\nDirect Speech : "I will attend the meeting tomorrow." She said.', options: ["She said that she will attend the meeting the following day", "She said that she would attend the meeting the following day", "She mentioned that she will attend the meeting the next day", "She told that she would attend the meeting tomorrow"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Identify the part of speech of the underlined word in the sentence below :\nShe danced gracefully in the spotlight during the performance", options: ["Verb", "Adverb", "Adjective", "Noun"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: 'Choose the correct question tag for the following sentence :\n"You have finished your home work, _________?"', options: ["haven't you", "hadn't you", "have you", "do you"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Identify the sentence that has been correctly transformed from active voice to passive voice :\nI write a letter", options: ["A letter is written by me", "Write a letter by me", "I a letter write", "I a letter written"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Which of the following words is a synonym for 'vivid'?", options: ["Dull", "Vivacious", "Dreary", "Lethargic"], correctOptionIndex: 1 },
  // Q87 skipped (X in Final Key)
  { subjectCode: "general-english", questionMl: "Identify the word that means the opposite of excessive :", options: ["Abundant", "Lavish", "Moderate", "Copious"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Which word is most similar to resilient?", options: ["Fragile", "Flexible", "Brittle", "Weak"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Find the one word for the statement :\nTo choose not to use a vote either in favour of or against something.", options: ["Absolute", "Abolish", "Absurd", "Abstain"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'കച്ചകെട്ടുക' എന്ന പ്രയോഗത്തിന്റെ ആശയം താഴെ പറയുന്നവയിൽ നിന്നും എടുത്തെഴുതുക :", options: ["വഴക്കടിക്കുക", "സന്നദ്ധനാവുക", "മരണപ്പെടുക", "ഓർമ്മപ്പെടുത്തുക"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'അലയാഴി' എന്ന പദം പിരിച്ചെഴുതിയാൽ :", options: ["അല + അഴി", "അല + ആഴി", "അലയ് + അഴി", "അലയ് + ആഴി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'തലമുടി' എന്ന അർത്ഥം വരാത്ത പദം ഏതാണ്?", options: ["കുന്തളം", "കുഴൽ", "ചായൽ", "തുഹിനം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തവയിൽ ശരിയായ പദങ്ങൾ ഏവ?\n(i) ഉത്തരവാദിത്വം\n(ii) അനന്തിരവൻ\n(iii) കൃതജ്ഞത\n(iv) ക്രിത്രിമം", options: ["(i) ഉം (iv) ഉം ശരിയാണ്", "(ii) ഉം (iii) ഉം ശരിയാണ്", "(i) ഉം (iii) ഉം ശരിയാണ്", "(iii) ഉം (iv) ഉം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ഒറ്റപ്പദമെഴുതുക - ഉചിതമായ സ്ഥിതി :", options: ["ഔചിത്യം", "ഓജസ്സ്", "ഔന്നത്യം", "ഉന്മ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "'ഋതം' എന്ന പദത്തിന്റെ വിപരീതപദം താഴെ കൊടുത്തവയിൽ ഏതാണ്?", options: ["മുഹൂർത്തം", "സത്യം", "അനൃതം", "അന്വിതം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'നാലഞ്ച്' എന്ന പദം ശരിയായി വിഗ്രഹിക്കുന്നതെങ്ങനെ?", options: ["നാലും അഞ്ചും", "നാലോ അഞ്ചോ", "നാലിൽ അഞ്ച്", "നാലിനോട് അഞ്ച്"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ചേർത്തെഴുതുക - കൽ + മദം :", options: ["കൽമദം", "കാൽമദം", "കല്ലുമദം", "കന്മദം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'Prevention is better than cure' എന്ന ആശയം വരുന്ന മലയാളം ചൊല്ല് ഏത്?", options: ["കഴിഞ്ഞ കാര്യങ്ങൾ നുഴഞ്ഞു നോക്കരുത്", "സൂക്ഷിച്ചാൽ ദുഃഖിക്കേണ്ട", "മുറി വൈദ്യൻ ആളെക്കൊല്ലും", "സ്വരം നന്നാകുമ്പോൾ പാട്ടു നിർത്തുക"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താഴെ പറയുന്നവയിൽ സലിംഗ ബഹുവചനത്തിന് ഉദാഹരണം ഏതാണ്?", options: ["മനുഷ്യർ", "ദേവകൾ", "വൈദ്യർ", "അദ്ധ്യാപികമാർ"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC Laboratory Attender / 10th Mains 2024 (112/2024-M)",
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
