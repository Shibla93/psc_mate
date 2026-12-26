import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Prelims 2026 Stage 1 (066/2026 Final Key)";
const EXAM_YEAR = 2026;
const MOCK_TEST_TITLE =
  "10th Prelims 2026 Stage 1 (066/2026) — Official PYQ Mock Test (99 Qs)";

// Extracted visually from 10TH prelims stage 1-66-2026.pdf (Code A) with Official FINAL Answer Key (page 14).
// 1 officially deleted question ('X' in Final Key Code A) excluded: Q12.
// Revised Final Key answer applied: Q17 = A.
const QUESTIONS = [
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ സ്പോർട്സ് മ്യൂസിയം സ്ഥിതി ചെയ്യുന്നതെവിടെ?",
    options: ["കൊച്ചി", "കൊൽക്കത്ത", "ചെന്നൈ", "ഹൈദരാബാദ്"],
    correctOptionIndex: 1, // Q1: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "തൃശ്ശൂർ നഗരത്തിന്റെ ശില്പി എന്നറിയപ്പെടുന്ന ഭരണാധികാരി ആരായിരുന്നു?",
    options: ["വീരകേരളവർമ്മ", "കേശവരാമവർമ്മ", "രാമവർമ്മ ശക്തൻ തമ്പുരാൻ", "മാർത്താണ്ഡവർമ്മ"],
    correctOptionIndex: 2, // Q2: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ലോഹങ്ങളുടെ രാജാവ്:",
    options: ["സ്വർണ്ണം", "വെള്ളി", "മെർക്കുറി", "പ്ലാറ്റിനം"],
    correctOptionIndex: 0, // Q3: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ദേശീയ ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് & ഡിജിറ്റൽ വാട്ടർ ഉച്ചകോടി-2026 നടന്നതെവിടെ?",
    options: ["ബംഗളൂരു", "ന്യൂഡൽഹി", "ഗോവ", "അഹമ്മദാബാദ്"],
    correctOptionIndex: 1, // Q4: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2025-ലെ ഓടക്കുഴൽ പുരസ്കാരത്തിന് അർഹനായത് ആര്?",
    options: ["കെ. ആർ. മീര", "പ്രഭാവർമ", "എം. കെ. സാനു", "ഇ. പി. രാജഗോപാൽ"],
    correctOptionIndex: 3, // Q5: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരള സർക്കാരിന്റെ പരമോന്നത കായിക ബഹുമതി ഏതാണ്?",
    options: ["വള്ളത്തോൾ അവാർഡ്", "ജി. വി. രാജ അവാർഡ്", "ഇന്ദിരാഗാന്ധി ഗോൾഡ് കപ്പ്", "സന്തോഷ് ട്രോഫി"],
    correctOptionIndex: 1, // Q6: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "പതിനാറാം കേരള നിയമസഭ തിരഞ്ഞെടുപ്പ് നടന്നതെന്ന്?",
    options: ["2026 ഏപ്രിൽ 8", "2026 ഏപ്രിൽ 9", "2026 ഏപ്രിൽ 10", "2026 ഏപ്രിൽ 11"],
    correctOptionIndex: 1, // Q7: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "രണ്ടാം ബുദ്ധൻ എന്ന വിശേഷണമുള്ള സാമൂഹ്യപരിഷ്കർത്താവ്:",
    options: ["അയ്യങ്കാളി", "ചട്ടമ്പിസ്വാമികൾ", "നടരാജഗുരു", "ശ്രീനാരായണഗുരു"],
    correctOptionIndex: 3, // Q8: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'പ്രാചീന മലയാളം' ആരുടെ രചനയാണ്?",
    options: ["ചട്ടമ്പിസ്വാമികൾ", "സ്വാമി വിവേകാനന്ദൻ", "പണ്ഡിറ്റ് കെ. പി. കറുപ്പൻ", "മലയാറ്റൂർ രാമകൃഷ്ണൻ"],
    correctOptionIndex: 0, // Q9: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "രാഷ്ട്രപതി ദ്രൗപതി മുർമു ഏതു സംസ്ഥാനത്തു നിന്നുള്ള വ്യക്തിയാണ്?",
    options: ["മണിപ്പൂർ", "മേഘാലയ", "മിസോറാം", "ഒഡിഷ"],
    correctOptionIndex: 3, // Q10: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'മൊളാസിസ് തടം' എന്ന് അറിയപ്പെടുന്ന ഇന്ത്യയിലെ സംസ്ഥാനം:",
    options: ["മണിപ്പൂർ", "മിസോറാം", "മേഘാലയ", "നാഗാലാന്റ്"],
    correctOptionIndex: 1, // Q11: B
  },
  // Q12 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിലെ വാതോർജ്ജ നിലയം:",
    options: ["ലംബ", "മണികരൺ", "കാകര പാർ", "ഓഖ്‌ല"],
    correctOptionIndex: 0, // Q13: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹിമാലയത്തിലെ ലവണജല തടാകം:",
    options: ["ദാൽ", "ലോണാർ", "വൂളാർ", "രാകാസ്"],
    correctOptionIndex: 3, // Q14: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രാചീനകാലത്ത് ബംഗാളിലെ സോനാർ താഴ്വരയെയും സിന്ധുതാഴ്വരയെയും ബന്ധിപ്പിച്ചിരുന്ന പാത:",
    options: ["ഷാഹി പാത", "മുഗൾ പാത", "ജഹാനാരാ പാത", "ശൂർകി പാത"],
    correctOptionIndex: 0, // Q15: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "എണ്ണപ്പാടം അടിസ്ഥാനമാക്കിയുള്ള ഇന്ത്യയിലെ എണ്ണ ശുദ്ധീകരണശാല:",
    options: ["മതുര", "ദിഗ്ബോയ്", "ബറൊണി", "പാണിപത്"],
    correctOptionIndex: 1, // Q16: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഝലം നദി വക്രവലയങ്ങൾ രൂപപ്പെടുത്തുന്നതിന് കാരണമായി ഭവിച്ച തടാകം ഏതാണ്?",
    options: ["വൂളാർ", "താർസാർ", "ദാൽ", "മാർസാർ"],
    correctOptionIndex: 0, // Q17: A (revised in Final Key!)
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'സമാധാനത്തിന്റെ പാലം' എന്നറിയപ്പെടുന്നത്:",
    options: ["രാം സേതു", "അടൽ സേതു", "സുദർശൻ സേതു", "അമാൻ സേതു"],
    correctOptionIndex: 3, // Q18: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പഞ്ചപ്രയാഗ് സ്ഥിതി ചെയ്യുന്നത്:",
    options: ["കാശ്മീർ ഹിമാലയം", "ഉത്തരാഖണ്ഡ് ഹിമാലയം", "ഡാർജിലിങ് ഹിമാലയം", "അരുണാചൽ ഹിമാലയം"],
    correctOptionIndex: 1, // Q19: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ യുറേനിയം നിക്ഷേപം കാണപ്പെടുന്നത്:",
    options: ["ഗോണ്ട്വാന ശിലകൾ", "ടെർഷ്യറി ശിലകൾ", "ധാർവാർ ശിലകൾ", "ലാറ്ററൈറ്റ് ശിലകൾ"],
    correctOptionIndex: 2, // Q20: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏത് സത്യാഗ്രഹത്തിന്റെ പ്രചാരണ സമയത്താണ് നേതാവ് എന്നർത്ഥമുള്ള സർദാർ എന്ന വിളിപ്പേര് വല്ലഭായ്പട്ടേലിന് ലഭിച്ചത്?",
    options: ["ദണ്ഡി സത്യാഗ്രഹം", "ഖേദ സത്യാഗ്രഹം", "ബർദോളി സത്യാഗ്രഹം", "ചമ്പാരൻ സത്യാഗ്രഹം"],
    correctOptionIndex: 2, // Q21: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ചപ്പാത്തി പ്രസ്ഥാനം സ്വാതന്ത്ര്യസമരത്തിലെ ഏത് സംഭവവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?",
    options: ["ക്വിറ്റ് ഇന്ത്യാസമരം", "ഒന്നാം സ്വാതന്ത്ര്യ സമരം", "ഗുരുവായൂർ സത്യാഗ്രഹം", "മലബാർ കലാപം"],
    correctOptionIndex: 1, // Q22: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഡോ. കെ. എൻ. രാജുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന/കൾ ഏത്?\ni. പ്ലാനിങ് കമ്മീഷൻ ചെയർമാൻ.  ii. റിസർവ് ബാങ്ക് ഗവർണർ.  iii. സെന്റർ ഫോർ ഡെവലപ്മെന്റ് സ്റ്റഡീസ് സ്ഥാപകൻ.  iv. 'ഓർഗനൈസേഷണൽ ഇഷ്യൂസ് ഇൻ ഇന്ത്യൻ അഗ്രികൾച്ചർ' രചിച്ചു.",
    options: ["i, iii", "ii, iv", "iii, iv", "i, ii"],
    correctOptionIndex: 3, // Q23: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ക്വിറ്റ് ഇന്ത്യാ സമരനായിക എന്നറിയപ്പെട്ടതാര്?",
    options: ["താരാറാണി ശ്രീവാസ്തവ", "അരുണാ ആസഫലി", "മാതംഗി ഹസ്ര", "സരോജിനി നായിഡു"],
    correctOptionIndex: 1, // Q24: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ബോംബെ പ്ലാനുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന/കൾ ഏത്?\ni. വ്യവസായികളും സംരംഭകരും ആസൂത്രണത്തിനെതിരായിരുന്നു.  ii. വ്യാവസായികവും സാമ്പത്തികവുമായ നിക്ഷേപങ്ങളിൽ രാഷ്ട്രം മുൻകൈ എടുക്കണമെന്ന ആവശ്യമുന്നയിച്ചു.  iii. ആഗോളമൂലധന നിക്ഷേപത്തിനായി വാദിച്ചു.  iv. ആസൂത്രിത സമ്പദ്വ്യവസ്ഥക്കുള്ള നിർദ്ദേശങ്ങൾ തയ്യാറാക്കി.",
    options: ["ii, iv", "i, iii", "iii, iv", "i, ii"],
    correctOptionIndex: 1, // Q25: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ് രൂപീകരിച്ച ഐ. എൻ. എ. സംരക്ഷണ സമിതിയിൽ അംഗമല്ലാതിരുന്നതാര്?",
    options: ["ആസഫ് അലി", "ക്യാപ്റ്റൻ ലക്ഷ്മി", "തേജ് ബഹാദൂർ സപ്രു", "നെഹ്റു"],
    correctOptionIndex: 1, // Q26: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സ്വതന്ത്ര ഭാരതത്തിലെ ആദ്യ മന്ത്രിസഭയിൽ വാർത്താവിനിമയ വകുപ്പ് മന്ത്രി ആരായിരുന്നു?",
    options: ["രാജ്കുമാരി അമൃത് കൗർ", "മൗലാനാ അബ്ദുൾകലാം ആസാദ്", "റാഫി അഹമ്മദ് കിദ്വായി", "ജഗ്ജീവൻ റാം"],
    correctOptionIndex: 2, // Q27: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഭാഷാടിസ്ഥാനത്തിൽ സംസ്ഥാനങ്ങൾ രൂപീകരിക്കുന്നതിനെ ഇന്ത്യയുടെ കേന്ദ്ര നേതൃത്വം ആദ്യം അംഗീകരിക്കാത്തതിന് കാരണമെന്ത്?\ni. ജനാധിപത്യം സംരക്ഷിക്കാൻ.  ii. വിഘടനവാദ ഭീഷണി ഇല്ലാതാക്കാൻ.  iii. രാജ്യത്തിന്റെ ഐക്യം കാത്തുസൂക്ഷിക്കാൻ.  iv. ആഭ്യന്തര സ്വയംഭരണം ഉറപ്പാക്കാൻ.",
    options: ["i, iv", "i, ii", "iii, iv", "ii, iii"],
    correctOptionIndex: 3, // Q28: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "1939-ൽ നടന്ന അഖിലേന്ത്യാ നാട്ടുരാജ്യപ്രജാ സമ്മേളനവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന/കൾ ഏത്?\ni. ഇന്ത്യയുടെ ഐക്യമെന്ന സങ്കല്പത്തിന് കരുത്തേകി.  ii. പൗരാവകാശങ്ങൾ നാട്ടുരാജ്യങ്ങളിലെ പ്രജകൾക്ക് നൽകണമെന്ന് വാദിച്ചു.  iii. നാട്ടുരാജ്യങ്ങളുടെ സ്വാതന്ത്ര്യത്തിനുവേണ്ടി വാദിച്ചു.  iv. നാട്ടുരാജാക്കന്മാരുടെ കൂട്ടായ്മ നിലവിൽ വന്നു.",
    options: ["i, ii", "i, iv", "iii, iv", "i, iii"],
    correctOptionIndex: 0, // Q29: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവരിൽ കേന്ദ്രീകൃത ആസൂത്രണത്തിന്റെ വിമർശകനായിരുന്ന വ്യക്തിയാര്?",
    options: ["ജവഹർലാൽ നെഹ്റു", "കെ. എൻ. രാജ്", "എം. വിശ്വേശ്വരയ്യ", "സി. രാജഗോപാലാചാരി"],
    correctOptionIndex: 3, // Q30: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'ചൂഷണത്തിൽ നിന്നും മോചനം നേടാനുള്ള അവകാശങ്ങൾ' – ഇതുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന:\ni. ഇന്ത്യയിലെ ന്യൂനപക്ഷങ്ങളുടെ താല്പര്യം സംരക്ഷിക്കുന്നു.  ii. സ്ത്രീകൾക്കും കുട്ടികൾക്കും പ്രത്യേകം സംരക്ഷണം ഉറപ്പാക്കുന്നു.  iii. മൗലികാവകാശങ്ങൾ സ്ഥാപിച്ചു കിട്ടുന്നു.  iv. അടിമത്തം, തക്കതായ പ്രതിഫലം നൽകാതെ നിർബന്ധിച്ച് ജോലി ചെയ്യിക്കൽ എന്നിവ നിരോധിക്കപ്പെട്ടിരിക്കുന്നു.",
    options: ["i, ii", "ii, iii", "i, iii, iv", "ii, iv"],
    correctOptionIndex: 3, // Q31: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയുടെ ഭരണഘടനപ്രകാരം ഓരോ ഇന്ത്യൻ പൗരന്റെയും മൗലിക കർത്തവ്യങ്ങളിൽ ഉൾപ്പെടുന്നവ:\ni. ഭാരതത്തിന്റെ പരമാധികാരവും ഐക്യവും അഖണ്ഡതയും സംരക്ഷിക്കുക.  ii. സംസ്കാര സമന്വയത്തിന്റെ സമ്പന്നമായ പാരമ്പര്യത്തെ വിലമതിക്കുക.  iii. ശാസ്ത്രീയമായ കാഴ്ചപ്പാടും മാനവികതയും വികസിപ്പിക്കുക.  iv. പൊതുസ്വത്ത് സംരക്ഷിക്കുകയും അക്രമം ഉപേക്ഷിക്കുകയും ചെയ്യുക.",
    options: ["i, ii", "i, iii", "ii, iv", "i, ii, iii, iv"],
    correctOptionIndex: 3, // Q32: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഭരണഘടനയുടെ ഭാഗം IVA പ്രതിപാദിക്കുന്നത് എന്തിനെക്കുറിച്ചാണ്?\ni. മൗലികാവകാശങ്ങൾ  ii. നിർദ്ദേശകതത്വങ്ങൾ  iii. മൗലിക കർത്തവ്യങ്ങൾ  iv. റിട്ടുകൾ",
    options: ["i, ii", "iii", "ii", "ii, iv"],
    correctOptionIndex: 1, // Q33: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: '“വാദിക്കാനും ജയിക്കാനുമല്ല അറിയാനും അറിയിക്കാനുമാണ്” എന്ന പ്രഖ്യാപനത്തോടെ ശ്രീനാരായണഗുരു സർവ്വമത സമ്മേളനം വിളിച്ചു ചേർത്തത് എവിടെ വച്ചാണ്?',
    options: ["വർക്കല", "അരുവിപ്പുറം", "ആലുവ", "വൈക്കം"],
    correctOptionIndex: 2, // Q34: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ആത്മവിദ്യാസംഘം സ്ഥാപിച്ചത് ആര്?",
    options: ["വൈകുണ്ഠസ്വാമികൾ", "വി. ടി. ഭട്ടതിരിപ്പാട്", "പണ്ഡിറ്റ് കെ. പി. കറുപ്പൻ", "വാഗ്ഭടാനന്ദൻ"],
    correctOptionIndex: 3, // Q35: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "അന്തർദേശീയ തലത്തിൽ പ്രശസ്തിനേടിയ മനുഷ്യാവകാശ സംഘടനകളിൽ ഉൾപ്പെടാത്തത് ഏത്?\ni. ആംനസ്റ്റി ഇന്റർനാഷണൽ  ii. ഹ്യൂമൻ റൈറ്റ്സ് വാച്ച്  iii. സിറ്റിസൺ ഫോർ ഡെമോക്രസി  iv. ഗ്ലോബൽ വാച്ച്",
    options: ["iii", "ii, iii", "i", "i, iv"],
    correctOptionIndex: 0, // Q36: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വിവരാവകാശകമ്മീഷനുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന ഏത്?\ni. രാജസ്ഥാനിലെ മസ്ദൂർ കിസാൻ ശക്തി സംഘാതൻ ആണ് വിവരാവകാശ നിയമത്തിലേക്ക് നയിച്ചത്.  ii. പൊതുസ്ഥാപനങ്ങളുടെ കൈവശമുള്ള വിവരങ്ങൾ പൗരന്മാർക്ക് ലഭ്യമാക്കുന്നു.  iii. കോടതി പരിഗണനയിലുള്ള വിവരങ്ങൾ എന്നിവ വെളിപ്പെടുത്തുന്നു.  iv. ഉദ്യോഗസ്ഥൻ തെറ്റായ വിവരം നൽകിയാൽ ദിവസം 150 രൂപ വീതം പിഴ ശിക്ഷ ചുമത്താവുന്നതാണ്.",
    options: ["i, iii", "ii, iii", "iii, iv", "i, ii, iii, iv"],
    correctOptionIndex: 2, // Q37: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മനുഷ്യാവകാശകമ്മീഷന്റെ അധികാരങ്ങളിൽ ഉൾപ്പെടുന്നത് ഏതെല്ലാം?\ni. തടവറകളിലെ അതിക്രമം തടയൽ.  ii. വനിതകളുടെയും കുട്ടികളുടെയും അവകാശ സംരക്ഷണം.  iii. ഭരണനിർവ്വഹണരംഗത്തെ പരിഷ്കരണങ്ങൾ.  iv. പട്ടികജാതി, പട്ടികവർഗ്ഗ വിഭാഗങ്ങളുടെ മനുഷ്യാവകാശ നിഷേധങ്ങൾ ഇല്ലാതാക്കൽ.",
    options: ["i, ii, iv", "iii, iv", "i, iii", "i, ii, iii, iv"],
    correctOptionIndex: 3, // Q38: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഭരണഘടനാനിർമ്മാണസഭ ഔദ്യോഗികമായി ഇന്ത്യയുടെ ദേശീയ പതാക അംഗീകരിച്ച ദിവസം ഏത്?",
    options: ["1947 ആഗസ്റ്റ് 15", "1950 ജനുവരി 26", "1947 ജൂലൈ 22", "1949 നവംബർ 26"],
    correctOptionIndex: 2, // Q39: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "സംസ്ഥാന മുഖ്യ വിവരാവകാശ കമ്മീഷണർ (2026):",
    options: ["വി. ഹരി നായർ", "സിബി മാത്യൂസ്", "വിൻസൻ എം. പോൾ", "വിശ്വാസ് മേത്ത"],
    correctOptionIndex: 0, // Q40: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളത്തിലെ ആദ്യത്തെ ഇക്കോ-ടൂറിസ്റ്റ് കേന്ദ്രം:",
    options: ["പൊൻമുടി", "തെന്മല", "ആനമുടി", "അടവി"],
    correctOptionIndex: 1, // Q41: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "തട്ടേക്കാട് പക്ഷിസങ്കേതം ഇതിൽ എവിടെയാണ്?",
    options: ["ഇടുക്കി", "എറണാകുളം", "കൊല്ലം", "ആലപ്പുഴ"],
    correctOptionIndex: 1, // Q42: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളത്തിലെ ഏറ്റവും നീളം കൂടിയ നദി:",
    options: ["ഭാരതപ്പുഴ", "പെരിയാർ", "പമ്പ", "ചാലിയാർ"],
    correctOptionIndex: 1, // Q43: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "അഞ്ചുവണ്ണം എന്നാൽ എന്ത്?",
    options: ["പെരുമാറ്റച്ചട്ടം", "നഗരങ്ങൾ", "വാണിജ്യസംഘം", "സ്വരൂപങ്ങൾ"],
    correctOptionIndex: 2, // Q44: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മലയാള സിനിമയുടെ പിതാവ് എന്ന് വിശേഷിപ്പിക്കുന്നത് ഇവരിൽ ആരെ?",
    options: ["അരവിന്ദൻ", "രാമു കാര്യാട്ട്", "കുഞ്ചാക്കോ", "ജെ. സി. ഡാനിയേൽ"],
    correctOptionIndex: 3, // Q45: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളത്തിന്റെ ഔദ്യോഗിക പുഷ്പം:",
    options: ["കണിക്കൊന്ന", "താമര", "ചെമ്പരത്തി", "അരളി"],
    correctOptionIndex: 0, // Q46: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രാചീന തുറമുഖമായ മുസിരിസ്സ് ഇതിൽ ഏത് സ്ഥലമാണ്?",
    options: ["പൊന്നാനി", "കൊടുങ്ങല്ലൂർ", "കൊല്ലം", "വർക്കല"],
    correctOptionIndex: 1, // Q47: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "തമിഴ്നാടിനെ കേരളവുമായി ബന്ധിപ്പിക്കുന്ന ചുരം:",
    options: ["താമരശ്ശേരി", "കുമളി", "പാലക്കാട്", "പേരമ്പാടി"],
    correctOptionIndex: 2, // Q48: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "അസ്സാമിൽ നടന്ന 79-ാം സന്തോഷ് ട്രോഫി കിരീടം നേടിയത്:",
    options: ["കേരളം", "സർവീസസ്", "ബംഗാൾ", "പഞ്ചാബ്"],
    correctOptionIndex: 1, // Q49: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളത്തിലെ ആദ്യ ജലവൈദ്യുത പദ്ധതി:",
    options: ["ഇടുക്കി", "ഇടമലയാർ", "പള്ളിവാസൽ", "പേപ്പാറ"],
    correctOptionIndex: 2, // Q50: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സാധുജന പരിപാലന സംഘത്തിന്റെ സ്ഥാപകൻ ആര്?",
    options: ["വൈകുണ്ഠ സ്വാമികൾ", "ടി. കെ. മാധവൻ", "അയ്യങ്കാളി", "കെ. കേളപ്പൻ"],
    correctOptionIndex: 2, // Q51: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: '“ആഴമേറും നിൻ മഹസ്സാ-മാഴിയിൽ ഞങ്ങളാകവേ ആഴണം വാഴണം നിത്യം വാഴണം വാഴണം സുഖം” – ഇത് ഏതിലെ വരികളാണ്?',
    options: ["ആത്മോപദേശ ശതകം", "ദൈവദശകം", "ദർശന മാല", "ശിവ ശതകം"],
    correctOptionIndex: 1, // Q52: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ ജോഡി ഏത്?",
    options: [
      "വി. ടി. ഭട്ടതിരിപ്പാട് – പ്രത്യക്ഷരക്ഷാ ദൈവസഭ",
      "കുമാര ഗുരുദേവൻ – അരയസമാജം",
      "ചട്ടമ്പിസ്വാമികൾ – വേദാധികാരനിരൂപണം",
      "പണ്ഡിറ്റ് കെ. പി. കറുപ്പൻ – അടുക്കളയിൽ നിന്ന് അരങ്ങത്തേക്ക്",
    ],
    correctOptionIndex: 2, // Q53: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സാമൂഹ്യ പരിഷ്കർത്താവായ ശ്രീനാരായണഗുരുവിനെ കുറിച്ചുള്ള തെറ്റായ പ്രസ്താവനകൾ:\ni. 1888 അരുവിപ്പുറത്ത് ശിവ പ്രതിഷ്ഠ നടത്തി.  ii. ശ്രീനാരായണഗുരുവിന്റെ പ്രസിദ്ധീകരണങ്ങൾ പ്രാചീന മലയാളം, ആദി ഭാഷ.  iii. ഒരു ജാതി, ഒരു മതം, ഒരു ദൈവം മനുഷ്യന് എന്ന പ്രസിദ്ധ വാക്യം ഉയർത്തി.  iv. സമത്വ സമാജത്തിന്റെ സ്ഥാപകൻ ശ്രീനാരായണഗുരുവാണ്.",
    options: ["i, iii", "ii, iii", "i, ii", "ii, iv"],
    correctOptionIndex: 3, // Q54: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ബ്രിട്ടീഷുകാർക്കെതിരെ കേരളത്തിൽ നടന്ന ആദ്യത്തെ സംഘടിത ജനകീയ ചെറുത്തുനിൽപ്പ് കലാപം ഏത്?",
    options: ["അഞ്ചുതെങ്ങ് കലാപം", "കുറിച്യ കലാപം", "ആറ്റിങ്ങൽ കലാപം", "മാപ്പിള കലാപം"],
    correctOptionIndex: 2, // Q55: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കുളച്ചൽ യുദ്ധത്തിനുശേഷം തിരുവിതാംകൂർ സൈന്യത്തിന്റെ വലിയ കപ്പിത്താനായി മാറിയത് ആര്?",
    options: ["ഡിലനോയ്", "പഴശ്ശിരാജ", "വേലുത്തമ്പി", "പാലിയത്തച്ചൻ"],
    correctOptionIndex: 0, // Q56: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിലെ പല ഭാഗങ്ങളിൽ നടന്ന ഗോത്രവർഗ്ഗ കലാപങ്ങളിൽ പെടാത്തത്:",
    options: ["പഹാരിയ കലാപം", "മാപ്പിള കലാപം", "സന്താൾ കലാപം", "കോൾ കലാപം"],
    correctOptionIndex: 1, // Q57: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പഴശ്ശി കലാപത്തിന്റെ പ്രധാന കാരണങ്ങളിൽ പെടുന്ന പ്രസ്താവന ഏത്?\ni. ബ്രിട്ടീഷുകാരുടെ തെറ്റായ നികുതി നയം.  ii. ബ്രിട്ടീഷുകാരുടെ പണമായുള്ള നികുതി പിരിവ്.  iii. വയനാട് കയ്യടക്കാനുള്ള ബ്രിട്ടീഷുകാരുടെ നീക്കം.  iv. ബ്രിട്ടീഷുകാർ പഴശ്ശി രാജാവിന് കോട്ടയം പ്രദേശം പാട്ടത്തിന് നൽകിയത്.",
    options: ["i, iii", "i, iv", "ii, iv", "iii, iv"],
    correctOptionIndex: 0, // Q58: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ പരസ്പര ബന്ധമില്ലാത്തത്:\ni. മാവിലത്തോട് – വേലുത്തമ്പി ദളവ  ii. മണ്ണടി – പഴശ്ശിരാജ  iii. ക്വിറ്റ്ഇന്ത്യ – കീഴരിയൂർ ബോംബ് കേസ്  iv. മാപ്പിള ലഹള – കാർഷിക മുന്നേറ്റം",
    options: ["i, iii", "iii, iv", "ii, iv", "i, ii"],
    correctOptionIndex: 3, // Q59: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെക്കൊടുത്തിരിക്കുന്ന സംഭവങ്ങളുടെ ശരിയായ കാലഗണന ക്രമം:\ni. മൊറാഴ സമരം  ii. കുണ്ടറ വിളംബരം  iii. പൂക്കോട്ടൂർ കലാപം  iv. കുറിച്യ കലാപം",
    options: ["i, ii, iv, iii", "ii, iv, iii, i", "iv, ii, i, iii", "iii, iv, i, ii"],
    correctOptionIndex: 1, // Q60: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: '“കണ്ടൽക്കാടുകൾക്കിടയിൽ എന്റെ ജീവിതം” ആരുടെ ആത്മകഥയാണ്?',
    options: ["മുരുകേശൻ ടി. പി.", "കല്ലേൻ പൊക്കുടൻ", "ഡോ. സി. രാധാകൃഷ്ണൻ", "ആനന്ദൻ പൈതലൻ"],
    correctOptionIndex: 1, // Q61: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മനുഷ്യ ശരീരത്തിൽ ഏതു ഹോർമോണിന്റെ ഏറ്റക്കുറച്ചിലുകളാണ് ദൈനംദിന ഉറക്കത്തെയും ഉണരലിനെയും സ്വാധീനിക്കുന്നത്?",
    options: ["കോർട്ടിസോൾ", "പാരാതെർമോൺ", "മെലാടോണിൻ", "എപ്പിനെഫ്രിൻ"],
    correctOptionIndex: 2, // Q62: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: '"DOTS" ഏത് രോഗത്തിന്റെ ചികിത്സാ രീതിയാണ്?',
    options: ["എലിപ്പനി", "AIDS", "ക്ഷയം", "കോളറ"],
    correctOptionIndex: 2, // Q63: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "രോഗങ്ങളെ പറ്റി പഠിക്കാൻ ലാബിൽ വളർത്തുന്ന ചെറുതും ത്രിമാന രൂപത്തിലുള്ള ടിഷ്യൂ മാതൃകകളാണ്:",
    options: ["മൈക്രോ ഓർഗൻ", "വിത്തു കോശം", "സ്ഫിറോയിഡ്", "ഓർഗനോയിഡ്"],
    correctOptionIndex: 3, // Q64: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മലിനമായ മണ്ണ്, ജലം, വായു തുടങ്ങിയ ചുറ്റുപാടുകളിൽ നിന്ന് മാലിന്യങ്ങൾ നീക്കം ചെയ്യാൻ സൂക്ഷ്മണുക്കളെയും സസ്യങ്ങളെയും ഉപയോഗിക്കുന്ന സാങ്കേതിക വിദ്യ ഏതാണ്?",
    options: ["ബയോ ടെക്നോളജി", "ബയോ വെന്റിംഗ്", "ബയോ സ്പാർജിംഗ്", "ബയോ റെമഡിയേഷൻ"],
    correctOptionIndex: 3, // Q65: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: '"ഭാഗ്യലക്ഷ്മി" ഏത് സസ്യത്തിന്റെ സങ്കരയിനമാണ്?',
    options: ["വെണ്ട", "പയർ", "നെല്ല്", "തെങ്ങ്"],
    correctOptionIndex: 1, // Q66: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വായു മലിനീകരണം അളക്കുന്നതിനും അന്തരീക്ഷത്തിലെ സൾഫർ ഡയോക്സൈഡിന്റെ സാന്നിധ്യം തിരിച്ചറിയുന്നതിനും സഹായിക്കുന്ന പ്രകൃതി ദത്ത സൂചകങ്ങൾ ഏതാണ്?",
    options: ["ലൈക്കനുകൾ", "ആൽഗകൾ", "ഫേണുകൾ", "പൂപ്പലുകൾ"],
    correctOptionIndex: 0, // Q67: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രസ്താവന (A) : മികച്ചയിനം വിത്തുകൾ ഉല്പാദിപ്പിക്കുന്നതിനായി ശാസ്ത്രജ്ഞരും കർഷകരും കൃത്രിമ പരാഗണം നടത്താറുണ്ട്.\nകാരണം (R) : ആൺപൂവിലെ പരാഗ രേണുക്കൾ അനുയോജ്യമായ പെൺപൂവിന്റെ തന്തുകത്തിൽ (Filament) വീഴുമ്പോഴാണ് മികച്ച ഫലങ്ങൾ ഉണ്ടാകുന്നത്.",
    options: [
      "A യും R ഉം ശരിയാണ്, R എന്നത് A യുടെ ശരിയായ വിശദീകരണമാണ്",
      "A യും R ഉം ശരിയാണ്, എന്നാൽ R എന്നത് A യുടെ ശരിയായ വിശദീകരണമല്ല",
      "A ശരിയാണ്, R തെറ്റാണ്",
      "A യും R ഉം തെറ്റാണ്",
    ],
    correctOptionIndex: 2, // Q68: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ശരിയായ ഉത്തരം തിരഞ്ഞെടുക്കുക:\na. കട്ടി കൂടിയ ഭിത്തിയും ഉയർന്ന മർദ്ദത്തിൽ ഹൃദയത്തിൽ നിന്നും രക്തം വഹിക്കുന്ന രക്തക്കുഴലുകളുമാണ് ധമനികൾ.  b. ഒറ്റ നിര കോശങ്ങൾ മാത്രമുള്ളതും കുറഞ്ഞ മർദ്ദത്തിൽ രക്തം ഒഴുകുന്നതുമായ കുഴലുകളാണ് സിരകൾ.  c. വാൽവുകൾ കാണപ്പെടുന്നതും ഹൃദയത്തിലേക്ക് രക്തം വഹിക്കുന്നതുമായ കുഴലുകളാണ് ലോമികകൾ.  d. അവയവങ്ങളിൽ നിന്ന് അവയവങ്ങളിലേക്ക് രക്തത്തെ വഹിക്കുന്ന രക്തക്കുഴലുകളാണ് പോർട്ടൽ സിരകൾ.",
    options: ["a യും b യും ശരിയാണ്", "b യും c യും ശരിയാണ്", "c യും d യും ശരിയാണ്", "a യും d യും ശരിയാണ്"],
    correctOptionIndex: 3, // Q69: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മനുഷ്യ ശരീരത്തിൽ കാത്സ്യം ആഗിരണം ചെയ്യുന്നതിന് സഹായിക്കുന്ന വിറ്റാമിൻ ഏതാണ്?",
    options: ["വിറ്റാമിൻ B12", "വിറ്റാമിൻ D", "വിറ്റാമിൻ E", "വിറ്റാമിൻ B2"],
    correctOptionIndex: 1, // Q70: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പവറിന്റെ SI യൂണിറ്റ് വാട്ട് (Watt) ആണ്. ഒരു കുതിരശക്തി (HP) = ______ വാട്ട് ആണ്.",
    options: ["546", "746", "946", "476"],
    correctOptionIndex: 1, // Q71: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ആൽക്കലൈൻ എർത്ത് ലോഹങ്ങളിൽ അറ്റോമിക മാസ്സ് ഏറ്റവും കൂടുതലുള്ള മൂലകം:",
    options: ["ബേരിയം (Ba)", "റേഡിയം (Ra)", "ബെറിലിയം (Be)", "കാൽസ്യം (Ca)"],
    correctOptionIndex: 1, // Q72: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉൽക്കൃഷ്ട വാതകങ്ങൾ അല്ലാത്ത മൂലകം:",
    options: ["ക്രിപ്റ്റോൺ", "ആർഗൺ", "സിലിക്കൺ", "നിയോൺ"],
    correctOptionIndex: 2, // Q73: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കലാമിൻ ഏതു ലോഹത്തിന്റെ അയിര് ആണ്?",
    options: ["അലുമിനിയം", "കോപ്പർ", "സിങ്ക്", "ഇരുമ്പ്"],
    correctOptionIndex: 2, // Q74: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ഏത് ആവൃത്തിയിലുള്ള ശബ്ദമാണ് മനുഷ്യന് കേൾക്കാൻ സാധിക്കുന്നത്?",
    options: ["5 Hz", "2000 Hz", "200 kHz", "2000 kHz"],
    correctOptionIndex: 1, // Q75: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "¹²C, ¹³C, ¹⁴C എന്നിവ കാർബണിന്റെ പ്രകൃതിദത്ത ഐസോടോപ്പുകളാണ്. ഇതിൽ സ്ഥിരതയുള്ളതും ലഭ്യത കൂടിയതുമായ കാർബൺ ഐസോടോപ്പ് ഏതാണ്?",
    options: ["¹²C", "¹³C", "¹⁴C", "എല്ലാ കാർബൺ ഐസോടോപ്പും ഒരു പോലെ"],
    correctOptionIndex: 0, // Q76: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വസ്തുക്കൾക്ക് സ്ഥാനം മൂലമോ കോൺഫിഗറേഷൻ മൂലമോ ലഭിക്കുന്ന ഊർജ്ജമാണ്:",
    options: ["സ്ഥിതികോർജ്ജം", "ഗതികോർജ്ജം", "വൈദ്യുതോർജ്ജം", "താപോർജ്ജം"],
    correctOptionIndex: 0, // Q77: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ജലത്തിന്റെ സാന്ദ്രത ഏറ്റവും അധികം ആകുന്ന താപനില:",
    options: ["100°C", "50°C", "4°C", "1°C"],
    correctOptionIndex: 2, // Q78: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇവയിൽ ഏതാണ് പ്രകൃതിദത്ത പോളിമെർ?",
    options: ["പോളിഥീൻ", "സെല്ലുലോസ്", "നൈലോൺ", "ബേക്കലൈറ്റ്"],
    correctOptionIndex: 1, // Q79: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഖര വസ്തുക്കൾ ചൂടാക്കുമ്പോൾ അവ നേരിട്ട് വാതകമായി മാറുന്ന പ്രക്രിയയാണ്:",
    options: ["ഉത്പതനം", "ദ്രവീകരണം", "ബാഷ്പീകരണം", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 0, // Q80: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "8, 12, 16 എന്നീ സംഖ്യകൾ കൊണ്ട് ഹരിച്ചാൽ 3 ശിഷ്ടം വരുന്ന ഏറ്റവും ചെറിയ സംഖ്യ ഏത്?",
    options: ["48", "51", "40", "50"],
    correctOptionIndex: 1, // Q81: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "2½ + 3¼ − 4⅕ =",
    options: ["1 11/20", "2 11/20", "1 19/20", "2 19/20"],
    correctOptionIndex: 0, // Q82: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "2√2 + 3√2 − √8 =",
    options: ["2√2", "3√2", "4√2", "√2"],
    correctOptionIndex: 1, // Q83: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ക്ലാസിലെ 25 കുട്ടികളുടെ ശരാശരി വയസ്സ് 13. ടീച്ചറുടെ വയസ്സുകൂടി ചേർത്തപ്പോൾ ശരാശരി 14 വയസ്സ് ആയി. എങ്കിൽ ടീച്ചറുടെ വയസ്സ് എത്ര?",
    options: ["37", "38", "39", "40"],
    correctOptionIndex: 2, // Q84: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "അടുത്ത പദം ഏത്? 3, 7, 15, 31, ....",
    options: ["35", "60", "63", "46"],
    correctOptionIndex: 2, // Q85: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "16 + 8 ÷ 2 × 6 − 20 =",
    options: ["10", "20", "30", "40"],
    correctOptionIndex: 1, // Q86: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ക്ലോക്കിലെ സമയം 3 മണി 20 മിനിറ്റ് ആണെങ്കിൽ സൂചികൾ തമ്മിലുള്ള ഡിഗ്രിയളവ് എത്ര?",
    options: ["30°", "10°", "20°", "25°"],
    correctOptionIndex: 2, // Q87: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "5^(x−1) × 5³ × 5² = 3125 എങ്കിൽ 'x'-ന്റെ വില:",
    options: ["0", "1", "2", "3"],
    correctOptionIndex: 1, // Q88: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "60 ആളുകൾ 10 ദിവസം കൊണ്ട് തീർക്കുന്ന ജോലി 6 ദിവസം കൊണ്ട് തീർക്കാൻ എത്ര ആളുകൾ അധികം വേണ്ടിവരും?",
    options: ["10", "20", "30", "40"],
    correctOptionIndex: 3, // Q89: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു കച്ചവടക്കാരൻ 110 രൂപയ്ക്ക് വാങ്ങിയ ഒരു പുസ്തകം 132 രൂപയ്ക്ക് വിറ്റാൽ ലാഭം എത്ര ശതമാനം?",
    options: ["10%", "20%", "30%", "25%"],
    correctOptionIndex: 1, // Q90: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "1, 1, 2, 3, 5, 8, ... എന്ന ശ്രേണിയുടെ അടുത്ത പദം ഏത്?",
    options: ["12", "13", "14", "11"],
    correctOptionIndex: 1, // Q91: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "3 * 2 = 9, 4 * 3 = 13, 5 * 4 = 17, ആയാൽ 6 * 5 = ?",
    options: ["23", "19", "22", "21"],
    correctOptionIndex: 3, // Q92: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ഏതാണ് 3, 6, 11, 18, ... എന്ന ശ്രേണിയിൽ ഉൾപ്പെടാത്തത്?",
    options: ["51", "37", "66", "38"],
    correctOptionIndex: 1, // Q93: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "സുരേഷ് 7 കിലോമീറ്റർ കിഴക്കോട്ട് സഞ്ചരിച്ചു. അവിടെ നിന്ന് വലത്തോട്ടുതിരിഞ്ഞ് 4 കിലോമീറ്റർ സഞ്ചരിച്ചു. അതിനുശേഷം വലത്തോട്ടു തിരിഞ്ഞ് 7 കിലോമീറ്റർ കൂടി സഞ്ചരിച്ചു. ഇപ്പോൾ അയാൾ യാത്ര തുടങ്ങിയ സ്ഥലത്തു നിന്നും എവിടെയായിരിക്കും?",
    options: ["4 കിലോമീറ്റർ തെക്ക്", "7 കിലോമീറ്റർ പടിഞ്ഞാറ്", "4 കിലോമീറ്റർ വടക്ക്", "7 കിലോമീറ്റർ കിഴക്ക്"],
    correctOptionIndex: 0, // Q94: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "7 + 8 ÷ 4 − 2 × 3 + 1 = ?",
    options: ["34", "20", "4", "1"],
    correctOptionIndex: 2, // Q95: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "3 വർഷം മുമ്പ് മത്തായിക്ക് മകൻ ജോണിന്റെ വയസ്സിന്റെ 4 മടങ്ങ് പ്രായമുണ്ട്. 2 വർഷം കഴിയുമ്പോൾ മത്തായിയുടെ പ്രായം ജോണിന്റെ പ്രായത്തിന്റെ 3 മടങ്ങാകും. എന്നാൽ ഇപ്പോൾ മത്തായിയുടെ പ്രായം എത്ര?",
    options: ["40", "43", "30", "37"],
    correctOptionIndex: 1, // Q96: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ക്ലോക്കിൽ സമയം 4 മണിയാകുമ്പോൾ മിനിറ്റു സൂചിക്കും മണിക്കൂർ സൂചിക്കും ഇടയിലുള്ള കോൺ എത്രയായിരിക്കും?",
    options: ["150°", "90°", "120°", "240°"],
    correctOptionIndex: 2, // Q97: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "3 : 12 = x : 60 ആയാൽ x-ന്റെ വില എത്ര?",
    options: ["240", "20", "18", "15"],
    correctOptionIndex: 3, // Q98: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "+ എന്നത് × നേയും, − എന്നത് + നേയും, ÷ എന്നത് − നേയും, × എന്നത് ÷ നേയും സൂചിപ്പിച്ചാൽ 6 ÷ 3 + 2 − 8 × 4 എത്രയായിരിക്കും?",
    options: ["2", "8", "−28", "9"],
    correctOptionIndex: 0, // Q99: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "7, 10, 6, 13, 5, 16, .... എന്ന ശ്രേണിയുടെ 9-ാം പദം ഏത്?",
    options: ["2", "22", "3", "25"],
    correctOptionIndex: 2, // Q100: C
  },
];

const run = async () => {
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB:", env.mongoUri);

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
