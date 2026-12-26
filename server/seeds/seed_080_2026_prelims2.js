import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Prelims 2026 Stage 2 (080/2026-M Final Key)";
const EXAM_YEAR = 2026;
const MOCK_TEST_TITLE =
  "10th Prelims 2026 Stage 2 (080/2026-M) — Official PYQ Mock Test (95 Qs)";

// Extracted visually from 080-2026-10th prelims stage 2 re exam.pdf (Code A) with Official FINAL Answer Key (page 17).
// 5 officially deleted questions ('X' in Final Key Code A) excluded: Q20, Q44, Q48, Q50, Q74.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ മിസൈൽ മാൻ എന്നറിയപ്പെടുന്നത് ആരെയാണ്?", options: ["ഡോ. എ.പി.ജെ. അബ്ദുൾ കലാം", "ഡോ. സി.വി. രാമൻ", "ഡോ. ഹോമി ജെ. ഭാഭ", "വിക്രം സാരാഭായി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ ചന്ദ്രയാൻ-3 പേടകം ചന്ദ്രന്റെ ഏത് ഭാഗത്താണ് സോഫ്റ്റ് ലാന്റിംഗ് നടത്തിയത്?", options: ["ഉത്തരധ്രുവം", "ദക്ഷിണധ്രുവം", "കാന്തിക ദക്ഷിണധ്രുവം", "കാന്തിക ഉത്തരധ്രുവം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ദേശീയഗാനമായ 'ജനഗണമന' രചിച്ചതാരാണ്?", options: ["രവീന്ദ്രനാഥ ടാഗോർ", "ബങ്കിം ചന്ദ്ര ചാറ്റർജി", "ശരത് ചന്ദ്ര ചട്ടോപാധ്യായ", "ബങ്കിം ചന്ദ്ര ചട്ടോപാധ്യായ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പ്രസിദ്ധമായ സൂര്യക്ഷേത്രം സ്ഥിതിചെയ്യുന്നത് എവിടെയാണ്?", options: ["സാഞ്ചി", "സാരനാഥ്", "മഹാബലിപുരം", "കൊണാർക്ക്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും വലിയ സാംസ്കാരിക ഉത്സവങ്ങളിൽ ഒന്നായ 'ഹോൺബിൽ' ഫെസ്റ്റിവൽ ആഘോഷിക്കുന്നത് ഏത് സംസ്ഥാനത്താണ്?", options: ["ഉത്തർപ്രദേശ്", "നാഗാലാന്റ്", "ബീഹാർ", "ഒഡിഷ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ നിലവിലെ രാഷ്ട്രപതി ആരാണ്?", options: ["ശ്രീ. രാംനാഥ് കോവിന്ദ്", "ശ്രീ. പ്രണബ് മുഖർജി", "ശ്രീമതി ദ്രൗപതി മുർമു", "ശ്രീമതി പ്രതിഭാ പാട്ടീൽ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സംസ്ഥാനങ്ങളിൽ മുഖ്യമന്ത്രിമാർ ആകാനുള്ള കുറഞ്ഞ പ്രായപരിധി എത്ര?", options: ["18 വയസ്സ്", "20 വയസ്സ്", "30 വയസ്സ്", "25 വയസ്സ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "നിലവിൽ ജി.എസ്.ടി. (GST) കൗൺസിലിന്റെ അധ്യക്ഷൻ ആരാണ്?", options: ["പ്രധാനമന്ത്രി", "കേന്ദ്ര ധനകാര്യമന്ത്രി", "കേന്ദ്ര ആഭ്യന്തരമന്ത്രി", "വിദേശകാര്യമന്ത്രി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആദ്യമായി ജ്ഞാനപീഠം പുരസ്കാരം നേടിയ മലയാളി എഴുത്തുകാരൻ ആരാണ്?", options: ["തുഞ്ചത്ത് എഴുത്തച്ഛൻ", "വള്ളത്തോൾ നാരായണ മേനോൻ", "ജി. ശങ്കരക്കുറുപ്പ്", "കുമാരനാശാൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ക്രിക്കറ്റിൽ നൂറ് അന്താരാഷ്ട്ര സെഞ്ച്വറികൾ തികച്ച താരം ആരാണ്?", options: ["റിക്കി പോണ്ടിംഗ്", "സുനിൽ ഗവാസ്കർ", "വിരാട് കോഹ്‌ലി", "സച്ചിൻ ടെൻഡുൽക്കർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും നീളം കൂടിയ ദേശീയപാത:", options: ["NH-1", "NH-22", "NH-44", "NH-17"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിൽ വിവിധ മേഖലകളിൽ നിക്ഷേപം ആകർഷിക്കുക എന്ന ഉദ്ദേശ്യത്തോടെ 2025 ഫെബ്രുവരിയിൽ കൊച്ചിയിൽ നടന്ന ഉച്ചകോടിയേത്?", options: ["കൊച്ചി ഇൻവെസ്റ്റ്മെന്റ് സമ്മിറ്റ്", "കേരള എക്കണോമിക് ഫോറം", "ഇൻവെസ്റ്റ് കേരള ഗ്ലോബൽ സമ്മിറ്റ്", "കേരള ഡെവലപ്മെന്റ് കോൺക്ലേവ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നേപ്പാൾ, ഭൂട്ടാൻ, ചൈന എന്നീ അയൽരാജ്യങ്ങളുമായി അതിർത്തി പങ്കിടുന്ന ഇന്ത്യൻ സംസ്ഥാനം ഏത്?", options: ["അരുണാചൽ പ്രദേശ്", "സിക്കിം", "വെസ്റ്റ്ബംഗാൾ", "ഉത്തരാഖണ്ഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വില്ലുവണ്ടി സമരത്തിനു നേതൃത്വം നൽകിയ സാമൂഹികപരിഷ്കർത്താവാര്?", options: ["അയ്യങ്കാളി", "ശ്രീനാരായണഗുരു", "ചട്ടമ്പിസ്വാമികൾ", "വാഗ്ഭടാനന്ദൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുമായി ഏറ്റവും കുറവ് അതിർത്തി പങ്കിടുന്ന അയൽരാജ്യമേത്?", options: ["ബംഗ്ലാദേശ്", "പാക്കിസ്ഥാൻ", "അഫ്ഗാനിസ്ഥാൻ", "ചൈന"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളതീരപ്രദേശത്ത് (പ്രധാനമായും ചവറ) കാണപ്പെടുന്ന ആറ്റോമിക ധാതു ഏതാണ്?", options: ["യുറേനിയം", "റേഡിയം", "ലിഥിയം", "തോറിയം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ബംഗാൾ ഉൾക്കടലിനോട് ചേർന്നുള്ള ഇന്ത്യയുടെ തീരപ്രദേശം ഏതു പേരിലറിയപ്പെടുന്നു?", options: ["കൊങ്കൺ തീരം", "മലബാർ തീരം", "കോറമാണ്ടൽ തീരം", "ഗോവൻ തീരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിന്ധ്യ-സത്പുര മലനിരകൾക്കിടയിലൂടെ ഒഴുകുന്ന നദിയേത്?", options: ["ഗംഗ", "നർമ്മദ", "മഹാനദി", "ഗോദാവരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉത്തരായനരേഖ കടന്നുപോകുന്ന ഇന്ത്യൻ സംസ്ഥാനം ഏത്?", options: ["കേരളം", "ഗുജറാത്ത്", "ഉത്തരാഖണ്ഡ്", "ആസ്സാം"], correctOptionIndex: 1 },
  // Q20 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ബ്രിട്ടീഷുകാർ നടപ്പിലാക്കിയ പ്രത്യേക നിയോജകമണ്ഡലം എന്ന ആശയത്തെ കുറിച്ചുള്ള ശരിയായ പ്രസ്താവന:\n(i) ഭിന്നിപ്പിച്ചു ഭരിക്കുക എന്ന ബ്രിട്ടീഷ് ശ്രമത്തിന്റെ ഭാഗം\n(ii) ബി.ആർ. അംബേദ്കർ ഇതിനെ എതിർത്തിരുന്നു\n(iii) ഇന്ത്യൻ കൗൺസിൽ ആക്ട് 1909-ലെ പ്രധാന വ്യവസ്ഥ ആയിരുന്നു", options: ["(i) ഉം (ii) ഉം", "(ii) മാത്രം", "(i) ഉം (iii) ഉം", "(i) ഉം (ii) ഉം (iii) ഉം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സിവിൽ നിയമലംഘന പ്രസ്ഥാനം തുടക്കം കുറിച്ചത് ഏത് സമരത്തോടുകൂടിയാണ്?", options: ["ക്വിറ്റ് ഇന്ത്യ സമരം", "ദണ്ഡി മാർച്ച്", "ചമ്പാരൻ സമരം", "സ്വദേശി പ്രസ്ഥാനം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ആദ്യ തെരഞ്ഞെടുപ്പുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന:\n(i) സുകുമാർ സെൻ ആയിരുന്നു ആദ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ\n(ii) 17 കോടി വോട്ടർമാരായിരുന്നു ഉണ്ടായിരുന്നത്\n(iii) ആനുപാതിക പ്രാതിനിധ്യ സമ്പ്രദായത്തിന്റെ അടിസ്ഥാനത്തിലാണ് നടത്തിയത്", options: ["(i) ഉം (ii) ഉം", "(ii) മാത്രം", "(iii) മാത്രം", "(ii) ഉം (iii) ഉം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാമൂഹിക പരിഷ്കാര പ്രസ്ഥാനങ്ങളും സ്ഥാപകരും ചേർക്കുക:\n(i) തിയോസഫിക്കൽ സൊസൈറ്റി  (ii) സ്വാഭിമാന പ്രസ്ഥാനം  (iii) ഹിതകാരിണി സമാജം  (iv) പ്രാർത്ഥന സമാജം\n(1) ആത്മാറാം പാണ്ഡുരംഗ്  (2) വീരേശലിംഗം പന്തലു  (3) കേണൽ ഓൾകോട്ട്  (4) ഇ.വി. രാമസ്വാമി നായ്ക്കർ", options: ["(i)-(1), (ii)-(2), (iii)-(4), (iv)-(3)", "(i)-(3), (ii)-(4), (iii)-(2), (iv)-(1)", "(i)-(2), (ii)-(1), (iii)-(4), (iv)-(3)", "(i)-(4), (ii)-(3), (iii)-(1), (iv)-(2)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1917-ൽ ഗാന്ധിജി ആരെ പിന്തുണയ്ക്കുന്നതിന് വേണ്ടിയാണ് ഗുജറാത്തിൽ ഖേദ സത്യാഗ്രഹം സംഘടിപ്പിച്ചത്?", options: ["തുണിമിൽ തൊഴിലാളികളെ", "വിദ്യാർത്ഥികളെ", "കർഷകരെ", "വ്യാപാരികളെ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന പുന:സംഘടനാ കമ്മീഷനിലെ അംഗങ്ങൾ:\n(i) ഫസൽ അലി  (ii) സർദാർ കെ.എം. പണിക്കർ  (iii) എച്ച്.എൻ. കുൻസ്രു", options: ["(i) ഉം (ii) ഉം", "(i) മാത്രം", "(i) ഉം (iii) ഉം", "(i) ഉം (ii) ഉം (iii) ഉം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പഞ്ചവത്സര പദ്ധതിയുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന കണ്ടെത്തുക:", options: ["വ്യവസായങ്ങൾക്ക് പ്രാധാന്യം നൽകുന്ന തന്ത്രമാണ് മഹാലാനോബിസ് സ്വീകരിച്ചത്", "അടിസ്ഥാന സൗകര്യ വികസനത്തിന് പൊതുമേഖല ഒരു പ്രധാന പങ്കു വഹിച്ചു", "സെമിന്ദാരി സമ്പ്രദായം നിർത്തലാക്കുക എന്നത് ഭൂപരിഷ്കരണത്തിന്റെ ഭാഗമായിരുന്നു", "സ്വാതന്ത്ര്യത്തിനുശേഷം ഇന്ത്യ മുതലാളിത്ത സമ്പത്ത് വ്യവസ്ഥയാണ് സ്വീകരിച്ചത്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1947-ൽ ഇന്ത്യൻ യൂണിയന്റെ ഭാഗമാകുന്നതിന് വേണ്ടിയുള്ള ലയന കരാറിൽ ഒപ്പ് വയ്ക്കുവാൻ വിസമ്മതിച്ച നാട്ടുരാജ്യങ്ങൾ ഏവ?", options: ["ഹൈദരാബാദ്, ജുനഗഡ്, കാശ്മീർ", "തിരുവിതാംകൂർ, ഗ്വാളിയാർ, മേവാ", "ബറോഡ, പാട്ടിയാല, ഹൈദരാബാദ്", "ജോധ്പൂർ, കോട്ട, മണിപ്പൂർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വാദം : ലിറ്റൻ പ്രഭു നടപ്പിലാക്കിയ നാട്ടുഭാഷ പത്രനിയമത്തെ ഇന്ത്യൻ ജനത എതിർത്തു\nകാരണം : പ്രാദേശിക പത്രങ്ങൾ ദേശീയത വളർത്തുന്നതിൽ പ്രധാന പങ്കു വഹിച്ചിരുന്നു", options: ["രണ്ടും ശരിയാണ്, കാരണം വാദത്തെ വിശദീകരിക്കുന്നു", "രണ്ടും ശരിയാണ്, കാരണം വാദത്തെ വിശദീകരിക്കുന്നില്ല", "വാദം തെറ്റാണ് കാരണം ശരിയാണ്", "വാദം ശരിയാണ് കാരണം തെറ്റാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യ വിഭജനത്തെ സംബന്ധിച്ച ശരിയായ പ്രസ്താവന:\n(i) ദ്വി-രാഷ്ട്ര സിദ്ധാന്തമാണ് ഇന്ത്യ വിഭജനത്തിലേക്ക് നയിച്ചത്\n(ii) പാക്കിസ്ഥാൻ രണ്ട് പ്രദേശങ്ങളായാണ് രൂപം കൊണ്ടത്\n(iii) പാക്കിസ്ഥാൻ മുസ്ലീം രാഷ്ട്രം ആയപ്പോൾ ഇന്ത്യ ഒരു ഹിന്ദു രാഷ്ട്രമായി മാറി", options: ["(i) ഉം (ii) ഉം", "(i) മാത്രം", "(i) ഉം (iii) ഉം", "(i) ഉം (ii) ഉം (iii) ഉം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ ഇന്ത്യയിലെ മികച്ച ബ്ലോക്ക് പഞ്ചായത്തിനുള്ള നാനാജി ദേശ്മുഖ് സർവോത്തം പഞ്ചായത്ത് സതത് വികാസ് പുരസ്കാരം നേടിയ ബ്ലോക്ക് പഞ്ചായത്ത്:", options: ["പാമ്പാടി", "ബാലുശ്ശേരി", "ഹരിപ്പാട്", "പയ്യന്നൂർ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ഇപ്പോഴത്തെ (2026) മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ ആരാണ്?", options: ["രാജീവ് കുമാർ", "ഗ്യാനേഷ് കുമാർ", "ഡോ. വിവേക് ജോഷി", "സുകുമാർ സെൻ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2026-ലെ ഏഷ്യൻ ഗെയിംസിന് വേദിയാകുന്ന രാജ്യം:", options: ["ചൈന", "ഖത്തർ", "ജപ്പാൻ", "ഇന്ത്യ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരള മോട്ടോർ വാഹന വകുപ്പിന്റെ ഔദ്യോഗിക ചിഹ്നം:", options: ["മോട്ടൂ എന്ന സിംഹക്കുട്ടി", "മോട്ടൂ എന്ന ആനക്കുട്ടി", "മോട്ടൂ എന്ന മുയൽക്കുട്ടി", "മോട്ടൂ എന്ന കരടിക്കുട്ടി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "തിരുവിതാംകൂർ നിയമസഭയിലേക്ക് നാമനിർദ്ദേശം ചെയ്യപ്പെട്ട ആദ്യ വനിത:", options: ["ഡോ. മേരി പുന്നൻ ലൂക്കോസ്", "റോസമ്മ പുന്നൂസ്", "ആനി മസ്ക്രീൻ", "ദാക്ഷായണി വേലായുധൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിട്ടുള്ള സംഭവങ്ങളെ കാലഗണന ക്രമത്തിൽ ആക്കുക:\n(i) ഗുരുവായൂർ സത്യാഗ്രഹം  (ii) ഈഴവ മെമ്മോറിയൽ  (iii) പാലിയം സത്യാഗ്രഹം  (iv) വൈക്കം സത്യാഗ്രഹം", options: ["(ii), (i), (iii), (iv)", "(ii), (iv), (i), (iii)", "(iii), (ii), (i), (iv)", "(iii), (i), (ii), (iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആദ്യത്തെ മലയാളപത്രമായ രാജ്യസമാചാരം പ്രസിദ്ധീകരിച്ച സ്ഥലം ഏതാണ്?", options: ["ചെറുതുരുത്തി", "ഇല്ലിക്കുന്ന്", "പയ്യന്നൂർ", "കോഴിക്കോട്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ സമത്വ സമാജം സ്ഥാപിച്ചതാര്?", options: ["ചട്ടമ്പി സ്വാമികൾ", "കുമാരനാശാൻ", "സഹോദരൻ അയ്യപ്പൻ", "വൈകുണ്ഠ സ്വാമികൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: 'അയ്യങ്കാളിയുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകൾ അല്ലാത്തത് ഏത്?\n(i) 1907-ലെ സാധുജനപരിപാലന സംഘം സ്ഥാപിച്ചു  (ii) “അയ്യാ വഴി” എന്ന ആത്മീയ പ്രസ്ഥാനം സ്ഥാപിച്ചു  (iii) വില്ലുവണ്ടി സമരത്തിന് നേതൃത്വം നൽകി  (iv) ദക്ഷിണേന്ത്യയിലെ ആദ്യത്തെ കണ്ണാടി പ്രതിഷ്ഠ നടത്തി', options: ["(i), (ii)", "(ii), (iv)", "(ii)", "(iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചികിത്സയ്ക്കും വിശ്രമത്തിനും മറ്റാവശ്യങ്ങൾക്കുമായി രക്ഷിതാക്കളുടെ അഭാവത്തിൽ ഭിന്നശേഷിക്കാർക്ക് അഭയം നൽകാൻ സൗകര്യമൊരുക്കുന്ന കേരള സർക്കാരിന്റെ പദ്ധതിയാണ്:", options: ["ജനനി", "സല്ലാപം പദ്ധതി", "അൻപ് വീട്", "ഓപ്പറേഷൻ ഗ്രീൻ സേഫ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കാനഡ ഗവൺമെന്റിന്റെ സാമ്പത്തിക, സാങ്കേതിക സഹകരണത്തോടെ കേരളത്തിൽ നിർമ്മിച്ച ജല വൈദ്യുത പദ്ധതി ഏതാണ്?", options: ["പള്ളിവാസൽ", "ഇടുക്കി", "ശെങ്കുളം", "പെരിങ്ങൽകുത്ത്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പറമ്പിക്കുളം വന്യജീവി സങ്കേതത്തെക്കുറിച്ച് ശരിയായ പ്രസ്താവനകൾ:\n(i) തമിഴ്നാട്ടിലൂടെ മാത്രമേ ഇവിടേയ്ക്ക് പ്രവേശന കവാടമുള്ളൂ\n(ii) ഇടുക്കി ജില്ലയിലാണ് ഇത് സ്ഥിതിചെയ്യുന്നത്\n(iii) കേരളത്തിലെ രണ്ടാമത്തെ കടുവ സംരക്ഷണ കേന്ദ്രമാണിത്\n(iv) ഈ വന്യജീവി സങ്കേതത്തിലൂടെ ഒഴുകുന്ന നദിയാണ് പാമ്പാർ", options: ["(i), (ii) മാത്രം", "(iii), (iv) മാത്രം", "(ii), (iv) മാത്രം", "(i), (iii) മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "നാഷണൽ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് ഫിഷറീസ് അഡ്മിനിസ്ട്രേഷൻ (നിഫാം) സ്ഥിതിചെയ്യുന്നത് കേരളത്തിലെ ഏത് പട്ടണത്തിലാണ്?", options: ["ആലപ്പുഴ", "തിരുവനന്തപുരം", "ആലുവ", "തൃശ്ശൂർ"], correctOptionIndex: 2 },
  // Q44 deleted ('X')
  { subjectCode: "current-affairs", questionMl: "2024-ൽ അർജ്ജുന അവാർഡ് കരസ്ഥമാക്കിയ മലയാളി നീന്തൽ താരം ആര്?", options: ["എം. ശ്രീശങ്കർ", "എച്ച്.എസ്. പ്രണോയ്", "സാജൻ പ്രകാശ്", "എൽദോസ് പോൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ പ്രസിദ്ധ തീർത്ഥാടന കേന്ദ്രമായ വൈക്കം ക്ഷേത്രം ഏത് കായൽ തീരത്താണ് സ്ഥിതിചെയ്യുന്നത്?", options: ["വേമ്പനാട്ടു കായൽ", "അഷ്ടമുടി കായൽ", "ശാസ്താംകോട്ട കായൽ", "കായംകുളം കായൽ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അതിക്രമത്തിനിരയാവുന്ന സ്ത്രീകൾക്കും കുട്ടികൾക്കും ആവശ്യമായ സഹായങ്ങൾ ലഭ്യമാക്കുന്നതിനായി കുടുംബശ്രീ വഴി തുടങ്ങിയ അഭയകേന്ദ്രം ഏത് പേരിൽ അറിയപ്പെടുന്നു?", options: ["സ്നേഹിത", "പ്രത്യാശ", "സ്നേഹസ്പർശം", "ആശാഭവൻ"], correctOptionIndex: 0 },
  // Q48 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ജലസേചന പദ്ധതികളും ജില്ലയും ക്രമീകരിക്കുക:\n(i) കാരാപ്പുഴ  (ii) പോത്തുണ്ടി  (iii) ചിമ്മിണി  (iv) പെരിയാർ\n(1) തൃശ്ശൂർ  (2) ഇടുക്കി  (3) വയനാട്  (4) പാലക്കാട്", options: ["(i)-(2), (ii)-(4), (iii)-(1), (iv)-(3)", "(i)-(3), (ii)-(4), (iii)-(1), (iv)-(2)", "(i)-(3), (ii)-(1), (iii)-(2), (iv)-(4)", "(i)-(4), (ii)-(2), (iii)-(3), (iv)-(1)"], correctOptionIndex: 1 },
  // Q50 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "'മലബാർ ഗോഖലേ' എന്ന പേരിൽ അറിയപ്പെട്ടത് ഇവരിൽ ആരാണ്?", options: ["വി. കരുണാകരൻ നായർ", "മങ്കട കൃഷ്ണവർമ്മ രാജ", "മഞ്ചേരി രാമയ്യർ", "രാമകൃഷ്ണ പിള്ള"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആധുനിക തിരുവിതാംകൂറിന്റെ സ്ഥാപകൻ:", options: ["മാർത്താണ്ഡവർമ്മ", "ശക്തൻ തമ്പുരാൻ", "പഴശ്ശിരാജ", "സ്വാതി തിരുനാൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വൈക്കം സത്യാഗ്രഹവുമായി ബന്ധപ്പെട്ട് സവർണ്ണജാഥ സംഘടിപ്പിച്ചത് ഇവരിൽ ആര്?", options: ["എ.കെ. ഗോപാലൻ", "കെ. കേളപ്പൻ", "മന്നത്ത് പത്മനാഭൻ", "സി.പി. കുഞ്ഞിരാമൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ഉപ്പു സത്യാഗ്രഹത്തിന് നേതൃത്വം നൽകിയത് ഇവരിൽ ആരാണ്?", options: ["ടി.കെ. മാധവൻ", "കെ.പി. കേശവമേനോൻ", "പി. കൃഷ്ണപിള്ള", "കെ. കേളപ്പൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കുണ്ടറ വിളംബരം നടന്ന വർഷം:", options: ["1808", "1809", "1810", "1811"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അയ്യങ്കാളിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(i) കല്ലുമാല സമരത്തിന് നേതൃത്വം നൽകി  (ii) പിടിയരി സമ്പ്രദായം നടപ്പിലാക്കി  (iii) സഞ്ചാര സ്വാതന്ത്ര്യത്തിനും വിദ്യാഭ്യാസ സ്വാതന്ത്ര്യത്തിനും വേണ്ടി നിലകൊണ്ടു  (iv) തിരുവിതാംകൂറിൽ ആദ്യത്തെ കർഷക തൊഴിലാളി സമരം 1913-ൽ സംഘടിപ്പിച്ചു", options: ["(i), (ii)", "(i), (iii), (iv)", "(iii), (iv)", "ഇവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ക്വിറ്റ് ഇന്ത്യാ സമരവുമായി ബന്ധപ്പെട്ട് കേരളത്തിൽ നടന്ന പ്രധാനപ്പെട്ട സംഭവം:", options: ["വാഗൺ ട്രാജഡി", "കീഴരിയൂർ ബോംബ് കേസ്", "പുന്നപ്ര വയലാർ സമരം", "കയ്യൂൂർ കലാപം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആദിഭാഷ എന്ന കൃതി രചിച്ചത് ആര്?", options: ["വൈകുണ്ഠ സ്വാമികൾ", "ശങ്കരാചാര്യർ", "ചട്ടമ്പി സ്വാമികൾ", "വാഗ്ഭടാനന്ദൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാനം നിലവിൽ വന്ന വർഷം:", options: ["1955", "1956", "1957", "1958"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആരുടെ ആത്മകഥയാണ് കണ്ണീരും കിനാവും?", options: ["വി.ടി. ഭട്ടതിരിപ്പാട്", "സഹോദരൻ അയ്യപ്പൻ", "സ്വദേശാഭിമാനി കെ. രാമകൃഷ്ണപിള്ള", "കുമാരനാശാൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിറ്റാമിൻ A യുടെ അഭാവം മൂലമുണ്ടാകുന്ന രോഗം:", options: ["കണ", "സ്കർവി", "നിശാന്ധത", "ബെറിബെറി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പരിശീലനം സിദ്ധിച്ച കുടുംബശ്രീ വോളന്റിയർമാർ വീടുകൾ സന്ദർശിച്ച് ജീവിതശൈലി രോഗങ്ങൾ പരിശോധിക്കുന്ന പദ്ധതി:", options: ["ഹർഷം", "സാന്ത്വനം", "പ്രത്യാശ", "ആർദ്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചെറുകുടലിൽ നിന്ന് രക്തത്തിലേക്ക് ആഗിരണം ചെയ്യപ്പെടുന്ന പോഷക ഘടകങ്ങളെ കരളിൽ എത്തിക്കുന്ന സിര:", options: ["ഹെപ്പാറ്റിക് പോർട്ടൽ സിര", "റീനൽ പോർട്ടൽ സിര", "അധോ മഹാസിര", "ഊർദ്ധ്വ മഹാസിര"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വംശനാശ ഭീഷണി നേരിടുന്ന ജീവജാലങ്ങളെ അവയുടെ സ്വാഭാവിക ആവാസവ്യവസ്ഥയിൽ നിന്നും മാറ്റി സുരക്ഷിതമായ സ്ഥലങ്ങളിൽ സംരക്ഷിക്കുന്ന രീതിക്ക് ഉദാഹരണം:", options: ["ബയോസ്ഫിയർ റിസർവ്വ്", "വന്യജീവി സങ്കേതം", "ദേശീയ ഉദ്യാനം", "ബൊട്ടാണിക്കൽ ഗാർഡൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ക്ഷയരോഗത്തിന് കാരണമായ രോഗകാരി:", options: ["മൈകോബാക്ടീരിയം ട്യൂബർക്കുലോസിസ്", "റൈനോ വൈറസ്", "അഡിനോ വൈറസ്", "പ്ലാസ്മോഡിയം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹൃദയസ്പന്ദനം, ശ്വാസോച്ഛ്വാസം, ചുമ, തുമ്മൽ മുതലായ അനൈച്ഛിക പ്രവർത്തനങ്ങളെ നിയന്ത്രിക്കുന്ന തലച്ചോറിന്റെ ഭാഗം:", options: ["സെറിബ്രം", "തലാമസ്", "മെഡുല്ല ഒബ്ലോംഗേറ്റ", "സെറിബെല്ലം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഓട്ടിസം, സെറിബ്രൽ പാൾസി, ബുദ്ധിമാന്ദ്യം ഡിസബിലിറ്റി ബാധിതരുടെ അമ്മമാർക്ക് ഉപജീവനമാർഗ്ഗം ഉറപ്പാക്കാനായി ഇലക്ട്രിക് ഓട്ടോ നൽകുന്ന പദ്ധതി:", options: ["മാതൃജ്യോതി", "സ്നേഹയാനം", "കനൽ", "നിഴൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സുന്ദർലാൽ ബഹുഗുണയുമായി ബന്ധപ്പെട്ട പരിസ്ഥിതി പ്രസ്ഥാനം:", options: ["ബിഷ്ണോയി പ്രസ്ഥാനം", "ജംഗിൾ ബച്ചാവോ ആന്ദോളൻ", "സൈലന്റ് വാലി പ്രസ്ഥാനം", "ചിപ്കോ പ്രസ്ഥാനം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭൗമസൂചിക പദവി ലഭിച്ച ഒരു കാർഷിക ഉൽപന്നം:", options: ["പാലക്കാടൻ മട്ട അരി", "നീല കാച്ചിൽ", "മൂവാണ്ടൻ മാങ്ങ", "പന്നിയൂർ 1 കുരുമുളക്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "തീരപ്രദേശങ്ങളിൽ കാണപ്പെടുന്ന സവിശേഷമായ ആവാസവ്യവസ്ഥ:", options: ["ചോല വനങ്ങൾ", "കണ്ടൽ വനങ്ങൾ", "നിത്യഹരിത വനങ്ങൾ", "ഇലപൊഴിയും വനങ്ങൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സിങ്കിന്റെ അയിര് അല്ലാത്തത് ഏത്?", options: ["സിങ്കൈറ്റ്", "സ്ഫാലറൈറ്റ്", "കലാമിൻ", "സിഡറൈറ്റ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഹൈഡ്രജന്റെ ഐസോടോപ്പുകളിൽ റേഡിയോആക്ടീവ് ആയത് ഏത്?", options: ["പ്രോട്ടിയം", "ഡ്യൂട്ടീരിയം", "ട്രിഷിയം", "ഇവ ഒന്നും അല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'വാട്ടർ ഗ്യാസ്' എന്തിന്റെയൊക്കെ മിശ്രിതമാണ്?", options: ["CO ന്റെയും H₂ ന്റെയും മിശ്രിതം", "C₂ ന്റെയും H₂ ന്റെയും മിശ്രിതം", "C ന്റെയും O₂ ന്റെയും മിശ്രിതം", "CO ന്റെയും H₂O ന്റെയും മിശ്രിതം"], correctOptionIndex: 0 },
  // Q74 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "രാത്രിയിൽ പടക്കം പൊട്ടുമ്പോൾ ഉണ്ടായ വെളിച്ചം കണ്ട് 2 സെക്കന്റിന് ശേഷം അതിന്റെ ശബ്ദം കേട്ടു എങ്കിൽ സ്ഫോടനം നടന്നത് എത്ര അകലത്തിലായിരിക്കും? (ശബ്ദവേഗം - 350 m/s)", options: ["800 m", "700 m", "1000 m", "1050 m"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഫാരൻഹീറ്റ് താപനിലയും സെൽഷ്യസ് താപനിലയും ഒരേ അളവ് കാണിക്കുന്നത് ഏത് ഊഷ്മാവിലാണ്?", options: ["40°", "−40°", "32°", "−32°"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ സംരക്ഷിത ബലങ്ങൾ ഏവ?\n(i) ഗുരുത്വാകർഷണ ബലം  (ii) ഘർഷണ ബലം  (iii) വിസ്കസ് ബലം  (iv) സ്ഥിത വൈദ്യുതി ബലം", options: ["(i), (ii)", "(ii), (iii)", "(iii), (iv)", "(i), (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഹൈഡ്രജൻ ആറ്റത്തിന്റെ ഇലക്ട്രോണിന്റെ ഒന്നാമത്തെ ഉത്തേജകാവസ്ഥയിലെ ഊർജ്ജവും രണ്ടാമത്തെ ഉത്തേജകാവസ്ഥയിലെ ഊർജ്ജവും തമ്മിലുള്ള അനുപാതം എത്ര?", options: ["1/4", "4/9", "9/4", "4"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിക്കു ചുറ്റുമുള്ള ചന്ദ്രന്റെ ഭ്രമണപഥം കൃത്യമായ വൃത്താകാരമാണെങ്കിൽ ഭൂമിയുടെ ഗുരുത്വാകർഷണബലം ചന്ദ്രനിൽ ചെയ്യുന്ന പ്രവൃത്തി:", options: ["പോസിറ്റീവ് പ്രവൃത്തി", "നെഗറ്റീവ് പ്രവൃത്തി", "ഒരു പ്രവൃത്തിയും ചെയ്യുന്നില്ല", "പരമാവധി പ്രവൃത്തി ചെയ്യുന്നു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ തെറ്റായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക:", options: ["ഒരു വസ്തുവിൽ ഘർഷണബലം പ്രയോഗിച്ചാൽ അതിന്റെ ഗതികോർജ്ജം കുറയാൻ സാധ്യത ഉണ്ട്", "ഘർഷണം വഴി ചെയ്യുന്ന പ്രവൃത്തി എപ്പോഴും നെഗറ്റീവ് ആണ്", "ഘർഷണം ഉണ്ടാകുന്നത് വൈദ്യുത കാന്തികബലത്തിൽ നിന്നാണ്", "സ്ഥിത ഘർഷണത്തിന്റെ പരമാവധി വില μN ആണ്"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(1 − 1/2)(1 − 1/3)(1 − 1/4) × ... × (1 − 1/100) =", options: ["1/100", "99/100", "1/50", "1/2"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(√x − 1)(√x + 1) = 3 ആയാൽ 'x'-ന്റെ വില എത്ര?", options: ["9", "16", "2", "4"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രണ്ട് സംഖ്യകളുടെ ലസാഗു 240, ഉസാഘ 4 ആണ്. ഒന്നാമത്തെ സംഖ്യ 16 ആണെങ്കിൽ രണ്ടാമത്തെ സംഖ്യ എത്ര?", options: ["15", "30", "60", "64"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു കടക്കാരൻ ഒരു സാധനം 20% നഷ്ടത്തിൽ വിറ്റു. 60 രൂപ കൂട്ടി വിറ്റിരുന്നുവെങ്കിൽ 5% ലാഭം കിട്ടുമായിരുന്നു. എങ്കിൽ വാങ്ങിയ വില എത്ര?", options: ["300", "250", "200", "240"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "√0.09 + √0.81 + √1.44 എത്ര?", options: ["2.4", "2.1", "2.7", "3"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(1.25)² − (0.75)² ന്റെ വില എത്ര?", options: ["0.5", "1", "1.5", "2"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "392 നെ ഏറ്റവും ചെറിയ ഏത് സംഖ്യ കൊണ്ട് ഗുണിച്ചാൽ പൂർണ്ണവർഗ്ഗം ലഭിക്കും?", options: ["7", "3", "2", "4"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(45 − 5) ÷ 2 × 4 − 2 ന്റെ വില:", options: ["3", "10", "78", "40"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "1 − 1/(1 + 1/2) ന്റെ വ്യുൽക്രമം എത്ര?", options: ["1/3", "2/3", "3/2", "3"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "20 സംഖ്യകളുടെ ശരാശരി 35 ആണ്. ആദ്യത്തെ 10 സംഖ്യകളിൽ ഓരോന്നിനോടും 5 കൂട്ടി. അടുത്ത 10 സംഖ്യകളിൽ ഓരോന്നിനോടും 3 കുറച്ചാൽ പുതിയ ശരാശരി എത്ര?", options: ["35", "36", "34", "37"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4, 9, 8, 18, 12, 27, 16, .... എന്ന ശ്രേണിയുടെ 21-ാമത്തെ പദം:", options: ["44", "99", "56", "171"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "അഭാജ്യസംഖ്യ അല്ലാത്തത് ഏത്?", options: ["13", "17", "21", "19"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2(2x+3)/3 + 10 = 2(x−2) ആയാൽ x-ന്റെ വില:", options: ["48", "24", "42", "ഇതൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "തുടർച്ചയായ മൂന്ന് ഇരട്ടസംഖ്യകളുടെ തുക ആദ്യ സംഖ്യയേക്കാൾ 30 കൂടുതൽ ആണെങ്കിൽ മൂന്നാമത്തെ സംഖ്യ ഏത്?", options: ["16", "12", "10", "14"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2 ഉം 3 ഉം പരസ്പരം മാറ്റുക, 4 ഉം 6 ഉം പരസ്പരം മാറ്റുക ആണെങ്കിൽ 3² + 4 ÷ 2 − 3 × 6 =", options: ["18", "32", "48", "2"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "132 : 156 : : 90 : ______", options: ["110", "190", "120", "180"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A യുടെയും B യുടെയും ഇപ്പോഴത്തെ വയസ്സുകളുടെ അംശബന്ധം 3 : 5, ആറു വർഷം കഴിയുമ്പോൾ അംശബന്ധം 5 : 7 ആകും. A യുടെ ഇപ്പോഴത്തെ വയസ്സ് എത്ര?", options: ["15", "9", "21", "12"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു നിരയിൽ P ഇടത്തുനിന്ന് 23-ാമത് ആണ്, Q വലത്തുനിന്ന് 18-ാമതാണ്. അവർ സ്ഥാനങ്ങൾ പരസ്പരം മാറ്റിയപ്പോൾ P ഇടത്തുനിന്ന് 32-ാമതായി. ആ നിരയിൽ ആകെ എത്ര പേർ ഉണ്ട്?", options: ["51", "48", "50", "49"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ശരിയായ ക്രമത്തിൽ ക്രമീകരിക്കുക:\n(i) രോഗമുക്തി  (ii) ചികിത്സ  (iii) രോഗം  (iv) പരിശോധന  (v) ഡോക്ടർ", options: ["(v), (iii), (iv), (ii), (i)", "(iii), (iv), (v), (ii), (i)", "(iii), (v), (iv), (ii), (i)", "(iii), (v), (ii), (iv), (i)"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(√784 × 4³) / (7 × 2³) =", options: ["8", "32", "6", "24"], correctOptionIndex: 1 },
];

const run = async () => {
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB:", env.mongoUri);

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
