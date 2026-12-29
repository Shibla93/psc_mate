import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2026 (049/2026-M Final Key)";
const EXAM_YEAR = 2026;
const MOCK_TEST_TITLE =
  "10th Level Mains 2026 (049/2026-M) — Official PYQ Mock Test (97 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 803–821, Code A)
// Post: Attender Gr II / Salesman Gr-II / Saleswoman Gr II / Store keeper - Main (18-May-2026)
// Official Final Answer Key (page 821, Code A). Duration on cover page: 1 hr 30 min (90 min).
// 3 officially deleted questions ('X' in Final Key Code A) excluded: Q10, Q41, Q68.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "1857-ലെ ഒന്നാം സ്വാതന്ത്ര്യസമരത്തിൽ ഉത്തർപ്രദേശിലെ ബറൗട്ട് പർഗാനയിൽ കലാപത്തിന് നേതൃത്വം നൽകിയത് ആര്?", options: ["ഷാമൽ", "ബിർജിസ് ഖാദർ", "നാനാ സാഹിബ്", "ബഹദൂർഷാ രണ്ടാമൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പിൻ തീയ്യതി വച്ച ചെക്ക് എന്ന് ഗാന്ധിജി വിശേഷിപ്പിച്ചത് എന്തിനെ ആണ്?", options: ["ക്വിറ്റ് ഇന്ത്യാ സമരം", "നിയമ ലംഘന പ്രസ്ഥാനം", "ക്രിപ്സ് മിഷൻ", "കാബിനറ്റ് മിഷൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മലയാളത്തിൽ അച്ചടിച്ച ആദ്യ ഗ്രന്ഥം ഏത്?", options: ["സംക്ഷേപ വേദാർത്ഥം", "അഭിനവ കേരളം", "കേസരി", "പ്രാചീന മലയാളം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നിസ്സഹകരണ പ്രസ്ഥാനം നിർത്തിവയ്ക്കാൻ ഗാന്ധിജിയെ പ്രേരിപ്പിച്ച സംഭവം എന്ത്?", options: ["മാപ്പിള ലഹള", "ജാലിയൻ വാലാബാഗ് ദുരന്തം", "ഗാന്ധി - ഇർവിൻ കരാർ", "ചൗരി ചൗര"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1897-ൽ അമരാവതിയിൽ വച്ച് നടന്ന കോൺഗ്രസ്സ് സമ്മേളനത്തിന്റെ അധ്യക്ഷൻ ആരായിരുന്നു?", options: ["എ.കെ. ഗോപാലൻ", "സർ.സി. ശങ്കരൻ നായർ", "ഗാന്ധിജി", "കെ.പി. കേശവമേനോൻ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ മികച്ച ഫുട്ബോൾ താരത്തിനുള്ള ഫിഫ ദ ബെസ്റ്റ് പുരസ്കാരം നേടിയ കളിക്കാരൻ ആര്?", options: ["റൊണാൾഡോ", "ഉസ്മാൻ ഡെംബലെ", "ലയണൽ മെസ്സി", "ഹാലാന്റ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായത് തിരഞ്ഞെടുക്കുക:\nI. ന്യൂനമർദ്ദ മേഖലയിൽ നിന്നും ഉച്ചമർദ്ദ മേഖലയിലേക്ക് കാറ്റുകൾ വീശുന്നു.\nII. ഉപോഷ്ണമേഖലാ ഉച്ചമർദ്ദ മേഖല 30° വടക്ക് 30° തെക്ക് സ്ഥിതി ചെയ്യുന്നു.\nIII. ഉപധ്രുവീയ ന്യൂനമർദ്ദ മേഖല 60° വടക്ക്, 60° തെക്ക് സ്ഥിതി ചെയ്യുന്നു.", options: ["I & II", "I & III", "II & III", "I, II & III"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ നദികളുടെ ശരിയായ പോഷക നദികൾ ഏതെല്ലാം?\nI. ചമ്പൽ — ബനാസ്\nII. കൃഷ്ണ — ഇന്ദ്രാവതി\nIII. ഗോദാവരി — കൊയ്ന\nIV. കാവേരി — കബനി", options: ["I & II", "I & III", "I & IV", "II & III"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു സെക്കൻഡ് സമയത്തിൽ ഒരു നിശ്ചിത സ്ഥാനം കടന്നുപോകുന്ന തിരമാലകളുടെ എണ്ണം?", options: ["തിര ആവൃത്തി", "തിരാകാലം", "തിരാദൈർഘ്യം", "തിരാ ആയതി"], correctOptionIndex: 0 },
  // Q10 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ തിരഞ്ഞെടുക്കുക:\nI. വയനാട് ജില്ല രൂപീകൃതമായത് 1981 നവംബർ 1.\nII. വയനാട് ജില്ലയിൽ മൂന്ന് താലൂക്കുകൾ ഉണ്ട്.\nIII. 700 മീറ്റർ മുതൽ 2100 മീറ്റർ വരെയാണ് വയനാട് പീഠഭൂമിയുടെ ഉയരം.", options: ["I & II", "I & III", "II & III", "I, II & III"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2050-ഓടെ കേരളത്തെ കാർബൺ ന്യൂട്രൽ സംസ്ഥാനമാക്കാനുള്ള പദ്ധതിയായ അംഗൻജ്യോതി പദ്ധതി പൈലറ്റ് അടിസ്ഥാനത്തിൽ നടപ്പിലാക്കിയ ഒരു നിയോജകമണ്ഡലം?", options: ["ചിറ്റൂർ", "മണ്ണാർക്കാട്", "വട്ടിയൂർക്കാവ്", "കൊയിലാണ്ടി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മിശ്രസമ്പദ്‌വ്യവസ്ഥ എന്നതുകൊണ്ട് ഉദ്ദേശിക്കുന്നത്?", options: ["ആധുനികവും പരമ്പരാഗതവുമായ വ്യവസായങ്ങൾ", "പൊതു മേഖലയും സ്വകാര്യ മേഖലയും", "സ്ഥൂല സാമ്പത്തികശാസ്ത്രവും സൂക്ഷ്മ സാമ്പത്തികശാസ്ത്രവും", "ഇവയൊന്നും ഇല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ഹരിതവിപ്ലവത്തിന്റെ ഘടകങ്ങൾ ഏതൊക്കെ?\n(a) അത്യുല്പാദനശേഷിയുള്ള വിത്തുകൾ\n(b) ജലസേചനം\n(c) രാസവളപ്രയോഗം", options: ["a, b", "a, c", "b, c", "എല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിലെ പഞ്ചവത്സര പദ്ധതികൾ എന്ന സങ്കല്പം ഏത് രാജ്യത്ത് നിന്നാണ് കടമെടുത്തത്?", options: ["റഷ്യ", "ഇംഗ്ലണ്ട്", "യുണൈറ്റഡ് സ്റ്റേറ്റ്", "ജർമനി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ജനസംഖ്യയുടെ 70% ആളുകളും ഏർപ്പെട്ടിരിക്കുന്ന മേഖല:", options: ["പൊതുമേഖല", "പ്രാഥമിക മേഖല", "ദ്വിതീയ മേഖല", "തൃതീയ മേഖല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപറയുന്നവയിൽ സാമ്പത്തികവികസനത്തിന്റെ അളവുകോൽ ഏത്?", options: ["ജി.ഡി.പി.", "എൻ.എൻ.പി.", "പ്രതിശീർഷവരുമാനം", "ജി.എൻ.പി."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ കേന്ദ്ര ഗവൺമെന്റ് കളക്റ്റ് ചെയ്യാത്ത നികുതി ഏത്?", options: ["വരുമാന നികുതി", "കസ്റ്റംസ് തീരുവ", "എക്സൈസ് ഡ്യൂട്ടി", "തൊഴിൽ നികുതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "“ചോദനം അതിന്റെ പ്രദാനത്തെ ഉണ്ടാക്കുന്നു” എന്ന് പറഞ്ഞതാര്?", options: ["ജെ.ബി. സേ", "ജെ.എസ്. മിൽ", "ജെ.എം. കെയിൻസ്", "ആഡം സ്മിത്ത്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കാലക്രമത്തിൽ എഴുതുക (ഇന്ത്യയിലെ രാഷ്ട്രപതിമാർ):\nA. സാക്കിർ ഹുസൈൻ\nB. സർവേപ്പള്ളി രാധാകൃഷ്ണൻ\nC. രാജേന്ദ്ര പ്രസാദ്\nD. വി.വി. ഗിരി", options: ["C, B, D, A", "C, B, A, D", "B, C, A, D", "C, D, B, A"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\n1. അംഗത്തിന്റെ കാലാവധി ആറ് വർഷം — A. കൗൺസിൽ ഓഫ് സ്റ്റേറ്റ്\n2. ധനകാര്യബില്ല് ആദ്യം അവതരിപ്പിക്കുന്ന സഭ — B. രാജ്യസഭ\n3. രാജ്യസഭ — C. ലോക്സഭ\n4. ലോക്സഭ — D. ഹൗസ് ഓഫ് ദ പീപ്പിൾ", options: ["1-C, 2-B, 3-D, 4-A", "1-B, 2-A, 3-D, 4-C", "1-B, 2-C, 3-D, 4-A", "1-B, 2-C, 3-A, 4-D"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ രാഷ്ട്രപതിക്ക് വേണ്ട യോഗ്യതകളെക്കുറിച്ച് പ്രതിപാദിക്കുന്ന ഭരണഘടനാ വകുപ്പ് ഏത്?", options: ["വകുപ്പ് 58", "വകുപ്പ് 61", "വകുപ്പ് 368", "വകുപ്പ് 52"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ സ്വതന്ത്രവും നിഷ്പക്ഷവുമായ ഒരു നീതിന്യായ സംവിധാനം ഉറപ്പാക്കാനായി ഭരണഘടന നൽകിയിരിക്കുന്ന വ്യവസ്ഥകളിൽ പെടാത്തത് ഏത്?\n1. ജഡ്ജിമാരെ നിയമിക്കുന്നത് യോഗ്യതയുടെ അടിസ്ഥാനത്തിൽ ആയിരിക്കണം.\n2. ജഡ്ജിമാർക്ക് മതിയായ പ്രതിഫലം നല്‌കണം.\n3. പ്രതിപക്ഷ പാർട്ടിയിലെ അംഗങ്ങൾക്ക് ജഡ്ജിമാരെ തെരഞ്ഞെടുക്കുവാൻ ഉള്ള അധികാരം.\n4. ജഡ്ജിമാരുടെ കാലാവധിക്ക് ഉറപ്പ്നൽകുക.", options: ["2 and 3", "3 and 4", "3 only", "2 only"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025 ഏപ്രിൽ മാസം പഹൽഗാമിൽ നടന്ന ഭീകരാക്രമണത്തിന് തിരിച്ചടിയായി ഇന്ത്യ നടത്തിയ ആക്രമണത്തിന് ‘ഓപ്പറേഷൻ സിന്ദൂർ’ എന്ന പേര് നിർദേശിച്ച വ്യക്തിയാര്?", options: ["ദ്രൗപദി മുർമു", "രാജ്നാഥ് സിങ്", "ജനറൽ അനിൽ ചൗഹാൻ", "ഇവരാരുമല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\nA. 91-ാം ഭരണഘടനാ ഭേദഗതി — 1. നഗരതദ്ദേശ സ്ഥാപനങ്ങളെ ഭരണഘടനാവൽക്കരിച്ചു\nB. 74-ാം ഭരണഘടനാ ഭേദഗതി — 2. വിദ്യാഭ്യാസം മൗലികാവകാശമാക്കി\nC. 86-ാം ഭരണഘടനാ ഭേദഗതി — 3. മന്ത്രിമാരുടെ എണ്ണം ലോക്സഭാംഗങ്ങളുടെ 15% കവിയാൻ പാടില്ല\nD. 42-ാം ഭരണഘടനാ ഭേദഗതി — 4. ലോക്സഭയുടെ കാലാവധി ആറ് വർഷമാക്കി", options: ["A-2, B-1, C-4, D-3", "A-3, B-1, C-2, D-4", "A-3, B-2, C-4, D-1", "A-2, B-3, C-4, D-1"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ ദേശീയ സുരക്ഷാ ഉപദേഷ്ടാവ് താഴെപ്പറയുന്നവരിൽ ആരാണ്?", options: ["അജിത് ഡോവൽ", "മനോജ് സിൻഹ", "അമിത് ഷാ", "ബ്രജേഷ് മിശ്ര"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന തെരഞ്ഞെടുപ്പ് കമ്മീഷനുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത് ഏത് / ഏവ?\n(i) ഭരണഘടനയുടെ 243 (കെ) വകുപ്പ് സംസ്ഥാന തെരഞ്ഞെടുപ്പ് കമ്മീഷനെക്കുറിച്ച് പ്രതിപാദിക്കുന്നു.\n(ii) സംസ്ഥാന നിയമസഭയിലേക്കും തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങളിലേക്കുമുള്ള തെരഞ്ഞെടുപ്പിന് മേൽനോട്ടം വഹിക്കുന്നത് സംസ്ഥാന തിരഞ്ഞെടുപ്പ് കമ്മീഷനാണ്.\n(iii) ഹൈക്കോടതി ജഡ്ജിക്ക് വേണ്ടി നിർവചിച്ചിരിക്കുന്ന അടിസ്ഥാനത്തിലും രീതിയിലും അല്ലാതെ സംസ്ഥാന തിരഞ്ഞെടുപ്പ് കമ്മീഷണറെ കാലാവധിക്ക് മുൻപായി ആ പദവിയിൽ നിന്ന് മാറ്റാൻ കഴിയില്ല.", options: ["(i, ii) എന്നിവ മാത്രം ശരിയാണ്", "(iii) മാത്രം ശരിയാണ്", "(i, iii) എന്നിവ മാത്രം ശരിയാണ്", "(ii) മാത്രം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന സാക്ഷരതാ മിഷൻ അതോറിറ്റിയുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകളിൽ ശരിയായത് ഏത് / ഏവ?\n(i) കേരള സർക്കാരിന്റെ പൊതുവിദ്യാഭ്യാസവകുപ്പിന് കീഴിലുള്ള ഒരു സ്വയം ഭരണ സ്ഥാപനമാണ് കേരള സാക്ഷരതാ മിഷൻ അതോറിറ്റി.\n(ii) സംസ്ഥാനത്ത് സാക്ഷരതയും തുടർവിദ്യാഭ്യാസ പ്രവർത്തനങ്ങളും ഏകോപിപ്പിക്കുന്നതിനും സജീവമാക്കുന്നതിനും വേണ്ടിയാണ് ഇത് രൂപീകൃതമായത്.\n(iii) കേരള സാക്ഷരതാ മിഷൻ അതോറിറ്റിയുടെ ചെയർമാൻ വിദ്യാഭ്യാസ വകുപ്പ് മന്ത്രിയാണ്.", options: ["(i) മാത്രം ശരിയാണ്", "(ii, iii) എന്നിവ മാത്രം ശരിയാണ്", "(iii) മാത്രം ശരിയാണ്", "(i, ii) എന്നിവ മാത്രം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ധനകാര്യ കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത് / ഏവ?\n(i) സംസ്ഥാന ധനകാര്യ കമ്മീഷനെ നിയമിക്കുന്നത് സംസ്ഥാന ഗവർണറാണ്.\n(ii) തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങളുടെ സാമ്പത്തിക സ്ഥിതി അവലോകനം ചെയ്ത് ശുപാർശകൾ സമർപ്പിക്കാൻ നിയുക്തമായതാണ് സംസ്ഥാന ധനകാര്യ കമ്മീഷൻ.\n(iii) കേരളത്തിൽ ഇതുവരെ ഏഴ് ധനകാര്യ കമ്മീഷനുകൾ നിലവിൽ വന്നിട്ടുണ്ട്.", options: ["(i, ii) എന്നിവ മാത്രം ശരിയാണ്", "(iii) മാത്രം ശരിയാണ്", "(ii, iii) എന്നിവ മാത്രം ശരിയാണ്", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന തണ്ണീർത്തട സംരക്ഷണ അതോറിറ്റിയുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന ഏത് / ഏവ?\n(i) 2008-ലെ കേരള സംസ്ഥാന നെൽവയൽ തണ്ണീർത്തട സംരക്ഷണ നിയമപ്രകാരമാണ് സ്ഥാപിതമായത്.\n(ii) കേരള സംസ്ഥാന തണ്ണീർത്തട സംരക്ഷണ അതോറിറ്റിയുടെ വൈസ് ചെയർമാൻ സംസ്ഥാന പരിസ്ഥിതി വനംവകുപ്പ് മന്ത്രിയാണ്.\n(iii) പരിസ്ഥിതി കാലാവസ്ഥ വ്യതിയാന വകുപ്പ് ഡയറക്ടർ അതോറിറ്റിയുടെ മെമ്പർ സെക്രട്ടറിയായി പ്രവർത്തിക്കുന്നു.", options: ["(i) മാത്രം തെറ്റാണ്", "(i, iii) എന്നിവ മാത്രം തെറ്റാണ്", "(i, ii) എന്നിവ മാത്രം തെറ്റാണ്", "(ii, iii) എന്നിവ മാത്രം തെറ്റാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷനുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന ഏത് / ഏവ?\n(i) സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ ചെയർമാനെയും അംഗങ്ങളെയും സംസ്ഥാന ഗവർണ്ണർ ആണ് നിയമിക്കുന്നത്.\n(ii) സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷനിലെ അംഗത്തിന് കാലാവധിയായ ആറ് വർഷമോ അല്ലെങ്കിൽ 65 വയസ്സ് വരെയോ പദവിയിൽ തുടരാവുന്നതാണ്.\n(iii) സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ അംഗത്തെ കാലാവധിക്ക് മുൻപായി പദവിയിൽ നിന്നും നീക്കം ചെയ്യാൻ ഗവർണ്ണറുടെ ഉത്തരവിലൂടെ സാധിക്കുമെന്ന് ഭരണഘടനയിൽ വ്യവസ്ഥയുണ്ട്.", options: ["(ii, iii) എന്നിവ മാത്രം തെറ്റാണ്", "(i, iii) എന്നിവ മാത്രം തെറ്റാണ്", "(i, ii) എന്നിവ മാത്രം തെറ്റാണ്", "(i) മാത്രം തെറ്റാണ്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "വയോജന സംരക്ഷണവുമായി ബന്ധപ്പെട്ട താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായത് ഏത് / ഏവ?\n(i) വയോജന ക്ഷേമത്തിനായി രാജ്യത്താദ്യമായി കമ്മീഷൻ രൂപീകരിക്കാൻ വ്യവസ്ഥ ചെയ്യുന്ന കേരളാ വയോജനകമ്മീഷൻ ബിൽ കേരളനിയമസഭ പാസ്സാക്കിയിട്ടുണ്ട്.\n(ii) പ്രമേഹ രോഗികളായ വയോജനങ്ങൾക്ക് സൗജന്യമായി ഗ്ലൂക്കോ മീറ്റർ നൽകുക എന്ന ലക്ഷ്യത്തോടെ കേരള സാമൂഹിക സുരക്ഷാമിഷൻ വഴി നടപ്പിലാക്കുന്ന പദ്ധതിയാണ് 'വയോമിത്രം'.\n(iii) ദാരിദ്ര്യ രേഖക്ക് താഴെയുള്ള വയോജനങ്ങൾക്ക് കൃത്രിമ ദന്തങ്ങളുടെ പൂർണസെറ്റ് സൗജന്യമായി വെച്ചുകൊടുക്കലാണ് 'മന്ദഹാസം' പദ്ധതിയിലൂടെ സാമൂഹ്യ നീതി വകുപ്പ് ലക്ഷ്യമിടുന്നത്.", options: ["(i, iii) എന്നിവ മാത്രം ശരിയാണ്", "(ii, iv) എന്നിവ മാത്രം ശരിയാണ്", "(ii) മാത്രം ശരിയാണ്", "(i) മാത്രം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "കേരള സർക്കാർ നടപ്പിലാക്കുന്ന വിവിധ പദ്ധതികളെക്കുറിച്ചുള്ള പ്രസ്താവനകളിൽ ശരിയായത് ഏത്/ഏവ?\n(i) കാഴ്ച വെല്ലുവിളി നേരിടുന്ന എല്ലാ വിഭാഗം നിരക്ഷരർക്കും ബ്രെയിൽ സാക്ഷരത ലഭ്യമാക്കുന്നതിനായി സംസ്ഥാന സാക്ഷരതാ മിഷൻ തദ്ദേശ സ്വയംഭരണസ്ഥാപനങ്ങളുമായി ചേർന്ന് നടപ്പിലാക്കുന്ന പദ്ധതിയാണ് 'ദീപ്തി'.\n(ii) കുറ്റകൃത്യങ്ങൾക്ക് ഇരയായവരുടെ ആശ്രിതർക്കായി കേരള സാമൂഹ്യനീതി വകുപ്പ് നടപ്പിലാക്കിയ സ്വയം തൊഴിൽ പുനരധിവാസ പദ്ധതിയാണ് 'നവജീവൻ'.\n(iii) സാമൂഹ്യനീതി വകുപ്പ് നടപ്പിലാക്കുന്ന 'പരിരക്ഷ' പദ്ധതിയുടെ ലക്ഷ്യം, 50 വയസ്സിന് മുകളിൽ പ്രായമുള്ള അശരണരായ വിധവകൾക്ക് സംരക്ഷണവും മെച്ചപ്പെട്ട ജീവിത സാഹചര്യവും ഉറപ്പാക്കുക എന്നതാണ്.", options: ["(iii) മാത്രം ശരിയാണ്", "(i) മാത്രം ശരിയാണ്", "(ii, iii) എന്നിവ മാത്രം ശരിയാണ്", "(ii) മാത്രം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ആദ്യ ദേശീയോദ്യാനം ഏത്?", options: ["പെരിയാർ", "ഇരവികുളം", "സൈലന്റ് വാലി", "മതികെട്ടാൻ ചോല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കോശം കണ്ടുപിടിച്ചതാര്?", options: ["റോബർട്ട് ഹുക്ക്", "റോബർട്ട് ഫ്രോസ്റ്റ്", "ഷ്ലീഡൻ", "ഷ്വാൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പഴയീച്ച എന്ന് അറിയപ്പെടുന്നത്:", options: ["മസ്ക്ക", "ഡ്രോസോഫില", "ടോക്സോപ്ലാസ്മ", "ഷിസ്റ്റോസോമ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യശരീരത്തിലെ ഏറ്റവും ചെറിയ അസ്ഥിയേത്?", options: ["റ്റിബിയ", "സ്റ്റേപ്പിസ്", "സ്കാപ്പുല", "ക്ലാവിക്കിൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ലോക ഡയബറ്റിസ് ദിനമായി ആചരിക്കുന്നത്:", options: ["നവംബർ 14", "നവംബർ 15", "ജൂലൈ 11", "ഡിസംബർ 20"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നാരങ്ങ, നെല്ലിക്ക, തുടങ്ങിയവയിൽ കാണുന്ന വൈറ്റമിനേത്?", options: ["വൈറ്റമിൻ - A", "വൈറ്റമിൻ - B₆", "വൈറ്റമിൻ - C", "വൈറ്റമിൻ - D"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഈ അടുത്ത ദിവസങ്ങളിൽ കേരളത്തിൽ വച്ച് മരണമടഞ്ഞ മുൻ കെനിയൻ പ്രധാനമന്ത്രി:", options: ["റേയ്ല ഒഡിംഗ", "കീർ സ്റ്റാർമർ", "വില്യം കിപ്പ് ചിർചിർ", "റിഷി സുനാക്ക്"], correctOptionIndex: 0 },
  // Q41 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ഒരു പഴത്തിൽ അടങ്ങിയിരിക്കുന്ന ഊർജ്ജത്തിന്റെ അളവ് ഏകദേശം 840 KJ ആണ്. ഇത് എത്ര കലോറിക്ക് തുല്യമായിരിക്കും?", options: ["3528 KCal", "200 Cal", "200 KCal", "3528 Cal"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "20 cm ഫോക്കസ് ദൂരമുള്ള ഒരു കോൺകേവ് ലെൻസിന്റെ പവർ എത്രയായിരിക്കും?", options: ["0.05 D", "− 5 D", "− 0.05 D", "5 D"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ നൽകിയ പ്രസ്താവനകളിൽ ശരിയായത് ഏത്?\n(i) ശബ്ദവും പ്രകാശവും വൈദ്യുത കാന്തിക തരംഗങ്ങളാണ്.\n(ii) ശബ്ദം അനുദൈർഘ്യ തരംഗവും പ്രകാശം അനുപ്രസ്ഥ തരംഗവുമാണ്.\n(iii) പ്രകാശം അനുദൈർഘ്യ തരംഗവും ശബ്ദം അനുപ്രസ്ഥ തരംഗവുമാണ്.\n(iv) പ്രകാശം വൈദ്യുത കാന്തിക തരംഗമാണ്.", options: ["(i) & (iii)", "(ii) & (iv)", "(iii) & (iv)", "(i) & (ii)"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ നിന്നും ശരിയായ പ്രസ്താവന കണ്ടെത്തുക:\n(i) പുതിയ പാമ്പൻ പാലം പ്രധാനമന്ത്രി നരേന്ദ്രമോദി ഉദ്ഘാടനം ചെയ്തത് 2025 ഏപ്രിൽ 6നാണ്.\n(ii) ഇന്ത്യയിലെ ആദ്യത്തെ വെർട്ടിക്കൽ ലിഫ്റ്റ് കടൽപാലമാണ് പുതിയ പാമ്പൻ പാലം.\n(iii) നീളം 2.07 കിലോമീറ്ററാണ്.", options: ["(i) & (ii) മാത്രം ശരി", "എല്ലാ പ്രസ്താവനകളും ശരി", "(ii) & (iii) മാത്രം ശരി", "(i) മാത്രം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2026-ൽ ബ്രിക്സ് ഉച്ചകോടിക്ക് ആതിഥേയത്വം വഹിക്കുന്ന രാജ്യം:", options: ["ബ്രസീൽ", "റഷ്യ", "ഇന്ത്യ", "ചൈന"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "STP-ൽ ഒരു മോൾ ഹൈഡ്രജന്റെ വ്യാപ്തം:", options: ["11.2 ലിറ്റർ", "224 ലിറ്റർ", "22.4 ലിറ്റർ", "112 ലിറ്റർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കപടസംക്രമണ മൂലകം:", options: ["കോപ്പർ", "അയേൺ", "സിൽവർ", "സിങ്ക്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കലാമിൻ ഏത് ലോഹത്തിന്റെ അയിരാണ്?", options: ["സിങ്ക്", "കോപ്പർ", "അയേൺ", "ഗോൾഡ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലോക കാലാവസ്ഥ ദിനം:", options: ["ഫെബ്രുവരി 23", "മാർച്ച് 23", "മാർച്ച് 22", "ഫെബ്രുവരി 22"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചന്ദ്രയാൻ-3 ശിവശക്തി പോയിന്റിൽ വിജയകരമായി സോഫ്റ്റ് ലാൻഡിംഗ് നടത്തിയ തീയതി:", options: ["14 ജൂലൈ 2023", "15 ഓഗസ്റ്റ് 2023", "23 ഓഗസ്റ്റ് 2023", "7 സെപ്റ്റംബർ 2019"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "‘ചിന്നത്തമ്പി അണ്ണാവി’ ഏത് കലാരൂപവുമായി ബന്ധപ്പെട്ട് പ്രശസ്തി നേടി?", options: ["ചവിട്ടുനാടകം", "തെക്കൻപാട്ട്", "പൂരക്കളി", "വേലകളി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒളിമ്പിക്സിൽ പങ്കെടുത്ത ആദ്യമലയാളി ആര്?", options: ["പി.ടി. ഉഷ", "നോറ പോളി", "ഷൈനി വിൽസൺ", "സി.കെ. ലക്ഷ്മണൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "‘അപ്പുക്കിളി’ എന്ന കഥാപാത്രം ഏത് മലയാള നോവലിൽ ഉള്ളതാണ്?", options: ["പുള്ളിയൻ", "ആത്രേയകം", "അനർഘനിമിഷം", "ഖസാക്കിന്റെ ഇതിഹാസം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ശബരിമല ക്ഷേത്രം ഏത് ജില്ലയിലാണ് സ്ഥിതി ചെയ്യുന്നത്?", options: ["കൊല്ലം", "ഇടുക്കി", "പത്തനംതിട്ട", "കോട്ടയം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ ഇന്ത്യൻ ഫിലിംഫെസ്റ്റിവൽ ഓഫ് കേരളയിൽ മികച്ച ജനപ്രിയ ചിത്രത്തിനുള്ള ഓഡിയൻസ് പോൾ പുരസ്കാരം ലഭിച്ച ചിത്രമേത്?", options: ["ഉടലാഴം", "തന്തപ്പേര്", "ഭ്രമയുഗം", "ഫെമിനിച്ചി ഫാത്തിമ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മച്ചാട്ടിളയത് ഏത് സാഹിത്യശാഖയിലാണ് പ്രസിദ്ധി നേടിയിട്ടുള്ളത്?", options: ["വടക്കൻപാട്ട്", "തിരുവാതിരപ്പാട്ട്", "വഞ്ചിപ്പാട്ട്", "കിളിപ്പാട്ട്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരമാൻ ജുമാമസ്ജിദ് സ്ഥിതി ചെയ്യുന്ന സ്ഥലം ഏത്?", options: ["പൊന്നാനി", "കൊടുങ്ങല്ലൂർ", "തിരൂർ", "മട്ടാഞ്ചേരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1 KB = ________", options: ["1000 ബിറ്റ്സ്", "1024 ബിറ്റ്സ്", "1000 ബൈറ്റ്സ്", "1024 ബൈറ്റ്സ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഓപ്പൺ സോഴ്സ് സോഫ്റ്റ്‌വെയർ ഏതാണ്?", options: ["എം എസ് ഓഫീസ്", "അഡോബ് ഫോട്ടോഷോപ്പ്", "മോസില്ല ഫയർഫോക്സ്", "സ്കൈപ്പ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സൈബർ കുറ്റകൃത്യങ്ങളെ കൈകാര്യം ചെയ്യുന്ന ഇന്ത്യൻ നിയമം ഏതാണ്?", options: ["ഐ.ടി. ആക്റ്റ് 2000 (അമെൻഡഡ് 2008)", "ഡിജിറ്റൽ സെക്യൂരിറ്റി ആക്റ്റ് 2015", "സൈബർ ക്രൈം പ്രൊട്ടക്ഷൻ ആക്റ്റ് 2012", "ഇൻഫർമേഷൻ പ്രൈവസി ആക്റ്റ് 2005"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ആരാണ് WWW കണ്ടുപിടിച്ചത്?", options: ["ലാറി പേജ്", "വിന്റ് സർഫ്", "ടിം ബെർണേഴ്സ് ലീ", "സ്റ്റീവ് ജോബ്സ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു കമ്പ്യൂട്ടറും മൊബൈൽ ഫോണും തമ്മിലുള്ള ബ്ലൂടൂത്ത് കണക്ഷൻ ഏത് തരം നെറ്റ്‌വർക്കിന് ഉദാഹരണമാണ്?", options: ["ലാൻ", "പാൻ", "വാൻ", "മാൻ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ കേന്ദ്ര സാഹിത്യ അക്കാദമി യുവ പുരസ്കാരം (മലയാളം) നേടിയത് ആര്?", options: ["അനിൽ പി ധർമ്മജൻ", "അഖിൽ പി ധർമ്മജൻ", "പ്രസാദ് സൂരി", "ശ്രീജിത്ത് മൂത്തേടത്ത്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ൽ ഇന്ത്യയുടെ അമ്പത്തി രണ്ടാമത് ചീഫ് ജസ്റ്റിസ് ആയി ചുമതലയേറ്റത് ആര്?", options: ["ജസ്റ്റിസ് സഞ്ജീവ് ഖന്ന", "ജസ്റ്റിസ് എൻ.വി. രമണ", "ജസ്റ്റിസ് ഡി.വൈ. ചന്ദ്രചൂഡ്", "ജസ്റ്റിസ് ബി.ആർ. ഗവായ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ വിവരാവകാശ നിയമത്തിലെ വകുപ്പ് 8 പ്രകാരം, ഇവയിൽ ഏത് തരം വിവരങ്ങളാണ് വെളിപ്പെടുത്തേണ്ടതല്ലാത്തത്?", options: ["ഇന്ത്യയുടെ പരമാധികാരത്തെയും അഖണ്ഡതയെയും ബാധിക്കുന്നവ", "അഴിമതിയെ സംബന്ധിക്കുന്നവ", "പൊതു താല്പര്യമുള്ള വിവരങ്ങൾ", "ഇവയെല്ലാം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ ആക്ട് 2012 വകുപ്പ് 10 പ്രകാരം ഗുരുതരമായ ലൈംഗികാതിക്രമത്തിന് ലഭിക്കാവുന്ന ഏറ്റവും കുറഞ്ഞ തടവ് ശിക്ഷ എത്രയാണ്?", options: ["മൂന്ന് വർഷം", "ഏഴ് വർഷം", "അഞ്ച് വർഷം", "പത്ത് വർഷം"], correctOptionIndex: 2 },
  // Q68 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ ഗാർഹിക പീഡന നിയമത്തിലെ സെക്ഷൻ 18 പ്രകാരം, ആർക്കാണ് സംരക്ഷണ ഉത്തരവ് പുറപ്പെടുവിക്കാൻ കഴിയുക?", options: ["പോലീസ് ഓഫീസർ", "മജിസ്ട്രേറ്റ്", "സ്റ്റേഷൻ ഹൗസ് ഓഫീസർ", "ഏതെങ്കിലും ജഡ്ജി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പട്ടികജാതി, പട്ടിക വർഗ്ഗ (അതിക്രമം തടയൽ) നിയമം 1989 വകുപ്പ് 3 അനുസരിച്ച് അതിക്രമ കുറ്റം ചെയ്തതിന് ആരെയാണ് ശിക്ഷിക്കാൻ കഴിയുക?", options: ["ഏതൊരാളെയും", "ഒരു പട്ടികജാതി അംഗത്തെ മാത്രം", "പട്ടികജാതി അല്ലെങ്കിൽ പട്ടികവർഗ്ഗ അംഗമായ ആരെയും", "പട്ടികജാതി അല്ലെങ്കിൽ പട്ടികവർഗ്ഗ അംഗമല്ലാത്ത ആരെയും"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വില കാണുക: 5 + 4 × 5 + 4 × 5² + 4 × 5³ + 4 × 5⁴ + 4 × 5⁵", options: ["5⁴", "1250", "5⁶", "5⁷"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിലെ പ്രതിബിംബം കണ്ണാടിയിലൂടെ നോക്കുമ്പോൾ 11:15 ആണെങ്കിൽ യഥാർത്ഥ സമയമെത്ര?", options: ["10:30", "12:45", "9:45", "2:35"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2025 ജൂലൈ 8 ചൊവ്വാഴ്ച ആണെങ്കിൽ 95 ദിവസം കഴിഞ്ഞു ഏതു ദിവസം ആയിരിക്കും?", options: ["ശനി", "ബുധൻ", "വ്യാഴം", "ഞായർ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "0, 26, 124, 342, 728, ........ എന്ന ശ്രേണിയിലെ അടുത്ത പദം ഏത്?", options: ["1225", "1430", "1020", "1330"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലാസിലെ കുട്ടികളെ വരിയായി നിർത്തിയിരിക്കുന്നു. വരിയിൽ ആകെ 50 കുട്ടികളുണ്ട്. അതിൽ അനു മുമ്പിൽ നിന്ന് 10-ആമതും വിനു പിന്നിൽ നിന്ന് 34-ആമതും ആണ്. അവരുടെ ഇടയിൽ എത്ര കുട്ടികളുണ്ട്?", options: ["12", "4", "6", "24"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ജോലി Aയും Bയും ഒരുമിച്ചു ചെയ്തുതീർക്കുന്നതിന് 30 ദിവസം വേണം. Bയേക്കാൾ 3 മടങ്ങ് ജോലി ചെയ്യുന്ന ആളാണ് A. എങ്കിൽ A തനിച്ച് ആ ജോലി ചെയ്തുതീർക്കുന്നതിന് എത്ര ദിവസം വേണ്ടിവരും?", options: ["40", "16", "10", "20"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സമചതുരത്തിന്റെ വികർണ്ണം വശമായി വരയ്ക്കുന്ന സമചതുരത്തിന്റെ വിസ്തീർണ്ണം 1352 ചതുരശ്രസെന്റീമീറ്ററാണ്. ആയാൽ ആദ്യ സമചതുരത്തിന്റെ ഒരു വശത്തിന്റെ നീളം എത്ര?", options: ["10", "30", "16", "26"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "200 മീറ്റർ ഓട്ടമത്സരത്തിൽ A 45 സെക്കൻഡിലും, B 50 സെക്കൻഡിലും ദൂരം പൂർത്തിയാക്കും. ഈ ഓട്ടത്തിൽ A, Bയെ എത്ര സെക്കൻഡ് മുന്നിൽ നിന്ന് ജയിക്കും?", options: ["10", "15", "5", "20"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ 3 ബുക്ക് വാങ്ങിയപ്പോൾ 1 ബുക്ക് സൗജന്യമായി ലഭിച്ചു. എങ്കിൽ ഡിസ്കൗണ്ട് എത്ര ശതമാനം?", options: ["25%", "12%", "30%", "10%"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(10³ − 7³) ÷ (10² + 70 + 7²) = ?", options: ["7", "3", "27", "10"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct preposition: He searched ______ the ring everywhere.", options: ["for", "of", "to", "in"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct tense form of the verb: Our school team ______ the cricket match last year.", options: ["had won", "wins", "win", "won"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "The children are playing, ______?", options: ["don't they?", "aren't they?", "do they?", "weren't they?"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct passive form of the sentence given below: People will support us.", options: ["They would be supported by the people.", "We will be supported by the people.", "They will be supported by the people.", "He will be supported by the people."], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "If she had taken a car, she ______ the station in time.", options: ["would have reached", "would reach", "had reached", "will reach"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct antonym of the word 'rigid'.", options: ["Gratify", "Flexible", "Comfort", "Consent"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct phrasal verb to complete the sentence: My sister tries to ______ some money every month.", options: ["set on", "set off", "set aside", "set up"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Choose the correct synonym of the word 'Frivolous'.", options: ["harsh", "arduous", "irritable", "silly"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "The masculine gender of 'Witch' is ______.", options: ["Priest", "Wizard", "Drake", "Stallion"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct one-word substitute for: 'One talking a lot'.", options: ["Omniscient", "Loquacious", "Optimist", "Philatelist"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'പകിട പന്ത്രണ്ടു വീഴുക' എന്ന ശൈലിയുടെ അർത്ഥം താഴെ തന്നിരിക്കുന്നവയിൽ ഏതാണ്?", options: ["അത്യധികം പേടിക്കുക", "അനുകൂലമാവുക", "കഷ്ടപ്പെടുക", "നാശമുണ്ടാക്കുക"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം തിരഞ്ഞെടുത്തെഴുതുക:", options: ["അനുഗ്രഹീത", "ഐക്യമത്യം", "അനാസ്ഥ", "കുഡുംബം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'സ്വാധീനം' എന്ന പദം പിരിച്ചെഴുതുക:", options: ["സ + അധീനം", "സ്വ + അധീനം", "സ്വാ + അധീനം", "സ്വാ + ധീനം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'തരുണൻ' എന്ന വാക്കിന്റെ സ്ത്രീലിംഗം:", options: ["തരിണി", "തരുണിനി", "തരുണ", "തരുണി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'തത്ത'യുടെ പര്യായ പദം അല്ലാത്തത് ഏത്?", options: ["പരഭൃതം", "കീരം", "ശുകം", "ശാരിക"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "'ഐഹികം' എന്നതിന്റെ വിപരീത പദം ഏത്?", options: ["പാരിത്രികം", "അനൈഹികം", "പാരതകം", "പാരത്രികം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'അതി + ആപത്ത്' ചേർത്തെഴുതുക:", options: ["അത്യാപത്ത്", "അത്ത്യാപത്ത്", "അഭ്യാപത്ത്", "അധ്യാപത്ത്"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെക്കൊടുത്തിരിക്കുന്നവയിൽ സലിംഗബഹുവചനത്തിന് ഉദാഹരണം:", options: ["പക്ഷികൾ", "നടികൾ", "വീട്ടുകാർ", "മാൻകിടാങ്ങൾ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'ഹർഷത്തോടുകൂടി' ഒറ്റപ്പദം എഴുതുക:", options: ["ഹർഷപൂർവ്വം", "ഹർഷകം", "സഹർഷം", "അഹർഷം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ വാക്യമേത്?", options: ["ചില വാക്കുകൾക്ക് അർത്ഥ പരിമാണം വന്നു ചേർന്നിട്ടുണ്ട്", "ഏകയും ഒറ്റപ്പെട്ടവളുമായാണ് ഞാൻ യാത്ര തിരിച്ചത്", "തമിഴ്നാട്ടിലെ ഭരതനാട്യത്തിന് സദൃശമായ കേരളത്തിന്റെ കലാരൂപമാണ് മോഹിനിയാട്ടം", "ആ പുസ്തകം എടുക്കരുതെന്ന് ഞാൻ വീണ്ടും അവനോട് ആവർത്തിച്ചു പറഞ്ഞു"], correctOptionIndex: 2 },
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
      titleEn: "Kerala PSC 10th Level Mains (18-May-2026) Official Final Key",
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
