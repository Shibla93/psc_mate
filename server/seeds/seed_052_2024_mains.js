import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2024 (052/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "10th Level Mains 2024 (052/2024-M) — Official PYQ Mock Test (98 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 280–298, Code A).
// Post: Male Warden / Junior Lab Assistant / Care Taker / Clerk (04-May-2024).
// Official Final Answer Key (page 298, Code A). Duration: 90 min.
// Excluded: 1 deleted question ('X' in Final Key Code A: Q74) + 1 circle diagram question (Q79).
const QUESTIONS = [
  // Q1–Q8 (pages 280–281)
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായത് രേഖപ്പെടുത്തുക :\n(i) ശ്രീനാരായണഗുരു – ആത്മോപദേശശതകം\n(ii) ചട്ടമ്പി സ്വാമികൾ – വേദാധികാര നിരൂപണം\n(iii) വൈകുണ്ഠ സ്വാമികൾ – പ്രാചീന മലയാളം\n(iv) വാഗ്ഭടാനന്ദൻ – അഭിനവ കേരളം", options: ["(i), (ii) & (iii) എന്നിവ മാത്രം ശരിയാണ്", "(i), (iii) & (iv) എന്നിവ മാത്രം ശരിയാണ്", "(i), (ii) & (iv) എന്നിവ മാത്രം ശരിയാണ്", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒന്നാം സ്വാതന്ത്ര്യ സമര കേന്ദ്രങ്ങളെയും നേതൃത്വം നൽകിയവരെയും ചേരുംപടി ചേർക്കുക :\n(i) കാൺപൂർ — (1) കൻവർസിംഗ്\n(ii) ബീഹാർ — (2) റാണി ലക്ഷ്മിഭായ്\n(iii) ഡൽഹി — (3) നാനാ സാഹിബ്\n(iv) ഝാൻസി — (4) ബഹദൂർ ഷാ രണ്ടാമൻ", options: ["(i)-(2), (ii)-(3), (iii)-(1), (iv)-(4)", "(i)-(3), (ii)-(1), (iii)-(4), (iv)-(2)", "(i)-(4), (ii)-(2), (iii)-(1), (iv)-(3)", "(i)-(2), (ii)-(1), (iii)-(4), (iv)-(3)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകൾ ഏത് സംഭവവുമായി ബന്ധപ്പെട്ടതാണ്?\n(i) ജവഹർലാൽ നെഹ്റു കോൺഗ്രസ്സ് പ്രസിഡന്റായി തെരഞ്ഞെടുക്കപ്പെട്ടു\n(ii) “പൂർണ്ണ സ്വരാജ്” പ്രമേയം പാസ്സാക്കി\n(iii) 1930 ജനുവരി 26 സ്വാതന്ത്ര്യദിനമായി കൊണ്ടാടാൻ തീരുമാനിച്ചു", options: ["കറാച്ചി സമ്മേളനം", "കൽക്കത്താ സമ്മേളനം", "ലാഹോർ സമ്മേളനം", "നാഗ്പൂർ സമ്മേളനം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചൈനയെ ആധുനികരിക്കാൻ സൻയാത് സെൻ മുന്നോട്ട് വെച്ച ആശയങ്ങൾ രേഖപ്പെടുത്തുക :\n(i) മഞ്ചു രാജവംശത്തേയും സാമ്രാജ്യശക്തികളേയും പുറത്താക്കുക\n(ii) ജനാധിപത്യഭരണം സ്ഥാപിക്കുക\n(iii) മൂലധനം നിയന്ത്രിക്കുകയും ഭൂമി വിതരണം നടത്തുകയും ചെയ്യുക", options: ["(i) & (ii) എന്നിവ മാത്രം ശരിയാണ്", "(ii) & (iii) എന്നിവ മാത്രം ശരിയാണ്", "(i) & (iii) എന്നിവ മാത്രം ശരിയാണ്", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന സംഭവങ്ങൾ കാലഗണനാക്രമത്തിൽ രേഖപ്പെടുത്തുക :\n(i) അമേരിക്കൻ സ്വാതന്ത്ര്യ പ്രഖ്യാപനം\n(ii) ബോസ്റ്റൺ ടീ പാർട്ടി\n(iii) പാരിസ് ഉടമ്പടി\n(iv) ഒന്നാം കോണ്ടിനന്റൽ കോൺഗ്രസ്സ്", options: ["(i), (ii), (iv) & (iii)", "(iii), (ii), (iv) & (i)", "(ii), (iv), (i) & (iii)", "(iv), (iii), (ii) & (i)"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഏത് സംസ്ഥാനത്തിലാണ് ഇന്ത്യയിലെ ആദ്യത്തെ ലിക്വിഡ് മിറർ ടെലിസ്കോപ്പ് സ്ഥാപിച്ചിട്ടുള്ളത്?", options: ["ഝാർഖണ്ഡ്", "ഉത്തരാഖണ്ഡ്", "മേഘാലയ", "നാഗാലാന്റ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ഭൂമിയിലെ കാലാവസ്ഥയെ സ്വാധീനിക്കുന്ന പ്രധാന വാതകമേത്?", options: ["കാർബൺ ഡൈ ഓക്സൈഡ്", "ഹൈഡ്രജൻ", "ഓക്സിജൻ", "ഇവയേതുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ശൈത്യകാലത്ത് മഴ ലഭിക്കുന്നതിന് കാരണമായ പ്രതിഭാസം :", options: ["എൽനിനോ", "പശ്ചിമ അസ്വസ്ഥത", "കാൽബൈശാഖി", "ഇവയേതുമല്ല"], correctOptionIndex: 1 },
  // Q9–Q35 (pages 282–285)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ പെട്രോളിയം ഉൽപ്പാദനത്തെ സംബന്ധിച്ച ശരിയായ പ്രസ്താവന ഏത്?", options: ["ഏറ്റവും വലിയ എണ്ണപ്പാടം ജാരിയ ആണ്", "ഏറ്റവും വലിയ എണ്ണപ്പാടം സുന്ദർഗഡ് ആണ്", "ഏറ്റവും വലിയ എണ്ണപ്പാടം മുംബൈ ഹൈ ആണ്", "(B) യും (C) യും ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലൂടെ കടന്നുപോകുന്ന ദേശീയ ജലപാത ഏതെന്ന് തിരിച്ചറിയുക?", options: ["ദേശീയ ജലപാത 1", "ദേശീയ ജലപാത 2", "ദേശീയ ജലപാത 3", "ഇവയേതുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ കണ്ടൽവനങ്ങൾ കാണപ്പെടാത്ത ജില്ലകൾ ഏത്?", options: ["പാലക്കാട്, ഇടുക്കി", "കണ്ണൂർ, കൊല്ലം", "എറണാകുളം, കോഴിക്കോട്", "മേൽപ്പറഞ്ഞവയെല്ലാം ശരി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2024 ലെ വേൾഡ് ഹാപ്പിനെസ്സ് റിപ്പോർട്ട് പ്രകാരം ലോകത്തിലെ ഏറ്റവും കൂടുതൽ സന്തോഷമുള്ള രാജ്യം :", options: ["ഇന്ത്യ", "ഡെൻമാർക്ക്", "ഫിൻലാൻഡ്", "ഇവയേതുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആഭ്യന്തര സമ്പദ്ഘടനയെ ലോക സമ്പദ്ഘടനയുമായി സംയോജിപ്പിക്കുന്നതിനെ ———— എന്നു പറയുന്നു.\n(i) സ്വകാര്യവൽക്കരണം\n(ii) ആഗോളവൽക്കരണം\n(iii) ഉദാരവൽക്കരണം", options: ["(i) മാത്രം", "(ii) മാത്രം", "(ii) ഉം (iii) ഉം", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "രണ്ടാം പഞ്ചവത്സര പദ്ധതി ആരുടെ ആശയത്തെ അടിസ്ഥാനമാക്കിയതാണ്?", options: ["ജവഹർലാൽ നെഹ്റു", "പി.സി മഹലനോബിസ്", "മുഖർജി", "ജോൺ മത്തായി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2015 ജനുവരി 1 ന് നിലവിൽ വന്ന നീതി ആയോഗിന്റെ ആസ്ഥാനം എവിടെ സ്ഥിതി ചെയ്യുന്നു?", options: ["കേരളം", "കർണ്ണാടക", "തമിഴ്നാട്", "ന്യൂഡൽഹി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മിനറൽ ഓയിൽ, ക്രൂഡ് ഓയിൽ എന്നീ പേരുകളിൽ അറിയപ്പെടുന്നത് :", options: ["മൈക്ക", "പെട്രോളിയം", "ഗ്രാനൈറ്റ്", "ഡോളോമൈറ്റ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സ്റ്റോക്ക് മാർക്കറ്റിന്റെ പ്രവർത്തനങ്ങൾ നിയന്ത്രിക്കുകയും നിക്ഷേപകരുടെ താല്പര്യം സംരക്ഷിക്കുകയും ചെയ്യുന്ന സ്വയംഭരണ സ്ഥാപനം ഏത്?", options: ["സെബി (SEBI)", "നബാർഡ് (NABARD)", "ഐ.എം.എഫ്. (IMF)", "വേൾഡ് ബാങ്ക്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ലോക ബാങ്കിന്റെ സാമ്പത്തിക സഹായത്തോടെ നടപ്പിലാക്കി വരുന്ന സ്റ്റാർസ് പ്രൊജക്ട് ഏത് മേഖലയുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["കോളേജ് വിദ്യാഭ്യാസം", "മെഡിക്കൽ വിദ്യാഭ്യാസം", "സ്കൂൾ വിദ്യാഭ്യാസം", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അടുത്ത അഞ്ച് വർഷത്തിനുള്ളിൽ കേരളത്തിലെ എല്ലാ ഭൂരഹിത ഭവനരഹിതർക്കും സുരക്ഷിതവും മാന്യവുമായ പാർപ്പിട സംവിധാനം ഒരുക്കി നൽകുക എന്നതാണ് ———— ന്റെ ലക്ഷ്യം.", options: ["പഞ്ചവത്സര പദ്ധതി", "ലൈഫ് മിഷൻ പദ്ധതി", "നീതി ആയോഗ്", "അന്ത്യോദയ അന്നയോജന പദ്ധതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ അടിസ്ഥാന ഘടനയെക്കുറിച്ചുള്ള സിദ്ധാന്തം ജുഡീഷ്യറി മുന്നോട്ട് വച്ചത് ഏത് കേസിലാണ്?", options: ["ഗോലക് നാഥ് കേസ്സ്", "മിനർവ മിൽ കേസ്സ്", "കേശവാനന്ദ ഭാരതി കേസ്സ്", "ബിരുബാരി കേസ്സ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങൾക്ക് ഭരണഘടനാപരമായ അംഗീകാരം ശുപാർശ ചെയ്ത കമ്മിറ്റി :", options: ["അശോക് മേത്താ കമ്മറ്റി", "പി.കെ. തൂംഗൻ കമ്മറ്റി", "ബൽവന്തറായി കമ്മറ്റി", "മോത്തിലാൽ നെഹ്റു കമ്മറ്റി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ആരാണ് നിയോജകമണ്ഡലങ്ങളിൽ സംവരണമണ്ഡലങ്ങൾ തീരുമാനിക്കുന്നതെന്ന് കണ്ടെത്തുക?", options: ["തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ", "ഇന്ത്യൻ പാർലമെന്റ്", "അതിർത്തി നിർണ്ണയ കമ്മീഷൻ", "സംസ്ഥാന തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ഏതാണ് ഫെഡറൽ വ്യവസ്ഥയിൽ വിവാദമായ പദവി?", options: ["രാഷ്ട്രപതി", "പ്രധാനമന്ത്രി", "മുഖ്യമന്ത്രി", "ഗവർണ്ണർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഏതെല്ലാം സംസ്ഥാനങ്ങളിലാണ് ദ്വിമണ്ഡല നിയമ നിർമ്മാണസഭ നിലവിലുള്ളത്?", options: ["ബീഹാർ, മഹാരാഷ്ട്ര, മദ്ധ്യപ്രദേശ്", "കർണ്ണാടകം, ബീഹാർ, പശ്ചിമബംഗാൾ", "മഹാരാഷ്ട്ര, മദ്ധ്യപ്രദേശ്, കർണ്ണാടകം", "മഹാരാഷ്ട്ര, കർണ്ണാടകം, ബീഹാർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "തോമസ് ഹെയർ എന്ന ബ്രിട്ടീഷുകാരനാണ് “ഏക കൈമാറ്റ വോട്ടു വ്യവസ്ഥ” (ഹെയർ വ്യവസ്ഥ) യുടെ ഉപജ്ഞാതാവ്. ഏത് കൃതിയിൽ ആണ് അദ്ദേഹം ഈ വ്യവസ്ഥ അവതരിപ്പിച്ചത്?", options: ["ദി ഇലക്ഷൻ ഓഫ് റെപ്രസന്റേറ്റീവ്സ്", "മെഷിനറി ഓഫ് റപ്രസന്റേഷൻ", "ഓൺ റെപ്രസന്റേറ്റീവ് ഗവൺമെന്റ് പേഴ്സണൽ പ്രൊസഷൻ", "ട്രീറ്റി ഓൺ ദി ഇലക്ഷൻ ഓഫ് റെപ്രസന്റേറ്റീവ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "“നാരി ശക്തി വന്ദൻ അധിനിയം” ബില്ലിൽ രാഷ്ട്രപതി ഒപ്പുവച്ചത്?", options: ["2023 Sept. 20", "2023 Sept. 21", "2023 Sept. 27", "2023 Sept. 28"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ഏത് സൈനിക വിഭാഗത്തിനാണ് പുതിയ പാർലമെന്റ് മന്ദിരത്തിന്റെ നിലവിലുള്ള സുരക്ഷാ ചുമതല?", options: ["ഡൽഹി പോലീസ് (Delhi Police)", "സി.ഐ.എസ്.എഫ്. (C.I.S.F.)", "സി.ആർ.പി.എഫ്. (C.R.P.F.)", "എൻ.എസ്.ജി. (N.S.G.)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ എംപ്ലോയ്മെന്റ് എക്സ്ചേഞ്ചുകളിൽ പേര് രജിസ്റ്റർ ചെയ്തിട്ടും തൊഴിൽ ലഭിക്കാത്ത മുതിർന്ന പൗരന്മാർക്കുള്ള സ്വയം തൊഴിൽ പദ്ധതി:", options: ["ശരണ്യ പദ്ധതി", "സ്വാന്തനം", "നവജീവൻ", "ആശ്വാസ നിധി"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "അയ്യങ്കാളി നഗര തൊഴിലുറപ്പ് പദ്ധതിയുടെ ദിവസവേതനം എത്ര രൂപയാണ് വർദ്ധിപ്പിച്ചത്?", options: ["22 രൂപ", "24 രൂപ", "21 രൂപ", "23 രൂപ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന ഏത് പ്രസ്ഥാനവുമായി ശ്രീ. കുമാരഗുരുദേവൻ ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["സമത്വ സമാജം", "ആത്മവിദ്യാസംഘം", "അരയ സമാജം", "പ്രത്യക്ഷ രക്ഷാ ദൈവസഭ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "“ഗാന്ധിജിയും അരാജകത്വവും” (Gandhi & Anarchy) എന്ന ഗ്രന്ഥത്തിന്റെ രചയിതാവ് ആര്?", options: ["കെ. കേളപ്പൻ", "ചേറ്റൂർ ശങ്കരൻ നായർ", "പണ്ഡിറ്റ് കെ.പി. കറുപ്പൻ", "വൈകുണ്ഠ സ്വാമികൾ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024 ലെ തണ്ണീർത്തട ദിനത്തിന്റെ പ്രമേയം കണ്ടെത്തുക :", options: ["തണ്ണീർത്തടവും ജൈവ വൈവിധ്യവും", "തണ്ണീർത്തടവും വെള്ളവും", "തണ്ണീർത്തടവും മനുഷ്യ ക്ഷേമവും", "തണ്ണീർത്തടവും കാലാവസ്ഥാ വ്യതിയാനവും"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗ്രാമ പഞ്ചായത്തുകൾക്ക് ടാക്സുകൾ ഏർപ്പെടുത്താനും പിരിച്ചെടുക്കാനും അധികാരം നൽകുന്നത് ഇന്ത്യൻ ഭരണഘടനയുടെ ഏത് അനുച്ഛേദ പ്രകാരമാണ്?", options: ["അനുച്ഛേദം – 243 (H)", "അനുച്ഛേദം – 243 (E)", "അനുച്ഛേദം – 243 (B)", "അനുച്ഛേദം – 243 (A)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പതിനെട്ട് വയസ്സിൽ താഴെ പ്രായമുള്ള കുട്ടികളുടെ സമഗ്ര ആരോഗ്യ സംരക്ഷണത്തിനുള്ള സേവനങ്ങൾ ഒരു കുടക്കീഴിൽ ഉറപ്പുവരുത്തുന്ന പദ്ധതി ഏത്?", options: ["ആർദ്രം", "ആരോഗ്യകിരണം", "സമഗ്ര", "മൃതസഞ്ജീവനി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പെരിയാർ കടുവ സങ്കേതം വ്യാപിച്ചു കിടക്കുന്നത് ഏതൊക്കെ ജില്ലകളിലായിട്ടാണ്?", options: ["കോഴിക്കോട്, വയനാട്", "വയനാട്, പാലക്കാട്", "ഇടുക്കി, പത്തനംതിട്ട", "കൊല്ലം, പത്തനംതിട്ട"], correctOptionIndex: 2 },
  // Q36–Q60 (pages 286–289)
  { subjectCode: "general-knowledge", questionMl: "രോഗത്തിന്റെ പേരും അതിന്റെ കാരണവും താഴെ തന്നിരിക്കുന്നതിൽ ശരിയായവ ഏതൊക്കെ?\n(i) നിശാന്ധത – വൈറ്റമിൻ A യുടെ കുറവുകൊണ്ട് റൊഡോപ്സിൻ പുനർ നിർമ്മാണം തടസ്സപ്പെടുന്നു\n(ii) സിറോഫ്താൽമിയ – അക്വസ് ദ്രവത്തിന്റെ പുനരാഗിരണം നടക്കാത്തതിനാൽ കണ്ണിനുള്ളിൽ മർദ്ദം കൂടുന്നു\n(iii) ഗ്ലോക്കോമ – വിറ്റാമിൻ A യുടെ തുടർച്ചയായ അഭാവം കൊണ്ട് നേത്രാവരണവും കോർണിയയും വരണ്ട് കോർണിയ അതാര്യമായി തീരുന്നു", options: ["(i), (ii), (iii) ഇവ മൂന്നും ശരിയാണ്", "(i), (ii) ഇവ രണ്ടും ശരിയാണ്", "(i) മാത്രം ശരിയാണ്", "(i), (iii) ഇവ രണ്ടും ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യരക്തത്തിലെ ഹീമോഗ്ലോബിനിൽ കാണുന്ന ലോഹമാണ് :", options: ["മഗ്നീഷ്യം", "കാൽഷ്യം", "ഫോസ്ഫറസ്", "ഇരുമ്പ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "എലിപ്പനിയ്ക്ക് കാരണമായ സൂക്ഷ്മജീവി ഏത്?", options: ["ലെപ്റ്റോസ്പൈറ", "കോറിനി ബാക്ടീരിയ", "യെർസിനിയ പെസ്റ്റിസ്", "ട്രിപൊണിമ പാലീഡം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ലോകാരോഗ്യ ദിനം – 2024 ന്റെ പ്രമേയം (theme) ഏതാണ്?", options: ["“സാമൂഹിക ആരോഗ്യമാണ് എന്റെ ആരോഗ്യം”", "“എന്റെ ആരോഗ്യം എന്റെ അവകാശം”", "“എല്ലാവർക്കും ആരോഗ്യം”", "“വ്യക്തിശുചിത്വം പ്രധാനം”"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ജീവിതശൈലി രോഗങ്ങൾ ഏവ?\n(i) എംഫിസീമ\n(ii) ഫാറ്റി ലിവർ\n(iii) ഹീമോഫീലിയ\n(iv) സിക്കിൾ സെൽ അനീമിയ", options: ["(i), (ii)", "(ii), (iii)", "(i), (iii), (iv)", "(ii), (iv)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വായു മലിനീകരണം നിയന്ത്രിക്കുന്നതിനായി 2020 – ഏപ്രിൽ മുതൽ ഇന്ത്യയിൽ നടപ്പിലാക്കിയ എമിഷൻ സ്റ്റാൻഡേർഡ് ഏതാണ്?", options: ["BS iii", "BS iv", "BS v", "BS vi"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താപനില കൂടുമ്പോൾ ഒരു ദ്രാവകത്തിന്റെ വിസ്കോസിറ്റി :", options: ["കൂടുന്നു", "കുറയുന്നു", "വ്യത്യാസപ്പെടുന്നില്ല", "ആദ്യം കൂടുകയും പിന്നീട് കുറയുകയും ചെയ്യുന്നു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായത് ഏത്?\n[Hint : W – പ്രവർത്തി, F – ബലം, P – പവർ, t – സമയം]", options: ["W = F/S", "W = S/F", "W = P × t", "W = P/t"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഡിജിഡോഗ് (Digidog) എന്ന റോബോർട്ടിക് പട്ടിയെ അവതരിപ്പിച്ചത് ഏത് രാജ്യം ആണ്?", options: ["അമേരിക്ക", "ഇന്ത്യ", "ചൈന", "റഷ്യ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "50 kg മാസുള്ള ഒരു കല്ലും 4.5 kg മാസുള്ള ഒരു കല്ലും 25 m പൊക്കമുള്ള ഒരു കെട്ടിടത്തിന്റെ മുകളിൽ നിന്നും ഒരുമിച്ച് താഴേയ്ക്ക് ഇടുന്നു. ഏതു കല്ലായിരിക്കും ആദ്യം താഴെ എത്തുക. (വായുവിന്റെ പ്രതിരോധം അവഗണിക്കുക) :", options: ["50 kg", "4.5 kg", "രണ്ടും ഒരുമിച്ച്", "കൃത്യമായി പ്രവചിക്കാൻ സാധ്യമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ റോക്കറ്റ് വുമൺ (Rocket Woman) എന്ന് അറിയപ്പെടുന്നത് ആരാണ്?", options: ["കല്പന ചൗള", "റിതു കരിദാൽ", "റിമാ ഘോഷ്", "നിധി പോർവാൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആനോഡൈസിങ്ങ് (Anodising) എന്ന പ്രക്രിയ ഏത് ലോഹ സംരക്ഷണത്തിനാണ് പ്രധാനമായും ഉപയോഗിക്കുന്നത്?", options: ["ഇരുമ്പ് (Iron)", "സിങ്ക് (Zinc)", "അലുമിനിയം (Aluminium)", "ചെമ്പ് (Copper)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏത് pH മൂല്യത്തിലാണ് കാൽസ്യം ഹൈഡ്രോക്സി അപറ്റൈറ്റ് (Calcium hydroxy apatite) നാശത്തിന് വിധേയമാകുന്നത്?", options: ["pH < 5.5", "pH > 9.2", "pH = 7", "pH = 7 – 9.2"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ആവർത്തനപട്ടികയിൽ ഇടത്തുനിന്നും വലതുവശത്തേക്ക് പോകുമ്പോൾ മൂലകങ്ങളുടെ രാസഭൗതിക ഗുണങ്ങളുമായി ബന്ധപ്പെട്ട് തെറ്റായ പ്രസ്താവന ഏത്?", options: ["മൂലകങ്ങളുടെ അലോഹ സ്വഭാവം കൂടുന്നു", "വാലൻസ് ഇലക്ട്രോണുകളുടെ എണ്ണം കൂടുന്നു", "ഇലക്ട്രോണുകൾ വിട്ടുകൊടുക്കാനുള്ള കഴിവ് കൂടുന്നു", "മൂലകങ്ങളുടെ ഓക്സൈഡുകളുടെ അമ്ലസ്വഭാവം കൂടുന്നു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഓക്സിജൻ മൂലകത്തിന്റെ രൂപാന്തരങ്ങൾ ഏവ?", options: ["O₂ & O₃", "O₃ & O₄", "O₂ & O₄", "O₂, O₃ & O₄"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ദ്രാവകാവസ്ഥയിൽ ഉള്ള അലോഹം ഏത്?", options: ["അയോഡിൻ (Iodine)", "മെർക്കുറി", "ബ്രോമിൻ (Bromine)", "ആർഗൺ (Argon)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "‘ശങ്കരൻകുട്ടി’ മുഖ്യ കഥാപാത്രമായി വരുന്ന ചലച്ചിത്രം ഏത്?", options: ["കൊടിയേറ്റം", "കാഞ്ചനസീത", "തമ്പ്", "സ്വയംവരം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "‘ഭാരതപര്യടനം’ ഏത് വിഭാഗത്തിൽപ്പെടുന്ന കൃതിയാണ്?", options: ["ആത്മകഥ", "യാത്രാവിവരണം", "ചരിത്രം", "സാഹിത്യവിമർശനം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പ്രസിദ്ധമായ മാരാമൺ കൺവെൻഷൻ നടക്കുന്നത് ഏത് നദിയുടെ തീരത്താണ്?", options: ["പമ്പ", "അച്ചൻകോവിൽ", "വാമനപുരം", "പെരിയാർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "‘ഗ്രാൻഡ്സ്ലാം’ എന്ന പദം ഏത് കായിക ഇനവുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["ബാഡ്മിന്റൺ", "ഗോൾഫ്", "ടെന്നീസ്", "ചെസ്സ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2023 ലെ സരസ്വതി സമ്മാൻ ലഭിച്ചതാർക്ക്?", options: ["ശ്രീകുമാരൻ തമ്പി", "പ്രഭാവർമ്മ", "ഇ.വി. രാമകൃഷ്ണൻ", "കെ. ശിവറെഡ്ഡി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024 ഖേലോ ഇന്ത്യ വിന്റർ ഗെയിംസിന്റെ ഭാഗ്യചിഹ്നം ഏത്?", options: ["ധ്രുവക്കരടി", "ഹിമപ്പുലി", "ഹിമാലയൻ ബുൾബുൾ", "ഹിമാലയൻ താർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘സ്വാതന്ത്ര്യം തന്നെയമൃതം\nസ്വാതന്ത്ര്യം തന്നെ ജീവിതം\nപാരതന്ത്ര്യം മാനികൾക്കു\nമൃതിയെക്കാൾ ഭയാനകം’\n- ആരുടെ വരികൾ?", options: ["വള്ളത്തോൾ", "ഉള്ളൂർ", "കുമാരനാശാൻ", "വൈലോപ്പിള്ളി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആപ്പിൾ കമ്പനിയുടെ കമ്പ്യൂട്ടർ ഓപറേറ്റിംഗ് സിസ്റ്റത്തിന്റെ പേര് :", options: ["UNIX", "BSD", "MacOSX", "UBUNTU"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നതിൽ സെർച്ച് എൻജിൻ അല്ലാത്തത് ഏത്?", options: ["Yahoo", "Bing", "Ask", "Safari"], correctOptionIndex: 3 },
  // Q61–Q84 (pages 290–293; Q74=X, Q79=diagram skipped)
  { subjectCode: "general-knowledge", questionMl: "PROM – ന്റെ പൂർണ്ണരൂപം ഏത്?", options: ["Program Read-Only Memory", "Primary Read-Only Memory", "Programmable Read-Only Memory", "Program Read-Output Memory"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "Information Technology Act അവസാനമായി ഭേദഗതി ചെയ്ത വർഷം ഏത്?", options: ["1998", "2000", "2004", "2008"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നതിൽ Optical Fibre Cable-നെ കുറിച്ച് ശരിയല്ലാത്തത് ഏത്?", options: ["കൂടിയ ബാന്റ് വിഡ്ത്ത്", "കൂടിയ ചിലവ്", "കൂടിയ Electromagnetic Interference", "None of these"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതാണ് വിവരാവകാശ നിയമം 2005 പ്രകാരം ഒഴിവാക്കിയിട്ടില്ലാത്തത്?", options: ["വിദേശ സർക്കാരിൽ നിന്നും രഹസ്യമായി ലഭിച്ച വിവരങ്ങൾ", "ഫയലുകൾ, രജിസ്റ്ററുകൾ ഉൾപ്പെടെയുള്ള എല്ലാ രേഖകളുടെയും പരിശോധനയ്ക്കുള്ള അവകാശം", "വാണിജ്യ രഹസ്യവും വ്യാപാര രഹസ്യവും ബൗദ്ധിക സ്വത്തുക്കളും ഉൾപ്പെടെയുള്ള വിവരത്തിന്റെ വെളിപ്പെടുത്തൽ", "മേൽപ്പറഞ്ഞവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ നിയമം 2012-ൽ എത്ര വകുപ്പുകൾ ആണ് ഉള്ളത്?", options: ["45", "46", "47", "48"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിരോധന നിയമം 2005 വകുപ്പ് 2(b) പ്രകാരം 'കുട്ടി'യുടെ നിർവ്വചനത്തിൽ വരുന്ന വിഭാഗങ്ങൾ ഏതൊക്കെയാണ്?", options: ["14 വയസ്സിൽ താഴെയുള്ള ഏതൊരു വ്യക്തി", "16 വയസ്സിൽ താഴെയുള്ള ഏതൊരു വ്യക്തി", "18 വയസ്സിൽ താഴെയുള്ള ഏതൊരു വ്യക്തി", "മേൽപ്പറഞ്ഞവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "എസ്.സി/എസ്.ടി. വിഭാഗങ്ങൾക്കെതിരായ അക്രമ നിരോധന നിയമം പാർലമെന്റ് പാസ്സാക്കിയത് ഏത് വർഷമാണ്?", options: ["1986", "1987", "1988", "1989"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമപ്രകാരം താഴെ പറയുന്നവയിൽ ഏതാണ് ഉപഭോക്താവിന്റെ അവകാശം അല്ലാത്തത്?", options: ["കേൾക്കുവാനുള്ള അവകാശം", "ഉപഭോക്തൃ അവബോധത്തിനുള്ള അവകാശം", "ചൂഷണം ചെയ്യപ്പെടാനുള്ള അവകാശം", "തിരഞ്ഞെടുക്കുവാനുള്ള അവകാശം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷന്റെ നിലവിലെ ചെയർമാൻ?", options: ["ജസ്റ്റിസ് എച്ച്.എൽ. ദത്തു", "ജസ്റ്റിസ് അരുൺ കുമാർ മിശ്ര", "ജസ്റ്റിസ് എൽ. നാരായണസ്വാമി", "ജസ്റ്റിസ് കെ.ജി. ബാലകൃഷ്ണൻ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ പട്ടികജാതിപട്ടികവർഗ്ഗ കമ്മീഷന്റെ നിലവിലെ ചെയർമാൻ :", options: ["ശ്രീ. അജയകുമാർ", "ഡോ. വേണു", "ശ്രീ. ബി.എസ്. മാവോജി", "ഡോ. പി.എൽ. പുനിയ"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5, 10 എന്നീ സംഖ്യകൾ കൊണ്ട് ഒരേ സമയം ഹരിക്കുമ്പോൾ ശിഷ്ടം 3 കിട്ടുന്ന സംഖ്യകളുടെ സമാന്തരശ്രേണിയുടെ പൊതുവ്യത്യാസമായി വരുന്ന സംഖ്യ :", options: ["5", "10", "15", "3"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5 മുതൽ 25 വരെയുള്ള ഒറ്റ എണ്ണൽ സംഖ്യകളുടെ തുക എത്ര?", options: ["165", "156", "134", "143"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "പൊതുവ്യത്യാസം 6 ആയ സമാന്തരശ്രേണിയുടെ 7-ാം പദം 52 ആയാൽ 16-ാം പദം :", options: ["111", "106", "211", "112"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു കോൺ 45° ആയ ഒരു മട്ടത്രികോണത്തിന്റെ ലംബവശത്തിന്റെ നീളം 8 cm ആയാൽ അതിന്റെ കർണ്ണത്തിന്റെ നീളം എത്ര?", options: ["8", "16", "8√2", "2√8"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു വൃത്തത്തിന്റെ വ്യാസത്തിന്റെ ഒരറ്റം (1, 4). വൃത്തകേന്ദ്രം (3, −4) എങ്കിൽ വ്യാസത്തിന്റെ മറ്റേ അറ്റത്തിന്റെ സൂചക സംഖ്യകൾ ഏവ?", options: ["(4, 1)", "(3, 4)", "(5, −12)", "(12, −5)"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു അധിവർഷത്തിൽ 53 ഞായറാഴ്ചകൾ ഉണ്ടാകാനുള്ള സാധ്യത എത്ര?", options: ["2/7", "1/7", "3/7", "1"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സംഖ്യയുടേയും അതിന്റെ വ്യുൽക്രമത്തിന്റേയും തുക 6 ആയാൽ സംഖ്യ ഏത്?", options: ["3+2√2", "2+√3", "5+√2", "√5−2"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിലെ ഒന്നിടവിട്ട 2 സംഖ്യകളെ കേന്ദ്രവുമായി യോജിപ്പിച്ചാൽ കിട്ടുന്ന കേന്ദ്ര കോൺ എത്ര?", options: ["30°", "45°", "60°", "120°"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Rewrite the following sentence using so ..... that :\nThe germ is too small to be seen with a naked eye.", options: ["The germ is so small that it can be seen with a naked eye.", "The germ is so small that it cannot be seen with a naked eye.", "The germ is so small that it could not be seen with a naked eye.", "The germ is so small to be seen with a naked eye."], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Find the word equivalent to “a feeling of shyness or embarrassment that stops you from doing or saying what you really want” :", options: ["Inhibition", "Miserable", "Pessimism", "Aggressiveness"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Fill in the blank in the given below sentence :\nNeither of them ———— me.", options: ["love", "are loving", "has love", "loves"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Change into indirect speech :\n“Alas! My uncle met with an accident”, he said.", options: ["My uncle Alas had met with an accident", "He cried out that his uncle had met with an accident", "He told his uncle that he had met with an accident", "He cried that his uncle Alas met with an accident"], correctOptionIndex: 1 },
  // Q85–Q100 (pages 294–295)
  { subjectCode: "general-english", questionMl: "Change the following sentence into superlative degree :\nLight travels faster than anything else.", options: ["Anything else travels faster than light in the world.", "Anything else travels fastest than light in the world.", "Of all things in the world, light travels the fastest.", "Nothing is faster than light."], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Choose the correct preposition to fill in the blank given below :\nThe burglar jumped ———— the compound wall.", options: ["at", "in", "by", "over"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Find out the meaning of the idiom “tie yourself up in knots” :", options: ["believes something good about someone", "make no progress in an argument", "become very confused when you are trying to explain something", "trying to modify an opinion"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Complete the following sentence using suitable articles :\nOn ———— way we saw ———— one eyed beggar.", options: ["a, an", "the, a", "the, an", "a, a"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "What is the expansion and meaning of the abbreviation given below?\nAM", options: ["After Midday, After Noon", "Ante-Meridiem, Before Midday", "Ante-Meridiem, After Noon", "After Midday, Morning"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Find out the Synonym for the word Feud :", options: ["Friendship", "Father-in-law", "Quarrel", "Ignorant"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘മാവ്’ എന്ന പദത്തിന്റെ പര്യായ ശബ്ദമല്ലാത്തതേത്?", options: ["ചൂതം", "വരകം", "ആമ്രം", "രസാലം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം കണ്ടെത്തുക :", options: ["കവിയത്രി", "കവിയിത്രി", "കവായിത്രി", "കവയിത്രി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "‘വിദ്വാൻ’ എന്ന പദത്തിന്റെ സ്ത്രീലിംഗരൂപം എഴുതുക :", options: ["വിധുതി", "വിടുതി", "വിദുഷി", "വാർദ്ധി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘അശ്വത്ഥം’ എന്ന പദത്തിന് സമാനർത്ഥമായി വരുന്ന പദമേത്?", options: ["അരയാൽ", "കാറ്റ്", "മുറ്റം", "മാളിക"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ഒറ്റപ്പദമെഴുതുക - അറിയാനുള്ള ആഗ്രഹം :", options: ["പിപാസ", "ബുഭുക്ഷ", "വിവക്ഷ", "ജിജ്ഞാസ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "വിപരീതശബ്ദം എഴുതുക - സ്വകീയം :", options: ["പരജനം", "പരകീയം", "പരീതം", "പരഞ്ജം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "പിരിച്ചെഴുതുക - പടക്കളം :", options: ["പടം + കളം", "പട + ക്കളം", "പട + കളം", "പടു + കളം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘ഓലപ്പാമ്പ് കാട്ടുക’ എന്ന ശൈലിയുടെ അർത്ഥമേത്?", options: ["സന്തോഷം അറിയിക്കുക", "സഹായിക്കുക", "സ്നേഹം നടിക്കുക", "ഭീഷണിപ്പെടുത്തുക"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ വാക്യം കണ്ടെത്തിയെഴുതുക :", options: ["മറ്റു ഗത്യന്തരമില്ലാതെയായപ്പോൾ ലീലയ്ക്ക് വീട് വിൽക്കേണ്ടി വന്നു", "ഗത്യന്തരമില്ലാതെയായപ്പോൾ ലീലയ്ക്ക് വീട് വിൽക്കേണ്ടി വന്നു", "ലീലയ്ക്ക് മറ്റു ഗത്യന്തരമില്ലാതെയായപ്പോൾ വീട് വിൽക്കേണ്ടി വന്നു", "ലീലയ്ക്ക് വീട് വിൽക്കേണ്ടി വന്നത് മറ്റ് ഗത്യന്തരമില്ലാത്തതുകൊണ്ടാണ്"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ചേർത്തെഴുതുക - നല് + നൂൽ :", options: ["നന്നൂൽ", "നൽനൂൽ", "നൽന്നൂൽ", "നല്ലൂൽ"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC 10th Level Mains (052/2024-M, 04-May-2024) Official Final Key",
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
