import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC Mains 2021 (100/2021-M Final Key)";
const EXAM_YEAR = 2021;
const MOCK_TEST_TITLE =
  "LDC Mains Ex-Servicemen 2021 (100/2021-M) — Official PYQ Mock Test (100 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 5–21, Code A).
// Post: LD Clerk / Clerk (Ex-Servicemen Only) - NCC / Sainik Welfare (07-Oct-2021).
// Official Final Answer Key (page 21, Code A). Duration: 75 min.
// Zero deleted questions — all 100 official questions included.
const QUESTIONS = [
  // Q1–Q16 (pages 7–8)
  { subjectCode: "general-knowledge", questionMl: "ഭാഷ അടിസ്ഥാനത്തിൽ സംസ്ഥാനങ്ങളെ പുനഃസംഘടിപ്പിക്കുന്നതിനായി രൂപീകരിച്ച സംസ്ഥാന പുനഃസംഘടനാ കമ്മീഷന്റെ അധ്യക്ഷൻ ആരായിരുന്നു ?", options: ["സലിം അലി", "എച്ച്. എൻ. കുൻസ്രു", "ഫസൽ അലി", "കെ. എം. പണിക്കർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും വലിയ ധാതു അധിഷ്ഠിത വ്യവസായം ?", options: ["മാംഗനീസ് വ്യവസായം", "ഇരുമ്പുരുക്ക് വ്യവസായം", "ചെമ്പ് വ്യവസായം", "ബോക്സൈറ്റ് വ്യവസായം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ബ്രിട്ടീഷ് രേഖകളിൽ “കൊട്ട്യോട്ട് രാജ” എന്ന് വിശേഷിപ്പിക്കപ്പെട്ടിരുന്ന ഭരണാധികാരി ?", options: ["വേലുത്തമ്പി ദളവ", "പഴശ്ശിരാജ", "മാർത്താണ്ഡവർമ്മ", "പാലിയത്തച്ചൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ദേശീയ ജലപാത ?", options: ["അലഹബാദ്-ഹാൽഡിയ", "സദിയ-ധുബ്രി", "കാക്കിനട-പുതുച്ചേരി", "കൊല്ലം-കോഴിക്കോട്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സ്വരാജ് പാർട്ടിക്ക് രൂപം നൽകിയവർ ആരെല്ലാം ?", options: ["സി. ആർ. ദാസ്, ജവഹർലാൽ നെഹ്റു", "സി. ആർ. ദാസ്, മോത്തിലാൽ നെഹ്റു", "മോത്തിലാൽ നെഹ്റു, സുഭാഷ് ചന്ദ്രബോസ്", "മോത്തിലാൽ നെഹ്റു, ചന്ദ്രശേഖർ ആസാദ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ മഹാസമുദ്രത്തിന്റെ ആകെ വിസ്തൃതി ?", options: ["165.2 ലക്ഷം ച. കി. മീ.", "73.4 ലക്ഷം ച. കി. മീ.", "82.4 ലക്ഷം ച. കി. മീ.", "14.09 ലക്ഷം ച. കി. മീ."], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അഗ്നിപുത്രി എന്നു വിശേഷിപ്പിക്കുന്ന ഭാരതീയ വനിത ?", options: ["ടെസ്സി തോമസ്", "പി. ടി. ഉഷ", "ഡോ. ജാൻസി ജെയിംസ്", "ജെനി. ജെറോം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിന്റെ ഭാഗമല്ലാത്ത ഭൂപ്രകൃതി വിഭാഗം ?", options: ["മലനാട്", "ഇടനാട്", "മരുപ്രദേശം", "തീരപ്രദേശം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചേരിചേരാ പ്രസ്ഥാനം രൂപവത്ക്കരിക്കുവാൻ തീരുമാനിച്ച സമ്മേളനം ?", options: ["ബെൽ ഗ്രേഡ് സമ്മേളനം", "ബാന്തുങ്ങ് സമ്മേളനം", "വെനസ്വേല സമ്മേളനം", "ലാഹോർ സമ്മേളനം"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "സമീപകാലത്ത് വാമൊഴിയിൽ നിന്നും വരമൊഴിയിലേക്ക് രൂപാന്തരപ്പെട്ട കേരള-കർണാടക ഭാഷ ?", options: ["തുളു", "കൊങ്കിണി", "ബ്യാരി", "കന്നഡ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ടെന്നീസ് കോർട്ട് പ്രതിജ്ഞ ഏത് വിപ്ലവവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["റഷ്യൻ വിപ്ലവം", "ഫ്രഞ്ച് വിപ്ലവം", "ചൈനീസ് വിപ്ലവം", "അമേരിക്കൻ വിപ്ലവം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വടക്കേ അമേരിക്കയിലെ റോക്കി പർവതനിരയുടെ കിഴക്കൻ ചരിവിലൂടെ വീശുന്ന ഉഷ്ണക്കാറ്റ് ?", options: ["ചിനൂക്ക്", "ഫൊൻ", "ലൂ", "ഹെർമാറ്റൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കാർഷിക കാലങ്ങളെ അടിസ്ഥാനമാക്കിയുള്ള വിളകൾ താഴെത്തന്നിരിക്കുന്നു.\n1) ഖാരിഫ് – നെല്ല്\n2) റാബി – പരുത്തി\n3) സൈദ് – പഴവർഗ്ഗങ്ങൾ\nമുകളിൽ തന്നിരിക്കുന്നവയിൽ ശരിയായ ജോഡികൾ ഏതൊക്കെയാണ് ?", options: ["1 മാത്രം", "1, 2 എന്നിവ", "1, 3 എന്നിവ", "2 മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിട്ടുള്ളവയിൽ വാണിജ്യബാങ്കുകളുടെ ധർമ്മങ്ങളിൽ ഉൾപ്പെടുന്നത് ഏത് ?", options: ["നോട്ട് അച്ചടിച്ചിറക്കൽ", "വായ്പ നിയന്ത്രിക്കൽ", "സർക്കാരിന്റെ ബാങ്ക്", "നിക്ഷേപങ്ങൾ സ്വീകരിക്കുക"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിട്ടുള്ളവയിൽ ശരിയായ ജോഡി ഏതൊക്കെയാണ് ?\n1) ഭിലായ് – ഒഡിഷ\n2) റൂർക്കേല – ഛത്തീസ്ഗഡ്\n3) ദുർഗാപൂർ – പശ്ചിമ ബംഗാൾ\n4) ബൊക്കാറോ – ഝാർഖണ്ഡ്", options: ["1, 3 എന്നിവ", "2, 3 എന്നിവ", "3, 4 എന്നിവ", "1, 4 എന്നിവ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകൾ നിരീക്ഷിക്കുക.\n1) ഇന്ത്യയിലെ മുഖ്യതാപോർജ്ജ സ്രോതസ്സാണ് കൽക്കരി.\n2) പ്രധാന വ്യവസായിക ഇന്ധനമാണ് കൽക്കരി.\n3) ബിറ്റുമിനസ് വിഭാഗത്തിൽപ്പെട്ട കൽക്കരിയാണ് ഇന്ത്യയിൽ കൂടുതലായും കാണപ്പെടുന്നത്.\n4) മഹാരാഷ്ട്രയിലെ 'മുംബൈ-ഹൈ' ആണ് ഇന്ത്യയിലെ ഏറ്റവും വലിയ കൽക്കരിപ്പാടം.\nമുകളിൽ തന്നിരിക്കുന്നവയിൽ ശരിയായിട്ടുള്ളത് ഏതൊക്കെയാണ് ?", options: ["1, 2 എന്നിവ", "1, 2, 3 എന്നിവ", "2, 3, 4 എന്നിവ", "2, 4 എന്നിവ"], correctOptionIndex: 1 },
  // Q17–Q36 (pages 9–12)
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിട്ടുള്ള പ്രസ്താവനകളിൽ ഉദാരവൽക്കരണത്തിന്റെ ഫലമായുള്ള മാറ്റത്തിൽ പെടുന്നവ ഏവ ?\n1) വ്യവസായങ്ങൾ തുടങ്ങാനുള്ള നിയന്ത്രണങ്ങൾ ലഘൂകരിച്ചു.\n2) കമ്പോളനിയന്ത്രണങ്ങൾ പിൻവലിച്ചു.\n3) കൂടുതൽ മേഖലകളിൽ വിദേശനിക്ഷേപം അനുവദിച്ചു.\n4) ഇറക്കുമതി ചുങ്കവും നികുതികളും കൂട്ടി.", options: ["1, 2, 4 എന്നിവ", "1, 2, 3 എന്നിവ", "1, 4 എന്നിവ", "2, 4 എന്നിവ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2020 ഏപ്രിൽ 1 ന് നിലവിൽ വന്ന ബാങ്ക് ലയനത്തോടു കൂടി ഇന്ത്യയിലെ ഏറ്റവും വലിയ രണ്ടാമത്തെ പൊതുമേഖല ബാങ്ക് ഏത് ?", options: ["സ്റ്റേറ്റ് ബാങ്ക് ഓഫ് ഇന്ത്യ", "പഞ്ചാബ് നാഷണൽ ബാങ്ക്", "കാനറാ ബാങ്ക്", "യൂണിയൻ ബാങ്ക് ഓഫ് ഇന്ത്യ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "UNDP യുടെ 2020-ലെ റിപ്പോർട്ട് അനുസരിച്ച് മാനവവികസന സൂചികയിൽ ഇന്ത്യയുടെ സ്ഥാനം.", options: ["128", "129", "130", "131"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടന ഉറപ്പു നൽകുന്ന സമത്വത്തിനുള്ള അവകാശം എന്ന മൗലിക അവകാശത്തിൽ ഉൾക്കൊള്ളിച്ചിരിക്കുന്ന ആശയങ്ങളിൽ പെടാത്തത് ഏത് ?\n1) മതഭാഷാ ന്യൂനപക്ഷങ്ങൾക്ക് സ്വന്തം ഇഷ്ടപ്രകാരം വിദ്യാഭ്യാസ സ്ഥാപനങ്ങൾ ആരംഭിക്കുന്നതിനുള്ള അവകാശം.\n2) ജാതി, മതം, ലിംഗം, ജനനസ്ഥലം എന്നിവയുടെ അടിസ്ഥാനത്തിലുള്ള വിവേചനം നിരോധിക്കൽ.\n3) സ്ഥാനപ്പേരുകൾ നിർത്തലാക്കൽ.\n4) പൊതുനിയമനങ്ങളിൽ അവസര സമത്വം ഉറപ്പാക്കൽ.", options: ["ഒന്നും മൂന്നും", "ഒന്ന് മാത്രം", "ഒന്നും രണ്ടും", "ഒന്നും രണ്ടും നാലും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള കൃഷി വകുപ്പിന്റെ സേവനങ്ങൾ ടെക്നോളജിയുടെ സഹായത്തോടെ കർഷകർക്ക് എത്തിക്കാനായി ആവിഷ്ക്കരിച്ച പദ്ധതിയായ ‘AIMS’ ന്റെ പൂർണ്ണരൂപം.", options: ["അഗ്രികൾച്ചർ ഇൻഫ്രാസ്ട്രക്ച്ചർ മാനേജ്മെന്റ് സിസ്റ്റം", "അഗ്രികൾച്ചർ ഇൻഫർമേഷൻ മാനേജ്മെന്റ് സൊല്യൂഷൻ", "അഗ്രികൾച്ചർ ഇൻഫർമേഷൻ മാനേജ്മെന്റ് സിസ്റ്റം", "അഗ്രികൾച്ചർ ഇൻഫ്രാസ്ട്രക്ച്ചർ മാനേജ്മെന്റ് സൊല്യൂഷൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സ്റ്റേറ്റ് ഇലക്ഷൻ കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏവ ?\n1) 1993 ഡിസംബർ 3-ാം തിയ്യതി നിലവിൽ വന്നു.\n2) ഇന്ത്യൻ ഭരണഘടനയുടെ ആർട്ടിക്കിൾ 243 കെ പ്രകാരമാണ് സ്റ്റേറ്റ് ഇലക്ഷൻ കമ്മീഷൻ സ്ഥാപിതമായത്.\n3) പഞ്ചായത്ത്, മുനിസിപ്പാലിറ്റി, കോർപ്പറേഷൻ തെരഞ്ഞെടുപ്പുകൾ നടത്തുക എന്നതാണ് കമ്മീഷന്റെ പ്രധാന ചുമതല.\n4) പഞ്ചായത്ത്, നിയമസഭാ മണ്ഡലം, കോർപ്പറേഷൻ, മുനിസിപ്പാലിറ്റി എന്നിവയുടെ അതിർത്തി നിർണ്ണയം സ്റ്റേറ്റ് ഇലക്ഷൻ കമ്മീഷന്റെ ചുമതലയാണ്.", options: ["ഒന്നും രണ്ടും", "ഒന്നും മൂന്നും", "മൂന്നും നാലും", "ഒന്നും രണ്ടും മൂന്നും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള ദുരന്ത നിവാരണ അതോറിറ്റിയുമായി ബന്ധപ്പെട്ട് തെറ്റായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\n1) 2005 ലെ ദുരന്ത നിവാരണ നിയമപ്രകാരം സ്ഥാപിച്ചു.\n2) ‘സുരക്ഷായനം’ എന്നതാണ് ആപ്തവാക്യം.\n3) ദുരന്ത നിവാരണ അതോറിറ്റിയുടെ ചെയർമാൻ മുഖ്യമന്ത്രിയാണ്.\n4) 2008 മെയ് നാലിന് ആണ് കേരളത്തിലെ ആദ്യത്തെ ദുരന്ത നിവാരണ അതോറിറ്റി നിലവിൽ വന്നത്.", options: ["നാല് മാത്രം", "മൂന്ന് മാത്രം", "ഒന്നും നാലും", "രണ്ടും നാലും"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സാമൂഹ്യനീതി വകുപ്പിന്റെ കീഴിലുള്ള ‘മന്ദഹാസം പദ്ധതി’ എന്തുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["ഭിന്നശേഷിക്കാരായ അമ്മമാർക്ക് പ്രസവാനന്തരം കുഞ്ഞിനെ പരിപാലിക്കുന്നതിനും അടിസ്ഥാന സൗകര്യങ്ങൾ ഒരുക്കുന്നതിനുമായി പ്രതിമാസം 2,000 രൂപ ധനസഹായം നൽകുന്ന പദ്ധതി.", "അന്യസംസ്ഥാനക്കാരായ താമസക്കാരെ സ്വന്തം സംസ്ഥാനത്തേക്ക് എത്തിക്കുന്നതിന് ആവിഷ്കരിച്ച പദ്ധതി.", "മാനസിക വെല്ലുവിളി നേരിടുന്ന മുതിർന്നവരെ പുനരധിവസിപ്പിക്കുന്നതിനും പരിപാലിക്കുന്നതിനും ഈ മേഖലയിൽ പ്രവർത്തിക്കുന്ന എൻ. ജി. ഒ. കൾക്ക് ഗ്രാന്റ് അനുവദിക്കുന്ന പദ്ധതി.", "കൃത്രിമ ദന്തങ്ങളുടെ പൂർണ്ണസെറ്റ് സൗജന്യമായി വെച്ചു കൊടുക്കുന്ന പദ്ധതി."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ നെൽവയൽ തണ്ണീർത്തട സംരക്ഷണ നിയമം നിലവിൽ വന്നത് ?", options: ["2008 ആഗസ്റ്റ് 11", "2011 ആഗസ്റ്റ് 11", "2018 ആഗസ്റ്റ് 15", "2011 ആഗസ്റ്റ് 15"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ നിലവിലെ തൊഴിൽ വകുപ്പ് മന്ത്രി ആര് ?", options: ["ശ്രീ. വി. എൻ. വാസവൻ", "ശ്രീ. എം. വി. ഗോവിന്ദൻ മാസ്റ്റർ", "ശ്രീ. വി. ശിവൻകുട്ടി", "ശ്രീ. സജി ചെറിയാൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "15-ാം കേരള നിയമസഭയിലെ വനിത എം. എൽ. എ. മാർ എത്ര ?", options: ["10", "11", "15", "13"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനപ്രകാരം മൗലിക കർത്തവ്യങ്ങളുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏവ ?\n1) 1976 -ലെ 42-ാം ഭരണഘടനാ ഭേദഗതിപ്രകാരം കൂട്ടിച്ചേർത്തു.\n2) 1977 ജനുവരി മൂന്ന് മുതൽ പ്രാബല്യം.\n3) ഭരണഘടനയുടെ 4 എ ഭാഗത്ത് പ്രതിപാദിക്കുന്നു.\n4) നിലവിൽ 10 മൗലിക കർത്തവ്യങ്ങളാണ് ഉള്ളത്.", options: ["ഒന്ന് മാത്രം", "ഒന്നും മൂന്നും", "ഒന്നും രണ്ടും മൂന്നും", "ഒന്നും മൂന്നും നാലും"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ രാഷ്ട്രപതിയെ തെരഞ്ഞെടുക്കുന്നതിനുള്ള യോഗ്യതകൾ വിവരിക്കുന്ന ഭരണഘടനാ ആർട്ടിക്കിൾ ഏത് ?", options: ["58", "57", "56", "55"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ദാദ്ര നാഗർഹവേലി, ദാമൻ ദിയു എന്നീ കേന്ദ്ര ഭരണപ്രദേശങ്ങളുടെ നിലവിലെ അഡ്മിനിസ്ട്രേറ്റർ ആരാണ് ?", options: ["അനിൽ ബൈജാൽ", "D.K. ജോഷി", "പ്രഫുൽ പട്ടേൽ", "രാധാകൃഷ്ണ മാതുർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ തിരഞ്ഞെടുപ്പ് കമ്മീഷനുമായി ബന്ധപ്പെട്ട് തെറ്റായ പ്രസ്താവന ഏവ ?\n1) ഇന്ത്യൻ തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ ഇപ്പോൾ മൂന്ന് പേർ അടങ്ങുന്ന സമിതിയാണ്.\n2) രാഷ്ട്രപതിയാണ് തിരഞ്ഞെടുപ്പ് കമ്മീഷനെ നിയമിക്കുന്നത്.\n3) തിരഞ്ഞെടുപ്പ് നടത്താൻ വിപുലമായ ഉദ്യോഗസ്ഥവൃന്ദം തിരഞ്ഞെടുപ്പ് കമ്മീഷനുണ്ട്.\n4) രാഷ്ട്രപതി, ഉപരാഷ്ട്രപതി, രാജ്യസഭ, ലോക്സഭ, സംസ്ഥാന നിയമസഭ തിരഞ്ഞെടുപ്പുകൾ നടത്തുന്നത് ഇന്ത്യൻ തെരഞ്ഞെടുപ്പ് കമ്മീഷനാണ്.", options: ["ഒന്നും രണ്ടും നാലും", "മൂന്ന് മാത്രം", "മൂന്നും നാലും", "ഒന്നും രണ്ടും മൂന്നും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പ്രധാനമന്ത്രിയുൾപ്പെടെ കേന്ദ്രമന്ത്രി സഭയുടെ ആകെ അംഗങ്ങളുടെ എണ്ണം ലോക്സഭാ മെമ്പർമാരുടെ 15% ആയി നിജപ്പെടുത്തിയ ഭരണഘടനാഭേദഗതി ഏത് ?", options: ["42-ാം ഭരണഘടനാ ഭേദഗതി", "91-ാം ഭരണഘടനാ ഭേദഗതി", "44-ാം ഭരണഘടനാ ഭേദഗതി", "101-ാം ഭരണഘടനാ ഭേദഗതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സ്റ്റേറ്റ്, യൂണിയൻ, കൺകറന്റ് ലിസ്റ്റുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏത് ?", options: ["സ്റ്റേറ്റ് ലിസ്റ്റ് 97 വിഷയങ്ങൾ, യൂണിയൻ ലിസ്റ്റ് 66 വിഷയങ്ങൾ, കൺകറന്റ് ലിസ്റ്റ് 47 വിഷയങ്ങൾ.", "സ്റ്റേറ്റ് ലിസ്റ്റ് 47 വിഷയങ്ങൾ, യൂണിയൻ ലിസ്റ്റ് 66 വിഷയങ്ങൾ, കൺകറന്റ് ലിസ്റ്റ് 97 വിഷയങ്ങൾ.", "സ്റ്റേറ്റ് ലിസ്റ്റ് 66 വിഷയങ്ങൾ, യൂണിയൻ ലിസ്റ്റ് 47 വിഷയങ്ങൾ, കൺകറന്റ് ലിസ്റ്റ് 97 വിഷയങ്ങൾ.", "സ്റ്റേറ്റ് ലിസ്റ്റ് 66 വിഷയങ്ങൾ, യൂണിയൻ ലിസ്റ്റ് 97 വിഷയങ്ങൾ, കൺകറന്റ് ലിസ്റ്റ് 47 വിഷയങ്ങൾ."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ബി ലിംഫോസൈറ്റുകളെ സംബന്ധിച്ച താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ തെറ്റായവ തെരഞ്ഞെടുക്കുക.\n1) വൈറസ് ബാധിച്ച കോശങ്ങളെ നശിപ്പിക്കുന്നു.\n2) ബാക്ടീരിയയെ നശിപ്പിക്കുന്നു.\n3) ആന്റിജനുകളുടെ വിഷാംശത്തെ നിർവ്വീര്യമാക്കുന്നു.\n4) കാൻസർ കോശങ്ങളെ നശിപ്പിക്കുന്നു.", options: ["ഒന്നും രണ്ടും തെറ്റ്", "രണ്ടും മൂന്നും തെറ്റ്", "മൂന്നും നാലും തെറ്റ്", "ഒന്നും നാലും തെറ്റ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സർക്കാരിന്റെ രോഗപ്രതിരോധവൽക്കരണ പ്രക്രിയയിൽ ജീവകം A ഉൾപ്പെടുത്തിയതിന്റെ ഉദ്ദേശ്യങ്ങൾ ഏവ ?\n1) കോർണിയ വരൾച്ച തടയുന്നതിന്\n2) തിമിരബാധ തടയുന്നതിന്\n3) ഗ്ലോക്കോമ തടയുന്നതിന്\n4) നിശാന്ധത തടയുന്നതിന്", options: ["ഒന്നും നാലും", "രണ്ടും നാലും", "മൂന്നും നാലും", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പ്രമുഖ പ്രകൃതി ശാസ്ത്രജ്ഞനായ ജോൺ റേയുടെ സംഭാവനകളിൽ ശരിയായവ ഏതെല്ലാം ?\n1) സസ്യങ്ങളെ ഏക വർഷികൾ, ദ്വിവർഷികൾ, ബഹുവർഷികൾ എന്ന് തരം തിരിച്ചു.\n2) സ്പീഷീസ് എന്ന പദം ആദ്യമായി ഉപയോഗിച്ചു.\n3) 18000-ത്തിലധികം സസ്യങ്ങളെ ഉൾക്കൊള്ളിച്ച് ഹിസ്റ്റോറിയ പ്ലാന്റേറം എന്ന പുസ്തകം പുറത്തിറക്കി.\n4) ജീവികളെ ചുവന്ന രക്തമുള്ളവ അല്ലാത്തവ എന്നിങ്ങനെ തരംതിരിച്ചു.", options: ["ഒന്നും മൂന്നും ശരിയാണ്", "രണ്ടും മൂന്നും ശരിയാണ്", "മൂന്നും നാലും ശരിയാണ്", "രണ്ടും നാലും ശരിയാണ്"], correctOptionIndex: 1 },
  // Q37–Q70 (pages 13–16)
  { subjectCode: "general-knowledge", questionMl: "ചിക്കൻ പോക്സ് (chicken pox) പകർത്തുന്ന സൂക്ഷ്മണു ജീവി ഏത് ?", options: ["വാരിയോള വൈറസ് (Variola)", "വാരിസെല്ല വൈറസ് (Varicella)", "റുബിയോള വൈറസ് (Rubeola)", "റുബെല്ല വൈറസ് (Rubella)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന അസുഖങ്ങളിൽ “സൂനോട്ടിക് (Zoonotic)” വിഭാഗത്തിൽപ്പെടുന്ന അസുഖമേത് ?", options: ["വില്ലൻചുമ", "പോളിയോ", "എലിപ്പനി", "മലമ്പനി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരാശരി ബ്ലഡ് പ്രഷർ (Normal Blood Pressure) എത്രയാണ് ?", options: ["120/80 mm of Hg", "140/80 mm of Hg", "120/100 mm of Hg", "140/90 mm of Hg"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ആരോഗ്യദൗത്യം (National Health Mission) ആരംഭിച്ചത് ?", options: ["2015", "2014", "2013", "2018"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "‘ക്രഷിങ്ങ് ദി കർവ്’ (Crushing the Curve) താഴെ പറയുന്നവയിൽ ഏത് അസുഖവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["സിക്ക വൈറസ്", "നിപ്പ വൈറസ്", "ഇബോള വൈറസ്", "കോറോണ വൈറസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വീർപ്പിച്ച ഒരു ബലൂൺ വെള്ളത്തിന് അടിയിലേക്ക് താഴ്ത്തുമ്പോൾ അതിന്റെ വലുപ്പം കുറയുന്നു. ഇത് താഴെ തന്നിരിക്കുന്ന ഏത് നിയമവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["ചാൾസ് നിയമം", "ബോയിൽ നിയമം", "പാസ്ക്കൽ നിയമം", "അവോഗാഡ്രോ നിയമം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ലോഹങ്ങളുടെ സവിശേഷത അല്ലാത്തത് ഏത് ?\n1) ലോഹങ്ങൾക്ക് ഇലക്ട്രോനെഗറ്റിവിറ്റി കൂടുതൽ ആണ്.\n2) രാസപ്രവർത്തനത്തിൽ പങ്കെടുക്കുമ്പോൾ ലോഹങ്ങൾ ഇലക്ട്രോണുകളെ വിട്ടുകൊടുക്കുന്നു.\n3) ലോഹങ്ങളുടെ അയോണീകരണ ഊർജ്ജം കുറവാണ്.", options: ["1 മാത്രം", "3 മാത്രം", "2 ഉം 3 ഉം", "2 മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "യഥാർത്ഥ ലായനിയുമായി ബന്ധപ്പെട്ട പ്രസ്താവന തിരഞ്ഞെടുക്കുക.", options: ["തീവ്രമായ പ്രകാശം കടത്തി വിടുമ്പോൾ പ്രകാശപാത കാണാൻ കഴിയുന്നു.", "ഫിൽറ്റർ പേപ്പർ ഉപയോഗിച്ച് കണികകളെ അരിച്ചു മാറ്റാൻ കഴിയില്ല.", "അനക്കാതെ വയ്ക്കുമ്പോൾ കണികകൾ അടിയുന്നു.", "ഫിൽറ്റർ പേപ്പർ ഉപയോഗിച്ച് കണികകളെ അരിച്ചു മാറ്റാൻ കഴിയും."], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദ്രവ്യത്തിന്റെ ഒമ്പതാമത്തെ അവസ്ഥ ഏത് ?", options: ["ക്വാർക്ക്-ഗ്ലുവോ പ്ലാസ്മ", "റൈഡ്ബെർഗ്", "ജാൻ-ടെല്ലർ മെറ്റൽ", "ബോസ്-ഐൻസ്റ്റീൻ കണ്ടൻസേറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ലോകത്തിലെ മൂന്നാമത്തെ വലിയ വജ്രം ഖനനം ചെയ്തെടുത്തത് എവിടെ നിന്നാണ് ?", options: ["കിംബർലി", "സൈബീരിയ", "പ്രിട്ടോറിയ", "ബോട്സ്വാന"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു കോൺകേവ് ദർപ്പണത്തിന്റെ പോളിൽ നിന്നും മുഖ്യഫോക്കസിലേക്കുള്ള ദൂരം 12 cm ആണെങ്കിൽ അതിന്റെ വക്രതാആരം എത്ര ?", options: ["6 cm", "12 cm", "24 cm", "36 cm"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വസ്തുവിനെ ഭൂമിയുടെ ധ്രുവപ്രദേശത്തു നിന്നും ഭൂമധ്യരേഖാ പ്രദേശത്തേക്ക് കൊണ്ടു പോകുമ്പോൾ അതിന്റെ പിണ്ഡവും ഭാരവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക.", options: ["പിണ്ഡവും ഭാരവും കുറയുന്നു", "പിണ്ഡം മാറുന്നില്ല, ഭാരം കുറയുന്നു", "പിണ്ഡവും ഭാരവും കൂടുന്നു", "പിണ്ഡം മാറുന്നില്ല, ഭാരം കൂടുന്നു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പ്രസ്താവന (S) – ചലിക്കുന്ന യന്ത്രഭാഗങ്ങളുടെ സമ്പർക്കത്തിൽ വരുന്ന പ്രതലങ്ങൾക്കിടയ്ക്ക് ഘർഷണം കുറയ്ക്കുന്നതിനു വേണ്ടി ബെയറിങ്ങുകൾ ഉപയോഗിക്കുന്നു.\nകാരണം (R) – ഉരുളൽ ഘർഷണം നിരങ്ങൽ ഘർഷണത്തേക്കാൾ കുറവാണ്.", options: ["S ഉം R ഉം ശരിയാണ്, S ന് ഉള്ള ശരിയായ വിശദീകരണമാണ് R", "S ഉം R ഉം ശരിയാണ്, S ന് ഉള്ള ശരിയായ വിശദീകരണമല്ല R", "S ശരിയാണ്, R തെറ്റാണ്", "S തെറ്റാണ്, R ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "മനുഷ്യനെ ബഹിരാകാശത്ത് എത്തിക്കാനുള്ള ഇന്ത്യയുടെ ദൗത്യം ഏത് ?", options: ["മംഗൾയാൻ", "ചന്ദ്രയാൻ", "ആദിത്യ എൻ 1", "ഗഗൻയാൻ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ ഭൂമനിരീക്ഷണ ഉപഗ്രഹമായ ഇ. ഒ. എസ് 3 വിക്ഷേപിക്കാൻ ഉപയോഗിച്ച വിക്ഷേപണവാഹനം ഏത് ?", options: ["GSLV-F10", "GSLV-F09", "GSLV-F11", "GSLV-F08"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "‘ഗദ്ദിക’ എന്ന പ്രശസ്ത ആദിവാസികലയെ പരിപോഷിപ്പിക്കുന്നതിൽ മുഖ്യ പങ്ക് വഹിച്ച വ്യക്തി ആര് ?", options: ["ഊരാളി", "കെ. കുമാരൻ", "പി. കെ. കറുപ്പൻ", "പി. കെ. കാളൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തവയിൽ ഏത് സിനിമയാണ് ജി. അരവിന്ദൻ സംവിധാനം ചെയ്യാത്തത് ?", options: ["ഉത്തരായനം", "എലിപ്പത്തായം", "കാഞ്ചന സീത", "തമ്പ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1990-ൽ വിംബിൾഡൺ ജൂനിയർ ചാമ്പ്യനായ ഇന്ത്യൻ ടെന്നീസ് കളിക്കാരൻ.", options: ["രമേശ് കൃഷ്ണൻ", "മഹേഷ് ഭൂപതി", "രാമനാഥൻ കൃഷ്ണൻ", "ലിയാൻഡർ പേസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തവയിൽ ഏത് കൃതിയാണ് വൈക്കം മുഹമ്മദ് ബഷീറിന്റെ ചെറുകഥ കളിൽ ഉൾപ്പെടാത്തത് ?", options: ["വിഡ്ഢികളുടെ സ്വർഗ്ഗം", "ഭൂമിയുടെ അവകാശികൾ", "ഏകാന്ത പഥികൻ", "ഓർമ്മക്കുറിപ്പ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "1998-ലെ ഏറ്റവും മികച്ച നടനുള്ള ദേശീയ അവാർഡ് മമ്മൂട്ടിക്കൊപ്പം പങ്കിട്ട സിനിമാ നടൻ ആര് ?", options: ["മിഥുൻ ചക്രവർത്തി", "അജയ് ദേവഗൺ", "കമലഹാസൻ", "റിഷി സെൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2018-ലെ കോമൺവെൽത്ത് ഗെയിംസിൽ മെഡൽ നിലയിൽ ഇന്ത്യയുടെ സ്ഥാനം എത്രയായിരുന്നു ?", options: ["നാല്", "മൂന്ന്", "അഞ്ച്", "ആറ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2020-ഒളിമ്പിക്സ് ഫുട്ബോൾ സ്വർണ്ണം നേടിയ ബ്രസീലിന് വേണ്ടി ഗോൾ നേടിയ കളിക്കാരൻ ആര് ?", options: ["നെയ്‌മർ", "ഒയർസബാൾ", "ആൽവസ്", "മാൽക്കം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന നെറ്റ്‌വർക്ക് ഉപകരണങ്ങളിൽ പ്രോട്ടോക്കോൾ പരിവർത്തനത്തിന് കഴിവുള്ളത് ആർക്ക് ?", options: ["റിപ്പീറ്റർ", "ബ്രിഡ്ജ്", "റൂട്ടർ", "ഗേറ്റ്‌വേ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒറിജിനൽ വെബ്സൈറ്റ് ആണെന്ന് തോന്നിപ്പിച്ചു കൊണ്ട് വ്യാജ വെബ്സൈറ്റ് ഉപയോഗിച്ച് യൂസർനെയിം, പാസ്‌വേഡ് എന്നിവ മോഷ്ടിക്കുന്ന രീതി ?", options: ["ഹാക്കിംഗ്", "ഫിഷിങ്ങ്", "സ്പാം", "പ്ലേജിയറിസം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ കമ്പ്യൂട്ടറിലെ പ്രോസ്സസ്സറിനോട് ഏറ്റവും അടുത്ത് സ്ഥിതി ചെയ്യുന്ന മെമ്മറി ഏത് ?", options: ["ക്യാഷ് മെമ്മറി", "RAM", "DVD", "ഹാർഡ്ഡിസ്ക്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "കേന്ദ്ര ഇലക്ട്രോണിക്സ് ഐ.ടി. മന്ത്രാലയത്തിന്റെ ഡിജിറ്റൽ ഇന്ത്യ ഇനിഷ്യേറ്റീവിന് കീഴിൽ 2020 ൽ നടത്തിയ വീഡിയോ കോൺഫറൻസിംഗ് സൊല്യൂഷൻ ഡവലപ്മെന്റ് ചലഞ്ചിലെ വിജയിയായ കമ്പനി ?", options: ["ടെക്ജെൻഷ്യ", "ടെക് മഹീന്ദ്ര", "ഐബി എസ്", "സൂം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഓപ്പൺ സോഴ്സ് സോഫ്റ്റ്‌വെയർ പ്രോത്സാഹിപ്പിക്കുന്നതിന്റെ ഭാഗമായി C-DAC വികസിപ്പിച്ചെടുത്ത GNU/Linux സോഫ്റ്റ്‌വെയർ.", options: ["ഉബണ്ടു", "BOSS", "എഡ്യുബണ്ടു", "ഫെഡോറ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ വിവരാവകാശ നിയമപ്രകാരം പൗരന് ലഭിക്കാവുന്ന വിവരവുമായി ബന്ധപ്പെട്ട ശരി ഉത്തരം ഏതാണ് ?", options: ["ആഗ്രഹിക്കുന്ന ഏതൊരു വിവരവും ലഭ്യമാകുന്നതാണ്.", "പൊതു അധികാര സ്ഥാപനങ്ങളുടെ പക്കലുള്ള എല്ലാ വിവരങ്ങളും ലഭ്യമാകുന്നതാണ്.", "വകുപ്പ് 8, 9 എന്നിവയിൽ പറഞ്ഞിട്ടുള്ളതൊഴികെ പൊതു അധികാര സ്ഥാപനങ്ങളുടെ പക്കലുള്ള വിവരങ്ങൾ ലഭ്യമാകുന്നതാണ്.", "ഭരണഘടനാ സ്ഥാപനങ്ങളുടെ വിവരങ്ങൾ മാത്രം ലഭ്യമാകുന്നതാണ്."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2019-ലെ ഉപഭോക്തൃ സംരക്ഷണ നിയമത്തിന് കീഴിൽ അന്വേഷണത്തിനുള്ള അധികാരങ്ങൾ നല്കപ്പെട്ടിട്ടുള്ളത് ആർക്കാണ് ?", options: ["ഡയറക്ടർ ജനറൽ", "ജില്ലാ കളക്ടർ", "പോലീസ് ഓഫീസർ", "ഡയറക്ടർ ജനറലിനും ജില്ലാ കളക്ടർക്കും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഏതു നിയമത്തിലാണ് “സാമൂഹിക ബഹിഷ്കരണം” എന്ന പദം ഉപയോഗിച്ചിരിക്കുന്നത് ?", options: ["ഇന്ത്യൻ ഭരണഘടന, 1950", "പട്ടികജാതി, പട്ടികവർഗ്ഗ (അതിക്രമങ്ങൾ തടയൽ) നിയമം, 1989", "സിവിൽ അവകാശ സംരക്ഷണ നിയമം, 1955", "പട്ടിക വർഗ്ഗക്കാരും മറ്റ് പാരമ്പര്യ വനവാസികളും (വനാവകാശങ്ങൾ) നിയമം, 2006"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ ഗാർഹിക പീഡനത്തിൽ നിന്നുള്ള സ്ത്രീസംരക്ഷണ നിയമത്തിന്റെ വ്യവസ്ഥകളുമായി ബന്ധപ്പെട്ട് തെറ്റായ ഉത്തരം ഏതാണ് ?", options: ["നിയമപരമായി വിവാഹിതനായ ഭർത്താവിനെതിരെ മാത്രമേ പരിഹാരങ്ങൾ അവകാശപ്പെടാനാകുകയുള്ളൂ", "മജിസ്ട്രേറ്റിനു നടപടികൾ രഹസ്യമായി നടത്താവുന്നതാണ്", "ഉത്തരവിന്റെ പകർപ്പുകൾ കോടതി സൗജന്യമായി നൽകണം", "മജിസ്ട്രേറ്റിനു നഷ്ടപരിഹാര ഉത്തരവുകൾ പുറപ്പെടുവിക്കാവുന്നതാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2012-ലെ ലൈംഗികാതിക്രമങ്ങളിൽ നിന്ന് കുട്ടികൾക്കുള്ള സംരക്ഷണ നിയമത്തിന്റെ സംരക്ഷണം ലഭിക്കുന്ന കുട്ടിയുടെ പ്രായപരിധി.", options: ["18 വയസ്സിൽ താഴെ", "16 വയസ്സിൽ താഴെ", "21 വയസ്സിൽ താഴെ", "14 വയസ്സിൽ താഴെ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ മുഖ്യ വിവരാവകാശകമ്മീഷണർ ആരാണ് ?", options: ["ബിമൽ ജുൽക", "അരുൺ കുമാർ മിശ്ര", "സുധീർ ഭാർഗവ", "യശ്‌വർധൻകുമാർ സിൻഹ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ പിന്നോക്കവിഭാഗ കമ്മീഷന് ഭരണഘടനാ പദവി നൽകിയതു ഏതു ഭേദഗതിയിലൂടെയാണ് ?", options: ["103-ാം ഭേദഗതി നിയമം, 2019", "102-ാം ഭേദഗതി നിയമം, 2018", "101-ാം ഭേദഗതി നിയമം, 2016", "104-ാം ഭേദഗതി നിയമം, 2020"], correctOptionIndex: 1 },
  // Q71–Q100 (pages 17–19)
  { subjectCode: "arithmetic-mental-ability", questionMl: "വർഷത്തിൽ കൂട്ടുപലിശ കണക്കാക്കുന്ന ഒരു ബാങ്കിൽ ഒരാൾ 2,000 രൂപ നിക്ഷേപിച്ചു. രണ്ട് വർഷം കഴിഞ്ഞപ്പോൾ തുക 2205 ആയി എങ്കിൽ പലിശ നിരക്ക് എത്ര ?", options: ["8%", "2%", "5%", "7%"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സമചതുരത്തിന്റെ വികർണ്ണം 12 സെ. മീ. ആകുന്നു. അതിന്റെ പരപ്പളവ് (വിസ്തീർണ്ണം) എത്ര ?", options: ["32", "36", "58", "72"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു പരീക്ഷയ്ക്ക് ഹാജരായവരിൽ 49.3% കുട്ടികൾ വിജയിച്ചു. ജയിച്ചവരുടെ എണ്ണം 23128 ആയാൽ ഏകദേശം എത്ര കുട്ടികൾ പരീക്ഷ എഴുതി ?", options: ["46913", "45913", "47913", "46000"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "150 മീറ്റർ നീളമുള്ള ഒരു ട്രെയിൻ 2 കി.മീ./മണിക്കൂർ വേഗതയിൽ സഞ്ചരിയ്ക്കുന്ന ഒരാളെ കടന്നുപോകുവാൻ 10 സെക്കന്റ് എടുത്തു. എങ്കിൽ ട്രെയിനിന്റെ വേഗത എന്ത് ?", options: ["52 കി.മീ./മണിക്കൂർ", "56 കി.മീ./മണിക്കൂർ", "84 കി.മീ./മണിക്കൂർ", "53 കി.മീ./മണിക്കൂർ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ടാങ്ക് അതിന്റെ 3/4 ഭാഗം വെള്ളം നിറച്ചിരിയ്ക്കുന്നു. 5 ലിറ്റർ വെള്ളം കൂടി ഒഴിച്ചാൽ അതിന്റെ 4/5 ഭാഗം നിറയുമെങ്കിൽ ടാങ്കിന്റെ യഥാർത്ഥ ശേഷി എത്ര ?", options: ["100 ലിറ്റർ", "120 ലിറ്റർ", "50 ലിറ്റർ", "110 ലിറ്റർ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "പേനയെ പെൻസിൽ എന്നും പെൻസിലിനെ ചോക്ക് എന്നും ചോക്കിനെ സ്ലേറ്റ് എന്നും സ്ലേറ്റിനെ പേപ്പർ എന്നും എഴുതിയാൽ നിങ്ങൾ ഏറ്റവും കൂടുതൽ എഴുതാൻ ഉപയോഗിയ്ക്കുന്നത്.", options: ["പേന", "പെൻസിൽ", "ചോക്ക്", "സ്ലേറ്റ്"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "0, 7, 26, 65, 124, 215, ?", options: ["305", "295", "342", "323"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A, B, C, D, E, F എന്നീ 6 പേർ പരസ്പരം അഭിമുഖമായി വട്ടത്തിൽ ഇരിയ്ക്കുന്നു. F എന്നയാൾ B യുടെ ഇടത്ത് നിന്ന് മൂന്നാമതാണ്. A എന്നയാൾ C യുടെ ഇടത്ത് നിന്ന് നാലാമതാണ്. D എന്നയാൾ C യ്ക്കും F നും ഇടയിലാണ്. E എന്നയാൾ A യ്ക്കും F നും ഇടയിലാണ് എങ്കിൽ E യുടെ എതിർവശം ഇരിയ്ക്കുന്നതാര് ?", options: ["A", "B", "C", "D"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക.", options: ["7", "9", "11", "13"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "+ = ÷, ÷ = −, − = ×, × = + ആയാൽ 48 + 16 ÷ 4 − 2 × 8 = ?", options: ["3", "6", "−28", "112"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nI bought a pen. ———— pen writes well.", options: ["A", "An", "The", "With"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nThe Principal along with his staff ———— going for a picnic.", options: ["are", "is", "were", "our"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nI usually drink tea, but today I ———— coffee.", options: ["am drinking", "drinks", "drink", "is drinking"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nThis house is ———— than my house.", options: ["as big as", "bigger", "the big", "the biggest"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nDr. Kalam was born ———— 1931.", options: ["on", "into", "in", "with"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nOne of his ———— is studying in Mumbai.", options: ["son", "sons", "son's", "sunny"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nHe ran ————.", options: ["fast", "fastly", "hardly", "swift"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nThe meaning of ‘harmony’ is ————.", options: ["happiness", "sadness", "complete", "agreement"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nThe synonym of ‘seize’ is ————.", options: ["give up", "catch", "return", "leave"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Fill in the blank with the appropriate word :\nThe antonym of ‘cease’ is ————.", options: ["stop", "discontinue", "begin", "quit"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘നീതിയെ സംബന്ധിക്കുന്നത്’ എന്നർത്ഥം വരുന്ന പദമേത് ?", options: ["നൈതികം", "നിയാമകം", "നിയുക്തം", "നിയമം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "‘ധനാശി പാടുക’ എന്ന ശൈലിയുടെ ശരിയായ അർത്ഥം.", options: ["ആരംഭിക്കുക", "പെട്ടെന്ന് ഭയപ്പെടുത്തുക", "അപൂർണമായി നിർത്തുക", "അവസാനിപ്പിക്കുക"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ നിന്ന് ശരിയായ വാക്യം തെരഞ്ഞെടുത്തെഴുതുക.", options: ["എനിക്ക് പത്തു തേങ്ങകൾ വേണം", "എനിക്ക് പത്തു തേങ്ങ വേണം", "എനിക്ക് പത്തു തേങ്ങകളാണ് വേണ്ടത്", "എനിക്ക് പത്തു തേങ്ങകളോളം വേണം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "‘ഉന്നമ്രം’ എന്ന പദം ശരിയായി പിരിച്ചെഴുതുന്നതെങ്ങനെ ?", options: ["ഉൻ + നമ്രം", "ഉൽ + നമ്രം", "ഉത് + നമ്രം", "ഉൻ + അമ്രം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ആമയുടെ പര്യായമായി വരുന്ന പദമേത് ?", options: ["മേഷം", "കച്ഛപം", "മരാളം", "മണ്ഡൂകം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "“If you want to shine like a Sun first burn like a Sun” എന്നതിന്റെ യഥാർത്ഥ പരിഭാഷ.", options: ["നിങ്ങൾക്ക് സൂര്യനാകണമെങ്കിൽ നിങ്ങൾ സ്വയം കത്തിജ്വലിക്കണം.", "നിങ്ങൾ സൂര്യനാകാൻ ആഗ്രഹിക്കുന്നുവെങ്കിൽ സ്വയം തിളങ്ങണം.", "നിങ്ങൾക്ക് സൂര്യനാവാനും കത്തിജ്വലിക്കാനും കഴിയും.", "നിങ്ങൾക്ക് ഒരു സൂര്യനെപ്പോലെ തിളങ്ങണമെങ്കിൽ ആദ്യം സൂര്യനെപ്പോലെ കത്തിജ്വലിക്കുക."], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ബഹുവചനത്തെ സൂചിപ്പിക്കാത്ത പദം ഏത് ?", options: ["അധ്യാപകർ", "കവികൾ", "സ്വാമികൾ", "ശിഷ്യൻമാർ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘അവരജൻ’ എന്ന പദത്തിന്റെ വിപരീതം ഏത് ?", options: ["അഗ്രജൻ", "ആത്മജൻ", "അനുജൻ", "അന്തണൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ പദം ഏത് ?", options: ["ഉദ്ഗ്രഥിതം", "ഉദ്ഗ്രതിതം", "ഉദ്ഗ്രധിതം", "ഉദ്ഗ്രദിതം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "‘ഭഗിനി’ എന്ന പദത്തിന്റെ പുല്ലിംഗ രൂപമാണ്.", options: ["സ്വസ്താവ്", "ജാമാതാവ്", "ഭാഗിനേയൻ", "ഭ്രാതാവ്"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC LDC Mains Ex-Servicemen (100/2021-M, 07-Oct-2021) Official Final Key",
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
