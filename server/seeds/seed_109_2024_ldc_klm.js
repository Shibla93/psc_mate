import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2024 Kollam/Kannur (109/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "LDC 2024 Kollam/Kannur (109/2024-M) — Official PYQ Mock Test (91 Qs)";

// Extracted visually from 109-2024-Kollam LDC.pdf (Code A) with Official FINAL Answer Key.
// 9 officially deleted questions ('X' in Final Key Code A) are excluded: Q18, Q21, Q26, Q38, Q46, Q66, Q81, Q84, Q87.
const QUESTIONS = [
  {
    subjectCode: "current-affairs",
    questionMl:
      "ഗാസയിൽ നടക്കുന്ന യുദ്ധത്തിൽ ജനരോഷം വർദ്ധിച്ചതിനാൽ ഇസ്രായേൽ പാസ്പോർട്ടുമായുള്ള സന്ദർശകരുടെ പ്രവേശനം നിരോധിച്ച രാജ്യം:",
    options: ["ഇറാൻ", "മാലിദ്വീപ്", "ഇന്തോനേഷ്യ", "ശ്രീലങ്ക"],
    correctOptionIndex: 1, // Q1: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ തന്നിരിക്കുന്ന സൂചനകളുടെ അടിസ്ഥാനത്തിൽ ശരിയായ വ്യക്തിയാരാണെന്ന് തിരിച്ചറിയുക?\n• 'ദി ട്രാൻസ്ഫർ ഓഫ് പവർ ഇൻ ഇന്ത്യ' എന്ന ഗ്രന്ഥത്തിന്റെ കർത്താവ്\n• 1952-ൽ ഒറീസ്സയിൽ ഗവർണ്ണറായി ചുമതലയേറ്റു\n• സർദാർ പട്ടേലിനും നെഹ്റുവിനുമൊപ്പം നാട്ടുരാജ്യങ്ങളുടെ സംയോജനത്തിൽ നിർണ്ണായക പങ്കുവഹിച്ചു\n• സ്റ്റേറ്റ്സ് ഡിപ്പാർട്ട്മെന്റിൽ സെക്രട്ടറിയായി പ്രവർത്തിച്ചു",
    options: ["വി.വി. ഗിരി", "കെ.എം. പണിക്കർ", "സി. ശങ്കരൻ നായർ", "വി.പി. മേനോൻ"],
    correctOptionIndex: 3, // Q2: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്ന സ്ഥലങ്ങളിൽ NATO-യുടെ ആസ്ഥാനം ഏതാണെന്ന് എഴുതുക:",
    options: ["പാരീസ്", "ബ്രസൽസ്", "ബെർലിൻ", "ജനീവ"],
    correctOptionIndex: 1, // Q3: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെക്കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായവ തെരഞ്ഞെടുത്തെഴുതുക:\n(i) സമത്വസമാജം - അയ്യങ്കാളി  (ii) ആത്മവിദ്യാസംഘം - വാഗ്ഭടാനന്ദൻ  (iii) സഹോദരപ്രസ്ഥാനം - ശ്രീനാരായണഗുരു  (iv) യോഗക്ഷേമസഭ - വി.ടി. ഭട്ടതിരിപ്പാട്",
    options: ["(i) ഉം (ii) ഉം", "(iii) ഉം (iv) ഉം", "(ii) ഉം (iv) ഉം", "(iii) ഉം (i) ഉം"],
    correctOptionIndex: 2, // Q4: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "\"ഇന്ത്യയ്ക്ക് സ്വാതന്ത്ര്യം\" നൽകുന്നതുമായി ബന്ധപ്പെട്ട് \"മൗണ്ട് ബാറ്റൺ പദ്ധതിയിൽ\" ഉൾപ്പെടാത്ത പ്രസ്താവന ഏതെന്ന് രേഖപ്പെടുത്തുക:\n(i) ഏതൊക്കെ പ്രദേശങ്ങൾ പാക്കിസ്ഥാനിൽ ചേർക്കണമെന്ന് ബ്രിട്ടീഷ് പ്രധാനമന്ത്രി നിർദ്ദേശിക്കുന്നതാണ്\n(ii) ബംഗാളിലെയും പഞ്ചാബിലെയും ഹിന്ദു-മുസ്ലിം സംസ്ഥാനങ്ങളുടെ അതിർത്തി നിർണ്ണയിക്കുന്നതിന് ഒരു അതിർത്തി നിർണ്ണയകമ്മീഷനെ നിയമിക്കുന്നതാണ്\n(iii) പഞ്ചാബും ബംഗാളും രണ്ടായി വിഭജിക്കുന്നതാണ്\n(iv) മുസ്ലിങ്ങൾക്ക് ഭൂരിപക്ഷമുള്ള പ്രദേശത്ത് അവർ ആഗ്രഹിക്കുകയാണെങ്കിൽ ഒരു പ്രത്യേക രാജ്യം അനുവദിക്കുന്നതാണ്",
    options: ["(i) മാത്രം", "(iii) ഉം (i) ഉം", "(ii) ഉം (iv) ഉം", "(ii) ഉം (i) ഉം"],
    correctOptionIndex: 0, // Q5: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഫ്രഞ്ച് വിപ്ലവവുമായി ബന്ധപ്പെട്ട ശരിയായ ഉത്തരം തെരഞ്ഞെടുത്തെഴുതുക:\n(i) ഞാനാണ് രാഷ്ട്രം - ലൂയി പതിനൊന്നാമൻ\n(ii) എനിക്ക് ശേഷം പ്രളയം - ലൂയി പതിനഞ്ചാമൻ\n(iii) നിങ്ങൾക്ക് റൊട്ടിയില്ലെങ്കിലെന്താ, കേക്ക് കഴിച്ചുകൂടേ - മേരി ആന്റോയിനെറ്റ്",
    options: ["(i), (iii) ശരി", "(ii), (iii) ശരി", "(i), (ii) ശരി", "(iii) മാത്രം ശരി"],
    correctOptionIndex: 1, // Q6: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പെനിൻസുലർ ഇന്ത്യയിലെ ഏറ്റവും നീളം കൂടിയ നദി ഏതാണ്?",
    options: ["നർമ്മദ", "കൃഷ്ണ", "ഗോദാവരി", "മഹാനദി"],
    correctOptionIndex: 2, // Q7: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രൈം മെറിഡിയൻ ഏത് നഗരത്തിലൂടെയാണ് കടന്നുപോകുന്നത്?",
    options: ["പാരീസ്", "ലണ്ടൻ", "ന്യൂയോർക്ക്", "ഗ്രീൻവിച്ച്"],
    correctOptionIndex: 3, // Q8: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉത്തരായനരേഖ കടന്നുപോകാത്ത സംസ്ഥാനം ഏതാണ്?",
    options: ["രാജസ്ഥാൻ", "ഒഡീഷ", "ഗുജറാത്ത്", "ത്രിപുര"],
    correctOptionIndex: 1, // Q9: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "\"എൽ നിനോ\" എന്നറിയപ്പെടുന്ന പ്രതിഭാസം ലോകത്തിന്റെ ഏത് പ്രദേശത്തെയാണ് പ്രധാനമായും ബാധിക്കുന്നത്?",
    options: ["തെക്കുകിഴക്കൻ ഏഷ്യ", "വടക്കേ അമേരിക്ക", "തെക്കേ അമേരിക്ക", "ആഫ്രിക്ക"],
    correctOptionIndex: 2, // Q10: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വേനൽക്കാലത്ത് വടക്കൻ സമതലങ്ങളിൽ വീശുന്ന കാറ്റിന്റെ പേരെന്താണ്?",
    options: ["കൽബൈശാഖി", "ലൂ", "വാണിജ്യക്കാറ്റുകൾ", "മുകളിൽ കൊടുത്തിരിക്കുന്നതിൽ ഒന്നുമല്ല"],
    correctOptionIndex: 1, // Q11: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളത്തിലെ ആദ്യത്തെ റോഡ് ടണൽ ഏത് ജില്ലയിലാണ്?",
    options: ["തൃശ്ശൂർ", "പാലക്കാട്", "തിരുവനന്തപുരം", "വയനാട്"],
    correctOptionIndex: 0, // Q12: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "1991-ലെ ബാലൻസ് ഓഫ് പേയ്മെന്റ് പ്രതിസന്ധി മറികടക്കാൻ ഗവൺമെന്റ് സ്വീകരിച്ച അടിയന്തിര നടപടി ഏതാണ്?",
    options: [
      "വിദേശ കറൻസികൾക്കെതിരെയുള്ള രൂപയുടെ മൂല്യവർദ്ധനവ്",
      "താരിഫ് നിരക്കിൽ വരുത്തിയ വർദ്ധനവ്",
      "വിദേശ കറൻസികൾക്കെതിരെയുള്ള രൂപയുടെ മൂല്യച്യുതി",
      "വിദേശ നാണ്യവിപണിയിലെ രൂപയുടെ മൂല്യനിർണ്ണയം സർക്കാർ നിയന്ത്രണത്തിൽ നടപ്പാക്കുക",
    ],
    correctOptionIndex: 2, // Q13: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹരിതവിപ്ലവത്തിന്റെ നേട്ടങ്ങളെപ്പറ്റിയുള്ള പ്രസ്താവനകളിൽ ശരിയല്ലാത്തത് ഏത്?",
    options: [
      "ഉത്പാദനത്തിലും ഉത്പാദനക്ഷമതയിലും ഉള്ള വർദ്ധനവ്",
      "വരുമാന വർദ്ധനവ്",
      "ഗ്രാമീണ അസമത്വം",
      "തൊഴിൽ വർദ്ധനവ്",
    ],
    correctOptionIndex: 2, // Q14: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "സാമ്പത്തികപരിഷ്ക്കരണാനന്തര കാലഘട്ടത്തിൽ പുറംകരാർ നൽകൽ (Outsourcing) രംഗത്ത് ഇന്ത്യ മുൻപന്തിയിൽ എത്താൻ സഹായിച്ച വസ്തുതകൾ ഏവ?\n(i) വൈദഗ്ദ്ധ്യമേറിയ മനുഷ്യവിഭവങ്ങൾ  (ii) കുറഞ്ഞ വേതനനിരക്ക്  (iii) ദാരിദ്ര്യം  (iv) തൊഴിലില്ലായ്മ",
    options: ["(i) മാത്രം", "(iii), (iv)", "(i), (ii)", "(ii), (iv)"],
    correctOptionIndex: 2, // Q15: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യൻ കാർഷികരംഗത്തെക്കുറിച്ചുള്ള പ്രസ്താവനകളിൽ ശരിയല്ലാത്തത് ഏത്?",
    options: [
      "സാമ്പത്തിക വികസനത്തിന്റെ അടിത്തറ",
      "ദേശീയവരുമാനത്തിന്റെ പ്രധാന പങ്ക്",
      "വ്യാവസായികവൽക്കരണത്തിന്റെ അടിത്തറ",
      "പ്രച്ഛന്ന തൊഴിലില്ലായ്മയുടെ മൂലകാരണം",
    ],
    correctOptionIndex: 1, // Q16: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യാ ഗവൺമെന്റ് വിഭാവനം ചെയ്ത 'SWAYAM' പദ്ധതിയുടെ സവിശേഷത എന്താണ്?",
    options: [
      "ഗ്രാമപ്രദേശങ്ങളിൽ സ്വയംസഹായസംഘങ്ങൾ വളർത്തുക",
      "യുവസംരംഭകർക്ക് സാമ്പത്തികമായും, സാങ്കേതികമായും സഹായം നൽകുക",
      "ശാരീരികമായും, മാനസികമായും വെല്ലുവിളി നേരിടുന്ന കൗമാരപ്രായത്തിലെ പെൺകുട്ടികളുടെ ഉന്നമനം",
      "പൗരന്മാർക്ക് ഗുണമേന്മയുള്ളതും, സൗജന്യവുമായ വിദ്യാഭ്യാസം നൽകുക",
    ],
    correctOptionIndex: 3, // Q17: D
  },
  // Q18 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രധാനമന്ത്രിയുടെ MUDRA പദ്ധതി ലക്ഷ്യമിടുന്നതെന്താണ്?",
    options: [
      "ചെറുകിട സംരംഭകരെ സമ്പദ്‌വ്യവസ്ഥയുടെ മുഖ്യധാരയിലേക്ക് എത്തിക്കുക",
      "ദരിദ്രകർഷകർക്ക് കുറഞ്ഞ പലിശ നിരക്കിൽ കാർഷികവായ്പ അനുവദിക്കുക",
      "വൃദ്ധർക്കും നിരാലംബർക്കും സാമ്പത്തികസഹായം അനുവദിക്കുക",
      "നൈപുണ്യവികസനത്തിനും തൊഴിൽ പരിശീലനത്തിനുമായി സന്നദ്ധസംഘടനകൾക്ക് സാമ്പത്തികസഹായം നൽകുക",
    ],
    correctOptionIndex: 0, // Q19: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ ദേശീയ ലീഗൽ സർവ്വീസ് അതോറിറ്റി സൗജന്യ നിയമ സേവനം നൽകുന്നതാർക്കൊക്കെ?\n(i) സ്ത്രീകൾക്കും കുട്ടികൾക്കും  (ii) വ്യവസായശാലകളിലെ തൊഴിലാളികൾ  (iii) ഭിന്നശേഷിക്കാർ",
    options: ["Only (ii) and (iii)", "Only (i) and (iii)", "Only (i) and (ii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 3, // Q20: D
  },
  // Q21 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഭരണഘടനാ നിർമ്മാണസഭയുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത്?\n(i) സഭയിൽ പ്രധാനമായും ഒൻപത് കമ്മിറ്റികൾ ഉണ്ടായിരുന്നു\n(ii) നെഹ്റു, പട്ടേൽ, അംബേദ്കർ തുടങ്ങിയവർ ഇതിന്റെ ചെയർമാന്മാരായിരുന്നു\n(iii) അസംബ്ലിയിലെ മീറ്റിംഗുകൾ പൊതുജനങ്ങൾക്ക് കാണാവുന്ന തരത്തിലായിരുന്നു",
    options: ["Only (ii) and (iii)", "Only (i) and (ii)", "Only (i) and (iii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 0, // Q22: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ ഭരണഘടന അമേരിക്കൻ ഭരണഘടനയിൽ നിന്നും കടമെടുത്ത ആശയങ്ങളിൽ ശരിയേത്?\n(i) നിർദ്ദേശക തത്വങ്ങൾ  (ii) മൗലിക അവകാശങ്ങൾ  (iii) നിഷ്പക്ഷമായ നീതിന്യായ വ്യവസ്ഥ",
    options: ["All of the above ((i), (ii) and (iii))", "Only (i) and (iii)", "Only (ii) and (iii)", "Only (i) and (ii)"],
    correctOptionIndex: 2, // Q23: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ ഭരണഘടന ബ്രിട്ടീഷ് ഭരണഘടനയിൽ നിന്നും കടമെടുത്തിട്ടുള്ള ആശയങ്ങൾ ഏവ?\n(i) അർദ്ധഫെഡറൽ സമ്പ്രദായം  (ii) കേവല ഭൂരിപക്ഷസമ്പ്രദായം  (iii) നിയമനിർമ്മാണ പ്രക്രിയ",
    options: ["Only (i) and (ii)", "Only (ii) and (iii)", "Only (i) and (iii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 1, // Q24: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഭരണഘടനയിലെ 19-ാം വകുപ്പ് പ്രകാരം ശരിയായ പ്രസ്താവന ഏത്?\n(i) സഞ്ചാരസ്വാതന്ത്ര്യം  (ii) വിദ്യാഭ്യാസത്തിനുള്ള സ്വാതന്ത്ര്യം  (iii) സംഘടനാരൂപീകരണത്തിനുള്ള സ്വാതന്ത്ര്യം",
    options: ["Only (i) and (ii)", "Only (i) and (iii)", "Only (ii) and (iii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 1, // Q25: B
  },
  // Q26 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കേവലഭൂരിപക്ഷ സമ്പ്രദായവുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത്?\n(i) ഈ സമ്പ്രദായത്തിൽ ഒരു പാർട്ടിക്ക് പാർലമെന്റിൽ കൂടുതൽ സീറ്റുകളും എന്നാൽ കുറച്ച് വോട്ടുകളും ലഭിക്കാം\n(ii) ഒരു പാർട്ടിക്ക് ലഭിക്കുന്ന വോട്ടുകളും സീറ്റുകളും തുല്യമായിരിക്കും\n(iii) കേവലഭൂരിപക്ഷ സമ്പ്രദായത്തിന് ഉദാഹരണം ബ്രിട്ടനും ഇന്ത്യയുമാണ്",
    options: ["Only (i) and (iii)", "Only (ii) and (iii)", "Only (i) and (ii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 0, // Q27: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "തിരഞ്ഞെടുപ്പ് കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) ഇന്ത്യൻ തെരഞ്ഞെടുപ്പ് കമ്മീഷന്റെ അദ്ധ്യക്ഷൻ മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണറാണ്\n(ii) മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർക്കും മറ്റു അംഗങ്ങൾക്കും തുല്യ അധികാരങ്ങളാണുള്ളത്\n(iii) അംഗങ്ങളെ നിയമിക്കുന്നത് ഇന്ത്യൻ പ്രസിഡന്റാണ്",
    options: ["Only (ii) and (iii)", "Only (i) and (iii)", "Only (i) and (ii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 3, // Q28: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഉപരാഷ്ട്രപതിയുമായി ബന്ധപ്പെട്ട് താഴെപ്പറയുന്ന ശരിയായ പ്രസ്താവന ഏത്?\n(i) ഉപരാഷ്ട്രപതിയെ അഞ്ചു വർഷത്തേക്കാണ് തിരഞ്ഞെടുക്കുന്നത്\n(ii) ഉപരാഷ്ട്രപതി രാജ്യസഭാ അദ്ധ്യക്ഷനാണ്\n(iii) പ്രസിഡന്റിനെ തിരഞ്ഞെടുക്കുന്നതുപോലെയാണ് ഉപരാഷ്ട്രപതിയെ തിരഞ്ഞെടുക്കുന്നത്",
    options: ["Only (i) and (iii)", "Only (ii) and (iii)", "All of the above ((i), (ii) and (iii))", "Only (i) and (ii)"],
    correctOptionIndex: 2, // Q29: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഭരണഘടനയിലെ 73-ാം ഭേദഗതിയുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത്?\n(i) പഞ്ചായത്ത് രാജ് സമ്പ്രദായത്തെക്കുറിച്ച് പ്രതിപാദിക്കുന്നു\n(ii) 12-ാം ഷെഡ്യൂളിൽ 73-ാം ഭേദഗതി ഉൾപ്പെടുത്തിയിരിക്കുന്നു\n(iii) ത്രിതല ഭരണസംവിധാനം പ്രദാനം ചെയ്യുന്നു",
    options: ["Only (i) and (ii)", "Only (ii) and (iii)", "Only (i) and (iii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 2, // Q30: C
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "എൻഫോഴ്സ്മെന്റ് ഡയറക്ടറുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത്?\n(i) സാമ്പത്തിക കുറ്റകൃത്യരഹസ്യാന്വേഷണവുമായി ബന്ധപ്പെട്ട് രൂപീകരിക്കപ്പെട്ടത്\n(ii) ധനകാര്യമന്ത്രാലയത്തിലെ റവന്യൂ വകുപ്പിന്റെ ഭാഗമായിട്ടാണ് പ്രവർത്തിക്കുന്നത്\n(iii) രാഹുൽ നവീനാണ് ഇപ്പോഴത്തെ പ്രത്യേക ഡയറക്ടറുടെ ചുമതല വഹിക്കുന്നത്",
    options: ["Only (ii) and (iii)", "Only (i) and (iii)", "All of the above ((i), (ii) and (iii))", "Only (i) and (ii)"],
    correctOptionIndex: 2, // Q31: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായതേത്?\n(i) മുഖ്യമന്ത്രിയെ നിയമിക്കുന്നത് സംസ്ഥാനത്തെ ഗവർണറാണ്\n(ii) മന്ത്രിസഭയെ ഗവർണർ മുഖ്യമന്ത്രിയുടെ ഉപദേശപ്രകാരം നിയമിക്കുന്നു\n(iii) മന്ത്രിസഭയ്ക്ക് ഗവർണറോട് കൂട്ടുത്തരവാദിത്വമുണ്ട്",
    options: ["Only (ii) and (iii)", "Only (i) and (iii)", "All of the above ((i), (ii) and (iii))", "Only (i) and (ii)"],
    correctOptionIndex: 3, // Q32: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചുവടെ ചേർക്കുന്ന പ്രസ്താവനകളിൽ ശരിയേത്?\n(i) കേന്ദ്രമന്ത്രിസഭയുടെ ഉപദേശ പ്രകാരം രാഷ്ട്രപതിയാണ് ഗവർണറെ നിയമിക്കുന്നത്\n(ii) ഭരണകാര്യങ്ങളിൽ ഗവർണർ മുഖ്യമന്ത്രിയെ സഹായിക്കുന്നു\n(iii) സംസ്ഥാന ഭരണനിർവ്വഹണവിഭാഗത്തിന്റെ തലവൻ ഗവർണറാണ്",
    options: ["Only (i) and (iii)", "Only (i) and (ii)", "All of the above ((i), (ii) and (iii))", "Only (ii) and (iii)"],
    correctOptionIndex: 0, // Q33: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ മനുഷ്യദഹന വ്യവസ്ഥയുടെ പ്രവർത്തനം അല്ലാത്തത് ഏത്?",
    options: [
      "ഭക്ഷണത്തെ ചെറിയ തന്മാത്രകളാക്കി മാറ്റുക",
      "പോഷകങ്ങൾ രക്തചംക്രമണത്തിലേക്ക് ആഗിരണം ചെയ്യുക",
      "ശരീരതാപനില നിയന്ത്രിക്കുക",
      "ശരീരത്തിൽനിന്ന് മാലിന്യങ്ങൾ നീക്കം ചെയ്യുക",
    ],
    correctOptionIndex: 2, // Q34: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ കാൽസ്യത്തിന്റെ അഭാവം മൂലം ഉണ്ടാകുന്ന രോഗം ഏത്?",
    options: ["ഓസ്റ്റിയോപോറോസിസ്", "പെല്ലാഗ്ര", "ബെറിബെറി", "നിശാന്ധത"],
    correctOptionIndex: 0, // Q35: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഭൂമിയുടെ ശ്വാസകോശം എന്നറിയപ്പെടുന്നത്:",
    options: ["സമുദ്രങ്ങൾ", "മഴക്കാടുകൾ", "ഹിമാലയ പർവ്വതനിര", "മരുഭൂമികൾ"],
    correctOptionIndex: 1, // Q36: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏതു തരം കൊഴുപ്പിനെയാണ് ആരോഗ്യകരമായ കൊഴുപ്പായി കണക്കാക്കുന്നത്?",
    options: ["പൂരിത കൊഴുപ്പ്", "ട്രാൻസ് കൊഴുപ്പ്", "അപൂരിത കൊഴുപ്പ്", "എല്ലാം"],
    correctOptionIndex: 2, // Q37: C
  },
  // Q38 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "മനുഷ്യശരീരത്തിലെ ഏറ്റവും വലിയ ധമനി ഏതാണ്?",
    options: ["ഫെമോറൽ ധമനി", "കരോറ്റിഡ് ധമനി", "അയോർട്ട", "വിനകാവ"],
    correctOptionIndex: 2, // Q39: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഡെങ്കി പനി പരത്തുന്നത് ഏത് തരം കൊതുകുകൾ ആണ്?",
    options: ["അനോഫിലസ്", "ഈഡിസ് ഈജിപ്റ്റി", "ക്യുലക്സ്", "ഏഷ്യൻ ടൈഗർ കൊതുകുകൾ"],
    correctOptionIndex: 1, // Q40: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ലോകാരോഗ്യ സംഘടന (WHO)-യുടെ ആസ്ഥാനം എവിടെയാണ്?",
    options: ["ചൈന", "ഇന്ത്യ", "അമേരിക്ക", "സ്വിറ്റ്സർലൻഡ്"],
    correctOptionIndex: 3, // Q41: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഗുരുത്വാകർഷണം മൂലമുള്ള ത്വരണം (g)-യെ സംബന്ധിച്ച് താഴെപ്പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏതെല്ലാം?\n(i) ധ്രുവപ്രദേശങ്ങളിൽ 'g'-യ്ക്ക് പരമാവധി മൂല്യം ഉണ്ട്\n(ii) ഭൂമധ്യരേഖാപ്രദേശത്ത് 'g'-യ്ക്ക് പരമാവധി മൂല്യം ഉണ്ട്\n(iii) ഭൂകേന്ദ്രത്തിൽ 'g'-യുടെ വില 'പൂജ്യം' ആയിരിക്കും",
    options: ["(i) and (ii)", "(ii) and (iii)", "(i) and (iii)", "(i), (ii) and (iii)"],
    correctOptionIndex: 2, // Q42: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "'h' ഉയരത്തിൽ നിന്നും താഴേക്ക് പതിക്കുന്ന ഒരു വസ്തു പകുതി ദൂരം (h/2) സഞ്ചരിച്ചു കഴിയുമ്പോൾ അതിന്റെ സ്ഥിതികോർജ്ജവും ഗതികോർജ്ജവും തമ്മിലുള്ള അനുപാതം എത്രയായിരിക്കും?",
    options: ["2 : 1", "1 : 2", "1 : 4", "1 : 1"],
    correctOptionIndex: 3, // Q43: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്ന മാധ്യമങ്ങളെ അവയിലൂടെയുള്ള ശബ്ദതരംഗങ്ങളുടെ പ്രവേഗത്തിന്റെ അടിസ്ഥാനത്തിൽ ആരോഹണക്രമത്തിൽ എഴുതുക:\n(i) ശുദ്ധജലം  (ii) വായു  (iii) സമുദ്രജലം",
    options: ["(ii), (i), (iii)", "(i), (iii), (ii)", "(iii), (i), (ii)", "(ii), (iii), (i)"],
    correctOptionIndex: 0, // Q44: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇന്ത്യയുടെ സൗരമിഷനായ ആദിത്യ L₁-ന് ഭൂമിയിൽ നിന്നുള്ള അകലം ഭൂമിയും സൂര്യനും തമ്മിലുള്ള അകലത്തിന്റെ എത്ര ശതമാനമാണ്?",
    options: ["1.5%", "2%", "10%", "1%"],
    correctOptionIndex: 3, // Q45: D
  },
  // Q46 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവയിൽ ഏത് സംയുക്തത്തിന്റെ നിർമ്മാണത്തിനാണ് സ്പോഞ്ചി അയൺ ഉൽപ്രേരകമായി ഉപയോഗിക്കുന്നത്?",
    options: ["യൂറിയ", "സൾഫർ ട്രൈഓക്സൈഡ്", "അമോണിയ", "നൈട്രിക് ആസിഡ്"],
    correctOptionIndex: 2, // Q47: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കലാമിൻ എന്നത് ഏത് ലോഹത്തിന്റെ അയിരാണ്?",
    options: ["അലുമിനിയം", "ചെമ്പ്", "ഇരുമ്പ്", "സിങ്ക്"],
    correctOptionIndex: 3, // Q48: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവയിൽ തെറ്റായ പ്രസ്താവന ഏത്?",
    options: [
      "ന്യൂട്രോൺ ഇല്ലാത്ത മൂലകമാണ് ഹൈഡ്രജൻ",
      "ഇലക്ട്രോനെഗറ്റിവിറ്റി ഏറ്റവും കൂടുതലുള്ള മൂലകം ഫ്ലൂറിനാണ്",
      "അറ്റോമിക നമ്പർ, മാസ്സ് നമ്പർ എന്നിവ വ്യത്യസ്തമായ മൂലകമാണ് ഹൈഡ്രജൻ",
      "ഡ്രൈസെൽ ഇലക്ട്രോഡായി ഉപയോഗിക്കുന്ന മൂലകമാണ് സിങ്ക്",
    ],
    correctOptionIndex: 2, // Q49: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ബ്രെയിൻ ഹെൽത്ത് ക്ലിനിക് ആരംഭിച്ച സ്ഥലം ഏത്?",
    options: ["മുംബൈ", "ബാംഗ്ലൂർ", "പൂനെ", "ഡൽഹി"],
    correctOptionIndex: 1, // Q50: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "താഴെപ്പറയുന്നവയിൽ ഏതാണ് ചന്ദ്രയാൻ-3 മിഷൻ റോവർ?",
    options: ["ഭീം", "വിക്രം", "ധ്രുവ്", "പ്രഗ്യാൻ"],
    correctOptionIndex: 3, // Q51: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കൂത്തിന് ഉപയോഗിക്കുന്ന പ്രധാന വാദ്യമേത്?",
    options: ["മൃദംഗം", "തബല", "വീണ", "മിഴാവ്"],
    correctOptionIndex: 3, // Q52: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "1923-ൽ രചിക്കപ്പെട്ട 'ഭൂതരായർ' എന്ന നോവലിന്റെ കർത്താവ് ആര്?",
    options: ["സി.വി. രാമൻപിള്ള", "രാമവർമ്മ അപ്പൻ തമ്പുരാൻ", "അപ്പു നെടുങ്ങാടി", "കെ. സരസ്വതി അമ്മ"],
    correctOptionIndex: 1, // Q53: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വെട്ടത്തു സമ്പ്രദായം ഏത് കലാരൂപവുമായി ബന്ധപ്പെട്ടതാണ്?",
    options: ["ചാക്യാർകൂത്ത്", "മുടിയേറ്റ്", "കഥകളി", "പാഠകം"],
    correctOptionIndex: 2, // Q54: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മഹാകവി പി. കുഞ്ഞിരാമൻ നായരെ കുറിച്ച് മേഘരൂപൻ എന്ന കവിത എഴുതിയത് ആര്?",
    options: ["ആറ്റൂർ രവിവർമ്മ", "റഫീക്ക് അഹമ്മദ്", "വി.എം. ഗിരിജ", "മുരുകൻ കാട്ടാക്കട"],
    correctOptionIndex: 0, // Q55: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളം ആദ്യമായി സന്തോഷ് ട്രോഫി ഫുട്ബോൾ കിരീടം നേടിയ വർഷം ഏത്?",
    options: ["1970", "1973", "1976", "1971"],
    correctOptionIndex: 1, // Q56: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2023 അണ്ടർ 17 FIFA ലോകകപ്പിന് ആതിഥേയത്വം വഹിച്ചത് ഏതു രാജ്യം?",
    options: ["ഇന്ത്യ", "ഇന്തോനേഷ്യ", "ഖത്തർ", "ദക്ഷിണകൊറിയ"],
    correctOptionIndex: 1, // Q57: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "മലയാള വിഭാഗത്തിൽ കേന്ദ്ര സാഹിത്യ അക്കാദമിയുടെ 2023-ലെ ബാലസാഹിത്യ പുരസ്കാരം ലഭിച്ചത് ആർക്ക്?",
    options: ["പി. നരേന്ദ്രനാഥ്", "കിളിരൂർ രാധാകൃഷ്ണൻ", "പ്രിയ എ.എസ്.", "സിപ്പി പള്ളിപ്പുറം"],
    correctOptionIndex: 2, // Q58: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "സെൻസിറ്റീവായ ബാങ്ക്/ഓൺലൈൻ പേയ്മെന്റ് വിവരങ്ങൾ ആവശ്യപ്പെട്ട് ഏതെങ്കിലും അജ്ഞാത വ്യക്തി/സ്ഥാപനം വിശ്വസനീയവും ആകർഷകവുമായ രീതിയിൽ നിങ്ങൾക്ക് മെയിൽ അയക്കുമ്പോൾ, ഇത് ______ ആണ്.",
    options: ["സ്പാം", "ഹാക്കിംഗ്", "ഫിഷിംഗ്", "വൈറസ്"],
    correctOptionIndex: 2, // Q59: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "പാക്കറ്റിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്ന വിവരങ്ങൾ പ്രോസസ്സ് ചെയ്തുകൊണ്ട് ഇനിപ്പറയുന്ന ഉപകരണങ്ങളിൽ ഏതാണ് നെറ്റ്‌വർക്കുകൾക്കിടയിൽ പാക്കറ്റുകൾ ഫോർവേഡ് ചെയ്യുന്നത്:",
    options: ["ഫയർവാൾ", "ബ്രിഡ്ജ്", "ഹബ്ബ്", "റൂട്ടർ"],
    correctOptionIndex: 3, // Q60: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "______ ഒരു നിർദ്ദിഷ്ട പ്രശ്നം പരിഹരിക്കുന്നതിനോ അല്ലെങ്കിൽ ഒരു നിർദ്ദിഷ്ട ജോലി ചെയ്യുന്നതിനോ രൂപകൽപ്പന ചെയ്തിട്ടുള്ളതാണ്.",
    options: ["ആപ്ലിക്കേഷൻ സോഫ്റ്റ്‌വെയർ", "സിസ്റ്റം സോഫ്റ്റ്‌വെയർ", "യൂട്ടിലിറ്റി സോഫ്റ്റ്‌വെയർ", "യൂസർ"],
    correctOptionIndex: 0, // Q61: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "Daam ഒരു ______ ആണ്.",
    options: ["ബാക്ടീരിയ", "മാൽവെയർ", "സൂപ്പർ കമ്പ്യൂട്ടർ", "ക്രിപ്റ്റോകറൻസി"],
    correctOptionIndex: 1, // Q62: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "യഥാർത്ഥ ലോകത്ത് വെർച്വൽ ഒബ്ജക്റ്റുകൾ ഓവർലേഡ് ചെയ്യാൻ അനുവദിക്കുന്ന സാങ്കേതികവിദ്യയുടെ പേര് എന്താണ്?",
    options: ["ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ്", "മെഷീൻ ലേണിംഗ്", "ഓഗ്മെന്റഡ് റിയാലിറ്റി", "വെർച്വൽ റിയാലിറ്റി"],
    correctOptionIndex: 2, // Q63: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019 പ്രകാരം ഏത് ഉപഭോക്തൃ അവകാശം ഉറപ്പുനൽകുന്നില്ല?",
    options: ["തിരഞ്ഞെടുക്കാനുള്ള അവകാശം", "ചൂഷണത്തിനുള്ള അവകാശം", "കേൾക്കാനുള്ള അവകാശം", "പരിഹാരം തേടാനുള്ള അവകാശം"],
    correctOptionIndex: 1, // Q64: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ദേശീയ വനിതാ കമ്മീഷന്റെ പ്രവർത്തനങ്ങൾ ഇതിൽ വ്യക്തമാക്കിയിരിക്കുന്നു:",
    options: [
      "1990-ലെ ദേശീയ വനിതാ കമ്മീഷൻ നിയമത്തിന്റെ 10-ാം വകുപ്പ്",
      "1990-ലെ ദേശീയ വനിതാ കമ്മീഷൻ നിയമത്തിന്റെ 15-ാം വകുപ്പ്",
      "1990-ലെ ദേശീയ വനിതാ കമ്മീഷൻ നിയമത്തിന്റെ 12-ാം വകുപ്പ്",
      "1990-ലെ ദേശീയ വനിതാ കമ്മീഷൻ നിയമത്തിന്റെ 3-ാം വകുപ്പ്",
    ],
    correctOptionIndex: 0, // Q65: A
  },
  // Q66 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "2005-ലെ വിവരാവകാശ നിയമത്തിന്റെ 2-ാം വകുപ്പിൽ ഇനിപ്പറയുന്നവയ്ക്കുള്ള അവകാശം ഉൾപ്പെടുന്നു:",
    options: [
      "ജോലി, രേഖകൾ എന്നിവയുടെ പരിശോധന",
      "രേഖകളുടെയോ ചാർജുകൾ, എക്സ്ട്രാക്ടുകൾ അല്ലെങ്കിൽ സാക്ഷ്യപ്പെടുത്തിയ പകർപ്പുകൾ എടുക്കൽ",
      "മെറ്റീരിയലിന്റെ സാക്ഷ്യപ്പെടുത്തിയ സാമ്പിളുകൾ എടുക്കൽ",
      "മുകളിൽ പറഞ്ഞവയെല്ലാം",
    ],
    correctOptionIndex: 3, // Q67: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "2012-ലെ കുട്ടികളുടെ ലൈംഗിക കുറ്റകൃത്യങ്ങളിൽ നിന്നുള്ള സംരക്ഷണ നിയമപ്രകാരമുള്ള കുറ്റം പ്രത്യേക കോടതി വിചാരണ ചെയ്തശേഷം, ഇരയായ കുട്ടിയുടെ തെളിവുകൾ ഇനിപ്പറയുന്ന പരിധിക്കുള്ളിൽ രേഖപ്പെടുത്തണം:",
    options: ["60 ദിവസം", "30 ദിവസം", "90 ദിവസം", "1 വർഷം"],
    correctOptionIndex: 1, // Q68: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പോക്സോ നിയമപ്രകാരം കുട്ടി ആരാണ്?",
    options: [
      "18 വയസ്സിന് താഴെയുള്ള ഏതൊരു വ്യക്തിയും",
      "16 വയസ്സിന് താഴെയുള്ള ഏതൊരു വ്യക്തിയും",
      "14 വയസ്സിന് താഴെയുള്ള ഏതൊരു വ്യക്തിയും",
      "10 വയസ്സിന് താഴെയുള്ള ഏതൊരു വ്യക്തിയും",
    ],
    correctOptionIndex: 0, // Q69: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ദേശീയ വനിതാ കമ്മീഷൻ 2024-ന്റെ അദ്ധ്യക്ഷൻ ആരാണ്?",
    options: ["രേഖ ശർമ്മ", "ജയന്തി പട്നായിക്", "മംത ശർമ്മ", "ലളിത കുമാരമംഗലം"],
    correctOptionIndex: 0, // Q70: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ബഹുഭുജത്തിന്റെ പുറംകോണുകളുടെ തുക അതിന്റെ അകകോണുകളുടെ തുകയുടെ 2 മടങ്ങാണ്. എങ്കിൽ ബഹുഭുജത്തിന് എത്ര വശങ്ങളുണ്ട്?",
    options: ["4", "3", "6", "5"],
    correctOptionIndex: 1, // Q71: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "12 വശങ്ങൾ ഉള്ള ഒരു ബഹുഭുജത്തിന്റെ അകകോണുകളുടെ തുക എത്ര?",
    options: ["1200", "1600", "1800", "2100"],
    correctOptionIndex: 2, // Q72: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "2, 5, 8, .... എന്ന ശ്രേണിയിലെ എത്രാമത്തെ പദത്തിന്റെ വർഗ്ഗമാണ് 2500?",
    options: ["14", "15", "16", "17"],
    correctOptionIndex: 3, // Q73: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "8% വാർഷിക കൂട്ടുപലിശ കണക്കാക്കുന്ന ഒരു ബാങ്കിൽ 25,000 രൂപ നിക്ഷേപിച്ചാൽ 2 വർഷങ്ങൾക്ക് ശേഷം കിട്ടുന്ന പലിശ എത്ര?",
    options: ["4,000", "4,160", "5,160", "5,260"],
    correctOptionIndex: 1, // Q74: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "(2½)² − (1½)² =",
    options: ["3", "4", "3½", "4½"],
    correctOptionIndex: 1, // Q75: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "1×2, 2×3, 3×4, ..... എന്ന ശ്രേണിയിലെ ആദ്യത്തെ 10 പദങ്ങളുടെ തുക:",
    options: ["340", "430", "440", "540"],
    correctOptionIndex: 2, // Q76: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ചതുർഭുജത്തിലെ കോണളവുകൾ 1 : 2 : 3 : 4 ആയാൽ വലിയ കോൺ എത്ര?",
    options: ["102", "144", "134", "154"],
    correctOptionIndex: 1, // Q77: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു സംഖ്യയോട് 1 കൂട്ടിയതിന്റെ വർഗ്ഗമൂലത്തിന്റെ വർഗ്ഗമൂലം 3 ആയാൽ സംഖ്യ എത്ര?",
    options: ["60", "70", "80", "90"],
    correctOptionIndex: 2, // Q78: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു വൃത്തസ്തൂപികയുടെ ആരം 2 മടങ്ങും ഉന്നതി 3 മടങ്ങും വർദ്ധിപ്പിച്ചാൽ വ്യാപ്തം എത്ര മടങ്ങായി വർദ്ധിക്കും?",
    options: ["9", "10", "11", "12"],
    correctOptionIndex: 3, // Q79: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "O കേന്ദ്രമായ ഒരു വൃത്തത്തിൽ ചാപം ACB-യുടെ അളവ് 260° ആയാൽ ∠ACB-യുടെ അളവ് എത്ര?",
    options: ["100°", "50°", "40°", "30°"],
    correctOptionIndex: 1, // Q80: B
  },
  // Q81 deleted ('X')
  {
    subjectCode: "general-english",
    questionMl: "What is the meaning of 'a dog in the manger policy'?",
    options: [
      "a person who considers others very low in status",
      "a hypocratic person",
      "a person who is very loyal to his master",
      "a man who prevents others from enjoying something",
    ],
    correctOptionIndex: 3, // Q82: D
  },
  {
    subjectCode: "general-english",
    questionMl: "Spot the error:\n(A) Although he left home early / (B) but he / (C) reached school late / (D) No error",
    options: ["(A)", "(B)", "(C)", "(D)"],
    correctOptionIndex: 1, // Q83: B
  },
  // Q84 deleted ('X')
  {
    subjectCode: "general-english",
    questionMl: 'Naveen said, "Need I go at once"? (Change into reported speech)',
    options: [
      "Naveen said if he had to go just then",
      "Naveen asked if I had to go just then",
      "Naveen requested if he had to go just then",
      "Naveen asked if he had to go just then",
    ],
    correctOptionIndex: 3, // Q85: D
  },
  {
    subjectCode: "general-english",
    questionMl: "None of the workmen arrived, ______?",
    options: ["do they?", "don't they?", "did they?", "didn't they?"],
    correctOptionIndex: 2, // Q86: C
  },
  // Q87 deleted ('X')
  {
    subjectCode: "general-english",
    questionMl: "______ bird in hand is worth two in ______ bush.",
    options: ["a, a", "the, a", "the, the", "a, the"],
    correctOptionIndex: 3, // Q88: D
  },
  {
    subjectCode: "general-english",
    questionMl: "He is being accused ______ theft.",
    options: ["of", "with", "in", "to"],
    correctOptionIndex: 0, // Q89: A
  },
  {
    subjectCode: "general-english",
    questionMl: "They have contacted everyone concerned (Change the voice):",
    options: [
      "Everyone have been contacted",
      "Everyone concerned have been contacted",
      "Everyone concerned has been contacted",
      "Everyone concerned is being contacted",
    ],
    correctOptionIndex: 2, // Q90: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ പറയുന്നവയിൽ ശരിയായ വാക്യപ്രയോഗമേത്?",
    options: [
      "കുട്ടികൾക്ക് കളിക്കുന്നതിനും പഠിക്കാനും വേണ്ട അവസരങ്ങൾ നൽകേണ്ടതാണ്",
      "കുട്ടികൾക്ക് പഠിക്കുന്നതിനും കളിക്കാനുമുള്ള അവസരങ്ങൾ നൽകേണ്ടതാണ്",
      "കുട്ടികൾക്ക് പഠിക്കുന്നതിനും കളിക്കുന്നതിനുമുള്ള അവസരങ്ങൾ നൽകേണ്ടതാണ്",
      "കുട്ടികൾക്ക് പഠിക്കുന്നതിനോടൊപ്പം കളിക്കുന്നതിനുമുള്ള അവസരം കൂടി നൽകേണ്ടതാണ്",
    ],
    correctOptionIndex: 2, // Q91: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെപ്പറയുന്നവയിൽ പൂജകബഹുവചനത്തിന് ഉദാഹരണം:",
    options: ["സ്വാമികൾ", "അവർ", "അവൻ", "അത്"],
    correctOptionIndex: 0, // Q92: A
  },
  {
    subjectCode: "regional-language",
    questionMl: '"വേദത്തെ സംബന്ധിച്ചത്" ശരിയായ ഒറ്റപ്പദമേത്?',
    options: ["വൈദികം", "വേദത്വം", "വേദി", "വേദപം"],
    correctOptionIndex: 0, // Q93: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "'ക്ഷണികം' എന്ന പദത്തിന്റെ വിപരീതപദം ഏതാണ്?",
    options: ["അക്ഷണികം", "ശാശ്വതം", "നശ്വരം", "നൈമിഷികം"],
    correctOptionIndex: 1, // Q94: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെപ്പറയുന്നവയിൽ 'നിലാവ്' എന്ന പദത്തിന്റെ ശരിയായ പര്യായ പദങ്ങൾ ഏവ?",
    options: ["നിലാവ് - ചന്ദ്രിക, കൗമുദി", "നിലാവ് - തിങ്കൾ, ഭാസ്ക്കരൻ", "നിലാവ് - നിശീഥിനി, രാവ്", "നിലാവ് - താര, താരകം"],
    correctOptionIndex: 0, // Q95: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "'അമ്പലം വിഴുങ്ങുക' എന്ന ശൈലിയുടെ അർത്ഥം താഴെ തന്നിരിക്കുന്ന ഉത്തരങ്ങളിൽ നിന്നും കണ്ടെത്തുക:",
    options: ["മുഴുവൻ കൊള്ളയടിക്കുക", "അമ്പലത്തെ വിഴുങ്ങുക", "അമ്പലം ചുറ്റുക", "എല്ലാം നശിപ്പിക്കുക"],
    correctOptionIndex: 0, // Q96: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ നിന്ന് ശരിയായ പദം കണ്ടെത്തുക:",
    options: ["ഭഗവദ്‌ഗീത", "ഭഗവത്‌ഗീത", "ഭഗവദ്ഗീത", "ഭഗവന്‌ഗീത"],
    correctOptionIndex: 2, // Q97: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "'വിണ്ടലം' ശരിയായ രീതിയിൽ പദം ചേർത്തെഴുതിയിരിക്കുന്നത് ഏതാണ്?",
    options: ["വിൺ + തലം", "വിണ്ണ് + തലം", "വിണ്ട് + തലം", "വിൺ + ടലം"],
    correctOptionIndex: 0, // Q98: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "'തലവേദന' എന്ന പദത്തിന്റെ ശരിയായ ഘടകപദങ്ങളേത്?",
    options: ["തലയുടെ വേദന", "തലയും വേദനയും", "തലയിലെ വേദന", "തലയ്ക്കുള്ള വേദന"],
    correctOptionIndex: 2, // Q99: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "ചന്ദനം എന്ന വാക്കിന് സമാനമായ പദം ഏത്?",
    options: ["കാഞ്ചനം", "മാലേയം", "കോടീരം", "ഗോരോചനം"],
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
