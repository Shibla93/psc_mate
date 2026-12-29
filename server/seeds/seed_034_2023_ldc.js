import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC / Jr. Assistant 2023 (034/2023-M Final Key)";
const EXAM_YEAR = 2023;
const MOCK_TEST_TITLE =
  "LDC / Clerk Mains 2023 (034/2023-M) — Official PYQ Mock Test (94 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 164–182, Code A).
// Post: Junior Assistant / Clerk / LD Clerk (SSLC Level Main Exam, 06-May-2023).
// Official Final Answer Key (page 182, Code A). Duration: 90 min.
// 6 officially deleted questions ('X' in Final Key Code A) excluded: Q5, Q13, Q56, Q59, Q76, Q90.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "പൊയ്കയിൽ ശ്രീകുമാര ഗുരുദേവനുമായി യോജിക്കാത്ത പ്രസ്താവന ഏത്?\n(1) പത്തനംതിട്ട ജില്ലയിലെ ഇരവിപേരൂരിൽ ജനനം\n(2) പ്രത്യക്ഷ രക്ഷാ ദൈവസഭ സ്ഥാപിച്ചു\n(3) യോഗക്ഷേമ സഭയുമായി ചേർന്ന് പ്രവർത്തിച്ചു\n(4) ശ്രീമൂലം പ്രജാസഭയിൽ 1921 ലും 1931 ലും അംഗമായി", options: ["(1) മാത്രം", "(3) മാത്രം", "(3), (4)", "(1), (3), (4)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി കണ്ടെത്തുക:\n(1) മൂഷകവംശകാവ്യം - അതുലൻ\n(2) തുഹ്ഫത്തുൽ മുജാഹിദീൻ - മക്തി തങ്ങൾ\n(3) കേരളപ്പഴമ - ഹെർമൻ ഗുണ്ടർട്ട്\n(4) കേരള സിംഹം - സി.വി. രാമൻ പിള്ള", options: ["(1), (2)", "(2), (3), (4)", "(2), (4)", "(1), (3)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ്സ് സംഘടനയുമായി യോജിക്കാത്ത പ്രസ്താവന ഏത്?\n(1) ആദ്യത്തെ സെക്രട്ടറി W.C. ബാനർജി ആയിരുന്നു\n(2) ആദ്യ സമ്മേളനം നടത്താൻ തീരുമാനിച്ചത് പൂനയിൽ ആയിരുന്നു\n(3) ആദ്യ സമ്മേളനത്തിൽ പങ്കെടുത്തത് 72 പേരായിരുന്നു\n(4) രണ്ടാം സമ്മേളനം നടന്നത് മദ്രാസിൽ ആയിരുന്നു", options: ["(1), (2)", "(1), (2), (3)", "(3), (4)", "(1), (4)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭാഷാ അടിസ്ഥാനത്തിലുള്ള സംസ്ഥാന പുനഃസംഘടനയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(1) 1953 ഒക്ടോബർ ഒന്നിന് ആന്ധ്ര സംസ്ഥാനം നിലവിൽ വന്നു\n(2) 1956 ൽ 14 സംസ്ഥാനങ്ങളും 6 കേന്ദ്ര ഭരണപ്രദേശങ്ങളും രൂപീകരിക്കപ്പെട്ടു\n(3) കമ്മീഷനിൽ ഫസൽ അലി, എസ്.കെ. ധർ, പട്ടാഭി സീതാരാമയ്യ എന്നിവർ അംഗങ്ങൾ ആയിരുന്നു\n(4) ആന്ധ്രാ സംസ്ഥാന രൂപീകരണത്തിന് വേണ്ടി പോറ്റി ശ്രീരാമലു മരണം വരെ നിരാഹാരം അനുഷ്ഠിച്ചു", options: ["(2), (3)", "(3), (4)", "(1), (2), (4)", "(1), (2), (3), (4)"], correctOptionIndex: 2 },
  // Q5 deleted ('X')
  { subjectCode: "current-affairs", questionMl: "ഐക്യരാഷ്ട്ര സഭയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(1) COP 27, 2022 നവംബറിൽ ഈജിപ്തിലാണ് നടന്നത്\n(2) ഇപ്പോഴത്തെ സെക്രട്ടറി ജനറൽ അന്റോണിയോ ഗുട്ടേറസാണ്\n(3) 2022 മനുഷ്യാവകാശ ദിന മുദ്രാവാക്യം “എല്ലാവർക്കും അന്തസ്സും സ്വാതന്ത്ര്യവും നീതിയും” എന്നതാണ്\n(4) സാർവ്വത്രിക പ്രഖ്യാപനത്തിന്റെ 75-ാം വാർഷികം 2022 ഡിസംബർ 10 ന് ആഘോഷിച്ചു", options: ["(1), (2), (3)", "(2), (3), (4)", "(1), (2), (3), (4)", "(3), (4)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയുടെ ആന്തരിക ഘടനയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(1) ഭൂഖണ്ഡങ്ങളുടെ ഭാഗം SIAL എന്നും സിയാലിന് താഴെ കടൽത്തറ സിമ എന്നും അറിയപ്പെടുന്നു\n(2) ഭൂവൽക്കവും മാന്റിലും വേർതിരിക്കുന്ന വരമ്പാണ് ഗുട്ടൻബർഗ് വിച്ഛിന്നത\n(3) ഭൂവൽക്കവും പുറക്കാമ്പും ചേരുന്നതാണ് ലിത്തോസ്ഫിയർ\n(4) മാന്റിലിന്റെ ദുർബലമായ മുകൾ ഭാഗത്തെ അസ്തനോസ്ഫിയർ എന്ന് വിളിക്കുന്നു", options: ["(1), (4)", "(3), (4)", "(2), (3)", "(2), (4)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ ജോഡിയേത്?\n(1) ട്രോപ്പോസ്ഫിയർ - കാലാവസ്ഥ പ്രതിഭാസങ്ങൾ\n(2) അയണോസ്ഫിയർ - റേഡിയോതരംഗങ്ങൾ\n(3) സ്ട്രാറ്റോസ്ഫിയർ - അറോറ\n(4) മിസോസ്ഫിയർ - ഓസോൺ പാളി", options: ["(2), (3)", "(1), (2)", "(3), (4)", "(1), (4)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി കണ്ടെത്തുക:\n(1) ഹിമാലയ - മടക്കു പർവ്വതം\n(2) വിന്ധ്യാ-സത്പുര - അവശിഷ്ട പർവ്വതം\n(3) ആരവല്ലി - ഖണ്ഡ പർവ്വതം\n(4) ബാരൻ ദ്വീപുകൾ - അഗ്നിപർവ്വതം", options: ["(1), (3)", "(1), (4)", "(2), (3)", "(3), (4)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ:\n(1) അർത്ഥശാസ്ത്രത്തിൽ ചൂർണി എന്ന് പരാമർശിക്കുന്നത് പെരിയാർ നദിയെയാണ്\n(2) ചാലക്കുടി പുഴ ആനമലയിൽ നിന്ന് ഉത്ഭവിച്ചിരിക്കുന്നു\n(3) പമ്പാനദി അഷ്ടമുടി കായലിൽ ചേരുന്നു\n(4) കബനി നദി കാവേരി നദിയിൽ ചേരുന്നു", options: ["(3), (4)", "(2), (4)", "(1), (2), (4)", "(1), (3)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി കണ്ടെത്തുക:\n(1) പോങ്ങ് ഡാം - ചമ്പൽ\n(2) മേട്ടൂർ ഡാം - കാവേരി\n(3) തെഹരി ഡാം - ഭഗീരഥി നദി\n(4) ജവഹർ സാഗർ ഡാം - ബിയാസ്", options: ["(1), (4)", "(2), (3)", "(3), (4)", "(1), (2)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി തിരഞ്ഞെടുക്കുക:\n(1) ഏത്തവാഴ ഗവേഷണ കേന്ദ്രം - കണ്ണാറ\n(2) കുരുമുളക് ഗവേഷണ കേന്ദ്രം - പന്നിയൂർ\n(3) കേന്ദ്ര തോട്ടവിള ഗവേഷണ കേന്ദ്രം - ശ്രീകാര്യം\n(4) ഇഞ്ചി ഗവേഷണ കേന്ദ്രം - അമ്പലവയൽ", options: ["(1), (2), (3)", "(2), (3), (4)", "(1), (2), (4)", "(1), (3), (4)"], correctOptionIndex: 2 },
  // Q13 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "1991 ലെ സാമ്പത്തികപരിഷ്കരണവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\nI: വിദേശ നിക്ഷേപ സ്ഥാപനങ്ങൾക്ക് ഇന്ത്യൻ ധനകാര്യ വിപണിയിൽ നിക്ഷേപം നടത്താൻ അനുമതി ലഭിച്ചു.\nII: ഇറക്കുമതി നികുതിയിൽ കുറവ് വരുത്തി.\nIII: ഇറക്കുമതിക്കുള്ള ലൈസൻസിംഗ് നടപടിക്രമങ്ങൾ ഒഴിവാക്കി.", options: ["I, II ശരി, III ശരിയല്ല", "I, III ശരി, II ശരിയല്ല", "II, III ശരി, I ശരിയല്ല", "I, II, III എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2021-22 സാമ്പത്തിക സർവേ റിപ്പോർട്ട് അനുസരിച്ച് ജി.ഡി.പി. സംഭാവന:\nI: തൃതീയ മേഖല 50 ശതമാനത്തിൽ കൂടുതൽ സംഭാവന നൽകുന്നു.\nII: ദ്വിതീയ മേഖല 30 ശതമാനത്തിൽ കുറവാണ്.\nIII: ഏറ്റവും കുറവ് സംഭാവന ചെയ്യുന്നത് പ്രാഥമിക മേഖലയാണ്.", options: ["II, III ശരി, I ശരിയല്ല", "I, III ശരി, II ശരിയല്ല", "I, II, III ശരിയല്ല", "I, II, III എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പാലുല്പാദനവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന:\nI: ലോകത്ത് ഏറ്റവും കൂടുതൽ പാലുല്പാദിപ്പിക്കുന്നത് ഇന്ത്യയാണ്.\nII: ഇന്ത്യയിൽ ഏറ്റവും കൂടുതൽ പാലുല്പാദിപ്പിക്കുന്ന സംസ്ഥാനം ആന്ധ്രാപ്രദേശ് ആണ്.", options: ["പ്രസ്താവന I ശരിയാണ്, II ശരിയല്ല", "പ്രസ്താവന II ശരിയാണ്, I ശരിയല്ല", "പ്രസ്താവന I, II ശരിയാണ്", "പ്രസ്താവന I, II ശരിയല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക (ധാതുക്കൾ — സ്ഥലം):\n(I) മയൂർഭഞ്ജ്  (II) കോലാർ  (III) റാണിഗഞ്ച്  (IV) മലഞ്ച്ഖണ്ഡ്\n(a) കൽക്കരി  (b) ചെമ്പ്  (c) സ്വർണ്ണം  (d) ഇരുമ്പ്", options: ["I-a, II-c, III-b, IV-d", "I-b, II-d, III-c, IV-a", "I-d, II-c, III-a, IV-b", "I-d, II-c, III-b, IV-a"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നീതി ആയോഗിന്റെ ലക്ഷ്യങ്ങളെ കുറിച്ചുള്ള പ്രസ്താവനകളിൽ ശരിയായത്:\nI: സംസ്ഥാനങ്ങളുടെ സജീവ പങ്കാളിത്തത്തോടെ ദേശീയ വികസന മുൻഗണനകൾ വികസിപ്പിക്കുക.\nII: സഹകരണ ഫെഡറലിസം വളർത്തിയെടുക്കുക.\nIII: പിന്നാക്ക വിഭാഗങ്ങൾക്ക് പ്രത്യേക ശ്രദ്ധ നൽകുക.", options: ["പ്രസ്താവന II, III ശരിയാണ്, I ശരിയല്ല", "പ്രസ്താവന I, II ശരിയാണ്, III ശരിയല്ല", "പ്രസ്താവന I, II, III ശരിയല്ല", "പ്രസ്താവന I, II, III എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ആസൂത്രണ കമ്മീഷനെക്കുറിച്ച് താഴെപറയുന്ന പ്രസ്താവനകളിൽ ശരിയല്ലാത്തത് ഏത്?", options: ["ഇന്ത്യൻ ആസൂത്രണ കമ്മീഷൻ 1950 മാർച്ച് 15 നു നിലവിൽ വന്നു", "ഇന്ത്യൻ ആസൂത്രണ കമ്മീഷൻ ഒരു ഭരണഘടനാ സ്ഥാപനമായിരുന്നു", "1950 മുതൽ 2014 വരെ 12 പഞ്ചവത്സരപദ്ധതികൾ നടപ്പിലാക്കി", "2014 ൽ ഇന്ത്യൻ ആസൂത്രണ കമ്മീഷന്റെ പ്രവർത്തനം അവസാനിച്ചു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ഭരണഘടനാ നിർമ്മാണ സമിതിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(I) നാട്ടുരാജ്യങ്ങളെ പ്രതിനിധീകരിച്ച് 93 അംഗങ്ങൾ ഉണ്ടായിരുന്നു\n(II) ബ്രിട്ടീഷ് പ്രവിശ്യകളിൽ നിന്ന് 296 അംഗങ്ങളെ തെരഞ്ഞെടുത്തു\n(III) ആനുപാതിക പ്രാതിനിധ്യ വ്യവസ്ഥ അടിസ്ഥാനത്തിലായിരുന്നു തെരഞ്ഞെടുപ്പ്\n(IV) ഇന്ത്യ - പാക് വിഭജനത്തിനുശേഷം അംഗസംഖ്യ 199 ആയി ചുരുങ്ങി", options: ["എല്ലാ പ്രസ്താവനകളും ശരിയാണ്", "I, II, III പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "III, IV പ്രസ്താവനകൾ തെറ്റാണ്", "I, IV പ്രസ്താവനകൾ മാത്രം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "കേരള സാഹിത്യ അക്കാദമിയുടെ ഇപ്പോഴത്തെ (2023) അധ്യക്ഷൻ/അധ്യക്ഷ ആരാണ്?", options: ["ശ്രീമതി സാറാ ജോസഫ്", "ശ്രീ. സി.പി. അബൂബക്കർ", "ശ്രീ. അശോകൻ ചെരുവിൽ", "ശ്രീ. സച്ചിദാനന്ദൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "രാജ്യത്ത് ഒരേ തരത്തിലുള്ള നഗര പാലികാ സംവിധാനങ്ങൾ നടപ്പിൽ വരുത്തിയ ഭരണഘടനാ ഭേദഗതി:", options: ["നാല്പത്തിനാലാം ഭേദഗതി", "എഴുപത്തി മൂന്നാം ഭേദഗതി", "തൊണ്ണൂറ്റി ഒന്നാം ഭേദഗതി", "എഴുപത്തി നാലാം ഭേദഗതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ഗവൺമെന്റ് ഓഫീസുകളിലെ അഴിമതിയെക്കുറിച്ച് അന്വേഷിക്കുന്നതിനായി സ്ഥാപിക്കപ്പെട്ട ഏജൻസി:", options: ["സംസ്ഥാന ഭരണ പരിഷ്കാര കമ്മീഷൻ", "സംസ്ഥാന വിജിലൻസ് കമ്മീഷൻ", "ലോക് പാൽ", "കേരള അഡ്മിനിസ്ട്രേറ്റീവ് ട്രിബ്യൂണൽ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ അമ്പതാമത്തെ സുപ്രീം കോടതി ചീഫ് ജസ്റ്റിസ് ആയി നിയമിതനായ ജഡ്ജി ആര്?", options: ["ജസ്റ്റിസ് യു.യു. ലളിത്", "ജസ്റ്റിസ് എസ്.എ. ബോബ്ഡെ", "ജസ്റ്റിസ് എൻ.വി. രമണ", "ജസ്റ്റിസ് ഡി.വൈ. ചന്ദ്രചൂഡ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സേവന അവകാശ നിയമവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(I) ഓരോ ഓഫീസും നൽകുന്ന സേവനങ്ങൾ ലഭ്യമാക്കുന്ന കാലപരിധി വ്യക്തമാക്കണം\n(II) നിശ്ചിത കാലപരിധിക്കുള്ളിൽ ലഭ്യമാക്കിയില്ലെങ്കിൽ ഉത്തരവാദപ്പെട്ട ഉദ്യോഗസ്ഥൻ പിഴ ഒടുക്കണം\n(III) അപേക്ഷകർക്ക് മാർഗ്ഗനിർദ്ദേശം നൽകാൻ ഒരു ഉദ്യോഗസ്ഥനെ നിയമിക്കണം", options: ["എല്ലാ പ്രസ്താവനകളും ശരിയാണ്", "I, II പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "II, III പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "I, III പ്രസ്താവനകൾ മാത്രം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നതിൽ ഇന്ത്യൻ ഭരണഘടനയുടെ ആമുഖത്തിൽ പരാമർശം ഇല്ലാത്ത ആശയം ഏത്?", options: ["സമത്വം", "സാഹോദര്യം", "ജനാധിപത്യം", "വോട്ടവകാശം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ടെക്നോളജി പാർക്ക് സ്ഥിതിചെയ്യുന്നത് എവിടെ?", options: ["കൊച്ചി", "ന്യൂഡെൽഹി", "തിരുവനന്തപുരം", "ബാംഗ്ലൂർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'മൗലിക കടമകൾ' ഉൾക്കൊള്ളുന്ന ഭരണഘടനാ വകുപ്പ് ഏത്?", options: ["ആർട്ടിക്കിൾ 51A", "ആർട്ടിക്കിൾ 32", "ആർട്ടിക്കിൾ 101 A", "ആർട്ടിക്കിൾ 256"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ സ്കൂളുകളെ 'മികവിന്റെ കേന്ദ്രങ്ങൾ' ആക്കി മാറ്റുന്ന ഹൈടെക് പദ്ധതി നടപ്പിലാക്കിയ സ്ഥാപനം:", options: ["കേരള സ്റ്റേറ്റ് ഐ ടി മിഷൻ", "കേരള സ്റ്റേറ്റ് ഇൻഫ്രാസ്ട്രക്ചർ ആൻഡ് ടെക്നോളജി ഫോർ എഡ്യൂക്കേഷൻ", "കേരള സ്റ്റേറ്റ് ഫിനാൻഷ്യൽ എന്റർപ്രൈസസ് ലിമിറ്റഡ്", "കേരള ഇൻഡസ്ട്രിയൽ ഇൻഫ്രാസ്ട്രക്ചർ ഡവലപ്മെന്റ് കോർപ്പറേഷൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നമ്മുടെ മൗലികാവകാശങ്ങൾ സംബന്ധിച്ച തെറ്റായ പ്രസ്താവന തെരഞ്ഞെടുക്കുക:", options: ["മൗലികാവകാശങ്ങൾ ഭരണഘടനയുടെ മൂന്നാം ഭാഗമാണ്", "മൗലികാവകാശങ്ങൾ നിഷേധിക്കപ്പെട്ടാൽ കോടതിയെ സമീപിക്കാം", "സ്വത്തവകാശം ഒരു മൗലികാവകാശമാണ്", "സുപ്രീംകോടതിയെ മൗലികാവകാശങ്ങളുടെ സംരക്ഷകൻ എന്ന് വിശേഷിപ്പിക്കുന്നു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2011 ലെ സെൻസസ് പ്രകാരം കേരളത്തിൽ സ്ത്രീ-പുരുഷാനുപാതം ഏറ്റവും കൂടുതലുള്ള ജില്ല ഏത്?", options: ["കണ്ണൂർ", "കോട്ടയം", "പത്തനംതിട്ട", "എറണാകുളം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'എല്ലാവർക്കും പാർപ്പിടം നൽകുക' എന്ന ലക്ഷ്യത്തോടെ കേരള സർക്കാർ നടപ്പിലാക്കിവരുന്ന പദ്ധതി:", options: ["ആർദ്രം പദ്ധതി", "സുഭിക്ഷ കേരളം പദ്ധതി", "റീബിൽഡ് കേരള ഇനിഷ്യേറ്റീവ്", "ലൈഫ് മിഷൻ പദ്ധതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ വ്യവസ്ഥകൾ പ്രകാരം ഇന്ത്യൻ പൗരത്വം ലഭിക്കുന്നതിന് അടിസ്ഥാനമല്ലാത്ത മാനദണ്ഡം:", options: ["1950 ജനുവരി 26 ന് ശേഷം ഇന്ത്യൻ ഭൂപ്രദേശത്തു ജനിച്ച വ്യക്തി ആയിരിക്കണം", "മാതാപിതാക്കളിൽ ഒരാൾ ഇന്ത്യൻ പൗരൻ ആയിരിക്കണം", "18 വയസ്സ് പൂർത്തിയായിരിക്കണം", "5 വർഷമോ അതിലധികമോ കാലമായി ഇന്ത്യൻ ഭൂപ്രദേശത്തു താമസിക്കുന്ന ആളായിരിക്കണം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പക്ഷികളുടെ സംരക്ഷണത്തിനായി നീക്കിവച്ചിരിക്കുന്ന പ്രദേശം:", options: ["സൈലന്റ് വാലി", "തട്ടേക്കാട്", "ഇരവികുളം", "മുത്തങ്ങ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യശരീരത്തിൽ തരുണാസ്ഥികൾ കാണപ്പെടുന്നത്:\n(i) ചെവിക്കുടയിൽ  (ii) കശേരുകൾക്കിടയിൽ  (iii) രണ്ട് അസ്ഥികൾ ചേരുന്ന ഭാഗത്ത്  (iv) നേസൽ സെപ്റ്റത്തിൽ", options: ["(i), (ii), (iii)", "(i), (iii), (iv)", "(ii), (iii), (iv)", "(i), (ii), (iii), (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "എല്ലുകളുടേയും പല്ലുകളുടേയും വളർച്ചയ്ക്ക് ആവശ്യമില്ലാത്ത ഘടകമേത്?", options: ["ഇരുമ്പ്", "കാൽസ്യം", "മഗ്നീഷ്യം", "ഫോസ്ഫറസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കോവിഡ്-19 ന് കാരണമായ സൂക്ഷ്മജീവി:", options: ["ബാക്ടീരിയ", "ഫംഗസ്", "വൈറസ്", "ഫൈലേറിയൽ വിര"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ജന്തുകോശങ്ങളിൽ കൂടുതലായി ഉൽപ്പാദിപ്പിക്കപ്പെടുന്ന വാതകം:", options: ["കാർബൺ ഡൈ ഓക്സൈഡ്", "ഓക്സിജൻ", "നൈട്രജൻ", "അമോണിയ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര സുഗന്ധവിള ഗവേഷണ കേന്ദ്രം സ്ഥിതിചെയ്യുന്ന ജില്ല(കൾ):\n(i) കോഴിക്കോട്  (ii) തിരുവനന്തപുരം  (iii) ഇടുക്കി  (iv) കാസർഗോഡ്", options: ["(i), (ii) മാത്രം", "(iii), (iv) മാത്രം", "(i) മാത്രം", "(i), (iv) മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "എബി (AB) രക്ത ഗ്രൂപ്പുള്ള ഒരാൾക്ക് ഏതൊക്കെ ഗ്രൂപ്പുകാർക്ക് രക്തം ദാനം ചെയ്യാൻ സാധിക്കും?", options: ["രക്തഗ്രൂപ്പ് എ (A)", "രക്തഗ്രൂപ്പ് ബി (B)", "രക്തഗ്രൂപ്പ് ഒ (O)", "രക്തഗ്രൂപ്പ് എബി (AB)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പശ്ചിമഘട്ടത്തിൽ ഉൾപ്പെടാത്ത സംസ്ഥാനമേത്?", options: ["കർണ്ണാടക", "രാജസ്ഥാൻ", "തമിഴ്നാട്", "ഗുജറാത്ത്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂഗുരുത്വത്വരണം g യെ സംബന്ധിക്കുന്ന ശരിയായ പ്രസ്താവനകൾ:\n(1) g യുടെ മൂല്യം ഭൂമിയുടെ മാസ്സിനേയും ആരത്തേയും ആശ്രയിച്ചിരിക്കുന്നു\n(2) ധ്രുവപ്രദേശങ്ങളിൽ ഭൂമധ്യരേഖാപ്രദേശത്തേക്കാൾ കൂടുതലായിരിക്കും\n(3) ഭാരം തീരുമാനിക്കുന്നത് g കണക്കിലെടുത്തുകൊണ്ടാണ്\n(4) ആനയും ഉറുമ്പും നിർബാധം പതിക്കുമ്പോൾ g തുല്യമായിരിക്കും", options: ["(1), (2) & (3)", "(2) & (3)", "(1) & (3)", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഗോളീയ ദർപ്പണത്തിന്റെ വക്രതാ ആരം 40 cm ആണ്. ഈ ദർപ്പണത്തിന്റെ ഫോക്കസ് ദൂരം എത്ര?", options: ["80 cm", "20 m", "200 cm", "20 cm"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പ്ലവക്ഷമബലത്തെക്കുറിച്ചുള്ള തെറ്റായ പ്രസ്താവന ഏത്?\n(1) പ്ലവക്ഷമബലം വസ്തുവിന്റെ സാന്ദ്രതയെ മാത്രം ആശ്രയിച്ചിരിക്കുന്നു\n(2) ആദേശം ചെയ്ത ദ്രവത്തിന്റെ ഭാരത്തിനു തുല്യമായിരിക്കും\n(3) കല്ല് ജലത്തിൽ മുങ്ങിയിരിക്കുമ്പോൾ ഭാരക്കുറവ് പ്ലവക്ഷമബലത്തിന് തുല്യമായിരിക്കും\n(4) കടലിൽ നിന്ന് ശുദ്ധജലത്തിലേക്ക് കടക്കുന്ന കപ്പൽ കൂടുതൽ താഴുന്നത് സാന്ദ്രതാ വ്യത്യാസം കൊണ്ടാണ്", options: ["(1) മാത്രം", "(2) & (3)", "(1) & (4)", "(4) മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "LNG-യുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(1) വാഹനങ്ങളിലും വ്യവസായശാലകളിലും ഇന്ധനമായി ഉപയോഗിക്കുന്നു\n(2) ദ്രവീകരിച്ച് ദൂരസ്ഥലങ്ങളിലേക്ക് കൊണ്ടുപോകാം\n(3) അന്തരീക്ഷ താപനിലയിൽ വീണ്ടും വാതകമാക്കി പൈപ്പ് ലൈനുകളിലൂടെ വിതരണം ചെയ്യാം\n(4) LNG-യിലെ പ്രധാന ഘടകം ബ്യൂട്ടെയ്ൻ ആണ്", options: ["(1), (3) & (4)", "(1), (2) & (4)", "(1), (2) & (3)", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ബ്രൗൺ എനർജി ഏത്?", options: ["ബയോഗ്യാസ്", "ന്യൂക്ലിയർ ഊർജ്ജം", "സൗരോർജ്ജം", "കാറ്റിൽ നിന്നുള്ള ഊർജ്ജം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ പ്രളയമുണ്ടായപ്പോൾ അണുനാശിനിയായി ബ്ലീച്ചിങ് പൗഡർ ഉപയോഗിച്ചത് ജലവുമായി പ്രവർത്തിച്ച് ഏതു വാതകം ഉണ്ടാകുന്നതുകൊണ്ടാണ്?", options: ["ഓക്സിജൻ", "ഹൈഡ്രജൻ", "നൈട്രജൻ", "ക്ലോറിൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലായനിയെ സംബന്ധിച്ച ശരിയായ പ്രസ്താവനകൾ:\n(1) ലീനത്തിന്റെ സ്വഭാവം ലേയത്വത്തെ സ്വാധീനിക്കുന്ന ഘടകമാണ്\n(2) പൂരിതലായനി ഉണ്ടാകുന്നതിനുമുമ്പുള്ള അവസ്ഥ അതിപൂരിതലായനിയാണ്\n(3) നിശ്ചിത താപനിലയിൽ പരമാവധി ലീനം ലയിച്ച ലായനി പൂരിതലായനിയാണ്\n(4) എല്ലാ ലവണങ്ങളുടെയും ലേയത്വം താപനില കൂടുമ്പോൾ കൂടുന്നു", options: ["(1) & (3)", "(2) & (4)", "(1), (3) & (4)", "(1), (2), (3) & (4)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ആറ്റം മാതൃകയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(1) റൂഥർഫോർഡ് മാതൃകയിൽ ഇലക്ട്രോണുകൾ ഊർജ്ജം നഷ്ടപ്പെട്ട് ന്യൂക്ലിയസിൽ പതിക്കുന്നു\n(2) ബോർ മാതൃകയിൽ നിശ്ചിത ഷെല്ലിൽ ഊർജ്ജം മാറുന്നില്ല\n(3) ബോർ മാതൃകയിൽ അകലം കൂടുന്തോറും ഷെല്ലുകളുടെ ഊർജ്ജം കൂടി വരുന്നു\n(4) തോംസൺ മാതൃക തണ്ണിമത്തൻ പോലെ പോസിറ്റീവ് ചാർജും വിത്ത് പോലെ ഇലക്ട്രോണുകളും", options: ["(2) & (3)", "(1), (2) & (4)", "(1), (2) & (3)", "(1), (2), (3) & (4)"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2022 രസതന്ത്ര നോബൽ സമ്മാനം കരോലിൻ ബെർട്ടോസി, മോർട്ടൻ മെൽഡൽ, ബാരി ഷാർപ്ലെസ് എന്നിവർക്ക് ലഭിച്ചത്:", options: ["ലിഥിയം അയൺ ബാറ്ററികളുടെ വികസനത്തിന്", "അസിമട്രിക് ഓർഗാനോ കറ്റാലിസിസ് വികസനം", "ജീനോം എഡിറ്റിംഗിനുള്ള ഒരു രീതി", "ക്ലിക്ക് കെമിസ്ട്രിയുടേയും ബയോഓർത്തോഗണൽ കെമിസ്ട്രിയുടേയും വികസനം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ വലിയ നഗരങ്ങളിലെ വായു മലിനീകരണത്തിന് കാരണമാകുന്നത് ഏതു ലോഹത്തിന്റെ സാന്നിധ്യമാണ്?", options: ["അമോണിയ", "ലെഡ്", "മഗ്നീഷ്യം", "ഓസോൺ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "അവനി ലഖേര പാരാലിമ്പിക്സിൽ സ്വർണ്ണം നേടിയത് ഏത് ഇനത്തിലാണ്?", options: ["10 മീ. എയർ റൈഫിൾ വിഭാഗം", "25 മീ. എയർ റൈഫിൾ വിഭാഗം", "75 മീ. എയർ റൈഫിൾ വിഭാഗം", "100 മീ. എയർ റൈഫിൾ വിഭാഗം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'വരിക വരിക സഹജരേ' എന്നു തുടങ്ങുന്ന ദേശഭക്തി ഗാനത്തിന്റെ രചയിതാവ് ആര്?", options: ["സഹോദരൻ അയ്യപ്പൻ", "അംശി നാരായണപിള്ള", "കുമാരനാശാൻ", "എ.കെ. ഗോപാലൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കഥകളിയിലെ ആദ്യത്തെ ചടങ്ങിന്റെ പേര് എന്ത്?", options: ["തിരനോട്ടം", "പുറപ്പാട്", "കേളികൊട്ട്", "തോടയം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പി. കേശവദേവ് രചിച്ച 'ഉലക്ക' എന്ന നോവൽ ഏത് സമരത്തെ പശ്ചാത്തലമാക്കി എഴുതിയിട്ടുള്ളതാണ്?", options: ["പുന്നപ്ര വയലാർ സമരം", "കയ്യൂർ സമരം", "കല്ലുമാല സമരം", "വൈക്കം സത്യാഗ്രഹം"], correctOptionIndex: 0 },
  // Q56 deleted ('X')
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ കാർബൺ ന്യൂട്രൽ ഫാം (സീഡ് ഫാം) എവിടെ സ്ഥിതിചെയ്യുന്നു?", options: ["പറവൂർ താലൂക്കിലെ പല്ലം തുരുത്ത്", "ചെവുതുരുത്ത്", "ഗോതുരുത്ത്", "ആലുവ താലൂക്കിലെ തുരുത്ത്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യൻ ഒളിമ്പിക് അസ്സോസിയേഷന്റെ ആദ്യ വനിതാ പ്രസിഡന്റ്:", options: ["അധില സുമാരിവാല", "പി.ടി. ഉഷ", "ഷൈനി വിൽസൺ", "മേരികോം"], correctOptionIndex: 1 },
  // Q59 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "വിവിധ തരത്തിലും പ്രോട്ടോക്കോളിലും പ്രവർത്തിക്കുന്ന കമ്പ്യൂട്ടർ ശൃംഖലകളെ ബന്ധിപ്പിക്കാൻ ________ ഉപയോഗിക്കുന്നു.", options: ["റൂട്ടർ", "ഗേറ്റ്വേ", "ബ്രിഡ്ജ്", "സ്വിച്ച്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'ഡക്ക്ഡക്ക്ഗോ' എന്നത്:", options: ["പ്രോഗ്രാമിങ് ലാംഗ്വേജ് ആണ്", "ഒരു ബ്രൗസർ ആണ്", "ഓൺലൈൻ ഗെയിം ആണ്", "ഒരു സെർച്ച് എൻജിൻ ആണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇ-മെയിൽ ഉപയോക്താക്കളുടെ സമ്മതമില്ലാതെ പ്രചാരണത്തിന് അയക്കുന്ന സന്ദേശമാണ്:", options: ["ഹാക്കിങ്", "ഫിഷിങ്", "സ്പാംസ്", "വൈറസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കമ്പ്യൂട്ടറിൽ ഉപയോഗിക്കുന്ന ഒരു ഇൻപുട്ട് ഉപകരണമാണ്:", options: ["പ്രിന്റർ", "പ്ലോട്ടർ", "സ്കാനർ", "ബ്ലൂ-റേ ഡിവിഡി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അറിയാനുള്ള അവകാശ നിയമം, 2005 ന്റെ ശരിയായ പ്രസ്താവനകൾ:\n(i) വിവരങ്ങൾ പൗരന്മാർക്ക് നിർബാധം ലഭ്യമാക്കുക\n(ii) പ്രവർത്തനങ്ങളിൽ സുതാര്യതയും ഉത്തരവാദിത്തവും വർദ്ധിപ്പിക്കുക\n(iii) എല്ലാ വിവരങ്ങളും ഡിജിറ്റൽ രൂപത്തിലാക്കുക\n(iv) കേന്ദ്ര/സംസ്ഥാന ഇൻഫർമേഷൻ കമ്മീഷനുകളുടെ രൂപവത്ക്കരണം", options: ["(i) & (ii) മാത്രം", "(i), (ii), (iv) മാത്രം", "(i), (ii), (iii) മാത്രം", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "തത്വം: നിർമ്മാതാവിന് അവസാന ഉപഭോക്താവിനോടുവരെ ബാധ്യത ഉണ്ട്. 'X' അടച്ച വെയ്ൻ കുപ്പി വാങ്ങി സുഹൃത്ത് 'Y'ക്ക് നൽകി; അഴുകിയ ഒച്ചിന്റെ അവശിഷ്ടം 'Y'യുടെ ഗ്ലാസ്സിൽ വീണു:", options: ["നിർമ്മാതാവിനു 'Y' ക്കു നഷ്ടപരിഹാരം നൽകാൻ ബാധ്യത ഉണ്ട്", "നിർമ്മാതാവിനു 'X' മായിട്ടാണ് ഉടമ്പടി എന്നതിനാൽ 'Y' ക്കു ബാധ്യത ഇല്ല", "'X' 'Y' ക്കു നഷ്ടപരിഹാരം നൽകണം", "മേൽപ്പറഞ്ഞവ ഒന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് മൗലികാവകാശ വിഭാഗത്തിലാണ് 'തൊട്ടുകൂടായ്മ നിർമ്മാർജ്ജനം' ഉൾപ്പെടുത്തിയിരിക്കുന്നത്?", options: ["മതസ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം", "തുല്യതയ്ക്കുള്ള അവകാശം", "സ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം", "ചൂഷണത്തിനെതിരായുള്ള അവകാശം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പ്രസ്താവന [A]: പരാതിക്കാരിയായ സ്ത്രീക്ക് നിയമപ്രകാരം അർഹതപ്പെട്ട സ്വത്തിന്റെ ഓഹരി നിഷേധിച്ചാൽ അത് ഗാർഹിക പീഡനമാണ്.\nപ്രസ്താവന [R]: സാമ്പത്തിക പീഡനത്തിന്റെ പരിധിയിൽ വരുന്ന അവകാശങ്ങൾ നിഷേധിക്കുന്നത് ഗാർഹിക പീഡനമാണ്.", options: ["[A] യും [R] ഉം ശരിയാണ്, [R], [A] യുടെ ശരിയായ വിശദീകരണവുമാണ്", "[A] യും [R] ഉം ശരിയാണ്, എന്നാൽ [R] [A] യുടെ ശരിയായ വിശദീകരണമല്ല", "[A] ശരിയാണ്, പക്ഷെ [R] തെറ്റാണ്", "[A] തെറ്റാണ്, പക്ഷെ [R] ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ:\n(i) കുട്ടികൾക്ക് എതിരായിട്ടുള്ള എല്ലാ കുറ്റകൃത്യങ്ങളും പോക്സോ നിയമത്തിന്റെ പരിധിയിൽ വരും\n(ii) കുട്ടികൾക്ക് എതിരായിട്ടുള്ള ലൈംഗിക അതിക്രമങ്ങൾ റിപ്പോർട്ട് ചെയ്യാതിരിക്കുന്നത് പോക്സോ നിയമപ്രകാരം കുറ്റകരമാണ്", options: ["(i) ശരി (ii) തെറ്റ്", "(i) തെറ്റ് (ii) ശരി", "(i) ഉം (ii) ഉം ശരിയാണ്", "(i) ഉം (ii) ഉം തെറ്റാണ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർമാൻ (2023) ആരാണ്?", options: ["ശ്രീ ജസ്റ്റിസ് കെ.ജി. ബാലകൃഷ്ണൻ", "ശ്രീ ജസ്റ്റിസ് അരുൺ കുമാർ മിശ്ര", "ശ്രീ ജസ്റ്റിസ് ആർ.എൻ. ലോധ", "ഇവർ ആരുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യാവകാശങ്ങളെക്കുറിച്ചുള്ള പൊതുപ്രഖ്യാപനം (UDHR) ഐക്യരാഷ്ട്രസഭയുടെ പൊതുസഭ പാസ്സാക്കി അംഗീകരിച്ചത് എന്നാണ്?", options: ["ഡിസംബർ 1, 1948", "ഡിസംബർ 10, 1948", "ജനുവരി 1, 1948", "ഡിസംബർ 31, 1948"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "250 മീറ്റർ നീളമുള്ള ഒരു ട്രെയിൻ 150 മീറ്റർ നീളമുള്ള ഒരു പാലം കടക്കാൻ 30 സെക്കന്റ് എടുത്താൽ അതിന്റെ വേഗത എന്ത്?", options: ["44 കി.മീ./മണിക്കൂർ", "52 കി.മീ./മണിക്കൂർ", "48 കി.മീ./മണിക്കൂർ", "40 കി.മീ./മണിക്കൂർ"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "10 നും 100 നും ഇടയിൽ 3 കൊണ്ട് നിശ്ശേഷം ഹരിക്കാവുന്ന എത്ര സംഖ്യകൾ ഉണ്ട്?", options: ["30", "28", "32", "26"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4000 രൂപ 10% പലിശ നിരക്കിൽ ഇരട്ടിക്കാൻ എത്ര വർഷം കഴിയണം?", options: ["8", "10", "12", "6"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "500 രൂപയുടെ ഹെഡ് സെറ്റ് 15% വില കൂട്ടിയശേഷം 15% വില കുറയ്ക്കുന്നുവെങ്കിൽ ലാഭമോ നഷ്ടമോ? എത്ര രൂപ?", options: ["നഷ്ടം, 11.20 രൂപ", "ലാഭം, 11.15 രൂപ", "ലാഭം, 11.35 രൂപ", "നഷ്ടം, 11.25 രൂപ"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4ˣ = 4 / 2ˣ ആയാൽ 'x'-ന്റെ വില എന്ത്?", options: ["3/4", "2/3", "1/4", "4/3"], correctOptionIndex: 1 },
  // Q76 deleted ('X')
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിലെ സമയം 8 മണി 10 മിനിറ്റ് എങ്കിൽ മിനിറ്റ് സൂചിക്കും മണിക്കൂർ സൂചിക്കും ഇടയിലുള്ള കോണളവ് എത്ര?", options: ["175°", "180°", "178°", "185°"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "÷ എന്നാൽ − ഉം, + എന്നാൽ ÷ ഉം, × എന്നാൽ + ഉം, − എന്നാൽ × ഉം ആണെങ്കിൽ 15 + 3 ÷ 7 × 3 − 4 എത്ര?", options: ["24", "−4", "12", "10"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിലെ സമയം 1 മണി 10 മിനിറ്റ് കാണിക്കുന്നു എങ്കിൽ അതിന്റെ പ്രതിബിംബത്തിലെ സമയം എത്ര ആയിരിക്കും?", options: ["10 മ. 50 മി.", "10 മ. 40 മി.", "11 മ. 05 മി.", "12 മ. 05 മി."], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "'ഫ്രെയി'മിനു 'ചിത്രം' എങ്ങനെയോ അങ്ങനെയാണ്:", options: ["മേശക്കു നിലം", "കപ്പിന് സോസ്സർ", "പുറംചട്ടക്ക് പുസ്തകം", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "We have moved ______ from that location.", options: ["themselves", "himself", "ourselves", "itself"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "The cat was sleeping ______ the tree.", options: ["under", "for", "from", "about"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "By the time it started raining, we ______ home.", options: ["has reached", "had reached", "reached", "reach"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "I ______ play violin when I was a child.", options: ["shall", "will", "must", "could"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: 'Identify the correct indirect/reported speech: "I am waiting for Meenu", she said.', options: ["She said (that) she is waiting for Meenu", "She said (that) she was waiting for Meenu", "She said (that) she had been waiting for Meenu", "She said (that) she has been waiting for Meenu"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "I ______ my friend's pet dog when he is away.", options: ["look through", "look round", "look after", "look ahead"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "The king's eldest son is the ______ to the throne.", options: ["heir", "hare", "hire", "hair"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "One who is engaged in charitable works:", options: ["Anthropologist", "Philanthropist", "Philosopher", "Ambidexter"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Synonym of the word 'betray' is:", options: ["seize", "rectify", "deceive", "admit"], correctOptionIndex: 2 },
  // Q90 deleted ('X')
  { subjectCode: "regional-language", questionMl: "________ ആണ് ഉന്മീലനത്തിന്റെ വിപരീത രൂപം:", options: ["അനുക്രമം", "നിമീലനം", "ലോചനം", "ഉല്ലേഖം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "കണ്ടു എന്നത് പിരിച്ചെഴുതുക:", options: ["കൺ + ടൂ", "കൻ + ടു", "കൺ + തു", "ക + ണ്ടു"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "കൂട്ടത്തിൽ പെടാത്തത് ഏത്?", options: ["ആദർശം", "ദർപ്പണം", "കണ്ണാടി", "കൈതവം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "അ + അൻ — അവൻ ഇവിടെ സന്ധിയേത്?", options: ["ദ്വിത്വം", "ആദേശം", "ആഗമം", "ലോപം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'Apple of the eye' എന്ന ഇംഗ്ലീഷ് ശൈലിയുടെ വിവർത്തനമാണ്:", options: ["മുതലക്കണ്ണീർ", "കണ്ണിലുണ്ണി", "ഉള്ളുകളികൾ", "കണ്ടതും കേട്ടതും"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'കൊച്ചി കണ്ടവനച്ചി വേണ്ട' എന്ന ചൊല്ലിന്റെ അർത്ഥം:", options: ["കൊച്ചിയുടെ മാഹാത്മ്യം", "കൊല്ലത്തിന്റെ വൈശിഷ്ട്യം", "സമയദോഷം", "കാഴ്ചയുടെ കുറവ്"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "മടി + ശീല ചേർത്തെഴുതിയ രൂപമാണ്:", options: ["മടിശീല", "മടിച്ചീല", "മടിശ്ചീല", "മടിശ്ശീല"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ രൂപം കണ്ടെത്തി എഴുതുക:", options: ["യാദൃശ്ചികം", "യാദൃശ്ശികം", "യാദൃച്ഛികം", "യാദൃച്ചികം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "കുടിക്കുവാൻ ആഗ്രഹിക്കുന്ന ആൾ — ഒറ്റപ്പദമാക്കുക:", options: ["പിപഠിഷു", "ബുഭുക്ഷു", "പിപാസു", "ദിദൃക്ഷു"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'വെള്ളത്തിലെഴുതുക' എന്ന പ്രയോഗത്തിനർത്ഥം:", options: ["ഫലമില്ലാതെ പ്രവർത്തിക്കുക", "കരുണ കാണിക്കുക", "കേൾവിക്കുറവ്", "ശ്രദ്ധക്കുറവ്"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC LDC / Jr. Assistant (034/2023-M, 06-May-2023) Final Key",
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
