import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2025 SR (079/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "LDC 2025 Clerk SR (079/2025-M) — Official PYQ Mock Test (99 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 599–617, Code A).
// Post: Clerk - Special Recruitment (079/2025-M, 05-Jul-2025).
// Official Final Answer Key (page 617, Code A). Duration on cover page: 1 hr 30 min (90 min).
// 1 officially deleted question ('X' in Final Key Code A) excluded: Q12.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "വൈക്കം സത്യാഗ്രഹവുമായി ബന്ധപ്പെട്ട് നടന്ന ഒരു പ്രധാന സംഭവം ഏത്?", options: ["വിമോചന സമരം", "സവർണ്ണജാഥ", "സത്യാഗ്രഹം", "പന്തിഭോജനം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "10 + 2 + 3 എന്ന വിദ്യാഭ്യാസ രീതി കൊണ്ടുവന്നത്:", options: ["ഡോ. ഡി.എസ്. കോത്താരി കമ്മീഷൻ", "ഡോ. ലക്ഷ്മണസ്വാമി മുതലിയാർ കമ്മീഷൻ", "ഡോ. രാധാകൃഷ്ണൻ കമ്മീഷൻ", "ഹണ്ടർ കമ്മീഷൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഗാന്ധിജി ചമ്പാരൻ സത്യാഗ്രഹം നടത്തിയ വർഷം:", options: ["1914", "1916", "1917", "1918"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "“പ്രാതിനിധ്യമില്ലാതെ നികുതിയില്ല” എന്ന മുദ്രാവാക്യത്തിന് രൂപം നൽകിയത് ആര്?", options: ["വാറൻ ഹേസ്റ്റിംഗ്സ്", "തോമസ് പെയിൻ", "ജെയിംസ് മാഡിസൺ", "ജെയിംസ് ഓട്ടിസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കറുപ്പ് വ്യാപാരവും തുറന്ന വാതിൽ നയവും ഏത് വിപ്ലവവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["ചൈനീസ് വിപ്ലവം", "അമേരിക്കൻ സ്വാതന്ത്ര്യസമരം", "റഷ്യൻ വിപ്ലവം", "ഫ്രഞ്ച് വിപ്ലവം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഐക്യരാഷ്ട്രസഭയുടെ ഇപ്പോഴത്തെ (2025) സെക്രട്ടറി ജനറൽ ആര്?", options: ["ബാൻ കി മൂൺ", "അന്റോണിയോ ഗുട്ടെറസ്", "ഐറിന ബെക്കോവ", "ഡാഗ് ഹാമർഷോൾഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "തെക്കേ അമേരിക്കയ്ക്കും പസഫിക് ഫലകത്തിനും ഇടയിൽ കാണുന്ന ചെറിയ ഫലകം:", options: ["കോക്കോസ്", "ഫിലിപ്പൈൻ", "പസഫിക്", "നാസ്ക"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പർവ്വതനിരകളാൽ ചുറ്റപ്പെട്ടുകിടക്കുന്ന മണിപ്പൂരിലെ ഏറ്റവും വലിയ തടാകം:", options: ["ലോക്ടക്", "ദാൽ", "വൂളാർ", "ചിൽക്ക"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഉപോഷ്ണ ഗുരുമർദ്ദ മേഖലയിൽ നിന്നും ഉപധ്രുവീയ നിമ്നമർദ്ദ മേഖലയിലേക്ക് വീശുന്ന കാറ്റ്:", options: ["വാണിജ്യ വാതങ്ങൾ", "ധ്രുവീയ വാതങ്ങൾ", "പശ്ചിമ വാതങ്ങൾ", "കാലിക വാതങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്രാഥമിക ശിലകൾ എന്നറിയപ്പെടുന്നത്:", options: ["അവസാദ ശിലകൾ", "ആഗ്നേയ ശിലകൾ", "കായാന്തര ശിലകൾ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ചീനക്കളിമണ്ണിന് പ്രസിദ്ധമായ സ്ഥലം:", options: ["കരുനാഗപ്പള്ളി", "നീണ്ടകര", "ആറ്റിങ്ങൽ", "കുണ്ടറ"], correctOptionIndex: 3 },
  // Q12 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ കാർഷിക ഗ്രാമീണ വികസന ബാങ്ക് നിലവിൽ വന്ന വർഷം ഏത്?", options: ["1984", "1980", "1982", "1985"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ധവളവിപ്ലവം ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["മുട്ട ഉത്പാദനം", "ക്ഷീരോല്പാദനം", "കാർഷിക ഉത്പാദനം", "മത്സ്യ ഉത്പാദനം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ബാങ്ക് ദേശസാൽക്കരണം നടന്നത് ഏത് പഞ്ചവത്സര പദ്ധതിയുടെ കാലത്താണ്?", options: ["നാലാം പഞ്ചവത്സരപദ്ധതി", "അഞ്ചാം പഞ്ചവത്സരപദ്ധതി", "മൂന്നാം പഞ്ചവത്സരപദ്ധതി", "രണ്ടാം പഞ്ചവത്സരപദ്ധതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നീതി ആയോഗിന്റെ എക്സ് ഒഫീഷ്യോ ചെയർപേഴ്സൺ ആരാണ്?", options: ["റിസർവ് ബാങ്ക് ഗവർണ്ണർ", "പ്രധാനമന്ത്രി", "ഉപരാഷ്ട്രപതി", "ധനമന്ത്രി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1991-ലെ ഉദാരവൽക്കരണനയങ്ങളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["ഇറക്കുമതിയിലും കയറ്റുമതിയിലുമുള്ള അളവുപരമായ നിയന്ത്രണങ്ങൾ ഇല്ലാതാക്കുക", "വ്യവസായ മേഖലയിലെ നിയന്ത്രണങ്ങൾ നീക്കുക", "പൊതുമേഖലാ സ്ഥാപനങ്ങളുടെ ഓഹരികൾ ഭാഗികമായി സ്വകാര്യമേഖലയ്ക്ക് വിൽക്കുക", "വിദേശ കറൻസിയുമായി താരതമ്യം ചെയ്ത് ഇന്ത്യൻ കറൻസിയുടെ മൂല്യം കുറയ്ക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ 26-ാമത് ഗവർണ്ണർ ആയി നിയമിതനായത് ആരാണ്?", options: ["ശക്തികാന്തദാസ്", "ഉർജിത് പട്ടേൽ", "രഘുറാം രാജൻ", "സഞ്ജയ് മൽഹോത്ര"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2024-ൽ ഏഷ്യൻ ഡെവലപ്പ്മെന്റ് ബാങ്കിൽ 69-ാമത് അംഗമായ രാജ്യം ഏത്?", options: ["ഇസ്രയേൽ", "അർജന്റീന", "സൗദി അറേബ്യ", "ക്യൂബ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ പഞ്ചായത്തിരാജിനെ സംബന്ധിച്ച് ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) 73-ാം ഭരണഘടനാ ഭേദഗതി അനുസരിച്ചാണ് നിലവിൽ വന്നത്\n(ii) പ്രതിപാദിക്കുന്ന ആർട്ടിക്കിൾ 40 (Part IV) ആണ്\n(iii) പഞ്ചായത്തിരാജ് ദിനം ആഗസ്റ്റ് 24 ആണ്\n(iv) പിതാവ് ബൽവന്ത്റായ് മേത്ത ആണ്", options: ["(i), (ii), (iii)", "(i), (ii), (iv)", "(ii), (iii), (iv)", "All the above"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ സുവർണ്ണത്രികോണം എന്ന് അറിയപ്പെടുന്ന മൂന്ന് ആർട്ടിക്കിളുകൾ ഏതെല്ലാം?", options: ["ആർട്ടിക്കിൾ 14, 19, 21", "ആർട്ടിക്കിൾ 14, 16, 19", "ആർട്ടിക്കിൾ 19, 20, 21", "ആർട്ടിക്കിൾ 14, 18, 21"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ഗവൺമെന്റിന്റെ ശിഷ്ട അധികാരത്തിൽ പെടുത്താവുന്നത് ഏത്?", options: ["രാജ്യരക്ഷ", "ആണവ ഗവേഷണം", "സൈബർ നിയമങ്ങൾ", "തീർത്ഥാടനം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ഭരണഘടനാ നിർമ്മാണ സമിതിയിൽ ഉണ്ടായിരുന്ന ഏക ദളിത് വനിത ആര്?", options: ["അമ്മു വിശ്വനാഥൻ", "ദാക്ഷായണി വേലായുധൻ", "ആനി മസ്ക്രീൻ", "കമലാ ചൗധരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഒരു വ്യക്തിക്ക് പൗരത്വം നഷ്ടമാകുന്ന മൂന്ന് രീതികൾ ഏതെല്ലാമാണ്?\n(i) പരിത്യാഗം\n(ii) പൗരത്വാപഹാരം\n(iii) ആർജിത പൗരത്വം\n(iv) നിർത്തലാക്കൽ", options: ["(i), (ii), (iii)", "(i), (iii), (iv)", "(i), (ii), (iv)", "(ii), (iii), (iv)"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ലോകത്തിലെ ഏറ്റവും പ്രായം കുറഞ്ഞ ചെസ് ചാമ്പ്യൻ എന്ന പദവി അടുത്തിടെ കരസ്ഥമാക്കിയത് ആര്?", options: ["മാഗ്നസ് കാൾസൺ", "വിശ്വനാഥൻ ആനന്ദ്", "ഡി. ഗുകേഷ്", "ഡിങ് ലിറെൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ ഇപ്പോഴത്തെ (2025) ചീഫ് ഇലക്ഷൻ കമ്മീഷണർ ആര്?", options: ["അനൂപ് ചന്ദ്ര", "രാജീവ് കുമാർ", "സുശീൽ ചന്ദ്ര", "ഗ്യാനേഷ് കുമാർ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിൽ സാമൂഹ്യ സുരക്ഷാ പെൻഷൻ പദ്ധതിയിൽ 2025-ൽ നൽകുന്ന ക്ഷേമ പെൻഷൻ എത്ര രൂപയാണ്?", options: ["1,400", "1,500", "1,600", "2,000"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: 'താഴെപ്പറയുന്ന പ്രസ്താവനകളിൽ "കിഫ്ബി"യുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) അടിസ്ഥാന സൗകര്യ വികസനത്തിനായി പണം സംഭരിക്കാനുള്ള സംവിധാനമാണ് "കിഫ്ബി"\n(ii) ധനകാര്യ വകുപ്പ് മന്ത്രിയാണ് ചെയർമാൻ\n(iii) ചീഫ് സെക്രട്ടറി ശാരദ മുരളീധരൻ ആണ് സി ഇ ഒ', options: ["(i) മാത്രം", "(i), (ii) മാത്രം", "(i), (iii) മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ വിവരാവകാശ നിയമപ്രകാരം ദാരിദ്ര്യരേഖയ്ക്ക് താഴെ ഉൾപ്പെടുന്ന വ്യക്തികൾ എത്ര രൂപ ഫീസായി നൽകണം?", options: ["10 രൂപ", "5 രൂപ", "3 രൂപ", "ഫീസില്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: '"സംസ്ഥാന തണ്ണീർത്തട അതോറിറ്റി കേരള"യുടെ ചെയർമാൻ ആരാണ്?', options: ["കൃഷി വകുപ്പ് മന്ത്രി", "മുഖ്യമന്ത്രി", "തദ്ദേശ വകുപ്പ് മന്ത്രി", "ചീഫ് സെക്രട്ടറി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: '"കേരള സംസ്ഥാന ആസൂത്രണ ബോർഡ്"മായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(i) 1967-ൽ രൂപം നൽകിയതാണ്.\n(ii) സാമ്പത്തിക ആസൂത്രണ മേഖലയിലെ ഒരാളെ അധ്യക്ഷനായി നിയമിക്കുന്നു.\n(iii) എല്ലാ വർഷവും ബജറ്റിന് മുമ്പ് സമർപ്പിക്കുന്ന രേഖയാണ് "കേരള ഇക്കണോമിക് റിവ്യൂ".', options: ["(i) മാത്രം", "(i), (ii) മാത്രം", "(i), (iii) മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2021-ൽ നിലവിൽ വന്നത് എത്രാമത്തെ കേരള നിയമസഭയാണ്?", options: ["13", "14", "15", "16"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിൽ തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങൾ വഴിയുള്ള സേവനങ്ങൾ ഓൺലൈനായി ലഭ്യമാക്കുന്ന ഇൻഫർമേഷൻ കേരള മിഷൻ ആപ്ലിക്കേഷൻ:", options: ["കെ സേവന", "കെ സ്മാർട്ട്", "സഞ്ജയ", "സുഗമ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു പ്രത്യേക ജീവിയുടെ (Species) നഷ്ടം ആവാസവ്യവസ്ഥ ജീർണ്ണിക്കാൻ കാരണമായേക്കും എന്ന് വിശദീകരിക്കുന്ന സിദ്ധാന്തം:", options: ["ഗയ സിദ്ധാന്തം", "റിവറ്റ്-പോപ്പർ സിദ്ധാന്തം", "ആവാസവ്യവസ്ഥ കോർ സിദ്ധാന്തം", "ഗൗസ് ഒഴിവാക്കൽ സിദ്ധാന്തം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "HIV അണുബാധയെ നിയന്ത്രിക്കുന്നതിനായി വികസിപ്പിച്ചെടുത്ത ചികിത്സാരീതി:", options: ["അഡ്ജുവന്റ് തെറാപ്പി", "ആന്റി-റിട്രോവൈറൽ തെറാപ്പി", "അബോർട്ടീവ് തെറാപ്പി", "കീമോതെറാപ്പി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സ്കൂൾ വിദ്യാർത്ഥികളിൽ ലഹരി ഉപയോഗം തടയുന്നതിനായി സംസ്ഥാന എക്സൈസ് വകുപ്പിന്റെ പദ്ധതി:", options: ["കൂട്ട്", "ഉണർവ്വ്", "നേർവഴി", "ഉഷസ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഫംഗസിൽ നിന്നും വേർതിരിച്ചെടുക്കുന്ന രോഗപ്രതിരോധ മരുന്ന് (Immuno Suppressive agent):", options: ["സൈക്ലോസ്പോറിൻ A", "സ്റ്റാറ്റിൻ", "മാനോമൈസിൻ", "ആംബോടെറിസിൻ B"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ബാക്ടീരിയകളെ വിഴുങ്ങി നശിപ്പിക്കുന്ന (Phagocytosis) ശ്വേതരക്താണുക്കൾ ഏതൊക്കെയാണ്?\n(i) ന്യൂട്രോഫിൽ  (ii) മോണോസൈറ്റ്  (iii) ബേസോഫിൽ  (iv) മാക്രോഫാജസ്", options: ["(i) and (ii)", "(ii) and (iii)", "(iii) and (iv)", "(i), (ii) and (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ഏറ്റവും പ്രായംകുറഞ്ഞ വന്യജീവി സങ്കേതം ഏതാണ്?", options: ["ചെന്തുരുണി", "കരിമ്പുഴ", "മലബാർ", "കൊട്ടിയൂർ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ വൈദ്യശാസ്ത്രത്തിനുള്ള നോബൽ സമ്മാനം ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?\n(i) മൈക്രോ ആർ.എൻ.എ.യുടെ കണ്ടുപിടുത്തം\n(ii) ജീൻ പ്രവർത്തനം ക്രമപ്പെടുത്തുന്നതിന്റെ അടിസ്ഥാന പ്രക്രിയ മനസ്സിലാക്കുന്നതിന്\n(iii) കമ്പ്യൂട്ടേഷണൽ പ്രോട്ടീൻ രൂപകല്പന\n(iv) കൃത്രിമ നാഡീവ്യവസ്ഥയെ അടിസ്ഥാനമാക്കി മെഷീൻ ലേണിംഗ്", options: ["(i) only", "(i) and (ii)", "(iii) and (iv)", "എല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'ആട്ടിടയന്മാരുടെ താഴ്‌വര' (Valley of Shepherds) എന്ന പേരിൽ അറിയപ്പെടുന്ന സ്ഥലമേതാണ്?", options: ["പുൽവായ", "ഗുറസ് വാലി", "പഹൽഗാം", "പാംപോർ വാലി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സൂര്യപ്രകാശം അന്തരീക്ഷത്തിലൂടെ കടന്നുവരുമ്പോൾ ഏറ്റവും കൂടുതൽ വിസരണം സംഭവിക്കുന്ന പ്രകാശവർണ്ണം ഏത്?", options: ["ചുവപ്പ്", "നീല", "മഞ്ഞ", "വയലറ്റ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വസ്തുവിനെ തിരശ്ചീന ദിശയിൽ തറയിലൂടെ ചലിപ്പിക്കുമ്പോൾ ചെയ്യുന്ന പ്രവൃത്തി ഏത് ബലത്തിനെതിരെയാണ്?", options: ["ഭൂഗുരുത്വബലം", "പേശീബലം", "ഘർഷണബലം", "കാന്തികബലം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശബ്ദം പരമാവധി വേഗതയിൽ സഞ്ചരിക്കുന്ന മാധ്യമം ഏതാണ്?", options: ["ദ്രാവകം", "ഖരം", "വാതകം", "ശൂന്യത"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025 നവംബർ മാസത്തിൽ നടക്കുന്ന ജി 20 ഉച്ചകോടിയ്ക്ക് ആതിഥേയത്വം വഹിക്കുന്ന രാജ്യം ഏതാണ്?", options: ["സൗത്ത് ആഫ്രിക്ക", "ഇന്ത്യ", "ഫ്രാൻസ്", "അമേരിക്ക"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഓപ്പറേഷൻ സിന്ദൂറിൽ ഇന്ത്യ ഉപയോഗിച്ച 'സുദർശൻ ചക്ര' എന്നറിയപ്പെടുന്ന വ്യോമയാന പ്രതിരോധ സംവിധാനം:", options: ["HQ-9", "BARAK.8", "S-400 TRIUMF", "PAC-3"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശുദ്ധജലത്തിലേക്ക് ഏതാനും തുള്ളി വിനാഗിരി ഒഴിച്ചാൽ ആ ലായനിയുടെ pH മൂല്യം:", options: ["കൂടുന്നു", "കുറയുന്നു", "ന്യൂട്രൽ ആയി നിൽക്കുന്നു", "മാറുന്നില്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആറ്റോമിക സംഖ്യ 20 ഉള്ള മൂലകം ആവർത്തനപട്ടികയിൽ ഏത് ബ്ലോക്കിൽ പെടുന്നു?", options: ["s ബ്ലോക്ക്", "p ബ്ലോക്ക്", "d ബ്ലോക്ക്", "f ബ്ലോക്ക്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അമോണിയ (NH₃) യുടെ തന്മാത്രാഭാരം 17 ആണെങ്കിൽ 34 ഗ്രാം അമോണിയ വാതകം STP യിൽ എത്ര വ്യാപ്തം എടുക്കും?", options: ["2 ലിറ്റർ", "22.4 ലിറ്റർ", "11.2 ലിറ്റർ", "44.8 ലിറ്റർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏത് ആസിഡാണ് സ്വർണ്ണാഭരണങ്ങൾ ശുദ്ധീകരിക്കാൻ ഉപയോഗിക്കുന്നത്?", options: ["ബോറിക് ആസിഡ്", "സൾഫ്യൂറിക് ആസിഡ്", "നൈട്രിക് ആസിഡ്", "കാർബോണിക് ആസിഡ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ രസതന്ത്രത്തിനുള്ള നോബൽ സമ്മാനം ഡേവിഡ് ബേക്കറിന് ലഭിച്ചത് എന്തിനാണ്?", options: ["ക്വാണ്ടം ഡോട്ടുകളുടെ കണ്ടെത്തലിന്", "കമ്പ്യൂട്ടേഷണൽ പ്രോട്ടീൻ രൂപകല്പനയ്ക്ക്", "ക്ലിക്ക് കെമിസ്ട്രിയുടെ വികസനത്തിന്", "മൈക്രോ ആർ.എൻ.എ.യുടെ കണ്ടുപിടിത്തത്തിന്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ അനുഷ്ഠാനകല അല്ലാത്തതേത്?", options: ["തെയ്യം", "പടയണി", "മുടിയേറ്റ്", "കൂടിയാട്ടം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സ്പോർട്സ് കൗൺസിലിന്റെ ആദ്യ പ്രസിഡന്റ് ആരായിരുന്നു?", options: ["സി. അച്യുതമേനോൻ", "ഐ.എം. വിജയൻ", "ജി.വി. രാജ", "ജോസഫ് മുണ്ടശ്ശേരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "‘തിക്കോടിയൻ’ എന്ന തൂലികാനാമത്തിൽ അറിയപ്പെടുന്ന സാഹിത്യകാരൻ ആര്?", options: ["പി. കുഞ്ഞിരാമൻ നായർ", "കുഞ്ഞനന്തൻ നായർ", "എൻ.വി. കൃഷ്ണവാരിയർ", "എസ്. ഗുപ്തൻ നായർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "“താരിതു മാമകഹൃദയം, വീണിതു / ചേരട്ടെ നിൻ തൃച്ചേവടിയിൽ / പാപശിലാകുടത്തിനുയിരാം / കാരുണ്യത്തിൻ തൃച്ചേവടിയിൽ” — ഈ വരികളുടെ കർത്താവ്, കൃതി:", options: ["വൈലോപ്പിള്ളി ശ്രീധരമേനോൻ, വിട", "വൈലോപ്പിള്ളി ശ്രീധരമേനോൻ, കടൽക്കാക്കകൾ", "സുഗതകുമാരി, ഇരുൾച്ചിറകുകൾ", "സുഗതകുമാരി, പാവം മാനവഹൃദയം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംഗീത നാടക അക്കാദമിയുടെ ഇപ്പോഴത്തെ (2025) ചെയർമാൻ:", options: ["കരിവെള്ളൂർ മുരളി", "മട്ടന്നൂർ ശങ്കരൻ കുട്ടി മാരാർ", "പുഷ്പവതി പി.ആർ.", "പല്ലാവൂർ അപ്പുമാരാർ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "77-ാമത് കാൻ ചലച്ചിത്രമേളയിൽ ‘ഗ്രാൻഡ് പ്രി’ (Grand Prix) നേടിയ ‘ഓൾ വി ഇമാജിൻ ആസ് ലൈറ്റ്’ എന്ന ചിത്രത്തിന്റെ സംവിധായക:", options: ["പായൽ കപാഡിയ", "നന്ദിതാ ദാസ്", "അഞ്ജലി മേനോൻ", "ദീപാ മേത്ത"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023-ലെ ‘സരസ്വതി സമ്മാൻ’ പുരസ്കാരത്തിന് അർഹമായ ‘രൗദ്രസാത്വിക’ത്തിന്റെ കർത്താവാര്?", options: ["പ്രഭാവർമ്മ", "എം.ടി. വാസുദേവൻ നായർ", "എം. മുകുന്ദൻ", "സക്കറിയ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "________ നു ഉദാഹരണമാണ് ആന്റി വൈറസ് സോഫ്റ്റ്‌വെയർ.", options: ["ഓപ്പറേറ്റിംഗ് സിസ്റ്റം", "യൂട്ടിലിറ്റി സോഫ്റ്റ്‌വെയർ", "ആപ്ലിക്കേഷൻ സോഫ്റ്റ്‌വെയർ", "ഫ്രീ സോഫ്റ്റ്‌വെയർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "HDMI യുടെ പൂർണ്ണരൂപം എന്ത്?", options: ["ഹൈ ഡെഫിനിഷൻ മൾട്ടിമീഡിയ ഇന്റർനെറ്റ്", "ഹൈ ഡെഫിനിഷൻ മൾട്ടിപ്പിൾ ഇന്റർഫേസ്", "ഹൈ ഡെഫിനിഷൻ മൾട്ടിമീഡിയ ഇന്റർഫേസ്", "ഹെവി ഡിജിറ്റൽ മൾട്ടിമീഡിയ ഇന്റർഫേസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ജിമ്പിൽ ഒരു അനിമേഷനെ സേവ് ചെയ്യാൻ അതിനെ ________ ഫോർമാറ്റിൽ സേവ് ചെയ്യണം.", options: ["gif", "mpeg", "png", "jpeg"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ വെബ് ബ്രൗസർ അല്ലാത്തതേത്?", options: ["മോസില്ല ഫയർഫോക്സ്", "ഡക്ക് ഡക്ക് ഗോ", "ഗൂഗിൾ", "ഡോൾഫിൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സ്മാർട്ട് ഹോം ഉപകരണങ്ങളെ ബന്ധിപ്പിക്കാനും നിയന്ത്രിക്കാനും മൊബൈൽ ഉപകരണങ്ങളെ പ്രാപ്തമാക്കുന്ന സാങ്കേതികവിദ്യ:", options: ["മൊബൈൽ ഓപ്പറേറ്റിംഗ് സിസ്റ്റം", "സ്മാർട്ട്ഫോൺ", "ഇന്റർനെറ്റ് ഓഫ് സ്മാർട്ട് ഹോംസ്", "ഇന്റർനെറ്റ് ഓഫ് തിങ്സ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമത്തിലെ ഷെഡ്യൂളുകളുടെ എണ്ണം:", options: ["1", "2", "3", "4"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം 2019-ൽ എത്ര വകുപ്പുകൾ ഉണ്ട്?", options: ["28", "53", "88", "107"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിരോധന നിയമം പാസ്സാക്കിയത് എന്ന്?", options: ["2000 സെപ്റ്റംബർ 13", "2005 സെപ്റ്റംബർ 13", "2008 ഒക്ടോബർ 15", "2010 ഒക്ടോബർ 15"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ കേസ് ഫയൽ ചെയ്യുന്നതിനുള്ള സമയപരിധി:", options: ["6 മാസം", "1 വർഷം", "2 വർഷം", "സമയപരിധി ഇല്ല"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ ആദ്യത്തെ ഇ-സ്പോർട്സ് കേന്ദ്രം എവിടെയാണ് സ്ഥാപിച്ചിരിക്കുന്നത്?", options: ["തലശ്ശേരി", "കോഴിക്കോട്", "തൃശ്ശൂർ", "തിരുവനന്തപുരം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ ദാദാസാഹേബ് ഫാൽക്കെ പുരസ്കാര ജേതാവ്:", options: ["സൽമാൻ ഖാൻ", "മിഥുൻ ചക്രവർത്തി", "സഞ്ജയ് ദത്ത്", "അനിൽ കപൂർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ നിലവിൽ വന്നത് ഏത് വർഷം?", options: ["1993 ഒക്ടോബർ 12", "1992 സെപ്റ്റംബർ 10", "1994 സെപ്റ്റംബർ 10", "1995 ഒക്ടോബർ 12"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സമാന്തര ശ്രേണിയുടെ 12-ാം പദത്തിന്റെയും 22-ാം പദത്തിന്റെയും തുക 100 ആയാൽ ഈ ശ്രേണിയുടെ ആദ്യത്തെ 33 പദങ്ങളുടെ തുക എത്ര?", options: ["1700", "1650", "3300", "3400"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "27ˣ ÷ 3² = 3⁷ ആയാൽ x-ന്റെ വില എത്ര?", options: ["3", "2", "1", "4"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "6,000 രൂപ 10% പലിശയ്ക്ക് 3 വർഷത്തേക്ക് നിക്ഷേപിച്ചാൽ കിട്ടുന്ന കൂട്ടുപലിശയുടെയും സാധാരണപലിശയുടെയും വ്യത്യാസം എത്ര?", options: ["180 രൂപ", "156 രൂപ", "196 രൂപ", "186 രൂപ"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "15 നോട്ട് ബുക്കുകൾ 330 രൂപക്ക് വാങ്ങിയാൽ 418 രൂപക്ക് എത്ര നോട്ട് ബുക്കുകൾ വാങ്ങാം?", options: ["20", "19", "18", "17"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "16 cm വശമുള്ള ഒരു സമചതുരത്തിനെ വളച്ച് 10 cm വീതിയുള്ള ഒരു ചതുരമാക്കി മാറ്റിയാൽ അതിന്റെ വിസ്തീർണ്ണം:", options: ["220 cm²", "200 cm²", "160 cm²", "180 cm²"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക: 16, 81, 64, 256, 625", options: ["81", "16", "64", "256"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വിട്ടുപോയ സംഖ്യ കണ്ടെത്തുക: 7, 25, 61, 121, ___", options: ["216", "221", "220", "211"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വില കാണുക: 3000 ÷ 5² + 1200 ÷ 2³ − 2²", options: ["420", "266", "274", "400"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2007 ജനുവരി 1 തിങ്കൾ ആയാൽ 2011 ജനുവരി 1 ഏതു ദിവസം?", options: ["ഞായർ", "വെള്ളി", "ശനി", "ബുധൻ"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "C യുടെ മകനാണ് B. C യും P യും സഹോദരിമാരാണ്. P യുടെ അമ്മയാണ് R. R ന്റെ മകനാണ് F. എന്നാൽ F, B യുടെ ആരാണ്?", options: ["സഹോദരൻ", "മുത്തച്ഛൻ", "അമ്മാവൻ", "സഹോദരിയുടെ ഭർത്താവ്"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "The cobra writhed and lashed about ______ a frightening manner.", options: ["to", "for", "in", "none of these"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Find out the correct answer: She ______ longer, if she hadn't fallen.", options: ["would live", "wouldn't live", "will have lived", "would have lived"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Something bitter and ______ tasting was coming up in his mouth.", options: ["vile", "veil", "vale", "vail"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Identify the correct question tag: I think he is from London, ______?", options: ["doesn't he?", "isn't he?", "amn't I?", "am I?"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: 'Select the correct indirect form of the given sentence: "Don\'t push me", the beggar.', options: ["The beggar requested them did not push me", "The beggar requested them not to push him", "The beggar told them whether to push him", "The beggar told them don't push him"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Anatolian means people of ______.", options: ["East Asia", "Asia Minor", "Europe", "Arabia"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Synonym of alienable (adj):", options: ["Negotiable", "Conveyable", "Transferrable", "All of these"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Select the most appropriate meaning of the idiom, 'in black and white':", options: ["in red tape", "to feel sad", "very rarely", "in written form"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "The quality of being clever, original and inventive is ______.", options: ["ineptitude", "incompetence", "ingenuity", "clumsiness"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Rearrange the parts of the sentence in correct order:\nP. with dedication and honesty\nQ. people will know\nR. how hard you have tried\nS. if you do your work", options: ["SQPR", "RPSQ", "SPQR", "SRPQ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "അജഗരന്യായം എന്ന ശൈലിയുടെ പൊരുളെന്ത്?", options: ["സ്വയം പര്യാപ്തമാകുക", "തൃപ്തിയാകുക", "ഒന്നിനും വേണ്ടി പരിശ്രമിക്കാതെ കിട്ടുന്നതുകൊണ്ടു തൃപ്തിപ്പെടുക", "തന്റെ കാലിൽ നില്ക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നതിൽ നിന്ന് വാക്യശുദ്ധി വരുത്തിയ ഒരു വാക്യം എടുത്തെഴുതുക:", options: ["ഇന്നലെ മുതൽ പെയ്തു തുടങ്ങിയ മഴ ഇതുവരെ നിലച്ചിട്ടില്ല", "ഇന്നലെ പെയ്തു തുടങ്ങിയ മഴ ഇതുവരെ നിലച്ചിട്ടില്ല", "ഇന്നലെ മുതൽ തുടങ്ങിയ മഴ ഇതുവരെ നിലച്ചിട്ടില്ല", "ഇന്നലെ തുടങ്ങിയ മഴ ഇതുവരെ നിലച്ചിട്ടില്ല"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം എടുത്തെഴുതുക:", options: ["സ്വൈരം", "സ്വൈര്യം", "സ്വര്യം", "സ്വൊര്യം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന പദങ്ങൾ ചേർത്തെഴുതി ശരിയായ പദം എടുത്തെഴുതുക: അ + ഇടം →", options: ["ആവിടം", "അവിടം", "ആയിടം", "അയിടം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "Come in handy എന്ന ഇംഗ്ലീഷ് ശൈലിയുടെ മലയാള അർത്ഥമെന്ത്?", options: ["നടപ്പിൽ വരുക", "വെളിച്ചത്തു വരുക", "തക്കസമയത്തു പ്രയോജനപ്പെടുക", "പൊരുത്തപ്പെടുക"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "പിരിച്ചെഴുതുക — വിണ്ടലം:", options: ["വിൺ + ടലം", "വിണ് + ടലം", "വിൺ + തലം", "വിൻ + ടലം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന പദങ്ങളുടെ ശരിയായ അർത്ഥം കണ്ടെത്തുക: കന്ദരം — കന്ദാരം", options: ["കിഴങ്ങ് — ആദികന്ദം", "ഗുഹ — പേരാൽ", "ഹൃദയം — ഉപകരണം", "ഉടമ്പടി — വരൾച്ച"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "വിപരീതപദം എടുത്തെഴുതുക: ഉൽക്കർഷം", options: ["അഭ്യുദയം", "അഭ്യുന്നതി", "അപകർഷം", "അധോഗതി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന വാക്കിന്റെ പര്യായപദം എഴുതുക: ആരാമം", options: ["പ്രഭവം, സങ്കേതം", "അരവിന്ദം, സരസ്സ്", "കേസരം, ബിസം", "പൂന്തോട്ടം, ഉദ്യാനം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "Irony എന്ന ഇംഗ്ലീഷ് പദത്തിന്റെ മലയാള അർത്ഥം എടുത്തെഴുതുക:", options: ["വിപരീത പ്രശ്നങ്ങൾ", "വിപുലീകരണം", "വിപരീതാർത്ഥപ്രയോഗം", "വിപരീതോദ്ദേശ്യം"], correctOptionIndex: 2 },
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
      titleEn: "Kerala PSC Clerk SR (079/2025-M, 05-Jul-2025) Official Final Key",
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
