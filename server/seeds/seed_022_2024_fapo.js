import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2024 (022/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "Female APO / 10th Mains 2024 (022/2024-M) — Official PYQ Mock Test (88 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 255–279, Code A)
// Post: Female Assistant Prison Officer - 10th Level Mains (13-Feb-2024)
// Official Final Answer Key (page 279, Code A). Duration: 75 min (88 general Qs).
// Included Q1–Q80 (general syllabus) + Q87–Q95 (RTI Act & NHRC).
// Excluded: Q22 (printed year typo 1949 instead of 1946), Q81–Q86 (Prisons Act/Dept PIO), Q96–Q100 (Psychology).
const QUESTIONS = [
  // Q1–Q21 (pages 257–260)
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ സൂചിപ്പിക്കുന്ന വ്യക്തിയെ തിരിച്ചറിയുക.\n• 1898-ൽ കൊടുങ്ങല്ലൂരിൽ ജനനം.\n• ഇൻഡ്യൻ നാഷണൽ കോൺഗ്രസ്സിൽ സജീവ പങ്കാളിത്തം.\n• പിൽക്കാലത്ത് സുഭാഷ് ചന്ദ്ര ബോസിന്റെ ഫോർവേഡ് ബ്ലോക്കിൽ ആകൃഷ്ടനായി.\n• ‘അൽ-അമീൻ’ ദിനപത്രത്തിന്റെ സ്ഥാപകനും എഡിറ്ററും.", options: ["അലി മുസ്ലിയാർ", "പട്ടം എ. താണുപിള്ള", "ടി. കെ. മാധവൻ", "മുഹമ്മദ് അബ്ദുറഹ്മാൻ സാഹിബ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "“ഒരു നാൾ നമ്മുടെ വായിൽ പതിക്കാൻ പോകുന്ന ഒരു ചെറി പഴം” എന്ന് ഡൽഹൗസി വിശേഷിപ്പിച്ചത് ഏത് പ്രദേശത്തെ ?", options: ["ഡൽഹി", "അവധ്", "ബംഗാൾ", "മദ്രാസ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിട്ടുള്ളവയിൽ ഇൻഡ്യൻ നാഷണൽ കോൺഗ്രസ്സിന്റെ 1929-ലെ ലാഹോർ സമ്മേളനവുമായി ബന്ധപ്പെട്ട തീരുമാനം(ങ്ങൾ) കണ്ടെത്തുക.\ni) ജവഹർലാൽ നെഹ്റു കോൺഗ്രസ്സിന്റെ പ്രസിഡന്റായി.\nii) പൂർണ സ്വരാജാണ് കോൺഗ്രസ്സിന്റെ ലക്ഷ്യം.\niii) നിസ്സഹകരണ സമരം ആരംഭിക്കുക.\niv) 1930 ജനുവരി 26 സ്വാതന്ത്ര്യ ദിനമായി ആഘോഷിക്കണം.", options: ["(iii) മാത്രം", "(iii) ഉം (iv) ഉം", "(ii) മാത്രം", "(i) ഒഴികെ മറ്റുള്ളവ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1921 താഴെ പറയുന്നവയിൽ ഏത് സംഭവത്തിന്റെ ശതാബ്ദി വർഷമാണ് ?", options: ["വാഗൺ ട്രാജഡി", "ജാലിയൻ വാലാബാഗ്", "ക്ഷേത്ര പ്രവേശന വിളംബരം", "വൈക്കം സത്യാഗ്രഹം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന ജോഡികൾ പരിഗണിക്കുക.\ni) കുടി അരശ് — ഇ. വി. രാമസ്വാമി നായ്ക്കർ\nii) വിവേകവർദ്ധിനി — വീരേശലിംഗം\niii) ഗുലാംഗിരി — ജ്യോതിറാവു ഫുലെ\niv) സമ്പദ് കൗമുദി — ശ്രീനാരായണ ഗുരു\nഇവയിൽ ശരിയായ ജോഡി(കൾ)കണ്ടെത്തുക.", options: ["(i) ഉം (iv) ഉം", "(i) ഉം (ii) ഉം (iii) ഉം", "(ii) ഉം (iii) ഉം (iv) ഉം", "(iii) ഉം (iv) ഉം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിട്ടുള്ളവയെ കാലഗണനാടിസ്ഥാനത്തിൽ ക്രമീകരിക്കുക.\ni) ഫ്രഞ്ച് വിപ്ലവം\nii) ഇംഗ്ലണ്ടിലെ മഹത്തായ വിപ്ലവം\niii) റഷ്യൻ വിപ്ലവം\niv) അമേരിക്കൻ സ്വാതന്ത്ര്യ സമരം", options: ["(i), (iv), (iii), (ii)", "(ii), (i), (iv), (iii)", "(ii), (iv), (i), (iii)", "(iv), (ii), (iii), (i)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വളരെ പ്രസിദ്ധമായ ‘മൂഗ സിൽക്ക്’ ഏത് സംസ്ഥാനവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["രാജസ്ഥാൻ", "ആസാം", "ബീഹാർ", "മഹാരാഷ്ട്ര"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "GPS ഉപയോഗിച്ച് ഒരു സ്ഥലത്തിന്റെ സ്ഥാനം കൃത്യമായി നിർണയിക്കുന്നതിന് ഏറ്റവും കുറഞ്ഞത് എത്ര ഉപഗ്രഹങ്ങളുടെ സിഗ്നൽ ആവശ്യമാണ് ?", options: ["1 ഉപഗ്രഹം", "2 ഉപഗ്രഹം", "3 ഉപഗ്രഹം", "4 ഉപഗ്രഹം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒഡീഷയിലെ കോരാപുട്ട് ജില്ലയിൽ നിന്നുത്ഭവിക്കുന്ന ‘ടെൽനദി’ ഏത് നദിയുടെ പോഷകനദി ആണ് ?", options: ["മഹാനദി", "ലൂണി", "ഗോദാവരി", "കാവേരി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ ‘റാബി വിള’യായി മാത്രം കൃഷി ചെയ്യുന്നതേത് ?", options: ["ചോളം, കടല", "ഗോതമ്പ്, ജോവർ", "നെല്ല്, പരുത്തി", "ബാർലി, പയറുവർഗ്ഗം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ മൺസൂൺ മഴ ആദ്യം ലഭിക്കുന്ന പ്രദേശമേത് ?", options: ["ഹിമാലയം", "പശ്ചിമഘട്ടം", "മേഘാലയ പീഠഭൂമി", "പൂർവഘട്ടം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘തിപായ്മുഖ്’ ഡാം ഏതു രാജ്യങ്ങൾ തമ്മിലുള്ള തർക്കത്തിനു കാരണമാണ് ?", options: ["ഇന്ത്യ-ബംഗ്ലാദേശ്", "ഇന്ത്യ-നേപ്പാൾ", "ഇന്ത്യ-ചൈന", "ഇന്ത്യ-ഭൂട്ടാൻ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ ഇപ്പോഴത്തെ ഗവർണർ ആരാണ് ?", options: ["ശക്തികാന്ത ദാസ്", "ഊർജ്ജിത് പട്ടേൽ", "രഘുറാം രാജൻ", "ഡി. സുബ്ബറാവു"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ നബാർഡുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏതാണ് ?\ni) ബി. ശിവരാമൻ കമ്മിറ്റിയുടെ ശുപാർശ പ്രകാരമാണ് നബാർഡ് രൂപീകരിക്കപ്പെട്ടത്.\nii) കൃഷിക്കും ഗ്രാമവികസനത്തിനുമായുള്ള ഭാരതത്തിലെ ദേശീയ ബാങ്ക് ആണ് നബാർഡ്.\niii) നബാർഡിന്റെ ആസ്ഥാനം മുംബൈ ആണ്.", options: ["(i) & (ii)", "(i) & (iii)", "(ii) & (iii)", "(i), (ii) & (iii)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വരുമാനവും തൊഴിലും ഉറപ്പാക്കി 6429 കുടുംബങ്ങളെ 100 ദിവസത്തിനുള്ളിൽ അതിദാരിദ്ര്യത്തിൽ നിന്നും മോചിപ്പിക്കാൻ കേരള സംസ്ഥാനത്ത് കുടുംബശ്രീ നടപ്പിലാക്കുന്ന പദ്ധതി ഏതാണ് ?", options: ["അതിജീവനം പദ്ധതി", "ഉപജീവനം പദ്ധതി", "ജീവനം പദ്ധതി", "ഉജ്ജീവനം പദ്ധതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗോൾഡൻ റവല്യൂഷൻ (സുവർണ്ണ വിപ്ലവം) ഏതുമായി ബന്ധപ്പെട്ടതാണ് ?", options: ["മുട്ട", "മത്സ്യകൃഷി", "പെട്രോളിയം", "ഹോർട്ടികൾച്ചർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോകത്തിൽ ഏറ്റവും കൂടുതൽ പാൽ ഉല്പാദിപ്പിക്കുന്ന രാജ്യം ഏതാണ് ?", options: ["പാക്കിസ്ഥാൻ", "ചൈന", "ഇന്ത്യ", "ബ്രസീൽ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ പ്ലാനിങ്ങിന്റെ ശില്പി എന്ന് അറിയപ്പെടുന്നത്", options: ["പി. സി. മഹലനോബിസ്", "എം. വിശ്വേശ്വരയ്യ", "കെ. എൻ. രാജ്", "സുഖമോയ് ചക്രവർത്തി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ധനബില്ലിനെ സംബന്ധിച്ചുള്ള ഇന്ത്യൻ ഭരണഘടന അനുച്ഛേദം", options: ["109", "209", "74", "169"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തതിൽ കൺകറന്റ് ലിസ്റ്റിൽ ഉൾപ്പെടുന്നത്\ni) പൊതുജനാരോഗ്യം\nii) മായം ചേർക്കൽ\niii) തൊഴിൽ\niv) വ്യാപാരവും വാണിജ്യവും", options: ["(i) ഉം (ii) ഉം", "(ii) ഉം (iii) ഉം", "(iii)", "(iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നതിൽ തെരഞ്ഞെടുപ്പ് കമ്മീഷന്റെ ചുമതല\ni) സംവരണ മണ്ഡലങ്ങൾ നിശ്ചയിക്കുക.\nii) വോട്ടർ പട്ടിക തയ്യാറാക്കുക.\niii) പഞ്ചായത്ത് തെരഞ്ഞെടുപ്പിന് മേൽനോട്ടം വഹിക്കുക.", options: ["(i) ഉം (ii) ഉം", "(ii)", "(i) ഉം (ii) ഉം (iii) ഉം", "(iii)"], correctOptionIndex: 1 },
  // Q22 skipped (printed typo: 1949 instead of 1946)
  // Q23–Q48 (pages 261–266)
  { subjectCode: "general-knowledge", questionMl: "തദ്ദേശ സ്ഥാപനങ്ങൾക്ക് ഭരണഘടനാപരമായ അംഗീകാരം നൽകണമെന്ന് 1989-ൽ ശുപാർശ ചെയ്തത്.", options: ["അശോക്മേത്ത കമ്മിറ്റി", "ഹനുമന്തറാവു കമ്മിറ്റി", "പി. കെ. തൂംഗൻ കമ്മിറ്റി", "ജസ്റ്റിസ് വെങ്കിടചലയ്യ കമ്മിറ്റി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നതിൽ ഹൈക്കോടതിക്ക് നൽകാൻ കഴിയുന്ന ഉത്തരവ്\ni) ഹേബിയസ് കോർപ്പസ്\nii) ക്വോവാറന്റോ\niii) സെർഷ്യോററി", options: ["(i) ഉം (iii) ഉം", "(ii) ഉം (i) ഉം", "(i) ഉം (ii) ഉം (iii) ഉം", "(i)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തതിൽ നിർദേശക തത്വങ്ങളിൽ ഉൾപ്പെടുന്നത്\ni) രാജ്യത്തിന്റെ പ്രതിരോധം.\nii) അന്തർദേശീയ സമാധാനവും സുരക്ഷിതത്വവും.\niii) ചൂഷണത്തിനെതിരെയുള്ള അവകാശം.\niv) പരിസ്ഥിതി സംരക്ഷണം.", options: ["(iv)", "(i) ഉം (ii) ഉം", "(ii) ഉം (iii) ഉം", "(ii) ഉം (iv) ഉം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സ്വത്തവകാശത്തെ മൗലികാവകാശങ്ങളുടെ പട്ടികയിൽ നിന്ന് ഒഴിവാക്കിയ ഭരണഘടന ഭേദഗതി", options: ["52", "44", "39", "42"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ പാർലിമെന്റ് ജമ്മു-കാശ്മീർ പുനഃസംഘടനാ നിയമം അംഗീകരിച്ചത്", options: ["2019 ആഗസ്റ്റ് 5ന്", "2019 ആഗസ്റ്റ് 15ന്", "2019 സെപ്റ്റംബർ 5ന്", "2018 ആഗസ്റ്റ് 5ന്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ പതിനാലാം പഞ്ചവൽസരപദ്ധതി കാലം", options: ["2019 – 2024", "2022 – 2027", "2023 – 2028", "2024 – 2029"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നതിൽ കേരള സാമൂഹ്യ സുരക്ഷാ മിഷൻ പദ്ധതി അല്ലാത്തത്\ni) താലോലം\nii) സ്നേഹപൂർവ്വം\niii) ശ്രുതി തരംഗം\niv) കുടുംബശ്രീ", options: ["(i) ഉം (iv) ഉം", "(iii)", "(iii) ഉം (iv) ഉം", "(iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന സാമ്പത്തിക കമ്മീഷൻ രൂപംകൊണ്ട ഭരണഘടന അനുച്ഛേദം", options: ["243 (I) ഉം 243 (Y) ഉം", "243 (K) ഉം 243 (L) ഉം", "243 (A) ഉം 243 (B) ഉം", "243 (M) ഉം 243 (N) ഉം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023 ഏപ്രിൽ 1 മുതൽ ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതിയിൽ കേരളത്തിലെ തൊഴിലാളികൾക്ക് ഒരു ദിവസത്തെ കൂലിയിൽ ഉണ്ടായ വർധനവ്", options: ["22 രൂപ", "32 രൂപ", "25 രൂപ", "35 രൂപ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പട്ടിക I (ആരോഗ്യക്ഷേമ പ്രവർത്തനങ്ങൾ), പട്ടിക II (ഗുണഭോക്താക്കൾ) എന്നിവയുമായി പൊരുത്തപ്പെടുന്ന ശരിയായ ഉത്തരം താഴെ നൽകിയിരിക്കുന്ന കോഡുകളിൽ നിന്ന് തെരഞ്ഞെടുക്കുക.\na) മന്ദഹാസം പദ്ധതി — 1) നിരാലംബരായ വിധവകൾ\nb) സമന്വയ പരിപാടി — 2) കുറ്റകൃത്യത്തിൽ നിന്ന് രക്ഷപ്പെട്ടവർ (ഇരകൾ)\nc) അഭയകിരണം പദ്ധതി — 3) ഭിന്നശേഷിയുള്ളവർ\nd) നിരാമയ ആരോഗ്യ ഇൻഷുറൻസ് സ്കീം — 4) ബിപിഎൽ വിഭാഗത്തിലെ മുതിർന്ന പൗരന്മാർ\n(5) ട്രാൻസ്ജെൻഡേഴ്സ്)", options: ["4513", "4512", "5412", "5423"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "അടുത്തിടെ ലോകാരോഗ്യസംഘടന R21/Matrix – M വാക്സിൻ, ഏത് രോഗത്തെ പ്രതിരോധിക്കാനാണ് മുൻകൂർ യോഗ്യതയോട് കൂടെ അംഗീകരിച്ചത് ?", options: ["അഞ്ചാംപനി", "മങ്കിപോക്സ്", "മെനിഞ്ചൈറ്റിസ്", "മലേറിയ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ നൽകിയിരിക്കുന്ന അവകാശവാദവും കാരണവും ശ്രദ്ധാപൂർവ്വം വായിച്ച് ശരിയായ ഓപ്ഷൻ കണ്ടെത്തുക.\nഅവകാശവാദം : ഹൃദയമിടിപ്പ് നിലയ്ക്കുമ്പോൾ അത് ഹൃദയസ്തംഭനം എന്നറിയപ്പെടുന്നു.\nകാരണം : ഹൃദയസ്തംഭനം മൂലം ഹൃദയാഘാതം സംഭവിക്കുന്നു.", options: ["അവകാശവാദവും കാരണവും ശരിയാണ്. കൂടാതെ അവകാശവാദത്തിന്റെ ശരിയായ വിശദീകരണമാണ് കാരണം.", "അവകാശവാദവും കാരണവും ശരിയാണ്. പക്ഷെ അവകാശവാദത്തിന്റെ ശരിയായ വിശദീകരണമല്ല കാരണം.", "വാദം ശരിയാണ്. കാരണം തെറ്റാണ്.", "വാദവും കാരണവും തെറ്റാണ്."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ബെറി-ബെറിയെ സംബന്ധിച്ച ശരിയായ ഓപ്ഷൻ ഏതെന്ന് തിരഞ്ഞെടുക്കുക.\n1) B2-വിറ്റാമിന്റെ അഭാവം മൂലം ഉണ്ടാകുന്ന രോഗം.\n2) തയാമിന്റെ അഭാവം മൂലം ഉണ്ടാകുന്ന രോഗം.\n3) ശിശുക്കളിലും ചെറിയ കുട്ടികളിലുമുള്ള പോഷകാഹാര വൈകല്യം.\n4) ഈ രോഗം കൂടുതലുള്ള രാജ്യങ്ങളിൽ പ്രധാന ഭക്ഷണമായി മിനുക്കിയ അരി ഉൾപ്പെടുത്തുന്നതായി കണ്ടുവരുന്നു.\n5) ന്യൂറൈറ്റിസ്, പക്ഷാഘാതം, പേശീവേദന, മാനസിക തകർച്ച, ഹൃദയസ്തംഭനം എന്നിവയാണ് ലക്ഷണങ്ങൾ.", options: ["2, 4, 5", "1, 2, 4", "1, 2, 5", "2, 3, 4"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023-ലെ ഐക്യരാഷ്ട്രസഭയുടെ കാലാവസ്ഥ വ്യതിയാന സമ്മേളനം (COP – 28) നടന്നത് എവിടെ വെച്ചാണ് ?", options: ["സൗദി അറേബ്യ", "ഖത്തർ", "യു. എ. ഇ.", "ഒമാൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ടി-ലിംഫോസൈറ്റിന്റെ വേർതിരിക്കലിൽ പ്രധാന പങ്ക് വഹിക്കുന്ന ഗ്രന്ഥി ഏത് ?", options: ["തൈറോയ്ഡ് ഗ്ലാൻഡ്", "തൈമസ് ഗ്രന്ഥി", "അഡ്രിനൽ ഗ്രന്ഥി", "ഗൊണാഡുകൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് താപനിലയിൽ സെന്റീഗ്രേഡ് സ്കെയിലിലും ഫാരൻഹീറ്റ് സ്കെയിലിലും തുല്യമായിരിക്കും ?", options: ["40°", "−40°", "37°", "−80°"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഫോട്ടോ ഇലക്ട്രിക് ഇഫക്റ്റിൽ, സെക്കന്റിൽ പുറന്തള്ളപ്പെടുന്ന ഫോട്ടോ ഇലക്ട്രോണുകളുടെ എണ്ണം", options: ["പ്രകാശത്തിന്റെ തരംഗദൈർഘ്യത്തിന് ആനുപാതികമാണ്", "പ്രകാശത്തിന്റെ ആവൃത്തിക്ക് ആനുപാതികമാണ്", "പ്രകാശത്തിന്റെ തീവ്രതയ്ക്ക് ആനുപാതികമാണ്", "പ്രകാശത്തിന്റെ വേഗതയ്ക്ക് ആനുപാതികമാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വൈദ്യുത കാന്തികതരംഗം വായുവിൽ നിന്ന് ഗ്ലാസ്സ് സ്ലാബിലേക്ക് പ്രവേശിക്കുമ്പോൾ താഴെ പറയുന്നവയിൽ ഏതിനാണ് മാറ്റമില്ലാത്തത് ?", options: ["ആവൃത്തി", "തരംഗദൈർഘ്യം", "വേഗത", "വ്യാപ്തി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ചാന്ദ്രയാൻ – 3 യുടെ റോവർ താഴെ പറയുന്നവയിൽ ഏതിന്റെ സാന്നിധ്യം സ്ഥിരീകരിച്ചു ?", options: ["ഓക്സിജൻ", "ഹൈഡ്രജൻ", "സൾഫർ", "A-യും C-യും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "അക്വാറീജിയ ഏതിന്റെ ഒരു മിശ്രിതമാണ് ?", options: ["HCl, H₂SO₄", "HNO₃, H₂SO₄", "HCl, HNO₃", "HNO₃, CH₃COOH"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വാഷിംഗ് സോഡയുടെ രാസസൂത്രവാക്യം ________ ആണ്.", options: ["NaHCO₃", "Na₂CO₃·10H₂O", "Na₂SO₄", "NaOH"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സാന്ദ്രത കുറവായതിനാൽ വിമാനബോഡി നിർമ്മിക്കുവാൻ ഉപയോഗിക്കുന്ന ലോഹം", options: ["ഇരുമ്പ്", "അലുമിനിയം", "വെള്ളി", "ചെമ്പ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദ്രവ്യത്തിന്റെ അറ്റോമിക സിദ്ധാന്തം ആദ്യമായി അവതരിപ്പിച്ചത് ആര് ?", options: ["റൂഥർഫോർഡ്", "ജെ. ജെ. തോംസൺ", "നീൽസ് ബോർ", "ജോൺ ഡാൾട്ടൺ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സമാധാനത്തിനുള്ള നോബൽ സമ്മാനം നേടിയ ആദ്യത്തെ ആഫ്രിക്കൻ വനിത ആരാണ് ?", options: ["ചിമാമൻഡ അഡിച്ചി", "മിറിയം മാകെബ", "വാങ്കേരി മാതെയ്", "എലൈൻ ജോൺസൺ സിർലീഫ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "‘ദ സിറ്റാഡെൽ’ എന്ന നോവലിന്റെ രചയിതാവ് ഒരു ഡോക്ടറാണ്. ആരാണ് ഈ നോവലിന്റെ രചയിതാവ് ?", options: ["ആന്റൺ ചെക്കോവ്", "വില്യം കാർലോസ് വില്യംസ്", "ആർതർ കോനാൻ ഡോയിൽ", "എ. ജെ. ക്രോണിൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ഏതു ജില്ലയിൽ കണ്ടുവരുന്ന നാടോടി കലാരൂപമാണ് ‘അലാമിക്കളി’ ?", options: ["ആലപ്പുഴ", "പത്തനംതിട്ട", "കണ്ണൂർ", "കാസർകോട്"], correctOptionIndex: 3 },
  // Q49–Q80 (pages 267–272)
  { subjectCode: "general-knowledge", questionMl: "“സൂക്ഷിച്ച് നോക്കു\nകവിതയല്ലാത്തെന്തുണ്ട്\nഭൂമിയിൽ”\nഎല്ലാറ്റിലും കവിത ദർശിച്ച ഈ മഹാകവി ആരാണ് ?", options: ["കുമാരനാശാൻ", "പി. കുഞ്ഞിരാമൻ നായർ", "വള്ളത്തോൾ നാരായണ മേനോൻ", "ഉള്ളൂർ എസ്. പരമേശ്വര അയ്യർ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2023-ൽ പുറത്തിറങ്ങിയ ‘ദ കവനന്റ് ഓഫ് വാട്ടർ’ എന്ന നോവൽ എഴുതിയത് ആരാണ് ?", options: ["എബ്രഹാം വർഗ്ഗീസ്", "അനിത ദേശായി", "അമിതാവ് ഘോഷ്", "അരവിന്ദ അഡിഗ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "0.01ന്റെ എത്ര ശതമാനമാണ് 0.001 ?", options: ["1/10", "10", "100", "1/100"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "15 ___ 3 ___ 4 ___ 5 = 25 ഇതിൽ ചേർക്കേണ്ട ശരിയായ ചിഹ്നങ്ങൾ ഏത് ?", options: ["÷, +, ×", "−, +, ×", "−, ×, +", "÷, +, −"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സ്കൂളിലെ ആകെ കുട്ടികളുടെ 55% പെൺകുട്ടികളും ബാക്കി ആൺകുട്ടികളുമാണ്. പെൺകുട്ടികളിൽ 90% കുട്ടികളും, ആൺകുട്ടികളിൽ 80% കുട്ടികളും വാർഷിക പരീക്ഷയ്ക്ക് ജയിച്ചു. ആ സ്കൂളിൽ മൊത്തം 1600 കുട്ടികൾ ഉണ്ടെങ്കിൽ തോറ്റ കുട്ടികൾ എത്ര ശതമാനം ഉണ്ട് ?", options: ["14.5", "9.5", "85.5", "30"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "156 : ? :: 182 : 342", options: ["240", "380", "272", "306"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "അരുണും കണ്ണനും ഒരു നിശ്ചിത സ്ഥലത്തേക്ക് ബൈക്കുകളിൽ യാത്ര പുറപ്പെടുന്നു. അരുൺ മണിക്കൂറിൽ 60 കി. മി. വേഗത്തിലും, കണ്ണൻ മണിക്കൂറിൽ 40 കി. മി. വേഗത്തിലുമാണ് സഞ്ചരിക്കുന്നത്. അരുൺ കണ്ണനേക്കാൾ 3 മണിക്കൂർ മുൻപ് ലക്ഷ്യസ്ഥാനത്തെത്തിയാൽ എത്ര ദൂരമാണ് അവർ സഞ്ചരിച്ചത് ?", options: ["306 km", "300 km", "360 km", "600 km"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു പ്രത്യേക കോഡ് ഭാഷയിൽ ‘TEACHER’ എന്നത് WCDAKCU ആണെങ്കിൽ ‘STUDENT’ എന്ന വാക്കിന്റെ കോഡ് എന്ത് ?", options: ["VRXGCOW", "VRXBHLW", "VWZACIW", "VWRBCLW"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(3^0.25 × 7^0.25 × 16^0.49) / (21^0.25 × 16^0.24) = ?", options: ["2", "1", "4", "0"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "45 സെ. മീ. വശമുള്ള സമചതുരാകൃതിയുള്ള ഒരു ലോഹ തകിടിൽ നിന്നും 9 സെ. മീ. വശമുള്ള എത്ര ചെറിയ സമചതുര തകിടുകൾ ഉണ്ടാക്കാം ?", options: ["5", "36", "54", "25"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിൽ സമയം 12.20 ആകുമ്പോൾ സൂചികൾ തമ്മിലുള്ള കോണളവ് എത്ര ?", options: ["150°", "120°", "130°", "110°"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ വീട്ടിൽ നിന്നും കിഴക്കോട്ട് യാത്ര ആരംഭിച്ചു. പിന്നീട് വലത്തോട്ടും അതിനെ തുടർന്ന് വീണ്ടും വലത്തോട്ടും തിരിഞ്ഞ് യാത്ര തുടർന്നാൽ ഏതു ദിക്കിലേക്കായിരിക്കും അയാൾ ഇപ്പോൾ യാത്ര ചെയ്യുന്നത് ?", options: ["തെക്കോട്ട്", "വടക്കോട്ട്", "പടിഞ്ഞാറോട്ട്", "കിഴക്കോട്ട്"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Let's go for a movie, ______________", options: ["don't we ?", "shall we ?", "do we ?", "shalln't we ?"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "I went to ______________ National Park yesterday.", options: ["a", "an", "the", "none of the above"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Choose the correct meaning for the underlined idiom.\nSiddharth is a straight arrow.", options: ["an honest and trustworthy person", "an evil person", "an anxious person", "an outdated person"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "If you work hard, ______________", options: ["you would succeed", "you will succeed", "you would've succeeded", "you will have succeeded"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "‘Faux pas’ means ______________", options: ["an embarrassing or tactless act or remark in a social situation.", "a particular way or method of doing something.", "a feeling of having already experienced the present situation.", "none of the above"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct spelling.", options: ["bourgoeis", "bourgeois", "buorgeois", "bourgeosis"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "You ______________ obey the rules and regulations.", options: ["may", "can", "need to", "must"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Neither Sam nor Ram ______________ present.", options: ["is", "am", "was", "none of these"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: 'Rahul said, “I live in Chennai”. Change into indirect speech.', options: ["Rahul said that he lived in Chennai.", "Rahul said he lives in Chennai.", "Rahul said that he is living in Chennai.", "Rahul told he lives in Chennai."], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Synonym for the word preposterous.", options: ["Contrary to reason or commonsense, utterly absurd", "a witty statement", "a sensible comment", "none of the above"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "കുലം; കൂലം – ശരിയായ അർത്ഥ ജോഡി ഏത് ?", options: ["വംശം; തീരം", "വംശം; കൂടുതൽ", "തീരം; വംശം", "തീരം; പുഴക്കര"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "‘ജാമാതാവ്’ എന്ന പദത്തിന്റെ അർത്ഥം", options: ["ഭാര്യാമാതാവ്", "മരുമകൾ", "ഭർതൃമാതാവ്", "മരുമകൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ വാക്യമേത് ?", options: ["ഞാൻ എത്ര താമസിച്ചു കിടന്നും കൃത്യമായി ഉണരുകയും ചെയ്യും.", "ഞാൻ എത്ര താമസിച്ചു കിടന്നാലും കൃത്യമായി ഉണരും.", "ഞാൻ എത്ര താമസിച്ചു കിടന്നാലും കൃത്യമായി ഉണരുകയും ചെയ്യും.", "ഞാൻ എത്ര താമസിച്ച് കിടക്കുകയോ കൃത്യമായി ഉണരുകയും ചെയ്യും."], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "എൻ. ഓ. സി. (നോ ഒബ്ജക്ഷൻ സർട്ടിഫിക്കറ്റ്) ഇതിനു തത്തുല്യമായി ഉപയോഗിക്കാവുന്ന പദം", options: ["പരിപത്രം", "നിരാക്ഷേപ പത്രം", "സമ്മതപത്രം", "നിവേദനം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "‘അലംഭാവം’ എന്ന പദത്തിന്റെ അർത്ഥം", options: ["മതിയെന്നുള്ള ഭാവം", "അഹങ്കാരം", "കുറ്റകൃത്യം", "അഹംഭാവം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "‘ആർദ്രം’ എന്ന പദത്തിന്റെ അർത്ഥമെന്ത് ?", options: ["ശീഘ്രം", "മഞ്ഞുകണം", "നനവുള്ള", "ശുഷ്കം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ചുവടെ ചേർത്തിരിക്കുന്നവയിൽ ആദേശ സന്ധിക്ക് ഉദാഹരണമല്ലാത്തതേത് ?", options: ["കണ്ണീർ", "വിണ്ണാർ", "തണ്ണീർ", "വെണ്ണീർ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "‘ഋഷികളെ സംബന്ധിച്ച’ ഇതിന്റെ ഒറ്റപ്പദം", options: ["ആർജ്ജവം", "ഋഷിത്വം", "ആർഷ", "ഋഷഭം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘സർക്കുലർ’ എന്ന പദത്തിനു പകരം പ്രയോഗിക്കാവുന്ന ഭാഷാ പദം ഏത് ?", options: ["നിരാക്ഷേപ പത്രം", "പരിപത്രം", "നിവേദനം", "ഉത്തരവ്"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "‘വൃദ്ധി’ എന്ന പദത്തിന്റെ വിപരീത പദമേത് ?", options: ["മലിനം", "ആവൃത്തി", "അഭിവൃദ്ധി", "ക്ഷയം"], correctOptionIndex: 3 },
  // Q87–Q95 (pages 274–276, RTI Act & NHRC)
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ വിവരാവകാശ നിയമത്തിന്റെ രണ്ടാം പട്ടികയിൽ ഉൾപ്പെടാത്തത് ഏത് ?", options: ["സി. ഐ. എസ്. എഫ്.", "അസ്സാം റൈഫിൾസ്", "സി. ആർ. പി. എഫ്.", "വിജിലൻസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമപ്രകാരം സാധാരണയായുള്ള വിവരാവകാശ അപേക്ഷയ്ക്ക് മേൽ മറുപടി നൽകുന്നതിനുള്ള പരമാവധി സമയം", options: ["രണ്ടു മാസം", "14 ദിവസം", "30 ദിവസം", "6 മാസം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമ പ്രകാരം വിവരം വെളിപ്പെടുത്തലിൽ നിന്നും ഒഴിവാക്കപ്പെട്ടത്", options: ["വിവരം പരസ്യപ്പെടുത്തേണ്ടന്ന കോടതി വിധിയുള്ളവ", "ഒരു സർക്കാർ സ്ഥാപനത്തിലെ ഉദ്യോഗസ്ഥരുടെ വിവരങ്ങൾ", "പൊതു സ്ഥാപനത്തിന്റെ ഉത്തരവാദിത്തവും ചുമതലകളും സംബന്ധിച്ച വിവരങ്ങൾ", "ഉദ്യോഗസ്ഥരുടെ പ്രതിഫല വിവരങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മുഖ്യ വിവരാവകാശ കമ്മീഷണറെയും, വിവരാവകാശ കമ്മീഷണർമാരെയും തെരഞ്ഞെടുക്കുന്നതിനുള്ള ശുപാർശകൾ തയ്യാറാക്കുന്ന കമ്മിറ്റിയിൽ ഉൾപ്പെടാത്തതാര് ?", options: ["വൈസ് പ്രസിഡന്റ്", "പ്രധാനമന്ത്രി", "പ്രധാനമന്ത്രി നാമനിർദേശം ചെയ്യുന്ന ക്യാബിനറ്റ് മന്ത്രി", "ലോക്സഭ പ്രതിപക്ഷ നേതാവ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1993-ലെ ദേശീയ മനുഷ്യാവകാശ നിയമപ്രകാരം ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ അദ്ധ്യക്ഷ പദവി വഹിക്കുന്നതാര് ?", options: ["സുപ്രീം കോടതി മുൻ ചീഫ് ജസ്റ്റിസ്", "സുപ്രീം കോടതി ജഡ്ജ്", "ഏതെങ്കിലും ഹൈക്കോടതിയിലെ ചീഫ് ജസ്റ്റിസ്", "ഹൈക്കോടതി ജഡ്ജ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1993-ലെ ദേശീയ മനുഷ്യാവകാശ നിയമത്തിൽ, ദേശീയ മനുഷ്യാവകാശ കമ്മീഷനെക്കുറിച്ച് നിർവചിക്കുന്ന വകുപ്പ് ഏത് ?", options: ["വകുപ്പ് 2(1) a", "വകുപ്പ് 2(1) c", "വകുപ്പ് 2(1) d", "വകുപ്പ് 2(1) f"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ വാർഷിക, പ്രത്യേക റിപ്പോർട്ടുകൾ ആർക്കാണ് സമർപ്പിക്കുന്നത് ?", options: ["രാഷ്ട്രപതി", "സുപ്രീംകോടതി ചീഫ് ജസ്റ്റിസ്", "കേന്ദ്ര സംസ്ഥാന സർകാരുകൾക്ക്", "പ്രധാനമന്ത്രിക്ക്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോകത്ത് ഏറ്റവും കൂടുതൽ ഭാഷകളിൽ വിവർത്തനം ചെയ്യപ്പെട്ട ഔദ്യോഗിക രേഖയേത് ?", options: ["മാഗ്നാകാർട്ട", "അന്താരാഷ്ട്ര മനുഷ്യാവകാശ പത്രിക", "ഇന്ത്യൻ ഭരണഘടന", "യു. എൻ. ചാർട്ടർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷനിൽ മെമ്പറായി നിയമിക്കപ്പെടുന്ന വ്യക്തിയുടെ അധികാര കാലയളവ്", options: ["മൂന്നു വർഷ കാലയളവ്, പുനർനിയമന യോഗ്യതയുണ്ട്", "മൂന്നു വർഷ കാലയളവ്, പുനർനിയമന യോഗ്യതയില്ല", "അഞ്ച് വർഷ കാലയളവ്, പുനർനിയമന യോഗ്യതയുണ്ട്", "അഞ്ച് വർഷ കാലയളവ്, പുനർനിയമന യോഗ്യതയില്ല"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC Female APO / 10th Mains 2024 (022/2024-M)",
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
