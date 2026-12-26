import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2024 EKM/WYD (133/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "LDC 2024 EKM/WYD (133/2024-M) — Official PYQ Mock Test (94 Qs)";

// Extracted visually from 133-2024 ldc ernakulam.pdf (Code A) with Official FINAL Answer Key (page 17).
// 6 officially deleted questions ('X' in Final Key Code A) excluded: Q3, Q14, Q47, Q48, Q52, Q69.
// Revised Final Key answers applied: Q51 = A, Q62 = A.
const QUESTIONS = [
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഫ്രഞ്ച് വിപ്ലവവുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകളിൽ ശരിയായവ തിരഞ്ഞെടുത്തെഴുതുക:\n(i) സ്വാതന്ത്ര്യം, സമത്വം, സാഹോദര്യം  (ii) സമാധാനം, ഭൂമി, അപ്പം, ജനാധിപത്യം  (iii) 'എനിക്ക് ശേഷം പ്രളയം'",
    options: ["(i), (iii)", "(i), (ii), (iii)", "(ii), (iii)", "(i), (ii)"],
    correctOptionIndex: 0, // Q1: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'ഐക്യകേരളം തമ്പുരാൻ' എന്നറിയപ്പെടുന്നത് ആര്?",
    options: ["മാർത്താണ്ഡവർമ്മ", "ശ്രീചിത്തിരതിരുനാൾ", "മഹാരാജ കേരളവർമ്മ", "ഇ.എം.എസ്. നമ്പൂതിരിപ്പാട്"],
    correctOptionIndex: 2, // Q2: C
  },
  // Q3 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl:
      "മഹാത്മാഗാന്ധിയുമായി ബന്ധപ്പെട്ട സംഭവങ്ങളിൽ ശരിയായത് തിരഞ്ഞെടുത്തെഴുതുക:\n(i) പ്രവർത്തിക്കുക അല്ലെങ്കിൽ മരിക്കുക (ക്വിറ്റ് ഇന്ത്യ)  (ii) ചമ്പാരൻ സത്യാഗ്രഹം  (iii) സിവിൽ നിയമലംഘന പ്രസ്ഥാനം  (iv) ചാന്നാർ ലഹള",
    options: ["(i), (ii), (iii), (iv)", "(i), (ii), (iii)", "(iii), (iv)", "(ii), (iii), (iv)"],
    correctOptionIndex: 1, // Q4: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഖിലാഫത്ത് പ്രസ്ഥാനത്തിന്റെ നേതാക്കളിൽ ശരിയായവ ഏത്?",
    options: ["മുഹമ്മദലി & ഷൗക്കത്ത് അലി", "മോത്തിലാൽ നെഹ്റു & സി.ആർ. ദാസ്", "ലാലാ ലജ്പത്റായ് & ബാലഗംഗാധരതിലകൻ", "രവീന്ദ്രനാഥ ടാഗോർ & സുഭാഷ് ചന്ദ്രബോസ്"],
    correctOptionIndex: 0, // Q5: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇന്ത്യയുടെ കാലാവസ്ഥാ നിരീക്ഷണ ഉപഗ്രഹം അടുത്തിടെ (2024) വിക്ഷേപിച്ചു. ഏതാണ് ഉപഗ്രഹം?",
    options: ["ഇൻസാറ്റ് - 3 ഡി.എസ്", "ഇൻസാറ്റ് - 1", "ഇൻസാറ്റ് - 2", "ഇൻസാറ്റ് - 3"],
    correctOptionIndex: 0, // Q6: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഓവർലാപ്പോടു കൂടിയ ഒരു ജോഡി ആകാശീയ ചിത്രങ്ങളിൽ നിന്നും ത്രിമാന ദൃശ്യം ലഭിക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം:",
    options: ["ടെലസ്കോപ്പ്", "സ്റ്റീരിയോസ്കോപ്പ്", "മൈക്രോസ്കോപ്പ്", "കാലിഡോസ്കോപ്പ്"],
    correctOptionIndex: 1, // Q7: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സമുദ്രനിരപ്പിൽ നിന്നും ഒരേ ഉയരമുള്ള സ്ഥലങ്ങളെ തമ്മിൽ യോജിപ്പിച്ച് ഭൂപടത്തിൽ വരയ്ക്കുന്ന സാങ്കല്പിക രേഖ:",
    options: ["കോണ്ടൂർ", "ഐസോബാർ", "ഐസോതേം", "ഐസോഹാലെയ്ൻ"],
    correctOptionIndex: 0, // Q8: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'ഡോഡാബേട്ട' കൊടുമുടി സ്ഥിതിചെയ്യുന്ന പർവ്വത ശിഖരം:",
    options: ["ആനമല കുന്ന്", "കാർഡമം കുന്ന്", "നല്ലമല കുന്ന്", "നീലഗിരി കുന്ന്"],
    correctOptionIndex: 3, // Q9: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹൂഗ്ലി നദിയിൽ സ്ഥിതിചെയ്യുന്ന തുറമുഖം:",
    options: ["വിശാഖപട്ടണം", "ചെന്നൈ", "കൊൽക്കത്ത", "മുംബൈ"],
    correctOptionIndex: 2, // Q10: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പശ്ചിമഘട്ടത്തിലെ മഴ നിഴൽ പ്രദേശത്ത് സ്ഥിതിചെയ്യുന്ന കേരളത്തിലെ ഏക വന്യജീവി സങ്കേതമാണ്:",
    options: ["ചിന്നാർ", "നെയ്യാർ", "ഇരവികുളം", "ചിമ്മിനി"],
    correctOptionIndex: 0, // Q11: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഒളിമ്പിക്സ് വനിതാ ഷൂട്ടിംഗ് മത്സരങ്ങളിൽ ഇന്ത്യയ്ക്ക് ആദ്യമായി മെഡൽ നേടിത്തന്ന താരം:",
    options: ["കർണ്ണം മല്ലേശ്വരി", "മേരി കോം", "സൈന നെഹ്വാൾ", "മനു ഭാകർ"],
    correctOptionIndex: 3, // Q12: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ രണ്ടാം പഞ്ചവത്സര പദ്ധതിയുമായി ബന്ധമില്ലാത്തത് ഏത്?\n(i) മഹലനോബിസ് മാതൃകയെ അടിസ്ഥാനപ്പെടുത്തിയിട്ടുള്ളതാണ്  (ii) മനുഷ്യ വിഭവശേഷി വികസനം ആയിരുന്നു ലക്ഷ്യം  (iii) വ്യവസായ വികസനത്തിൽ ശ്രദ്ധ കേന്ദ്രീകരിച്ചു  (iv) വിദേശ രാജ്യങ്ങളുടെ സഹായത്തോടെ രാജ്യത്തിന്റെ വിവിധ ഭാഗങ്ങളിൽ ഉരുക്കു നിർമ്മാണശാലകൾ സ്ഥാപിച്ചു",
    options: ["(ii)", "(i), (iii)", "(iii)", "(iv)"],
    correctOptionIndex: 0, // Q13: A
  },
  // Q14 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ ഉദാരവൽക്കരണത്തിന് കാരണമായത് എന്താണ്?",
    options: [
      "വ്യാപാര രംഗത്തുള്ള ചൈനയുടെ മുന്നേറ്റം",
      "ഇന്ത്യയുടെ കടുത്ത സാമ്പത്തിക പ്രതിസന്ധിയും കമ്മിയും",
      "ഇന്ത്യയും പാക്കിസ്ഥാനുമായുള്ള യുദ്ധം",
      "കേന്ദ്ര ഗവൺമെന്റിന്റെ നിയന്ത്രണത്തിലുള്ള അതൃപ്തി",
    ],
    correctOptionIndex: 1, // Q15: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവയിൽ ബാങ്കിംഗ് ഇതര ധനകാര്യ സ്ഥാപനം അല്ലാത്തത് ഏത്?",
    options: ["ഇൻവെസ്റ്റ്മെന്റ് കമ്പനികൾ", "ഇൻഷുറൻസ് ബാങ്കുകൾ", "മ്യൂച്വൽ സേവിംഗ്സ് ബാങ്കുകൾ", "വാണിജ്യ ബാങ്കുകൾ"],
    correctOptionIndex: 3, // Q16: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ ഹരിത വിപ്ലവുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) ഇതിന്റെ വക്താവ് എം. എസ്. സ്വാമിനാഥൻ ആണ്  (ii) ആദ്യ കാലഘട്ടങ്ങളിൽ ഇത് ഗോതമ്പ് വിപ്ലവം എന്നാണ് അറിയപ്പെട്ടിരുന്നത്  (iii) രാസവളങ്ങളും രാസകീടനാശിനികളും ഉപയോഗിച്ചുള്ള കൃഷി രീതിയാണിത്  (iv) ഹരിത വിപ്ലവം വ്യവസായ വികസനം സാധ്യമാക്കി",
    options: ["(i), (ii), (iv)", "(ii), (iii), (iv)", "(i), (ii), (iii)", "(i), (iv)"],
    correctOptionIndex: 2, // Q17: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പാലിന്റെയും പയർ വർഗ്ഗങ്ങളുടെയും ഉൽപ്പാദന കാര്യത്തിൽ നിലവിൽ ഇന്ത്യയ്ക്ക് എത്രാമത്തെ സ്ഥാനമാണ്?",
    options: ["ഒന്നാം സ്ഥാനം", "രണ്ടാം സ്ഥാനം", "മൂന്നാം സ്ഥാനം", "നാലാം സ്ഥാനം"],
    correctOptionIndex: 0, // Q18: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "പതിനാറാം ധനകാര്യ കമ്മീഷന്റെ ചെയർമാനായി നിയമിക്കപ്പെട്ടത് ആരാണ്?",
    options: ["വിരാൾ ആചാര്യ", "ജഗദീഷ് ഭഗവതി", "അരവിന്ദ് പനഗാരിയ", "അമിത് മിത്ര"],
    correctOptionIndex: 2, // Q19: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഓൾ ഇന്ത്യ സർവ്വീസിനെ കുറിച്ച് പ്രതിപാദിക്കുന്ന ഭരണഘടനാ വകുപ്പ് താഴെ പറയുന്നതിൽ ഏതാണ്?",
    options: ["ആർട്ടിക്കിൾ - 315", "ആർട്ടിക്കിൾ - 323", "ആർട്ടിക്കിൾ - 313", "ആർട്ടിക്കിൾ - 312"],
    correctOptionIndex: 3, // Q20: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "യൂണിയൻ ഗവൺമെന്റിന്റെയും സംസ്ഥാന ഗവൺമെന്റിന്റെയും അധികാരങ്ങളെ വിഭജിക്കുന്ന ലിസ്റ്റുകൾ ഇന്ത്യൻ ഭരണഘടനയുടെ എത്രാമത്തെ പട്ടികയിലാണ്?",
    options: ["ഏഴാമത്തെ പട്ടികയിൽ", "ഒൻപതാമത്തെ പട്ടികയിൽ", "പത്താമത്തെ പട്ടികയിൽ", "ആറാമത്തെ പട്ടികയിൽ"],
    correctOptionIndex: 0, // Q21: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "യൂണിയൻ പബ്ലിക് സർവ്വീസ് കമ്മീഷനെ സംബന്ധിക്കുന്ന ഏറ്റവും ശരിയായ വസ്തുതകൾ താഴെ പറയുന്നതിൽ ഏതാണ്?\n(i) അംഗസംഖ്യ പ്രധാനമന്ത്രിക്ക് തീരുമാനിക്കാം  (ii) 62 വയസ്സ് വിരമിക്കൽ പ്രായം  (iii) അംഗങ്ങളെയും ചെയർമാനെയും രാഷ്ട്രപതി നിയമിക്കുന്നു  (iv) അംഗങ്ങളെ പുറത്താക്കാനുള്ള അധികാരം പ്രധാനമന്ത്രിക്കാണ്",
    options: ["(i), (ii) ഉം ശരി", "(i), (iv) ഉം ശരി", "(iii) മാത്രം ശരി", "(i), (ii), (iii), (iv) ശരി"],
    correctOptionIndex: 2, // Q22: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യയുടെ ഫിനാൻസ് കമ്മീഷനെ കുറിച്ചുള്ള ഏറ്റവും ശരിയായ വസ്തുതകൾ ഏതൊക്കെയാണ്?\n(i) 1951-ൽ രൂപം കൊണ്ട ആദ്യ ഫിനാൻസ് കമ്മീഷൻ ചെയർമാൻ കെ.സി. നിയോഗി ആയിരുന്നു  (ii) ഫിനാൻസ് കമ്മീഷന്റെ നിർദ്ദേശങ്ങൾ ഉപദേശക സ്വഭാവമുള്ളതാണ്  (iii) അർദ്ധ ജുഡീഷ്യൽ സ്വഭാവമുള്ളതാണ് ഈ സമിതി  (iv) അർദ്ധ ജുഡീഷ്യൽ സ്വഭാവമില്ല",
    options: ["(i) മുതൽ (iv) വരെ ശരി", "(i), (ii), (iii) ഉം ശരി", "(iv) ശരി", "(i) മാത്രം ശരി"],
    correctOptionIndex: 1, // Q23: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ദേശീയ പിന്നോക്ക വിഭാഗ കമ്മീഷനെ സംബന്ധിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത് ഏതൊക്കെയാണ്?\n(i) 1993 രൂപീകൃതമായി  (ii) 102-ാം ഭരണഘടനാ ഭേദഗതിയിലൂടെ ഭരണഘടനാപരമായ അംഗീകാരം നേടി  (iii) കമ്മീഷൻ വാർഷിക റിപ്പോർട്ട് നൽകേണ്ടത് പ്രധാനമന്ത്രിക്കാണ്  (iv) കമ്മീഷൻ വാർഷിക റിപ്പോർട്ടുകൾ നൽകേണ്ടത് രാഷ്ട്രപതിക്കാണ്",
    options: ["(i) മാത്രം ശരി", "(i) മുതൽ (iv) വരെ ശരി", "(i) മുതൽ (iii) വരെ ശരി", "(i) ഉം (ii) ഉം (iv) ഉം ശരി"],
    correctOptionIndex: 3, // Q24: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "താഴെ തന്നിരിക്കുന്നതിൽ ഇപ്പോഴത്തെ (2024) കേന്ദ്രമന്ത്രി സഭയിലെ അറ്റോമിക് എനർജി വകുപ്പ് ആരാണ് കൈകാര്യം ചെയ്യുന്നത്?",
    options: ["ശ്രീ. നരേന്ദ്ര മോദി", "ശ്രീ. മനോഹർലാൽ", "ശ്രീ. പിയൂഷ് ഗോയൽ", "ശ്രീ. ഭൂപേന്ദർ യാദവ്"],
    correctOptionIndex: 0, // Q25: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇപ്പോഴത്തെ (2024) ദേശീയ പട്ടിക ജാതി കമ്മീഷൻ ചെയർമാൻ ആരാണ്?",
    options: ["ശ്രീ. ഗ്യാനേഷ് കുമാർ", "ശ്രീ. ഹൻസിരാജ്", "ശ്രീ. കിഷോർ മക്വാന", "ശ്രീ. ശ്രേയ അറോറ"],
    correctOptionIndex: 2, // Q26: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളത്തിൽ ചീഫ് സെക്രട്ടറി പദവിയിൽ എത്തിയ ആദ്യ വനിത:",
    options: ["ജ്യോതി വെങ്കിടാചലം", "പത്മാ രാമചന്ദ്രൻ", "അന്നാ ചാണ്ടി", "നളിനി നെറ്റോ"],
    correctOptionIndex: 1, // Q27: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ 309-ാം അനുച്ഛേദ പ്രകാരം കേരളാ സിവിൽ സർവ്വീസ് നിയമന വേതന ചട്ടങ്ങൾ നിർമ്മിക്കുവാനുള്ള അധികാരം ആർക്കാണ്?",
    options: ["കേന്ദ്ര സംസ്ഥാന ഗവൺമെന്റുകൾക്ക് സംയുക്തമായി", "സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ", "കേന്ദ്ര ഗവൺമെന്റ്", "കേരളാ ഗവൺമെന്റ്"],
    correctOptionIndex: 3, // Q28: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഭൂമിയുടെ വൃക്കകൾ എന്ന് അറിയപ്പെടുന്നത് എന്തിനെ?",
    options: ["നെൽ വയലുകൾ", "കണ്ടൽ കാടുകൾ", "തണ്ണീർ തടങ്ങൾ", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 2, // Q29: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വിവാഹ ബന്ധം വേർപ്പെടുത്തിയ മുസ്ലിം വനിതകൾക്ക് ജീവനാംശം നൽകുന്നതുമായി ബന്ധപ്പെട്ട കേസ് താഴെ പറയുന്നവയിൽ ഏത് ആകുന്നു?",
    options: ["മധുര കേസ്", "വിശാഖ കേസ്", "ഷാബാനു കേസ്", "ഷയറാ ബാനു കേസ്"],
    correctOptionIndex: 2, // Q30: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന കണ്ടെത്തുക:\n(i) ദേശീയ ദുരന്ത നിവാരണ നയം അനുസരിച്ച് സംസ്ഥാനത്ത് രൂപീകൃതമായ ഏജൻസി  (ii) സംസ്ഥാന ദുരന്ത നിവാരണ നയം രൂപീകരിക്കുന്നു  (iii) പ്രകൃതി ദുരന്ത സാധ്യതയുള്ള മേഖലകൾ നിർണ്ണയിക്കുന്നു  (iv) വിവിധ വകുപ്പുകളെ ഉൾപ്പെടുത്തി ദുരന്ത നിവാരണ പദ്ധതികൾ ആസൂത്രണം ചെയ്യുന്നു",
    options: ["(i) & (ii)", "(iii) & (iv)", "(i) & (iii)", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്"],
    correctOptionIndex: 3, // Q31: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സമൂഹത്തിൽ വിവിധ തരം പ്രശ്നങ്ങൾ നേരിടുന്ന സ്ത്രീകൾക്ക് സ്വന്തം താമസസ്ഥലത്ത് നിന്നു തന്നെ ഓൺലൈനായി കൗൺസിലിംഗ്, നിയമ സഹായം എന്നിവ നൽകുക എന്ന ലക്ഷ്യത്തോടെ സംസ്ഥാന സർക്കാർ ആവിഷ്കരിച്ചിട്ടുള്ള പദ്ധതി:",
    options: ["കാതോർത്ത് പദ്ധതി", "മംഗല്യ പദ്ധതി", "അംഗനശ്രീ പദ്ധതി", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 0, // Q32: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "കേരള സംസ്ഥാന വനിതാ കമ്മീഷൻ അദ്ധ്യക്ഷ (2024) താഴെ പറയുന്നവരിൽ ആരാണ്?",
    options: ["പി. കുഞ്ഞായിഷ", "വി.ആർ. മഹിളാമണി", "പി. സതീദേവി", "എലിസബത്ത് മാമ്മൻ മത്തായി"],
    correctOptionIndex: 2, // Q33: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "മനുഷ്യമസ്തിഷ്കത്തിന്റെ വിവിധ ഭാഗങ്ങളും അവയുടെ ധർമ്മവും തന്നിരിക്കുന്നു. ഇവയിൽ ശരിയല്ലാത്ത പ്രസ്താവനകൾ ഏവ?\n(i) സെറിബെല്ലം - ശരീരത്തിന്റെ തുലനനില പരിപാലിക്കുന്നു\n(ii) സെറിബ്രം - ചിന്ത, ബുദ്ധി, ഓർമ്മ എന്നിവയുടെ കേന്ദ്രം\n(iii) മെഡുല്ല ഒബ്ലോംഗേറ്റ - ആന്തര സമസ്ഥിതി പരിപാലനത്തിന് പ്രധാന പങ്കുവഹിക്കുന്നു\n(iv) ഹൈപ്പോതലാമസ് - ഹൃദയസ്പന്ദനം, ശ്വാസോച്ഛ്വാസം എന്നീ പ്രവർത്തനങ്ങളെ നിയന്ത്രിക്കുന്നു",
    options: ["(i) & (iii)", "(iii) & (iv)", "(ii) & (iv)", "(i) & (iv)"],
    correctOptionIndex: 1, // Q34: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ജീവകങ്ങളും അവയുടെ അപര്യാപ്തതാ രോഗങ്ങളും. ഇവയിൽ ശരിയായ ജോഡികൾ ഏവ?\n(i) A - നിശാന്ധത  (ii) B₁ - അനീമിയ  (iii) B₉ - ബെറിബെറി  (iv) D - റിക്കറ്റ്സ്",
    options: ["(i) മാത്രം", "(ii), (iii) എന്നിവ", "(i), (iv) എന്നിവ", "(ii), (iii), (iv) എന്നിവ"],
    correctOptionIndex: 2, // Q35: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'ഹാൻഡ് ഫൂട്ട് മൗത്ത് ഡിസീസി'ന് കാരണമായ രോഗാണു ഏതാണ്?\n(i) ബാക്ടീരിയ  (ii) വൈറസ്  (iii) പ്രോട്ടോസോവ  (iv) ഫംഗസ്",
    options: ["(i) മാത്രം", "(ii) മാത്രം", "(i) & (iv)", "(iv) മാത്രം"],
    correctOptionIndex: 1, // Q36: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പുകവലിമൂലം ശ്വാസകോശത്തിനെ ബാധിക്കുന്ന ആരോഗ്യപ്രശ്നങ്ങളിൽ ഉൾപ്പെടാത്തതേത്?\n(i) ശ്വാസകോശ ക്യാൻസർ  (ii) ബ്രോങ്കൈറ്റിസ്  (iii) എംഫിസീമ  (iv) ഉയർന്ന രക്തസമ്മർദ്ദം",
    options: ["(ii) & (iii)", "(ii) മാത്രം", "(ii) & (iv)", "(iv) മാത്രം"],
    correctOptionIndex: 3, // Q37: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ ബാക്ടീരിയ രോഗങ്ങൾ വരുന്ന ജോഡി ഏത്?\n(i) എലിപ്പനി, ഡിഫ്ത്തീരിയ  (ii) ക്ഷയം, എയ്ഡ്സ്  (iii) വട്ടച്ചൊറി, മലമ്പനി  (iv) ഡെങ്കിപ്പനി, ചിക്കൻ ഗുനിയ",
    options: ["(i) മാത്രം", "(i) & (ii)", "(iii) & (iv)", "(iii) മാത്രം"],
    correctOptionIndex: 0, // Q38: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രമേഹത്തിന്റെ കോംപ്ലിക്കേഷൻ ആയ ഡയബറ്റിക് റെറ്റിനോപ്പതി നിർണ്ണയിക്കുന്നതിനും ചികിത്സിക്കുന്നതിനും സംസ്ഥാന ആരോഗ്യവകുപ്പ് ആരംഭിച്ച പദ്ധതി ഏതാണ്?\n(i) ശ്രുതിമധുരം  (ii) നയനാമൃതം പദ്ധതി  (iii) കരുതൽ ചൈൽഡ് കെയർ  (iv) അമൃതം ആരോഗ്യം",
    options: ["(iv) മാത്രം", "(ii) മാത്രം", "(ii) & (iv)", "(iii) മാത്രം"],
    correctOptionIndex: 1, // Q39: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏത് പാരാമീറ്റർ നിരീക്ഷിക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണമാണ് സ്റ്റാൻഡേർഡൈസ്ഡ് പ്രസിപ്പിറ്റേഷൻ ഇൻഡക്സ് (SPI)?\n(i) വെള്ളപ്പൊക്കം  (ii) വരൾച്ച  (iii) വായുവിന്റെ ഗുണനിലവാരം  (iv) വികിരണങ്ങൾ",
    options: ["(iv) മാത്രം", "(iii) മാത്രം", "(i) മാത്രം", "(ii) മാത്രം"],
    correctOptionIndex: 3, // Q40: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ക്യാൻസറിനുള്ള ഇന്ത്യയിലെ ആദ്യത്തെ ഹോം ഗ്രൗണ്ട് ജീൻതെറാപ്പി ആരംഭിച്ചത് ഏത് സ്ഥലത്താണ്?\n(i) IIT മദ്രാസ്  (ii) IIT ബോംബെ  (iii) IIT ഹൈദരാബാദ്  (iv) IIT ഡൽഹി",
    options: ["(ii)", "(iii)", "(iv)", "(i)"],
    correctOptionIndex: 0, // Q41: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "900 ഗ്രാം പിണ്ഡം വരുന്ന സീൽ ചെയ്ത വാട്ടർപ്രൂഫ് പാക്കറ്റ് P യ്ക്കു 450 cm³ വ്യാപ്തം ഉണ്ട്. 150 ഗ്രാം പിണ്ഡം വരുന്ന വാട്ടർപ്രൂഫ് പാക്കറ്റ് Q ന് 300 cm³ വ്യാപ്തം ഉണ്ട്. ജലത്തിന്റെ സാന്ദ്രത 1000 കി.ഗ്രാം/m³ ആണ്. ഈ രണ്ട് പാക്കറ്റുകളും ജലത്തിൽ ഇട്ടാൽ:",
    options: ["P യും Q വും ജലത്തിൽ പൊങ്ങി കിടക്കും", "P പൊങ്ങി കിടക്കും Q മുങ്ങും", "P മുങ്ങുന്നു Q പൊങ്ങി കിടക്കും", "'P' യും 'Q' വും മുങ്ങി കിടക്കും"],
    correctOptionIndex: 2, // Q42: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ പറയുന്ന പ്രസ്താവനകൾ പരിശോധിക്കുക:\n(i) ശബ്ദത്തിന്റെ ഘോഷം (Loudness) മനുഷ്യന്റെ കാതുകളുടെ സംവേദന ക്ഷമതയെ ആശ്രയിച്ചിരിക്കുന്നു\n(ii) ശബ്ദത്തിന്റെ തീവ്രത (Intensity) മനുഷ്യന്റെ കാതുകളുടെ സംവേദന ക്ഷമതയെ ആശ്രയിക്കുന്നില്ല\n(iii) ശബ്ദത്തിന്റെ ഘോഷം ഒരു ഭൗതിക അളവായി അളക്കാൻ സാധിക്കുന്നതാണ്\n(iv) ശബ്ദത്തിന്റെ തീവ്രത ഒരു ഭൗതിക അളവായി അളക്കാൻ കഴിയില്ല",
    options: ["(i) ഉം (ii) ഉം ശരിയാണ്", "(i), (ii) കൂടാതെ (iii) ഉം ശരിയാണ്", "(i), (ii) കൂടാതെ (iv) ഉം ശരിയാണ്", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്"],
    correctOptionIndex: 0, // Q43: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഭൂകമ്പ തരംഗങ്ങൾ ഭൂമിയുടെ ഉപരിതലത്തിൽ എത്തുന്നതിന് മുൻപ് പ്രഭവ കേന്ദ്രത്തിൽ നിന്നു പുറപ്പെടുന്ന ശബ്ദ തരംഗം താഴെ പറയുന്നതിൽ ഏതാണ്?",
    options: ["അൾട്രാ സൗണ്ട്", "ഇൻഫ്രാ സൗണ്ട്", "ഓഡിയബിൾ സൗണ്ട്", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 1, // Q44: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇന്റർനാഷണൽ ഡാർക്ക് സ്കൈ എന്ന സംഘടന ഇന്റർനാഷണൽ ഡാർക്ക് സ്കൈ വീക്ക് ആയിട്ട് ആചരിക്കുന്നത് എന്നാണ്?",
    options: ["ഏപ്രിൽ മാസത്തിലെ കറുത്തവാവ്", "ഡിസംബർ മാസത്തിലെ കറുത്തവാവ്", "സെപ്തംബർ മാസത്തിലെ കറുത്തവാവ്", "ജനുവരി മാസത്തിലെ കറുത്തവാവ്"],
    correctOptionIndex: 0, // Q45: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2023 ലെ ഭൗതികശാസ്ത്ര നോബൽ സമ്മാന ജേതാക്കൾ:",
    options: [
      "അലെയ്ൻ ആസ്പെക്ട്, ജോൺ ക്ലോസർ, ആന്റൺ സെലിംഗർ",
      "റോജർ പെൻറോസ്, റെയ്ൻഹാർഡ് ജെൻസൽ, ആൻഡ്രിയ എം. ഗെസ്",
      "പിയറി അഗോസ്റ്റിനി, ഫെറങ്ക് ക്രൗസ്, ആൻ എൽ ഹുല്ലിയർ",
      "സ്യൂകുറോ മനാബെ, ക്ലോസ് ഹാസൽമാൻ, ജോർജിയോ പാരിസി",
    ],
    correctOptionIndex: 2, // Q46: C
  },
  // Q47, Q48 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "രക്തത്തിന്റെ pH അല്പം ക്ഷാര സ്വഭാവമുള്ളതാണ്. അതിന്റെ pH തിരിച്ചറിയുക:",
    options: ["5.6", "7", "7.4", "7.8"],
    correctOptionIndex: 2, // Q49: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നതിൽ രാസമാറ്റം ഏതിൽ സംഭവിക്കുന്നു?\n(i) ഐസ് ഉരുകുന്നത്  (ii) മെഴുക് ഉരുകുന്നത്  (iii) ഇരുമ്പ് തുരുമ്പിക്കുന്നത്  (iv) മുട്ട തിളക്കുന്നത്",
    options: ["(i), (ii)", "(i), (iii)", "(ii), (iv)", "(iii), (iv)"],
    correctOptionIndex: 3, // Q50: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹരിത രീതിയിൽ വസ്ത്രങ്ങൾ അലക്കുന്നതിന് ______ പദാർത്ഥം ഉപയോഗിക്കുന്നു.",
    options: ["ഹൈഡ്രജൻ പെറോക്സൈഡ്", "ബ്ലീച്ചിങ് പൗഡർ", "കാർബൺ ഡൈ ഓക്സൈഡ് ദ്രാവകം", "പെട്രോളിയം ഉത്പന്നങ്ങൾ"],
    correctOptionIndex: 0, // Q51: A (revised in Final Key!)
  },
  // Q52 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒളിമ്പിക്സിൽ വ്യക്തിഗത സ്വർണ്ണം നേടിയ ആദ്യ ഇന്ത്യക്കാരൻ:",
    options: ["നീരജ് ചോപ്ര", "സുശീൽ കുമാർ", "അഭിനവ് ബിന്ദ്ര", "രാജ്യവർധൻസിംഗ് റാത്തോഡ്"],
    correctOptionIndex: 2, // Q53: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'നന്തനാർ' എന്ന തൂലികാനാമത്തിൽ അറിയപ്പെടുന്ന സാഹിത്യകാരൻ:",
    options: ["ടി.സി. ജോസഫ്", "പി.കെ. നാരായണൻ", "എം.കെ. മേനോൻ", "പി.സി. ഗോപാലൻ"],
    correctOptionIndex: 3, // Q54: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: '“തന്നതില്ല പരനുള്ളുകാട്ടുവാനൊന്നുമേ നരനുപായമീശ്വരൻ ഇന്നു ഭാഷയിതപൂർണ്ണമിങ്ങഹോ വന്നുപോം പിഴയുമർഥശങ്കയാൽ” – കർത്താവും കൃതിയും:',
    options: [
      "വള്ളത്തോൾ നാരായണമേനോൻ, മഗ്ദലനമറിയം",
      "വള്ളത്തോൾ നാരായണമേനോൻ, ബന്ധനസ്ഥനായ അനിരുദ്ധൻ",
      "കുമാരനാശാൻ, നളിനി",
      "കുമാരനാശാൻ, ചിന്താവിഷ്ടയായ സീത",
    ],
    correctOptionIndex: 2, // Q55: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരള സംസ്ഥാന ചലച്ചിത്ര അക്കാദമി സ്ഥാപിതമായ വർഷം:",
    options: ["1998", "1989", "1994", "1984"],
    correctOptionIndex: 0, // Q56: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ വനിതാ ആനപാപ്പാൻ ആര്?",
    options: ["ഷബ്ന സുലൈമാൻ", "ജയശ്രീ", "നിഭ നമ്പൂതിരി", "പാർബതി ബറുവ"],
    correctOptionIndex: 3, // Q57: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2024-ൽ നടന്ന ലോക്സഭാ തെരഞ്ഞെടുപ്പിൽ വിജയിച്ചതിനെത്തുടർന്ന് മന്ത്രിസ്ഥാനം രാജിവച്ച കേരളത്തിലെ ഏക മന്ത്രി:",
    options: ["കെ.കെ. ശൈലജ", "കെ. രാധാകൃഷ്ണൻ", "വി.എസ്. സുനിൽ കുമാർ", "ടി.എം. തോമസ് ഐസക്"],
    correctOptionIndex: 1, // Q58: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വിവരസാങ്കേതിക നിയമത്തിലെ വകുപ്പ് 66 A ബന്ധപ്പെട്ടിരിക്കുന്ന വിഷയം:",
    options: [
      "ഹാക്കിംഗ്",
      "ആശയവിനിമയ സേവനങ്ങളിലൂടെ അപമാനകരമായ സന്ദേശങ്ങൾ അയയ്ക്കൽ",
      "കമ്പ്യൂട്ടർ സോഴ്സ് ഡോക്യുമെന്റുകൾ ടാമ്പർ ചെയ്യൽ",
      "തിരിച്ചറിയൽ മോഷണം",
    ],
    correctOptionIndex: 1, // Q59: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യാ ഗവൺമെന്റിന്റെ ഉടമസ്ഥതയിലുള്ള ക്ലൗഡ് സർവ്വീസ്:",
    options: ["ഗൂഗിൾ", "ആമസോൺ", "ആപ്പിൾ", "എൻഐസി"],
    correctOptionIndex: 3, // Q60: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "IOT എന്നത്:",
    options: ["ഇൻഫർമേഷൻ ഓഫ് തിങ്സ്", "ഇൻഫർമേഷൻ ഓഫ് ടെക്നോളജി", "ഇന്റർനെറ്റ് ഓഫ് തിങ്സ്", "ഇന്റർനെറ്റ് ഓഫ് ടെക്നോളജി"],
    correctOptionIndex: 2, // Q61: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കൂട്ടത്തിൽ ഒറ്റപ്പെട്ടത്:",
    options: ["ഒറാക്കിൾ", "എം എസ് അക്സസ്", "എം എസ് എക്സൽ", "മൈ എസ്ക്യൂൽ (MySQL)"],
    correctOptionIndex: 0, // Q62: A (revised in Final Key!)
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ലോകത്തിലെ ഏറ്റവും വലിയ കമ്പ്യൂട്ടർ നെറ്റ്‌വർക്ക്:",
    options: ["ലാൻ (LAN)", "മാൻ (MAN)", "പാൻ (PAN)", "വാൻ (WAN)"],
    correctOptionIndex: 3, // Q63: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇതിൽ ഏതാണ് ഒരു ഭരണഘടനാ സ്ഥാപനം?",
    options: ["ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ", "ദേശീയ പട്ടിക ജാതി കമ്മീഷൻ", "ദേശീയ വനിതാ കമ്മീഷൻ", "ദേശീയ ന്യൂനപക്ഷ കമ്മീഷൻ"],
    correctOptionIndex: 1, // Q64: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഗാർഹിക പീഡന നിരോധന നിയമപ്രകാരം മജിസ്ട്രേറ്റിനു പുറപ്പെടുവിക്കാവുന്ന ഉത്തരവുകൾ:\n(i) സംരക്ഷണ ഉത്തരവ്  (ii) താമസ സൗകര്യത്തിനുള്ള ഉത്തരവ്  (iii) നഷ്ടപരിഹാരത്തിനുള്ള ഉത്തരവ്  (iv) കസ്റ്റഡി ഉത്തരവ്",
    options: ["(i) & (ii) മാത്രം", "(iii) മാത്രം", "(i), (ii), (iii) & (iv) ഇവയെല്ലാം", "(iv) മാത്രം"],
    correctOptionIndex: 2, // Q65: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വിവരാവകാശ നിയമപ്രകാരം കേന്ദ്ര മുഖ്യ വിവരാവകാശ കമ്മീഷണറെ നിയമിക്കുന്നത്:",
    options: ["പ്രധാനമന്ത്രി", "ചീഫ് ജസ്റ്റിസ്", "പ്രസിഡന്റ്", "ഇവരാരുമല്ല"],
    correctOptionIndex: 2, // Q66: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ പറയുന്നതിൽ ഉപഭോക്തൃ സംരക്ഷണ നിയമം (2019) പ്രകാരം പുതുതായി ഉൾക്കൊള്ളിച്ചത് ഏത്?\n(i) ഇ-കോമേഴ്സ്  (ii) ഓൺലൈൻ പരാതി നൽകൽ  (iii) പരാതിക്കാരൻ താമസിക്കുന്ന സ്ഥലത്തു പരാതി നൽകൽ  (iv) മധ്യസ്ഥതയിലൂടെ തർക്കപരിഹാരം",
    options: ["(i) & (ii) മാത്രം", "(iii) മാത്രം", "(iv) മാത്രം", "(i), (ii), (iii) & (iv) ഇവയെല്ലാം"],
    correctOptionIndex: 3, // Q67: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പോക്സോ നിയമപ്രകാരം ശരിയല്ലാത്ത പ്രസ്താവനയേത്?",
    options: [
      "കേസുമായി ബന്ധപ്പെട്ട കുട്ടിയുടെ വ്യക്തിത്വം വെളിപ്പെടുത്താൻ പാടില്ല",
      "മൊഴിയെടുക്കുന്നതു കുട്ടിയുടെ താമസസ്ഥലത്തു വച്ചായിരിക്കണം",
      "പോലീസ് മൊഴിയെടുക്കുമ്പോൾ യൂണിഫോമിൽ ആയിരിക്കണം",
      "ഒരു കാരണവശാലും കുട്ടിയെ രാത്രി തടങ്കലിൽ വെക്കാൻ പാടില്ല",
    ],
    correctOptionIndex: 2, // Q68: C
  },
  // Q69 deleted ('X')
  {
    subjectCode: "current-affairs",
    questionMl: "ദേശീയ ന്യൂനപക്ഷ കമ്മീഷൻ അധ്യക്ഷൻ (2024):",
    options: ["ശ്രീമതി സ്മൃതി സുബിൻ ഇറാനി", "ശ്രീ. ഇഖ്ബാൽ സിംഗ് ലാൽപുര", "ശ്രീ. സയ്യദ് ഷഹ്സാദി", "ശ്രീ. എ. അബ്ദുൽ റഷീദ്"],
    correctOptionIndex: 1, // Q70: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "മൂന്നര മീറ്റർ നീളമുള്ള കമ്പി രണ്ടായി മുറിച്ച്, ഒരു കഷണം വളച്ചൊരു സമചതുരവും മറുകഷണം വളച്ചൊരു സമഭുജത്രികോണവും ഉണ്ടാക്കണം. സമചതുരത്തിന്റെയും സമഭുജത്രികോണത്തിന്റെയും വശങ്ങൾക്ക് ഒരേ നീളമാണ്. എങ്കിൽ വശത്തിന്റെ നീളം എത്ര?",
    options: ["40 സെ.മീ.", "50 സെ.മീ.", "55 സെ.മീ.", "60 സെ.മീ."],
    correctOptionIndex: 1, // Q71: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഗാന്ധിജയന്തിക്ക് 30% വിലക്കിഴിവ് അനുവദിച്ചപ്പോൾ ഒരാൾ 3,500 രൂപ കൊടുത്ത് ഖാദി വസ്ത്രങ്ങൾ വാങ്ങി. എത്ര രൂപ വിലയുള്ള വസ്ത്രങ്ങളാണ് അയാൾക്ക് കിട്ടിയത്?",
    options: ["5,000", "5,500", "6,000", "4,800"],
    correctOptionIndex: 0, // Q72: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "അച്ചുവിന്റെ വീടിന്റെ ചുമർ തേയ്ക്കുന്നതിന് സിമന്റും മണലും 1 : 5 എന്ന അംശബന്ധത്തിലാണ് ഉപയോഗിച്ചത്. ഇതിനായി 45 ചാക്ക് സിമന്റ് വാങ്ങി. എത്ര ചാക്ക് മണൽ വാങ്ങണം?",
    options: ["450", "325", "250", "225"],
    correctOptionIndex: 3, // Q73: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ചതുരത്തിന്റെ ചുറ്റളവ് 26 സെ.മീ. ആണ്. ഈ ചതുരത്തിന്റെ നീളം രണ്ട് മടങ്ങും വീതി 3 മടങ്ങുമാക്കി മറ്റൊരു ചതുരം വരച്ചപ്പോൾ ചുറ്റളവ് 62 സെ.മീ. ആയി. എങ്കിൽ ആദ്യത്തെ ചതുരത്തിന്റെ നീളം എത്ര?",
    options: ["16", "13", "10", "8"],
    correctOptionIndex: 3, // Q74: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "840 കി.മീ./മണിക്കൂർ വേഗതയിൽ സഞ്ചരിക്കുന്ന ഒരു വിമാനത്തിന് 5040 കി.മീ. സഞ്ചരിക്കാൻ എത്ര സമയം വേണം?",
    options: ["6 മണിക്കൂർ", "6 മണിക്കൂർ 30 മിനിറ്റ്", "8 മണിക്കൂർ", "7 മണിക്കൂർ 30 മിനിറ്റ്"],
    correctOptionIndex: 0, // Q75: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "രവിയ്ക്ക് വീണയേക്കാൾ 10 വയസ്സ് കൂടുതലാണ്. അടുത്ത വർഷം രവിയുടെ വയസ്സ് വീണയുടെ വയസ്സിന്റെ രണ്ട് മടങ്ങാകും. എങ്കിൽ രവിയുടെ ഇപ്പോഴത്തെ വയസ്സ് എത്ര?",
    options: ["19", "18", "20", "21"],
    correctOptionIndex: 0, // Q76: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "2025 ഏപ്രിൽ മാസത്തിലെ ആദ്യ ദിവസം ബുധനാഴ്ച ആയാൽ അവസാന ദിവസം ______ ആയിരിക്കും.",
    options: ["തിങ്കൾ", "ബുധൻ", "വ്യാഴം", "വെള്ളി"],
    correctOptionIndex: 2, // Q77: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "അടുത്ത പദം കണ്ടെത്തുക: BEG, JMO, RUW, ______",
    options: ["YCE", "ZCE", "YBD", "ZBD"],
    correctOptionIndex: 1, // Q78: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "A, X ന്റെ സഹോദരിയും X, Y യുടെ മകളും, Y, Z ന്റെ മകളും ആണെങ്കിൽ A യുടെ ആരാണ് Z?",
    options: ["അമ്മ", "അമ്മാവൻ", "അമ്മമ്മ", "സഹോദരി"],
    correctOptionIndex: 2, // Q79: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ക്ലോക്കിലെ സമയം 4.10 ആകുമ്പോൾ മണിക്കൂർ-മിനിറ്റ് സൂചികൾക്കിടയിലെ കോണളവ് എത്രയായിരിക്കും?",
    options: ["60", "65", "70", "75"],
    correctOptionIndex: 1, // Q80: B
  },
  {
    subjectCode: "general-english",
    questionMl: "Neither Mr. Gupta's sons nor his daughter ______ to the gym regularly.",
    options: ["gone", "go", "going", "goes"],
    correctOptionIndex: 3, // Q81: D
  },
  {
    subjectCode: "general-english",
    questionMl: "If she called me, I ______ the party.",
    options: ["attended", "would attend", "will attend", "would have attended"],
    correctOptionIndex: 1, // Q82: B
  },
  {
    subjectCode: "general-english",
    questionMl: "______ boy who talked to me yesterday, turned out to be my old neighbour's son.",
    options: ["an", "a", "those", "the"],
    correctOptionIndex: 3, // Q83: D
  },
  {
    subjectCode: "general-english",
    questionMl: "I would rather have tea ______ coffee.",
    options: ["than", "to", "for", "but"],
    correctOptionIndex: 0, // Q84: A
  },
  {
    subjectCode: "general-english",
    questionMl: "I am older than you, ______?",
    options: ["isn't I?", "am I?", "are I?", "aren't I?"],
    correctOptionIndex: 3, // Q85: D
  },
  {
    subjectCode: "general-english",
    questionMl: "Little Ann always ______ to her older brother.",
    options: ["looks upto", "looks into", "looks out", "looks around"],
    correctOptionIndex: 0, // Q86: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Diana's shoes were the perfect ______ to her entire outfit.",
    options: ["compliment", "complement", "implement", "instrument"],
    correctOptionIndex: 1, // Q87: B
  },
  {
    subjectCode: "general-english",
    questionMl: "The company gives bonus to its employees only ______ because the management is not very generous.",
    options: ["every now and then", "to miss the boat", "once in a blue moon", "to sit on the fence"],
    correctOptionIndex: 2, // Q88: C
  },
  {
    subjectCode: "general-english",
    questionMl: "Substitute with suitable word: Susan doesn't go to church as she calls herself as someone who doesn't believe in the existence of God.",
    options: ["theist", "pantheist", "polytheist", "atheist"],
    correctOptionIndex: 3, // Q89: D
  },
  {
    subjectCode: "general-english",
    questionMl: 'Which of the following has the same meaning as "Complete"?',
    options: ["hole", "hall", "whole", "haul"],
    correctOptionIndex: 2, // Q90: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "ശരിയായ വാക്യമേത്?",
    options: [
      "യഥാസമയത്ത് എത്തിച്ചേർന്നു",
      "ഓരോ വീടുതോറും കയറി പ്രചാരണം നടത്തി",
      "ഇന്നലെ തുടങ്ങിയ മഴ ഇതുവരെ നിലച്ചിട്ടില്ല",
      "ഒരു പക്ഷേ ഞാൻ വന്നെന്നു വരാം",
    ],
    correctOptionIndex: 2, // Q91: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "ശരിയല്ലാത്ത രൂപമേത്?",
    options: ["ജാഡ്യം", "ജഡത", "ജഡത്വം", "ജാഡ്യത"],
    correctOptionIndex: 3, // Q92: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "'മകൾ' എന്ന് അർത്ഥമുള്ള പദമേത്?",
    options: ["സ്നുഷ", "ജനി", "തനയ", "സ്നുത"],
    correctOptionIndex: 2, // Q93: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "രവം - വിപരീതപദമെഴുതുക:",
    options: ["നിരവം", "ആരവം", "അഹോരവം", "ആരാവം"],
    correctOptionIndex: 0, // Q94: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "അന്തഃ + ഛിദ്രം - ചേർത്തെഴുതുമ്പോൾ:",
    options: ["അന്തച്ഛിദ്രം", "അന്തശ്ഛിദ്രം", "അന്തഛിദ്രം", "അന്തശ്ചിദ്രം"],
    correctOptionIndex: 1, // Q95: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "ജ്ഞാനത്തിൽ ഇച്ഛയുള്ളവൻ - ഒറ്റപ്പദമേത്?",
    options: ["ജിഗീഷുഃ", "ജിഗമിഷുഃ", "ജിഘാംസുഃ", "ജിജ്ഞാസുഃ"],
    correctOptionIndex: 3, // Q96: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "കിങ്കരൻ - സ്ത്രീലിംഗമെഴുതുക:",
    options: ["കിങ്കണി", "കിങ്കരി", "കിങ്കവി", "കിങ്കിര"],
    correctOptionIndex: 1, // Q97: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "അലിംഗ ബഹുവചനത്തിന് ഉദാഹരണമെഴുതുക:",
    options: ["മിടുക്കർ", "അമ്മമാർ", "പിതാക്കൾ", "ഭട്ടർ"],
    correctOptionIndex: 0, // Q98: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "വാങ്മയം പിരിച്ചെഴുതുമ്പോൾ:",
    options: ["വാഗ് + മയം", "വാക് + മയം", "വാങ് + മയം", "വാക്ക് + മയം"],
    correctOptionIndex: 1, // Q99: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'നിസ്സഹായന്മാരെ ഉപദ്രവിക്കരുത്' - എന്ന് അർത്ഥം വരുന്ന പഴഞ്ചൊല്ല് ഏത്?",
    options: [
      "കുടിക്കുന്ന വെള്ളത്തിൽ കോലിട്ടിളക്കരുത്",
      "പിടിച്ചിടത്ത് ഒടിക്കരുത്",
      "ഉണ്ട ചോറ്റിൽ കല്ലിടരുത്",
      "കുരുടന്മാരോടരുത്",
    ],
    correctOptionIndex: 3, // Q100: D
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
