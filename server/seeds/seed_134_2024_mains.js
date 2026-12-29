import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2024 (134/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "10th Level Mains 2024 (134/2024-M) — Official PYQ Mock Test (95 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 457–475, Code A).
// Post: Office Attender Grade II (General Category, 08-Oct-2024).
// Official Final Answer Key (page 475, Code A). Duration: 90 min.
// 5 officially deleted questions ('X' in Final Key Code A) excluded: Q10, Q14, Q22, Q23, Q84.
const QUESTIONS = [
  // Q1–Q13 (pages 457–458; Q10=X skipped)
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ മാർകുര്യാക്കോസ്-ഏലിയാസ് ചാവറയുടെ പ്രസിദ്ധീകരണങ്ങളിൽ പെടാത്തത്?\n(i) ആത്മാനുതാപം, ഇടയനാടകങ്ങൾ\n(ii) അഭിനവകേരളം, ആത്മവിദ്യാകാഹളം\n(iii) നാലാഗമങ്ങൾ, ധ്യാനസല്ലാപങ്ങൾ\n(iv) വേദാധികാരനിരൂപണം, അരുൾനൂൽ", options: ["(i), (ii) & (iii) എന്നിവ", "(i) & (iii) എന്നിവ", "(ii) & (iv) എന്നിവ", "(i), (ii), (iii), & (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ക്യാപ്റ്റൻ ഡിലനോയ് ഏതു യുദ്ധവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["ആറ്റിങ്ങൽ കലാപം", "ചാന്നാർ കലാപം", "1-ാം പഴശ്ശി കലാപം", "കുളച്ചൽ യുദ്ധം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "‘ഇൻ മെമ്മോറിയം’ എന്ന പേരിൽ പ്രശസ്തമായ ചിത്രം വരച്ചത് ആരാണ്?", options: ["ജോസഫ് നോയൽ പേറ്റൻ", "തോമസ് ജോൺസ് ബാർക്കർ", "അമൃത ഷെർഗിൽ", "നന്ദലാൽ ബോസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവരിൽ ഹോം റൂൾ പ്രസ്ഥാനവുമായി ബന്ധപ്പെട്ട വ്യക്തികൾ :\n(i) ആനിബസന്റ്\n(ii) ഡേവിഡ് ഹാരേ\n(iii) എസ്. സുബ്രഹ്മണ്യ അയ്യർ\n(iv) ലോകമാന്യതിലക്", options: ["(i), (ii), (iii), & (iv)", "(i), (iii) & (iv)", "(ii) & (iv)", "(ii) & (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഫ്രാൻസിലെ ജേക്കൊബിൻ ക്ലബ്ബിൽ അംഗമായിരുന്ന ഇന്ത്യയിലെ ഭരണാധികാരി :", options: ["മാർത്താണ്ഡവർമ്മ", "ഹൈദരാലി", "ടിപ്പു സുൽത്താൻ", "പഴശ്ശിരാജ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2024 ൽ ഐക്യരാഷ്ട്രസഭ ഏതു മേഖലയുമായി ബന്ധപ്പെട്ട വർഷാചരണമാണ് പ്രഖ്യാപിച്ചിട്ടുള്ളത്?", options: ["അന്താരാഷ്ട്ര ധാന്യ വർഷം", "അന്താരാഷ്ട്ര കർഷക വർഷം", "അന്താരാഷ്ട്ര ചെറുധാന്യ വർഷം", "അന്താരാഷ്ട്ര ഒട്ടക വർഷം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിട്ടുള്ളവയിൽ ഭൂമി സൂര്യനോട് അടുത്തു വരുന്ന സൂര്യ സമീപന ദിനം (പെരിഹീലിയൻ) എന്നാണ്?", options: ["ജനുവരി 3", "മാർച്ച് 21", "ജൂലൈ 4", "ഡിസംബർ 22"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നമ്മുടെ രാജ്യത്തിന്റെ ധാരാതലീയ ഭൂപടങ്ങൾ (ടോപ്പോഷീറ്റ്) നിർമ്മിക്കുന്ന ഔദ്യോഗിക ഏജൻസിയായ സർവ്വേ ഓഫ് ഇന്ത്യയുടെ ആസ്ഥാനം :", options: ["കൽക്കട്ട", "ഹൈദ്രാബാദ്", "ഡെറാഡൂൺ", "ബാംഗ്ലൂർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സഹ്യാദ്രിയിലെ മഹാബലേശ്വറിന് അടുത്ത് നിന്നും ഉത്ഭവിക്കുന്ന ഉപദ്വീപീയ നദി ഏത്?", options: ["കാവേരി", "കൃഷ്ണ", "ഗോദാവരി", "മഹാനദി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കോട്ടപ്പുറം മുതൽ കൊല്ലം വരെയുള്ള ഇന്ത്യയിലെ ദേശീയ ജലപാത :", options: ["NW1", "NW2", "NW3", "NW4"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "വിദ്യാഭ്യാസ രംഗത്ത് ബഹുഭാഷാ തത്വം പ്രോത്സാഹിപ്പിക്കുന്നതിനായി ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് അടിസ്ഥാനമാക്കിയുള്ള കേന്ദ്രസർക്കാരിന്റെ പ്ലാറ്റ്ഫോം ഏത്?", options: ["ലിയോനാഡോ", "അനുവാദിനി", "ചാറ്റ് ജി പി റ്റി", "ജെമിനി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ രണ്ടാം പഞ്ചവത്സര പദ്ധതിയുമായി ബന്ധമില്ലാത്തത് ഏത്?\n(i) മഹലനോബിസ് മാതൃകയെ അടിസ്ഥാനപ്പെടുത്തിയിട്ടുള്ളതാണ്\n(ii) മനുഷ്യ വിഭവശേഷി വികസനം ആയിരുന്നു ലക്ഷ്യം\n(iii) വ്യവസായ വികസനത്തിൽ ശ്രദ്ധ കേന്ദ്രീകരിച്ചു\n(iv) വിദേശ രാജ്യങ്ങളുടെ സഹായത്തോടെ രാജ്യത്തിന്റെ വിവിധ ഭാഗങ്ങളിൽ ഉരുക്കു നിർമ്മാണശാലകൾ സ്ഥാപിച്ചു", options: ["(ii)", "(i), (iii)", "(iii)", "(iv)"], correctOptionIndex: 0 },
  // Q14–Q31 (pages 459–462; Q14=X, Q22=X, Q23=X skipped)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഉദാരവൽക്കരണത്തിന് കാരണമായത് എന്താണ്?", options: ["വ്യാപാര രംഗത്തുള്ള ചൈനയുടെ മുന്നേറ്റം", "ഇന്ത്യയുടെ കടുത്ത സാമ്പത്തിക പ്രതിസന്ധിയും കമ്മിയും", "ഇന്ത്യയും പാകിസ്ഥാനുമായുള്ള യുദ്ധം", "കേന്ദ്ര ഗവൺമെന്റിന്റെ നിയന്ത്രണത്തിലുള്ള അതൃപ്തി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ബാങ്കിംഗ് ഇതര ധനകാര്യ സ്ഥാപനം അല്ലാത്തത് ഏത്?", options: ["ഇൻവെസ്റ്റ്മെന്റ് കമ്പനികൾ", "ഇൻഷുറൻസ് ബാങ്കുകൾ", "മ്യൂച്വൽ സേവിംഗ്സ് ബാങ്കുകൾ", "വാണിജ്യ ബാങ്കുകൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഹരിത വിപ്ലവുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) ഇതിന്റെ വക്താവ് എം. എസ്. സ്വാമിനാഥൻ ആണ്\n(ii) ആദ്യ കാലഘട്ടങ്ങളിൽ ഇത് ഗോതമ്പ് വിപ്ലവം എന്നാണ് അറിയപ്പെട്ടിരുന്നത്\n(iii) രാസവളങ്ങളും രാസകീടനാശിനികളും ഉപയോഗിച്ചുള്ള കൃഷി രീതിയാണിത്\n(iv) ഹരിത വിപ്ലവം വ്യവസായ വികസനം സാധ്യമാക്കി", options: ["(i), (ii), (iv)", "(ii), (iii), (iv)", "(i), (ii), (iii)", "(i), (iv)"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "പാലിന്റെയും പയർ വർഗ്ഗങ്ങളുടെയും ഉൽപ്പാദന കാര്യത്തിൽ നിലവിൽ ഇന്ത്യയ്ക്ക് എത്രാമത്തെ സ്ഥാനമാണ്?", options: ["ഒന്നാം സ്ഥാനം", "രണ്ടാം സ്ഥാനം", "മൂന്നാം സ്ഥാനം", "നാലാം സ്ഥാനം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "പതിനാറാം ധനകാര്യ കമ്മീഷൻ ചെയർമാനായി നിയമിക്കപ്പെട്ടത് ആരാണ്?", options: ["വിരാൾ ആചാര്യ", "ജഗദീഷ് ഭഗവതി", "അരവിന്ദ് പനഗാരിയ", "അമിത്ത് മിത്ര"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ നിർമ്മാണസഭയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏവ/ഏത്?\n(i) ക്യാബിനറ്റ് മിഷൻ എന്നറിയപ്പെട്ട ബ്രിട്ടീഷ് ക്യാബിനറ്റ് കമ്മിറ്റി നിർദ്ദേശിച്ച രൂപരേഖ അടിസ്ഥാനമാക്കിയാണ് ഭരണഘടനാ നിർമ്മാണസഭ രൂപീകരിച്ചത്\n(ii) സാർവ്വത്രിക വോട്ടവകാശത്തെ അടിസ്ഥാനമാക്കിയാണ് ഭരണഘടനാ നിർമ്മാണസഭയിലെ അംഗങ്ങളെ തെരഞ്ഞെടുക്കുന്നത്\n(iii) 1935-ലെ ഗവൺമെന്റ് ഓഫ് ഇന്ത്യാ ആക്റ്റിലൂടെ സ്ഥാപിക്കപ്പെട്ട പ്രവശ്യാ നിയമനിർമ്മാണസഭകളിലെ അംഗങ്ങൾ പരോക്ഷ തെരഞ്ഞെടുപ്പിലൂടെയാണ് ഭരണഘടനാ നിർമ്മാണസഭയിലെ അംഗങ്ങളെ തെരഞ്ഞെടുത്തത്\n(iv) ജനസംഖ്യാനുപാതികമായി ഓരോ പ്രവശ്യക്കും, നാട്ടുരാജ്യത്തിനും സീറ്റുകൾ അനുവദിച്ചിരുന്നു", options: ["(i), (ii), (iii) മാത്രം", "(ii), (iii), (iv) മാത്രം", "(ii), (iv) മാത്രം", "(i), (iii), (iv) മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന വിഷയങ്ങളെ (കോളം-A) ഭരണഘടനയിലെ ഏഴാം പട്ടികയിലെ ലിസ്റ്റുകൾ/അവശിഷ്ടാധികാരങ്ങൾ (കോളം-B) എന്നിവയുമായി യോജിപ്പിച്ചതിൽ ശരിയായവ കണ്ടെത്തുക :\n(i) തുറമുഖങ്ങൾ — കേന്ദ്ര ലിസ്റ്റ്\n(ii) ഭൂമി — സംസ്ഥാന ലിസ്റ്റ്\n(iii) സൈബർ നിയമങ്ങൾ — സംയുക്ത ലിസ്റ്റ്\n(iv) പിന്തുടർച്ചാവകാശം — അവശിഷ്ടാധികാരങ്ങൾ", options: ["(i), (ii), (iv) മാത്രം", "(i), (ii) മാത്രം", "(i), (iii), (iv) മാത്രം", "(ii), (iv) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര മന്ത്രിസഭയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ കണ്ടെത്തുക :\n(i) ഇന്ത്യൻ ഭരണഘടനയിലെ അനുച്ഛേദം - 75 പ്രകാരം പ്രധാനമന്ത്രിയെയും മറ്റ് മന്ത്രിമാരെ പ്രധാനമന്ത്രിയുടെ ഉപദേശപ്രകാരവും രാഷ്ട്രപതിയാണ് നിയമിക്കുന്നത്\n(ii) അനുച്ഛേദം-75(3) പ്രകാരം മന്ത്രിസഭയ്ക്ക് പാർലമെന്റിനോട് കൂട്ടുത്തരവാദിത്വമുണ്ട്\n(iii) 91-ാം ഭരണഘടനാ ഭേദഗതി മന്ത്രിമാരുടെ എണ്ണം ലോകസഭയുടെ ആകെ അംഗസംഖ്യയുടെ ഇരുപത് ശതമാനത്തിൽ കവിയരുതെന്നു വ്യവസ്ഥ ചെയ്തു\n(iv) മന്ത്രിമാരുടെ ശമ്പളവും അലവൻസുകളും പാർലമെന്റ് കാലാകാലങ്ങളിൽ നിശ്ചയിക്കുന്ന നിയമപ്രകാരമായിരിക്കും", options: ["(i), (ii), (iv) മാത്രം", "(ii), (iii) മാത്രം", "(i), (iv) മാത്രം", "(i), (iii), (iv) മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേന്ദ്ര തെരഞ്ഞെടുപ്പ് കമ്മീഷനുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന ഏത്/ഏവ?\n(i) 2024 ലോക്സഭാ തെരഞ്ഞെടുപ്പിന് മുന്നോടിയായി, മുതിർന്ന പൗരന്മാർക്ക് തപാൽ വോട്ട് സൗകര്യം ലഭ്യമാകുന്ന പ്രായം എഴുപത്തഞ്ചിൽ നിന്നും എൺപതാക്കി വർദ്ധിപ്പിച്ചു\n(ii) ഭിന്നശേഷിക്കാർക്ക് തെരഞ്ഞെടുപ്പ് പ്രക്രിയ ലഘൂകരിക്കുന്നതിനായി തെരഞ്ഞെടുപ്പ് കമ്മീഷൻ 'സാക്ഷം' എന്ന പേരിൽ മൊബൈൽ ആപ്ലിക്കേഷൻ അവതരിപ്പിച്ചു\n(iii) 'കെ.വൈ.സി.' എന്നത് തെരഞ്ഞെടുപ്പുമായി ബന്ധപ്പെട്ട പെരുമാറ്റച്ചട്ട ലംഘനം ഉൾപ്പെടെയുള്ള പരാതികളും ക്രമക്കേടുകളും അധികൃതരെ അറിയിക്കുന്നതിനായി തെരഞ്ഞെടുപ്പ് കമ്മീഷൻ അവതരിപ്പിച്ച മൊബൈൽ ആപ്ലിക്കേഷൻ ആണ്\n(iv) 'സ്വീപ്' എന്നത് തെരഞ്ഞെടുപ്പിനെ കുറിച്ചുള്ള അവബോധവും തെരഞ്ഞെടുപ്പിലുള്ള പങ്കാളിത്തവും പ്രോത്സാഹിപ്പിക്കുന്നതിന് വേണ്ടിയുള്ള തെരഞ്ഞെടുപ്പ് കമ്മീഷന്റെ പരിപാടിയാണ്", options: ["(i), (iii) മാത്രം", "(ii), (iv) മാത്രം", "(ii), (iii) മാത്രം", "(i), (ii), (iii), (iv)"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "106-ാമത്തെ ഭരണഘടനാ ഭേദഗതിയുടെ ഭാഗമല്ലാത്ത പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\n(i) ലോകസഭയിലും സംസ്ഥാന നിയമസഭകളിലും മൂന്നിലൊന്നു സീറ്റുകൾ സ്ത്രീകൾക്കായി സംവരണം ചെയ്യുന്നു\n(ii) ദേശീയ തലസ്ഥാനമായ ഡൽഹി കൂടാതെ കേന്ദ്രഭരണപ്രദേശമായ പോണ്ടിച്ചേരി എന്നിവിടങ്ങളിലെ നിയമസഭകളിലും മൂന്നിലൊന്നു സീറ്റുകൾ വനിതകൾക്കായി സംവരണം ചെയ്യുന്നു\n(iii) ലോകസഭയിലും സംസ്ഥാന നിയമസഭകളിലും പട്ടികജാതി, പട്ടികവർഗ്ഗ വിഭാഗങ്ങൾക്കായി സംവരണം ചെയ്ത സീറ്റുകൾക്ക് ഇത് ബാധകമല്ല\n(iv) ഓരോ അതിർത്തി നിർണ്ണയത്തിനു ശേഷവും സ്ത്രീകൾക്കായി സംവരണം ചെയ്യപ്പെട്ട സീറ്റുകൾ പാർലമെന്റ് ഉണ്ടാക്കിയ നിയമപ്രകാരം നിർണ്ണയിക്കും", options: ["(i), (ii) മാത്രം", "(ii), (iv) മാത്രം", "(iii), (iv) മാത്രം", "(ii), (iii) മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ ഒരു ഭരണഘടനാ സ്ഥാപനമാണ്. താഴെ പറയുന്ന ഏത് ഭരണഘടനാ അനുച്ഛേദ പ്രകാരമാണ് ഇത് സ്ഥാപിതമായത്?", options: ["അനുച്ഛേദം 243 K", "അനുച്ഛേദം 279 A", "അനുച്ഛേദം 338 A", "അനുച്ഛേദം 338 B"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന മുഖ്യമന്ത്രി ചെയർമാൻ ആയിട്ടുള്ള സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റിയുടെ വൈസ് ചെയർമാൻ ആരാണ്?", options: ["വിദ്യാഭ്യാസ വകുപ്പ് മന്ത്രി", "റവന്യൂ വകുപ്പ് മന്ത്രി", "ആരോഗ്യ വകുപ്പ് മന്ത്രി", "കൃഷി വകുപ്പ് മന്ത്രി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ കേരളാ അഡ്മിനിസ്ട്രേറ്റീവ് സർവ്വീസുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) കേരളാ അഡ്മിനിസ്ട്രേറ്റീവ് സർവ്വീസിലേക്ക് ഉദ്യോഗസ്ഥരെ തെരഞ്ഞെടുക്കുന്നത് കേരളാ പബ്ലിക് സർവ്വീസ് കമ്മീഷനാണ്\n(ii) ഇന്ത്യൻ സിവിൽ സർവ്വീസിന് സമാനമായി കേരളത്തിൽ രൂപപ്പെടുത്തിയ സർവ്വീസാണ് ഇത്\n(iii) കേരളാ അഡ്മിനിസ്ട്രേറ്റീവ് സർവ്വീസ് നിലവിൽ വന്നത് 2018 ജനുവരി 1-ാം തീയതിയാണ്", options: ["(ii)", "(iii)", "(i)", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ നിന്നുള്ള റംസാർ സൈറ്റുകളിൽ ഉൾപ്പെടാത്തതേത്?", options: ["ശാസ്താംകോട്ട കായൽ", "വേമ്പനാട്ട് കായൽ", "അഷ്ടമുടി കായൽ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സമഗ്ര ഭൂപരിഷ്കരണ നിയമം നിർമ്മിക്കുന്നതിനായി ഒന്നാം ഇ.എം.എസ്. സർക്കാരിന്റെ കാലത്ത് ഒരു സമിതി രൂപീകരിക്കുകയുണ്ടായി. താഴെ പറയുന്നവരിൽ ആരായിരുന്നു സമിതിയുടെ അദ്ധ്യക്ഷൻ :", options: ["സി. അച്യുത മേനോൻ", "കെ. കരുണാകരൻ", "ആർ. ശങ്കർ", "ഇവരാരുമല്ല"], correctOptionIndex: 0 },
  // Q32–Q53 (pages 463–466)
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന സർക്കാരിന്റെ 'മിഠായി' പദ്ധതി താഴെ പറയുന്നവയിൽ എന്തുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["കുട്ടികൾക്ക് വേണ്ടി കേരളാ ബാലാവകാശ സംരക്ഷണ കമ്മീഷൻ ആരംഭിച്ച പദ്ധതി", "കുട്ടികളിലെ മാനസിക സമ്മർദ്ദം ലഘൂകരിക്കാൻ വേണ്ടി കേരളാ പോലീസ് ആരംഭിച്ച പദ്ധതി", "സ്കൂൾ കുട്ടികൾക്ക് വേണ്ടി നടപ്പിലാക്കിയ ആരോഗ്യ പദ്ധതി", "പ്രമേഹ ബാധിതരായ കുട്ടികളെ സഹായിക്കാൻ ആവിഷ്കരിച്ച പദ്ധതി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഏറെ പതിറ്റാണ്ടുകളായി പൊതുമണ്ഡലത്തിൽ സജീവ സാന്നിധ്യമായിരുന്ന ഒ.ആർ. കേളു കേരളാ മന്ത്രിസഭയിൽ അംഗമായി ചുമതലയേറ്റു. താഴെ പറയുന്നവയിൽ ഏത് നിയോജകമണ്ഡലത്തെയാണ് ഇദ്ദേഹം പ്രതിനിധാനം ചെയ്യുന്നത് :", options: ["മാനന്തവാടി", "കൽപ്പറ്റ", "തിരുവമ്പാടി", "സുൽത്താൻ ബത്തേരി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ഏത് രാജ്യമാണ് ടസാർ സിൽക്കിന്റെ ഉത്പാദനത്തിൽ രണ്ടാം സ്ഥാനത്ത് നിൽക്കുന്നത്?", options: ["ജപ്പാൻ", "റഷ്യ", "ഇന്ത്യ", "ഈജിപ്ത്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കണ്ണിലെ പ്രകാശഗ്രാഹികൾ കാണപ്പെടുന്ന ആന്തരപാളി ഏത്?", options: ["ദൃഷ്ടിപടലം", "രക്തപടലം", "പ്യൂപ്പിൾ", "കോർണിയ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ജമുനാപാരി, സൂർത്തി, മലബാറി എന്നിവ ഏത് വളർത്തു മൃഗത്തിന്റെ വിവിധ ഇനങ്ങളാണ്?", options: ["പന്നി", "ആട്", "എരുമ", "പശു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കുരങ്ങ്പനി (കെ.എഫ്.ഡി.) എന്ന രോഗത്തിന് കാരണമാകുന്ന രോഗാണു ഏത്?", options: ["ബാക്ടീരിയ", "ഫംഗസ്", "പ്രോട്ടോസോവ", "വൈറസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "WWF ന്റെ ആസ്ഥാനം എവിടെയാണ്?", options: ["ന്യൂയോർക്ക്", "സ്വിറ്റ്സർലന്റ്", "ജനീവ", "വിയന്ന"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "എന്താണ് ‘ശരണ്യ പദ്ധതി’?", options: ["സ്ത്രീകൾക്കുള്ള സ്വയം തൊഴിൽ പദ്ധതി", "അവിവാഹിതരായ അമ്മമാർക്കുള്ള പ്രതിമാസ ധനസഹായ പദ്ധതി", "സ്ത്രീകൾക്ക് സുരക്ഷിതമായി അന്തിയുറങ്ങാനുള്ള പദ്ധതി", "നാട്ടിൽ മടങ്ങിയെത്തുന്ന പ്രവാസികൾക്കുള്ള ധനസഹായ പദ്ധതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിറ്റാമിൻ B-1 ന്റെ കുറവ് മൂലമുണ്ടാകുന്ന രോഗം ഏത്?", options: ["സ്കർവി", "റിക്കെറ്റ്സ്", "നിശാന്ധത", "ബെറിബെറി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2024 ലെ ലോകപരിസ്ഥിതി ദിനത്തിന്റെ ആതിഥേയ രാജ്യം :", options: ["ഇന്ത്യ", "ചൈന", "സൗദി അറേബ്യ", "കാനഡ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയുടെ ആകർഷണ വലയം ഭേദിച്ച് പുറത്തു പോകുവാൻ ഒരു വസ്തുവിനുണ്ടായിരിക്കേണ്ട ഏറ്റവും കുറഞ്ഞ പ്രവേഗമാണ് പാലായന പ്രവേഗം. പാലായന പ്രവേഗത്തെക്കുറിച്ച് താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\n(i) ഒരു വസ്തുവിന്റെ മാസ്സ് കൂടുതലാണെങ്കിൽ പാലായന പ്രവേഗം കൂടുതലായിരിക്കും\n(ii) ഒരു വസ്തുവിന്റെ പാലായന പ്രവേഗം അതിന്റെ മാസിനെ ആശ്രയിക്കുന്നില്ല\n(iii) ഭൂമിയുടെ ഉപരിതലത്തിൽ നിന്നുള്ള പാലായന പ്രവേഗം 11.2 km/hour ആണ്", options: ["(i) മാത്രം ശരിയാണ്", "(i) ഉം (iii) ഉം ശരിയാണ്", "(ii) മാത്രം ശരിയാണ്", "(ii) ഉം (iii) ഉം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഉപകരണത്തിന്റെ പവർ 690 W ആണ്. അതിന് 230 V വോൾട്ടേജ് നൽകിയാൽ അതിലൂടെ പ്രവഹിക്കുന്ന വൈദ്യുതി എത്രയായിരിക്കും?", options: ["5 A", "3 A", "30 A", "500 A"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കാർ കഴുകുന്ന സർവ്വീസ് സ്റ്റേഷനുകളിൽ കാർ ഉയർത്താൻ ഉപയോഗിക്കുന്ന ഹൈഡ്രോളിക് ജാക്ക് ഏത് നിയമം അനുസരിച്ചാണ് പ്രവർത്തിക്കുന്നത്?", options: ["ന്യൂട്ടന്റെ രണ്ടാം ചലന നിയമം", "പാസ്കൽ നിയമം", "ന്യൂട്ടന്റെ മൂന്നാം ചലന നിയമം", "സ്റ്റോക്ക് നിയമം"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഏത് പഠനവുമായി ബന്ധപ്പെട്ട സംഭാവനയ്ക്കാണ് 2023 ലെ ഭൗതികശാസ്ത്ര നോബൽ പുരസ്കാരം ലഭിച്ചത്?", options: ["ഇലക്ട്രോ മാഗ്നറ്റിസം", "ഫോട്ടോണിക്സ്", "ഇലക്ട്രോണിക്സ്", "ഇലക്ട്രോൺ ഡൈനാമിക്സ്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "വിക്രം-എസ് എന്ന റോക്കറ്റിനെക്കുറിച്ചുള്ള ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\n(i) സ്വകാര്യ മേഖലയിൽ വികസിപ്പിച്ച ഇന്ത്യയുടെ ആദ്യത്തെ റോക്കറ്റ്\n(ii) ഹൈദരാബാദ് ആസ്ഥാനമായുള്ള സ്കൈറൂട്ട് എയ്റോസ്പേസ് എന്ന സ്റ്റാർട്ടപ്പാണ് റോക്കറ്റ് വികസിപ്പിച്ചത്\n(iii) റോക്കറ്റിന്റെ വിക്ഷേപണം നടന്നത് 2023 നവംബർ 18 ന് ആണ്\n(iv) ശ്രീഹരിക്കോട്ടയിലെ സതീഷ് ധവാൻ സ്പേസ് സെന്ററിൽ നിന്നാണ് റോക്കറ്റ് വിക്ഷേപിച്ചത്", options: ["(i) ഉം (iii) ഉം ശരിയാണ്", "(i) ഉം (ii) ഉം (iv) ഉം ശരിയാണ്", "(i) ഉം (ii) ഉം (iii) ഉം ശരിയാണ്", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർത്തെഴുതുക :\n(i) ബോയിൽ നിയമം — (1) PV/T = സ്ഥിരാങ്കം\n(ii) ഡാൾട്ടന്റെ നിയമം — (2) V α T ('n' ഉം 'P' യും സ്ഥിരമായിരിക്കും)\n(iii) അവഗാഡ്രോ നിയമം — (3) P_total = P₁ + P₂ + P₃,...Pₙ ('T' ഉം 'V' യും സ്ഥിരമായിരിക്കും)\n(iv) ചാൾസ് നിയമം — (4) P α 1/V ('n' ഉം 'T' യും സ്ഥിരമായിരിക്കും)\n(5) V α n ('T' ഉം 'P' യും സ്ഥിരമായിരിക്കും)", options: ["(i)-(4), (ii)-(3), (iii)-(5), (iv)-(2)", "(i)-(3), (ii)-(4), (iii)-(2), (iv)-(5)", "(i)-(2), (ii)-(3), (iii)-(5), (iv)-(1)", "(i)-(1), (ii)-(2), (iii)-(5), (iv)-(3)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന സബ്ഷെൽ ഇലക്ട്രോൺ വിന്യാസത്തിൽ ശരിയല്ലാത്തവ ഏത്?\n(i) 1S², 2S², 2P⁷\n(ii) 1S², 2S², 2P²\n(iii) 1S², 2S², 2P⁶, 3S², 3P⁶, 4S¹, 3d¹\n(iv) 1S², 2S², 2P⁵, 3S¹", options: ["(ii) & (iii)", "(iv) & (iii)", "(i) & (iv)", "(i) & (ii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാന്ദ്രീകരിച്ച ലോഹ അയിരിനെ വായുവിന്റെ സുലഭമായ സാന്നിധ്യത്തിൽ അതിന്റെ ദ്രവണാങ്കത്തെക്കാൾ കുറഞ്ഞ താപനിലയിൽ ചൂടാക്കുന്ന പ്രക്രിയയാണ് :", options: ["ലീച്ചിംഗ്", "കാൽസിനേഷൻ", "റോസ്റ്റിങ്ങ്", "പ്ലവനപ്രക്രിയ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒഗാനെസ്സോൺ എന്നത് എന്താണ്?", options: ["ഹോർമോൺ", "ആന്റി-മൈക്രോബിയൽ മരുന്ന്", "കൃത്രിമ മൂലകം", "അന്തരീക്ഷപാളിയിൽ കാണപ്പെടുന്ന വാതകം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2023 ലെ രസതന്ത്ര നോബൽ സമ്മാനം നേടിയ കണ്ടുപിടിത്തം എന്തുമായി ബന്ധപ്പെടുന്നു?", options: ["ക്ലിക്ക് കെമിസ്ട്രി", "ക്വാണ്ടം ഡോട്ട്സ്", "അസിമെട്രിക് ഓർഗാനോകാറ്റാലിസിസ്", "ജീനോം എഡിറ്റിംഗ് മേതേഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മലയാളസാഹിത്യത്തിലെ ജ്ഞാനപീഠപുരസ്കാരം നേടിയ എഴുത്തുകാരെ ലഭിച്ച കാലമനുസരിച്ച് ക്രമപ്പെടുത്തുക :", options: ["എം.ടി. വാസുദേവൻ, എസ്.കെ. പൊറ്റക്കാട്, ജി. ശങ്കരക്കുറുപ്പ്, തകഴി ശിവശങ്കരപ്പിള്ള", "തകഴി ശിവശങ്കരപ്പിള്ള, എം.ടി. വാസുദേവൻ നായർ, എസ്.കെ. പൊറ്റക്കാട്, ജി. ശങ്കരക്കുറുപ്പ്", "ജി. ശങ്കരക്കുറുപ്പ്, എസ്.കെ. പൊറ്റക്കാട്, തകഴി ശിവശങ്കരപ്പിള്ള, എം.ടി. വാസുദേവൻ നായർ", "എസ്.കെ. പൊറ്റക്കാട്, തകഴി ശിവശങ്കരപ്പിള്ള, ജി. ശങ്കരക്കുറുപ്പ്, എം.ടി. വാസുദേവൻ നായർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "യൂറോപ്യൻ ഓപ്പറയോട് സാദൃശ്യമുള്ള കേരളീയ കലാരൂപം :", options: ["ചവിട്ടുനാടകം", "യക്ഷഗാനം", "തെയ്യം", "മുടിയേറ്റ്"], correctOptionIndex: 0 },
  // Q54–Q80 (pages 467–470)
  { subjectCode: "general-knowledge", questionMl: "കഥകളിയെ സംബന്ധിച്ച് ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) ഒരു ജനകീയ കലയാണ്\n(ii) ഒരു ദൃശ്യകലയാണ്\n(iii) പ്രധാന വാദ്യോപകരണം മിഴാവാണ്\n(iv) പച്ച, കരി, കത്തി, താടി എന്നീ വിവിധ വേഷവിധാനങ്ങളുണ്ട്", options: ["(i), (iv)", "(ii), (iv)", "(iii), (iv)", "(i), (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ആദ്യത്തെ സർക്കസ് പരിശീലനകേന്ദ്രം എവിടെയാണ്?", options: ["വടകര", "കണ്ണൂർ", "തലശ്ശേരി", "മലപ്പുറം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന സാഹിത്യകാരന്മാരുടെ തൂലികാനാമങ്ങൾ ശരിയായത് തെരഞ്ഞെടുക്കുക :\n(i) ആഷാ മേനോൻ — കെ. ശ്രീകുമാർ\n(ii) ആനന്ദ് — എം.കെ. മേനോൻ\n(iii) ഒളപ്പമണ്ണ — സുബ്രഹ്മണ്യൻ നമ്പൂതിരി\n(iv) വിലാസിനി — പി. സച്ചിദാനന്ദ്", options: ["(i), (iii)", "(ii), (iv)", "(i), (ii)", "(ii), (i)"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "യുനെസ്കോയുടെ സാഹിത്യനഗര പദവി ലഭിക്കുന്ന ഇന്ത്യയിലെ ആദ്യത്തെ നഗരം?", options: ["കൊച്ചി", "കോഴിക്കോട്", "തിരുവനന്തപുരം", "കണ്ണൂർ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ ഫ്രഞ്ച് ഓപ്പൺ വനിതാ സിംഗിൾസ് ചാമ്പ്യൻ :", options: ["ജാസ്മിൻ പൗളിനി", "സോഫിയ കെന്നിൻ", "ഇഗാ സ്വിയാടെക്", "കരോളിന മുച്ചോവ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വെബ് പേജ് നിർമ്മിക്കുവാൻ ഉപയോഗിക്കുന്ന ഒരു കമ്പ്യൂട്ടർ ഭാഷയ്ക്ക് ഉദാഹരണമാണ് :", options: ["എഫ്.ടി.പി.", "എച്ച്.ടി.ടി.പി.", "ജൂംലാ", "എച്ച്.ടി.എം.എൽ."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകൾ പരിഗണിക്കുക :\n(i) ഒരു നെറ്റ് വർക്കിലുള്ള കമ്പ്യൂട്ടറുകൾ തമ്മിൽ വിവരങ്ങൾ കൈമാറാൻ ഹബ്ബും, സ്വിച്ചും ഉപയോഗിക്കുന്നു\n(ii) ഹബ്ബിലേക്ക് വരുന്ന വിവരങ്ങൾ നെറ്റ് വർക്കിലുള്ള എല്ലാ കമ്പ്യൂട്ടറുകളിലേക്കും കൈമാറുന്നു\n(iii) ഏതു കമ്പ്യൂട്ടറിലേക്കാണോ വിവരങ്ങൾ മാറേണ്ടത് അതിലേക്കു മാത്രമേ സ്വിച്ച് നിർദ്ദേശം അയയ്ക്കുകയുള്ളൂ", options: ["ഒന്നും ശരിയല്ല", "എല്ലാം ശരിയാണ്", "(i), (ii) ശരി", "(ii), (iii) ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക :\n(i) ഓപ്പറേറ്റിംഗ് സിസ്റ്റം — (1) ഫയർഫോക്സ്\n(ii) ബ്രൗസർ — (2) പ്ലോട്ടർ\n(iii) ഇൻപുട്ട് ഡിവൈസ് — (3) ആൻഡ്രോയിഡ്\n(iv) ഔട്ട്പുട്ട് ഡിവൈസ് — (4) ജോയ് സ്റ്റിക്ക്", options: ["(i)-(1), (ii)-(2), (iii)-(3), (iv)-(4)", "(i)-(4), (ii)-(3), (iii)-(2), (iv)-(1)", "(i)-(3), (ii)-(4), (iii)-(2), (iv)-(1)", "(i)-(3), (ii)-(1), (iii)-(4), (iv)-(2)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ഗവൺമെന്റിന്റെ ഓൺലൈൻ സേവനങ്ങൾ പൗരന്മാരിലെത്തിക്കുന്ന മൊബൈൽ അപ്ലിക്കേഷൻ :", options: ["M സേവനം", "C സേവനം", "E സേവനം", "P സേവനം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും വേഗം കൂടിയ സൂപ്പർ കമ്പ്യൂട്ടർ ഏതാണ്?", options: ["പരം", "ഫ്യൂഗക്", "ഐരാവത്", "പദ്മ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2000 - ലെ വിവരാവകാശ നിയമപ്രകാരം സംസ്ഥാന മുഖ്യ വിവരാവകാശ കമ്മീഷണറെ നിയമിക്കുന്നത് :", options: ["ഇന്ത്യയുടെ രാഷ്ട്രപതി", "മുഖ്യമന്ത്രിയുടെ ശുപാർശയിൽ സംസ്ഥാന ഗവർണ്ണർ", "ഗവർണ്ണറുടെ ശുപാർശയിൽ സംസ്ഥാന മുഖ്യമന്ത്രി", "മുഖ്യമന്ത്രി, നിയമസഭയിലെ പ്രതിപക്ഷ നേതാവ്, ക്യാബിനറ്റ് മന്ത്രി എന്നിവരടങ്ങുന്ന സമിതിയുടെ ശുപാർശയിൽ സംസ്ഥാന ഗവർണ്ണർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും പരിപാലനവും ക്ഷേമവും നിയമം, 2007 പ്രകാരം, 'മുതിർന്ന പൗരൻ' എന്നാൽ :", options: ["അറുപത് വയസ്സോ അതിൽ കൂടുതലോ പ്രായമുള്ള ഏതൊരു വ്യക്തിയും, ഇന്ത്യൻ പൗരനാണെങ്കിൽ", "അറുപത് വയസ്സോ അതിൽ കൂടുതലോ പ്രായമുള്ള ഏതൊരു വ്യക്തിയും", "അമ്പത്തിയാറ് വയസ്സോ അതിൽ കൂടുതലോ പ്രായമുള്ള ഏതൊരു വ്യക്തിയും", "അറുപത്തിയഞ്ച് വയസ്സോ അതിൽ കൂടുതലോ പ്രായമുള്ള ഏതൊരു വ്യക്തിയും"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019 പ്രകാരം ആർക്കു ‘പരാതിക്കാരൻ’ ആകാം?", options: ["ഒരു ഉപഭോക്താവോ അല്ലെങ്കിൽ ഏതെങ്കിലും രജിസ്റ്റർ ചെയ്ത സന്നദ്ധ ഉപഭോക്തൃ അസോസിയേഷനോ", "കേന്ദ്ര ഗവൺമെന്റോ ഏതെങ്കിലും സംസ്ഥാന ഗവൺമെന്റോ", "(A) മാത്രം", "രണ്ടും (A) & (B)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2012-ലെ ലൈംഗിക കുറ്റകൃത്യങ്ങളിൽ നിന്നുള്ള കുട്ടികളുടെ സംരക്ഷണ നിയമപ്രകാരം “കുട്ടി” എന്ന പദം നിർവ്വചിച്ചിരിക്കുന്നത്?", options: ["പതിനെട്ട് വയസ്സിന് താഴെയുള്ള ഏതൊരു പെൺകുട്ടിയും", "പതിനെട്ട് വയസ്സിന് താഴെയുള്ള ഏതൊരു വ്യക്തിയും", "പതിനാറ് വയസ്സിന് താഴെയുള്ള ഏതൊരു വ്യക്തിയും", "പതിനെട്ട് വയസ്സിന് താഴെയുള്ള ഏതൊരു പെൺകുട്ടിയും അല്ലെങ്കിൽ ഇരുപത്തിയൊന്ന് വയസ്സിന് താഴെയുള്ള ആൺകുട്ടിയും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡനത്തിൽ നിന്നുള്ള സ്ത്രീകളുടെ സംരക്ഷണ നിയമം, 2005 പ്രകാരമുള്ള ഗാർഹിക പീഡനത്തിന്റെ നിർവ്വചനത്തിൽ ഇവ ഉൾപ്പെടുന്നു :", options: ["ശാരീരികമോ വാക്കാലുള്ളതോ ആയവ", "സാമ്പത്തികമായവ", "(A) മാത്രം", "രണ്ടും (A) & (B)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സാമ്പത്തികമായി പിന്നാക്കം നിൽക്കുന്ന വിഭാഗങ്ങൾക്ക് (EWS) 10% സംവരണം ഏർപ്പെടുത്തിയ ഇന്ത്യൻ ഭരണഘടനയുടെ ഭേദഗതി :", options: ["101", "104", "103", "102"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഏത് രാജ്യമാണ് അടുത്തിടെ ആണവായുധങ്ങളുമായി ബന്ധപ്പെട്ട വ്യവസ്ഥകൾ അതിന്റെ ഭരണഘടനയിൽ ഉൾപ്പെടുത്തിയത്?", options: ["ഇസ്രായേൽ", "റഷ്യ", "ഉത്തരകൊറിയ", "ചൈന"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വിട്ടുപോയ സംഖ്യയേത്?\n2, 9, 28, —, 126, 217", options: ["65", "63", "82", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക :\n1/2, 3/4, 1 1/4, 2, 3 1/4, 4 1/4, 5 3/4", options: ["5 3/4", "3 1/4", "1 1/4", "3/4"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "തുടർച്ചയായ രണ്ട് ഇരട്ട സംഖ്യകളുടെ വർഗ്ഗങ്ങളുടെ വ്യത്യാസം 68 ആയാൽ സംഖ്യകൾ ഏത്?", options: ["16, 18", "14, 16", "18, 20", "12, 14"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "24 പേരുള്ള ടീമിലെ ശരാശരി തൂക്കം 50 കി.ഗ്രാം. ആണ്. 40 കി.ഗ്രാം തൂക്കമുള്ള ഒരംഗം പോയി പകരം മറ്റൊരാൾ വന്നപ്പോൾ ശരാശരി തൂക്കം 1/2 കി.ഗ്രാം കൂടി. പുതുതായി വന്ന ആളുകളുടെ തൂക്കം എത്ര?", options: ["45", "50", "40", "52"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ജോലി 6 ദിവസം കൊണ്ട് P എന്നയാൾ ചെയ്തുതീർക്കുന്നു. അതേ ജോലി Q എന്നയാൾ 18 ദിവസം കൊണ്ടു ചെയ്തുതീർക്കുന്നുവെങ്കിൽ രണ്ടുപേരും ചേർന്ന് ജോലി ചെയ്താൽ എത്ര ദിവസം കൊണ്ട് തീർക്കാൻ പറ്റും?", options: ["4", "5", "4.5", "5.5"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ ഒരിടത്തേക്ക് സൈക്കിളിൽ പോവാനും തിരിച്ച് നടന്നു പോവാനും 10 മണിക്കൂർ എടുത്തു. രണ്ട് യാത്രയും സൈക്കിളിലായിരുന്നു എങ്കിൽ 4 മണിക്കൂർ ലാഭിക്കാമായിരുന്നു. എങ്കിൽ 2 യാത്രയും നടന്നു പോവാൻ എത്ര സമയം എടുക്കും?", options: ["8 മണിക്കൂർ", "14 മണിക്കൂർ", "16 മണിക്കൂർ", "ഇതൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "എത്ര കാലം കൊണ്ട് 2,400 രൂപ 5% കൂട്ടുപലിശ നിരക്കിൽ 2,646 രൂപയാകും?", options: ["2 വർഷം", "5 വർഷം", "6 വർഷം", "3 വർഷം"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "√(30 2/5 + 23 3/10 + ?) = (2√2)² . ? ന്റെ സ്ഥാനത്തുള്ള സംഖ്യയേത്?", options: ["10 3/10", "8 4/5", "10 7/10", "7 2/5"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "31% of 210 + 49% of 320 − 41% of 120 =", options: ["183.2", "172.7", "218.4", "163.8"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരേ വലിപ്പമുള്ള 3 പാത്രങ്ങളിലായി പാലും വെള്ളവും ചേർന്ന മിശ്രിതം നിറയ്ക്കുന്നു. ഓരോന്നിലും പാലും വെള്ളവും തമ്മിലുള്ള റേഷ്യോ 3 : 2, 2 : 1, 7 : 3 ഇവ മൂന്നും ഒരു വലിയ പാത്രത്തിൽ ഒഴിച്ചാൽ ആ മിശ്രിതത്തിൽ പാലിന്റെയും വെള്ളത്തിന്റെയും റേഷ്യോ എന്തായിരിക്കും?", options: ["2 : 1", "58 : 35", "59 : 31", "5 : 3"], correctOptionIndex: 2 },
  // Q81–Q100 (pages 471–472; Q84=X skipped)
  { subjectCode: "general-english", questionMl: "Which of the following is correctly spelt word?", options: ["Psuedonym", "Pseudonym", "Psuedonim", "Suedonym"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Use an appropriate article :\nYesterday I bought ———— yellow shirt.", options: ["a", "an", "the", "no article"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Find out one word for “Emergency procedure to revive someone to consciousness”:", options: ["Obsolescence", "Cessation", "Exploration", "Resuscitation"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Report the following sentence :\nSelin said “I drink a cup of coffee every morning”", options: ["Selin said that I drank a cup of coffee every morning", "Selin said that she drank a cup of coffee every morning", "Selin said that she drank a cup of coffee that morning", "Selin said that she drinks a cup of coffee every morning"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Identify the underlined words with correct parts of speech :\nWe had an expensive and delicious dinner at Italian restaurant. (underlined: Italian)", options: ["Adjective", "Noun", "Adverb", "Verb"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct question tag :\nNone of the family members have come to the party, ————?", options: ["haven't they", "don't they", "have they", "do they"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Complete the following sentence using a suitable phrasal verb meaning ‘Postpone’ :\nThe committee voted to ———— the proposal for further consideration.", options: ["Stand out", "Stand at", "Stand up for", "Stand over"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Find out the meaning of the idiom underlined :\nShe refused to be led by the nose (underlined: to be led by the nose)", options: ["to be assertive", "to be submissive", "to be defiant", "to be obstinate"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Which of the following words is opposite to the word ‘Petrified’?", options: ["apprehensive", "aghast", "brave", "nervous"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം കണ്ടെത്തുക :", options: ["അതിധി", "അഥിതി", "അതിഥി", "അദിഥി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "നീചം എന്ന പദത്തിന്റെ വിപരീതം കണ്ടെത്തുക :", options: ["ഉച്ചം", "ശാഠ്യം", "മോദം", "ത്യാഗം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "കാലത്തിന് യോജിച്ചത് - ഒറ്റപ്പദമേത്?", options: ["കാലാനുയോജ്യം", "കാലോചിതം", "കാലാനുവർത്തിതം", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "രക്തം - പര്യായപദമേത്?", options: ["രുധിരം", "സൂതകം", "പിശിതം", "രാജിലം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "എള്ളു കീറുക - ശൈലിയുടെ അർത്ഥം എന്താണ്?", options: ["കാലം തെറ്റി പ്രവർത്തിക്കുക", "കണ്ടില്ലെന്ന് നടിക്കുക", "കർശനമായി പെരുമാറുക", "തിടുക്കത്തിൽ കാര്യം സാധിക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "സിംഹി - പുല്ലിംഗപദം ഏത്?", options: ["സിംഹം", "സിംഹ", "സിംഹു", "സിംഹിം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "Probation - ശരിയായ മലയാള പരിഭാഷ ഏത്?", options: ["നിരീക്ഷണഘട്ടം", "പരിവർത്തനഘട്ടം", "ക്രമപ്പെടുത്തൽ", "സ്ഥിരപ്പെടുത്തൽ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "വരികെടോ - പിരിച്ചെഴുതുക :", options: ["വരിക + എടോ", "വരിക + യെടോ", "വരും + എടോ", "വരുക + എടോ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "പൂജക ബഹുവചനം ഏത്?", options: ["മടിയർ", "വൈദ്യർ", "പണക്കാർ", "മിടുക്കർ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "വിൺ + തലം - ചേർത്തെഴുതുക :", options: ["വിണ്ടലം", "വിൻതലം", "വിന്തലം", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC 10th Level Mains (134/2024-M, 08-Oct-2024) Official Final Key",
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
