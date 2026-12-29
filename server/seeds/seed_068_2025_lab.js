import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2025 (068/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "Laboratory Assistant HSE 2025 (068/2025-M) — Official PYQ Mock Test (94 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 572–596, Code A)
// Post: Laboratory Assistant (HSE) - Main Exam (21-Jun-2025)
// Official Final Answer Key (page 596, Code A). Duration: 1 hr 30 min (90 min).
// 6 officially deleted questions ('X' in Final Key Code A) excluded:
//   Q2, Q37, Q53, Q61, Q78, Q80.
const QUESTIONS = [
  // Q1–Q20 (pages 574–577; Q2=X skipped)
  { subjectCode: "general-knowledge", questionMl: "ബൂർബൺ രാജവംശം ഏത് രാഷ്ട്രവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["ഫ്രാൻസ്", "റഷ്യ", "ചൈന", "റോം"], correctOptionIndex: 0 },
  // Q2 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ആത്മവിദ്യാസംഘം സ്ഥാപിച്ചതാര്?", options: ["പണ്ഡിറ്റ് കെ.പി. കറുപ്പൻ", "വാഗ്ഭടാനന്ദൻ", "വൈകുണ്ഠസ്വാമികൾ", "ചട്ടമ്പിസ്വാമികൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക\n(a) ഇന്ത്യൻ നാഷണൽ ആർമി — i) സി.ആർ.ദാസ്\n(b) ഇന്ത്യൻ റിപ്പബ്ലിക്കൻ ആർമി — ii) ലാലാ ഹർദയാൽ\n(c) സ്വരാജ് പാർട്ടി — iii) റാഷ് ബിഹാരി ബോസ്\n(d) ഗദർ പാർട്ടി — iv) സൂര്യസെൻ", options: ["a – iv, b – iii, c – ii, d – i", "a – iii, b – iv, c – i, d – ii", "a – iv, b – ii, c – i, d – iii", "a – iii, b – iv, c – ii, d – i"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ പത്മവിഭൂഷൺ പുരസ്കാരത്തിനു അർഹയായ കുമുദിനി രജനികാന്ത് ലഖിയ ഏത് മേഖലയിലാണ് പ്രശസ്തിയാർജ്ജിച്ചത്?", options: ["സംഗീതം", "നൃത്തം", "സാഹിത്യം", "ചിത്രകല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന / പ്രസ്താവനകൾ തിരഞ്ഞെടുക്കുക.\n(i) നീലം കർഷകരുമായി ബന്ധപ്പെട്ട് ഗാന്ധിജി നടത്തിയ സമരമായിരുന്നു ചമ്പാരൻ സത്യാഗ്രഹം\n(ii) കർഷക തൊഴിലാളികളുമായി ബന്ധപ്പെട്ട് ഗാന്ധിജി നടത്തിയ സമരമായിരുന്നു അഹമ്മദാബാദിലെ സത്യാഗ്രഹം\n(iii) തുണിമിൽ തൊഴിലാളികളുടെ പ്രശ്നപരിഹാരമായിരുന്നു ഗാന്ധിജി നടത്തിയ ഖേഡ സത്യാഗ്രഹത്തിന്റെ ലക്ഷ്യം.\n(iv) സിവിൽ നിയമലംഘന പ്രസ്ഥാനവുമായി ബന്ധപ്പെട്ട് ഗാന്ധിജി സമ്പൂർണ മദ്യനിരോധനം നടപ്പിലാക്കാൻ ആവശ്യപ്പെട്ടു.", options: ["i, ii, iii, iv എന്നിവയെല്ലാം ശരി", "i, ii, iii എന്നിവ മാത്രം ശരിയാണ്", "i, iii, iv എന്നിവ മാത്രം ശരിയാണ്", "i, iv എന്നിവ മാത്രം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പശ്ചിമഘട്ടവും, പൂർവ്വഘട്ടവും സംഗമിക്കുന്ന പ്രദേശം", options: ["പൊൻമുടി", "കൊടൈക്കനാൽ", "നീലഗിരി", "നെല്ലിയാമ്പതി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആപേക്ഷിക ആർദ്രത കൂടുതൽ ഉള്ള, തണുത്ത നീണ്ട രാത്രികൾ ഇത് രൂപം കൊള്ളാൻ കാരണമാകുന്നു.", options: ["തുഷാരം", "മൂടൽ മഞ്ഞ്", "ഉറഞ്ഞ മഞ്ഞ്", "നേർത്ത മഞ്ഞ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ജലപാത 3 (NW 3) ഏത് മുതൽ ഏത് വരെയാണ് ബന്ധിപ്പിക്കുന്നത്?", options: ["അലഹബാദ് മുതൽ ഹാൽഡിയ വരെ", "കോട്ടപ്പുറം മുതൽ കൊല്ലം വരെ", "സാദിയ മുതൽ ദുബ്രി വരെ", "മുകളിൽ കൊടുത്തവയല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തവയിൽ അവസാദ ശിലകൾക്ക് ഉദാഹരണങ്ങൾ ഏവ?\n1. ചുണ്ണാമ്പ് കല്ല്   2. ഗ്രാനൈറ്റ്   3. കൽക്കരി   4. മാർബിൾ", options: ["1, 2", "1, 3", "2, 4", "3, 4"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആകാശത്തിൽ പാളികൾ പോലെ കാണപ്പെടുന്ന മേഘം?", options: ["സിറസ്", "ക്യുമുലസ്", "നിംബസ്", "സ്ട്രാറ്റസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "അന സാഗർ തടാകം ഏതു സംസ്ഥാനത്തിലാണ്?", options: ["ഗുജറാത്ത്", "രാജസ്ഥാൻ", "മദ്ധ്യപ്രദേശ്", "ജാർഖണ്ഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദക്ഷിണേന്ത്യയിലെ ആദ്യത്തെ ഇരുമ്പുരുക്ക് വ്യവസായശാല ഏത്?", options: ["ഹിന്ദുസ്ഥാൻ സ്റ്റീൽ ലിമിറ്റഡ്", "ഇന്ത്യൻ അയൺ ആന്റ് സ്റ്റീൽ കമ്പനി", "വിശ്വേശ്വരയ്യ അയൺ ആന്റ് സ്റ്റീൽ വർക്സ് ലിമിറ്റഡ്", "ടാറ്റാ അയൺ ആന്റ് സ്റ്റീൽ കമ്പനി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആഗോളവൽക്കരണം എന്നതുകൊണ്ട് അർത്ഥമാക്കുന്നത് എന്താണ്?", options: ["രാജ്യങ്ങൾ തമ്മിലുള്ള ദ്രുത സംയോജന പ്രക്രിയയാണ്", "രാജ്യങ്ങൾക്കിടയിൽ കൂടുതൽ കൂടുതൽ സാധനങ്ങളുടെയും സേവനങ്ങളുടെയും നിക്ഷേപവും സാങ്കേതികവിദ്യയും നീങ്ങുന്നു.", "ലോകത്തിലെ മിക്ക പ്രദേശങ്ങളും പരസ്പരം അടുത്ത ബന്ധം പുലർത്തുന്നു.", "മുകളിൽപ്പറഞ്ഞവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വികേന്ദ്രീകൃത ആസൂത്രണത്തിന് തുടക്കം കുറിച്ച പഞ്ചവത്സര പദ്ധതി ഏത്?", options: ["ഒമ്പതാം പഞ്ചവത്സര പദ്ധതി", "എട്ടാം പഞ്ചവത്സര പദ്ധതി", "ആറാം പഞ്ചവത്സര പദ്ധതി", "ഏഴാം പഞ്ചവത്സര പദ്ധതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിതവിപ്ലവത്തിനെ കുറിച്ചുള്ള താഴെപ്പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായത് ഏത്?\n(i) അത്യുൽപ്പാദനശേഷിയുള്ള വിത്തിനങ്ങൾ ഉപയോഗിക്കുക\n(ii) ഭക്ഷ്യധാന്യ ഉല്പാദനത്തിൽ വിദേശ ആശ്രയത്വം നേടിയെടുക്കുക\n(iii) ആധുനിക ജലസേചന സൗകര്യങ്ങൾ ഉപയോഗപ്പെടുത്തുക", options: ["(i), (ii) എന്നിവ", "(ii), (iii) എന്നിവ", "(i), (iii) എന്നിവ", "(i), (ii), (iii) എന്നിവ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വാണിജ്യബാങ്കുകളുടെ ധർമ്മങ്ങളിൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["നിക്ഷേപങ്ങൾ സ്വീകരിക്കുന്നു", "പണം അച്ചടിച്ചിറക്കുന്നു", "വായ്പകൾ നൽകുന്നു", "ലോക്കർ സൗകര്യം നൽകുന്നു"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025 ഏപ്രിൽ 30 ന് ചുമതലയേറ്റ കേരളത്തിന്റെ അൻപതാമത്തെ ചീഫ്സെക്രട്ടറി.", options: ["ശാരദാ മുരളീധരൻ", "എ. ജയതിലക്", "വി. വേണു", "വി.പി. ജോയ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "പഹൽഗാമിലെ ഭീകരാക്രമണത്തിനു തിരിച്ചടിയായി ഇന്ത്യ നടത്തിയ സൈനിക നടപടിയുടെ പേര്.", options: ["ഓപ്പറേഷൻ വിജയ്", "ഓപ്പറേഷൻ ബ്രഹ്മ", "ഓപ്പറേഷൻ മേഘദൂത്", "ഓപ്പറേഷൻ സിന്ദൂർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന പ്രസ്താവനകളിൽ ഇന്ത്യയുടെ ഭരണഘടനാ നിർമ്മാണ സഭയുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\n(i) 1946 ലെ ക്യാബിനറ്റ് മിഷൻ പദ്ധതിയിലെ നിർദേശങ്ങൾ അനുസരിച്ചാണ് ഇന്ത്യൻ ഭരണഘടനാ നിർമ്മാണ സഭ രൂപീകരിക്കപ്പെട്ടത്.\n(ii) ഭരണഘടനാ നിർമ്മാണ സഭയിലേക്ക് അംഗങ്ങളെ തിരഞ്ഞെടുത്തത് ജനസംഖ്യക്ക് ആനുപാതികമായി പരോക്ഷ തെരഞ്ഞെടുപ്പ് സമ്പ്രദായത്തിലൂടെ ആയിരുന്നു.\n(iii) 5 ലക്ഷം ജനങ്ങൾക്ക് ഒരാൾ എന്ന അനുപാതത്തിലാണ് ഭരണഘടനാ നിർമ്മാണ സഭയിലേക്ക് അംഗങ്ങളെ നിശ്ചയിച്ചത്.", options: ["(i) (ii) മാത്രം", "(ii) (iii) മാത്രം", "(i) (iii) മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 0 },
  // Q21–Q52 (pages 578–584; Q37=X skipped)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്ന മൗലികാവകാശങ്ങളുമായി ബന്ധപ്പെട്ട ചില വകുപ്പുകളും അവയുടെ വിവരണവും നൽകിയിരിക്കുന്നു. ചേരുംപടി ചേർക്കുക?\n1. വിദ്യാഭ്യാസ സ്ഥാപനങ്ങൾ സ്ഥാപിക്കുവാനും ഭരണം നടത്തുവാനും ന്യൂനപക്ഷങ്ങൾക്കുള്ള അവകാശം — A. വകുപ്പ് 18\n2. മതപരമായ കാര്യങ്ങളുടെ നടത്തിപ്പിനുള്ള സ്വാതന്ത്ര്യം — B. വകുപ്പ് 22\n3. സ്ഥാനപ്പേരുകൾ നിർത്തലാക്കൽ — C. വകുപ്പ് 26\n4. അറസ്റ്റിനും തടങ്കലിനും എതിരായ സംരക്ഷണം — D. വകുപ്പ് 30", options: ["1 – D, 2 – C, 3 – B, 4 – A", "1 – D, 2 – B, 3 – A, 4 – C", "1 – D, 2 – C, 3 – A, 4 – B", "1 – B, 2 – C, 3 – D, 4 – A"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യൻ സുപ്രീംകോടതിയുടെ 52-മത് ചീഫ് ജസ്റ്റിസിന്റെ പേരെന്താണ്?", options: ["ആർ എസ് ഗവായി", "സഞ്ജീവ് ഖന്ന", "ബി ആർ ഗവായി", "ഡി വൈ ചന്ദ്രചൂഡ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന പ്രസ്താവനകളിൽ ഇന്ത്യൻ ഭരണഘടനയിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്ന സ്വത്തിനുള്ള അവകാശവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\n(i) 1978 വരെ സ്വത്തിനുള്ള അവകാശം ഒരു മൗലികാവകാശമായിരുന്നു.\n(ii) ഭരണഘടനയുടെ 30 എ വകുപ്പ് പ്രകാരം നിലവിൽ സ്വത്തിനുള്ള അവകാശം ഒരു നിയമപരമായ അവകാശം മാത്രമാണ്.\n(iii) ഇന്ദിരാഗാന്ധി പ്രധാനമന്ത്രിയായിരുന്ന കാലത്താണ് സ്വത്തിനുള്ള അവകാശം മൗലികാവകാശങ്ങളുടെ പട്ടികയിൽ നിന്നും നീക്കം ചെയ്തത്.", options: ["(i) മാത്രം", "(ii) മാത്രം", "(i) (iii) മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന ഇനങ്ങളിൽ നിന്നും ഇന്ത്യൻ ഭരണഘടനയിലെ യൂണിയൻ ലിസ്റ്റിൽ ഉൾപ്പെട്ട വിഷയം കണ്ടെത്തുക?", options: ["വിദ്യാഭ്യാസം", "വനം", "ഇൻഷുറൻസ്", "പോലീസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിൽ വരുത്തിയ ചില പ്രധാനപ്പെട്ട ഭരണഘടനാ ഭേദഗതികൾ ചുവടെ തന്നിരിക്കുന്നു. ചേരുംപടി ചേർക്കുക?\n1. 42-മത് ഭേദഗതി — A. നഗരപ്രദേശങ്ങളിലെ പ്രാദേശിക ഗവൺമെന്റുകളെ സംബന്ധിച്ചത്\n2. 61-മത് ഭേദഗതി — B. മിനി ഭരണഘടന\n3. 74-മത് ഭേദഗതി — C. മന്ത്രിസഭയിലെ അംഗങ്ങളുടെ എണ്ണം പരിമിതപ്പെടുത്തുന്നത് സംബന്ധിച്ച്\n4. 91-മത് ഭേദഗതി — D. തെരഞ്ഞെടുപ്പിൽ വോട്ട് ചെയ്യുന്നതിനുള്ള പ്രായം 21ൽ നിന്നും 18 ആയി കുറച്ചു", options: ["1 – B, 2 – D, 3 – C, 4 – A", "1 – B, 2 – C, 3 – A, 4 – D", "1 – D, 2 – C, 3 – B, 4 – A", "1 – B, 2 – D, 3 – A, 4 – C"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംസ്ഥാനത്തിലെ പഞ്ചായത്തുകളിലെയും മുനിസിപ്പാലിറ്റികളിലെയും വാർഡുകൾ വിഭജിച്ച് അവയുടെ അതിർത്തികൾ നിശ്ചയിക്കുക എന്ന ഉദ്ദേശ്യത്തോട് കൂടി 2024ൽ രൂപീകരിച്ച കേരള സംസ്ഥാന ഡീലിമിറ്റേഷൻ കമ്മീഷന്റെ അധ്യക്ഷൻ ആരാണ്?", options: ["എസ്. ഹരികിഷോർ", "എ. ഷാജഹാൻ", "പ്രണബ് ജ്യോതി നാഥ്", "രത്തൻ. യു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സ്റ്റേറ്റ് പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ ചെയർമാനെ നിയമിക്കുന്നതാര്?", options: ["പ്രധാനമന്ത്രി", "മുഖ്യമന്ത്രി", "രാഷ്ട്രപതി", "ഗവർണ്ണർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സ്വാതന്ത്ര്യ സമരത്തിന്റെ അന്തിമ ലക്ഷ്യം \"പൂർണ സ്വരാജ്\" ആണെന്ന് പ്രഖ്യാപിച്ച കോൺഗ്രസ് സമ്മേളനം നടന്നത് എവിടെ വെച്ചായിരുന്നു?", options: ["കൽക്കത്ത", "ഡൽഹി", "ബോംബെ", "ലാഹോർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ആദായനികുതി നിയമം 1961 പ്രകാരം കേന്ദ്ര സർക്കാർ പിരിക്കുന്ന പ്രത്യക്ഷ നികുതി ഏതാണ്?\n(i) വ്യക്തിഗത ആദായ നികുതി\n(ii) കോർപ്പറേറ്റ് നികുതി\n(iii) കേന്ദ്ര ചരക്ക് സേവന നികുതി\n(iv) സംയോജിത ചരക്ക് സേവന നികുതി", options: ["(i) & (iv)", "(iii) & (iv)", "(iv)", "(i) & (ii)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ മഹാത്മാഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതിയുടെ ലക്ഷ്യങ്ങളുമായി യോജിക്കുന്നവ ഏതെല്ലാം?\n(i) ഗ്രാമ പ്രദേശങ്ങളിൽ അധിവസിക്കുന്ന ഏതൊരു കുടുംബത്തിനും ഒരു സാമ്പത്തിക വർഷം 100 ദിവസത്തിൽ കുറയാത്ത അവിദഗ്ദ്ധ കായിക തൊഴിൽ ആവശ്യാനുസരണം ഉറപ്പാക്കുക\n(ii) ദരിദ്രരുടെ ഉപജീവനവുമായി ബന്ധപ്പെട്ട് വിഭവടിത്തറ ശക്തിപ്പെടുത്തുക\n(iii) സാമൂഹികമായി പിന്നോക്കം നിൽക്കുന്ന എല്ലാ കുടുംബങ്ങളെയും പദ്ധതിയിൽ ചേർക്കുക", options: ["(i) & (ii)", "(i), (ii) & (iii)", "(ii) & (iii)", "(i) & (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ സർക്കാർ ധന നയത്തിന്റെ ലക്ഷ്യങ്ങളുമായി യോജിക്കുന്നവ ഏതെല്ലാം?\n(i) സാമ്പത്തിക സ്ഥിരത കൈവരിക്കുക\n(ii) തൊഴിലവസരങ്ങൾ സൃഷ്ടിക്കുക\n(iii) അനാവശ്യ ചെലവുകൾ നിയന്ത്രിക്കുക", options: ["(i) & (ii)", "(i), (ii) & (iii)", "(i) & (iii)", "ഇവ ഒന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024 ജൂലൈ 15 മുതൽ ഇന്ത്യയുടെ വിദേശകാര്യ സെക്രട്ടറിയായി പ്രവർത്തിച്ചു കൊണ്ടിരിക്കുന്നത് ആര്?", options: ["വിക്രം മിസ്രി", "വിനയ് മോഹൻ ക്വാത്ര", "വിജയ് കേശവ് ഗോഖലെ", "എസ്. ജയശങ്കർ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ബുദ്ധിപരമായ വെല്ലുവിളി നേരിടുന്നവരുടെ സമഗ്ര വികസനത്തിനായി കേരള സർക്കാർ അംഗീകരിച്ച കരിക്കുലത്തിന്റെ അടിസ്ഥാനത്തിൽ തൊഴിൽ പരിശീലനം, നൈപുണ്യ വികസനം എന്നിവ നൽകുന്നതിനായി സാമൂഹ്യ നീതി വകുപ്പ് നടപ്പിലാക്കാൻ തീരുമാനിച്ച പദ്ധതി", options: ["പ്രചോദനം പദ്ധതി", "മന്ദഹാസം പദ്ധതി", "പ്രതിഭാ പദ്ധതി", "പരിണയം പദ്ധതി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023 ലെ ഗ്രീൻ ഹൈഡ്രജനെക്കുറിച്ചുള്ള അന്താരാഷ്ട്ര സമ്മേളനത്തിന് വേദിയായ നഗരം ഏത്?", options: ["മൈസൂർ", "ബാംഗ്ലൂർ", "പൂനെ", "ന്യൂഡൽഹി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "എന്താണ് ക്യൂണി കൾച്ചർ?", options: ["കൂൺ വളർത്തൽ", "മുയൽ വളർത്തൽ", "പക്ഷി വളർത്തൽ", "കാട വളർത്തൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "റോബർട്ട് ബ്രൗൺ എന്ന ശാസ്ത്രജ്ഞനുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏത്?", options: ["ജന്തു ശരീരം കോശങ്ങളാൽ നിർമ്മിതമാണെന്ന് കണ്ടെത്തി", "വിഭജിക്കുന്ന കോശങ്ങളെ നിരീക്ഷിച്ചു", "കോശകേന്ദ്രം കണ്ടെത്തി", "സസ്യശരീരം കോശങ്ങളാൽ നിർമ്മിതമാണെന്ന് കണ്ടെത്തി"], correctOptionIndex: 2 },
  // Q37 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "രക്തത്തിലെ പ്ലാസ്മയിൽ കാണപ്പെടുന്ന ഒരു പ്രോട്ടീൻ", options: ["ട്രോപോനിൽ", "ഗ്ലോബുലിൻ", "ഗാസ്ട്രിൻ", "ഗ്ലൂക്കഗോൺ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ ബാക്ടീരിയ രോഗം അല്ലാത്തത് ഏത്?", options: ["ക്ഷയരോഗം", "ഡിഫ്തീരിയ", "ആന്ത്രാക്സ്", "മീസിൽസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗവൺമെന്റ് ആശുപത്രികളിൽ രോഗികൾക്ക് ഗുണമേന്മയും സൗഹാർദപരമായ സേവനവും ലഭ്യമാക്കുന്ന പദ്ധതിയാണ്", options: ["ആർദ്രം", "ആശ്വാസ കിരണം", "സാന്ത്വനം", "താലോലം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിറ്റാമിൻ-ഡി യുടെ കുറവ് മൂലമുണ്ടാകുന്ന ഒരു രോഗം", options: ["നിശാന്ധത", "വായ്പ്പുണ്ണ്", "സ്കർവി", "കണരോഗം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂഗുരുത്വാകർഷണ ത്വരണം (g) യുടെ മൂല്യം ഏറ്റവും ഉയർന്നിരിക്കുന്നത് എവിടെയാണ്?", options: ["ഭൂമിയുടെ കേന്ദ്രത്തിൽ", "ധ്രുവപ്രദേശങ്ങളിൽ", "ഭൂമധ്യരേഖാ പ്രദേശങ്ങളിൽ", "ഭൗമോപരിതലത്തിൽ നിന്നും 'h' ഉയരത്തിൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചലിച്ചുകൊണ്ടിരിക്കുന്ന ദ്രാവകപടലങ്ങൾക്കിടയിൽ അനുഭവപ്പെടുന്ന ഘർഷണ ബലമാണ് __________", options: ["പ്രതലബലം", "അഡ്ഹീഷൻ ബലം", "ശ്യാനബലം", "കൊഹീഷൻ ബലം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സമവർത്തുള ചലനത്തിൽ മാറ്റമില്ലാതെ തുടരുന്നത് താഴെ പറയുന്നവയിൽ ഏതാണ്?", options: ["വേഗത", "പ്രവേഗം", "ത്വരണം", "ആക്കം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ലോക ബാങ്ക് പ്രസിഡണ്ടായി നിയമിതനായ ഇന്ത്യൻ വംശജൻ", options: ["വിജയ് ശർമ", "അജയ് ശർമ", "വിജയ് ബംഗ", "അജയ് ബംഗ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2023 -ൽ C.V. കുഞ്ഞിരാമൻ സാഹിത്യ പുരസ്കാരം ലഭിച്ചത് ആർക്ക്?", options: ["പി. സച്ചിദാനന്ദൻ", "കെ.സച്ചിദാനന്ദൻ", "പെരുമ്പടവം ശ്രീധരൻ", "ബെന്യാമിൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകൾ ആരുടെ മൂലക വർഗ്ഗീകരണവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു.\n(i) സമാനഗുണങ്ങളുള്ള മൂലകങ്ങളെ ഒരു ഗ്രൂപ്പിൽ ഉൾപ്പെടുത്തി.\n(ii) 18 ഗ്രൂപ്പുകളും 7 പീരിയഡുകളും ഉണ്ട്.\n(iii) മൂലകങ്ങളെ അറ്റോമിക നമ്പറിന്റെ ആരോഹണക്രമത്തിൽ ക്രമീകരിച്ചു.\n(iv) ഹൈഡ്രജൻ ആറ്റത്തിന് കൃത്യമായ സ്ഥാനം നൽകിയില്ല.", options: ["ദിമിത്രി ഇവാനോവിച്ച് മെൻഡലീവ്", "ലോതർ മേയർ", "അലക്സാണ്ടർ ന്യൂലാൻഡ്സ്", "ഹെൻറി മോസ്ലി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു അക്വേറിയത്തിന്റെ ചുവട്ടിൽ നിന്ന് ഉയരുന്ന വായുകുമിളയുടെ വലുപ്പം മുകളിലേക്ക് എത്തുംതോറും കൂടിവരുന്നു. ഈ പ്രതിഭാസം ഏത് വാതക നിയമം ഉപയോഗിച്ച് വിശദീകരിക്കാം?", options: ["ബോയിൽ നിയമം", "ചാൾസ് നിയമം", "ജൂൾ നിയമം", "അവോഗാഡ്രോ നിയമം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നിർവീര്യലായകമായ ജലത്തിന്റെ pH മൂല്യം 7 ആണ്. ജലത്തിലേക്ക് അൽപ്പം ആസിഡ് ചേർത്താൽ ലായനിയുടെ pH ന് എന്ത് മാറ്റമുണ്ടാകുന്നു?", options: ["7 നേക്കാൾ കൂടുന്നു", "7 നേക്കാൾ കുറയുന്നു", "7", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024 ലെ രസതന്ത്ര നൊബേൽ പുരസ്കാരത്തുകയുടെ പകുതി ലഭിച്ചത് ആർക്കാണ്?", options: ["ഡെമിസ് ഹസ്സബിസ്", "ജോൺ ജമ്പർ", "ഡേവിഡ് ബേക്കർ", "വിക്ടർ ആംബ്രോസ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഏതു സംഘടനയാണ് “പ്ലാനറ്റ് ഓൺ ദി മൂവ്” എന്ന പേരിൽ റിപ്പോർട്ട് പുറത്തിറക്കിയത്?", options: ["IUCN", "ISRO", "NASA", "WWF"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത്/ശരിയായവ തിരിച്ചറിയുക.\nപ്രസ്താവന:\nA. 19-ാം നൂറ്റാണ്ടിന്റെ തുടക്കത്തിൽ സ്വാതിതിരുനാളിന്റെ കാലഘട്ടത്തിലാണ് തിരുവിതാംകൂറിൽ കർണ്ണാടക സംഗീതം പ്രചരിച്ചു തുടങ്ങിയത്.\nB. പ്രസ്തുത കാലഘട്ടത്തിൽ കർണ്ണാടക സംഗീതം രാജകീയ സദസ്സുകളിൽ മാത്രമായിരുന്നു പ്രചാരം നേടിയിരുന്നത്.", options: ["പ്രസ്താവന A ശരിയാണ് എന്നാൽ B ശരിയല്ല", "പ്രസ്താവന A തെറ്റാണ് എന്നാൽ B ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയാണ്", "പ്രസ്താവന A യും B യും തെറ്റാണ്"], correctOptionIndex: 2 },
  // Q53–Q86 (pages 585–591; Q53=X, Q61=X, Q78=X, Q80=X skipped)
  // Q53 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത്/ശരിയായവ തിരിച്ചറിയുക.\nപ്രസ്താവന:\nA. 'വിലാപം', 'വിശ്വരൂപം' തുടങ്ങിയ രചനകളിലൂടെ മലയാള കവിതയ്ക്ക് പുതിയ മുഖം നൽകിയ എഴുത്തുകാരനായിരുന്നു വി.സി. ബാലകൃഷ്ണ പണിക്കർ\nB. വി.സി. ബാലകൃഷ്ണ പണിക്കരെ ശ്രദ്ധേയനാക്കിയ അദ്ദേഹത്തിന്റെ മറ്റൊരു കൃതിയായിരുന്നു 'മലയാള വിലാസം'", options: ["പ്രസ്താവന A ശരിയാണ് എന്നാൽ B ശരിയല്ല", "പ്രസ്താവന A ശരിയല്ല എന്നാൽ B ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത്/ശരിയായവ തിരിച്ചറിയുക.\nപ്രസ്താവന:\nA. മലയാളത്തിലെ ആദ്യ ശബ്ദ ചിത്രമായ 'വിഗതകുമാരൻ' റിലീസ് ചെയ്തത് 1938ൽ ആയിരുന്നു.\nB. ആലപ്പി വിൻസെന്റ് ആയിരുന്നു 'വിഗതകുമാരൻ' എന്ന ചിത്രത്തിന് ശബ്ദം നൽകിയത്.", options: ["പ്രസ്താവന A ശരിയാണ് എന്നാൽ B ശരിയല്ല", "പ്രസ്താവന A ശരിയല്ല എന്നാൽ B ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയല്ല"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2025 മെയ്മാസത്തിൽ പാകിസ്ഥാനെതിരെ ഇന്ത്യ നടത്തിയ സൈനിക നടപടിയായ ഓപ്പറേഷൻ സിന്ദൂറിനെ കുറിച്ച് പത്ര സമ്മേളനം നടത്തിയ ഇന്ത്യൻ വനിതാ സൈനിക ഉദ്യോഗസ്ഥർ ആരൊക്കെയായിരുന്നു?", options: ["കേണൽ സോഫിയ ഖുറേഷിയും ലഫ്. ജനറൽ പുനിത അറോറയും", "വിങ് കമാൻഡർ വ്യോമിക സിങ്ങും എയർ മാർഷൽ പത്മ ബന്ധോപാധ്യായയും", "ലഫ്. ജനറൽ പുനിത അറോറയും വിങ് കമാൻഡർ വ്യോമിക സിങ്ങും", "കേണൽ സോഫിയ ഖുറേഷിയും വിങ് കമാൻഡർ വ്യോമിക സിങ്ങും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത്/ശരിയായവ തിരിച്ചറിയുക.\nപ്രസ്താവന:\nA. മലയാള രാഷ്ട്രീയ പത്രപ്രവർത്തനത്തിനു തുടക്കം കുറിച്ചത് ചെങ്കുളത്തു കുഞ്ഞിരാമ മേനോൻ ആയിരുന്നു.\nB. 1884 ൽ ചെങ്കുളത്തു കുഞ്ഞിരാമ മേനോന്റെ പത്രാധിപത്യത്തിൽ വടകരയിൽ നിന്നും പ്രവർത്തനമാരംഭിച്ച പത്രമായിരുന്നു കേരള കേസരി.", options: ["പ്രസ്താവന A ശരിയാണ് എന്നാൽ B ശരിയല്ല", "പ്രസ്താവന A ശരിയല്ല എന്നാൽ B ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത്/ശരിയായവ തിരിച്ചറിയുക.\nപ്രസ്താവന:\nA. കേരളത്തിൽ നമ്പൂതിരി ബ്രാഹ്മണൻമാർക്കിടയിൽ സാമൂഹിക പരിഷ്കരണം ലക്ഷ്യമായി 'ആരംഭിച്ച യോഗക്ഷേമ സഭ' നിലവിൽ വന്നത് 1908 ലാണ്.\nB. തൃശ്ശൂരിൽ വച്ചു ചേർന്ന യോഗക്ഷേമ സഭയുടെ വാർഷിക യോഗത്തിലാണ് യുവജന സംഘം രൂപീകരിക്കപ്പെട്ടത്.", options: ["പ്രസ്താവന A ശരിയാണ് എന്നാൽ B ശരിയല്ല", "പ്രസ്താവന A ശരിയല്ല എന്നാൽ B ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയാണ്", "പ്രസ്താവന A യും B യും ശരിയല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: ".................. നു ഉദാഹരണമാണ് ആന്റി വൈറസ് സോഫ്റ്റ്‌വെയർ", options: ["ഓപ്പറേറ്റിംഗ് സിസ്റ്റം", "ആപ്ലിക്കേഷൻ സോഫ്റ്റ്‌വെയർ", "യൂട്ടിലിറ്റി സോഫ്റ്റ്‌വെയർ", "ഫ്രീ സോഫ്റ്റ്‌വെയർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കോഡ് വ്യത്യാസപ്പെടുത്തുന്നത് വരെ ഉള്ളടക്കം മാറാതെ നിൽക്കുന്ന വെബ് പേജുകളെ .......... എന്ന് വിളിക്കുന്നു.", options: ["സ്റ്റാറ്റിക് വെബ് പേജ്", "ഡൈനാമിക് വെബ് പേജ്", "ഓർഡിനറി വെബ് പേജ്", "ഇതൊന്നുമല്ല"], correctOptionIndex: 0 },
  // Q61 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ കമ്പ്യൂട്ടർ സാക്ഷരത നേടിയ ജില്ല ഏത്?", options: ["തിരുവനന്തപുരം", "കോട്ടയം", "മലപ്പുറം", "കോഴിക്കോട്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ സ്ഥാപിക്കപ്പെട്ട ആദ്യത്തെ ഐ ടി പാർക്ക് ഏത്?", options: ["ഇൻഫോടെക് പാർക്ക് മുംബൈ", "ഇൻഫോപാർക്ക് കൊച്ചി", "ടെക്നോപാർക്ക് തിരുവനന്തപുരം", "ഇലക്ട്രോണിക് സിറ്റി പാർക്ക് ബംഗളൂരു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2005 -ലെ വിവരാവകാശ നിയമമനുസരിച്ച് താഴെപ്പറയുന്നതിൽ കേന്ദ്ര/സംസ്ഥാന ഇൻഫർമേഷൻ കമ്മീഷന്റെ അധികാരങ്ങളിൽപ്പെട്ടത് ഏത്?", options: ["വ്യക്തികളെ വിളിച്ചുവരുത്തി നിർബന്ധപൂർവ്വം ഹാജരാക്കാനും സത്യപ്രതിജ്ഞ ചെയ്തു മൊഴിയായിട്ടോ രേഖാമൂലമോ തെളിവ് നൽകാൻ അവരെ നിർബന്ധിക്കാനുമുള്ള അധികാരം", "കൃത്യവിലോപം നടത്തുന്ന ഉദ്യോഗസ്ഥർക്കെതിരെ ക്രിമിനൽ നടപടി സ്വീകരിക്കാനുള്ള അധികാരം", "അഴിമതിയിൽ ഏർപ്പെടുന്ന സർക്കാർ ജീവനക്കാരെ വിചാരണ ചെയ്യാനുള്ള അധികാരം", "മുകളിൽ പറഞ്ഞിരിക്കുന്നത് ഒന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2019-ലെ ഉപഭോക്തൃ സംരക്ഷണ നിയമം അനുസരിച്ച് ഉപഭോക്താവിന്റെ അവകാശങ്ങളിൽപ്പെടുന്നത് ഏത്?", options: ["എല്ലാ ഉൽപ്പന്നങ്ങളുടെയും സാമ്പിളുകൾ സൗജന്യമായി ലഭിക്കുവാനുള്ള അവകാശം", "വിപണി നിരക്കിനേക്കാൾ കുറഞ്ഞ വിലയ്ക്ക് സാധനങ്ങളോ സേവനങ്ങളോ ആവശ്യപ്പെടാനുള്ള അവകാശം", "ഉൽപ്പന്നങ്ങളുടെയും സേവനങ്ങളുടെയും ഗുണമേന്മ, തൂക്കം, കാര്യക്ഷമത, പരിശുദ്ധി, വില എന്നിവയെക്കുറിച്ച് അറിയാനുള്ള അവകാശം", "ഉൽപ്പന്നത്തിന്റെ അവലോകനം സംബന്ധിച്ചുള്ള ചെലവുകൾ തിരികെ ലഭിക്കാനുള്ള അവകാശം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷനെ സംബന്ധിച്ച് ശരിയല്ലാത്തത് ഏത്?", options: ["മനുഷ്യാവകാശങ്ങളെക്കുറിച്ചുള്ള ഉടമ്പടികളും മറ്റ് അന്താരാഷ്ട്ര നിയമങ്ങളും പഠിക്കാനും അവ ഫലപ്രദമായി നടപ്പിലാക്കുന്നതിനുള്ള ശുപാർശകൾ നൽകാനും ഉള്ള അധികാരം.", "ഇന്ത്യയിലെ പൗരൻമാരെ മനുഷ്യാവകാശങ്ങളെക്കുറിച്ച് ബോധവൽക്കരിക്കാനുള്ള ചുമതല.", "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷന്റെ അധ്യക്ഷൻ മുൻ ഇന്ത്യൻ ചീഫ് ജസ്റ്റിസ്, മുൻ ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ്, മുൻ സുപ്രീം കോടതി ജഡ്ജി എന്നീ പദവികൾ വഹിച്ചിട്ടുള്ള വ്യക്തിയാകാം.", "മനുഷ്യാവകാശ മേഖലയിൽ ഗവേഷണം നടത്താനും പ്രോത്സാഹിപ്പിക്കാനും ഉള്ള അധികാരം."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2012 - ലെ പോക്സോ നിയമമനുസരിച്ച് താഴെപ്പറയുന്നവയിൽ ഏതാണ് ലൈംഗികാതിക്രമത്തിന്റെ പരിധിയിൽ വരുന്നത്?", options: ["ലൈംഗിക ഉദ്ദേശത്തോടുകൂടി ഒരു കുട്ടിയെ നേരിട്ടോ, ഇലക്ട്രോണിക്, ഡിജിറ്റൽ അല്ലെങ്കിൽ മറ്റേതെങ്കിലും മാർഗത്തിലൂടെയോ നിരന്തരമായോ തുടർച്ചയായോ പിന്തുടരുകയോ കാണുകയോ ബന്ധപ്പെടുകയോ ചെയ്യുന്നത്.", "ആരെങ്കിലും ലൈംഗിക ഉദ്ദേശത്തോടെ ഒരു കുട്ടിയെ തന്റെ ശരീരമോ ശരീരത്തിന്റെ ഏതെങ്കിലും ഭാഗമോ ആ വ്യക്തിക്കോ മറ്റേതെങ്കിലും വ്യക്തിക്കോ കാണാൻ കഴിയുന്ന വിധത്തിൽ പ്രദർശിപ്പിക്കാൻ പ്രേരിപ്പിക്കുക.", "ആരെങ്കിലും ലൈംഗിക ഉദ്ദേശത്തോടെ കുട്ടി കേൾക്കണമെന്ന ഉദ്ദേശത്തോടും കൂടി ഏതെങ്കിലും വാക്ക് ഉച്ചരിക്കുകയോ, ശബ്ദമുണ്ടാക്കുകയോ കുട്ടി കാണണമെന്ന ഉദ്ദേശത്തോടും കൂടി ആംഗ്യം കാണിക്കുകയോ ഏതെങ്കിലും വസ്തുവോ ശരീരഭാഗമോ പ്രദർശിപ്പിക്കുകയോ ചെയ്യുന്നത്.", "മുകളിൽ പറഞ്ഞിരിക്കുന്നത് ഒന്നുമല്ല."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ ഗാർഹിക പീഡനത്തിൽ നിന്നും സ്ത്രീകളെ സംരക്ഷിക്കുന്ന നിയമമനുസരിച്ച് പരാതിക്കാരിയും പ്രതിയും സംയുക്തമായോ പ്രതി ഒറ്റയ്ക്കോ ഇരുകക്ഷികളും ഉപയോഗിക്കുന്നതോ ആയ ആസ്തികൾ, ബാങ്ക് ലോക്കറുകൾ, ബാങ്ക് അക്കൗണ്ടുകൾ പ്രവർത്തിപ്പിക്കൽ, സ്ത്രീധനം ഉൾപ്പെടെ സംയുക്തമായോ വെവ്വേറെയോ കൈവശം വച്ചിരിക്കുന്ന മറ്റേതെങ്കിലും സ്വത്ത് മജിസ്ട്രേറ്റിന്റെ അനുമതിയില്ലാതെ അന്യാധീനപ്പെടുത്തുന്നത് വിലക്കി കൊണ്ടുള്ള ഉത്തരവ് താഴെപ്പറയുന്ന ഏത് ഉത്തരവിനോട് ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["സംരക്ഷണ ഉത്തരവ്", "താമസ ഉത്തരവ്", "ധനാശ്വാസ ഉത്തരവ്", "മേൽപ്പറഞ്ഞത് എല്ലാം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "UNESCO - യുടെ ലോക പൈതൃക പട്ടികയിൽ 2025 ൽ ഇന്ത്യയിൽ നിന്ന് നാമനിർദേശം ചെയ്യപ്പെട്ട താൽക്കാലിക പട്ടികയിൽ ഉൾപ്പെടുന്ന സ്ഥലങ്ങൾ ഏത്?", options: ["കാംഗാർവാലി ദേശീയോദ്യാനം", "മുദുമൽ മെഗാലിത്തിക്ക് മെൻഹിറുകൾ", "ചൗസത് യോഗിനി ക്ഷേത്രങ്ങൾ", "മേൽപ്പറഞ്ഞത് എല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഏകീകൃത സിവിൽ കോഡ് നടപ്പിലാക്കിയ ഇന്ത്യയിലെ പ്രഥമ സംസ്ഥാനം", options: ["ഹിമാചൽ പ്രദേശ്", "ഉത്തരാഖണ്ഡ്", "മഹാരാഷ്ട്ര", "മധ്യപ്രദേശ്"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "നെഗറ്റീവ് 5 ൽ നിന്നും ഏത് നമ്പർ കുറച്ചാലാണ് നെഗറ്റീവ് 14 കിട്ടുക?", options: ["9", "11", "−9", "−11"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ വലുത് ഏത്?", options: ["48 ന്റെ 3/4", "60 ന്റെ 4/5", "48 ന്റെ 4/3", "60 ന്റെ 5/4"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു പെൻസിലിന്റെ വില 4.54 ആയാൽ അതുപോലുള്ള 30 പെൻസിലുകളുടെ വില?", options: ["162.30", "136.30", "136.20", "163.30"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "READ എന്നാൽ # 4% 6, PAID എന്നാൽ $ %56 ആയാൽ RIPE = ________", options: ["$4 #5", "#5 $4", "4# $5", "5$ #4"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ORIEL : ROOM : : TENDON : ?", options: ["Liver", "Veins", "Muscles", "Blood"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "അരുൺ തന്റെ ക്ലോക്കിൽ 6.PM ന് മണിക്കൂർ സൂചി വടക്കു ദിശയിലേക്ക് സെറ്റ് ചെയ്തു. അങ്ങനെ എങ്കിൽ 9.15 PM ന് ആ ക്ലോക്കിലെ മിനിട്ട് സൂചിയുടെ ദിശ ഏത്?", options: ["പടിഞ്ഞാറ്", "വടക്ക്", "തെക്ക്", "കിഴക്ക്"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "+ എന്നാൽ ÷ ഉം, − എന്നാൽ × ഉം, × എന്നാൽ + ഉം ആയാൽ\n100 + 10 − 20 × 2 = ________", options: ["102", "202", "100", "200"], correctOptionIndex: 1 },
  // Q78 skipped (X in Final Key)
  { subjectCode: "arithmetic-mental-ability", questionMl: "5, 10, 15, 20, 25 എന്നീ സംഖ്യകളുടെ ശരാശരി എത്ര?", options: ["10", "20", "15", "25"], correctOptionIndex: 2 },
  // Q80 skipped (X in Final Key)
  { subjectCode: "general-english", questionMl: "Choose the correct answer:\nChristians go to church every Sunday, ______ they?", options: ["didn't", "don't", "won't", "shouldn't"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "My brother is interested ______ reading science fictions.", options: ["on", "at", "from", "in"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "I have been living in this house ______ the last ten years.", options: ["since", "from", "for", "to"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "If you study well, you ______ pass the examination.", options: ["will", "would", "will have", "would have"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "One of the boys ______ absent today.", options: ["are", "were", "have", "is"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "I ______ Mumbai last year.", options: ["have visited", "visited", "have been visited", "had visited"], correctOptionIndex: 1 },
  // Q87–Q100 (pages 592–593)
  { subjectCode: "general-english", questionMl: "I ______ my new dress on my birthday.", options: ["put up", "put off", "put up with", "put on"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "The antonym for 'amateur' is ________.", options: ["professional", "strange", "indifferent", "honest"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "He has been elected to the ________.", options: ["counsel", "council", "counsell", "councill"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: 'The synonym for "amiable" is ________.', options: ["lively", "vigilant", "influential", "friendly"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം തിരഞ്ഞെടുക്കുക", options: ["അപരാധി", "അതിഥി", "അശ്ലേഷം", "അനുഗ്യഹം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ഭൂമിയുടെ പര്യായപദം അല്ലാത്തത് ഏത്?", options: ["മേദിനി", "അവനി", "ജനനി", "ധരണി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "‘അങ്കുശം’ എന്നതിന്റെ വിപരീത പദം ഏത്?", options: ["അപങ്കുശം", "നിരങ്കുശം", "അനങ്കുശം", "സങ്കുശം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "കൺ + നീർ ചേർത്തെഴുതുക", options: ["കൺനീർ", "കണ്ണീർ", "കണ്ണുനീർ", "കണ്ണ്നീർ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ വാക്യമേത്?", options: ["രാമനും കൃഷ്ണനോ അവിടെ പോയില്ല", "ഓരോ ആളുകളും മുന്നോട്ട് വരണം", "മറ്റ് ഗത്യന്തരമില്ലാതെ അയാൾ തിരിച്ചടിച്ചു", "മുതിർന്നവരെ നാം ബഹുമാനിക്കണം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "പ്രത്യുപകാരം പിരിച്ചെഴുതുക", options: ["പ്രത്യു + പകാരം", "പ്രത്യുപ + കാരം", "പ്രതി + ഉപകാരം", "പ്രത്യു + ഉപകാരം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "“As the seed, So the sprout” താഴെ കൊടുത്തവയിൽ സമാനമായ പരിഭാഷ ഏത്?", options: ["കാലത്തേ വിതച്ചാൽ നേരത്തെ കൊയ്യാം", "വിതച്ചതേ കൊയ്യൂ", "വിത്തെടുത്തുണ്ണരുത്", "വിത്ത് ഗുണം പത്ത് ഗുണം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ഈ പദത്തിന്റെ സ്ത്രീലിംഗം ഏതാണ്? “കവി”", options: ["കവിയത്രി", "കവയത്രി", "കവയിത്രി", "കവിയിത്രി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തവയിൽ അലിംഗ ബഹുവചനത്തിന് ഉദാഹരണമല്ലാത്ത പദം ഏത്?", options: ["മക്കൾ", "ജനങ്ങൾ", "ആൺകുട്ടികൾ", "തൊഴിലാളികൾ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "അറിയാനുള്ള ആഗ്രഹം എന്നതിന്റെ ഒറ്റപ്പദം എടുത്തെഴുതുക.", options: ["പിപാസ", "ജിജ്ഞാസ", "പിപഠിഷ", "ആകാംക്ഷ"], correctOptionIndex: 1 },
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
      titleEn: "Kerala PSC Laboratory Assistant HSE 2025 (068/2025-M) Final Key",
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
