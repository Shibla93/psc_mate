import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2024 ALP/PKD (122/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "LDC 2024 ALP/PKD (122/2024-M) — Official PYQ Mock Test (96 Qs)";

// Extracted visually from 122-24 LDC Alappuzha, Palakkad.pdf (Code A) with Official FINAL Answer Key (page 14).
// Excluded: Q27, Q31, Q69 ('X' deleted in Final Key Code A), and Q51 (graph-based question).
// Revised Final Key answers applied: Q11 = B, Q15 = C, Q75 = C.
const QUESTIONS = [
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവരിൽ ആരാണ് കേരള ദേശീയ പ്രസ്ഥാനത്തിന്റെ ഭാഗമല്ലാതിരുന്നത്?",
    options: ["എ. വി. കുട്ടിമാളു അമ്മ", "ടി. സുനന്ദാമ്മ", "അക്കാമ്മ ചെറിയാൻ", "ആനി മസ്ക്രീൻ"],
    correctOptionIndex: 1, // Q1: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വന്ദേമാതരം ഏതു വിഭാഗത്തിൽ ഉൾപ്പെടുന്നു?",
    options: ["ഉർദു പത്രം", "ഉർദു മാസിക", "ബംഗാളി പത്രം", "ബംഗാളി മാസിക"],
    correctOptionIndex: 0, // Q2: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: '“മനുഷ്യന് ചില മൗലിക അവകാശങ്ങൾ ഉണ്ട്. അതിനെ ഹനിക്കാൻ ഒരു ഗവൺമെന്റിനും അവകാശമില്ല”. ഇത് ആരുടെ വാക്കുകളാണ്?',
    options: ["ജോൺ ലോക്ക്", "തോമസ് പെയിൻ", "ജോർജ്ജ് വാഷിംഗ്ടൺ", "ഹെൻട്രി കോർട്ട്"],
    correctOptionIndex: 0, // Q3: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സൺയാത് സെന്നിന്റെ തത്വങ്ങൾ ഏവ?\ni. ദേശീയത  ii. ജനാധിപത്യം  iii. സോഷ്യലിസം  iv. സ്വാതന്ത്ര്യം",
    options: ["i മാത്രം", "i ഉം ii ഉം", "i ഉം ii ഉം iii ഉം", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 2, // Q4: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "UN-ൽ ഇപ്പോൾ എത്ര അംഗങ്ങളാണ് ഉള്ളത്?",
    options: ["190", "191", "192", "193"],
    correctOptionIndex: 3, // Q5: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒന്നാം കറുപ്പ് യുദ്ധം അവസാനിപ്പിച്ച ഉടമ്പടി ഏത്?",
    options: ["നാങ്കിങ്ങ് ഉടമ്പടി", "ഷാങ്കായ് ഉടമ്പടി", "യാങ്ക്സി ഉടമ്പടി", "യെനാൻ ഉടമ്പടി"],
    correctOptionIndex: 0, // Q6: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹോഴ്സ് ലാറ്റിറ്റ്യൂഡ് ഇങ്ങനെയും അറിയപ്പെടുന്നു:",
    options: ["ഉപോഷ്ണ ഉച്ചമർദ മേഖല", "മധ്യരേഖാ ന്യൂനമർദ മേഖല", "ഉപധ്രുവീയ ന്യൂനമർദ മേഖല", "ധ്രുവീയ ഉച്ചമർദ മേഖല"],
    correctOptionIndex: 0, // Q7: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സൂര്യനു ചുറ്റുമുള്ള ഭൂമിയുടെ ഭ്രമണത്തിൽ സംഭവിക്കുന്ന ‘Perihelion’ എന്നതുകൊണ്ട് മനസ്സിലാക്കുന്നത്:",
    options: ["സൂര്യനും ഭൂമിയും അടുത്തടുത്തായി", "സൂര്യനും ഭൂമിയും അകലെയായി", "സൂര്യനും ഭൂമിയും നേർരേഖയിൽ", "മുകളിൽ പറഞ്ഞവ എല്ലാം"],
    correctOptionIndex: 0, // Q8: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "നമ്മുടെ അന്തരീക്ഷപാളികളിൽ അടങ്ങിയിരിക്കുന്ന ജലാംശമാണ്:",
    options: ["സാന്ദ്രീകരണം", "ചാലകം", "ജലപാതം", "ആർദ്രത"],
    correctOptionIndex: 3, // Q9: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയുടെ നാഷണൽ റിമോട്ട് സെൻസിംഗ് സെന്ററിന്റെ ആസ്ഥാനം എവിടെയാണ്?",
    options: ["ബാംഗ്ലൂർ", "തിരുവനന്തപുരം", "ഹൈദരാബാദ്", "ഡെറാഡൂൺ"],
    correctOptionIndex: 2, // Q10: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ദേശീയ ജലപാത 4 ഇവയിൽ ഏതൊക്കെ സ്ഥലങ്ങളെ ബന്ധിപ്പിക്കുന്നു?",
    options: ["ഹാൽദിയ – അലഹബാദ്", "കാക്കിനട – പുതുച്ചേരി", "ബ്രാഹ്മിണി – മഹാനദി ഡെൽറ്റ", "കൊല്ലം – കോട്ടപ്പുറം"],
    correctOptionIndex: 1, // Q11: B (revised in Final Key!)
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പരിക്രമണ തലത്തിൽ നിന്നും ഭൂമിയുടെ അക്ഷാംശ കോണിയ അളവാണ്:",
    options: ["0°", "90°", "23½°", "66½°"],
    correctOptionIndex: 3, // Q12: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ദേശീയ സാമ്പിൾ സർവ്വേ ഓഫീസ് (NSSO) നടത്തുന്ന സർവേയുടെ ഭാഗമല്ലാത്തത്?",
    options: ["തൊഴിൽ- തൊഴിലില്ലായ്മ സർവേ", "ഉപഭോക്തൃ ചെലവ് സർവേ", "ദേശീയ കുടുംബാരോഗ്യ സർവേ", "സാമ്പത്തിക സെൻസസ്"],
    correctOptionIndex: 2, // Q13: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉദാരവൽക്കരണ നയത്തിന് കീഴിൽ സർക്കാർ ആരംഭിച്ച സാമ്പത്തിക പരിഷ്ക്കാരങ്ങൾ:",
    options: [
      "വ്യാവസായിക, കാർഷിക, ധനകാര്യ മേഖലകളിലെ പരിഷ്ക്കാരങ്ങൾ",
      "വ്യാവസായിക, ധനകാര്യ മേഖലകളിലെ പരിഷ്ക്കാരങ്ങൾ",
      "കാർഷിക, ധനകാര്യ മേഖലകളിലെ പരിഷ്ക്കാരങ്ങൾ",
      "വ്യാവസായിക, കാർഷിക മേഖലയിലെ പരിഷ്ക്കാരങ്ങൾ",
    ],
    correctOptionIndex: 1, // Q14: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ ഹരിതവിപ്ലവം ആരംഭിച്ചത്, ഏത് പഞ്ചവത്സര പദ്ധതി കാലയളവിലാണ്?",
    options: ["ഒന്നാം പഞ്ചവത്സര പദ്ധതി", "രണ്ടാം പഞ്ചവത്സര പദ്ധതി", "മൂന്നാം പഞ്ചവത്സര പദ്ധതി", "നാലാം പഞ്ചവത്സര പദ്ധതി"],
    correctOptionIndex: 2, // Q15: C (revised in Final Key!)
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ ഏറ്റവും കൂടുതൽ ഗോതമ്പ് ഉത്പാദിപ്പിക്കുന്ന സംസ്ഥാനങ്ങളുടെ പട്ടികയിൽ, ഇനിപ്പറയുന്ന ശ്രേണികളിൽ ശരിയായത് ഏത്?",
    options: ["പഞ്ചാബ്, മധ്യപ്രദേശ്, ബീഹാർ", "മധ്യപ്രദേശ്, ബീഹാർ, പഞ്ചാബ്", "മധ്യപ്രദേശ്, പഞ്ചാബ്, ബീഹാർ", "പഞ്ചാബ്, ബീഹാർ, മധ്യപ്രദേശ്"],
    correctOptionIndex: 2, // Q16: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവയിൽ നീതി ആയോഗിന്റെ (NITI Aayog) പ്രവർത്തന പരിധിയിൽ വരാത്തത്?",
    options: [
      "ഗ്രാമതലത്തിൽ പദ്ധതികൾ ആവിഷ്ക്കരിക്കുന്നു.",
      "മത്സരപരവും സഹകരണപരവുമായ ഫെഡറലിസത്തെ പ്രോത്സാഹിപ്പിക്കുന്നു.",
      "പോളിസി ഗൈഡൻസും നിർദ്ദേശങ്ങളും നൽകുന്നു.",
      "പരിപാടികളും സംരംഭങ്ങളും നടപ്പിലാക്കുന്നത് നിരീക്ഷിക്കുകയും വിലയിരുത്തുകയും ചെയ്യുന്നു.",
    ],
    correctOptionIndex: 0, // Q17: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏത് ഇന്ത്യൻ പൊതുമേഖലാ ബാങ്കാണ് അടുത്തിടെ മറ്റൊന്നുമായി ലയിപ്പിച്ച് ആസ്തിയുടെ അടിസ്ഥാനത്തിൽ ഇന്ത്യയിലെ രണ്ടാമത്തെ വലിയ ബാങ്കായി മാറിയത്?",
    options: ["പഞ്ചാബ് നാഷണൽ ബാങ്ക്", "കനറാ ബാങ്ക്", "സ്റ്റേറ്റ് ബാങ്ക് ഓഫ് ഇന്ത്യ", "ബാങ്ക് ഓഫ് ബറോഡ"],
    correctOptionIndex: 3, // Q18: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യൻ സർക്കാരിന്റെ “മേക്ക് ഇൻ ഇന്ത്യ” സംരംഭം ലക്ഷ്യമിടുന്നത്?",
    options: [
      "ഇന്ത്യൻ നിർമ്മാണ മേഖലയിൽ നേരിട്ടുള്ള വിദേശ നിക്ഷേപം പ്രോത്സാഹിപ്പിക്കുക.",
      "ഇന്ത്യയിൽ നിന്നുള്ള അസംസ്കൃത വസ്തുക്കളുടെ കയറ്റുമതി പ്രോത്സാഹിപ്പിക്കുക.",
      "വിദേശ ഇറക്കുമതിയെ ആശ്രയിക്കുന്നത് വർദ്ധിപ്പിക്കുക.",
      "ബിസിനസ്സുകളിൽ സർക്കാർ നിയന്ത്രണങ്ങൾ കുറയ്ക്കുക.",
    ],
    correctOptionIndex: 0, // Q19: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു രാഷ്ട്രത്തിന്റെ ഭൂപ്രദേശം എന്ന ഘടകത്തിൽ ഉൾപ്പെടാത്തത് ഏത്?",
    options: [
      "ആ രാജ്യത്തിന്റെ കര മേഖല",
      "ആ രാജ്യത്തിന്റെ വായു മേഖല",
      "ആ രാജ്യത്തിന്റെ തീരത്തിൽ നിന്നും 12 നോട്ടിക്കൽ മൈലിനപ്പുറത്തുള്ള സമുദ്ര മേഖല",
      "ആ രാജ്യത്തിന്റെ തീരപ്രദേശം",
    ],
    correctOptionIndex: 2, // Q20: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു രാഷ്ട്രത്തിന്റെ അടിസ്ഥാന ഘടകത്തിൽ ഉൾപ്പെടുത്താനാവാത്തത്?",
    options: ["ഭൂപ്രദേശം", "ജനാധിപത്യം", "ജനങ്ങൾ", "പരമാധികാരം"],
    correctOptionIndex: 1, // Q21: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്ന അവകാശങ്ങളിൽ രാഷ്ട്രീയ അവകാശങ്ങൾ എന്ന ഗണത്തിൽ പെടുന്നത് ഏതൊക്കെ?\ni. ഔദ്യോഗിക സ്ഥാനങ്ങൾ വഹിക്കാനുള്ള അവകാശം  ii. ഗവൺമെന്റിനെ വിമർശിക്കാനുള്ള അവകാശം  iii. ഇന്ത്യയിൽ ഉടനീളം സഞ്ചരിക്കാനുള്ള അവകാശം  iv. സാർവത്രിക പ്രായപൂർത്തി വോട്ടവകാശം",
    options: ["iv മാത്രം", "i, ii മാത്രം", "i, iii, iv മാത്രം", "i, ii, iv മാത്രം"],
    correctOptionIndex: 3, // Q22: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉദ്യോഗസ്ഥ വൃന്ദം ഒരു ഗവൺമെന്റിന്റെ ഏതു വിഭാഗത്തിൽപ്പെടുന്നു?",
    options: ["നീതിന്യായ വിഭാഗം", "കാര്യനിർവ്വഹണ വിഭാഗം", "നിയമനിർമ്മാണ വിഭാഗം", "രാജ്യരക്ഷാ വിഭാഗം"],
    correctOptionIndex: 1, // Q23: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ രാജ്യസഭയുമായി ബന്ധപ്പെട്ട തെറ്റായ വസ്തുതകൾ ഏതെല്ലാം ആണ്?\ni. രാജ്യസഭാ സ്പീക്കർ സ്ഥാനം ഉപരാഷ്ട്രപതി വഹിക്കുന്നു.  ii. രാജ്യസഭ ഒരു സ്ഥിരം സഭയല്ല.  iii. രാജ്യസഭാംഗങ്ങളെ അഞ്ചുവർഷത്തേക്ക് തിരഞ്ഞെടുക്കുന്നു.  iv. രാജ്യസഭ ജനങ്ങളുടെ പ്രതിനിധി സഭയാണ്.",
    options: ["i, iii മാത്രം", "iii, iv മാത്രം", "ii, iii, iv മാത്രം", "i, iv മാത്രം"],
    correctOptionIndex: 2, // Q24: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ശ്രീ വി. മുരളീധരൻ എം. പി. കേന്ദ്ര ഗവൺമെന്റിൽ (2019-24) ഏതു വിഭാഗത്തിൽപ്പെടുന്ന മന്ത്രിസ്ഥാനം ആണ് കൈകാര്യം ചെയ്തിരുന്നത്?",
    options: ["ക്യാബിനറ്റ് മന്ത്രി", "സഹമന്ത്രി", "ഉപമന്ത്രി", "പ്രത്യേക ചുമതല"],
    correctOptionIndex: 1, // Q25: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "സുപ്രീംകോടതിയുമായി ബന്ധപ്പെട്ട് താഴെക്കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏത്?\ni. ജസ്റ്റിസ് ഹരിലാൽ ജെ. കനിയ ആയിരുന്നു സുപ്രീംകോടതിയുടെ ആദ്യ ചീഫ് ജസ്റ്റിസ്.\nii. സുപ്രീംകോടതിയിലെ ഇപ്പോഴത്തെ ചീഫ് ജസ്റ്റിസ് എ. ജെ. ദേശായി ആണ്.\niii. ഇന്ത്യയിലെ ഏറ്റവും ഉയർന്ന അപ്പീൽ കോടതിയാണ് ഇത്.\niv. ജില്ലാ കോടതികളുടെയും കീഴ് കോടതികളുടെയും മേൽനോട്ടം വഹിക്കുന്നത് സുപ്രീംകോടതിയാണ്.",
    options: ["i, ii, iv", "i, ii, iii", "i, iii", "i, iv"],
    correctOptionIndex: 2, // Q26: C
  },
  // Q27 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നതിൽ ഏതു പദ്ധതിയിലൂടെയാണ് പട്ടികവർഗ്ഗക്കാരായ അമ്മമാർക്കും കുട്ടികൾക്കും പോഷകാഹാരക്കുറവ് പരിഹരിക്കുന്നതിനായി പ്രതിമാസ ധനസഹായം ലഭിക്കുന്നത്?",
    options: ["അയ്യങ്കാളി പദ്ധതി", "നിർഭയ പദ്ധതി", "സ്വാസ്ഥ്യം പദ്ധതി", "ജനനി ജന്മ രക്ഷ"],
    correctOptionIndex: 3, // Q28: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കല്ലൻ പൊക്കുടൻ പരിസ്ഥിതി സംരക്ഷണത്തിനായി ഏത് മേഖലയിലാണ് പ്രമുഖ സാന്നിധ്യമായിരുന്നത്?",
    options: ["ജല സംരക്ഷണ പ്രവർത്തനങ്ങൾ", "കണ്ടൽക്കാടുകളുടെ സംരക്ഷണം", "എൻഡോസൾഫാൻ ദുരിതബാധിതരുടെ അവകാശ സംരക്ഷണം", "വന്യജീവി-വനജൈവവൈവിധ്യ പ്രവർത്തനം"],
    correctOptionIndex: 1, // Q29: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "സംസ്ഥാന ദുരന്തനിവാരണ അതോറിറ്റി അധ്യക്ഷൻ ആരാണ്?",
    options: ["ശ്രീ കെ. രാജൻ", "ശ്രീ പി. പ്രസാദ്", "ശ്രീ ഡോക്ടർ വി. വേണു ഐ എ എസ്", "ശ്രീ പിണറായി വിജയൻ"],
    correctOptionIndex: 3, // Q30: D
  },
  // Q31 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "“തെളിനീരൊഴുകും നവകേരളം പദ്ധതി” ലക്ഷ്യമിടുന്നത്:",
    options: [
      "പഞ്ചായത്തുകളുടെ നേതൃത്വത്തിലുള്ള മഴക്കുഴി നിർമ്മാണം",
      "സംസ്ഥാനത്തെ മുഴുവൻ ജലാശയങ്ങളെയും മാലിന്യമുക്തമാക്കാൻ",
      "ജില്ലാ പഞ്ചായത്തിന്റെ നേതൃത്വത്തിലുള്ള കുടിവെള്ള പദ്ധതി",
      "ഖരമാലിന്യ – പ്ലാസ്റ്റിക് നിർമ്മാർജ്ജനം",
    ],
    correctOptionIndex: 1, // Q32: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒന്നായ് മുന്നേറാം എന്ന വാക്യം ഏത് ഉദ്യമത്തിന്റെ ലോഗോയോടൊപ്പം ആണ് കാണുന്നത്?",
    options: ["കുടുംബശ്രീ", "ശുചിത്വമിഷൻ", "ദേശീയ തൊഴിലുറപ്പ് പദ്ധതി", "സാക്ഷരതാ മിഷൻ"],
    correctOptionIndex: 0, // Q33: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മസ്തിഷ്കത്തിൽ ‘ഡോപമിൻ’ എന്ന നാഡീയ പ്രേഷകത്തിന്റെ ഉല്പാദനം കുറയുന്നതു മൂലം ശരീരത്തിന് വിറയൽ, പേശികളുടെ ക്രമരഹിതമായ ചലനം, ശരീരതുലന നില നഷ്ടമാകുക എന്നീ അവസ്ഥകൾ കാണപ്പെടുന്നു. ഇത് ഏത് രോഗത്തിന്റെ ലക്ഷണങ്ങളാണ്?",
    options: ["അൽഷിമേഴ്സ്", "പാർക്കിൻസൺസ്", "പക്ഷാഘാതം", "അപസ്മാരം"],
    correctOptionIndex: 1, // Q34: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ തൊഴിൽ ജന്യരോഗം അല്ലാത്തത് ഏത്?",
    options: ["സിലിക്കോസിസ്", "സോറിയാസിസ്", "ന്യൂമോകോണിയോസിസ്", "ആസ്ബറ്റോസിസ്"],
    correctOptionIndex: 1, // Q35: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മനുഷ്യശരീരത്തിൽ പ്രവേശിക്കുന്ന രോഗാണുക്കളെ വിഴുങ്ങി നശിപ്പിക്കുന്ന പ്രവർത്തനമാണ് ‘ഫാഗോസൈറ്റോസിസ്’. ഈ പ്രവർത്തനം നടത്തുന്ന ശ്വേത രക്താണുക്കൾ ഏതൊക്കെ?",
    options: ["ന്യൂട്രോഫിൽ, ലിംഫോസൈറ്റ്", "ഇസ്നോഫിൽ, ന്യൂട്രോഫിൽ", "മോണോസൈറ്റ്, ന്യൂട്രോഫിൽ", "മോണോസൈറ്റ്, ലിംഫോസൈറ്റ്"],
    correctOptionIndex: 2, // Q36: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഡി. ഡി. റ്റി. പോലുള്ള കീടനാശിനികൾ സൃഷ്ടിക്കുന്ന പാരിസ്ഥിതിക ആരോഗ്യ പ്രശ്നങ്ങൾ പ്രതിപാദിച്ച് റേച്ചൽ കാഴ്സൺ എന്ന അമേരിക്കൻ ഗവേഷക പ്രസിദ്ധീകരിച്ച പുസ്തകം ഏത്?",
    options: ["ബ്ലൂ എക്കണോമി", "പ്രകൃതിയുടെ നിറങ്ങൾ (കളേഴ്സ് ഓഫ് എർത്ത്)", "അതിജീവനത്തിനായി ഒരു ബ്ലൂപ്രിന്റ്", "നിശബ്ദ വസന്തം (സൈലന്റ് സ്പ്രിങ്ങ്)"],
    correctOptionIndex: 3, // Q37: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സ്ഥൂല ധാതുക്കൾ ഏതൊക്കെ?",
    options: [
      "കാൽസ്യം, പൊട്ടാസ്യം, ക്ലോറൈഡ്, സോഡിയം",
      "സോഡിയം, മഗ്നീഷ്യം, സിങ്ക്, കോപ്പർ",
      "അയൺ, കാൽസ്യം, ക്ലോറൈഡ്, മഗ്നീഷ്യം",
      "കാൽസ്യം, മഗ്നീഷ്യം, അയൺ, സിങ്ക്",
    ],
    correctOptionIndex: 0, // Q38: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മാതാപിതാക്കൾ നഷ്ടപ്പെടുകയോ അല്ലെങ്കിൽ ഒരാൾ മരിക്കുകയും ജീവിച്ചിരിക്കുന്ന ആൾക്ക് കുട്ടികളെ സംരക്ഷിക്കാൻ സാമ്പത്തിക സ്ഥിതി ഇല്ലാതെ വന്നാൽ കുട്ടികൾക്ക് വിദ്യാഭ്യാസ ധനസഹായം നൽകുന്ന പദ്ധതി:",
    options: ["താലോലം", "സമാശ്വാസം", "സ്നേഹപൂർവ്വം", "സാന്ത്വനം"],
    correctOptionIndex: 2, // Q39: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "പുൽമേടുകളും വന്യജീവികളെയും സംരക്ഷിക്കുന്നതിനായി മഹാരാഷ്ട്രയിൽ വരുന്ന കൺസർവേഷൻ റിസർവ്:",
    options: ["റോപാർ വെറ്റ്ലാൻഡ്", "അറ്റ്പാഡി", "ബിലാസ്പൂർ", "ടിക്കോണിയ"],
    correctOptionIndex: 1, // Q40: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "പരമ്പരാഗത വൈദ്യശാസ്ത്ര ഗവേഷണത്തിനുള്ള സഹകരണ കേന്ദ്രമായി WHO, 2024 ജൂൺ 3-ന് ആയുഷ് മന്ത്രാലയത്തിന്റെ CCRAS കീഴിലുള്ള ഏത് യൂണിറ്റിനെയാണ് നിയോഗിച്ചത്?",
    options: ["AIIMS – ന്യൂ ഡെൽഹി", "NIMS – ജയ്പൂർ", "NIIMH – ഹൈദരാബാദ്", "ICMR – ന്യൂ ഡെൽഹി"],
    correctOptionIndex: 2, // Q41: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രകാശരശ്മി ഒരു പ്രിസത്തിൽ കൂടി കടന്നു പോകുമ്പോൾ ഏഴ് വർണ്ണങ്ങളായി മാറുന്ന പ്രതിഭാസമാണ്:",
    options: ["അപവർത്തനം", "പ്രതിഫലനം", "വിസരണം", "പൂർണ്ണ ആന്തര പ്രതിഫലനം"],
    correctOptionIndex: 2, // Q42: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "‘Law of inertia’ എന്നറിയപ്പെടുന്ന ന്യൂട്ടന്റെ ചലന നിയമം ഏത്?",
    options: ["ന്യൂട്ടന്റെ ഒന്നാം ചലന നിയമം", "ന്യൂട്ടന്റെ രണ്ടാം ചലന നിയമം", "ന്യൂട്ടന്റെ മൂന്നാം ചലന നിയമം", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 0, // Q43: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹൈഡ്രോളിക് ലിഫ്റ്റിന്റെ പ്രവർത്തന തത്വം എന്ത്?",
    options: ["ആർക്കമെഡിസ് തത്വം", "ബെർണോളിസ് തത്വം", "പാസ്ക്കൽസ് നിയമം", "ഫോട്ടോ ഇലക്ട്രിക് ഇഫക്റ്റ്"],
    correctOptionIndex: 2, // Q44: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "‘Train – 18’ എന്നറിയപ്പെടുന്ന എക്സ്പ്രസ് ട്രെയിൻ ഏത്?",
    options: ["ജനശതാബ്ദി എക്സ്പ്രസ്", "വന്ദേഭാരത് എക്സ്പ്രസ്", "കേരള എക്സ്പ്രസ്", "രാജധാനി എക്സ്പ്രസ്"],
    correctOptionIndex: 1, // Q45: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ചന്ദ്രയാൻ-3-ന്റെ ലാൻഡറിന്റെ പേര് എന്ത്?",
    options: ["വിക്രം", "ആര്യഭട്ട", "രംഭ", "ആദിത്യ"],
    correctOptionIndex: 0, // Q46: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ആധുനിക ആവർത്തന പട്ടികയിലെ അറ്റോമിക നമ്പർ ഏറ്റവും കൂടിയ മൂലകത്തിന്റെ പേര് എന്ത്?",
    options: ["ഒഗനെസൺ", "ടെന്നസിൻ", "മോസ്കോവിയം", "നിഹോണിയം"],
    correctOptionIndex: 0, // Q47: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏത് നിശ്ചിത അനുപാതത്തിൽ ഏതെല്ലാം ഗാഢ ആസിഡുകൾ ചേർത്താണ് അക്വാറീജിയ ലഭിക്കുന്നത്?",
    options: ["1 HCl : 3 HNO₃", "1 HNO₃ : 3 HCl", "1 HCN : 3 HCl", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 1, // Q48: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ശാസ്ത്രജ്ഞനും അവർ മൂലകങ്ങളെ വർഗ്ഗീകരിച്ചിരിക്കുന്ന ബന്ധവും ചേർക്കുക:\n1. ഹെൻറി മോസ്ലി  2. മെൻഡലിയേഫ്  3. ന്യൂലാൻഡ്സ്  4. ഡോബറൈനർ\na. ആറ്റോമിക മാസ്സ്  b. ത്രികങ്ങൾ  c. ആറ്റോമിക നമ്പർ  d. അഷ്ടക നിയമം",
    options: ["1-a, 2-b, 3-c, 4-d", "1-c, 2-d, 3-a, 4-b", "1-b, 2-c, 3-d, 4-a", "1-c, 2-a, 3-d, 4-b"],
    correctOptionIndex: 3, // Q49: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏറ്റവും കാഠിന്യമുള്ള ലോഹം ഏത്?",
    options: ["ഓസ്മിയം", "മെർക്കുറി", "ക്രോമിയം", "ഇരിഡിയം"],
    correctOptionIndex: 2, // Q50: C
  },
  // Q51 excluded (graph diagram)
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ നൽകിയിരിക്കുന്നതിൽ എസ്. കെ. പൊറ്റെക്കാടിന്റെ രചനകൾ മാത്രം ഉൾപ്പെട്ടത് ഏത്?",
    options: [
      "വിഷകന്യക, ചന്ദ്രകാന്തം, ബാലിദ്വീപ്, എന്റെ വഴിയമ്പലങ്ങൾ",
      "സർഗസംഗീതം, ആയിഷ, നാടൻ പ്രേമം, രാജാങ്കണം",
      "മേഘച്ഛായ, ആയിഷ, ഋഷിപ്രസാദം, ഉജ്ജയിനി",
      "അഗ്നിശലഭങ്ങൾ, ഏണിപ്പടികൾ, തോരാമഴ, ഒരു ദേശത്തിന്റെ കഥ",
    ],
    correctOptionIndex: 0, // Q52: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "‘ഋശ്യശൃംഗനും അലങ്കാണ്ടരും’ എന്ന നാടകം രചിച്ചത്:",
    options: ["എൻ. എൻ. പിള്ള", "എൻ. കൃഷ്ണപിള്ള", "വൈലോപ്പിള്ളി ശ്രീധരമേനോൻ", "ഇടശ്ശേരി ഗോവിന്ദൻ നായർ"],
    correctOptionIndex: 2, // Q53: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ടോക്കിയോ ഒളിമ്പിക്സിൽ നീരജ് ചോപ്ര ജാവലിൻ ത്രോ മത്സരത്തിൽ സുവർണ നേട്ടം കൈവരിക്കുവാൻ താണ്ടിയ ദൂരം:",
    options: ["87.85 മീറ്റർ", "87.58 മീറ്റർ", "86.58 മീറ്റർ", "88.58 മീറ്റർ"],
    correctOptionIndex: 1, // Q54: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഗബ്രിയേൽ ഗാർസിയ മാർക്കേസിന്റെ മരണാനന്തരം പ്രസിദ്ധീകരിച്ച അദ്ദേഹത്തിന്റെ നോവൽ:",
    options: ["വിഷാദവേശ്യകളെക്കുറിച്ചുള്ള ഓർമ്മകൾ", "അൺടിൽ ഓഗസ്റ്റ്", "കോളറ കാലത്തെ പ്രണയം", "ടെസ്റ്റമെന്റ്സ് ബിട്രെയ്ഡ്"],
    correctOptionIndex: 1, // Q55: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "അന്താരാഷ്ട്ര ഫീച്ചർ സിനിമ വിഭാഗത്തിൽ 2024-ൽ ഓസ്കാർ പുരസ്കാരം ലഭിച്ച സിനിമ:",
    options: ["ഓപ്പൺ ഹൈമർ", "പുവർ തിങ്ങ്സ്", "ദി സോൺ ഓഫ് ഇന്ററസ്റ്റ്", "ദി ലാസ്റ്റ് റിപ്പയർ ഷോപ്പ്"],
    correctOptionIndex: 2, // Q56: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "“നന്മകൾ കേട്ടത് കണ്ടത് ചൊല്ലാൻ നാക്കിനു കഴിയട്ടെ തിന്മകൾ കണ്ടാൽ കൊത്തിക്കീറാൻ കൊക്കിന് കഴിയട്ടെ”. ഈ വരികൾ രചിച്ച കവിയാര്?",
    options: ["അയ്യപ്പപ്പണിക്കർ", "വള്ളത്തോൾ", "ഒ. എൻ. വി.", "മധുസൂദനൻ നായർ"],
    correctOptionIndex: 0, // Q57: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "രചയിതാക്കളെയും രചനകളെയും ചേരുംപടി ചേർക്കുക:\n1. രാമപുരത്തു വാര്യർ  2. കുഞ്ചൻ നമ്പ്യാർ  3. സുഭാഷ് ചന്ദ്രൻ  4. കാളിദാസൻ\na. ഋതുസംഹാരം  b. പറുദീസാനഷ്ടം  c. കുചേലവൃത്തം  d. ഘോഷയാത്ര",
    options: ["1-c, 2-d, 3-b, 4-a", "1-c, 2-a, 3-b, 4-d", "1-d, 2-c, 3-b, 4-a", "1-d, 2-a, 3-c, 4-b"],
    correctOptionIndex: 0, // Q58: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഒരു നെറ്റ്‌വർക്ക് ഹബ്ബിന്റെ കാര്യത്തിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\ni. ഒരു പ്രൈവറ്റ് നെറ്റ്‌വർക്കിലെ വിവിധ കമ്പ്യൂട്ടറുകളെ തമ്മിൽ ബന്ധിപ്പിക്കുവാൻ ഉപയോഗിക്കുന്നു.\nii. ഡാറ്റാ പായ്ക്കറ്റുകൾ സ്വീകർത്താവിന് മാത്രം അയയ്ക്കുന്നു.\niii. ഹബ്ബിന് ഒരു ഇൻപുട്ട് പോർട്ടും ഒരു ഔട്ട്പുട്ട് പോർട്ടും ആണ് ഉള്ളത്.",
    options: ["ii and iii മാത്രം", "i and iii മാത്രം", "i മാത്രം", "മുകളിൽ പറഞ്ഞവ എല്ലാം"],
    correctOptionIndex: 2, // Q59: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "സ്പ്രെഡ്ഷീറ്റ് സോഫ്റ്റ്‌വെയറിൽ സങ്കീർണ്ണമായ കണക്കുകൂട്ടലുകൾ നടത്തുന്നതിനുള്ള ഒരു എളുപ്പമാർഗ്ഗമേത്?",
    options: ["ഗ്രാഫ്", "ഫങ്ഷൻസ്", "മാത്തമാറ്റിക്കൽ പാക്കേജ്", "ബ്ലോക്ക്"],
    correctOptionIndex: 1, // Q60: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു വയർലെസ്സ് റൂട്ടറിന്റെ പരിധി വിപുലീകരിക്കാൻ താഴെ പറയുന്ന ഏത് ഉപകരണമാണ് സഹായിക്കുക?",
    options: ["വയർലെസ്സ് റിപ്പീറ്റർ", "സ്വിച്ച്", "വയർലെസ്സ് ബ്രിഡ്ജ്", "നെറ്റ്‌വർക്ക് ഇന്റർഫേസ് കാർഡ്"],
    correctOptionIndex: 0, // Q61: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു പോയിന്റിങ്ങ് ഇൻപുട്ട് ഡിവൈസിന് ഉദാഹരണം ഏത്?",
    options: ["കീ ബോർഡ്", "മൗസ്", "സ്കാനർ", "OMR"],
    correctOptionIndex: 1, // Q62: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ ഏറ്റവും കൂടുതൽ ഉപയോഗിക്കുന്ന വെബ് ബ്രൗസർ ഏത്?",
    options: ["ഓപ്പറ", "ഗൂഗിൾ ക്രോം", "ഫയർഫോക്സ്", "ഗൂഗിൾ മീറ്റ്"],
    correctOptionIndex: 1, // Q63: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പോക്സോ നിയമത്തിലെ ഏത് വകുപ്പാണ് കുട്ടിയെ അശ്ലീല ആവശ്യങ്ങൾക്ക് ഉപയോഗിക്കുന്നതിനുള്ള ശിക്ഷയെ കുറിച്ച് പ്രതിപാദിക്കുന്നത്?",
    options: ["വിഭാഗം 4", "വിഭാഗം 6", "വിഭാഗം 12", "വിഭാഗം 14"],
    correctOptionIndex: 3, // Q64: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019 പ്രകാരം സ്ഥാപിതമായ സെൻട്രൽ കൺസ്യൂമർ പ്രൊട്ടക്ഷൻ അതോറിറ്റിയുടെ (CCPA) പ്രാഥമിക പ്രവർത്തനം എന്താണ്?",
    options: [
      "ഉപഭോക്തൃ അവബോധം പ്രോത്സാഹിപ്പിക്കുന്നതിന്",
      "ഉപഭോക്തൃ സാധനങ്ങൾ നിയന്ത്രിക്കുന്നതിന്",
      "ഉപഭോക്താക്കളുടെ അവകാശങ്ങൾ സംരക്ഷിക്കുന്നതിനും നടപ്പിലാക്കുന്നതിനും",
      "പരസ്യ നിലവാരം നിരീക്ഷിക്കാൻ",
    ],
    correctOptionIndex: 2, // Q65: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "DV നിയമത്തിലെ ഏത് വകുപ്പാണ് ഗാർഹിക പീഡനത്തെ നിർവചിക്കുന്നത്?",
    options: ["വിഭാഗം 2", "വിഭാഗം 3", "വിഭാഗം 4", "വിഭാഗം 5"],
    correctOptionIndex: 1, // Q66: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഏത് നിയമ പ്രകാരമാണ് NHRC സ്ഥാപിച്ചത്?",
    options: ["മനുഷ്യാവകാശ സംരക്ഷണ നിയമം, 1993", "ദേശീയ മനുഷ്യാവകാശ നിയമം, 1993", "മൗലികാവകാശ നിയമം, 1993", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 0, // Q67: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "നിർദ്ദിഷ്ട സമയപരിധിക്കുള്ളിൽ ഒരു അപേക്ഷ സ്വീകരിക്കാൻ വിസമ്മതിച്ചതിന് അല്ലെങ്കിൽ വിവരങ്ങൾ നൽകാത്തതിന് ഒരു പബ്ലിക് ഇൻഫർമേഷൻ ഓഫീസർക്ക് (PIO) ഇൻഫർമേഷൻ കമ്മീഷൻ ചുമത്താവുന്ന പരമാവധി ശിക്ഷ എന്താണ്?",
    options: ["₹ 10,000", "₹ 25,000", "₹ 50,000", "₹ 1,00,000"],
    correctOptionIndex: 1, // Q68: B
  },
  // Q69 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു പരാതിയുടെ അന്വേഷണ സമയത്ത് വിവരാവകാശ കമ്മീഷന് എന്ത് അധികാരമാണ് ഉള്ളത്?",
    options: [
      "വ്യക്തികളെ വിളിച്ചുവരുത്തി ഹാജരാകാൻ നിർബന്ധിക്കുകയും സത്യപ്രതിജ്ഞയിൽ വാക്കാലുള്ളതോ രേഖാമൂലമോ ആയ തെളിവുകൾ നൽകാൻ അവരെ നിർബന്ധിക്കുകയും ചെയ്യുക",
      "രേഖകളുടെ കണ്ടെത്തലും പരിശോധനയും ആവശ്യമാണ്",
      "ഏതെങ്കിലും കോടതിയിൽ നിന്നോ ഓഫീസിൽ നിന്നോ ഏതെങ്കിലും പൊതുരേഖയോ അതിന്റെ പകർപ്പുകളോ ആവശ്യപ്പെടുക",
      "മുകളിൽ പറഞ്ഞവയെല്ലാം",
    ],
    correctOptionIndex: 3, // Q70: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "3 പെൻസിലിനും 4 പേനയ്ക്കും കൂടി 66 രൂപയാണ് വില. 6 പെൻസിലിനും 3 പേനയ്ക്കുമാണെങ്കിൽ 72 രൂപയും. എങ്കിൽ ഒരു പേനയുടെ വില എത്രയാണ്?",
    options: ["9", "11", "12", "13"],
    correctOptionIndex: 2, // Q71: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "തീവണ്ടിയിൽ 360 കി. മീ. ദൂരം യാത്ര ചെയ്യാൻ 4 മണിക്കൂർ 30 മിനുട്ട് എടുത്തു. എങ്കിൽ തീവണ്ടിയുടെ ശരാശരി വേഗം എത്രയാണ്?",
    options: ["40 കി. മീ./മണിക്കൂർ", "60 കി. മീ./മണിക്കൂർ", "80 കി. മീ./മണിക്കൂർ", "90 കി. മീ./മണിക്കൂർ"],
    correctOptionIndex: 2, // Q72: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "താഴെ തന്നിരിക്കുന്ന ഭിന്നസംഖ്യകളിൽ ഏറ്റവും വലുത് ഏത്?\n2/5, 7/10, 3/4, 2/1",
    options: ["2/5", "7/10", "3/4", "2/1"],
    correctOptionIndex: 3, // Q73: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "വീടിന് ചായം തേയ്ക്കുമ്പോൾ 24 ലിറ്റർ ചായത്തിന്റെ കൂടെ 3 ലിറ്റർ ടർപെന്റൈൻ ആണ് ചേർത്തത്. 32 ലിറ്റർ ചായത്തിന്റെ കൂടെ എത്ര ലിറ്റർ ടർപെന്റൈൻ ചേർക്കണം?",
    options: ["3.5 ലിറ്റർ", "4 ലിറ്റർ", "4.5 ലിറ്റർ", "5 ലിറ്റർ"],
    correctOptionIndex: 1, // Q74: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "നാലുവർഷം മുമ്പ് റഹീമിന്റെ പ്രായം, രാമുവിന്റെ പ്രായത്തിന്റെ മൂന്ന് മടങ്ങായിരുന്നു. രണ്ട് വർഷം കഴിയുമ്പോൾ ഇത് രണ്ട് മടങ്ങാകും. എന്നാൽ രാമുവിന്റെ ഇപ്പോഴത്തെ വയസ്സ് എത്ര?",
    options: ["4", "6", "10", "12"],
    correctOptionIndex: 2, // Q75: C (revised in Final Key!)
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഉചിതമായ ബന്ധം കണ്ടെത്തി പൂരിപ്പിക്കുക.\nMARK : PDUN : : SCOR :",
    options: ["VGRU", "VFRU", "VFRT", "WFRU"],
    correctOptionIndex: 1, // Q76: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക.\n2, 3, 4, 5",
    options: ["2", "3", "4", "5"],
    correctOptionIndex: 2, // Q77: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "രണ്ട് സംഖ്യകളിൽ ആദ്യത്തേത് രണ്ടാമത്തേതിന്റെ അഞ്ചിരട്ടിയാണ്. സംഖ്യകളുടെ തുക 96 ആയാൽ ചെറിയ സംഖ്യ ഏത്?",
    options: ["16", "80", "36", "30"],
    correctOptionIndex: 0, // Q78: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരാൾ തന്റെ വീട്ടിൽ നിന്ന് 300 മീ. തെക്കോട്ട് നടന്നു. പിന്നീട് ഇടത്തോട്ട് തിരിഞ്ഞ് 100 മീ. പോയശേഷം വലത്തോട്ട് തിരിഞ്ഞ് 200 മീ. സഞ്ചരിച്ച് വീണ്ടും വലത്തോട്ട് തിരിഞ്ഞ് 100 മീ. നടന്നാൽ അയാൾ വീട്ടിൽ നിന്നും ഏത് ദിശയിൽ എത്ര അകലെയാണ്?",
    options: ["500 മീറ്റർ വടക്ക്", "500 മീറ്റർ പടിഞ്ഞാറ്", "600 മീറ്റർ കിഴക്ക്", "500 മീറ്റർ തെക്ക്"],
    correctOptionIndex: 3, // Q79: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ക്ലോക്കിലെ സമയം 5.10 ആയാൽ പ്രതിബിംബത്തിലെ സമയം എത്രയായിരിക്കും?",
    options: ["6.50", "6.20", "7.20", "7.50"],
    correctOptionIndex: 0, // Q80: A
  },
  {
    subjectCode: "general-english",
    questionMl: "He came early, ______? Use the correct question tag.",
    options: ["did he ?", "do he ?", "didn't he ?", "doesn't he ?"],
    correctOptionIndex: 2, // Q81: C
  },
  {
    subjectCode: "general-english",
    questionMl: "If I prepared well, I ______ the project. Choose the right verb.",
    options: ["would have completed", "will complete", "would completed", "would complete"],
    correctOptionIndex: 3, // Q82: D
  },
  {
    subjectCode: "general-english",
    questionMl: "One of my friends ______ with me yesterday. Choose the right option.",
    options: ["was", "were", "is", "have"],
    correctOptionIndex: 0, // Q83: A
  },
  {
    subjectCode: "general-english",
    questionMl: "I am sure that somebody was spying ______ us. Choose the correct preposition.",
    options: ["for", "on", "in", "about"],
    correctOptionIndex: 1, // Q84: B
  },
  {
    subjectCode: "general-english",
    questionMl: 'They said, “We arrived late”. Change the speech.',
    options: [
      "They said that they arrived late.",
      "They said that they have arrived late.",
      "They said that they had arrived late.",
      "They said that they will arrive late.",
    ],
    correctOptionIndex: 2, // Q85: C
  },
  {
    subjectCode: "general-english",
    questionMl: "Which is the synonym for the word, ‘resemblance’?",
    options: ["similarity", "diversity", "difference", "originality"],
    correctOptionIndex: 0, // Q86: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Identify the meaning of the idiom, “a piece of cake”.",
    options: ["very tasty", "good looking", "difficult to cook", "very easy task"],
    correctOptionIndex: 3, // Q87: D
  },
  {
    subjectCode: "general-english",
    questionMl: "A group of monkeys is called:",
    options: ["school", "flock", "herd", "troop"],
    correctOptionIndex: 3, // Q88: D
  },
  {
    subjectCode: "general-english",
    questionMl: "The fear of the dark is known as:",
    options: ["nyctophobia", "claustrophobia", "chronophobia", "aerophobia"],
    correctOptionIndex: 0, // Q89: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Write the one word substitute for the art related to decorative and beautiful handwriting.",
    options: ["orthography", "calligraphy", "psephology", "numerology"],
    correctOptionIndex: 1, // Q90: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "ഒറ്റപ്പദമെഴുതുക : ഉണർന്നിരിക്കുന്ന അവസ്ഥ.",
    options: ["ഉൺമ", "ജാഗരം", "നിരതം", "ബോധനം"],
    correctOptionIndex: 1, // Q91: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "‘തിരുവടി’ എന്ന പദം പിരിച്ചെഴുതിയാൽ:",
    options: ["തിരു + അടി", "തിരു + വടി", "തിർ + ഉവടി", "തിരുവ + അടി"],
    correctOptionIndex: 0, // Q92: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "‘കുതികാൽ വെട്ടുക’ എന്ന പ്രയോഗം കൊണ്ട് ഉദ്ദേശിക്കുന്നത്:\ni. വഞ്ചിക്കുക  ii. ഉയർച്ച തടയുക  iii. അവസാനിപ്പിക്കുക  iv. ചില്ല മുറിക്കുക",
    options: ["ii ഉം iii ഉം ശരിയാണ്", "i ഉം ii ഉം ശരിയാണ്", "i ഉം iv ഉം ശരിയാണ്", "iv മാത്രം ശരിയാണ്"],
    correctOptionIndex: 1, // Q93: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "പൂജക ബഹുവചനത്തിന് ഉദാഹരണമായ പദം താഴെ പറയുന്നവയിൽ ഏതാണ്?",
    options: ["പുഷ്പങ്ങൾ", "വൈദ്യർ", "അധ്യാപകർ", "ദേവകൾ"],
    correctOptionIndex: 1, // Q94: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ കൊടുത്തവയിൽ തെറ്റായ പദം ഏത്?",
    options: ["ജിജ്ഞാസ", "ഉത്തരവാദിത്വം", "ആസ്തിക്യം", "ആദരാജ്ഞലി"],
    correctOptionIndex: 3, // Q95: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "‘പ്രാചീനം’ എന്ന പദത്തിന്റെ വിപരീതപദം എഴുതുക.",
    options: ["ആധുനികം", "പുരാതനം", "അർവാചീനം", "അപ്രാചീനം"],
    correctOptionIndex: 2, // Q96: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "‘മഞ്ഞ്’ എന്നർത്ഥം വരാത്ത പദം ഏത്?",
    options: ["നീഹാരം", "തുഷാരം", "തുഹിനം", "നിധനം"],
    correctOptionIndex: 3, // Q97: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "വിഗ്രഹാർത്ഥം എഴുതുക : പാദപങ്കജം.",
    options: ["പാദമാകുന്ന പങ്കജം", "പാദത്തിലെ പങ്കജം", "പാദവും പങ്കജവും", "പങ്കജമാകുന്ന പാദം"],
    correctOptionIndex: 0, // Q98: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "‘Slow and steady wins the race’ – എന്ന ആശയം ലഭിക്കുന്ന ചൊല്ല് താഴെ പറയുന്നവയിൽ നിന്നും എഴുതുക.",
    options: ["പതുക്കെ പറഞ്ഞാലും പന്തളത്തു കേൾക്കാം", "മടിയൻ മല ചുമക്കും", "നിലക്കു നിന്നാൽ മലക്കു സമം", "മെല്ലെത്തിന്നാൽ മുള്ളും തിന്നാം"],
    correctOptionIndex: 3, // Q99: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "ചേർത്തെഴുതുക : കടൽ + പുറം",
    options: ["കടൽ പുറം", "കടൽപ്പുറം", "കടപ്പുറം", "കടാപ്പുറം"],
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
