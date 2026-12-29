import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC Ex-Servicemen 2023 (138/2023-M Final Key)";
const EXAM_YEAR = 2023;
const MOCK_TEST_TITLE =
  "LDC Ex-Servicemen 2023 (138/2023-M) — Official PYQ Mock Test (95 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 200–218, Code A).
// Post: Lower Division Clerk (Ex-Servicemen), Sergeant - Various (02/08/2023).
// Official Final Answer Key (page 218, Code A). Duration: 90 min.
// Excluded: 4 deleted questions ('X' in Final Key Code A: Q4, Q10, Q32, Q75) + 1 contour diagram question (Q6).
const QUESTIONS = [
  // Q1–Q17 (pages 200–203; Q4=X, Q6=diagram, Q10=X skipped)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ വിവിധ കമ്മീഷനുകളും അംഗങ്ങളും:\n(1) ബി.എൻ. ഭട്ടനഗർ — ഡോ. രാജാരാമണ്ണ — ലക്ഷ്മണസ്വാമി മുതലിയാർ\n(2) വി.പി. മേനോൻ — ഫസൽ അലി — കെ.എം. പണിക്കർ\n(3) ഗുൽസരിലാൽ നന്ദ — ടി.ടി. കൃഷ്ണമാചാരി — സി.ഡി. ദേശ്മുഖ്\nഇവയിൽ ശരിയായത് ഏത്?", options: ["(1) മാത്രം", "(2) മാത്രം", "(3) മാത്രം", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "(1) ടെന്നീസ് കോർട്ട് പ്രതിജ്ഞ\n(2) ബോസ്റ്റൺ ടീ പാർട്ടി\n(3) രക്തരൂക്ഷിത ഞായറാഴ്ച\n(4) ബോക്സർ കലാപം\nഇവയിൽ 'രക്തരൂക്ഷിത ഞായറാഴ്ച' ഏതു വിപ്ലവവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["റഷ്യൻ വിപ്ലവം", "ഫ്രഞ്ച് വിപ്ലവം", "അമേരിക്കൻ വിപ്ലവം", "ചൈനീസ് വിപ്ലവം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "(1) പെൻഗംഗ\n(2) തുംഗഭദ്ര\n(3) ദാമോദർ\n(4) തിസ്ത\nഇന്ത്യയിലെ ചില നദികളാണിവ. ഇതിൽ ഗോദാവരിയുടെ പോഷകനദി ഏത്?", options: ["(2)", "(4)", "(1)", "(3)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "1947 ൽ കെ. കേളപ്പന്റെ അദ്ധ്യക്ഷതയിൽ ഐക്യകേരള പ്രമേയം പാസ്സാക്കിയ കൺവൻഷൻ നടന്നതെവിടെ?", options: ["കോഴിക്കോട്", "തൃശ്ശൂർ", "തലശ്ശേരി", "ഒറ്റപ്പാലം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "(1) അലഹബാദ് — ഹാൽദിയ\n(2) സാദിയ — ധുബ്രി\n(3) കോട്ടപ്പുറം — കൊല്ലം\n(4) കാക്കിനട — പുതുച്ചേരി\nഇന്ത്യയിലെ ചില ദേശീയ ജലപാതകളാണിവ. ഇതിൽ NW-1 ഏത്?", options: ["(4)", "(2)", "(3)", "(1)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "(1) ലണ്ടൻ മിഷൻ സൊസൈറ്റി (LMS)\n(2) ചർച്ച് മിഷൻ സൊസൈറ്റി (CMS)\n(3) ബാസൽ ഇവാഞ്ചലിക്കൽ മിഷൻ (BEM)\nമലബാർ മേഖലയിലെ വിദ്യാഭ്യാസ പ്രവർത്തനങ്ങൾക്ക് ഇവരിൽ ആരാണ് നേതൃത്വം നൽകിയത്?", options: ["(1) മാത്രം", "(1) ഉം (2) ഉം ചേർന്ന്", "(3) മാത്രം", "(2) മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2021 ആഗസ്റ്റിൽ ഇന്ത്യൻ പ്രധാനമന്ത്രി അദ്ധ്യക്ഷത വഹിച്ച അന്താരാഷ്ട്രഘടകം ഇവയിൽ ഏതാണ്?", options: ["UN രക്ഷാസമിതി", "UN സെക്രട്ടേറിയറ്റ്", "UN ജനറൽ അസംബ്ലി", "ലോകബാങ്ക്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "(1) സിയാൽ (CIAL)\n(2) ഹിൻഡാൽകോ (HINDALCO)\n(3) കൊച്ചി മെട്രോ (KMRL)\n(4) ഫിലിപ്പ് കാർബൺ ബ്ലാക്ക് ലിമിറ്റഡ് (PCBL)\nഊർജ്ജ സ്രോതസ്സിന്റെ അടിസ്ഥാനത്തിൽ ഇവയിൽ ഒരു സ്ഥാപനം വ്യത്യസ്തമാണ്. ഏത്?", options: ["(3)", "(4)", "(1)", "(2)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പൗരസ്വാതന്ത്ര്യത്തിനും ജനായത്തഭരണത്തിനും വേണ്ടി നടത്തിയ സമരം ഇവയിൽ ഏതാണ്?\n(1) നിവർത്തന പ്രക്ഷോഭം\n(2) ഈഴവ മെമ്മോറിയൽ\n(3) പുന്നപ്ര വയലാർ കലാപം\n(4) അഞ്ചുതെങ്ങ് കലാപം", options: ["(4)", "(2)", "(1)", "(3)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിട്ടുള്ളവയിൽ റാബി വിളയിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["കരിമ്പ്", "ഗോതമ്പ്", "പുകയില", "കടുക്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ പ്രധാന ഇരുമ്പയിര് ഖനനമേഖലകൾ താഴെതന്നിരിക്കുന്നു :\n(1) ഒഡീഷ — സുന്ദർഗഡ്\n(2) കർണ്ണാടകം — നീലഗിരി\n(3) തമിഴ്നാട് — സേലം\n(4) ഝാർഖണ്ഡ് — സിംഗ്ഭും\nമുകളിൽ തന്നിട്ടുള്ളവയിൽ തെറ്റായ ജോഡി ഏത്?", options: ["(1), (3) എന്നിവ", "(2) മാത്രം", "(3), (4) എന്നിവ", "(4) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിട്ടുള്ളവയിൽ പാരമ്പര്യേതര ഊർജ്ജസ്രോതസ്സുകളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["സൗരോർജ്ജം", "കാറ്റിൽ നിന്നുള്ള ഊർജ്ജം", "പെട്രോളിയം", "തിരമാലയിൽ നിന്നുള്ള ഊർജ്ജം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോക വ്യാപാര സംഘടനയുമായി ബന്ധപ്പെട്ട് താഴെതന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായിട്ടുള്ളത് ഏതൊക്കെ?\n(1) 1995 ജനുവരി 1 ന് ജനീവ ആസ്ഥാനമാക്കി നിലവിൽ വന്നു\n(2) ലോക വ്യാപാര സംഘടനയുടെ സ്ഥാപകരാജ്യങ്ങളിൽ ഒന്നാണ് ഇന്ത്യ\n(3) 2015 ഏപ്രിലിലെ കണക്കനുസരിച്ച് 171 രാജ്യങ്ങൾ അംഗങ്ങളാണ്", options: ["(1), (2), (3) എന്നിവ", "(1), (3) എന്നിവ", "(2) മാത്രം", "(1), (2) എന്നിവ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിട്ടുള്ളവയിൽ ഹരിതവിപ്ലവത്തിന്റെ നേട്ടങ്ങളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["ഭക്ഷ്യധാന്യങ്ങളുടെ ഉല്പാദനം വർദ്ധിച്ചു", "ഭക്ഷ്യധാന്യങ്ങളുടെ വില കുറഞ്ഞു", "വൻകിട കർഷകരും ചെറുകിട കർഷകരും തമ്മിലുള്ള അന്തരം വർദ്ധിച്ചു", "ഭക്ഷ്യധാന്യങ്ങൾ കരുതൽ ശേഖരമായി സംരക്ഷിക്കാൻ സാധിച്ചു"], correctOptionIndex: 2 },
  // Q18–Q42 (pages 204–207; Q32=X skipped)
  { subjectCode: "current-affairs", questionMl: "2020 ഏപ്രിൽ 1 ലെ ബാങ്ക് ലയനത്തിൽ പഞ്ചാബ് നാഷണൽ ബാങ്കിൽ ലയിച്ച ബാങ്കുകൾ ഏതൊക്കെയാണ്?", options: ["ഓറിയന്റൽ ബാങ്ക് ഓഫ് കൊമേഴ്സും യുണൈറ്റഡ് ബാങ്ക് ഓഫ് ഇന്ത്യയും", "ആന്ധ്രാ ബാങ്കും കോർപ്പറേഷൻ ബാങ്കും", "സിൻഡിക്കേറ്റ് ബാങ്കും അലഹബാദ് ബാങ്കും", "ഓറിയന്റൽ ബാങ്ക് ഓഫ് കൊമേഴ്സും ആന്ധ്രാ ബാങ്കും"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിൽ ആദ്യമായി ഡിജിറ്റൽ ബജറ്റ് അവതരിപ്പിച്ച കേന്ദ്ര ധനകാര്യമന്ത്രി ആര്?", options: ["അരുൺ ജയ്റ്റ്ലി", "മൻ മോഹൻ സിംഗ്", "പ്രണബ് മുഖർജി", "നിർമ്മല സീതാരാമൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒന്നാം പാർലമെന്റിലെ ഏറ്റവും വലിയ ഒറ്റ കക്ഷിയായിരുന്നു :", options: ["ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ്സ്", "ഭാരതീയ ജനതാ പാർട്ടി", "കമ്മ്യൂണിസ്റ്റ് പാർട്ടി ഓഫ് ഇന്ത്യ", "ബഹുജൻ സമാജ് പാർട്ടി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനയുടെ 356-ാം വകുപ്പ് പ്രയോഗിക്കുന്നത് :", options: ["സംസ്ഥാന ഗവൺമെന്റുകളെ പിരിച്ചുവിടാൻ", "കേന്ദ്ര ഗവൺമെന്റിന്റെ കടമെടുക്കലിന്", "സംസ്ഥാനത്ത് അടിയന്തരാവസ്ഥ പ്രഖ്യാപിക്കാൻ", "ധനകാര്യ അടിയന്തരാവസ്ഥ പ്രഖ്യാപിക്കാൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഡോ. പി.എം. മുബാറക്ക് പാഷ ഏത് സർവ്വകലാശാലയുടെ വൈസ് ചാൻസലർ ആണ്?", options: ["മഹാത്മാഗാന്ധി യൂണിവേഴ്സിറ്റി", "കേരള കലാമണ്ഡലം", "കണ്ണൂർ സർവ്വകലാശാല", "ശ്രീനാരായണ ഗുരു ഓപ്പൺ സർവ്വകലാശാല"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കൃഷി വകുപ്പിന്റെ നേതൃത്വത്തിൽ കാലാവസ്ഥാ അനുരൂപ കൃഷി മാതൃകാ പദ്ധതി (2020) ആരംഭിച്ച പ്രദേശം :", options: ["കുട്ടനാട് (ആലപ്പുഴ)", "മൺറോതുരുത്ത് (കൊല്ലം)", "ആറളം (കണ്ണൂർ)", "നെന്മാറ (പാലക്കാട്)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ധർമടം നിയമസഭാ മണ്ഡലം ഏതു ജില്ലയിലാണ്?", options: ["കാസർഗോഡ്", "വയനാട്", "കണ്ണൂർ", "എറണാകുളം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഓർഡിനൻസ് പുറപ്പെടുവിക്കാനുള്ള അവകാശം നിക്ഷിപ്തമായിരിക്കുന്നത് :", options: ["ഗവർണ്ണർക്ക്", "നിയമസഭയ്ക്ക്", "മുഖ്യമന്ത്രിക്ക്", "സ്പീക്കർക്ക്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "വിക്ടേഴ്സ് ചാനലിൽ സംപ്രേക്ഷണം ചെയ്യുന്ന 'കിളിക്കൊഞ്ചൽ' എന്ന വിനോദ വിജ്ഞാന പരിപാടിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?", options: ["6 മുതൽ 15 വയസ്സുവരെയുള്ള കുട്ടികൾക്ക്", "3 മുതൽ 6 വയസ്സുവരെയുള്ള കുട്ടികൾക്ക്", "17 വയസ്സുവരെയുള്ള കുട്ടികൾക്ക്", "ഭിന്നശേഷിക്കാരായ കുട്ടികൾക്ക്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഒളിമ്പിക്സ് മെഡൽ ജേതാവ് പി.ആർ. ശ്രീജേഷിന് സംസ്ഥാന സർക്കാർ സ്ഥാനക്കയറ്റം നൽകിയത് :", options: ["കൃഷി വകുപ്പിൽ ജോയിന്റ് ഡയറക്ടറായി", "വ്യവസായ വകുപ്പിൽ ഡയറക്ടറായി", "പോലീസ് സേനയിൽ അസിസ്റ്റന്റ് കമ്മീഷണറായി", "വിദ്യാഭ്യാസ വകുപ്പിൽ ജോയിന്റ് ഡയറക്ടറായി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "UNO യുടെ ഇന്റർ ഗവൺമെന്റൽ പാനൽ ഓൺ ക്ലൈമേറ്റ് ചെയ്ഞ്ചിന്റെ അടുത്തിടെ പുറത്തിറങ്ങിയ റിപ്പോർട്ട് :", options: ["പതിനാലാമത്", "ആറാമത്", "നാലാമത്", "ഒൻപതാമത്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2020 വർഷത്തെ പരിസ്ഥിതി ദിനത്തിന്റെ മുഖ്യ പ്രമേയമായിരുന്നു :", options: ["ജൈവ വൈവിധ്യത്തെ ആഘോഷിക്കുക", "ജീവജാതി വൈവിധ്യത്തെ പ്രോത്സാഹിപ്പിക്കുക", "ജനിതക വൈവിധ്യത്തെ തിരിച്ചറിയുക", "ആവാസ വ്യവസ്ഥാ വൈവിധ്യം കാത്തുസൂക്ഷിക്കുക"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മൗലികാവകാശങ്ങളുടെ ശില്പി:", options: ["ജവഹർലാൽ നെഹ്റു", "ലാൽ ബഹദൂർ ശാസ്ത്രി", "സർദാർ വല്ലഭായ് പട്ടേൽ", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ആദ്യ സ്പൈസസ് പാർക്ക് സ്ഥിതിചെയ്യുന്നത് :", options: ["പുറ്റടി (ഇടുക്കി)", "ആറളം (കണ്ണൂർ)", "ഉടുമ്പന്നൂർ (ഇടുക്കി)", "ആറന്മുള (പത്തനംതിട്ട)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "P S C ചെയർമാനെയും അംഗങ്ങളെയും നിയമിക്കുന്നത് :", options: ["മുഖ്യമന്ത്രി", "സ്പീക്കർ", "ചീഫ് ജസ്റ്റിസ്", "ഗവർണ്ണർ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കോവിഡ് -19 രോഗപ്രതിരോധത്തിന് റഷ്യ വികസിപ്പിച്ച വാക്സിൻ ഏത്?", options: ["മോഡേണ", "ഫൈസർ", "സ്പുട്നിക്", "കോവാക്സിൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗോയിറ്റർ എന്ന രോഗാവസ്ഥ ഏത് ധാതുവിന്റെ അഭാവം കൊണ്ടാണ് ഉണ്ടാകുന്നത്?", options: ["അയൊഡിൻ", "സിങ്ക്", "സോഡിയം", "ഇരുമ്പ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ആരോഗ്യവാനായ ഒരാളുടെ രക്തസമ്മർദ്ദ നിരക്ക് എത്ര?", options: ["80/120 mm/Hg", "60/110 mm/Hg", "120/80 mm/Hg", "90/100 mm/Hg"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ശരിയല്ലാത്ത ജോഡി ഏത്?", options: ["ജീവകം എ — റെറ്റിനോൾ", "ജീവകം സി — റൈബോഫ്ലാവിൻ", "ജീവകം ബി₁ — തയാമിൻ", "ജീവകം ഇ — ടോക്കോഫെറോൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഹൃദയ സംബന്ധമായ തകരാറുള്ള കുട്ടികൾക്ക് അടിയന്തര ശസ്ത്രക്രിയയും പരിചരണവും ലഭ്യമാക്കുന്ന കേരള സർക്കാരിന്റെ പദ്ധതി :", options: ["അമൃതം ആരോഗ്യം", "മൃതസഞ്ജീവനി", "ഹൃദ്യം", "ആർദ്രം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിൽ കോവിഡ് 19 സ്ഥിരീകരിച്ച ആദ്യ ജില്ല :", options: ["ചെന്നൈ", "തൃശ്ശൂർ", "ഗുണ", "നാഗ്പ്പൂർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ അയഡിന്റെ അപര്യാപ്തതകൊണ്ടുണ്ടാകുന്ന ആരോഗ്യപ്രശ്നങ്ങൾ :\n(i) ഗോയിറ്റർ\n(ii) ക്രെറ്റിനിസം\n(iii) ഹൈപ്പോതൈറോയിഡിസം", options: ["(i) മാത്രം", "(i), (ii)", "(iii) മാത്രം", "(i), (ii), (iii)"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ടി.പി.ആർ. (TPR) ന്റെ പൂർണ്ണരൂപം :", options: ["ടോട്ടൽ പോസിറ്റിവിറ്റി റേറ്റ്", "ടെസ്റ്റ് പോസിറ്റിവിറ്റി റേറ്റ്", "ടെസ്റ്റ് പോസിറ്റിവിറ്റി റേഷ്യോ", "ടോട്ടൽ പേഷ്യന്റ് റേറ്റ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1 Kg മാസുള്ള വസ്തുവിൻമേൽ ഭൂമി പ്രയോഗിക്കുന്ന ആകർഷണ ബലത്തിന് തുല്യമായ ബലമാണ് ഒരു കിലോഗ്രാം ഭാരം 1 KgWt എത്ര ന്യൂട്ടൺ ആണ്?", options: ["8.9 N", "9.5 N", "9.8 N", "7.8 N"], correctOptionIndex: 2 },
  // Q43–Q67 (pages 208–211)
  { subjectCode: "general-knowledge", questionMl: "മഴവില്ല് ഉണ്ടാകുവാൻ കാരണമാകുന്ന പ്രകാശപ്രതിഭാസം ഏതാണ്?", options: ["പ്രകീർണനം", "വിസരണം", "ടിന്റൽ പ്രഭാവം", "പ്രതിഫലനം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദ്രാവക ഉപരിതലത്തിലെ തന്മാത്രകളുടെ പ്രതലബലത്തിന് കാരണം ഏതു ബലമാണ്?", options: ["അഡ്ഹിഷൻ ബലം", "കൊഹിഷൻ ബലം", "വിസ്കസ് ബലം", "ഘർഷണ ബലം"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ചാന്ദ്രയാൻ 2-ന്റെ പ്രൊജക്ട് ഡയറക്ടർ ആരാണ്?", options: ["മുത്തയ്യ വനിത", "കെ. ശിവൻ", "റിതു സിംഗ്", "കിരൺ. എസ്. കുമാർ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "തമോഗർത്ത രൂപീകരണവുമായി ബന്ധപ്പെട്ട് നടത്തിയ കണ്ടെത്തലുകൾക്ക് 2020 ലെ ഭൗതികശാസ്ത്രത്തിനുള്ള നോബൽ പുരസ്കാരം ലഭിച്ച ശാസ്ത്രജ്ഞൻ ആര്?", options: ["ചാൾസ് എം റൈസ്", "ഹാർവി ജെ ആൾട്ടർ", "റോജർ പെൻറോസ്", "മൈക്കൽ ഹഫ്‌ടൺ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അലുമിനിയത്തിന്റെ അയിരായ ബോക്സൈറ്റിന്റെ രാസസൂത്രം ഏത്?", options: ["Al₂O₃", "Al₂O₃.2H₂O", "Al₂O₃.H₂O", "AlCl₃"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പരീക്ഷണശാലയിൽ അമോണിയ നിർമ്മാണത്തിൽ ശോഷകാരകമായി ഉപയോഗിക്കുന്ന പദാർത്ഥം ഏത്?", options: ["കാൽസ്യം കാർബണേറ്റ്", "സൾഫ്യൂരിക്കാസിഡ്", "കാൽസ്യം ഓക്സൈഡ്", "സൾഫർ ഡൈ ഓക്സൈഡ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നിറമുള്ള സംയുക്തങ്ങൾ ഉണ്ടാക്കുന്ന മൂലകങ്ങൾ ആവർത്തനപട്ടികയിൽ ഏത് ബ്ലോക്കിൽ ഉൾപ്പെടുന്നു?", options: ["S ബ്ലോക്ക്", "P ബ്ലോക്ക്", "d ബ്ലോക്ക്", "f ബ്ലോക്ക്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2020-ൽ രസതന്ത്രത്തിനുള്ള നോബൽ പുരസ്കാരം പങ്കിട്ട ജേതാക്കൾ ആരൊക്കെയാണ്?", options: ["പോൾ ആർ. മിൽഗ്രാം, റോബർട്ട് ബി. വിൽസൺ", "ഗ്രെഗ് സമെൻസ്, വില്യം ജി കീലിൻ", "റീൻഹാർഡ് ജെൻസെൽ, ആൻഡ്രിയ ഗെസ്", "ഇമ്മാനുവൽ ഷാർപ്പെന്റിയർ, ജെന്നിഫർ എ. ഡൗഡ്ന"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ജനിതകഘടനയിൽ മാറ്റം വരുത്തുന്നതിനുള്ള നൂതന ജീൻ എഡിറ്റിംഗ് സങ്കേതത്തിനാണ് 2020-ൽ രസതന്ത്രത്തിനുള്ള നോബൽ പുരസ്കാരം ലഭിച്ചത്. ഈ സാങ്കേതികവിദ്യ ഏത് പേരിൽ അറിയപ്പെടുന്നു?", options: ["ക്രിസ്പർ കാസ് 9", "DNA - 9", "ജീൻ എഡിറ്റിംഗ്", "ജീനോം 2020"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സാഹിത്യ അക്കാദമിയുടെ ആദ്യ പ്രസിഡന്റ് ആരാണ്?", options: ["കുഞ്ഞുണ്ണിമാഷ്", "എം.ടി. വാസുദേവൻ നായർ", "എം. കൃഷ്ണൻ നായർ", "കെ.എം. പണിക്കർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "'സാരേ ജഹാൻസെ അച്ഛാ' എന്ന പ്രശസ്തഗാനം രചിച്ചത് ആരാണ്?", options: ["രവീന്ദ്രനാഥ് ടാഗോർ", "ജയദേവ്", "മുഹമ്മദ് ഇക്ബാൽ", "ബങ്കിം ചന്ദ്രചതോപാധ്യായ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ബഷീർ ദിനമായി ആചരിക്കുന്നത് ഏത് ദിവസം ആണ്?", options: ["ജൂൺ 5", "മെയ് 31", "ജൂലായ് 5", "ഏപ്രിൽ 6"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സാഹിത്യ അക്കാദമി അവാർഡ് നേടിയ 'സമ്പർക്കക്രാന്തി' എന്ന നോവൽ രചിച്ചത് ആരാണ്?", options: ["എസ്. ഹരീഷ്", "വി. ഷിനിലാൽ", "ഫ്രാൻസിസ് നൊറോണ", "സക്കറിയ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മലയാളത്തിലെ ആദ്യ ശബ്ദസിനിമ ആയി അറിയപ്പെടുന്ന സിനിമ ഏതാണ്?", options: ["വിഗതകുമാരൻ", "ബാലൻ", "ന്യൂസ് പേപ്പർ ബോയ്", "ജീവിതനൗക"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ദേശീയ കായിക വിനോദം ഏത്?", options: ["ക്രിക്കറ്റ്", "ടെന്നീസ്", "ഹോക്കി", "ഫുട്ബോൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "രഞ്ജി ട്രോഫി ഏത് കായിക ഇനവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["ഹോക്കി", "ക്രിക്കറ്റ്", "ടെന്നീസ്", "ഫുട്ബോൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ നിന്നും സെർച്ച് എഞ്ചിൻ അല്ലാത്തത് തിരഞ്ഞെടുക്കുക:", options: ["Yahoo", "Gmail", "Google", "Bing"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യശാരീരിക സവിശേഷതകൾ തിരിച്ചറിയാൻ ഉപയോഗിക്കുന്ന ഉപകരണമാണ്:", options: ["ക്യു ആർ കോഡ് റീഡർ", "ബയോമെട്രിക് സെൻസർ", "ഒപ്റ്റിക്കൽ മാർക്ക് റീഡർ", "സ്കാനർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "റെയിൽവേ റിസർവേഷൻ സിസ്റ്റം ഏത് നെറ്റ്‌വർക്കിന് ഉദാഹരണമാണ്?", options: ["PAN", "MAN", "LAN", "WAN"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഡിജിറ്റൽ എംപവർമെന്റ് ഫൗണ്ടേഷൻ വിതരണം ചെയ്യുന്ന സോഷ്യൽ മീഡിയ ഫോർ എംപവർമെന്റ് ഇന്നവേഷൻ@കോവിഡ്-19 പുരസ്കാരം 2020-2021-ൽ കരസ്ഥമാക്കിയ സ്ഥാപനം:", options: ["KITE", "Youngistan Foundation", "SAFE KOLLAM", "Elixir Foundation"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "സായുധസേനാ വിഭാഗങ്ങളിൽ പ്രവർത്തിക്കുന്നവർക്കായ് കേന്ദ്രപ്രതിരോധമന്ത്രാലയം ആരംഭിച്ച ടെലിമെഡിസിൻ സർവ്വീസാണ്:", options: ["ആരോഗ്യ സുരക്ഷ", "സെഹത് സുരക്ഷ", "സെഹത് ഒ പി ഡി", "ആരോഗ്യസേതു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ വിവരാവകാശനിയമത്തിനെ സംബന്ധിച്ച് ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\n(a) എല്ലാവിധ വിവരങ്ങളും നിയമപ്രകാരം പ്രാപ്തമാക്കേണ്ടതാണ്.\n(b) കംപ്യൂട്ടറിൽ ശേഖരിച്ചിരിക്കുന്ന വിവരങ്ങൾ അപേക്ഷകന് നൽകേണ്ടതില്ല.\n(c) പ്രമാണങ്ങളുടെ പകർപ്പുകൾക്ക് അപേക്ഷകന് അർഹതയുണ്ട്.\n(d) അഭിപ്രായസ്വാതന്ത്ര്യത്തിന്റെ ഭാഗമായി വിവരാവകാശത്തെ കണക്കാക്കാം.", options: ["എല്ലാ പ്രസ്താവനകളും ശരിയാണ്", "പ്രസ്താവനകൾ (c), (d) ഉം ശരിയാണ്", "പ്രസ്താവനകൾ (a), (c), (d) ശരിയാണ്", "പ്രസ്താവനകൾ (b), (c), (d) ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ നിലവിലുണ്ടായിരുന്ന ഉപഭോക്തൃ സംരക്ഷണ നിയമങ്ങൾക്ക് സമഗ്രമായ മാറ്റം വരുത്തിയത് എന്നാണ്?", options: ["1986", "2019", "2017", "2018"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ തിരഞ്ഞെടുക്കുക:\n(a) മുതിർന്ന പൗരന്മാരുടെ സംരക്ഷണനിയമത്തിൽ “രണ്ടാനച്ഛനെയും രണ്ടാനമ്മയെയും” അച്ഛനമ്മമാർ എന്ന നിർവചനത്തിൽ ഉൾപ്പെടുത്തുന്നില്ല.\n(b) സംരക്ഷണച്ചുമതല അവരുടെ മക്കൾക്കും മക്കളുടെ മക്കൾക്കും മാത്രമാണ്.\n(c) പൗരാവകാശനിയമപ്രകാരം അസ്പൃശ്യത കാരണമാക്കിയുള്ള മതപരമായ അവശതകൾ നിരോധിക്കുന്നില്ല.\n(d) ദേശീയ മനുഷ്യാവകാശകമ്മീഷനിലെ അംഗങ്ങളെ നിയമിക്കാൻ ശുപാർശ നൽകുന്ന കമ്മിറ്റിയുടെ അധ്യക്ഷൻ രാഷ്ട്രപതി ആണ്.", options: ["എല്ലാ പ്രസ്താവനകളും ശരിയാണ്", "പ്രസ്താവന (b), (d) ശരിയാണ്", "പ്രസ്താവന (a), (b), (d) ശരിയാണ്", "എല്ലാ പ്രസ്താവനകളും തെറ്റാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ശിക്ഷാനിയമത്തിലെ ഏത് വകുപ്പ് പ്രകാരമാണ് മനുഷ്യജീവൻ അപകടമാവുന്ന രീതിയിൽ പൊതുവഴിയിലൂടെ വാഹനം ഓടിക്കുന്നത് ശിക്ഷാർഹമാവുന്നത്?", options: ["വകുപ്പ് 279", "വകുപ്പ് 300", "വകുപ്പ് 302", "വകുപ്പ് 311"], correctOptionIndex: 0 },
  // Q68–Q90 (pages 212–214; Q75=X skipped)
  { subjectCode: "general-knowledge", questionMl: "കുട്ടികളെ ലൈംഗികാതിക്രമത്തിൽ നിന്ന് രക്ഷിക്കുന്നതിനുള്ള പ്രത്യേക നിയമപ്രകാരം സ്പെഷ്യൽ കോർട്ട് ആയി നിയോഗിക്കപ്പെട്ടിട്ടുള്ള കോടതി ഏതാണ്?", options: ["മജിസ്ട്രേറ്റ് കോടതി", "മുൻസിഫ് കോടതി", "സെഷൻസ് കോടതി", "സബ് കോടതി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോക ഉപഭോക്തൃദിനമായി ആചരിക്കുന്നത് :", options: ["മാർച്ച് 15", "മാർച്ച് 16", "ഏപ്രിൽ 15", "ഏപ്രിൽ 16"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ബാലവേല നിയന്ത്രിക്കുന്നത് ഭരണഘടനയിലെ ഏത് അനുച്ഛേദമാണ്?", options: ["അനുച്ഛേദം 22", "അനുച്ഛേദം 23", "അനുച്ഛേദം 24", "അനുച്ഛേദം 25"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ ഒരു സാധനം 1,250 രൂപയ്ക്ക് വിറ്റപ്പോൾ അയാൾക്ക് 25% ലാഭം കിട്ടി. എന്നാൽ എത്ര രൂപയ്ക്ക് വിറ്റാൽ അയാൾക്ക് 10% നഷ്ടം ഉണ്ടാകും?", options: ["1,000", "1,100", "900", "1,200"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സമപാർശ്വത്രികോണത്തിലെ തുല്യമല്ലാത്ത കോൺ 80° ആയാൽ തുല്യമായ കോണുകളുടെ അളവ് :", options: ["80°", "40°", "50°", "100°"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "6 ലിറ്റർ പാൽ 8 കുപ്പികളിൽ തുല്യമായി വീതിച്ചതിനുശേഷം ഒരു കുപ്പിയിലെ പാലിന്റെ 2/3 ഭാഗം എടുത്ത് ചായ ഉണ്ടാക്കി. എന്നാൽ ചായക്ക് ഉപയോഗിച്ച പാൽ എത്ര ലിറ്റർ ആണ്?", options: ["3/4 ലിറ്റർ", "2/3 ലിറ്റർ", "1/2 ലിറ്റർ", "3/2 ലിറ്റർ"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ചതുരത്തിന്റെ നീളവും വീതിയും തമ്മിലുള്ള അംശബന്ധം 5 : 2 ആകുന്നു. ചതുരത്തിന്റെ ചുറ്റളവ് 140 cm ആയാൽ ചതുരത്തിന്റെ പരപ്പളവ് എത്ര?", options: ["1400 cm²", "1000 cm²", "700 cm²", "2800 cm²"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു പോസിറ്റീവ് സംഖ്യയുടെ 4 മടങ്ങ്, സംഖ്യയുടെ വർഗ്ഗത്തിൽനിന്ന് 96 കുറച്ചതിനോട് തുല്യമായാൽ സംഖ്യ ഏത്?", options: ["10", "8", "12", "9"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3, 12, 27, 48 — എന്ന ശ്രേണിയിലെ അടുത്ത പദമേത്?", options: ["82", "75", "108", "96"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ക്ലോക്കിലെ സമയം 3.20 ആകുമ്പോൾ മിനുട്ട് സൂചിയും മണിക്കൂർ സൂചിയും തമ്മിലുള്ള കോണളവ് എത്ര?", options: ["20°", "30°", "32°", "40°"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ഫുട്ബോൾ ടൂർണ്ണമെന്റിൽ പങ്കെടുക്കുന്ന എല്ലാ ടീമുകളും പരസ്പരം കളിച്ചപ്പോൾ ആകെ 28 കളികൾ ഉണ്ടായി. എങ്കിൽ പങ്കെടുത്ത ടീമുകളുടെ എണ്ണം :", options: ["6", "8", "9", "10"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "CAT = 24, BAT = 23, MAT = 34 ആയാൽ SAT ന് തുല്യമായ സംഖ്യ :", options: ["28", "32", "40", "44"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Change into passive voice :\nOpen the window", options: ["Can the window be opened", "Will the window be opened", "Shall the window be opened", "Let the window be opened"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Use the proper question tag :\nEveryone is excited, ————?", options: ["Isn't he?", "Aren't he?", "Aren't they?", "Is he?"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Find out the correct answer :", options: ["An L.D. Clerk", "A M.L.A.", "A umbrella", "An ewe"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "No sooner had he written his first novel, ———— he started the next.", options: ["then", "when", "than", "did"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Change into indirect speech :\nThe Master said, “Charity begins at home”.", options: ["The Master said that charity began at home", "The Master said that charity begins at home", "The Master said that charity is beginning at home", "The Master said that charity has begun at home"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Use the suitable preposition :\nThe Minister came ———— a helicopter.", options: ["upon", "on", "over", "in"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Find out the correct type of sentence :\n“What a beautiful Scenery!”", options: ["Exclamatory sentence", "Interrogative sentence", "Imperative sentence", "Assertive sentence"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Furniture in this room ———— good.", options: ["is", "are", "have", "be"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "I ———— to play football when I was in U.K.", options: ["need", "ought", "dare", "used"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "I dislike ———— (watch) TV.", options: ["to watch", "watching", "watches", "watched"], correctOptionIndex: 1 },
  // Q91–Q100 (page 215)
  { subjectCode: "regional-language", questionMl: "ശരിയായ പ്രയോഗം തിരിച്ചറിയുക :", options: ["വിശ്വസ്ഥൻ", "വിശ്വസ്തൻ", "വിശ്വസിതൻ", "വിശ്വസ്ത്തൻ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "‘കാട്’ - പര്യായ ശബ്ദം കണ്ടെത്തുക :", options: ["അടവി", "കന്ധരം", "വാപി", "പാദപം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "‘Decree’ - എന്ന പദത്തിന്റെ മലയാള പരിഭാഷ :", options: ["വാദം", "ഹർജി", "വിധി", "സാക്ഷി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ഒറ്റപ്പദം എഴുതുക :\nകൃഷിയെ സംബന്ധിക്കുന്നത്", options: ["കാർഷികം", "കൃഷകം", "കർഷകം", "കർഷകൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "പിരിച്ചെഴുതുക :\nനിരർത്ഥം", options: ["നി + രർത്ഥം", "നിര + അർത്ഥം", "നി + അർത്ഥം", "നി: + അർത്ഥം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ബഹുവചന ശബ്ദം കണ്ടെത്തുക :", options: ["പെങ്ങൾ", "കുട്ടികൾ", "വൈദ്യർ", "കാർന്നോർ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "പുല്ലിംഗ ശബ്ദം തിരിച്ചറിയുക :", options: ["നങ്ങ്യാർ", "മഹാൻ", "പ്രഭ്വി", "ബ്രാഹ്മണി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "വിപരീതപദം കണ്ടെത്തുക :\nആരോഹണം", options: ["അനാവരണം", "അനാച്ഛാദനം", "അവരോഹണം", "അപഹരണം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ചേർത്തെഴുതുക :\nമഹത് + ചരിതം", options: ["മഹച്ചരിതം", "മഹശ്ചരിതം", "മഹാശ്ചരിതം", "മഹതച്ചരിതം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "സമാനപദം കണ്ടെത്തുക :\nധരണി", options: ["ഭൂമി", "തടിനി", "ജലധി", "ആരണി"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC LDC Ex-Servicemen (138/2023-M, 02-Aug-2023) Official Final Key",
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
