import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC VFA 2023 (036/2023-M Final Key)";
const EXAM_YEAR = 2023;
const MOCK_TEST_TITLE =
  "VFA Mains 2023 (036/2023-M) — Official PYQ Mock Test (97 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 183–199, Code A).
// Post: Cobbler / Village Field Assistant (SSLC Level Main Examination, 11-May-2023).
// Official Final Answer Key (page 199, Code A). Duration: 90 min.
// 3 officially deleted questions ('X' in Final Key Code A) excluded: Q72, Q74, Q87.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "പട്ടികയിൽ നിന്ന് ശരിയല്ലാത്തത് തെരഞ്ഞെടുക്കുക:\ni) ആനന്ദമഠം — ബങ്കിംചന്ദ്രചാറ്റർജി — ബംഗാൾ\nii) നീൽദർപ്പൺ — ദീനബന്ധുമിത്ര — ബംഗാൾ\niii) ഗീതാഞ്ജലി — രവീന്ദ്രനാഥടാഗോർ — ബംഗാൾ\niv) രംഗഭൂമി — പ്രേംചന്ദ് — ബംഗാൾ", options: ["Only (iv)", "Only (iii)", "Only (ii)", "Only (i)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ജൂതർക്ക് രാജ്യം സ്ഥാപിക്കുക എന്ന ലക്ഷ്യത്തോടെ രൂപീകരിക്കപ്പെട്ട പ്രസ്ഥാനം:\ni) ചേരിചേരാ പ്രസ്ഥാനം  ii) സിയോണിസ്റ്റ് പ്രസ്ഥാനം  iii) ജൂതജനകീയ പ്രസ്ഥാനം  iv) ജൂത വിമോചന പ്രസ്ഥാനം", options: ["Only (i)", "Only (ii)", "Only (iii)", "Only (iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പുരുഷന് യുദ്ധം സ്ത്രീയ്ക്ക് മാതൃത്വം പോലെയാണ് — ആരുടെ വാക്കുകളാണിവ?\ni) ഹിറ്റ്‌ലർ  ii) മുസ്സോളിനി  iii) സ്റ്റാലിൻ  iv) മാവോ സേതുങ്ങ്", options: ["Only (iii)", "Only (iv)", "Only (ii)", "Only (i)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചേര രാജാക്കന്മാരുടെ പ്രാധാന്യം വ്യക്തമാക്കുന്ന പ്രധാന ചരിത്ര സ്രോതസ്സ്:\ni) പതിറ്റുപ്പത്ത്  ii) അകനാനൂറ്  iii) പുറനാനൂറ്  iv) ചിലപ്പതികാരം", options: ["Only (i)", "Only (ii)", "Only (iii)", "Only (iv)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പതിനൊന്നാം നൂറ്റാണ്ടിൽ രചിക്കപ്പെട്ട പ്രധാന വംശാവലി ചരിത്ര ഗ്രന്ഥം:\ni) സംഘംകൃതികൾ  ii) മൂഷകവംശമഹാകാവ്യം  iii) തുഹ്ഫത്തുൽ മുജാഹിദീൻ  iv) ചിലപ്പതികാരം", options: ["Only (i)", "Only (ii)", "Only (iii)", "None of the above"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പരസ്പരബന്ധമില്ലാത്തത് തിരിച്ചറിയുക:\ni) വാഗൺ ട്രാജഡി — മലബാർ കലാപം — 1921\nii) പുന്നപ്രവയലാർ സമരം — അമേരിക്കൻ മോഡൽ അറബിക്കടലിൽ — 1946\niii) സവർണ്ണജാഥ — ഗുരുവായൂർ സത്യാഗ്രഹം — മന്നത്ത് പത്മനാഭൻ\niv) ക്ഷേത്രപ്രവേശന വിളംബരം — ശ്രീചിത്തിര തിരുനാൾ — കൊച്ചി മഹാരാജാവ്", options: ["Only (i and ii)", "Only (i and iii)", "Only (iii and iv)", "All of the above"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "റോഡ് ഗതാഗതവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\ni) ദേശീയപാതകൾ, സംസ്ഥാന ഹൈവേകൾ എന്നിവയുടെ നിർമ്മാണ ചുമതല സംസ്ഥാന സർക്കാരുകൾക്കാണ്.\nii) ആകെ റോഡ് ദൈർഘ്യത്തിന്റെ 80% ഗ്രാമീണ റോഡുകളാണ്.\niii) ഏറ്റവും ചെലവുകുറഞ്ഞ ഗതാഗത മാർഗ്ഗമാണ് റോഡുഗതാഗതം.\niv) ചതുഷ്കോണ സൂപ്പർ ഹൈവേകളുടെ നിർമ്മാണചുമതല നാഷണൽ ഹൈവേ അതോറിറ്റിക്കാണ്.", options: ["Only (ii, iv)", "Only (i, ii)", "Only (i, iii)", "All of the above"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഉപദ്വീപീയ പീഠഭൂമി — യോജിച്ച വസ്തുതകൾ:\ni) ഉഷ്ണമേഖല ഇലപൊഴിയും കാടുകൾ ഉൾപ്പെടുന്ന പ്രദേശം.\nii) മഹാനദി, ഗോദാവരി നദികളുടെ ഉത്ഭവപ്രദേശം.\niii) ധാതുക്കളുടെ കലവറ എന്നു വിളിക്കുന്നു.\niv) ഇന്ത്യയുടെ ധാന്യപ്പുര എന്നറിയപ്പെടുന്നു.", options: ["Only (ii, iii and iv)", "Only (i, iii and iv)", "Only (i, ii and iii)", "None of the above"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു അവസാദശിലയ്ക്ക് ഉദാഹരണം:\ni) ഗ്രാനൈറ്റ്  ii) കൽക്കരി  iii) ബസാൾട്ട്  iv) ഗാബ്രോ", options: ["Only (i)", "Only (ii)", "Only (iii)", "Only (iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വന്ദേഭാരത് പദ്ധതിയുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകൾ:\ni) ആദ്യഘട്ടത്തിൽ ട്രെയിൻ 18 എന്നറിയപ്പെട്ടു.\nii) ഉദ്ഘാടനം ഫെബ്രുവരി 15, 2019.\niii) ആദ്യയാത്ര ഡൽഹിയ്ക്കും വാരണാസിയ്ക്കുമിടയിൽ.\niv) ഇന്ത്യൻ റെയിൽവേയുടെ പരിപൂർണ്ണ നിയന്ത്രണത്തിലാണ് സർവ്വീസുകൾ.", options: ["Only (i, iii, iv)", "Only (i, ii, iii)", "Only (ii, iii, iv)", "All of the above"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോക ഓസോൺ ദിനമായി ആചരിച്ചു വരുന്ന ദിനം:\ni) സെപ്റ്റംബർ 16  ii) ഒക്ടോബർ 16  iii) നവംബർ 16  iv) ഡിസംബർ 16", options: ["Only (i)", "Only (ii)", "Only (iii)", "Only (iv)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നെൽകൃഷിയുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകൾ:\ni) ഇന്ത്യയിലെ മുഖ്യവിളകളിൽ ഒന്നാണ് നെല്ല്.\nii) ഒരു ഖാരിഫ് വിളയാണ്.\niii) ഉയർന്ന താപനിലയും ധാരാളം മഴയും ലഭിക്കുന്ന ഭാഗങ്ങളിൽ കൃഷി ചെയ്യുന്നു.\niv) എക്കൽമണ്ണാണ് നെൽകൃഷിക്ക് അനുയോജ്യം.", options: ["All of the above", "Only (i, ii)", "Only (iii, iv)", "Only (i, ii and iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അഞ്ചാം പഞ്ചവത്സര പദ്ധതിയെ സംബന്ധിച്ച ശരിയായ പ്രസ്താവനകൾ:\ni) 1974-1978 വരെയാണ് പദ്ധതി നടപ്പിലാക്കിയത്.\nii) ഗരീബി ഹാഠാവോ പരിപാടി നടപ്പിലാക്കി.\niii) ഇന്ത്യൻ നാഷണൽ ഹൈവേ സംവിധാനം ആരംഭിച്ചു.", options: ["പ്രസ്താവന i, ii ശരിയാണ്, iii ശരിയല്ല", "പ്രസ്താവന i, iii ശരിയാണ്, ii ശരിയല്ല", "പ്രസ്താവന ii, iii ശരിയാണ്, i ശരിയല്ല", "പ്രസ്താവന i, ii, iii എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1991-ലെ സാമ്പത്തിക പരിഷ്കരണവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\ni) സ്ഥിരീകരണ നടപടികൾ, ഘടനാപരമായ പരിഷ്കരണ നടപടികൾ എന്ന് രണ്ട് ഗ്രൂപ്പുകളായി തരംതിരിക്കാം.\nii) സാമ്പത്തിക സ്ഥിരത കൈവരിക്കുന്നതിനുള്ള ഹ്രസ്വകാല നടപടികളാണ് സ്ഥിരീകരണ നടപടികൾ.\niii) എല്ലാത്തരം വ്യവസായങ്ങളുടെയും ലൈസൻസിംഗ് സമ്പ്രദായം അവസാനിപ്പിച്ചു.", options: ["പ്രസ്താവന i, ii ശരിയാണ്, iii ശരിയല്ല", "പ്രസ്താവന i, iii ശരിയാണ്, ii ശരിയല്ല", "പ്രസ്താവന ii, iii ശരിയാണ്, i ശരിയല്ല", "പ്രസ്താവന i, ii, iii എല്ലാം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന ജോഡികളിൽ ശരിയല്ലാത്തത് ഏത്?", options: ["ബാങ്കുകളുടെ ബാങ്ക് – ആർ. ബി. ഐ.", "വാണിജ്യബാങ്ക് – എസ്. ബി. ഐ.", "പുതുതലമുറ ബാങ്ക് – ഐ. സി. ഐ. സി. ഐ.", "സഹകരണ ബാങ്ക് – എൽ. ഐ. സി."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക (സാമ്പത്തിക പ്രവർത്തനം — മേഖല):\ni) ഗതാഗതം  ii) മത്സ്യബന്ധനം  iii) നിർമ്മാണം\na) പ്രാഥമിക മേഖല  b) ദ്വിതീയ മേഖല  c) തൃതീയ മേഖല", options: ["i – a, ii – b, iii – c", "i – b, ii – a, iii – c", "i – c, ii – a, iii – b", "i – a, ii – c, iii – b"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അലോഹധാതുക്കളെ സംബന്ധിച്ച് ശരിയല്ലാത്ത പ്രസ്താവന ഏത്?", options: ["കൽക്കരി, പെട്രോളിയം, പ്രകൃതിവാതകം എന്നിവ അലോഹധാതുക്കളാണ്", "ഇന്ത്യയിൽ മൈക്കയുടെ ശേഖരം കൂടുതലുള്ളത് ആന്ധ്രാപ്രദേശിലാണ്", "അലോഹധാതുക്കൾ പ്രധാനമായും ഇന്ത്യൻ ഉപദ്വീപീയ പീഠഭൂമിയിലാണ്", "അലോഹധാതുക്കളുടെ ഉല്പാദനത്തിൽ പ്രധാനപ്പെട്ടത് മൈക്കയുടെ ഉൽപ്പാദനമാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നീതി ആയോഗിനെ കുറിച്ചുള്ള പ്രസ്താവനകളിൽ ശരിയല്ലാത്തത് കണ്ടെത്തി എഴുതുക:", options: ["2015 ജനുവരി മാസം ഒന്നാം തീയതി രൂപീകൃതമായി", "നീതി ആയോഗ് ഒരു ഭരണഘടനാ സ്ഥാപനമാണ്", "ഗ്രാമീണ തലം മുതൽ വിശ്വാസയോഗ്യമായ പദ്ധതികൾ രൂപീകരിക്കുന്നതിനുള്ള സംവിധാനം വികസിപ്പിക്കുക എന്നത് പ്രധാന ഉദ്ദേശ്യമാണ്", "സഹകരണ ഫെഡറലിസം വളർത്തിയെടുക്കുക എന്നത് മറ്റൊരു ഉദ്ദേശ്യമാണ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2021-22 ലെ സാമ്പത്തിക സർവ്വേ റിപ്പോർട്ട് അനുസരിച്ച് ഇന്ത്യയിൽ അരി ഉൽപ്പാദനത്തിൽ ആദ്യ മൂന്നു സ്ഥാനത്തു നിൽക്കുന്ന സംസ്ഥാനങ്ങൾ:", options: ["I ഉത്തർപ്രദേശ്, II പശ്ചിമബംഗാൾ, III ആന്ധ്രാപ്രദേശ്", "I പശ്ചിമബംഗാൾ, II ഉത്തർപ്രദേശ്, III പഞ്ചാബ്", "I പശ്ചിമബംഗാൾ, II പഞ്ചാബ്, III ആന്ധ്രാപ്രദേശ്", "I ആന്ധ്രാപ്രദേശ്, II ഉത്തർപ്രദേശ്, III പശ്ചിമബംഗാൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനയുടെ ഏത് അനുച്ഛേദത്തിലാണ് പൗരന്മാർക്ക് അവസര സമത്വം ഉറപ്പു വരുത്തുന്നത്?", options: ["14", "16", "18", "20"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യ ഏത് രാജ്യത്തു നിന്നാണ് റഫേൽ യുദ്ധ വിമാനം വാങ്ങിയത്?", options: ["ഫ്രാൻസ്", "റഷ്യ", "ബ്രിട്ടൻ", "ചൈന"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിൽ എവിടെയാണ് ഡിസ്ട്രിക്ട് ഗുഡ് ഗവേണിംഗ് ഇൻഡക്സ് ആരംഭിച്ചത്?", options: ["സിക്കിം", "ജമ്മുകാശ്മീർ", "കേരളം", "ഡെൽഹി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "രാഷ്ട്രപിതാവായ ഗാന്ധിജിയുടെ ആശയങ്ങൾ ഉൾപ്പെടുത്തിയിട്ടുള്ളത് ഭരണഘടനയുടെ ഏത് ഭാഗത്താണ്?", options: ["പൗരത്വം", "മൗലിക അവകാശങ്ങൾ", "നിർദ്ദേശക തത്വങ്ങൾ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ ആമുഖം എത്ര തവണ ഭേദഗതി ചെയ്തിട്ടുണ്ട്?", options: ["1", "2", "3", "4"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങളെ കുറിച്ച് ശരിയായത്:\ni) അംഗങ്ങളെ അഞ്ച് വർഷത്തേക്ക് തെരഞ്ഞെടുക്കുന്നു.\nii) 1/3 സീറ്റ് സ്ത്രീകൾക്ക് സംവരണം ചെയ്യുന്നു.\niii) സംസ്ഥാന തെരഞ്ഞെടുപ്പ് കമ്മീഷൻ ആണ് തെരഞ്ഞെടുപ്പ് നടത്തുന്നത്.", options: ["i, ii", "ii, iii", "i, iii", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ നിർമ്മാണ സഭയുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന:\ni) കാബിനറ്റ് മിഷന്റെ നിർദ്ദേശ പ്രകാരമാണ് രൂപീകരിച്ചത്.\nii) അവിഭക്ത ഇന്ത്യക്ക് വേണ്ടിയാണ് ഔദ്യോഗികമായി സംഘടിപ്പിച്ചത്.\niii) ആദ്യയോഗം ചേർന്നത് 1947 ആഗസ്റ്റ് 15 നാണ്.", options: ["ഒന്നും രണ്ടും ശരി മൂന്ന് തെറ്റ്", "ഒന്നും രണ്ടും തെറ്റ് മൂന്ന് ശരി", "മൂന്നും ശരി", "മൂന്നും തെറ്റ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നഗരങ്ങളിലെത്തുന്ന സ്ത്രീകൾക്കും കുട്ടികൾക്കും സുരക്ഷിത താമസ സൗകര്യം ഒരുക്കുന്ന സംസ്ഥാന സർക്കാരിന്റെ പദ്ധതി:", options: ["എന്റെ വീട്", "എന്റെ കൂട്", "പാർപ്പിടം", "ആശ്രയം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റിയുടെ ആസ്ഥാനം സ്ഥിതി ചെയ്യുന്നത് എവിടെ?", options: ["തിരുവനന്തപുരം", "എറണാകുളം", "കോഴിക്കോട്", "വയനാട്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ആസൂത്രണ ബോർഡ് അധ്യക്ഷൻ ആര്?", options: ["ഗവർണർ", "ചീഫ് സെക്രട്ടറി", "മുഖ്യമന്ത്രി", "പ്രതിപക്ഷ നേതാവ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സർക്കാർ ജീവനക്കാർക്കും പെൻഷൻകാർക്കുമുള്ള സംസ്ഥാന സർക്കാരിന്റെ ആരോഗ്യ ഇൻഷുറൻസ് പദ്ധതി:", options: ["ചിയാക്", "കാരുണ്യ", "മെഡിക്ലെയിം", "മെഡിസെപ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ഗവർണറെ നിയമിക്കുന്നത് ആര്?", options: ["മുഖ്യമന്ത്രി", "പ്രധാനമന്ത്രി", "തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ", "പ്രസിഡണ്ട്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "i) സംസ്ഥാന വനിതാ കമ്മീഷൻ രൂപീകരിച്ചത് 1996-ൽ ആണ്.\nii) വനിതാ കമ്മീഷന്റെ ആദ്യത്തെ അധ്യക്ഷ ബാലാമണിയമ്മ ആയിരുന്നു.\niii) 2023 ജനുവരിയിൽ അധ്യക്ഷസ്ഥാനം വഹിക്കുന്നത് P സതീദേവി ആണ്.\nതെറ്റായ പ്രസ്താവന ഏത്?", options: ["i", "ii", "iii", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2022-ലെ സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ അധ്യക്ഷൻ ആര്?", options: ["ആന്റണി ഡൊമിനിക്", "P. മോഹൻ ദാസ്", "V. K. ബീന", "Y. V. ചന്ദ്രചൂഡ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നെഫ്രൈറ്റിസ് മനുഷ്യശരീരത്തിലെ ഏത് അവയവത്തെ ബാധിക്കുന്ന രോഗമാണ്?", options: ["കരൾ", "വൃക്ക", "മസ്തിഷ്കം", "ഹൃദയം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പിത്തരസത്തെക്കുറിച്ച് തെറ്റായ പ്രസ്താവന/പ്രസ്താവനകൾ:\ni) പിത്തരസം വൃക്ക ഉത്പാദിപ്പിക്കുന്നു.\nii) പിത്തരസത്തിൽ എൻസൈമുകളില്ല.\niii) പിത്തരസം അന്നജത്തെ വിഘടിപ്പിക്കുന്നു.\niv) പിത്തരസം ഭക്ഷണത്തെ ക്ഷാരഗുണമുള്ളതാക്കുന്നു.", options: ["ii", "i, ii", "i, iii", "iv"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിറ്റാമിൻ A യുടെ തുടർച്ചയായ അഭാവം മൂലം കോർണിയ അതാര്യമായി തീരുന്ന അവസ്ഥ:", options: ["നിശാന്ധത", "ഗ്ലോക്കോമ", "തിമിരം", "സീറോഫ്താൽമിയ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോക പ്രമേഹ ദിനമായി ആചരിക്കപ്പെടുന്നത്:", options: ["നവംബർ 14", "നവംബർ 16", "ആഗസ്റ്റ് 14", "ആഗസ്റ്റ് 16"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ രീതിയിൽ യോജിപ്പിച്ചിരിക്കുന്നവയേത്?\ni) പൈനിയൽ ഗ്രന്ഥി — മെലാടോണിൻ\nii) തൈറോയ്ഡ് ഗ്രന്ഥി — ഇൻസുലിൻ\niii) ആഗ്നേയ ഗ്രന്ഥി — തൈമോസിൻ\niv) അഡ്രിനൽ ഗ്രന്ഥി — കോർട്ടിസോൾ", options: ["i, ii", "ii, iii, i", "i, iv", "ii, iii"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "എലിപ്പനിക്ക് കാരണമായ രോഗാണു ഏത്?", options: ["വൈറസ്", "ബാക്ടീരിയ", "ഫംഗസ്", "പ്രോട്ടോസോവ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "KARSAP (Kerala Antimicrobial Resistance Strategic Action Plan) നാടിന് സമർപ്പിക്കപ്പെട്ടതെന്ന്?", options: ["2018 നവംബർ", "2018 ഒക്ടോബർ", "2016 ജൂൺ", "2016 മാർച്ച്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2022-ലെ ലോക പരിസ്ഥിതി ദിനത്തിന്റെ ആതിഥേയത്വം വഹിച്ച രാജ്യം:", options: ["സ്വീഡൻ", "ചൈന", "പാക്കിസ്ഥാൻ", "ഇന്ത്യ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "i) ഒരു കോൺവെക്സ് ദർപ്പണം രൂപീകരിക്കുന്നത് എപ്പോഴും മിഥ്യാപ്രതിബിംബം ആയിരിക്കും.\nii) ഒരു കോൺവെക്സ് ദർപ്പണം രൂപീകരിക്കുന്നത് എപ്പോഴും വസ്തുവിനേക്കാൾ ചെറിയ പ്രതിബിംബം ആയിരിക്കും.", options: ["i മാത്രം ശരി", "ii മാത്രം ശരി", "രണ്ട് പ്രസ്താവനകളും ശരി", "രണ്ട് പ്രസ്താവനകളും തെറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു മണ്ണുമാന്തി യന്ത്രത്തിന്റെ പ്രവർത്തനത്തിൽ പ്രധാനമായും ഉപയോഗപ്പെടുത്തിയിട്ടുള്ള ശാസ്ത്രതത്വം:", options: ["ബോയിൽ നിയമം", "പാസ്കൽ നിയമം", "ബെർണൗലി നിയമം", "ചാൾസ് നിയമം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "രണ്ട് വസ്തുക്കൾ തമ്മിലുള്ള ദൂരം പകുതി ആക്കിയാൽ അവ തമ്മിലുള്ള ഗുരുത്വാകർഷണബലം എത്ര മടങ്ങാകും?", options: ["2 മടങ്ങ്", "3 മടങ്ങ്", "4 മടങ്ങ്", "6 മടങ്ങ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യനെ സ്പേസിൽ എത്തിക്കുന്നതിനായുള്ള ISRO പദ്ധതിയുടെ പേര്?", options: ["ഗഗൻയാൻ", "മംഗൾയാൻ", "ചന്ദ്രയാൻ - 3", "ആർട്ടിമിസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഗുരുത്വതരംഗങ്ങളുടെ അസ്തിത്വത്തെക്കുറിച്ച് ആദ്യമായി പ്രവചിച്ച ശാസ്ത്രജ്ഞൻ:", options: ["സ്റ്റീഫൻ ഹോക്കിങ്", "കാൾ സാഗൻ", "ഐസക് ന്യൂട്ടൻ", "ആൽബെർട്ട് ഐൻസ്റ്റൈൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലിഥിയം (³Li⁷) ആറ്റത്തിലെ മൗലിക കണങ്ങളുടെ എണ്ണം:", options: ["3 ഇലക്ട്രോൺ, 4 പ്രോട്ടോൺ, 4 ന്യൂട്രോൺ", "3 ഇലക്ട്രോൺ, 3 പ്രോട്ടോൺ, 7 ന്യൂട്രോൺ", "3 ഇലക്ട്രോൺ, 7 പ്രോട്ടോൺ, 4 ന്യൂട്രോൺ", "3 ഇലക്ട്രോൺ, 3 പ്രോട്ടോൺ, 4 ന്യൂട്രോൺ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പീരിയോഡിക് ടേബിളിനെപ്പറ്റിയുള്ള പ്രസ്താവനകൾ:\ni) ഒരു ഗ്രൂപ്പിൽ താഴേക്കു വരുംതോറും ആറ്റത്തിന്റെ വലുപ്പം കൂടുന്നു.\nii) ഒരു പീരീഡിൽ ഇടത്തു നിന്നും വലത്തോട്ട് പോകുംതോറും ലോഹസ്വഭാവം കൂടുന്നു.", options: ["i മാത്രം ശരി", "ii മാത്രം ശരി", "രണ്ട് പ്രസ്താവനകളും ശരി", "രണ്ട് പ്രസ്താവനകളും തെറ്റ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അലുമിനിയത്തിന്റെ അയിര് ഏത്?", options: ["ഹേമറ്റൈറ്റ്", "ബോക്സൈറ്റ്", "കലാമിൻ", "മാഗ്നറ്റൈറ്റ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഇൻസ്റ്റിറ്റ്യൂട്ട് ഓഫ് സയൻസ് സ്ഥിതി ചെയ്യുന്ന നഗരം:", options: ["ഡൽഹി", "കൊൽക്കത്ത", "ബാംഗളൂർ", "തിരുവനന്തപുരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു അക്വേറിയത്തിന്റെ ചുവട്ടിൽ നിന്ന് ഉയരുന്ന വായുകുമിള മുകളിലേക്ക് വരുംതോറും:", options: ["മർദ്ദം കുറയുന്നതിനാൽ കുമിളയുടെ വലുപ്പം കുറയുന്നു", "മർദ്ദം കുറയുന്നതിനാൽ കുമിളയുടെ വലുപ്പം കൂടുന്നു", "മർദ്ദം കൂടുന്നതിനാൽ കുമിളയുടെ വലുപ്പം കുറയുന്നു", "മർദ്ദം കൂടുന്നതിനാൽ കുമിളയുടെ വലുപ്പം കൂടുന്നു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിന്റെ തനത് നൃത്തരൂപം ഏത്?", options: ["ഭരതനാട്യം", "മോഹിനിയാട്ടം", "കുച്ചിപ്പുടി", "കഥക്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "രാജാരവിവർമ്മയുടെ സൃഷ്ടി അല്ലാത്തത് ഏത്?", options: ["വീണമിട്ടുന്ന സ്ത്രീ", "ഹംസവും ദമയന്തിയും", "ഉമയുടെ തപസ്യ", "വിശ്വാമിത്രനും മേനകയും"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഋഗ്വേദവും വാല്മീകി രാമായണവും വിവർത്തനം ചെയ്ത മലയാള കവി ആര്?", options: ["വള്ളത്തോൾ", "പി. ഭാസ്കരൻ", "കുമാരനാശാൻ", "ചങ്ങമ്പുഴ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "“കപടലോകത്തിലെന്നുടെ കാപട്യം സകലരും കാണുന്നതാണെൻ പരാജയം” — ആരുടെ വരികളാണിവ?", options: ["ഒ. എൻ. വി. കുറുപ്പ്", "കുഞ്ഞുണ്ണി മാഷ്", "Dr. അയ്യപ്പപ്പണിക്കർ", "ചങ്ങമ്പുഴ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചാണക്യന്റെ 'അർത്ഥശാസ്ത്ര'ത്തിൽ 'ചൂർണി' എന്നു വിളിക്കുന്ന നദി ഏതാണ്?", options: ["ഭാരതപ്പുഴ", "പെരിയാർ", "പമ്പ", "ഗംഗ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ക്രിക്കറ്റിന്റെ ഉത്ഭവം ഏതു രാജ്യത്താണ്?", options: ["അമേരിക്ക", "ജർമ്മനി", "ഇംഗ്ലണ്ട്", "ഇന്ത്യ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആരുടെ ആത്മകഥയാണ് 'തുടിക്കുന്ന താളുകൾ'?", options: ["തോപ്പിൽ ഭാസി", "എൻ. എൻ. പിള്ള", "എ. കെ. ഗോപാലൻ", "ചങ്ങമ്പുഴ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കുട്ടികളെ ഓൺലൈൻ ചൂഷണങ്ങളിൽ നിന്ന് സംരക്ഷിക്കാൻ കേരള പോലീസ് ബച്ച്പൻ ബച്ചാവോ ആന്ദോളനുമായി ചേർന്ന് നടപ്പിലാക്കിയ പദ്ധതി:", options: ["AMMA MANAS", "KOOTTU", "DISHA", "CHILD LINE"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കമ്പ്യൂട്ടർ വിവരങ്ങൾ ഉപയോഗിച്ച് ആൾമാറാട്ടം നടത്തിയാൽ (I.T. Act 2000 & 2008) ഏതു സെക്ഷൻ പ്രകാരമാണ് ശിക്ഷ നടപ്പിലാക്കുന്നത്?", options: ["66 B", "85 D", "66 D", "65"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ദേശീയ സൈബർ സുരക്ഷാ ബോധവൽക്കരണ മാസം എന്നാണ്?", options: ["ഒക്ടോബർ", "ജനുവരി", "ജൂൺ", "മാർച്ച്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കമ്പ്യൂട്ടറിലേക്ക് അക്ഷരങ്ങൾ, ചിഹ്നങ്ങൾ, സംഖ്യകൾ എന്നിവ ടെക്സ്റ്റ് രൂപത്തിൽ ഇൻപുട്ട് ചെയ്യുവാൻ ഉപയോഗിക്കുന്ന ഉപകരണം:", options: ["ഡിജിറ്റൽ ക്യാമറ", "ജോയ്സ്റ്റിക്", "മൈക്രോസോഫ്റ്റ് വേർഡ്", "കീബോർഡ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഏതു തരംഗങ്ങളാണ് ബ്ലൂടൂത്ത് സംവിധാനത്തിൽ ഉപയോഗിക്കുന്നത്?", options: ["മൈക്രോ തരംഗം", "ഇൻഫ്രാറെഡ് തരംഗം", "റേഡിയോ തരംഗം", "വൈ-ഫൈ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്രസ്താവന (എ): നിയമസഭാ സ്പീക്കറുടെ കൈവശമുള്ള ഒരു വിവരവും വിവരാവകാശ നിയമപ്രകാരം ലഭ്യമാക്കേണ്ടതില്ല.\nകാരണം (ആർ): പാർലമെന്റിന്റെയോ സംസ്ഥാന നിയമസഭയുടെയോ പ്രത്യേക അവകാശങ്ങളുടെ ലംഘനത്തിനു കാരണമായേക്കാവുന്ന വിവരങ്ങൾ വെളിപ്പെടുത്തുന്നതിൽ നിന്ന് ഒഴിവാക്കപ്പെട്ടിരിക്കുന്നു.", options: ["(എ) യും (ആർ) ഉം ശരിയാണ്. (ആർ) (എ) യുടെ ശരിയായ വിശദീകരണമാണ്", "(എ) യും (ആർ) ഉം ശരിയാണ്. എന്നാൽ (ആർ) (എ) യുടെ ശരിയായ വിശദീകരണം അല്ല", "(എ) ശരിയാണ്, പക്ഷേ (ആർ) തെറ്റാണ്", "(എ) തെറ്റാണ്, പക്ഷേ (ആർ) ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം 2019 — തെറ്റായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക:\ni) 2020 ജൂലൈ 20 മുതൽ പ്രാബല്യത്തിൽ വന്നു.\nii) മധ്യസ്ഥത തർക്ക പരിഹാര സംവിധാനത്തെക്കുറിച്ച് പ്രതിപാദിക്കുന്നുണ്ട്.\niii) ഇ-കൊമേഴ്സ് പ്ലാറ്റ്ഫോമുകൾ നടത്തുന്ന അന്യായമായ വ്യാപാരം ഈ നിയമത്തിന്റെ പരിധിയിൽ വരില്ല.", options: ["(i) മാത്രം", "(i) ഉം (iii) ഉം മാത്രം", "(iii) മാത്രം", "(ii) മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "61 വയസ്സുള്ള 'A' തന്റെ മക്കളായ 'X' (പുരുഷൻ, 31), 'Y' (സ്ത്രീ, വിവാഹിത, 28), 'Z' (ആൺകുട്ടി, 15) എന്നിവർക്ക് സ്വത്തുക്കൾ തുല്യമായി വിഭജിച്ചു നൽകിയാൽ, അദ്ദേഹത്തെ പരിപാലിക്കാനുള്ള കടമ ആർക്കാണ്?", options: ["'X' നു മാത്രം", "'X' നും 'Y' ക്കും തുല്യമായി", "'X' നും 'Y' ക്കും 'Z' നും തുല്യമായി", "ആർക്കുമില്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡനത്തിൽ നിന്നും സ്ത്രീകളെ സംരക്ഷിക്കുന്ന നിയമം 2005, 19-ാം വകുപ്പ് പ്രകാരം താമസ ഉത്തരവ് അനുസരിച്ച് പരാതിക്കാരിക്ക് ലഭ്യമായ നിവർത്തികൾ:\nA) പങ്കുപാർത്ത വീട്ടിൽ നിന്നും ഒഴിപ്പിക്കുന്നത് വിലക്കാനുള്ള ഉത്തരവ്\nB) വീട് വിൽക്കുന്നതിനോ കൈമാറ്റം ചെയ്യുന്നതിനോ വിലക്കാനുള്ള ഉത്തരവ്\nC) എതിർകക്ഷിയുടെ മാതാപിതാക്കളെ പുറത്താക്കാനുള്ള ഉത്തരവ്", options: ["A മാത്രം", "B മാത്രം", "C മാത്രം", "(A) യും (B) യും മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ നിയമം 2012 പ്രകാരം 'കുട്ടി' എന്നു വച്ചാൽ ആരാണ്?", options: ["18 വയസ്സിൽ താഴെയുള്ള ഒരു വ്യക്തി", "16 വയസ്സിൽ താഴെയുള്ള ഒരു വ്യക്തി", "18 വയസ്സിൽ താഴെയുള്ള ഒരു പെൺകുട്ടി", "15 വയസ്സിൽ താഴെയുള്ള ഒരു വ്യക്തി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ദേശീയ വനിതാ കമ്മീഷൻ ചെയർപേഴ്സൺ (2023) ആരാണ്?", options: ["മിസ്സിസ്സ് രേഖ ശർമ", "മിസ്സിസ്സ് മോണിക ദാസ്", "മിസ്സിസ്സ് നജ്മ ഹെബ്ദുള്ള", "മിസ്സിസ്സ് മനോരമ സിങ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'സാംസ്കാരികവും, വിദ്യാഭ്യാസപരവുമായ അവകാശങ്ങൾ' ഇന്ത്യൻ ഭരണഘടനയുടെ ഏതു അനുച്ഛേദത്തിലാണ് പ്രതിപാദിക്കുന്നത്?", options: ["28 & 29", "30 & 31", "29 & 30", "25 & 26"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "Y അക്ഷം പ്രതിസമതാ അക്ഷമായി എടുത്താൽ (3, 4) ബിന്ദുവിന്റെ പ്രതിബിംബമായി വരുന്ന ബിന്ദു ഏത്?", options: ["(3, −4)", "(4, −3)", "(−4, −3)", "(−3, 4)"], correctOptionIndex: 3 },
  // Q72 deleted ('X')
  { subjectCode: "arithmetic-mental-ability", questionMl: "അബു, സലിം എന്നിവർ അവരുടെ ലാഭം 5 : 3 അംശബന്ധത്തിൽ വീതിച്ചപ്പോൾ അബുവിന് 1,500 രൂപ അധികം ലഭിച്ചു. എങ്കിൽ ആകെ ലാഭം എത്ര?", options: ["3,750", "2,250", "6,000", "15,000"], correctOptionIndex: 2 },
  // Q74 deleted ('X')
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സംഖ്യയുടെ 2/3 ഭാഗം മറ്റൊരു സംഖ്യയുടെ 3/4 ഭാഗത്തിന് തുല്യമായാൽ സംഖ്യകൾ തമ്മിലുള്ള അംശബന്ധം?", options: ["2 : 3", "3 : 4", "4 : 3", "9 : 8"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ദ്വിമാന സമവാക്യത്തിന്റെ മൂല്യഗണത്തിലെ ഒരംഗം 3 + √7 ആയാൽ മൂല്യഗണത്തിലെ അംഗങ്ങളുടെ ഗുണനഫലം എത്ര?", options: ["6", "14", "7", "2"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "10 cm ആരമുള്ള ഈയഗോളം ഉരുക്കി അതേ ആരമുള്ള വൃത്തസ്തൂപികയാക്കിയാൽ സ്തൂപികയുടെ ഉന്നതി:", options: ["20", "10", "40", "60"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു വൃത്തത്തിൽ അന്തർലേഖനം ചെയ്ത സമചതുരത്തിന്റെ ഒരു വശം 2 cm ആയാൽ വൃത്തത്തിന്റെ പരപ്പളവ്?", options: ["2π", "4π", "2√2 π", "4√2 π"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(√2)ⁿ = 1024 ആയാൽ n = ______", options: ["10", "20", "12", "16"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "6 ലിറ്റർ പാൽ 8 കുപ്പികളിൽ തുല്യമായി വീതിച്ചതിൽ നിന്നും ഒരു കുപ്പിയിലെ പാലിന്റെ 2/3 ഭാഗമെടുത്ത് ചായയിട്ടു. എങ്കിൽ ചായക്കെടുത്ത പാൽ എത്ര ലിറ്റർ?", options: ["2/3 ലി.", "3/2 ലി.", "1/2 ലി.", "2 ലി."], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: 'Change into the indirect speech: "I visited Mumbai last week", said Rani.', options: ["Rani said that she visited Mumbai last week.", "Rani said that she has visited Mumbai last week.", "Rani said that she had visited Mumbai last week.", "Rani said that she had visited Mumbai the previous week."], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "What does the prefix 'extra' mean in the word 'extraordinary'?", options: ["against", "similar", "opposite", "beyond"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Find out the suitable article: ______ ewe is a female sheep.", options: ["A", "An", "The", "None of the above"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Identify the correct plural form for 'stimulus':", options: ["stimulai", "stimula", "stimuli", "stimulussses"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "If you had studied well, you ______ (get) the first rank.", options: ["got", "had got", "will have got", "would have got"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "The exam is ______ (easy) than the last one.", options: ["more easy", "easier", "most easy", "easiest"], correctOptionIndex: 1 },
  // Q87 deleted ('X')
  { subjectCode: "general-english", questionMl: "Select an appropriate question tag: I am an artist, ______?", options: ["amn't I?", "am I?", "aren't I?", "haven't I?"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Find out the meaning of the word 'Apartheid':", options: ["loneliness", "happiness", "association", "separateness"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "What is the masculine gender for 'duchess'?", options: ["Duke", "Earl", "Viceroy", "Governor"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെക്കൊടുത്തിരിക്കുന്നതിൽ ശരിയായ പദം ഏത്?", options: ["സതീർത്യൻ", "സദീർത്യൻ", "സതീർത്ഥ്യൻ", "സതീർധ്യൻ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "പറയാൻ ആഗ്രഹിക്കുന്നത് എന്നർത്ഥം വരുന്ന പദം ഏത്?", options: ["മീമാംസ", "വിവക്ഷ", "ജിഗീഷ", "ദിദൃക്ഷ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'തിക്തം' എന്ന പദത്തിന്റെ വിപരീത പദം ഏത്?", options: ["പുളിപ്പ്", "മധുരം", "ചവർപ്പ്", "കയ്പ്പ്"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'Apple of the eye' എന്ന ഇംഗ്ലീഷ് പദത്തിന്റെ വിവർത്തനം എന്താണ്?", options: ["ആപ്പിൾകണ്ണുകൾ", "വലിയ കണ്ണുകൾ", "കണ്ണിലുണ്ണി", "കൺകുരു"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെക്കൊടുത്തിരിക്കുന്നവയിൽ 'മീൻ' എന്നർത്ഥം വരുന്ന പദം ഏത്?", options: ["ഝരം", "ഝാട", "ഭാജനം", "ഝഷം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'ഏറ്റുപാടുക' എന്ന അർത്ഥത്തിൽ പ്രയോഗിക്കുന്ന ശൈലി ഏത്?", options: ["ധനാശിപാടുക", "ശിങ്കിടിപാടുക", "ഭരതവാക്യം", "നക്ഷത്രമെണ്ണിക്കുക"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'ചുമ' എന്നർത്ഥം വരുന്ന പദം ഏത്?", options: ["കല്യം", "കലിക", "കല്പകം", "കാസം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "കരി + പുലി ചേർത്തെഴുതുക:", options: ["കരിംപുലി", "കരിപ്പുലി", "കരിമ്പുലി", "കരിപുലി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "പൂജക ബഹുവചനത്തിന് ഉദാഹരണമായ പദം ഏത്?", options: ["അദ്ധ്യാപകന്മാർ", "സ്വാമികൾ", "വേലക്കാർ", "മരങ്ങൾ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'വെയിൽനാളം' എന്ന പദത്തിന്റെ വിപുലീകരിച്ച രൂപം:", options: ["വെയിലിന്റെ നാളം", "വെയിലാലുള്ള നാളം", "വെയിലിലുള്ള നാളം", "വെയിലുകൊണ്ടുള്ള നാളം"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC VFA Mains (036/2023-M, 11-May-2023) Official Final Key",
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
