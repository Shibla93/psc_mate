import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2024 PTA/TSR/KSD (117/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "LDC 2024 PTA/TSR/KSD (117/2024-M) — Official PYQ Mock Test (96 Qs)";

// Extracted visually from 117-24 LDC Pathanamthitta, Thrissur, Kasargode.pdf (Code A)
// with Official FINAL Answer Key (page 14).
// 4 officially deleted questions ('X' in Final Key Code A) are excluded: Q16, Q61, Q69, Q79.
// Revised Final Key answers applied: Q23 = D, Q30 = A.
const QUESTIONS = [
  {
    subjectCode: "general-knowledge",
    questionMl: "വിദ്യാപോഷിണി സഭ സ്ഥാപിച്ചത് ആര്?",
    options: ["ചട്ടമ്പിസ്വാമികൾ", "അയ്യങ്കാളി", "സഹോദരൻ അയ്യപ്പൻ", "സ്വാമി വിവേകാനന്ദൻ"],
    correctOptionIndex: 2, // Q1: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "i. നിയമലംഘന പ്രസ്ഥാനം നിസ്സഹകരണ പ്രസ്ഥാനത്തിൽ നിന്ന് വ്യത്യസ്ഥമാണ്.\nii. നിയമലംഘന പ്രസ്ഥാനത്തിൽ ഏർപ്പെട്ട ജനങ്ങൾ ബ്രിട്ടീഷുകാരോട് സഹകരിക്കാതിരിക്കുക മാത്രമല്ല അവർ കൊണ്ടുവന്ന നിയമങ്ങൾ എതിർക്കുകയും ചെയ്തു.\nശരിയായത് തെരഞ്ഞെടുക്കുക.",
    options: ["രണ്ടും ശരിയാണ്", "രണ്ടും തെറ്റാണ്", "i ശരിയാണ്, ii തെറ്റാണ്", "i തെറ്റാണ്, ii ശരിയാണ്"],
    correctOptionIndex: 0, // Q2: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ സ്ത്രീ സർവ്വകലാശാല എവിടെ സ്ഥിതി ചെയ്യുന്നു?",
    options: ["കേരളം", "കർണ്ണാടകം", "തമിഴ്നാട്", "മഹാരാഷ്ട്ര"],
    correctOptionIndex: 3, // Q3: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സ്വരാജ് പാർട്ടി സ്ഥാപിച്ചത് ആരാണ്?",
    options: [
      "സി. ആർ. ദാസും മോത്തിലാൽ നെഹ്റുവും",
      "മോത്തിലാൽ നെഹ്റുവും ജവഹർലാൽ നെഹ്റുവും",
      "ബാലഗംഗാധരതിലകും റാനഡെയും",
      "ഗാന്ധിജിയും സുഭാഷ് ചന്ദ്രബോസും",
    ],
    correctOptionIndex: 0, // Q4: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "i. ഇംഗ്ലണ്ടിലെ രാജാവായ ജയിംസ് രണ്ടാമൻ ഫ്രാൻസിലേക്ക് പലായനം ചെയ്തു.\nii. വില്യവും മേരിയും അധികാരത്തിൽ വന്നു.\nഏത് സംഭവവുമായാണ് ഇവ ബന്ധപ്പെട്ടിരിക്കുന്നത്?",
    options: ["ഗ്ലോറിയസ് റവലൂഷൻ", "പ്യൂരിറ്റൻ റവലൂഷൻ", "ഒന്നാം ലോക മഹായുദ്ധം", "രണ്ടാം ലോക മഹായുദ്ധം"],
    correctOptionIndex: 0, // Q5: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ ഐക്യരാഷ്ട്രസഭയുടെ ലക്ഷ്യമല്ലാത്തത് ഏത്?",
    options: [
      "ലോകജനതയുടെ ക്ഷേമം ഉറപ്പ് വരുത്തുക",
      "അന്താരാഷ്ട്ര സഹകരണത്തിന് വേദിയാകുക",
      "അന്താരാഷ്ട്ര സമാധാനവും സുരക്ഷയും കാത്തു സൂക്ഷിക്കുക",
      "അന്താരാഷ്ട്ര വ്യാപാരം നിയന്ത്രിക്കുക",
    ],
    correctOptionIndex: 3, // Q6: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രധാനമായും സിലിക്കേറ്റ് ധാതുക്കൾ അടങ്ങിയതും ഭൂമിയുടെ വ്യാപ്തിയുടെ 84% വരുന്നതുമായ ഭൂമിയുടെ പാളി ഏതാണ്?",
    options: ["പുറംതോട്", "മാന്റിൽ", "ആന്തര അകക്കാമ്പ്", "ബാഹ്യ അകക്കാമ്പ്"],
    correctOptionIndex: 1, // Q7: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പരുത്തികൃഷിക്ക് ഏറ്റവും അനുയോജ്യമായ മണ്ണ് ഏതാണ്?",
    options: ["കറുത്ത മണ്ണ്", "എക്കൽ മണ്ണ്", "ലാറ്ററൈറ്റ് മണ്ണ്", "ചുവന്ന മണ്ണ്"],
    correctOptionIndex: 0, // Q8: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "“ഡെക്കാൻ ട്രാപ്പ്” എന്നറിയപ്പെടുന്ന ഭൂമിശാസ്ത്രപരമായ രൂപീകരണത്തെ ഇനി പറയുന്ന ഏത് പ്രസ്താവനയാണ് ശരിയായി വിവരിക്കുന്നത്?",
    options: [
      "മെസോസോയിക് കാലഘട്ടത്തിൽ പ്രാഥമികമായി രൂപപ്പെട്ട അവശിഷ്ട പാറകൾ ചേർന്നതാണ് ഇത്.",
      "ക്രിട്ടേഷ്യസ് കാലഘട്ടത്തിന്റെ അവസാനത്തിൽ അഗ്നിപർവ്വത സ്ഫോടനങ്ങളാൽ രൂപപ്പെട്ട ഒരു വലിയ അഗ്നി പ്രവിശ്യയാണിത്.",
      "ഹിമാലയൻ ഓറോജനി സമയത്ത് രൂപകൊണ്ട മടക്കിയ പർവ്വതങ്ങൾ ഇതിൽ അടങ്ങിയിരിക്കുന്നു.",
      "തൃതീയ കാലഘട്ടത്തിലെ സമുദ്രാതിർത്തികൾ മൂലം രൂപപ്പെട്ട ഒരു തീരപ്രദേശമാണിത്.",
    ],
    correctOptionIndex: 1, // Q9: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏത് അന്തരീക്ഷ പാളിയിലാണ് ഓസോൺ പാളി കാണപ്പെടുന്നത്?",
    options: ["ട്രോപോസ്ഫിയർ", "മെസോസ്ഫിയർ", "തെർമോസ്ഫിയർ", "സ്ട്രാറ്റോസ്ഫിയർ"],
    correctOptionIndex: 3, // Q10: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കേരളത്തിൽ പ്രധാനമായും കാണപ്പെടുന്നതും വിവിധ വ്യവസായങ്ങളിൽ ഉപയോഗിക്കുന്ന ടൈറ്റാനിയം ഡയോക്സൈഡ് പിഗ്മെന്റിന്റെ ഉത്പാദനത്തെ പിന്തുണയ്ക്കുന്നതുമായ ധാതു ഏതാണ്?",
    options: ["ബോക്സൈറ്റ്", "കൽക്കരി", "ഇൽമനൈറ്റ്", "ചെമ്പ്"],
    correctOptionIndex: 2, // Q11: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "സർക്കാർ സംരംഭത്തിന് കീഴിൽ സ്വത്തുക്കളുടെ ജിയോ ടാഗിംഗ് പൂർത്തിയാക്കിയ ആദ്യത്തെ സംസ്ഥാനമെന്ന പദവി അടുത്തിടെ നേടിയ ഇന്ത്യൻ സംസ്ഥാനം ഏതാണ്?",
    options: ["കർണാടക", "മഹാരാഷ്ട്ര", "ഉത്തർപ്രദേശ്", "തെലങ്കാന"],
    correctOptionIndex: 0, // Q12: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ ഒന്നാം പഞ്ചവത്സര പദ്ധതി ആരംഭിച്ച വർഷം:",
    options: ["1947", "1949", "1950", "1951"],
    correctOptionIndex: 3, // Q13: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "നീതി ആയോഗ് സ്ഥാപിതമായ വർഷം:",
    options: ["2010", "2015", "2014", "2012"],
    correctOptionIndex: 1, // Q14: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ നടപ്പിലാക്കുന്ന പഞ്ചവത്സര പദ്ധതികളുടെ ലക്ഷ്യങ്ങൾ ഏതെല്ലാം?",
    options: [
      "സാമ്പത്തിക വളർച്ച",
      "സാമൂഹിക സമത്വവും സ്വയം പര്യാപ്തതയും",
      "ആധുനികവൽക്കരണം",
      "മുകളിൽ കൊടുത്തിരിക്കുന്നത് എല്ലാം",
    ],
    correctOptionIndex: 3, // Q15: D
  },
  // Q16 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "ഡിജിറ്റൽ സാക്ഷരതയും ഡിജിറ്റൽ അടിസ്ഥാന വികസനവും വർദ്ധിപ്പിക്കുന്നതിന് ഇന്ത്യാ ഗവൺമെന്റ് തുടങ്ങിയ പുതിയ പദ്ധതിയുടെ പേര് എന്താണ്?",
    options: ["മെയ്ക്ക് ഇൻ ഇന്ത്യ", "ഡിജിറ്റൽ ഇന്ത്യ", "സ്റ്റാർട്ട് അപ്പ്", "ലിറ്റിൽ കൈറ്റ്സ്"],
    correctOptionIndex: 1, // Q17: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ ഹരിതവിപ്ലവത്തിന്റെ ശില്പി എന്ന് അറിയപ്പെടുന്നത് ആരാണ്?",
    options: ["ഡോ. M. S. സ്വാമിനാഥൻ", "സുന്ദർലാൽ ബഹുഗുണ", "വർഗ്ഗീസ് കുര്യൻ", "ജാനകി അമ്മാൾ"],
    correctOptionIndex: 0, // Q18: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "നീതി ആയോഗിന്റെ ഇപ്പോഴത്തെ (2024) വൈസ് ചെയർപേഴ്സൺ:",
    options: ["രാജീവ് കുമാർ", "സുമൻ ബെറി", "പിയൂഷ് ഗോയൽ", "നിർമ്മല സീതാരാമൻ"],
    correctOptionIndex: 1, // Q19: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഭരണഘടനയുടെ 42-ാം ഭേദഗതിയുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\ni. സോഷ്യലിസ്റ്റ്, സെക്യുലർ എന്നീ പദങ്ങൾ കൂട്ടി ചേർത്തു.\nii. സമത്വം, സാഹോദര്യം എന്നീ പദങ്ങൾ കൂട്ടി ചേർത്തു.\niii. അഖണ്ഡത എന്ന പദം കൂട്ടിച്ചേർത്തു.",
    options: ["ii and iii മാത്രം", "i and iii മാത്രം", "i and ii മാത്രം", "മുകളിൽ പറഞ്ഞവ എല്ലാം (i, ii, iii)"],
    correctOptionIndex: 1, // Q20: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്ന വനിതകളിൽ 'ഭരണഘടനാ നിർമ്മാണസഭ'യിൽ അംഗമല്ലാത്തത് ആര്?",
    options: ["രാജകുമാരി അമൃതകൗർ", "അമ്മുക്കുട്ടി സ്വാമിനാഥൻ", "അക്കമ്മ ചെറിയാൻ", "രേണുകാ റായ്"],
    correctOptionIndex: 2, // Q21: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കൂടുതൽ അധികാരത്തോട് കൂടിയ കേന്ദ്ര ഗവൺമെന്റ് എന്ന 'ഇന്ത്യൻ ഫെഡറലിസം' ഏത് ഭരണഘടനയുടെ സ്വാധീനത്താൽ രൂപപ്പെടുത്തിയതാണ്?",
    options: ["അമേരിക്ക", "കാനഡ", "ജർമ്മനി", "സ്വിറ്റ്സർലാന്റ്"],
    correctOptionIndex: 1, // Q22: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ ഉപരാഷ്ട്രപതി (Vice President)-യുടെ തെരഞ്ഞെടുപ്പുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നതിൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\ni. രാജ്യസഭയിലെ തെരഞ്ഞെടുക്കപ്പെട്ട M. P. മാർക്കെല്ലാം വോട്ടവകാശം ലഭിക്കുന്നു.\nii. ലോകസഭയിലെ മുഴുവൻ M. P. മാർക്കും വോട്ടവകാശം ലഭിക്കുന്നു.\niii. രാജ്യസഭയിലെ മുഴുവൻ M. P. മാർക്കും വോട്ടവകാശം ലഭിക്കുന്നു.",
    options: ["i and iii മാത്രം", "ii and iii മാത്രം", "i and ii മാത്രം", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 3, // Q23: D (revised in Final Key!)
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേന്ദ്രസംസ്ഥാന അധികാര വിഭജനത്തെ കുറിച്ച് പറയുന്നതിൽ 'സംസ്ഥാന ലിസ്റ്റിൽ' പെടാത്ത വിഷയം ഏത്?",
    options: ["കൃഷി", "വനം", "വ്യാപാരം, വാണിജ്യം", "പൊതുജന ആരോഗ്യം"],
    correctOptionIndex: 1, // Q24: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "അമേരിക്കൻ പ്രസിഡന്റിനെ തെരഞ്ഞെടുക്കുന്നത് എത്ര വർഷത്തേക്കാണ്?",
    options: ["5 വർഷം", "3 വർഷം", "4 വർഷം", "2 വർഷം"],
    correctOptionIndex: 2, // Q25: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഐക്യരാഷ്ട്രസഭയുടെ സെക്രട്ടറി ജനറലായ അന്റോണിയോ ഗുട്ടറസ് ഏത് രാജ്യക്കാരനാണ്?",
    options: ["പെറു", "ഘാന", "പലാവു", "പോർച്ചുഗൽ"],
    correctOptionIndex: 3, // Q26: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കേരളസംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റിയുടെ ഘടനയെ സംബന്ധിക്കുന്ന ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ തിരഞ്ഞെടുക്കുക.\ni. അധ്യക്ഷൻ മുഖ്യമന്ത്രിയാണ്.\nii. നിലവിലെ അംഗസംഖ്യ ഒമ്പതാണ്.\niii. ഉപാധ്യക്ഷൻ റവന്യൂ ഡിപ്പാർട്ട്മെന്റ് അഡീഷണൽ ചീഫ് സെക്രട്ടറിയാണ്.",
    options: ["ii and iii മാത്രം", "i and ii മാത്രം", "i മാത്രം", "എല്ലാം ശരി"],
    correctOptionIndex: 2, // Q27: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കാലക്രമത്തിൽ എഴുതുക.\ni. കൊച്ചി കുടിയായ്മ നിയമം  ii. മലബാർ കുടിയായ്മ നിയമം  iii. പണ്ടാരപാട്ട വിളംബരം  iv. കേരള സ്റ്റേ ഓഫ് എവിക്ഷൻ പ്രൊസീഡിംഗ്സ് ആക്ട്",
    options: ["iii, i, ii, iv", "i, ii, iii, iv", "iv, i, iii, ii", "ii, iii, iv, i"],
    correctOptionIndex: 0, // Q28: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "2007-ലെ 'മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും സംരക്ഷണവും ക്ഷേമവും നിയമ'ത്തിലെ വകുപ്പുകളും അനുബന്ധ വ്യവസ്ഥകളും കണ്ടെത്തുക.\na. വകുപ്പ് 2 (ജ)  b. വകുപ്പ് 19  c. വകുപ്പ് 15  d. വകുപ്പ് 21\ni. മുതിർന്ന പൗരന്മാരുടെ ക്ഷേമത്തിനായുള്ള പ്രചരണം  ii. മുതിർന്ന പൗരൻ എന്നാൽ 60 വയസ്സ് തികഞ്ഞ ഇന്ത്യൻ പൗരൻ  iii. വാർദ്ധക്യകാല ഗൃഹങ്ങൾ സ്ഥാപിക്കൽ  iv. അപ്പലേറ്റ് ട്രൈബ്യൂണൽ രൂപീകരണം",
    options: ["a-ii, b-iii, c-i, d-iv", "a-iii, b-i, c-ii, d-iv", "a-ii, b-iii, c-iv, d-i", "a-i, b-iv, c-iii, d-ii"],
    correctOptionIndex: 2, // Q29: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "തെറ്റായ പ്രസ്താവന/പ്രസ്താവനകൾ കണ്ടെത്തുക.\ni. കേരളത്തിൽ തൊഴിലുറപ്പ് പദ്ധതി ആദ്യഘട്ടത്തിൽ നടപ്പിലാക്കിയത് ഇടുക്കി, കാസർഗോഡ് ജില്ലകളാണ്.\nii. തൊഴിലുറപ്പ് പദ്ധതി പ്രകാരമുള്ള പ്രവർത്തികൾ ഏറ്റെടുത്ത് നടപ്പിലാക്കാനുള്ള ചുമതല ഗ്രാമപഞ്ചായത്തുകൾക്കാണ്.\niii. തൊഴിലുറപ്പ് പദ്ധതിയുടെ മാതൃകയിൽ കേരളത്തിലെ നഗരസഭകളിലും കോർപ്പറേഷനുകളിലും നടപ്പിലാക്കിയ പദ്ധതിയാണ് അയ്യങ്കാളി ദേശീയ നഗര തൊഴിലുറപ്പ് പദ്ധതി.",
    options: ["i and iii", "i മാത്രം", "i and ii", "ii and iii"],
    correctOptionIndex: 0, // Q30: A (revised in Final Key!)
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരള സംസ്ഥാന സർവീസിലെ ഉദ്യോഗസ്ഥർക്ക് എതിരെയുള്ള ശിക്ഷണ നടപടികളെ കുറിച്ച് പ്രതിപാദിക്കുന്നത്:",
    options: [
      "കേരള സർവ്വീസ് റൂൾ 1959 ഭാഗം I",
      "കേരള സർവ്വീസ് റൂൾ 1959 ഭാഗം II",
      "കേരള സർവ്വീസ് റൂൾ 1959 ഭാഗം III",
      "കേരള സിവിൽ സർവ്വീസ് ക്ലാസിഫിക്കേഷൻ കൺട്രോൾ ആൻഡ് അപ്പീൽ റൂൾസ് 1960 ഭാഗം V",
    ],
    correctOptionIndex: 3, // Q31: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ആസാദി കാ അമൃത് മഹോത്സവവുമായി ബന്ധപ്പെട്ട് വനിതകൾക്കായി കേന്ദ്ര ഗവൺമെന്റ് ആവിഷ്കരിച്ച സമ്പാദ്യ പദ്ധതി:",
    options: [
      "നാഷണൽ സേവിങ് സർട്ടിഫിക്കറ്റ്",
      "മഹിള സമ്മാൻ സേവിങ് സർട്ടിഫിക്കറ്റ്",
      "മഹിള ശാക്തീകരൺ യോജന",
      "സുകന്യ സമൃദ്ധി യോജന",
    ],
    correctOptionIndex: 1, // Q32: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2024-ലെ കേരള ബഡ്ജറ്റിൽ പരാമർശിച്ചിട്ടുള്ള ഉന്നതി മിഷൻ ആരുടെ ഉന്നമനം ലക്ഷ്യമാക്കിയുള്ളതാണ്?",
    options: ["പട്ടികവർഗ്ഗ വിഭാഗങ്ങളുടെ", "കുടുംബശ്രീ അംഗങ്ങളുടെ", "ഭിന്നശേഷി വിഭാഗങ്ങളുടെ", "വിദ്യാർത്ഥികളുടെ"],
    correctOptionIndex: 0, // Q33: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കൃത്യമായ പ്രജനനകാലഘട്ടമുള്ള ജീവികളിൽ ലൈംഗിക പ്രവർത്തനങ്ങൾ നിയന്ത്രിക്കുന്ന ഹോർമോൺ ഏത്?",
    options: ["അൽഡോസ്റ്റിറോൺ", "തൈമോസിൻ", "മെലാടോണിൻ", "ഓക്സിടോസിൻ"],
    correctOptionIndex: 2, // Q34: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിലെ മൂന്ന് ഇക്കോളജിക്കൽ ഹോട്ട് സ്പോട്ടുകൾ ഏതൊക്കെ?",
    options: [
      "മെഡിറ്ററേനിയൻ കടൽ, സുന്ദർലാൻഡ്, ഇന്തോ-ബർമ്മ",
      "കാലിഫോർണിയ കാടുകൾ, ആൻഡസ്, മഡഗാസ്കർ",
      "പശ്ചിമഘട്ടം, മഡഗാസ്കർ, ഹിമാലയം",
      "ഇന്തോ-ബർമ്മ, വടക്കുകിഴക്കൻ ഹിമാലയം, പശ്ചിമഘട്ടം",
    ],
    correctOptionIndex: 3, // Q35: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ 'ജീവകം C'-യുടെ പ്രസ്താവന അല്ലാത്തത് ഏത്?",
    options: [
      "പാൽ, മുട്ട എന്നിവയിൽ കാണുന്നു.",
      "ആന്റി ക്യാൻസർ വൈറ്റമിൻ.",
      "യുവത്വം നിലനിർത്തുന്നു.",
      "രോഗപ്രതിരോധ ശേഷി, മോണയുടെ ആരോഗ്യം എന്നിവ പ്രദാനം ചെയ്യുന്നു.",
    ],
    correctOptionIndex: 0, // Q36: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "“വർണ്ണാന്ധത”യുള്ളവരെ സൈന്യത്തിലോ, ഡ്രൈവർ, പൈലറ്റ് മുതലായ ജോലികൾക്കോ തിരഞ്ഞെടുക്കാറില്ല. കാരണമെന്ത്?",
    options: [
      "കണ്ണിലെ ലെൻസ് അതാര്യമായി കാഴ്ച വ്യക്തമാകാത്തതുകൊണ്ട്",
      "കോൺകോശങ്ങളുടെ തകരാറ് മൂലം ചുവപ്പ്, പച്ച എന്നീ നിറങ്ങൾ വേർതിരിച്ചറിയാൻ സാധിക്കാത്തതു കൊണ്ട്",
      "റോഡ്കോശങ്ങളുടെ തകരാറ് മൂലം പച്ച, മഞ്ഞ എന്നീ നിറങ്ങൾ തിരിച്ചറിയാൻ സാധിക്കാത്തതുകൊണ്ട്",
      "റെറ്റിനാലിന്റെ കുറവ് മൂലം മങ്ങിയ വെളിച്ചത്തിൽ കാഴ്ച സാധ്യമല്ലാത്തതു കൊണ്ട്",
    ],
    correctOptionIndex: 1, // Q37: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മസ്തിഷ്കത്തിലെ വൈദ്യുത തരംഗങ്ങളെ രേഖപ്പെടുത്തുന്ന ഉപകരണം:",
    options: ["ഇ. സി. ജി.", "സി. ടി. സ്കാൻ", "ഇ. ഇ. ജി.", "എം. ആർ. ഐ. സ്കാൻ"],
    correctOptionIndex: 2, // Q38: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ടൈപ്പ് 2 പ്രമേഹത്തിന് അനുയോജ്യമല്ലാത്ത പ്രസ്താവന ഏത്?",
    options: [
      "ലക്ഷ്യകോശങ്ങൾക്ക് ഇൻസുലിനെ ഉപയോഗിക്കാൻ കഴിയാത്തതാണ് ടൈപ്പ് 2 പ്രമേഹത്തിന് കാരണം.",
      "പൊണ്ണത്തടിയും ജീൻ തകരാറും ഈ രോഗത്തിന് കാരണമാകുന്നു.",
      "ആഹാരവും, നിയന്ത്രണവും, വ്യായാമവും ആവശ്യമെങ്കിൽ മരുന്നുകൾ വഴിയും ഈ രോഗാവസ്ഥ നിയന്ത്രിക്കാം.",
      "മുകളിൽ പറഞ്ഞ പ്രസ്താവനകൾ എല്ലാം തെറ്റാണ്.",
    ],
    correctOptionIndex: 3, // Q39: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "“കോവിഷീൽഡ്” എന്ന കോവിഡ്-19 വാക്സിൻ വിപണിയിൽ നിന്നും പിൻവലിച്ചു. ഈ വാക്സിൻ നിർമ്മിച്ച കമ്പനി ഏത്?",
    options: ["ജോൺസൺ ആൻഡ് ജോൺസൺ", "ആസ്ട്രാസെനക്ക", "ഫൈസർ", "ടോറന്റ് ഫാർമ"],
    correctOptionIndex: 1, // Q40: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "വംശനാശ ഭീഷണി നേരിടുന്ന ഏത് ജീവിയെ സംരക്ഷിക്കാനാണ് 2024 മെയ് മാസത്തിൽ മണിപ്പൂർ സർക്കാർ 30 ഏക്കർ പുൽമേട് അനുവദിച്ചത്?",
    options: ["ഹോഗ് ഡീർ", "മോണിറ്റർ ലിസാർഡ്", "പോളോ പോണി", "സംഗായ് ഡീർ"],
    correctOptionIndex: 2, // Q41: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു വസ്തുവിന് സ്ഥാനം കൊണ്ട് ലഭ്യമാകുന്ന ഊർജ്ജമാണ്:",
    options: ["ഗതികോർജ്ജം", "സൗരോർജ്ജം", "സ്ഥിതികോർജ്ജം", "താപോർജ്ജം"],
    correctOptionIndex: 2, // Q42: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു ഗോളീയ ദർപ്പണത്തിന്റെ വക്രതാ ആരം 40 cm ആണ്. ഈ ദർപ്പണത്തിന്റെ ഫോക്കസ് ദൂരം എത്ര?",
    options: ["25 cm", "50 cm", "40 cm", "20 cm"],
    correctOptionIndex: 3, // Q43: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു ഹൈഡ്രോളിക് ജാക്കിന്റെ പ്രവർത്തനം ______ നിയമത്തെ അടിസ്ഥാനമാക്കിയാണ്.",
    options: ["ജൂൾ നിയമം", "പാസ്കൽ നിയമം", "കെപ്ലർ നിയമം", "ന്യൂട്ടൺ നിയമം"],
    correctOptionIndex: 1, // Q44: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ചന്ദ്രയാൻ 3 ദൗത്യത്തിന്റെ റോവർ അറിയപ്പെടുന്നത്:",
    options: ["വിക്രം", "പ്രഗ്യാൻ", "ധ്രുവ്", "ആദിത്യ"],
    correctOptionIndex: 1, // Q45: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ദ്രവ്യത്തിന്റെ അഞ്ചാമത്തെ അവസ്ഥ:",
    options: ["പ്ലാസ്മ", "വാതകം", "ബോസ് ഐൻസ്റ്റീൻ കണ്ടൻസേറ്റ്", "ദ്രാവകം"],
    correctOptionIndex: 2, // Q46: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഗൺമെറ്റലിലടങ്ങിയ ലോഹങ്ങൾ:",
    options: ["കോപ്പർ, സിങ്ക്, നിക്കൽ", "കോപ്പർ, ടിൻ, സിങ്ക്", "കോപ്പർ, ലെഡ്, സിൽവർ", "കോപ്പർ, അയേൺ, ക്രോമിയം"],
    correctOptionIndex: 1, // Q47: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉരുളക്കിഴങ്ങ് പോലുള്ള വിളകൾക്ക് അനുയോജ്യമായ മണ്ണിന്റെ pH:",
    options: ["5", "7 - 8", "6.5 - 7.2", "8"],
    correctOptionIndex: 0, // Q48: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഫ്രീസിങ് മിശ്രിതം ഉണ്ടാക്കാനുപയോഗിക്കുന്ന ലവണം:",
    options: ["ടേബിൾ സാൾട്ട്", "ബ്ലൂവിട്രിയോൾ", "ജിപ്സം", "സിൽവിൻ"],
    correctOptionIndex: 0, // Q49: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ദ്രവ്യത്തിന്റെ ഏത് അവസ്ഥയാണ് 2023-ൽ കണ്ടെത്തിയത്?",
    options: ["ബോസ്-ഐൻസ്റ്റീൻ കണ്ടൻസേറ്റ്", "ഫെർമിയോണിക് കണ്ടൻസേറ്റ്", "ക്വാർക്ക്-ഗ്ലൂൺ പ്ലാസ്മ", "ചിറാൽ-ബോസ് ലിക്വിഡ് സ്റ്റേറ്റ്"],
    correctOptionIndex: 3, // Q50: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇലക്ട്രിക് കാറുകളിൽ ഉപയോഗിക്കുന്ന ബാറ്ററികളിൽ അടങ്ങിയ പ്രധാന മൂലകം:",
    options: ["മഗ്നീഷ്യം", "സോഡിയം", "ലിഥിയം", "ബ്രോമിൻ"],
    correctOptionIndex: 2, // Q51: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചേരുംപടി ചേർക്കുക (കവിതകളും കവികളും):\na. മിടുക്കർ കൈരണ്ടും ചേർത്തു കൊട്ടിയാൽ  b. അറ്റമില്ലാതെഴുന്ന ഭൂമിക്കു മേൽ  c. റയിൽവക്കത്തുനിന്നൊന്നേ രണ്ടെന്നെണ്ണും  d. അവരോരുത്തരുടേയും ജീവിതങ്ങളുടെ ആകെ തുകയും\ni. അസീം താന്നിമൂട്  ii. പി. രാമൻ  iii. അനിത തമ്പി  iv. പി. എൻ. ഗോപീകൃഷ്ണൻ  v. മോഹനകൃഷ്ണൻ കാലടി",
    options: ["a-iv, b-iii, c-ii, d-i", "a-ii, b-i, c-iv, d-iii", "a-i, b-iii, c-iv, d-v", "a-iii, b-iv, c-v, d-ii"],
    correctOptionIndex: 0, // Q52: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇരയിമ്മൻതമ്പിയുടെ ആട്ടക്കഥകളിൽ ഉൾപ്പെടാത്തത് ഏത്?",
    options: ["ഉത്തരാസ്വയംവരം", "കീചകവധം", "ദക്ഷയാഗം", "തോരണയുദ്ധം"],
    correctOptionIndex: 3, // Q53: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചേരുംപടി ചേർക്കുക (കഥാപാത്രങ്ങളും കൃതികളും):\na. ഇറാനിമോസ്  b. പീലിപ്പോസ്  c. ഉണ്ണിച്ചെക്കൻ  d. വാവച്ചൻ\ni. മീശ  ii. അടിയാളപ്രേതം  iii. അടി  iv. കരിക്കോട്ടക്കരി  v. പുറ്റ്",
    options: ["a-v, b-iii, c-ii, d-iv", "a-ii, b-i, c-iv, d-iii", "a-iv, b-iii, c-ii, d-i", "a-iii, b-iv, c-v, d-ii"],
    correctOptionIndex: 2, // Q54: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മുസിരിസ് പൈതൃകപദ്ധതിയുമായി ബന്ധപ്പെടാത്തത് ഏത്?",
    options: [
      "ചേരമാൻ ജുമ മസ്ജിദ്",
      "പാലിയം കോവിലകം",
      "സഹോദരൻ അയ്യപ്പൻ ഭവനം",
      "സെന്റ്. ഫ്രാൻസിസ് പള്ളി, ഫോർട്ട് കൊച്ചി",
    ],
    correctOptionIndex: 3, // Q55: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ധ്യാൻ ചന്ദ് പുരസ്കാരവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ തെരഞ്ഞെടുക്കുക.\n1. മികച്ച ക്രിക്കറ്റർക്കുള്ള പുരസ്കാരം.\n2. ഗുസ്തി താരമായ ധ്യാൻ ചന്ദിന്റെ പേരിൽ നൽകുന്ന പുരസ്കാരം.\n3. മികച്ച കായിക പരിശീലകർക്ക് നൽകുന്ന പുരസ്കാരം.\n4. കെ. എം. ബീനാമോൾ, അഞ്ജു ബോബിജോർജ്ജ്, പി. ആർ. ശ്രീജേഷ് തുടങ്ങിയ മലയാളികൾ ധ്യാൻ ചന്ദ് പുരസ്കാരം നേടിയിട്ടുണ്ട്.",
    options: ["1 ഉം 2 ഉം ശരി", "2 ഉം 3 ഉം ശരി", "2 മാത്രം ശരി", "എല്ലാം തെറ്റ്"],
    correctOptionIndex: 3, // Q56: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളസർക്കാർ അവതരിപ്പിക്കുന്ന ജീവാനന്ദം പദ്ധതി സംബന്ധിച്ച ശരിയായ പ്രസ്താവന തെരഞ്ഞെടുത്തെഴുതുക.",
    options: [
      "സർക്കാർ ജീവനക്കാരുടെ ശമ്പളത്തിൽ നിന്നും നിശ്ചിത തുക ഈടാക്കാനും വിരമിച്ച ശേഷം മാസം തോറും തുക തിരികെ നൽകാനും ലക്ഷ്യമിടുന്ന പദ്ധതി.",
      "വയോജനങ്ങളുടെ ആരോഗ്യ സംരക്ഷണ-പരിപാലനത്തിനു ഊന്നൽ നൽകുന്ന പദ്ധതി.",
      "സ്ത്രീകളുടെയും കുട്ടികളുടെയും സംരക്ഷണത്തിനായി ആവിഷ്കരിച്ച പദ്ധതി.",
      "ആദിവാസി മേഖലകളിലെ കുട്ടികളിൽ കാണുന്ന പോഷകാഹാരക്കുറവ് മൂലമുണ്ടാകുന്ന പ്രശ്നങ്ങൾ തടയുന്നതിന് നടപ്പിലാക്കിയ പദ്ധതി.",
    ],
    correctOptionIndex: 0, // Q57: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ആരോഗ്യകിരണം പദ്ധതിയുടെ ഗുണഭോക്താക്കളുടെ പ്രായപരിധി എത്രയാണ്?",
    options: [
      "പതിനെട്ടിനും മുപ്പത്തിയഞ്ചിനും ഇടയിൽ പ്രായമുള്ളവർ",
      "പതിനെട്ടുവയസ്സിൽ താഴെ പ്രായമുള്ള കുട്ടികൾ",
      "പത്തുവയസ്സിനു താഴെ പ്രായമുള്ള കുട്ടികൾ",
      "അറുപതു വയസ്സിനു മുകളിൽ പ്രായമുള്ള മുതിർന്ന പൗരന്മാർ",
    ],
    correctOptionIndex: 1, // Q58: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏറ്റവും വേഗതയേറിയ ട്രാൻസ്മിഷൻ മീഡിയ ഏത്?",
    options: ["ട്വിസ്റ്റഡ് പെയർ കേബിൾ", "കൊആക്സിയൽ കേബിൾ", "ഒപ്റ്റിക്കൽ ഫൈബർ കേബിൾ", "ഷീൽഡഡ് ട്വിസ്റ്റഡ് പെയർ കേബിൾ"],
    correctOptionIndex: 2, // Q59: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "സൈബർ ആക്രമണങ്ങൾ തടയുന്നതിനായി ഇന്ത്യൻ പ്രതിരോധ മന്ത്രാലയം രൂപകല്പന ചെയ്ത ഓപ്പറേറ്റിങ് സിസ്റ്റം ഏത്?",
    options: ["അഗ്നി OS", "മായ OS", "C-DAC OS", "ഡിഫന്റ് OS"],
    correctOptionIndex: 1, // Q60: B
  },
  // Q61 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ ഒപ്റ്റിക്കൽ സ്റ്റോറേജ് ഡിവൈസിന് ഉദാഹരണം ഏത്?",
    options: ["ബ്ലൂറേ ഡിസ്ക്", "പെൻ ഡ്രൈവ്", "ഹാർഡ് ഡിസ്ക്", "മെമ്മറി കാർഡ്"],
    correctOptionIndex: 0, // Q62: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇ-മെയിലിന്റെ കാര്യത്തിൽ ശരിയല്ലാത്ത പ്രസ്താവന ഏത്?",
    options: [
      "ഇ-മെയിൽ മുഖാന്തിരം ചിത്രങ്ങൾ, ഓഡിയോ, വീഡിയോ മുതലായവ അയക്കാവുന്നതാണ്.",
      "പേപ്പർ ഉപയോഗിക്കാത്തത് കാരണം ഇ-മെയിൽ പരിസ്ഥിതി സൗഹാർദ്ദമാണ്.",
      "ഇ-മെയിൽ വഴി വൈറസ് വ്യാപനം നടക്കുകയില്ല.",
      "ഇ-മെയിൽ മുഖാന്തിരം ഒന്നിൽ കൂടുതൽ ആളുകൾക്ക് ഒരേ സമയം മെസ്സേജ് അയക്കാവുന്നതാണ്.",
    ],
    correctOptionIndex: 2, // Q63: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പോക്സോ നിയമം നിലവിൽ വന്നത് ഏത് വർഷമാണ്?",
    options: ["2000", "2005", "2010", "2012"],
    correctOptionIndex: 3, // Q64: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉപഭോക്തൃ അവകാശങ്ങൾ സംരക്ഷിക്കുന്നതിനായി ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019-ന് കീഴിൽ സ്ഥാപിതമായ ബോഡികൾ ഏതാണ്?",
    options: [
      "ഉപഭോക്തൃ സംരക്ഷണ ഏജൻസി",
      "ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷൻ",
      "ഉപഭോക്തൃ സുരക്ഷാ ബോർഡ്",
      "ഉപഭോക്തൃ അഭിഭാഷക കൗൺസിൽ",
    ],
    correctOptionIndex: 1, // Q65: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഗാർഹിക പീഡനങ്ങളിൽ നിന്നുള്ള സ്ത്രീകളുടെ സംരക്ഷണ നിയമം, 2005-ലെ നിയമത്തിന് കീഴിൽ ഒരു പീഡനത്തിനിരയായ ഒരാൾക്ക് എന്ത് തരത്തിലുള്ള ആശ്വാസം തേടാനാകും?",
    options: ["സംരക്ഷണ ഉത്തരവുകൾ", "താമസ ഉത്തരവുകൾ", "പണ ആശ്വാസം", "മുകളിൽ പറഞ്ഞവയെല്ലാം"],
    correctOptionIndex: 3, // Q66: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഗാർഹിക പീഡനത്തിൽ നിന്നുള്ള സ്ത്രീകളുടെ സംരക്ഷണ നിയമം, 2005 നിയമ പ്രകാരം സംരക്ഷണ ഉത്തരവ് ലംഘിക്കുന്നതിനുള്ള പരമാവധി ശിക്ഷ എന്താണ്?",
    options: [
      "പിഴ മാത്രം",
      "6 മാസം വരെ തടവോ ₹ 10,000 വരെ പിഴയോ അല്ലെങ്കിൽ രണ്ടും",
      "1 വർഷം വരെ തടവോ ₹ 20,000 വരെ പിഴയോ അല്ലെങ്കിൽ രണ്ടും",
      "2 വർഷം വരെ തടവോ ₹ 1 ലക്ഷം വരെ പിഴയോ അല്ലെങ്കിൽ രണ്ടും",
    ],
    correctOptionIndex: 2, // Q67: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "NHRC ചെയർപേഴ്സൺ ഉൾപ്പെടെ എത്ര അംഗങ്ങൾ ഉൾക്കൊള്ളുന്നു?",
    options: ["3 അംഗങ്ങൾ", "5 അംഗങ്ങൾ", "6 അംഗങ്ങൾ", "10 അംഗങ്ങൾ"],
    correctOptionIndex: 2, // Q68: C
  },
  // Q69 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "ദേശീയ വനിതാ കമ്മീഷൻ അതിന്റെ വാർഷിക റിപ്പോർട്ട് ഏത് ബോഡിക്കാണ് സമർപ്പിക്കേണ്ടത്?",
    options: ["ഇന്ത്യയുടെ രാഷ്ട്രപതി", "ഇന്ത്യൻ പ്രധാനമന്ത്രി", "കേന്ദ്ര സർക്കാർ", "സുപ്രീം കോടതി"],
    correctOptionIndex: 2, // Q70: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "K + 1/K − 2 = 0, K > 0 ആയാൽ K²⁹ + 1/K²⁹ − 2-ന്റെ വില എത്ര ആകും?",
    options: ["2", "1", "4", "0"],
    correctOptionIndex: 3, // Q71: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "16 ÷ 4 = 74, 35 ÷ 7 = 85, 55 ÷ 5 = 1011 ആയാൽ 49 ÷ 7 എത്ര?",
    options: ["173", "137", "1173", "57"],
    correctOptionIndex: 1, // Q72: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "x − 1/x = 1/2 ആയാൽ (x ≠ 0), എന്തായിരിക്കും 4x² + 4/x²-ന്റെ വില?",
    options: ["9", "4/9", "36", "13/9"],
    correctOptionIndex: 0, // Q73: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു വൃത്തത്തിന്റെ ആരം 50% വർദ്ധിപ്പിച്ചാൽ വിസ്തീർണ്ണത്തിൽ എത്ര ശതമാനം വർദ്ധനവ് ഉണ്ടാകും?",
    options: ["25%", "125%", "50%", "75%"],
    correctOptionIndex: 1, // Q74: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "രാവിലെ 10 മണിക്കും ഉച്ചയ്ക്ക് 1 മണിക്കും ഇടയിൽ എത്ര തവണ മണിക്കൂർ-മിനിറ്റ് സൂചി 180° ആകും?",
    options: ["3", "2", "1", "4"],
    correctOptionIndex: 0, // Q75: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "10 വർഷം കൊണ്ട് ഒരു നിക്ഷേപം ഇരട്ടി ആകണമെങ്കിൽ സാധാരണ പലിശ നിരക്ക് എത്ര വേണം?",
    options: ["20%", "15%", "10%", "12%"],
    correctOptionIndex: 2, // Q76: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "2000 ജനുവരി 1 ശനി ആണെങ്കിൽ 2006 ജനുവരി 1 ഏത് ദിവസം ആയിരിക്കും?",
    options: ["വെള്ളി", "തിങ്കൾ", "ശനി", "ഞായർ"],
    correctOptionIndex: 3, // Q77: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ശ്രേണി പൂർത്തിയാക്കുക:\nYEB, WFD, UHG, SKI, ...",
    options: ["TQL", "NQL", "QOL", "TOL"],
    correctOptionIndex: 2, // Q78: C
  },
  // Q79 deleted ('X')
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു സമാന്തരശ്രേണിയിൽ (A.P.) 7-ാം പദത്തിന്റെ 7 മടങ്ങ് അതിന്റെ തന്നെ 11-ാം പദത്തിന്റെ 11 മടങ്ങിന് തുല്യമാണ്. എങ്കിൽ ആ ശ്രേണിയുടെ 18-ാം പദം ഏത്?",
    options: ["11", "18", "7", "ഇവ ഒന്നും അല്ല"],
    correctOptionIndex: 3, // Q80: D
  },
  {
    subjectCode: "general-english",
    questionMl: "'Hurrah! He won the match.' Identify the part of speech of 'Hurrah'.",
    options: ["Preposition", "Conjunction", "Interjection", "Pronoun"],
    correctOptionIndex: 2, // Q81: C
  },
  {
    subjectCode: "general-english",
    questionMl: "The singular form of the word 'Jeans' is:",
    options: ["Jean", "Jeans", "Jeanses", "None of these"],
    correctOptionIndex: 1, // Q82: B
  },
  {
    subjectCode: "general-english",
    questionMl: "'Your marks are good; but you can do ______.' Use the comparative degree of 'good'.",
    options: ["more good", "gooder", "better", "none of these"],
    correctOptionIndex: 2, // Q83: C
  },
  {
    subjectCode: "general-english",
    questionMl: "The test was ______. Use the appropriate phrasal verb.",
    options: ["put off", "put up with", "put on", "put down"],
    correctOptionIndex: 0, // Q84: A
  },
  {
    subjectCode: "general-english",
    questionMl: "The files fell ______ the shelf. Use the correct preposition.",
    options: ["at", "of", "off", "none of these"],
    correctOptionIndex: 2, // Q85: C
  },
  {
    subjectCode: "general-english",
    questionMl: "The idiom 'Once in a blue moon' means:",
    options: ["Past", "Rarely", "Frequently", "Just Once"],
    correctOptionIndex: 1, // Q86: B
  },
  {
    subjectCode: "general-english",
    questionMl: "Antonym of the word 'regular' is:",
    options: ["Unregular", "Irregular", "Inregular", "Aregular"],
    correctOptionIndex: 1, // Q87: B
  },
  {
    subjectCode: "general-english",
    questionMl: "'We do our work, ______?' Choose the correct question tag.",
    options: ["Don't we", "Do we", "Don't us", "Doesn't we"],
    correctOptionIndex: 0, // Q88: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Expansion of 'etc.' is:",
    options: ["Et cetera", "Exetra", "Et cetra", "None of these"],
    correctOptionIndex: 0, // Q89: A
  },
  {
    subjectCode: "general-english",
    questionMl: "'There is a long ______ in front of the theatre'. Choose the correct spelling.",
    options: ["Queue", "Que", "Kyu", "Qu"],
    correctOptionIndex: 0, // Q90: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "ശരിയായ പദം കണ്ടെത്തുക:",
    options: ["അക്ഷൗഹണി", "അക്ഷൗഹിണി", "അഷൗഹിണി", "അക്ഷൈഹിണി"],
    correctOptionIndex: 1, // Q91: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'നാഴികയുടെ അറുപതിലൊരു പങ്ക്':",
    options: ["മണിക്കൂർ", "നൊടി", "വിനാഴിക", "മാത്ര"],
    correctOptionIndex: 2, // Q92: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "പിരിച്ചെഴുതുക – പരമോച്ചനില",
    options: ["പരം + ഉച്ചനില", "പരമോ + ഉച്ചനില", "പരമ + ഉച്ച + നില", "പരം + ഉച്ച + നില"],
    correctOptionIndex: 2, // Q93: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "ശരിയായ പര്യായക്കൂട്ടം കണ്ടെത്തുക – 'പ്രമാദം'",
    options: [
      "തെറ്റ്, പേരുകേട്ട, പ്രശസ്തം",
      "വർദ്ധിച്ച ഭയം, ഓർമ്മക്കേട്, ശ്രദ്ധയില്ലായ്മ",
      "മുഖ്യമായ, നിശ്ചയം, സന്തോഷം",
      "തെളിവ്, നൈർമ്മല്യം, വ്യാപനം",
    ],
    correctOptionIndex: 1, // Q94: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "വിപരീത പദമേത് – 'അദ്ധ്യാത്മം'",
    options: ["ആത്മം", "ഭൗതികം", "യുക്തി", "ദീപ്തം"],
    correctOptionIndex: 1, // Q95: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'നേരേ വാ നേരേ പോ' എന്നതർത്ഥമാക്കുന്നത്?",
    options: [
      "നേരത്തേ വരണം, നേരത്തേ പോകണം",
      "സത്യസന്ധമായി പെരുമാറുക",
      "നേർക്കുനേർ വരണം, നേർക്ക് പോകണം",
      "നേരെയുള്ള വഴിയേ വരണം, പോകണം",
    ],
    correctOptionIndex: 1, // Q96: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "ചേർത്തെഴുതുക:\nമലർ + കളം + എഴുതി + കാത്ത + ഒരു + അരചൻ.",
    options: [
      "മലർക്കളം എഴുതിക്കാത്ത ഒരു അരചൻ",
      "മലർക്കളമെഴുതിക്കാത്ത ഒരു അരചൻ",
      "മലർക്കളമെഴുതിക്കാത്തൊരു അരചൻ",
      "മലർക്കളമെഴുതിക്കാത്തോരരചൻ",
    ],
    correctOptionIndex: 3, // Q97: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "'വൈരി' – സ്ത്രീലിംഗം കണ്ടെത്തുക.",
    options: ["വൈരിണി", "വൈരാഗി", "വൈരത്തി", "വൈര"],
    correctOptionIndex: 0, // Q98: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "'And it was at that age... Poetry arrived in search of me'– ശരിയായ പരിഭാഷയേത്?",
    options: [
      "കവിത എന്നെത്തേടി വന്നണഞ്ഞത് ആ പ്രായത്തിലാണ്.",
      "കവിത വന്നണഞ്ഞതെന്നെത്തേടിയാപ്രായത്തിലാണ്.",
      "ആ പ്രായത്തിലാണ്, എന്നെത്തേടി കവിത വന്നണഞ്ഞത്.",
      "എന്നെത്തേടി കവിത വന്നണഞ്ഞത്, ആ പ്രായത്തിലാണ്.",
    ],
    correctOptionIndex: 3, // Q99: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "ശരിയായത് തെരഞ്ഞെടുക്കുക.",
    options: [
      "കണ്ണീരിൽ കലർത്തി അവർ പറഞ്ഞ കഥ എന്നെ വികാരപരവശനാക്കി.",
      "അവർ കണ്ണീരിൽ കലർത്തി പറഞ്ഞ കഥ എന്നെ വികാരപരവശനാക്കി.",
      "എന്നെ വികാരപരവശനാക്കിയ കഥ അവർ കണ്ണീരിൽ കലർത്തി പറഞ്ഞു.",
      "കഥയവർ കണ്ണീരിൽകലർത്തി, എന്നെ വികാരപരവശനാക്കി.",
    ],
    correctOptionIndex: 1, // Q100: B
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
