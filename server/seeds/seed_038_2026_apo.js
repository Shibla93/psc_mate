import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2026 (038/2026-M Final Key)";
const EXAM_YEAR = 2026;
const MOCK_TEST_TITLE =
  "APO / 10th Mains 2026 (038/2026-M) — Official PYQ Mock Test (87 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 782–802, Code A)
// Post: Assistant Prison Officer (Prisons & Correctional Services) - Cat. 420/2025
// Date of Test: 18-Apr-2026. Official Final Answer Key (page 802, Code A).
// Duration: 75 min (87 general Qs).
// Included Q1–Q80 (general syllabus) + Q86–Q95 (RTI Act & Human Rights), excluding:
//   - Q41, Q69, Q76 ('X' deleted in Final Key Code A)
//   - Q81–Q85 (Prisons Act) & Q96–Q100 (Psychology)
const QUESTIONS = [
  // Q1–Q25
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ഹിന്ദിഭാഷ പ്രചരിപ്പിക്കുക എന്ന ലക്ഷ്യത്തോടെ ആരംഭിച്ച ഹിന്ദി പ്രചാരസഭയുടെ സ്ഥാപകൻ :", options: ["പ്രൊഫ. പി. സുന്ദരംപിള്ള", "കെ.പി. മാധവൻ നായർ", "കെ. വാസുദേവൻ പിള്ള", "വി. കൃഷ്ണൻ തമ്പി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ റാണി ഗൗരി ലക്ഷ്മീഭായിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏത്?\n(i) ലണ്ടൻ മിഷൻ സൊസൈറ്റിയുടെ പ്രവർത്തനങ്ങൾക്ക് തിരുവിതാംകൂറിൽ സംരക്ഷണം നൽകി\n(ii) സെക്രട്ടറിയേറ്റ് സമ്പ്രദായം തിരുവിതാംകൂറിൽ നടപ്പിലാക്കി\n(iii) സൗജന്യവും നിർബന്ധിതവുമായ വിദ്യാഭ്യാസ സമ്പ്രദായം നടപ്പിലാക്കി\n(iv) അടിമവ്യാപാരം തിരുവിതാംകൂറിൽ നിർത്തലാക്കി", options: ["(i), (ii)", "(ii), (iv)", "(ii), (iii)", "ഇവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ജപ്പാൻ റഷ്യയെ ആക്രമിച്ച വർഷം :", options: ["1903", "1906", "1904", "1905"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മലബാർ ലഹളയ്ക്ക് ഇരയായവർക്കിടയിൽ സാമൂഹ്യസേവനങ്ങൾ നടത്തി ശ്രദ്ധ നേടിയത് ഇതിൽ ആരാണ്?", options: ["സർവന്റ്സ് ഓഫ് ഇന്ത്യാ സൊസൈറ്റി", "ഡക്കാൻ എഡ്യൂക്കേഷൻ സൊസൈറ്റി", "എൻ.എസ്.എസ്.", "തിയോസഫിക്കൽ സൊസൈറ്റി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിഷവൃക്ഷം എന്ന നോവൽ രചിച്ചത് ഇവരിൽ ആര്?", options: ["രവീന്ദ്രനാഥ ടാഗോർ", "അരവിന്ദഘോഷ്", "ബിപിൻ ചന്ദ്രപാൽ", "ബങ്കിം ചന്ദ്ര ചാറ്റർജി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോക ടൂറിസം ഭൂപടത്തിൽ ഇടം നേടിയ കേരളത്തിലെ പ്രാചീന തുറമുഖം :", options: ["ബെലിറ്റ", "മുസിരിസ്", "നെൽക്കിണ്ട", "നൗറ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഏറ്റവും വ്യാപകമായി കാണപ്പെടുന്ന വനവിഭാഗം ഏത്?", options: ["ഉഷ്ണമേഖലാ ഇലപൊഴിയും വനങ്ങൾ", "ഉഷ്ണമേഖലാ നിത്യഹരിത വനങ്ങൾ", "ഉഷ്ണമേഖലാ മുൾക്കാടുകൾ", "പർവ്വത വനങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ബംഗാളിന്റെ ദുഃഖം എന്നറിയപ്പെടുന്ന നദി ഏത്?", options: ["ഗോദാവരി", "ദാമോദർ", "സോൺ", "കോസി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ അണുശക്തി നിലയം സ്ഥാപിച്ചത് എവിടെ?", options: ["കൽപ്പാക്കം", "നറോറ", "താരാപ്പൂർ", "കേരളം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഓസോൺ സ്ഥിതിചെയ്യുന്ന അന്തരീക്ഷപാളി ഏത്?", options: ["ട്രോപോസ്ഫിയർ", "സ്ട്രാറ്റോസ്ഫിയർ", "മെസോസ്ഫിയർ", "തെർമോസ്ഫിയർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അന്തരീക്ഷ മർദ്ദം അളക്കുന്നതിന് ഉപയോഗിക്കുന്ന ഉപകരണമേത്?", options: ["അനിമോ മീറ്റർ", "തെർമോമീറ്റർ", "മെർക്കുറി ബാരോമീറ്റർ", "വിൻഡ് വെയിൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോക ഭൗമദിനം ആഘോഷിക്കുന്നത് :", options: ["ജൂൺ 5", "മാർച്ച് 22", "ഡിസംബർ 11", "ഏപ്രിൽ 22"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പ്രശാന്ത ചന്ദ്ര മഹലനോബിസ് എന്ന ശാസ്ത്രജ്ഞനുമായി ബന്ധമില്ലാത്ത പ്രസ്താവന ഏത്?", options: ["ഇന്ത്യൻ ആസൂത്രണത്തിന്റെ ശില്പി", "എട്ടാം പഞ്ചവത്സര പദ്ധതിയിലാണ് മഹലനോബിസിന്റെ വികസന ആസൂത്രണ നയം മുന്നോട്ട് വെച്ചത്", "മഹലനോബിസ് കൽക്കട്ടയിൽ ഇന്ത്യൻ സ്റ്റാറ്റിസ്റ്റിക്കൽ ഇൻസ്റ്റിറ്റ്യൂട്ട് സ്ഥാപിച്ചു", "'സാംഖ്യ' എന്ന ജേണൽ ആരംഭിച്ചത് മഹലനോബിസാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂപരിഷ്കരണത്തിന്റെ 'ഭൂപരിധി നിശ്ചയിക്കൽ' എന്ന നടപടിയുമായി ബന്ധമുള്ള പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) ഭൂമിയിൽ അധ്വാനിക്കുന്നവരിൽ നിന്നും പാട്ടം ചുമത്തുക\n(ii) ഒരു വ്യക്തിയ്ക്ക് കൈവശം വെക്കാവുന്ന ഭൂമിയുടെ പരമാവധി അളവ് നിശ്ചയിക്കുക\n(iii) കാർഷിക ഉത്പാദനക്ഷമതയിലെ പ്രാദേശിക അസമത്വം വർദ്ധിപ്പിക്കുക\n(iv) ഭൂഉടമസ്ഥത കുറച്ചുപേരിൽ കേന്ദ്രീകരിക്കപ്പെടുന്നത് ഒഴിവാക്കുക", options: ["(i), (ii) ശരിയാണ്", "(iii), (iv) ശരിയാണ്", "(i), (iii) ശരിയാണ്", "(ii), (iv) ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "നിതി ആയോഗിന്റെ ഭരണ പരിഷ്കരണ വിഭാഗം, വിവിധ മേഖലകളിലെ ഭരണത്തിൽ ദീർഘകാലവും വ്യവസ്ഥാപിതവുമായ പരിവർത്തനത്തിന് ഉത്തരവാദിയാണ്. 2047-ലെ __________ എന്ന ലക്ഷ്യം കൈവരിക്കുന്നതിന് നിർണ്ണായകമായ ഘടനാപരവും പരസ്പര വിരുദ്ധമല്ലാത്തതുമായ പരിഷ്കാരങ്ങൾ നടപ്പിലാക്കുന്നതിനായി 2025 ഏപ്രിൽ 3 ന് ഈ വിഭാഗം സ്ഥാപിതമായി.", options: ["വികസിത് ഭാരത്", "പ്രതിരോധ ഭാരത്", "കാർഷിക ഭാരത്", "സേവന ഭാരത്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഉദാരവത്കരണവുമായി ബന്ധമില്ലാത്ത നയം ഏത്?", options: ["ഇറക്കുമതി ചുങ്കനിരക്ക് കുറച്ചുകൊണ്ടുവരിക", "ചെറുകിട വ്യവസായ മേഖലയിൽ മാത്രം ഉത്പാദിപ്പിച്ചിരുന്ന ഒട്ടേറെ വ്യവസായിക ഉത്പന്നങ്ങളുടെ സംവരണം ഗവൺമെന്റ് ഇല്ലാതാക്കി", "പൊതുമേഖലാ സ്ഥാപനങ്ങൾ സ്വകാര്യമേഖലയ്ക്ക് വിൽക്കുക", "കമ്പനി നികുതി നിരക്ക് കുറച്ചു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗാട്ട് എന്ന സംഘടനയുടെ പിൻഗാമിയായി 1995-ൽ നിലവിൽ വന്ന സംഘടന ഏത്?", options: ["ഇന്റർനാഷണൽ മോണിറ്ററി ഫണ്ട്", "ഏഷ്യൻ ഡവലപ്മെന്റ് ബാങ്ക്", "നബാർഡ്", "ലോക വ്യാപാര സംഘടന"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത വിപ്ലവത്തിന്റെ നേട്ടങ്ങളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["ഭക്ഷ്യധാന്യങ്ങളുടെ വില കുറഞ്ഞു", "കമ്പോള മിച്ചം വർദ്ധിച്ചു", "ഗോതമ്പു വിപ്ലവം എന്നറിയപ്പെട്ടു", "ഭക്ഷ്യധാന്യങ്ങളുടെ കാര്യത്തിൽ സ്വയംപര്യാപ്തത കൈവരിച്ചു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി കണ്ടെത്തുക :\n(i) ഭരണഘടന ലക്ഷ്യപ്രമേയം — ജവഹർലാൽ നെഹ്റു\n(ii) ഭരണഘടനാ നിർമ്മാണ സഭ സ്ഥിരം അധ്യക്ഷൻ — ഡോ. രാജേന്ദ്രപ്രസാദ്\n(iii) ഭരണഘടനാ ഡ്രാഫ്റ്റിംഗ് കമ്മിറ്റി (കരടു രൂപീകരണ സമിതി) അധ്യക്ഷൻ — സർദാർ പട്ടേൽ\n(iv) ഭരണഘടനാ നിർമ്മാണ സഭ താൽക്കാലിക അധ്യക്ഷൻ — ഡോ. സച്ചിദാനന്ദ സിൻഹ", options: ["(i), (ii), (iii)", "(i), (ii), (iv)", "(ii), (iii), (iv)", "(i), (iii), (iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ മൗലികാവകാശത്തെ സംബന്ധിച്ച് ഏറ്റവും ഉചിതമായ പ്രസ്താവന ഏതാണ്?", options: ["വ്യക്തിത്വ വികസനത്തിന് അടിസ്ഥാനമായ അവകാശങ്ങൾ", "ഒരു ജനാധിപത്യ പ്രക്രിയയിൽ ഇടപെടുന്നതിന് പൗരന് ലഭിക്കേണ്ട അവകാശങ്ങൾ", "ഒരു രാജ്യത്തെ ഭരണഘടനയിൽ ഉൾപ്പെടുത്തുകയും ഭരണഘടന സംരക്ഷിക്കുകയും ചെയ്യുന്ന അവകാശങ്ങൾ", "ഒരു പൗരസമൂഹജീവിതത്തിന് അടിസ്ഥാനമായ അവകാശങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ പാർലമെന്റിനെ കുറിച്ച് താഴെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായിട്ടുള്ള പ്രസ്താവനകൾ ഏതൊക്കെയാണ്?\n(i) ഇന്ത്യയുടെ കേന്ദ്ര നിയമനിർമ്മാണ സഭയാണ് ഇന്ത്യൻ പാർലമെന്റ്\n(ii) ഇന്ത്യൻ പാർലമെന്റ് ഒരു ദ്വിമണ്ഡല നിയമനിർമ്മാണ സഭയാണ്\n(iii) ഇന്ത്യൻ പാർലമെന്റിന്റെ ഉപരിസഭയാണ് ലോകസഭ\n(iv) സ്പീക്കർ രാജ്യസഭയുടെ എക്സ് ഒഫീഷ്യോ ചെയർമാനാണ്", options: ["എല്ലാ പ്രസ്താവനകളും ശരിയാണ്", "പ്രസ്താവന (i), (ii) ശരിയാണ്", "(i)-ാമത്തെ പ്രസ്താവന മാത്രമാണ് ശരി", "(i), (iii) പ്രസ്താവന മാത്രമാണ് ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഫെഡറൽ സംവിധാനത്തിൽ കേന്ദ്രവും സംസ്ഥാനങ്ങളും തമ്മിലും സംസ്ഥാനങ്ങൾ തമ്മിലും തർക്കങ്ങൾ ഉടലെടുത്താൽ അത്തരം പ്രശ്നങ്ങൾ പരിഹരിക്കുന്നതിനുള്ള സുപ്രീം കോടതിയുടെ അധികാരമാണ് :", options: ["അപ്പീൽ അധികാരം", "ഉപദേശക അധികാരം", "റിട്ടധികാരം", "ഉത്ഭവധികാരം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "രാഷ്ട്രപതിയുടെ വിവേചന അധികാരത്തിൽ ഉൾപ്പെടാത്തത് കണ്ടെത്തുക :", options: ["രാജ്യത്ത് ദേശീയ അടിയന്തരാവസ്ഥ പ്രഖ്യാപിക്കൽ", "മന്ത്രിസഭാ ഉപദേശം സ്വീകരിക്കാതെ തിരിച്ചയക്കൽ", "പാർലമെന്റിന്റെ ഇരുസഭകളും പാസ്സാക്കിയ (ധനബില്ല് ഒഴികെ) ബില്ലുകൾ ഒപ്പിടാതെ കൈവശം വെക്കൽ / തിരിച്ചയക്കൽ", "പൊതു തെരഞ്ഞെടുപ്പിനുശേഷം ഒരു പാർട്ടിക്കും / മുന്നണിക്കും വ്യക്തമായ ഭൂരിപക്ഷം ലഭിക്കാത്ത സാഹചര്യത്തിൽ പ്രധാനമന്ത്രിയെ തെരഞ്ഞെടുക്കൽ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന ഏത് പട്ടികയിലാണ് യൂണിയൻ ലിസ്റ്റിൽ ഉൾപ്പെട്ട വിഷയങ്ങൾ ശരിയായി ക്രമപ്പെടുത്തിയത്?", options: ["പോലീസ്, ആണവോർജ്ജം, റെയിൽവേ, ജയിൽ", "പ്രതിരോധം, ആണവോർജ്ജം, തുറമുഖങ്ങൾ, വിദേശകാര്യം", "റെയിൽവേ, പ്രതിരോധം, വിദേശകാര്യം, കൃഷി", "ആണവോർജ്ജം, വിദേശകാര്യം, റെയിൽവേ, പ്രാദേശിക ഗവൺമെന്റുകൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പ്രാദേശിക ഗവൺമെന്റുകൾക്ക് ഭരണഘടനാ അംഗീകാരം നൽകണമെന്ന് ശുപാർശ ചെയ്ത കമ്മിറ്റി :", options: ["സർക്കാരിയ കമ്മറ്റി", "മണ്ഡൽ കമ്മറ്റി", "പി.കെ. തൂംഗൻ കമ്മറ്റി", "ഗാഡ്ഗിൽ കമ്മറ്റി"], correctOptionIndex: 2 },
  // Q26–Q70 (Q41 & Q69 skipped: 'X' deleted in Code A Final Key)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ തെരഞ്ഞെടുപ്പ് കമ്മീഷന്റെ ചുമതലകളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["രാഷ്ട്രീയ പാർട്ടികൾക്ക് അംഗീകാരം നൽകൽ", "വോട്ടർ പട്ടിക പരിഷ്ക്കരിക്കൽ", "രാഷ്ട്രീയ പാർട്ടികൾക്കും സ്ഥാനാർത്ഥികൾക്കും ചിഹ്നം അനുവദിക്കൽ", "പ്രാദേശിക ഗവൺമെന്റു (സ്വയംഭരണ സ്ഥാപനങ്ങൾ) കളിലേക്കുള്ള തെരഞ്ഞെടുപ്പു നടത്തൽ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "പുനർനാമകരണം ചെയ്യപ്പെട്ട കേരള ഗവർണ്ണറുടെ ഔദ്യോഗിക വസതി ഇപ്പോൾ അറിയപ്പെടുന്നത് :", options: ["രാജ്ഭവൻ", "സൻസദ് ഭവൻ", "ലോക് ഭവൻ", "സംവിധാൻ സദൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ കേരളത്തിലെ ആരോഗ്യ മേഖലയെ സംബന്ധിച്ച് തെറ്റായ പ്രസ്താവന / പ്രസ്താവനകൾ കണ്ടെത്തുക :\n(i) കേരളത്തിലെ ശരാശരി ആയുർദൈർഘ്യം മറ്റു സംസ്ഥാനങ്ങളെ അപേക്ഷിച്ച് ഏറ്റവും ഉയർന്നതും ദേശീയ ശരാശരിയേക്കാൾ കൂടുതലുമാണ്\n(ii) കേരളത്തിലെ ശിശുമരണനിരക്ക് (IMR) ദേശീയ ശരാശരിയേക്കാൾ ഉയർന്നതാണ്\n(iii) 'ആശ്വാസം' എന്ന സംരംഭം ആർദ്രം മിഷന്റെ ഭാഗമായി വരുന്നതാണ്", options: ["(ii), (iii) എന്നിവ", "(i), (ii), (iii) എന്നിവ", "(ii) മാത്രം", "(iii) മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സമൂഹത്തിലെ പാർശ്വവൽക്കരിക്കപ്പെട്ട വിഭാഗങ്ങൾക്കായുള്ള 'ചങ്ങാതി' എന്ന പദ്ധതി താഴെ പറയുന്നവയിൽ ഏതു വിഭാഗത്തിന്റെ ഉന്നമനം ലക്ഷ്യമിട്ടുള്ളതാണ്?", options: ["പട്ടികജാതി വിഭാഗങ്ങൾക്കുള്ള പ്രത്യേക സാക്ഷരതാ പരിപാടി", "ട്രാൻസ്ജെൻഡറുകളുടെ തുടർവിദ്യാഭ്യാസം", "നാലാംതരം തുല്യതാ പരീക്ഷാ സഹായി", "കുടിയേറ്റ തൊഴിലാളികൾക്കുള്ള പ്രത്യേക സാക്ഷരതാ പരിപാടി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മഹാത്മാഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതിയിൽ\n(i) ഒരു സാമ്പത്തിക വർഷം 100 ൽ കുറയാത്ത തൊഴിൽദിനങ്ങളാണുള്ളത്\n(ii) 'കേരളാ ട്രൈബൽ പ്ലസ്' എന്ന പദ്ധതി MGNREGS കൂടാതെ അധികമായി പട്ടിക വർഗ്ഗ വിഭാഗങ്ങൾക്ക് തൊഴിലുറപ്പ് പ്രദാനം ചെയ്യുന്നു\n(iii) പത്തനംതിട്ട, മലപ്പുറം ജില്ലകളിലാണ് കേരളത്തിൽ ആദ്യഘട്ടത്തിൽ MGNREGS ആരംഭിച്ചത്", options: ["(i), (ii), (iii) എന്നിവ ശരിയാണ്", "(ii), (iii) എന്നിവ ശരിയാണ്", "(i), (ii) എന്നിവ ശരിയാണ്", "(i), (ii), (iii) എന്നിവ തെറ്റാണ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "വയോജനങ്ങളുടെ അവകാശങ്ങൾ സംരക്ഷിക്കുന്നതിനായി രാജ്യത്താദ്യമായി രൂപീകരിച്ച 'കേരള സംസ്ഥാന വയോജന കമ്മീഷന്റെ' ചെയർമാൻ ആരാണ്?", options: ["ശ്രീ. കെ. സോമപ്രസാദ്", "ജസ്റ്റിസ് അലക്സാണ്ടർ തോമസ്", "ശ്രീ. കെ.വി. മനോജ് കുമാർ", "ശ്രീമതി പി. സതീദേവി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പേശികളുടെ പ്രവർത്തനത്തെ ഏകോപിപ്പിക്കുകയും ശരീരത്തിന്റെ തുലനാവസ്ഥ നിലനിർത്തുകയും ചെയ്യുന്ന മസ്തിഷ്ക ഭാഗം :", options: ["സെറിബല്ലം", "സെറിബ്രം", "മെഡുല്ല ഒബ്ലോംഗേറ്റ", "തലാമസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹെപ്പറ്റൈറ്റിസ് ബി (Hepatitis B) പ്രധാനമായും ബാധിക്കുന്ന മനുഷ്യശരീരത്തിലെ അവയവം ഏതാണ്?", options: ["വൃക്ക", "കരൾ", "തലച്ചോറ്", "ശ്വാസകോശം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാർ നടപ്പിലാക്കിയ 'ആർദ്രം മിഷന്റെ' (Aardram Mission) പ്രധാന ലക്ഷ്യം എന്താണ്?", options: ["ഭവനരഹിതർക്ക് വീട് നൽകുക", "റോഡ് സുരക്ഷ ഉറപ്പാക്കുക", "സ്കൂളുകളിൽ ഡിജിറ്റൽ വിദ്യാഭ്യാസം പ്രോത്സാഹിപ്പിക്കുക", "പൊതുജനാരോഗ്യകേന്ദ്രങ്ങളെ ജനസൗഹൃദപരമാക്കുക"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഒരു ജീവിതശൈലി രോഗം (Lifestyle Disease) അല്ലാത്തത് ഏതാണ്?", options: ["അമിത രക്തസമ്മർദ്ദം", "പ്രമേഹം", "മലേറിയ", "ഹൃദയാഘാതം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വൈറ്റമിൻ ബി 1 ന്റെ കുറവ് മൂലം ഉണ്ടാകുന്ന രോഗം ഏത്?", options: ["പെല്ലഗ്ര", "ബെറിബെറി", "സ്കർവി", "വന്ധ്യത"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2030 ഓടെ കാർബൺ ബഹിർഗമനം കുറയ്ക്കുന്നതിനായി ഇന്ത്യ പ്രഖ്യാപിച്ച പദ്ധതി ഏത്?", options: ["നെറ്റ് സീറോ എമിഷൻ", "നാഷണലി ഡിറ്റർമിൻഡ് കോൺട്രിബ്യൂഷൻ (NDC)", "ഗ്രീൻ ഇന്ത്യ മിഷൻ", "ഹരിത കേരളം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നതിൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) ഊഷ്മാവ് കൂടിയാൽ ദ്രാവകങ്ങളുടെ പ്രതലബലം കുറയുന്നു\n(ii) ഒരേ തരം തന്മാത്രകൾ തമ്മിലുള്ള ആകർഷണമാണ് കൊഹിഷൻ\n(iii) കാപ്പിലറി ട്യൂബിൽ വെള്ളം എടുത്താൽ കേശിക ഉയർച്ചയാണ് ഉണ്ടാകുന്നത്", options: ["(i), (ii) ശരിയാണ്", "എല്ലാം ശരിയാണ്", "(ii), (iii) ശരിയാണ്", "(i), (iii) ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വ്യാസം 20 സെന്റീമീറ്റർ ഉള്ള ദർപ്പണത്തിന്റെ ഫോക്കസ് ദൂരം എത്രയാണ്?", options: ["10 സെന്റീമീറ്റർ", "10 മീറ്റർ", "5 സെന്റീമീറ്റർ", "5 മീറ്റർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ ഒരു പ്രസ്താവനയും ഒരു കാരണവും നൽകിയിരിക്കുന്നു. (A), (B), (C), (D) ഇവയിൽ നിന്നും ശരിയായത് തെരഞ്ഞെടുക്കുക :\nപ്രസ്താവന : ഗുരുത്വാകർഷണം മൂലമുള്ള ത്വരണത്തിന്റെ മൂല്യം ഭൂമധ്യരേഖയിൽ കുറവും ധ്രുവങ്ങളിൽ കൂടുതലും ആയിരിക്കും\nകാരണം : ഭൂമധ്യരേഖയിലെ ഭൂമിയുടെ ആരം കൂടുതലും ധ്രുവങ്ങളിലെ ഭൂമിയുടെ ആരം കുറവും ആണ്", options: ["പ്രസ്താവന ശരിയാണ് എന്നാൽ കാരണം തെറ്റാണ്", "കാരണം ശരിയാണ് എന്നാൽ പ്രസ്താവന തെറ്റാണ്", "പ്രസ്താവനയും കാരണവും ശരിയാണ് എന്നാൽ പ്രസ്താവനയുടെ ശരിയായ വിശദീകരണമല്ല നൽകിയിരിക്കുന്ന കാരണം", "പ്രസ്താവനയും കാരണവും ശരിയാണ് എന്നാൽ പ്രസ്താവനയുടെ ശരിയായ വിശദീകരണമാണ് നൽകിയിരിക്കുന്ന കാരണം"], correctOptionIndex: 3 },
  // Q41 skipped ('X' deleted in Code A Final Key)
  { subjectCode: "general-knowledge", questionMl: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g); ΔH = −92.38 kJ/mol എന്ന സന്തുലിത രാസപ്രവർത്തനത്തെക്കുറിച്ചുള്ള പ്രസ്താവനകളിൽ ഏതാണ് ശരി?\n(i) ഇത് ഒരു താപമോചക രാസപ്രവർത്തനമാണ്\n(ii) ഉന്നത ഊഷ്മാവിൽ കൂടുതൽ NH₃ ഉത്പാദിപ്പിക്കപ്പെടുന്നു\n(iii) ഉയർന്ന മർദ്ദത്തിൽ കൂടുതൽ NH₃ ഉത്പാദിപ്പിക്കപ്പെടുന്നു", options: ["എല്ലാം ശരിയാണ്", "(i), (ii) മാത്രം ശരിയാണ്", "(i), (iii) മാത്രം ശരിയാണ്", "തന്നിരിക്കുന്നവയിൽ ഒന്നും ശരിയല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന മെറ്റൽ ഓക്സൈഡ് - സ്വഭാവ ജോഡിയിൽ തെറ്റായത് ഏത്?", options: ["MgO - ബേസിക്", "Na₂O - അസിഡിക്", "Al₂O₃ - ആംഫോടെറിക്", "ZnO - ആംഫോടെറിക്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു മൂലകത്തിന്റെ അറ്റോമിക ഭാരം പൂർണ്ണ സംഖ്യ ആകണമെന്നില്ല കാരണം :", options: ["മൂലകങ്ങൾക്ക് ഐസോടോപ്പുകൾ ഉണ്ട്", "മൂലകങ്ങൾക്ക് അലോട്രോപ്പുകൾ ഉണ്ട്", "ആറ്റങ്ങൾക്ക് ഇലക്ട്രോണുകൾ ഉണ്ട്", "ആറ്റങ്ങളെ വീണ്ടും വിഭജിക്കാം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "വേൾഡ് ഹെൽത്ത് ഓർഗനൈസേഷൻ റിപ്പോർട്ട് പ്രകാരം ഗുണനിലവാരമില്ലാത്ത ഓറൽ കഫ് സിറപ്പിൽ അടങ്ങിയിട്ടുള്ള വിഷകരമായ സംയുക്തം :", options: ["എഥനോൾ", "എഥനോയിക് ആസിഡ്", "ഡൈക്ലോറോ എഥിലീൻ", "ഡൈ എഥിലീൻ ഗ്ലൈക്കോൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മലയാളത്തിലെ തനത് നാടകവേദിയ്ക്ക് തനതായ സംഭാവന നല്കിയ കലാകാരനാണ് :", options: ["കാവാലം നാരായണപ്പണിക്കർ", "തോപ്പിൽ ഭാസി", "എം.ടി. വാസുദേവൻ നായർ", "വി.ടി. ഭട്ടതിരിപ്പാട്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നാടൻ ജീവിതത്തിന്റെ ഇടർച്ചയും പതർച്ചയും ആവിഷ്ക്കരിക്കുന്ന 'ഇരവിക്കുട്ടിപ്പിള്ള പോര്' ഏത് വിഭാഗത്തിൽപ്പെടുന്ന നാടൻപാട്ടാണ്?", options: ["വടക്കൻ പാട്ട്", "കത്ത് പാട്ട്", "കാത്കുത്ത് പാട്ട്", "തെക്കൻ പാട്ട്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "'ഏറിയ ദുഃഖത്തിലും ജീവിതോല്ലാസത്തിന്റെ വേരുറപ്പിവിടേപ്പോൾക്കാണുമോ വേറെങ്ങാനും?' — ഈ വരികൾ രചിച്ച കവി ആരാണ്?", options: ["വയലാർ രാമവർമ്മ", "വൈലോപ്പിള്ളി ശ്രീധരമേനോൻ", "പി. കുഞ്ഞിരാമൻ നായർ", "ഒ.എൻ.വി. കുറുപ്പ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ൽ പദ്മഭൂഷൺ ബഹുമതി ലഭിച്ച മലയാളിയായ കായികതാരം ആരാണ്?", options: ["ഐ.എം. വിജയൻ", "സഞ്ജു സാംസൺ", "പി.ആർ. ശ്രീജേഷ്", "സജൻ പ്രകാശ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയേത്?\n(i) ബാനുമുഷ്താഖിന്റെ ചെറുകഥാ സമാഹാരമായ 'ഹാർട്ട് ലാംപ്' 2025-ലെ ഇന്റർനാഷണൽ ബുക്കർ സമ്മാനം നേടി\n(ii) കെ.ആർ. മീരയുടെ നോവലായ 'കലാച്ചി' 2025-ലെ ജ്ഞാനപീഠം പുരസ്കാരം നേടി\n(iii) ഇ. സന്തോഷ് കുമാറിന്റെ നോവലായ തപോമയിയുടെ അച്ഛൻ 2025-ലെ വയലാർ പുരസ്കാരം നേടി\n(iv) ആർ. രാജശ്രീയുടെ നോവലായ 'ആത്രേയകം' 2025-ലെ എഴുത്തച്ഛൻ പുരസ്കാരം നേടി", options: ["(i) ഉം (ii) ഉം ശരിയാണ്", "(ii) ഉം (iii) ഉം ശരിയാണ്", "(i) ഉം (iii) ഉം ശരിയാണ്", "(i) ഉം (iv) ഉം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സംഖ്യയുടെ 20% 36 ആയാൽ 30% എത്ര?", options: ["48", "54", "57", "60"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5^(1/3) × (125)^(2/3) =", options: ["5^(3/5)", "5", "5^(2/5)", "5^(7/3)"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(4 + 6) × 5 − 3 × (2 + 8) =", options: ["20", "21", "24", "23"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(1/2 × 1/2 − 1/4 × 1/4) / (1/2 + 1/4) =", options: ["1/2", "1/4", "1/8", "1/10"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "a : b = 2 : 7 ആയാൽ (a/b) : (b/a) =", options: ["4 : 49", "49 : 4", "2 : 7", "7 : 2"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ശ്രേണിയിലെ അടുത്ത സംഖ്യ ഏത്?\n10, 13, 17, 22, ____", options: ["25", "26", "28", "29"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക :", options: ["11", "23", "47", "63"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "സമയം 7:30 ആകുമ്പോൾ ക്ലോക്കിലെ മിനിറ്റ് സൂചിയ്ക്കും മണിക്കൂർ സൂചിയ്ക്കും ഇടയ്ക്കുള്ള കോണളവ് :", options: ["32°", "43°", "45°", "46°"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "8 : 511 :: 10 :", options: ["911", "999", "811", "899"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "100-നും 150-നും ഇടയിലുള്ള ഒറ്റ സംഖ്യകളുടെ തുക :", options: ["3000", "3225", "3025", "3125"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "The weather was extremely bad. ______ the match was not cancelled.", options: ["Therefore", "Although", "Nevertheless", "Moreover"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Which of the following statements is not correct?", options: ["Hundred rupees is not a big amount", "The furniture was bought from Paris", "Every School and College have a play ground", "The children, as well as the teacher have left"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Radhika will attain good marks, ______?", options: ["Won't she?", "Can't she?", "Will she?", "Can she?"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Vishal's father is going abroad ______ a month.", options: ["Since", "In", "At", "For"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Rakesh ______ an appointment to see the doctor. It is at 11 a.m. tomorrow.", options: ["Has made", "Make", "Makes", "Made"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Which of the following words is the antonym of “Optimism”?", options: ["Scepticism", "Pessimism", "Fanaticism", "Philanthropism"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Which of the following idiomatic expressions has the meaning “to reveal the secret”?", options: ["To spill the beans", "At the drop of a hat", "A bolt from the blue", "Call a spade a spade"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Find out the correctly spelt word :", options: ["Accomodation", "Acommodation", "Accommadation", "Accommodation"], correctOptionIndex: 3 },
  // Q69 skipped ('X' deleted in Code A Final Key)
  { subjectCode: "general-english", questionMl: "One who is devoted to the pleasure of eating and drinking :", options: ["Fugitive", "Cynic", "Vagabond", "Epicure"], correctOptionIndex: 3 },
  // Q71–Q80 (page 796; Q76 skipped: 'X' deleted in Code A Final Key)
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദമേത്?", options: ["ഐകമത്യം", "ഐക്യമത്യം", "ഐൈക്യമത്യം", "ഐെകമത്യം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "“A birds eye view” – എന്നതിനു തുല്യമായ മലയാള വാക്യം :", options: ["ഒരു പക്ഷി വീക്ഷണം", "ഒരു വിഹഗ വീക്ഷണം", "ഒരു പക്ഷിയുടെ കാഴ്ച", "പക്ഷിയുടെ കണ്ണിലൂടെ കാണുക"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ചേർത്തെഴുതുക :\nഎൻ + കിൽ", options: ["എങ്കിൽ", "എൻകിൽ", "എന്നിൽ", "എങ്കൽ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെ തന്നിട്ടുള്ളവയിൽ പൂജകബഹുവചനം ഏത്?", options: ["പൂച്ചകൾ", "വൈദ്യർ", "മരങ്ങൾ", "അമ്മമാർ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "“നദി” എന്നർത്ഥം വരുന്ന പദമേത്?", options: ["വാരിധി", "മേദിനി", "തടിനി", "പഞ്ചമി"], correctOptionIndex: 2 },
  // Q76 skipped ('X' deleted in Code A Final Key)
  { subjectCode: "regional-language", questionMl: "“രണ്ടു തലയും കൊള്ളുത്തുക” – ഈ ശൈലിയുടെ അർത്ഥം എന്ത്?", options: ["മരണക്രിയ ചെയ്യുക", "അഹങ്കാരം പറയുക", "ആജ്ഞാപിക്കുക", "ഏഷണി പറയുക"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ വാക്യം ഏത്?", options: ["രാമനും രാജനും തമ്മിൽ പരസ്പരം കലഹമുണ്ടാക്കുന്നു", "രാമനും രാജനും തമ്മിൽ പരസ്പരം കലഹിക്കാറുണ്ട്", "രാമനും രാജനും തമ്മിൽ കലഹമുണ്ടാക്കുന്നു", "രാമനും രാജനും തമ്മിൽ പരസ്പരം കലഹിക്കാമോ?"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "വിലമതിക്കാൻ വയ്യാത്തത് - ഒറ്റപ്പദം എഴുതുക :", options: ["അമൂല്യം", "മൂല്യമറ്റത്", "മൂല്യം", "സമൂലം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "സ്ത്രീലിംഗ ശബ്ദമേത്?", options: ["മനുഷ്യൻ", "പൊതുവാൾ", "രാജ്ഞി", "മകൻ"], correctOptionIndex: 2 },
  // Q86–Q95 (pages 797–798, RTI Act & Human Rights)
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ സുരക്ഷയെ ബാധിക്കുന്ന വിവരങ്ങൾ വിവരാവകാശ നിയമത്തിന്റെ പരിധിയിൽ വരുകയില്ല എന്ന് നിഷ്കർഷിക്കുന്ന വിവരാവകാശ നിയമത്തിലെ വകുപ്പ് ഏതാണ്?", options: ["സെക്ഷൻ 7", "സെക്ഷൻ 18", "സെക്ഷൻ 8 (1) (a)", "സെക്ഷൻ 19"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ വിവരാവകാശ നിയമം പ്രാബല്യത്തിൽ വന്നത് എന്നാണ്?", options: ["നവംബർ 12, 2005", "ഡിസംബർ 10, 2005", "ആഗസ്റ്റ് 12, 2005", "ഒക്ടോബർ 12, 2005"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ കേന്ദ്ര വിവരാവകാശ കമ്മീഷന്റെ ആസ്ഥാനം സ്ഥിതിചെയ്യുന്നത് എവിടെയാണ്?", options: ["ന്യൂഡൽഹി", "മുംബൈ", "കൊൽക്കത്ത", "ചെന്നൈ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ മനുഷ്യാവകാശ ദിനമായി ആചരിക്കുന്നത് എന്നാണ്?", options: ["ജനുവരി 10", "ഏപ്രിൽ 10", "ഡിസംബർ 10", "ജൂൺ 10"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമപ്രകാരം ജീവന്റെയോ, സ്വാതന്ത്ര്യത്തേയോ സംബന്ധിച്ച വിവരങ്ങൾ അറിയാൻ അപേക്ഷ സമർപ്പിച്ചാൽ, മറുപടി നൽകേണ്ട സമയ പരിധി എത്രയാണ്?", options: ["48 മണിക്കൂർ", "24 മണിക്കൂർ", "12 ദിവസം", "10 ദിവസം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ (NHRC) രൂപീകരിക്കപ്പെട്ട വർഷം ഏതാണ്?", options: ["1992", "1993", "1996", "1997"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ കുട്ടികളുടെ അവകാശങ്ങളെപ്പറ്റി പ്രതിപാദിക്കുന്ന കരാർ ഏതാണ്?", options: ["CRC", "UNFCCC", "CEDAW", "CAT"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹ്യൂമൻ റൈറ്റ് വാച്ചിന്റെ (Human Rights Watch) ആസ്ഥാനം സ്ഥിതിചെയ്യുന്നത് എവിടെയാണ്?", options: ["ലണ്ടൻ", "ന്യൂസിലാന്റ്", "പാരീസ്", "ന്യൂയോർക്ക്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യാവകാശങ്ങളുടെ സാർവത്രിക പ്രഖ്യാപനത്തിൽ (UDHR) എത്ര അനുച്ഛേദങ്ങൾ ഉണ്ട്?", options: ["30", "32", "35", "38"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർമാൻ ആരായിരുന്നു?", options: ["ജസ്റ്റിസ് പി. രാമസുബ്രഹ്മണ്യൻ", "ജസ്റ്റിസ് രംഗനാഥ മിശ്ര", "ജസ്റ്റിസ് ജെ.എസ്. വർമ്മ", "ജസ്റ്റിസ് അരുൺ കുമാർ മിശ്ര"], correctOptionIndex: 1 },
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
      titleEn: "Kerala PSC APO / 10th Mains 2026 (038/2026-M)",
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
