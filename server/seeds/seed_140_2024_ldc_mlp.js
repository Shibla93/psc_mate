import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2024 MLP/IDK (140/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "LDC 2024 MLP/IDK (140/2024-M) — Official PYQ Mock Test (93 Qs)";

// Extracted visually from 140 ldc malapuram.pdf (Code A) with Official FINAL Answer Key (page 14).
// Excluded: Q23, Q50, Q51, Q62, Q66, Q83 ('X' deleted in Final Key Code A), and Q95 (missing underline in source PDF).
// Revised Final Key answers applied: Q13 = C, Q65 = D.
const QUESTIONS = [
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഗുരുവായൂർ സത്യാഗ്രഹവുമായി ബന്ധപ്പെട്ട് തന്നിരിക്കുന്ന പ്രസ്താവനകളുടെ അടിസ്ഥാനത്തിൽ ശരിയായ ഉത്തരം കണ്ടെത്തുക.\nI. മന്നത്ത് പത്മനാഭൻ അധ്യക്ഷനും കെ. കേളപ്പൻ സെക്രട്ടറിയുമായി ഒരു സത്യാഗ്രഹ കമ്മിറ്റി രൂപീകരിച്ചു.\nII. ഗാന്ധിജിയുടെ അനുവാദത്തോടെ കെ. കേളപ്പൻ 1932 സെപ്റ്റംബർ 22-നു ക്ഷേത്രനടയിൽ ഉപവാസം ആരംഭിച്ചു.\nIII. ഗാന്ധിജിയുടെ നിർദ്ദേശപ്രകാരം 1932 ഒക്ടോബർ 2-ന് കേളപ്പൻ ഉപവാസം അവസാനിപ്പിച്ചു.\nIV. പയ്യന്നൂരിൽ നിന്ന് ഗുരുവായൂരിലേക്ക് കേളപ്പന്റെ നേതൃത്വത്തിൽ ഒരു കാൽനട സമര പ്രചാരണ ജാഥ പുറപ്പെട്ടു.",
    options: ["I, II, IV", "I, II, III", "II, III, IV", "I, III, IV"],
    correctOptionIndex: 1, // Q1: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഐക്യ കേരള പ്രസ്ഥാനവുമായി ബന്ധപ്പെട്ട് തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ നിന്ന് ശരിയായവ തിരഞ്ഞെടുത്തെഴുതുക.\nI. 1947-ൽ തൃശ്ശൂരിൽ വച്ച് കെ. കേളപ്പന്റെ അധ്യക്ഷതയിൽ ഐക്യ കേരള സമ്മേളനം നടന്നു.\nII. 1949-ജൂലൈ 1-നു നടന്ന തിരുക്കൊച്ചി സംയോജനം ഐക്യ കേരളത്തിന്റെ ആദ്യപടിയായി കണക്കാക്കപ്പെട്ടു.\nIII. സർദാർ കെ. എം. പണിക്കർ അധ്യക്ഷനായി ഒരു സംസ്ഥാന പുന:സംഘടന കമ്മീഷൻ രൂപീകൃതമായി.\nIV. 1956 നവംബർ 1-ന് ഐക്യ കേരളം നിലവിൽ വന്നു.",
    options: ["I, II, IV", "I, II, III", "II, III, IV", "I, III, IV"],
    correctOptionIndex: 0, // Q2: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "അമേരിക്കൻ സ്വാതന്ത്ര്യ സമരവുമായി ബന്ധപ്പെട്ട് തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ നിന്ന് ശരിയായവ തിരഞ്ഞെടുത്തെഴുതുക.\nI. ബ്രിട്ടനെതിരായുള്ള കോളനിക്കാരുടെ ആക്ഷേപത്തിന് പ്രധാനകാരണം മെർക്കന്റലിസം എന്ന സാമ്പത്തിക സിദ്ധാന്തം ആയിരുന്നു.\nII. മനുഷ്യരെല്ലാം സ്വതന്ത്രരായി ജനിക്കുകയും സമന്മാരായി വർത്തിക്കുകയും ചെയ്യുക.\nIII. 1764-ൽ ബ്രിട്ടീഷ് പാർലമെന്റ് പഞ്ചസാര ആക്ട് പാസാക്കി.\nIV. ബ്രിട്ടീഷ് ധനകാര്യ മന്ത്രിയായിരുന്ന ചാൾസ് ടൗൺ ഷെൽസ് അമേരിക്കൻ ഇറക്കുമതി ചുങ്ക നിയമം പാസാക്കി.",
    options: ["I, II, III", "I, III, IV", "II, III, IV", "I, II, IV"],
    correctOptionIndex: 1, // Q3: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "അഡോൾഫ് ഹിറ്റ്ലറുമായി ബന്ധപ്പെട്ട് തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ നിന്ന് ശരിയായവ തിരഞ്ഞെടുത്തെഴുതുക.\nI. ഹിറ്റ്ലർ രചിച്ച നാസിസത്തിന്റെ സുവിശേഷ ഗ്രന്ഥമാണ് 'മെയിൻ കാഫ്'.\nII. 1934-ൽ ഹിറ്റ്ലർ ചാൻസിലർ സ്ഥാനവും പ്രസിഡന്റ് സ്ഥാനവും ഏകീകരിച്ച് മൂന്നാം ജർമ്മൻ സാമ്രാജ്യം സ്ഥാപിച്ചു.\nIII. ഹിറ്റ്ലർ രൂപീകരിച്ച സന്നദ്ധ സേന ആയിരുന്നു ബ്ലാക്ക് ഷർട്ടുകൾ.\nIV. ഹിറ്റ്ലർ ചാരവൃത്തിക്ക് വേണ്ടി വിദഗ്ധ പരിശീലനം കൊടുത്തവരായിരുന്നു എലൈറ്റ് ഗാർഡ് (എസ്. എസ്.).",
    options: ["I, II, III", "II, III, IV", "I, III, IV", "I, II, IV"],
    correctOptionIndex: 3, // Q4: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഗാന്ധിജിയുടെ ആദ്യകാല സമരങ്ങളുടെ കൂട്ടത്തിൽ നിന്ന് ശരിയായ ഉത്തരം കണ്ടെത്തുക.\nI. ബർദോളി  II. ചമ്പാരൻ  III. ഖേഡ  IV. അഹമ്മദാബാദ്",
    options: ["II, III, IV", "I, III, IV", "I, II, III", "I, II, IV"],
    correctOptionIndex: 0, // Q5: A
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "77-ാമത് കാൻ ഫിലിം ഫെസ്റ്റിവലിനെ അടിസ്ഥാനമാക്കി ശരിയായവ തിരഞ്ഞെടുത്ത് എഴുതുക:\nI. മികച്ച നടൻ - ജെസ്സി പ്ലെമോൺസ്  II. മികച്ച നടി - എമിലിയ പെരസ്  III. ജൂറി പ്രൈസ് - എമിലിയ പെരസ്  IV. മികച്ച സംവിധായകൻ - മിഗ്വൽ ഗോമസ്",
    options: ["I, II, III", "I, III, IV", "II, III, IV", "I, II, III, IV (എല്ലാം ശരി)"],
    correctOptionIndex: 3, // Q6: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹരിതഗൃഹവാതകങ്ങൾ നിയന്ത്രിക്കുന്നതിനായുള്ള ആഗോളശ്രമങ്ങളിൽ ഏറ്റവും പ്രധാനമായ പ്രോട്ടോക്കോൾ ഏതാണ്?",
    options: ["നഗോയ പ്രോട്ടോക്കോൾ", "കാർട്ടജീന പ്രോട്ടോക്കോൾ", "ക്യോട്ടോ പ്രോട്ടോക്കോൾ", "റാംസർ കൺവെൻഷൻ"],
    correctOptionIndex: 2, // Q7: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ആനർ, ഗിർന ഏത് നദിയുടെ പ്രധാന പോഷക നദികളാണ്?",
    options: ["ഗോദാവരി", "കാവേരി", "നർമദ", "താപ്തി"],
    correctOptionIndex: 3, // Q8: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "1959-ൽ റഷ്യയുടെ സാങ്കേതിക സഹായത്തോടെ സ്ഥാപിച്ച ഇരുമ്പുരുക്കുശാല ഇന്ത്യയിൽ എവിടെയാണ് സ്ഥിതി ചെയ്യുന്നത്?",
    options: ["ദുർഗ്", "ദുർഗാപൂർ", "സുന്ദർഗഡ്", "ബൊക്കാറോ"],
    correctOptionIndex: 0, // Q9: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "രാത്രികാലങ്ങളിൽ പർവ്വതപ്രദേശങ്ങളിൽ നിന്നും താഴ്വാരത്തേക്ക് വീശുന്ന കാറ്റിന്റെ പേരെന്ത്?",
    options: ["കരക്കാറ്റ്", "പർവതക്കാറ്റ്", "താഴ്വാരക്കാറ്റ്", "കടൽക്കാറ്റ്"],
    correctOptionIndex: 1, // Q10: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ധരാതലീയ ഭൂപടങ്ങളിൽ വടക്ക്-തെക്ക് ദിശയിൽ വരച്ചിട്ടുള്ള രേഖകളെ ______ എന്ന് അറിയപ്പെടുന്നു.",
    options: ["ഈസ്റ്റിങ്സ്", "കോണ്ടൂർ രേഖകൾ", "ഫോം ലൈൻ", "നോർത്തിങ്സ്"],
    correctOptionIndex: 0, // Q11: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കർണാടകയിലെ ആദിചുഞ്ചനഗിരി പക്ഷി സങ്കേതം ഏത് പക്ഷിയുമായാണ് ബന്ധപ്പെട്ടത്?",
    options: ["മീൻകൊത്തിച്ചാത്തൻ", "മയിൽ", "വയൽക്കോത്തി", "കഴുകൻ"],
    correctOptionIndex: 1, // Q12: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ ഇന്ത്യയിൽ നിലനിന്ന ഭൂവുടമാ സമ്പ്രദായം:\na. സെമിന്ദാരി സമ്പ്രദായം  b. റയട്ട്വാരി സമ്പ്രദായം  c. ഫ്യൂഡൽ സമ്പ്രദായം  d. മഹൽവാരി സമ്പ്രദായം",
    options: ["a മാത്രം ശരി", "a, b, d മാത്രം ശരി", "എല്ലാം ശരിയാണ്", "a, b, c മാത്രം ശരി"],
    correctOptionIndex: 2, // Q13: C (revised in Final Key!)
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു ദ്വിമേഖലാ (Two Sector) സമ്പദ്വ്യവസ്ഥയിൽ ഉൾപ്പെടുന്ന മേഖലകളെ സംബന്ധിച്ച ശരിയായ ജോടി കണ്ടെത്തുക.",
    options: ["കുടുംബങ്ങൾ – ഗവൺമെന്റ്", "കുടുംബങ്ങൾ – വിദേശമേഖല", "കുടുംബങ്ങൾ – സംരംഭങ്ങൾ", "സംരംഭങ്ങൾ – ഗവൺമെന്റ്"],
    correctOptionIndex: 2, // Q14: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ തൃതീയമേഖലയിൽ ഉൾപ്പെടുന്ന സേവനം:",
    options: ["ഖനനം", "നിർമ്മാണ പ്രവർത്തനം", "വാർത്താവിനിമയം", "മൃഗപരിപാലനം"],
    correctOptionIndex: 2, // Q15: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ദൃഢപ്രസ്താവന (A) : രണ്ടാം പഞ്ചവത്സര പദ്ധതി അടിസ്ഥാന ഘടന വ്യവസായങ്ങളിലുള്ള പൊതുമേഖലാ നിക്ഷേപത്തിന് ഊന്നൽ കൊടുത്തു.\nകാരണം (R) : ഇന്ത്യയിലെ സ്വകാര്യമേഖല ദുർബലവും, വൻകിട നിക്ഷേപം നടത്തുന്നതിനോ, നിക്ഷേപസമാഹരണം നടത്തുന്നതിനോ ഉള്ള ശേഷിയും പ്രാപ്തിയും ഉള്ളതായിരുന്നില്ല.",
    options: [
      "'A' യും 'R' ഉം ശരിയാണ്, കൂടാതെ 'R' കൃത്യമായ വിശദീകരണമാണ്",
      "'A' യും 'R' ഉം ശരിയാണ്, പക്ഷേ 'R' കൃത്യമായ വിശദീകരണമല്ല",
      "'A' ശരിയാണ്, പക്ഷേ 'R' ശരിയല്ല",
      "'A' ശരിയല്ല, പക്ഷേ 'R' ശരിയാണ്",
    ],
    correctOptionIndex: 0, // Q16: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചേരുംപടി ചേർക്കുക:\na. പ്രധാനമന്ത്രി ജൻധൻയോജന  b. പ്രധാനമന്ത്രി കൗശൽ വികാസ് യോജന  c. രാഷ്ട്രീയ ഗ്രാമസ്വരാജ് അഭിയാൻ  d. PM ഗ്രാമസഡക് യോജന\n1. ഹ്രസ്വകാല തൊഴിൽ പരിശീലനം  2. ഗ്രാമീണ റോഡ് വികസനം  3. ഗ്രാമീണ ഊർജ്ജ സംരക്ഷണം  4. പഞ്ചായത്തീരാജ് സംവിധാനത്തെ ശക്തിപ്പെടുത്തൽ  5. സാർവ്വത്രിക ബാങ്കിംഗ് സേവനം",
    options: ["a-5, b-1, c-4, d-3", "a-4, b-1, c-2, d-5", "a-5, b-1, c-4, d-2", "a-3, b-5, c-1, d-4"],
    correctOptionIndex: 2, // Q17: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിലെ മില്ലറ്റ്സ് ഉല്പാദനത്തിൽ മുൻപന്തിയിൽ നിൽക്കുന്നത് ഏത് സംസ്ഥാനമാണ്?",
    options: ["പഞ്ചാബ്", "ഹരിയാന", "മഹാരാഷ്ട്ര", "രാജസ്ഥാൻ"],
    correctOptionIndex: 3, // Q18: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "PM-സൂര്യഘർ മുഫ്തി ബിജ്ലി യോജന പദ്ധതിയുമായി അനുയോജ്യമല്ലാത്ത പ്രസ്താവന ഏത്?",
    options: [
      "ഇന്ത്യയിലെ കുടുംബങ്ങൾക്ക് സൗജന്യ നിരക്കിൽ വൈദ്യുതി ലഭ്യമാക്കാൻ തുടങ്ങിയ പദ്ധതി.",
      "ഈ പദ്ധതി പ്രകാരം വീടുകളുടെ മുകളിൽ സോളാർ പാനൽ വെക്കാൻ സബ്സിഡി നൽകുന്നു.",
      "പദ്ധതി പ്രകാരം ഒരു കോടി കുടുംബങ്ങൾക്ക് ഗുണം ലഭിക്കുമെന്ന് പ്രതീക്ഷിക്കുന്നു.",
      "സോളാർ പാനൽ സ്ഥാപിക്കുന്നതിന്റെ മുഴുവൻ ചെലവും ഈ പദ്ധതി പ്രകാരം കുടുംബങ്ങൾക്ക് ലഭിക്കുന്നു.",
    ],
    correctOptionIndex: 3, // Q19: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ ഭരണഘടനയുടെ ആമുഖത്തിനു ആധാരമായി മാറിയ ലക്ഷ്യപ്രമേയത്തിനെ സംബന്ധിക്കുന്ന ശരിയായ പ്രസ്താവന:\n1. നെഹ്റുവും അംബേദ്കറും കൂടി അവതരിപ്പിച്ചു.  2. അംബേദ്കർ ഡ്രാഫ്റ്റിംഗ് കമ്മിറ്റിയിൽ അവതരിപ്പിച്ചു.  3. നെഹ്റു ആണ് ലക്ഷ്യപ്രമേയം അവതരിപ്പിച്ചത്.  4. ലക്ഷ്യപ്രമേയം 1947-ൽ ഭരണഘടനാ നിർമ്മാണ സമിതിയിൽ പാസ്സാക്കപ്പെട്ടു.",
    options: ["3 ഉം 4 ഉം ശരി", "1 ഉം 2 ഉം ശരി", "1 മാത്രം ശരി", "2 ഉം 4 ഉം ശരി"],
    correctOptionIndex: 0, // Q20: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ ഭരണഘടനയുമായി ബന്ധപ്പെട്ട 8 പ്രധാന കമ്മിറ്റികളുടെ അധ്യക്ഷന്മാർ ശരിയായത് ഏതൊക്കെ?\n1. യൂണിയൻ പവേഴ്സ് കമ്മിറ്റി - നെഹ്റു  2. യൂണിയൻ കോൺസ്റ്റിട്യൂഷൻ കമ്മിറ്റി - നെഹ്റു  3. പ്രൊവിഷൻ കോൺസ്റ്റിട്യൂഷൻ കമ്മിറ്റി - അംബേദ്കർ  4. റൂൾസ് ഓഫ് പ്രൊസീജിയർ കമ്മിറ്റി - Dr. രാജേന്ദ്ര പ്രസാദ്",
    options: ["3 ശരി", "4 ശരി", "1 മുതൽ 4 വരെ ശരി", "1 ഉം 2 ഉം 4 ഉം ശരി"],
    correctOptionIndex: 3, // Q21: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യയിലെ പൗരത്വത്തെ സംബന്ധിക്കുന്ന ശരിയായ പ്രസ്താവന ഇവയിൽ ഏതാണ്?\n1. പാർട്ട് രണ്ടിൽ ആർട്ടിക്കിൾ 5 മുതൽ 11 വരെയുള്ള ഭാഗങ്ങളിൽ പൗരത്വത്തെ കുറിച്ച് പറയുന്നു.\n2. 1955-ലെ പൗരത്വ നിയമം അനുസരിച്ചു നാലു രീതിയിൽ പൗരത്വം നഷ്ടപ്പെടാം.\n3. 1955-ലെ പൗരത്വ നിയമം അനുസരിച്ചു മൂന്ന് രീതിയിൽ പൗരത്വം നഷ്ടപ്പെടാം.\n4. 1955-ലെ നിയമം അനുസരിച്ചു രജിസ്ട്രേഷൻ വഴി മൂന്ന് രീതിയിൽ മാത്രം പൗരത്വം നേടാം.",
    options: ["1 മുതൽ 4 വരെ ശരി", "2 ഉം 4 ഉം ശരി", "1 ഉം 3 ഉം ശരി", "1 ഉം 4 ഉം ശരി"],
    correctOptionIndex: 2, // Q22: C
  },
  // Q23 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl:
      "42-ാം ഭരണഘടനാ ഭേദഗതിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഇവയിൽ ഏതാണ്?\n1. PART IVA ഭരണഘടനയോടു കൂട്ടിച്ചേർത്തു.\n2. ലോകസഭയുടെ കാലാവധി നീട്ടി.\n3. ഏഴാം പട്ടികയിൽ നിന്ന് പത്തു വിഷയങ്ങളെ കൺകറന്റ് ലിസ്റ്റിലേക്ക് മാറ്റി.\n4. മിനി ഭരണഘടന എന്ന് വിളിക്കുന്നില്ല.",
    options: ["1 ഉം 2 ഉം ശരി", "1 മാത്രം ശരി", "1 മുതൽ 4 വരെ ശരി", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 0, // Q24: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇന്ത്യയിലെ ഇപ്പോഴത്തെ (2024) പെട്രോളിയം പ്രകൃതി വാതക വകുപ്പുകൾ കൈകാര്യം ചെയ്യുന്ന കാബിനറ്റ് മന്ത്രി ആരാണ്?",
    options: ["ശ്രീ. കിഷൻ റെഡ്ഡി", "ശ്രീ. സി. ആർ. പാട്ടീൽ", "ശ്രീ. ഹർദീപ് സിംഗ് പുരി", "ശ്രീ. പിയൂഷ് ഗോയൽ"],
    correctOptionIndex: 2, // Q25: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2024-ൽ നടന്ന ലോകസഭാ തെരഞ്ഞെടുപ്പ് എത്രാമത്തെ തെരഞ്ഞെടുപ്പ് ആയിരുന്നു?",
    options: ["പതിനേഴാമത്തെ", "പതിനാറാമത്തെ", "പതിനഞ്ചാമത്തെ", "പതിനെട്ടാമത്തെ"],
    correctOptionIndex: 3, // Q26: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരള സംസ്ഥാനത്ത് വയോജന നയം നടപ്പിലാക്കുന്നതിന്റെ ഭാഗമായി വയോജനങ്ങളുടെ ആരോഗ്യ സംരക്ഷണ പരിപാലനത്തിന് കേരള സാമൂഹ്യ സുരക്ഷാ മിഷൻ ആരംഭിച്ച നൂതന പദ്ധതിയാണ്:",
    options: ["സ്നേഹപൂർവ്വം", "സ്നേഹസാന്ത്വനം", "സമാശ്വാസം", "വയോമിത്രം"],
    correctOptionIndex: 3, // Q27: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ സംസ്ഥാന ധനകാര്യ കമ്മീഷനുമായി ബന്ധപ്പെട്ട യോജിക്കുന്ന പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\ni. തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങളുടെ സാമ്പത്തിക സ്ഥിതി അവലോകനം ചെയ്ത് ശുപാർശകൾ സമർപ്പിക്കാൻ നിയുക്തമായതാണ്.\nii. സംസ്ഥാന ധനകാര്യ കമ്മീഷനെ നിയമിക്കുന്നത് ഗവർണർ ആണ്.\niii. ഭരണഘടനയുടെ 42-ാം ഭേദഗതി പ്രകാരമാണ് സംസ്ഥാന ധനകാര്യ കമ്മീഷൻ നിലവിൽ വന്നത്.",
    options: ["i മാത്രം", "i, ii മാത്രം", "ii, iii മാത്രം", "ഇവയെല്ലാം"],
    correctOptionIndex: 1, // Q28: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ആദ്യത്തെ സമ്പൂർണ്ണ സൗരോർജ്ജ വിമാനത്താവളം എന്നറിയപ്പെടുന്നത് ഇന്ത്യയിലെ ഏത് വിമാനത്താവളമാണ്?",
    options: ["കണ്ണൂർ", "കൊച്ചി", "ന്യൂഡൽഹി", "ചെന്നൈ"],
    correctOptionIndex: 1, // Q29: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മഹാത്മാഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതി ഒരു സാമ്പത്തിക വർഷം എത്ര തൊഴിൽ ദിവസങ്ങൾ ഉറപ്പു നൽകുന്നു?",
    options: ["180", "150", "100", "90"],
    correctOptionIndex: 2, // Q30: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "കേരള സംസ്ഥാന സർക്കാർ രൂപീകരിച്ച ഹരിത കേരളം മിഷന്റെ ബ്രാൻഡ് അംബാസിഡർ ആരാണ്?",
    options: ["മോഹൻലാൽ", "ശോഭന", "കെ. ജെ. യേശുദാസ്", "കെ. എസ്. ചിത്ര"],
    correctOptionIndex: 2, // Q31: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2024-ൽ പ്രഖ്യാപിച്ച 70-ാമത് ദേശീയ ചലച്ചിത്ര അവാർഡുകളിൽ മികച്ച ഫീച്ചർ ഫിലിം ആയി തിരഞ്ഞെടുക്കപ്പെട്ട സിനിമ ഏതാണ്?",
    options: ["ആട്ടം", "കാന്താര", "ആടുജീവിതം", "തിരുച്ചിത്രമ്പലം"],
    correctOptionIndex: 0, // Q32: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സംസ്ഥാനങ്ങളിൽ മുഖ്യ വിവരാവകാശ കമ്മീഷണറെ നിയമിക്കുന്നത് ആരാണ്?",
    options: ["പ്രസിഡന്റ്", "മുഖ്യമന്ത്രി", "ഗവർണർ", "കേന്ദ്ര വിവരാവകാശ കമ്മീഷണർ"],
    correctOptionIndex: 2, // Q33: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മനുഷ്യ ഹൃദയത്തെ പൊതിഞ്ഞു കാണുന്ന ഇരട്ടസ്തരമുള്ള ആവരണം:",
    options: ["പെരികാർഡിയം", "മയലിൻ ഉറ", "പ്ലൂറ സ്തരം", "പ്ലാസ്മ സ്തരം"],
    correctOptionIndex: 0, // Q34: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "നിപ്പ അസുഖം ഉണ്ടാക്കുന്ന രോഗാണു ഏത്?",
    options: ["വൈറസ്", "ബാക്ടീരിയ", "ഫംഗസ്", "പ്രോട്ടോസോവ"],
    correctOptionIndex: 0, // Q35: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹരിതഗൃഹവാതകത്തിന് ഉദാഹരണമല്ലാത്തതേത്?",
    options: ["CO₂", "മീഥേൻ", "ഓക്സിജൻ", "നൈട്രസ് ഓക്സൈഡ്"],
    correctOptionIndex: 2, // Q36: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മാരകരോഗങ്ങൾ ബാധിച്ച കുട്ടികൾക്ക് സൗജന്യചികിത്സ ലഭ്യമാക്കാനായി സംസ്ഥാന സർക്കാർ ആരംഭിച്ച പദ്ധതി:",
    options: ["അമ്മതൊട്ടിൽ", "കാരുണ്യ", "താലോലം", "ശിശുക്ഷേമ സമിതി"],
    correctOptionIndex: 2, // Q37: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ജീവിതശൈലി രോഗങ്ങൾ ഉണ്ടാകുന്നതിനുള്ള പ്രധാനപ്പെട്ട കാരണങ്ങളാണ്:\ni. വ്യായാമ കുറവ്  ii. സാംക്രമികം  iii. പരമ്പരാഗതം  iv. അമിത ഭക്ഷണം",
    options: ["i, ii", "i, iii", "iii, iv", "i, iv"],
    correctOptionIndex: 3, // Q38: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ശ്വേത രക്താണുക്കളിൽ ഉൾപ്പെടാത്തത് ഏത്?",
    options: ["ന്യൂട്രോഫിൽ", "ത്രോംബോസൈറ്റ്", "മോണോസൈറ്റ്", "ലിംഫോസൈറ്റ്"],
    correctOptionIndex: 1, // Q39: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "D.N.A. യിലെ നൈട്രോജിനസ് ബേസുകളിൽ ഉൾപ്പെടാത്തത് ഏത്?",
    options: ["അഡിനിൻ", "തൈമിൻ", "സൈറ്റോസിൻ", "യുറാസിൽ"],
    correctOptionIndex: 3, // Q40: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "നിശാന്ധതക്ക് കാരണം ഏത് ജീവകത്തിന്റെ അഭാവമാണ്?",
    options: ["വിറ്റാമിൻ എ", "വിറ്റാമിൻ സി", "വിറ്റാമിൻ ഡി", "വിറ്റാമിൻ ഇ"],
    correctOptionIndex: 0, // Q41: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സൗരച്ചൂളയിൽ ഉപയോഗിക്കുന്ന ദർപ്പണം ഏതാണ്?",
    options: ["കോൺവെക്സ് ദർപ്പണം", "സമതല ദർപ്പണം", "സിലിണ്ടറിക്കൽ ദർപ്പണം", "കോൺകേവ് ദർപ്പണം"],
    correctOptionIndex: 3, // Q42: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഭൂമിക്ക് ചുറ്റുമുള്ള ചന്ദ്രന്റെ ചലനത്തിന് കാരണം ______ ആണ്.",
    options: ["അഭികേന്ദ്ര ബലം", "അപകേന്ദ്ര ബലം", "A ഉം B ഉം അല്ല", "A ഉം B ഉം ശരിയാണ്"],
    correctOptionIndex: 0, // Q43: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ശബ്ദ തീവ്രത അളക്കാനുള്ള യൂണിറ്റ്:",
    options: ["ആമ്പിയർ", "കെൽവിൻ", "ഡെസിബൽ", "മോൾ"],
    correctOptionIndex: 2, // Q44: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ചന്ദ്രന്റെ ദക്ഷിണധ്രുവത്തിൽ ആദ്യമായി ഇറങ്ങിയ രാജ്യം:",
    options: ["ചൈന", "ജപ്പാൻ", "റഷ്യ", "ഇന്ത്യ"],
    correctOptionIndex: 3, // Q45: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2023-ലെ ഭൗതിക ശാസ്ത്ര നോബൽ പുരസ്കാരം ലഭിക്കാത്ത വ്യക്തി ആര്?",
    options: ["പിയറി അഗോസ്റ്റിനി", "ക്ലോഡിയ ഗോൾഡിൻ", "ഫെറൻ ക്രൗസ്", "ആൻ ലുലിയർ"],
    correctOptionIndex: 1, // Q46: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "അക്വ റീജിയയെ രാജകീയ വെള്ളം എന്ന് വിളിക്കുന്നതിന് പിന്നിലുള്ള കാരണം:",
    options: [
      "സ്വർണ്ണം ലയിപ്പിക്കാനുള്ള കഴിവ്",
      "മഞ്ഞ നിറമുള്ള ദ്രാവകം",
      "രാജകീയ ആസിഡ് അതിൽ അടങ്ങിയിരിക്കുന്നു",
      "അതിൽ അടങ്ങിയിരിക്കുന്ന ആസിഡിന്റെ അനുപാതം 3:1",
    ],
    correctOptionIndex: 0, // Q47: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്ന മൂലകങ്ങളിൽ അലോഹങ്ങളെ തിരിച്ചറിയുക.",
    options: ["Na, Mg", "C, N", "Si, Ge", "Ba, Ra"],
    correctOptionIndex: 1, // Q48: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "തൈരിൽ അടങ്ങിയിരിക്കുന്ന ആസിഡ് ഏത്?",
    options: ["മാലിക് ആസിഡ്", "സിട്രിക് ആസിഡ്", "ലാക്ടിക് ആസിഡ്", "ടാനിക് ആസിഡ്"],
    correctOptionIndex: 2, // Q49: C
  },
  // Q50, Q51 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "മലയാളത്തിൽ അച്ചടിച്ച ആദ്യത്തെ സമ്പൂർണ്ണഗ്രന്ഥമായ 'സംക്ഷേപവേദാർത്ഥം' ആരുടെ രചനയാണ്?",
    options: ["അർണോസ് പാതിരി", "ഫാദർ ക്ലെമന്റ് പിയാനിയസ്", "ഹെർമ്മൻ ഗുണ്ടർട്ട്", "റോബർട്ട് ഡ്രമണ്ട്"],
    correctOptionIndex: 1, // Q52: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സി. ജെ. തോമസിന്റെ നാടകങ്ങൾ ഏതെല്ലാമാണ്?\n1. ആ കനി തിന്നരുത്  2. അവൻ വീണ്ടും വരുന്നു  3. കറുത്ത ദൈവത്തെ തേടി  4. 1128 ൽ ക്രൈം 27",
    options: ["1, 2", "2, 3", "3, 4", "2, 4"],
    correctOptionIndex: 3, // Q53: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'മനുഷ്യാലയ ചന്ദ്രിക' എന്ന ഗ്രന്ഥം ഏതു വിഷയവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?",
    options: ["ചിത്രകല", "ഗാർഹിക വാസ്തുവിദ്യ", "ശില്പവിദ്യ", "കരകൗശല വിദ്യ"],
    correctOptionIndex: 1, // Q54: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ കഥകളിക്ക് ഉപയോഗിക്കുന്ന വാദ്യങ്ങൾ ഏതെല്ലാം?",
    options: [
      "ചെണ്ട, ചേങ്ങില, ഇലത്താളം, ശുദ്ധമദ്ദളം",
      "ചെണ്ട, ചേങ്ങില, കുഴൽ, ഇടയ്ക്ക",
      "ചെണ്ട, ഇലത്താളം, ഇടയ്ക്ക, ശുദ്ധമദ്ദളം",
      "ശുദ്ധമദ്ദളം, ചേങ്ങില, ഇടയ്ക്ക, ഇലത്താളം",
    ],
    correctOptionIndex: 0, // Q55: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2022-ലെ കേരള സാഹിത്യ അക്കാദമി പുരസ്കാരം ലഭിച്ച കൃതികൾ ഏതെല്ലാം?\n1. സമ്പർക്കക്രാന്തി  2. മിണ്ടാപ്രാണി  3. മുഴക്കം  4. നിരീശ്വരൻ",
    options: ["1, 2", "2, 3", "1, 3", "2, 4"],
    correctOptionIndex: 2, // Q56: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2028-ലെ സമ്മർ ഒളിമ്പിക്സ് നടക്കുന്ന സ്ഥലം:",
    options: ["ബീജിങ്", "ജക്കാർത്ത", "ഇഞ്ചിയോൺ", "ലോസ് ഏഞ്ചൽസ്"],
    correctOptionIndex: 3, // Q57: D
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "2023-ലെ ദേശീയ ഗെയിംസുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകൾ:\n1. ഓവറോൾ ചാമ്പ്യൻഷിപ്പിനായുള്ള രാജാഭലേന്ദ്രസിംഗ് ട്രോഫി മഹാരാഷ്ട്രയ്ക്കാണ് ലഭിച്ചത്.\n2. വേദിയൊരുങ്ങിയത് ഗോവയിലാണ്.\n3. നീന്തലിൽ കേരളത്തിന്റെ താരം സജൻ പ്രകാശ് സ്വർണ്ണം നേടി.",
    options: ["1, 2 ശരി", "2, 3 ശരി", "1, 3 ശരി", "1, 2, 3 ശരി"],
    correctOptionIndex: 3, // Q58: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇനിപ്പറയുന്നവയിൽ ഏതാണ് ശരി?\ni. അയച്ചതും എന്നാൽ ഡെലിവർ ചെയ്യാത്തതുമായ ഇമെയിലുകളാണ് ഡ്രാഫ്റ്റുകൾ.\nii. ബിസിസി എന്നാൽ ബ്ലൈൻഡ് കാർബൺ കോപ്പി എന്നാണ്.\niii. ഒരു ഇമെയിലിന് ഒന്നിലധികം അറ്റാച്ച്മെന്റുകൾ ഉണ്ടാകാം.",
    options: ["i", "i and ii", "ii and iii", "ഇതൊന്നുമല്ല"],
    correctOptionIndex: 2, // Q59: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മെറ്റാ ഡാറ്റ, ശീർഷകം, സ്റ്റൈൽ കോഡ് എന്നിവ കണ്ടെത്തുന്ന html ടാഗ് ഏതാണ്?",
    options: ["<body>", "<html>", "<title>", "<head>"],
    correctOptionIndex: 3, // Q60: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഐ. ടി. ആക്ട് 2000-ൽ സൈബർ ഭീകരതയ്ക്കുള്ള ശിക്ഷ ഏതാണ്?",
    options: ["45(F)", "66(B)", "66(F)", "67(B)"],
    correctOptionIndex: 2, // Q61: C
  },
  // Q62 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "പാന്തർ, ജാഗ്വർ, പ്യൂമ, ചീറ്റ എന്നിവ ഏതു ഓപ്പറേറ്റിംഗ് സിസ്റ്റത്തിന്റെ വിവിധ പതിപ്പുകളാണ്?",
    options: ["വിൻഡോസ്", "മാക്", "ലിനക്സ്", "ആൻഡ്രോയിഡ്"],
    correctOptionIndex: 1, // Q63: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വിവരാവകാശ നിയമത്തിലെ ഏത് വകുപ്പാണ് അസിസ്റ്റന്റ് പബ്ലിക് ഇൻഫർമേഷൻ ഓഫീസർമാരെ (എ.പി.ഐ.ഒ.) നിയമിക്കുന്നത്?",
    options: ["വകുപ്പ് 2", "വകുപ്പ് 4", "വകുപ്പ് 5(2)", "വകുപ്പ് 7"],
    correctOptionIndex: 2, // Q64: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019 പ്രകാരം, ചരക്കുകളുടെയോ സേവനങ്ങളുടെയോ മൂല്യം ______ കവിയുന്നില്ലെങ്കിൽ ജില്ലാ ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷനിൽ പരാതി നൽകാം.",
    options: ["₹ 10 ലക്ഷം", "₹ 20 ലക്ഷം", "₹ 1 കോടി", "₹ 50 ലക്ഷം"],
    correctOptionIndex: 3, // Q65: D (revised in Final Key!)
  },
  // Q66 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "സെൻട്രൽ കൺസ്യൂമർ പ്രൊട്ടക്ഷൻ കൗൺസിൽ അധ്യക്ഷൻ:",
    options: ["ഇന്ത്യയുടെ ചീഫ് ജസ്റ്റിസ്", "ഉപഭോക്തൃ കാര്യങ്ങളുടെ ചുമതലയുള്ള മന്ത്രി", "ഇന്ത്യയുടെ രാഷ്ട്രപതി", "ഇന്ത്യയുടെ പ്രധാനമന്ത്രി"],
    correctOptionIndex: 1, // Q67: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഗാർഹിക പീഡനത്തിൽ നിന്നുള്ള സ്ത്രീകളുടെ സംരക്ഷണ നിയമം, 2005 പ്രകാരം, ഇനിപ്പറയുന്നവയിൽ ഏതാണ് മജിസ്ട്രേറ്റിന് പാസാക്കാൻ കഴിയുക?",
    options: ["സംരക്ഷണ ഉത്തരവ്", "താമസ ഉത്തരവ്", "കസ്റ്റഡി ഉത്തരവ്", "മുകളിൽ പറഞ്ഞവയെല്ലാം"],
    correctOptionIndex: 3, // Q68: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ലോക ഉപഭോക്തൃ അവകാശ ദിനം എല്ലാ വർഷവും ഏത് തീയതിയിലാണ് ആചരിക്കുന്നത്?",
    options: ["മാർച്ച് 15", "ഏപ്രിൽ 22", "ജൂൺ 5", "ഒക്ടോബർ 16"],
    correctOptionIndex: 0, // Q69: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിലെ മുതിർന്ന പൗരന്മാർക്ക് സംരക്ഷണം വർദ്ധിപ്പിക്കുന്നതിന് ഏത് സുപ്രധാന നിയമനിർമ്മാണം പാസാക്കി?",
    options: [
      "മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും പരിപാലനവും ക്ഷേമവും നിയമം, 2007",
      "മുതിർന്ന വ്യക്തികളെക്കുറിച്ചുള്ള ദേശീയ നയം, 1999",
      "ഗാർഹിക പീഡനത്തിൽ നിന്നുള്ള സ്ത്രീകളുടെ സംരക്ഷണ നിയമം, 2005",
      "മനുഷ്യാവകാശ സംരക്ഷണ നിയമം, 1993",
    ],
    correctOptionIndex: 0, // Q70: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "100 രൂപ ചില്ലറയാക്കിയപ്പോൾ 20 ന്റെയും 10 ന്റെയും നോട്ടുകളാണ് കിട്ടിയത്. ആകെ 7 നോട്ടുകൾ എങ്കിൽ 20 ന്റെ എത്ര നോട്ടുകൾ ഉണ്ട്?",
    options: ["4", "3", "2", "5"],
    correctOptionIndex: 1, // Q71: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "8% വാർഷിക നിരക്കിൽ കൂട്ടുപലിശ കണക്കാക്കുന്ന ബാങ്കിൽ സന്ദീപ് 25,000 രൂപ നിക്ഷേപിച്ചു. രണ്ട് വർഷം കഴിയുമ്പോൾ എത്ര രൂപ കിട്ടും?",
    options: ["29,000", "29,610", "29,160", "29,061"],
    correctOptionIndex: 2, // Q72: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ചതുരത്തിന്റെ നീളവും വീതിയും 7:4 എന്ന അംശബന്ധത്തിലാണ്, നീളം വീതിയേക്കാൾ 15 മീറ്റർ കൂടുതൽ ആണ് എന്നാൽ നീളം എത്ര?",
    options: ["35", "25", "20", "30"],
    correctOptionIndex: 0, // Q73: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക: ACE : GIK : MOQ : UWY",
    options: ["ACE", "GIK", "MOQ", "UWY"],
    correctOptionIndex: 3, // Q74: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "13/40 ന്റെ ദശാംശ രൂപം:",
    options: [".13", ".325", "3.25", ".04"],
    correctOptionIndex: 1, // Q75: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു സമഭുജ ത്രികോണ സ്തംഭത്തിന്റെ പാദ ചുറ്റളവ് 15 cm, ഉയരം 5 cm ആയാൽ വ്യാപ്തം എത്ര?",
    options: ["25√3 / 4", "25√3 / 2", "125√3 / 2", "125√3 / 4"],
    correctOptionIndex: 3, // Q76: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ക്ലോക്കിലെ സമയം 9.30 ആണെങ്കിൽ മിനിട്ട് സൂചിയും മണിക്കൂർ സൂചിയും തമ്മിലുള്ള കോണളവ് എത്ര?",
    options: ["90°", "95°", "100°", "105°"],
    correctOptionIndex: 3, // Q77: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "(.125)³ നെ ഏത് എണ്ണൽ സംഖ്യ കൊണ്ട് ഗുണിച്ചാലാണ് (.125)² കിട്ടുന്നത്?",
    options: ["8", "4", "16", "12"],
    correctOptionIndex: 0, // Q78: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ട്രെയിൻ മണിക്കൂറിൽ 75 കിലോമീറ്റർ എന്ന ഏകീകൃത വേഗതയിൽ നീങ്ങുന്നു. ആ ട്രെയിൻ 20 മിനിറ്റിനുള്ളിൽ എത്ര ദൂരം സഞ്ചരിക്കും?",
    options: ["35", "15", "25", "20"],
    correctOptionIndex: 2, // Q79: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഏത് സമചതുരത്തിലും വശത്തിന്റെ നീളവും ചുറ്റളവും തമ്മിലുള്ള അനുപാതം?",
    options: ["1:2", "2:3", "4:1", "1:4"],
    correctOptionIndex: 3, // Q80: D
  },
  {
    subjectCode: "general-english",
    questionMl: "A group of whales is called:",
    options: ["pod", "troops", "colony", "swarm"],
    correctOptionIndex: 0, // Q81: A
  },
  {
    subjectCode: "general-english",
    questionMl: "The antonym of contaminate is:",
    options: ["defile", "invigorate", "taint", "purify"],
    correctOptionIndex: 3, // Q82: D
  },
  // Q83 deleted ('X')
  {
    subjectCode: "general-english",
    questionMl: "Pazhassi Raja ______ a brave fight against British army.",
    options: ["put up", "put off", "put in", "put down"],
    correctOptionIndex: 0, // Q84: A
  },
  {
    subjectCode: "general-english",
    questionMl: 'Mimi said, "I have been writing this letter". (Change into indirect speech)\nMimi said that ______',
    options: [
      "she had been writing that letter.",
      "she has been writing this letter.",
      "she had been writing this letter.",
      "she is writing that letter.",
    ],
    correctOptionIndex: 0, // Q85: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Choose the correct noun form for a male swan.",
    options: ["pen", "doe", "drake", "cob"],
    correctOptionIndex: 3, // Q86: D
  },
  {
    subjectCode: "general-english",
    questionMl: "Our new employee is good at:",
    options: ["change of place", "thinking out of the box", "big picture", "to be in the same boat"],
    correctOptionIndex: 1, // Q87: B
  },
  {
    subjectCode: "general-english",
    questionMl: "By the time we reached the station, the guard ______ the whistle.",
    options: ["blew", "had blew", "had blown", "has blown"],
    correctOptionIndex: 2, // Q88: C
  },
  {
    subjectCode: "general-english",
    questionMl: "The synonym of the word 'eloquent' is:",
    options: ["taciturn", "garrulous", "fluent", "talkative"],
    correctOptionIndex: 2, // Q89: C
  },
  {
    subjectCode: "general-english",
    questionMl: "She gave me ______ book that I wanted.",
    options: ["a", "the", "an", "those"],
    correctOptionIndex: 1, // Q90: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'പണിക്കാരി' എന്ന പദം താഴെ കൊടുത്തവയിൽ ഏത് വിഭാഗത്തിൽപ്പെടുന്നു?",
    options: ["സർവ്വനാമം", "പേരെച്ചം", "വിനയെച്ചം", "സ്ത്രീലിംഗം"],
    correctOptionIndex: 3, // Q91: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "അമ്മമാർ കുട്ടികളെ സ്നേഹിക്കുന്നു– ഈ വാക്യത്തിൽ 'അമ്മമാർ' എന്ന പദം ഏത് വിഭാഗത്തിൽ പെടുന്നു?",
    options: ["ബഹുവചനം", "അലിംഗ ബഹുവചനം", "ഏകവചനം", "സലിംഗ ബഹുവചനം"],
    correctOptionIndex: 3, // Q92: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ കൊടുത്തവയിൽ തെറ്റായി എഴുതിയിരിക്കുന്ന പദമാണ്:",
    options: ["അടിമത്തം", "അതിഥി", "അഞ്ജാനം", "അധിഷ്ഠിതം"],
    correctOptionIndex: 2, // Q93: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ കൊടുത്തവയിൽ ശരിയായ വാക്യമേത്?",
    options: [
      "എന്റെ പ്രായം പതിനെട്ട് വയസ്സാണ്.",
      "ഇന്ത്യ ഭരിക്കപ്പെടുന്ന രാഷ്ട്രീയ കക്ഷിക്ക് തൊഴിലവസരങ്ങൾ സൃഷ്ടിക്കുന്നതിൽ ശ്രദ്ധയുണ്ടാകണം.",
      "പ്രഥമ ഇന്ത്യയുടെ വനിതാ പ്രധാനമന്ത്രിയാണ് ഇന്ദിരാഗാന്ധി.",
      "വൃദ്ധയുടെ വാക്കുകൾ എന്റെ കണ്ണ് നിറയ്ക്കുന്നതായിരുന്നു.",
    ],
    correctOptionIndex: 3, // Q94: D
  },
  // Q95 excluded (missing underline in source PDF)
  {
    subjectCode: "regional-language",
    questionMl: "കൂട്ടത്തിൽ പെടാത്തത്:",
    options: ["ചൂതം", "തേന്മാവ്", "രസാലം", "ചരത്രം"],
    correctOptionIndex: 3, // Q96: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "'അമരത്തടത്തിൽ തവള കരയണം' – ഈ പഴഞ്ചൊല്ല് എന്തുമായി ബന്ധപ്പെട്ടതാണ്?",
    options: ["ഭക്ഷണവുമായി", "കൃഷിയുമായി", "ജന്തുജാലങ്ങളുമായി", "മണ്ണുമായി"],
    correctOptionIndex: 1, // Q97: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ കൊടുത്തവയിൽ 'ഉഗ്രം' എന്നതിന്റെ വിപരീതം ഏത്?",
    options: ["വക്രം", "നിഗ്രഹം", "ശാന്തം", "ഉച്ചം"],
    correctOptionIndex: 2, // Q98: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "പില്ക്കാലം എന്ന പദം പിരിച്ചെഴുതിയാൽ:",
    options: ["പിൽ + കാലം", "പിൻ + കാലം", "പില് + കാലം", "പിൽ + ക്കാലം"],
    correctOptionIndex: 1, // Q99: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'ഇഹലോകത്തെ സംബന്ധിച്ചത്' എന്നതിന്റെ ഒറ്റപ്പദം:",
    options: ["ലോകൈകം", "ഇഹപരം", "ഐഹികം", "ലൗകികം"],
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
