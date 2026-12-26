import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2024 TVM (094/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "LDC 2024 TVM (094/2024-M) — Official PYQ Mock Test (95 Qs)";

// Extracted visually from 94-24 LDC TVM.pdf (Code A) with Official FINAL Answer Key (page 22).
// 5 officially deleted questions ('X' in Final Key Code A) are excluded: Q23, Q48, Q61, Q69, Q76.
// Q32 uses the revised Final Key answer C (changed from provisional D).
const QUESTIONS = [
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ കാലഗണനാക്രമം ഏത്?\ni. വൈക്കം സത്യാഗ്രഹം  ii. ചാന്നാർ ലഹള  iii. ക്ഷേത്രപ്രവേശന വിളംബരം  iv. മലബാർ കലാപം",
    options: ["i, ii, iv, iii", "ii, iv, i, iii", "iv, ii, i, iii", "ii, i, iv, iii"],
    correctOptionIndex: 1, // Q1: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകൾ പരിശോധിച്ച് ശരിയായവ കണ്ടെത്തുക.\ni. \"പ്രവർത്തിക്കുക അല്ലെങ്കിൽ മരിക്കുക\" എന്നത് ക്വിറ്റ് ഇന്ത്യാ സമരത്തിലെ മുദ്രാവാക്യമാണ്.\nii. ജാലിയൻവാലാബാഗ് ദുരന്തം നടന്നത് 1921 ഏപ്രിൽ 13 നാണ്.\niii. 1948 ജനുവരി 20-ന് ഗാന്ധിജിയുടെ നേരെ ഒരു വധശ്രമം നടന്നു.\niv. രണ്ടാം വട്ടമേശ സമ്മേളനം 1931 സെപ്റ്റംബറിൽ ലണ്ടനിൽ വെച്ച് നടന്നു.",
    options: ["i ഉം ii ഉം iii ഉം", "ii മാത്രം", "i ഉം iii ഉം iv ഉം", "iii ഉം iv ഉം"],
    correctOptionIndex: 2, // Q2: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ നോർത്ത് അറ്റ്ലാന്റിക് ട്രീറ്റി ഓർഗനൈസേഷനുമായി (NATO) ബന്ധമില്ലാത്തത് ഏത്?\ni. 1949-ലാണ് ഇത് സ്ഥാപിതമായത്.\nii. ഇതിന്റെ ആസ്ഥാനം ജനീവ ആണ്.\niii. ഇതിൽ അവസാനമായി ചേർന്ന രാജ്യം സ്വീഡൻ ആണ്.\niv. റഷ്യാ യുക്രെയ്ൻ യുദ്ധത്തിന് കാരണമായത് ഈ സംഘടനയിൽ ചൈനയുടെ അംഗത്വ പ്രവേശനമാണ്.",
    options: ["i മാത്രം", "i ഉം ii ഉം", "iv മാത്രം", "ii ഉം iv ഉം"],
    correctOptionIndex: 3, // Q3: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ കൊടുത്ത ജോടികളിൽ തെറ്റായ ജോടി ഏത്?\ni. റോബസ്പിയർ – ജാക്കോബിൻ ക്ലബ്ബ്\nii. ഏപ്രിൽ തീസിസ് – വി. ഐ. ലെനിൻ\niii. സ്പിരിറ്റ് ഓഫ് ലോ – വോൾട്ടയർ\niv. ലോംഗ് മാർച്ച് – മാവോ സേതൂങ്ങ്",
    options: ["iii മാത്രം", "i ഉം iii ഉം", "i മാത്രം", "ii ഉം iv ഉം"],
    correctOptionIndex: 0, // Q4: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ കൊടുത്തവയിൽ ഖാൻ അബ്ദുൾ ഗഫാർ ഖാനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\ni. അതിർത്തി ഗാന്ധി എന്ന പേരിൽ അറിയപ്പെടുന്നു.\nii. 1988 ജനുവരി 20-ന് അന്തരിച്ചു.\niii. 1987-ൽ ഭാരതരത്നം ലഭിച്ചു.\niv. ഖുദായ് ഖിദ്മത്ത് ഗാർ എന്ന സംഘടന രൂപീകരിച്ചു.",
    options: ["i ഉം iv ഉം", "ii ഉം iii ഉം", "iv മാത്രം", "എല്ലാം"],
    correctOptionIndex: 3, // Q5: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "സ്വാതന്ത്ര്യാനന്തരം സംസ്ഥാന പുനഃസംഘടനാ കമ്മീഷൻ രൂപീകരിച്ചു. ഇതുമായി ബന്ധപ്പെട്ട താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ ശരിയേത്?\ni. ഇത് രൂപീകരിച്ചത് 1953-ലാണ്.\nii. ഇത് ഷാ കമ്മീഷൻ എന്ന പേരിലും അറിയപ്പെടുന്നു.\niii. ഫസൽ അലി, എച്ച്. എൻ. കുൻസ്രു എന്നിവർ ഇതിൽ അംഗങ്ങളായിരുന്നു.\niv. ഈ കമ്മീഷന്റെ നിർദ്ദേശപ്രകാരം ആദ്യം രൂപീകരിച്ച സംസ്ഥാനം ആന്ധ്രപ്രദേശ് ആണ്.",
    options: ["i ഉം ii ഉം", "ii മാത്രം", "iii ഉം iv ഉം", "i ഉം iii ഉം iv ഉം"],
    correctOptionIndex: 3, // Q6: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ തെറ്റായ പ്രസ്താവനകൾ ഏതെല്ലാം?\ni. അന്തരീക്ഷത്തിന്റെ ഏറ്റവും താഴത്തെ പാളി സ്ട്രാറ്റോസ്ഫിയർ എന്നറിയപ്പെടുന്നു.\nii. നൈട്രസ് ഓക്സൈഡ് (N₂O) ഒരു ഹരിതഗൃഹവാതകമാണ്.\niii. ഗ്രാനൈറ്റ് ഒരു തരം അവസാദശിലയാണ്.\niv. അളകനന്ദ, ഭഗീരഥി എന്നീ നദികൾ ദേവപ്രയാഗിൽ വച്ച് കൂടിച്ചേരുന്നു.",
    options: ["i, ii എന്നിവ", "i, iii എന്നിവ", "ii, iv എന്നിവ", "ii, iii എന്നിവ"],
    correctOptionIndex: 1, // Q7: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവയിൽ ഇന്ത്യൻ മഹാസമുദ്രത്തിലെ സമുദ്രജലപ്രവാഹമേത്?",
    options: ["ബംഗ്യേല പ്രവാഹം", "കുറോഷിവോ പ്രവാഹം", "ഗൾഫ് സ്ട്രീം", "അഗുൾഹാസ് പ്രവാഹം"],
    correctOptionIndex: 3, // Q8: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\ni. ഇന്ത്യൻ സ്റ്റാൻഡേർഡ് സമയം ഗ്രീനിച്ച് സമയത്തേക്കാൾ അഞ്ചര മണിക്കൂർ മുന്നിലാണ്.\nii. തമിഴ്നാട്ടിലെ കുടംകുളത്ത് ഒരു ഭൂതാപോർജ്ജ നിലയം സ്ഥിതി ചെയ്യുന്നു.\niii. ഗുജറാത്തിന്റെ തലസ്ഥാനം അഹമ്മദാബാദ് ആണ്.\niv. സത്ലജ് സിന്ധുനദിയുടെ പോഷകനദിയാണ്.",
    options: ["i, ii എന്നിവ", "ii, iv എന്നിവ", "i, iv എന്നിവ", "ii, iii എന്നിവ"],
    correctOptionIndex: 2, // Q9: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉഷ്ണമേഖലാ ചുഴലിക്കാറ്റുകൾ അറ്റ്ലാന്റിക് മേഖലയിൽ എന്തുപേരിൽ അറിയപ്പെടുന്നു?",
    options: ["സൈക്ലോൺ", "വില്ലിവില്ലീസ്", "ടൈഫൂൺ", "ഹരിക്കെയ്ൻ"],
    correctOptionIndex: 3, // Q10: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കൊല്ലം മുതൽ കോട്ടപ്പുറം വരെ നീണ്ടുകിടക്കുന്ന ദേശീയജലപാത ഏത്?",
    options: ["എൻ. ഡബ്ല്യു. 1", "എൻ. ഡബ്ല്യു. 2", "എൻ. ഡബ്ല്യു. 3", "എൻ. ഡബ്ല്യു. 4"],
    correctOptionIndex: 2, // Q11: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2024-ലെ ലോകപരിസ്ഥിതി ദിനാഘോഷങ്ങൾക്ക് ആതിഥ്യം വഹിച്ച രാജ്യമേത്?",
    options: ["ചൈന", "സൗദി അറേബ്യ", "ബ്രിട്ടൻ", "ഇന്ത്യ"],
    correctOptionIndex: 1, // Q12: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യയിലെ ഹരിതവിപ്ലവത്തിന്റെ ഭാഗമല്ലാത്ത പ്രസ്താവന ഏത്?\ni. ആധുനിക സാങ്കേതികവിദ്യ ഉപയോഗിച്ച് കാർഷികോത്പാദനത്തിൽ വൻ വർദ്ധനവ് സൃഷ്ടിച്ചു.\nii. ഭക്ഷ്യോത്പാദന രംഗത്ത് ഇന്ത്യ സ്വയംപര്യാപ്തത കൈവരിച്ചു.\niii. ജലസേചന സൗകര്യങ്ങൾ, അത്യുൽപ്പാദനശേഷിയുള്ള വിത്തിനങ്ങൾ, രാസവളങ്ങൾ, രാസകീടനാശിനികൾ എന്നിവ വ്യാപകമായി ഉപയോഗിക്കപ്പെട്ടു.\niv. ഒന്നാം പഞ്ചവത്സര പദ്ധതി മുതൽ ഹരിതവിപ്ലവം ആരംഭിച്ചു.",
    options: [
      "പ്രസ്താവനകൾ ii, iii, iv ശരിയാണ് പ്രസ്താവന i ശരിയല്ല",
      "പ്രസ്താവനകൾ i, iii, iv ശരിയാണ് പ്രസ്താവന ii ശരിയല്ല",
      "പ്രസ്താവനകൾ i, ii, iv ശരിയാണ് പ്രസ്താവന iii ശരിയല്ല",
      "പ്രസ്താവനകൾ i, ii, iii ശരിയാണ് പ്രസ്താവന iv ശരിയല്ല",
    ],
    correctOptionIndex: 3, // Q13: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഗോതമ്പ്, നെല്ല്, ചോളം, പയർ വർഗ്ഗങ്ങൾ എന്നിവ ഇന്ത്യയിലെ പ്രധാന നാല് ഭക്ഷ്യവിളകളാണ്. 2022-23-ലെ കണക്കുകൾ പ്രകാരം ഇവയുടെ ഉത്പാദനത്തിന്റെ തോതനുസരിച്ചുള്ള ശരിയായ സ്ഥാനക്രമം കണ്ടെത്തുക.\n1-സ്ഥാനം, 2-സ്ഥാനം, 3-സ്ഥാനം, 4-സ്ഥാനം | a. ഗോതമ്പ്, b. നെല്ല്, c. ചോളം, d. പയർ വർഗ്ഗങ്ങൾ",
    options: [
      "1 - a, 2 - b, 3 - c, 4 - d",
      "1 - b, 2 - a, 3 - c, 4 - d",
      "1 - b, 2 - a, 3 - d, 4 - c",
      "1 - a, 2 - b, 3 - d, 4 - c",
    ],
    correctOptionIndex: 1, // Q14: B
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുമായി ബന്ധപ്പെട്ട് രണ്ടു പ്രസ്താവനകൾ നൽകിയിരിക്കുന്നു. ശരിയായ ഓപ്ഷൻ കണ്ടെത്തുക.\nപ്രസ്താവന i. റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ ഒരു പ്രധാന പണനയ ഉപാധിയാണ് റീപ്പോ റേറ്റ്.\nപ്രസ്താവന ii. 2024 ഏപ്രിൽ മാസത്തിൽ ചേർന്ന റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ പണനയ സമിതി റീപ്പോ റേറ്റ് 6.50 ശതമാനമായി നിലനിർത്താൻ തീരുമാനിച്ചു.",
    options: [
      "പ്രസ്താവനകൾ i, ii ശരിയാണ്",
      "പ്രസ്താവന i ശരിയാണ് പ്രസ്താവന ii ശരിയല്ല",
      "പ്രസ്താവന ii ശരിയാണ് പ്രസ്താവന i ശരിയല്ല",
      "പ്രസ്താവനകൾ i, ii ശരിയല്ല",
    ],
    correctOptionIndex: 0, // Q15: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ സമ്പദ്ഘടനയെ സ്വാധീനിച്ച ചില പ്രധാന നയങ്ങൾ താഴെ നൽകിയിരിക്കുന്നു. കാലഗണനയനുസരിച്ചു ഇവയുടെ ശരിയായ ക്രമം ഏത്?\ni. ബാങ്ക് ദേശസാത്ക്കരണം  ii. ആസൂത്രണക്കമ്മീഷൻ രൂപീകരണം  iii. 500, 1000 നോട്ടുകളുടെ നിരോധനം  iv. ഭൂപരിഷ്ക്കരണം",
    options: ["i, ii, iii, iv", "ii, i, iii, iv", "ii, iii, i, iv", "ii, iv, i, iii"],
    correctOptionIndex: 3, // Q16: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "നൽകിയിരിക്കുന്ന പ്രസ്താവനകൾ ശ്രദ്ധിച്ചു ശരിയായ ഓപ്ഷൻ തെരഞ്ഞെടുക്കുക.\nപ്രസ്താവന 1. സാമ്പത്തിക വളർച്ച കൈവരിക്കുക എന്നത് പഞ്ചവത്സര പദ്ധതികളുടെ പ്രധാന ലക്ഷ്യങ്ങളിൽ ഒന്നായിരുന്നു.\nപ്രസ്താവന 2. രാഷ്ട്രത്തിന്റെ സാമ്പത്തിക വളർച്ചയ്ക്ക് അടിത്തറപാകിയതും ത്വരിതപ്പെടുത്തിയതുമായ നിരവധി പദ്ധതികൾ 12 പഞ്ചവത്സര പദ്ധതികളിലൂടെ രാജ്യത്തു നടപ്പിലാക്കി.",
    options: [
      "പ്രസ്താവനകൾ 1 ഉം 2 ഉം ശരിയാണ്. പ്രസ്താവന 2 പ്രസ്താവന 1 ന്റെ വിശദീകരണമാണ്",
      "പ്രസ്താവനകൾ 1 ഉം 2 ഉം ശരിയാണ്. പ്രസ്താവന 2 പ്രസ്താവന 1 ന്റെ വിശദീകരണമല്ല",
      "പ്രസ്താവന 2 ശരിയാണ് പ്രസ്താവന 1 ശരിയല്ല",
      "പ്രസ്താവന 1 ശരിയാണ് പ്രസ്താവന 2 ശരിയല്ല",
    ],
    correctOptionIndex: 0, // Q17: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "നീതി ആയോഗിന്റെ ചില സംരംഭങ്ങളും അവയുടെ ലക്ഷ്യങ്ങളും താഴെ നൽകിയിരിക്കുന്നു. ശരിയായ ജോടി ഓപ്ഷൻ കണ്ടെത്തുക.\ni. അടൽ ഇന്നോവേഷൻ മിഷൻ  ii. മെഥനോൾ സമ്പദ്ഘടന  iii. സഹകരണ ഫെഡറലിസം  iv. ശൂന്യാ ക്യാമ്പയിൻ\na. ഇലക്ട്രിക്ക് വാഹനങ്ങൾ പ്രോത്സാഹിപ്പിച്ചു വായു മലിനീകരണം കുറയ്ക്കുക  b. സംരംഭകത്വം, നവീന ആശയ രൂപീകരണം എന്നിവ ത്വരിതപ്പെടുത്തുക  c. എണ്ണ ഇറക്കുമതി ബിൽ കുറയ്ക്കുക  d. സംസ്ഥാനങ്ങളുടെ പ്രവർത്തനങ്ങൾ ഏകോപിപ്പിക്കുക",
    options: [
      "i - a, ii - b, iii - c, iv - d",
      "i - a, ii - c, iii - b, iv - d",
      "i - b, ii - c, iii - d, iv - a",
      "i - b, ii - c, iii - a, iv - d",
    ],
    correctOptionIndex: 2, // Q18: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "1991-ൽ ഇന്ത്യ നടപ്പിലാക്കിയ പുത്തൻ സാമ്പത്തിക നയവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ കണ്ടെത്തുക.\ni. സ്വാശ്രയത്വം പ്രോത്സാഹിപ്പിച്ചു വിദേശ സഹായം പരമാവധി കുറയ്ക്കുക.\nii. ഇന്ത്യൻ സമ്പദ്ഘടനയെ ഉദാരവൽക്കരിച്ചു ആഗോള കമ്പോളവുമായി സംയോജിപ്പിക്കുക.\niii. പൊതുമേഖലാ സ്ഥാപനങ്ങളെ സ്വകാര്യവൽക്കരിക്കുക.\niv. ഇറക്കുമതി പരമാവധി കുറച്ചു തദ്ദേശീയ വ്യവസായ സ്ഥാപനങ്ങൾ സംരക്ഷിക്കുക.",
    options: [
      "പ്രസ്താവനകൾ i, ii ശരിയാണ് പ്രസ്താവനകൾ iii, iv ശരിയല്ല",
      "പ്രസ്താവനകൾ i, iii ശരിയാണ് പ്രസ്താവനകൾ ii, iv ശരിയല്ല",
      "പ്രസ്താവനകൾ i, iv ശരിയാണ് പ്രസ്താവനകൾ ii, iii ശരിയല്ല",
      "പ്രസ്താവനകൾ ii, iii ശരിയാണ് പ്രസ്താവനകൾ i, iv ശരിയല്ല",
    ],
    correctOptionIndex: 3, // Q19: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ ഭരണഘടന ഡ്രാഫ്റ്റിംഗ് കമ്മിറ്റിയെ കുറിച്ച് ശരിയായ വസ്തുത താഴെ തന്നിരിക്കുന്നവയിൽ ഏതാണ്?\n1. ഡോ. ബി. ആർ. അംബേദ്കർ അദ്ധ്യക്ഷൻ.\n2. ഭരണഘടനക്ക് അംഗീകാരം നൽകി.\n3. 7 അംഗങ്ങളെ ഉൾപ്പെടുത്തി രൂപീകരിക്കപ്പെട്ട കമ്മിറ്റി.\n4. 1946 ആഗസ്റ്റ് 29-ന് ഈ സമിതി രൂപീകരിച്ചു.",
    options: ["1, 3 ശരി", "4, 2 ശരി", "1 മുതൽ 4 വരെ ശരി", "2 മുതൽ 4 വരെ ശരി"],
    correctOptionIndex: 0, // Q20: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "സാർവ്വത്രിക വോട്ടവകാശം മത്സരിക്കാനുള്ള അവകാശം എന്നിവയുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നതിൽ ഏറ്റവും അനുയോജ്യമായ വസ്തുതകൾ ഏതാണ്?\n1. സാർവ്വത്രിക വോട്ടവകാശത്തിന്റെ അടിസ്ഥാനത്തിൽ വേണം ലോകസഭാ നിയമസഭാ തെരഞ്ഞെടുപ്പുകൾ നടത്തേണ്ടതെന്ന് വകുപ്പ് 326-ൽ പ്രതിപാദിക്കുന്നു.\n2. വകുപ്പ് 331-ൽ സാർവ്വത്രിക വോട്ടവകാശത്തെ കുറിച്ച് പറയുന്നു.\n3. 1989-ൽ 61-ാം ഭേദഗതിയിലൂടെ വോട്ടവകാശത്തിനുള്ള പ്രായം 21 ൽ നിന്നും 18 ആയി കുറച്ചു.\n4. 1989-ലെ 62-ാം ഭേദഗതിയിലൂടെ വോട്ടിങ് പ്രായം കുറച്ചു.",
    options: ["2, 4 ശരി", "1, 2 മാത്രം ശരി", "1 മുതൽ 4 വരെ ശരി", "1, 3 ശരി"],
    correctOptionIndex: 3, // Q21: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "രാജ്യസഭയുടെ പ്രത്യേക അധികാരങ്ങളെ സംബന്ധിക്കുന്ന ശരിയായ പ്രസ്താവന ഏതാണ്?\n1. സംസ്ഥാനങ്ങളെ ബാധിക്കുന്ന എല്ലാ പ്രശ്നങ്ങളും രാജ്യസഭയുടെ അംഗീകാരത്തിനും പരിഗണനക്കും വിടണം.\n2. സംസ്ഥാന പട്ടികയിലെ വിഷയങ്ങൾ രാജ്യത്തിന്റെ പൊതു താല്പര്യം പരിഗണിച്ചു യൂണിയൻ ലിസ്റ്റിലോ കൺകറന്റ് ലിസ്റ്റിലോ മാറ്റണമെങ്കിൽ അതിന് രാജ്യസഭയുടെ അംഗീകാരം വേണം.\n3. സംസ്ഥാന പട്ടികയിലെ വിഷയങ്ങൾ രാജ്യത്തിന്റെ പൊതു താല്പര്യം പരിഗണിച്ചു യൂണിയൻ ലിസ്റ്റിലേക്ക് മാറ്റുന്നതിന് രാജ്യസഭയുടെ അംഗീകാരം ആവശ്യമില്ല.\n4. സംസ്ഥാനത്തെ സംബന്ധിച്ചുള്ള വിഷയങ്ങൾ മാറ്റുന്നതിന് രാഷ്ട്രപതിക്ക് രാജ്യസഭയിൽ പ്രത്യേക അധികാരം ഉണ്ട്.",
    options: ["3, 4 ശരി", "1, 2 ശരി", "1 മുതൽ 4 വരെ ശരി", "1 മാത്രം ശരി"],
    correctOptionIndex: 1, // Q22: B
  },
  // Q23 deleted ('X' in Final Answer Key Code A)
  {
    subjectCode: "current-affairs",
    questionMl:
      "ഇപ്പോഴത്തെ (2024) കേന്ദ്ര യുവജനകാര്യ-കായികവകുപ്പ് കൈകാര്യം ചെയ്യുന്നതാര്?\n1. മാൻസുഖ് മാണ്ഡവ്യ  2. ശ്രീ. ജി. കിഷൻ റെഡ്ഡി  3. ഡോക്ടർ മഹേന്ദ്ര നാഥ് പാണ്ഡേ  4. ശ്രീ. ഭൂപേന്ദർ യാദവ്",
    options: ["2 ശരി", "3 ശരി", "1 ശരി", "4 ശരി"],
    correctOptionIndex: 2, // Q24: C
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "ഇന്ത്യയുടെ രാഷ്ട്രപതിയായ ദ്രൗപതി മുർമുവിനെ സംബന്ധിക്കുന്ന ശരിയായ പ്രസ്താവനകൾ ഇവയിൽ ഏതാണ്?\n1. പതിനഞ്ചാമത്തെ പ്രസിഡന്റ്.  2. പതിനാലാമത്തെ പ്രസിഡന്റ്.  3. 2015 മുതൽ 2021 വരെ ജാർഖണ്ഡ് ഗവർണർ ആയി സേവനമനുഷ്ഠിച്ചിട്ടുണ്ട്.  4. 2015 മുതൽ 2021 വരെ ഒഡീഷ ഗവർണർ ആയി സേവനമനുഷ്ഠിച്ചിട്ടുണ്ട്.",
    options: ["1 മുതൽ 4 വരെ ശരി", "1, 3 ശരി", "2, 4 ശരി", "2, 3 ശരി"],
    correctOptionIndex: 1, // Q25: B
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "2023-ലെ ഇൻഡ്യൻ റിപ്പബ്ലിക് ദിനാഘോഷത്തിൽ മുഖ്യ അതിഥി ആയിരുന്ന അബ്ദുൽ ഫത്താഹ് അൽ-സിസി ഏതു രാജ്യത്തെ പ്രസിഡന്റ് ആണ്?\n1. അറബ് റിപ്പബ്ലിക്ക് ഓഫ് ഈജിപ്റ്റ്  2. ഇറാക്ക്  3. ദക്ഷിണാഫ്രിക്ക  4. ശ്രീലങ്ക",
    options: ["2 ശരി", "3 ശരി", "4 ശരി", "1 ശരി"],
    correctOptionIndex: 3, // Q26: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "സ്നേഹ സാന്ത്വനം പദ്ധതി ആർക്കാണ് നൽകി വരുന്നത്?\n1. സംസ്ഥാനത്തെ എൻഡോ സൾഫാൻ ഇരകൾക്കുള്ള പ്രതിമാസ ധനസഹായം.  2. കുഷ്ഠരോഗികൾക്കു നൽകുന്ന പ്രതിമാസ ധനസഹായം.  3. പ്രമേഹ ബാധിതരായ കുട്ടികൾക്ക് നൽകുന്ന ധനസഹായം.  4. സിക്കിൾസെൽ അനീമിയ രോഗികൾക്ക് നൽകുന്ന ധനസഹായം.",
    options: ["1 ശരി", "2 ശരി", "3 ശരി", "4 ശരി"],
    correctOptionIndex: 0, // Q27: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "2012-ലെ പോക്സോ നിയമവുമായി ബന്ധപ്പെട്ട താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ഏറ്റവും യോജിക്കുന്ന പ്രസ്താവനകൾ ഏതൊക്കെയാണ്?\n1. പോക്സോ നിയമം വകുപ്പ് 28 അനുസരിച്ചു ഓരോ ജില്ലയിലും ശിശു സൗഹാർദ്ദത്തിനു പ്രാധാന്യം നൽകി പ്രത്യേക കോടതി സ്ഥാപിക്കണം.\n2. പോക്സോ നിയമത്തിലെ 27 വകുപ്പ് ലൈംഗിക കുറ്റകൃത്യങ്ങൾക്ക് വിധേയരാകുന്ന കുട്ടികളെ അടിയന്തിര വൈദ്യ പരിശോധനയ്ക്ക് വിധേയരാക്കണം.\n3. പോക്സോ കേസുകളിൽ കുട്ടിയുടെ മൊഴി എടുക്കുമ്പോൾ പോലീസ് ഓഫീസർ ഔദ്യോഗിക വേഷത്തിൽ ആകരുത്.\n4. പോക്സോ കേസുകളിൽ കുട്ടിയുടെ മൊഴി എടുക്കുമ്പോൾ പോലീസ് ഓഫീസർ ഔദ്യോഗിക വേഷത്തിൽ ആയിരിക്കണം.",
    options: ["1, 2 മാത്രം ശരി", "3, 4 ശരി", "1, 2, 3 ശരി", "1 മുതൽ 4 വരെ ശരി"],
    correctOptionIndex: 2, // Q28: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "വാത്സല്യ നിധി പദ്ധതിയെ സംബന്ധിക്കുന്ന ഏറ്റവും യോജിക്കുന്ന പ്രസ്താവന ഏതാണ്?\n1. പട്ടികജാതി വിഭാഗങ്ങളിൽ ഉൾപ്പെട്ട പെൺകുട്ടികളുടെ സമഗ്ര വികസനത്തിനായി ഒരു ലക്ഷം വരെ വരുമാന പരിധിയിലുള്ള മാതാപിതാക്കളുടെ പെൺകുട്ടികൾക്ക് നൽകുന്ന ഇൻഷുറൻസ് അധിഷ്ഠിത സമഗ്ര പദ്ധതി.\n2. ഒ.ബി.സി. വിഭാഗത്തിലുള്ള പെൺകുട്ടികൾക്ക് നൽകുന്ന ധനസഹായം.\n3. പട്ടികജാതി വകുപ്പും ലൈഫ് ഇൻഷുറൻസ് കോർപ്പറേഷൻ ഓഫ് ഇന്ത്യയും ചേർന്ന് സംയുക്തമായി നടപ്പിലാക്കുന്ന പദ്ധതി.\n4. 'അമ്മ തൊട്ടിലിൽ' ജനിക്കുന്ന കുട്ടികൾക്ക് നൽകുന്ന ഒറ്റ തവണ ധനസഹായം.",
    options: ["2 ശരി", "1, 4 ശരി", "1 മാത്രം", "1, 3 ശരി"],
    correctOptionIndex: 3, // Q29: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "വിദ്യാജ്യോതി പദ്ധതിയുമായി ബന്ധപ്പെട്ടു താഴെ പറയുന്നതിൽ ഏറ്റവും അനുയോജ്യമായത് ഏതാണ്?\n1. കേരള സാമൂഹ്യ നീതി വകുപ്പ് സാമൂഹ്യ സുരക്ഷാ മിഷൻ മുഖേന നടപ്പിലാക്കിയത്.\n2. ഭിന്നശേഷിയുള്ള വിഭാഗത്തിലെ കുട്ടികളെ വിദ്യാഭ്യാസപരമായി ഉയർച്ചയിലേക്ക് കൊണ്ടുവരുന്നതിന്.\n3. പൊതുവിദ്യാഭ്യാസ വകുപ്പ് നടപ്പിലാക്കുന്ന കർമ്മ പരിപാടി.\n4. ആദിവാസി വിഭാഗത്തിലുള്ള കുട്ടികൾക്ക് നൽകുന്ന വിദ്യാഭ്യാസ പദ്ധതി.",
    options: ["3, 4 ശരി", "1, 2 ശരി", "2, 3, 4 ശരി", "4 ശരി"],
    correctOptionIndex: 1, // Q30: B
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "കേരള സംസ്ഥാനത്തിലെ ഇപ്പോഴത്തെ (2024) യുവജനകാര്യ കമ്മീഷൻ ചെയർമാൻ ആരാണ്?\n1. ചിന്താ ജെറോം  2. ശ്രീ. എം. ഷാജർ  3. അഡ്വക്കേറ്റ് കെ. അരുൺകുമാർ  4. ശ്രീ. എം. സ്വരാജ്",
    options: ["2 ശരി", "1 ശരി", "3 ശരി", "4 ശരി"],
    correctOptionIndex: 0, // Q31: A
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "ഇപ്പോഴത്തെ (2024) കേരള ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ് ആരാണ്?\n1. ജസ്റ്റിസ് ആശിഷ് ജിതേന്ദ്ര ദേശായ്  2. ജസ്റ്റിസ് മുഹമ്മദ് മുസ്താഖ്  3. ജസ്റ്റിസ് ജയശങ്കരൻ നമ്പ്യാർ  4. ജസ്റ്റിസ് അനിൽ കെ. നരേന്ദ്രൻ",
    options: ["3 ശരി", "4 ശരി", "2 ശരി", "1 ശരി"],
    correctOptionIndex: 2, // Q32: C (revised in Final Answer Key!)
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കേന്ദ്ര കാലാവസ്ഥാ വകുപ്പിന്റെ മഴ മുന്നറിയിപ്പിനെ സംബന്ധിക്കുന്ന ഏറ്റവും ശരിയായ പ്രസ്താവന:\n1. വെള്ള നിറം – മുന്നറിയിപ്പില്ലായെന്നും മഴ ഇല്ലായെന്നും സൂചിപ്പിക്കുന്നു.\n2. പച്ച നിറം – മുന്നറിയിപ്പ് ഉണ്ടെന്നും വലിയ തോതിൽ മഴ ഉണ്ടെന്നും സൂചിപ്പിക്കുന്നു.\n3. മഞ്ഞ നിറം – നിരീക്ഷിക്കുക, മുന്നറിയിപ്പ് പുതുക്കി കൊണ്ടിരിക്കുക, ശക്തമായ മഴ ഉണ്ടാകുമെന്ന് സൂചിപ്പിക്കുന്നു.\n4. ഓറഞ്ചു നിറം – ജാഗ്രത പാലിക്കേണ്ടയെന്നും ശക്തമായ മഴയ്ക്ക് സാദ്ധ്യത ഇല്ലായെന്നും സൂചിപ്പിക്കുന്നു.",
    options: ["1 മുതൽ 4 വരെ ശരി", "1, 2 ശരി", "1, 3 ശരി", "2, 4 ശരി"],
    correctOptionIndex: 2, // Q33: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പേശികളെ അസ്ഥിയുമായി ബന്ധിപ്പിക്കുന്ന യോജകകല ഏത്?",
    options: ["സ്നായുക്കൾ", "രക്തം", "തരുണാസ്ഥി", "ടെൻഡൻ"],
    correctOptionIndex: 3, // Q34: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ജൈവവൈവിദ്ധ്യ സംരക്ഷണാർത്ഥം പൊതുജന പങ്കാളിത്തത്തോടെ നടപ്പിലാക്കുന്ന സംരക്ഷണ സംവിധാനമാണ്:",
    options: ["നാഷണൽ പാർക്കുകൾ", "വന്യജീവി സങ്കേതങ്ങൾ", "കമ്മ്യൂണിറ്റി റിസർവുകൾ", "കാവുകൾ"],
    correctOptionIndex: 2, // Q35: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ദ്രാവകാവസ്ഥയിലുള്ള യോജകകലയ്ക്ക് ഉദാഹരണം ഏത്?",
    options: ["തരുണാസ്ഥി", "ടെൻഡൻ", "നാരുകല", "രക്തം"],
    correctOptionIndex: 3, // Q36: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "മനുഷ്യ ശരീരത്തിൽ ഉപാപചയപ്രവർത്തനങ്ങളുടെ ഫലമായുണ്ടാകുന്ന വിഷവസ്തുവായ അമോണിയയെ വിഷാംശം കുറഞ്ഞ യൂറിയയാക്കി മാറ്റുന്ന അവയവം ഏത്?",
    options: ["വൃക്കകൾ", "കരൾ", "ആമാശയം", "പാൻക്രിയാസ്"],
    correctOptionIndex: 1, // Q37: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മുതിർന്ന വ്യക്തികളിൽ സൊമാറ്റോട്രോപ്പിന്റെ അമിത ഉൽപാദനം മൂലം ഉണ്ടാകുന്ന അവസ്ഥ ഏത്?",
    options: ["ക്രെറ്റിനിസം", "മിക്സെഡിമ", "അക്രോമെഗാലി", "ഭീമാകാരത്വം"],
    correctOptionIndex: 2, // Q38: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉമിനീരിൽ അടങ്ങിയിരിക്കുന്ന ഏത് രാസാഗ്നിയാണ് ഭക്ഷണത്തിലുള്ള സൂക്ഷ്മരോഗാണുക്കളെ നശിപ്പിക്കുന്നത്?",
    options: ["ലൈസോസൈം", "സലൈവറി അമിലേസ്", "പെപ്സിൻ", "ലിപ്പേസ്"],
    correctOptionIndex: 0, // Q39: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രമേഹം ബാധിച്ച കുട്ടികൾക്ക് സൗജന്യ ചികിത്സ നൽകുന്നതിന് കേരള ആരോഗ്യവകുപ്പ് രൂപീകരിച്ച പദ്ധതി ഏത്?",
    options: ["തേൻ അമൃത്", "മിഠായി", "ഹൃദ്യം", "ആർദ്രം"],
    correctOptionIndex: 1, // Q40: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2024-ലെ ലോക പരിസ്ഥിതി ദിന ആഗോള ആഘോഷങ്ങൾക്ക് ആതിഥേയത്വം വഹിച്ച രാജ്യം ഏത്?",
    options: ["സ്വീഡൻ", "കോട്ട് ഡി ഐവറി", "കൊറിയ", "സൗദി അറേബ്യ"],
    correctOptionIndex: 3, // Q41: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "1 m ഉയരത്തിലുള്ള മേശപ്പുറത്ത് സ്ഥിതി ചെയ്യുന്ന 0.2 kg മാസ്സുള്ള ഒരു ബ്ലോക്കിന്റെ സ്ഥിതികോർജ്ജം എത്രയായിരിക്കും? (g = 10 m/s²)",
    options: ["1 J", "0.2 J", "2 J", "10 J"],
    correctOptionIndex: 2, // Q42: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "നക്ഷത്രങ്ങൾ മിന്നിത്തിളങ്ങുന്നതിന് കാരണമായ പ്രകാശ പ്രതിഭാസം ഏതാണ്?",
    options: ["പ്രകീർണ്ണനം", "വിസരണം", "പൂർണ്ണ ആന്തരിക പ്രതിഫലനം", "അപവർത്തനം"],
    correctOptionIndex: 3, // Q43: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഫാരൻഹീറ്റ് സ്കെയിലിൽ 32°F താപനിലക്ക് തുല്യമായ സെൽഷ്യസ് സ്കെയിലിലെ താപനില:",
    options: ["0°C", "−273°C", "100°C", "32°C"],
    correctOptionIndex: 0, // Q44: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇന്ത്യയിൽ ദേശീയ ബഹിരാകാശ ദിനമായി പ്രഖ്യാപിക്കപ്പെട്ട തീയ്യതി ഏതാണ്?",
    options: ["സെപ്റ്റംബർ 23", "ആഗസ്റ്റ് 23", "ജൂലൈ 14", "ആഗസ്റ്റ് 14"],
    correctOptionIndex: 1, // Q45: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "സൂര്യനെയും ബാഹ്യവലയങ്ങളെയും കുറിച്ച് പഠിക്കാൻ ഐ.എസ്.ആർ.ഒ. തയ്യാറാക്കുന്ന ദൗത്യത്തിന്റെ പേര്:",
    options: ["ഗഗൻയാൻ", "ശുക്രയാൻ - 1", "ആദിത്യ എൽ - 1", "മംഗൾയാൻ - 2"],
    correctOptionIndex: 2, // Q46: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "രാജദ്രാവകം (അക്വാറീജിയ) എന്നാൽ:",
    options: [
      "നൈട്രിക്കാസിഡ്, ഹൈഡ്രോക്ലോറിക്കാസിഡ് 1 : 3",
      "നൈട്രിക്കാസിഡ്, ഹൈഡ്രോക്ലോറിക്കാസിഡ് 3 : 1",
      "നൈട്രിക്കാസിഡ്, സൾഫ്യൂറിക്കാസിഡ് 1 : 3",
      "നൈട്രിക്കാസിഡ്, ഹൈഡ്രോക്ലോറിക്കാസിഡ് 1 : 2",
    ],
    correctOptionIndex: 0, // Q47: A
  },
  // Q48 deleted ('X' in Final Answer Key Code A)
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവയിൽ യഥാർത്ഥ ലായനി ഏത്?",
    options: ["പാൽ", "സോഡിയം അമാൽഗം", "കഞ്ഞിവെള്ളം", "ചളിവെള്ളം"],
    correctOptionIndex: 1, // Q49: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവയിൽ സിങ്ക് ബ്ലെൻഡ് എന്നറിയപ്പെടുന്നത്:",
    options: ["സിങ്ക് കാർബണേറ്റ്", "സിങ്ക് ഹൈഡ്രോക്സൈഡ്", "സിങ്ക് ഓക്സൈഡ്", "സിങ്ക് സൾഫൈഡ്"],
    correctOptionIndex: 3, // Q50: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2023 രസതന്ത്രത്തിനുള്ള നോബൽ സമ്മാനം താഴെപ്പറയുന്നവയിൽ ഏത് വിഷയവുമായി ബന്ധപ്പെട്ടതാണ്?",
    options: ["ക്ലിക്ക് കെമിസ്ട്രി", "ക്വാർക്കുകൾ", "ക്വാണ്ടം ഡോട്ട്സ്", "പോസിട്രോൺ"],
    correctOptionIndex: 2, // Q51: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'അപ്പുക്കിളി' ഏത് കൃതിയിലെ കഥാപാത്രമാണ്?",
    options: ["ചെമ്മീൻ", "ധർമ്മപുരാണം", "ഗുരുസാഗരം", "ഖസാക്കിന്റെ ഇതിഹാസം"],
    correctOptionIndex: 3, // Q52: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'കീലേരി കുഞ്ഞിക്കണ്ണൻ' ഏത് രംഗത്താണ് പ്രശസ്തി നേടിയത്?",
    options: ["പൂരക്കളി", "കഥകളി", "സർക്കസ്", "ചവിട്ടുനാടകം"],
    correctOptionIndex: 2, // Q53: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'തിക്കോടിയൻ' എന്ന തൂലികാനാമത്തിൽ അറിയപ്പെടുന്ന എഴുത്തുകാരൻ ആര്?",
    options: ["കുഞ്ഞനന്തൻ നായർ", "അപ്പുക്കുട്ടൻ നായർ", "കെ. കെ. നീലകണ്ഠൻ", "കുട്ടിക്കൃഷ്ണ മാരാർ"],
    correctOptionIndex: 0, // Q54: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "\"പാലിലെ വെണ്ണപോൽ - ബൈതാക്കി ചൊല്ലുന്നേൻ, ബാക്കിയം ഉള്ളോവർ - ഇതിനെ പഠിച്ചോവർ\" – ഏത് കൃതിയിലെ വരികളാണിവ?",
    options: ["മാപ്പിള രാമായണം", "കണ്ണശ്ശ രാമായണം", "മുഹിയുദ്ദീൻ മാല", "നൂൽ മാല"],
    correctOptionIndex: 2, // Q55: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ജ്ഞാനപീഠം പുരസ്കാരം നേടിയ, എസ്. കെ. പൊറ്റെക്കാടിന്റെ രചനയാണ്:",
    options: ["ഒരു തെരുവിന്റെ കഥ", "ഒരു ദേശത്തിന്റെ കഥ", "വിഷകന്യക", "പാതിരാ സൂര്യന്റെ നാട്ടിൽ"],
    correctOptionIndex: 1, // Q56: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2024-ലെ നോർവേ ചെസ് ചാമ്പ്യൻഷിപ്പിൽ മുൻ ലോക ചാമ്പ്യൻ മാഗ്നസ് കാൾസനെ പരാജയപ്പെടുത്തിയ ഇന്ത്യൻ താരം:",
    options: ["നിഹാൽ സരിൻ", "കൊന്നേരു ഹമ്പി", "വിശ്വനാഥൻ ആനന്ദ്", "ആർ. പ്രഗ്നാനന്ദ"],
    correctOptionIndex: 3, // Q57: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "മൺസൂർ കോക്ക്സ് ബയോബ്ലിറ്റ്സ് 2024 പദ്ധതി നടപ്പിലാക്കുന്നതാര്?",
    options: ["തീര സംരക്ഷണ സേന", "കെ. എസ്. ഇ. ബി.", "കാലാവസ്ഥാ നിരീക്ഷണ കേന്ദ്രം", "കേരള വനഗവേഷണ കേന്ദ്രം"],
    correctOptionIndex: 3, // Q58: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ബൈറ്റ്, കിലോബൈറ്റ്, മെഗാബൈറ്റ്, ______, ടെറാബൈറ്റ് ഇതിൽ വിട്ടുപോയത് പൂരിപ്പിക്കുക.",
    options: ["പെറ്റാബൈറ്റ്", "ഗിഗാബൈറ്റ്", "സെറ്റാബൈറ്റ്", "നാനോബൈറ്റ്"],
    correctOptionIndex: 1, // Q59: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "തന്നിരിക്കുന്ന സോഫ്റ്റ്‌വെയറും അത് ഉണ്ടാക്കിയ കമ്പനിയും ശ്രദ്ധിക്കുക.\ni. എഡ്ജ് – മൈക്രോസോഫ്റ്റ്  ii. ഫോട്ടോഷോപ്പ് – മൈക്രോസോഫ്റ്റ്  iii. മാക് ഓപ്പറേറ്റിംഗ് സിസ്റ്റം – ആപ്പിൾ  iv. ആൻഡ്രോയിഡ് – ഗൂഗിൾ",
    options: [
      "i, iv ഇവ മാത്രം ശരിയാണ്",
      "i, ii, iii ഇവ മാത്രം ശരിയാണ്",
      "ii, iii, iv ഇവ മാത്രം ശരിയാണ്",
      "i, iii, iv ഇവ മാത്രം ശരിയാണ്",
    ],
    correctOptionIndex: 3, // Q60: D
  },
  // Q61 deleted ('X' in Final Answer Key Code A)
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ 'മെറ്റ' എന്ന കമ്പനിയുമായി ബന്ധമില്ലാത്ത സോഷ്യൽ മീഡിയ പ്ലാറ്റ്ഫോം ഏത്?",
    options: ["ഇൻസ്റ്റഗ്രാം", "ടെലിഗ്രാം", "ഫെയ്സ് ബുക്ക്", "വാട്സാപ്പ്"],
    correctOptionIndex: 1, // Q62: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "'ഡീപ്ഫേക്ക്' എന്നാൽ:",
    options: [
      "സൈബർ സെക്യൂരിറ്റിക്ക് ഉപയോഗിക്കുന്ന സോഫ്റ്റ്‌വെയറാണ്",
      "വ്യാജചിത്രങ്ങൾ, വീഡിയോ എന്നിവ നിർമ്മിക്കാൻ AI ഉപയോഗിക്കുന്നതാണ്",
      "ഒരു കമ്പ്യൂട്ടർ വൈറസാണ്",
      "നെറ്റ്‌വർക്ക് സംരക്ഷണത്തിനുള്ള ഉപകരണമാണ്",
    ],
    correctOptionIndex: 1, // Q63: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "വിവരാവകാശ നിയമം, 2005 പ്രകാരം സംസ്ഥാന ചീഫ് ഇൻഫർമേഷൻ കമ്മീഷണറിനെ നിയമിക്കുന്നത്:",
    options: ["സംസ്ഥാനത്തിലെ മുഖ്യമന്ത്രി", "സംസ്ഥാനത്തിലെ ഗവർണർ", "പ്രധാനമന്ത്രി", "പ്രസിഡന്റ്"],
    correctOptionIndex: 1, // Q64: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം 2019 പ്രകാരം ഉപഭോക്തൃ സംരക്ഷണയുടെ നിർവചനത്തിൽ ഉൾപ്പെടാത്ത സേവനങ്ങൾ:",
    options: ["നിസ്വാർത്ഥ സേവനങ്ങൾ", "ഗതാഗതം", "വാർത്താ വിതരണം", "ഇൻഷുറൻസ്"],
    correctOptionIndex: 0, // Q65: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇവയിൽ ഏതാണ് പട്ടിക വർഗ്ഗക്കാർക്കായുള്ള ദേശീയ കമ്മീഷന്റെ പ്രവർത്തനം അല്ലാത്തത്?",
    options: [
      "ഭരണഘടന പ്രകാരം പട്ടികവർഗ്ഗക്കാർക്കായി നൽകിയിട്ടുള്ള സുരക്ഷാ സംവിധാനങ്ങളുമായി ബന്ധപ്പെട്ട കാര്യങ്ങൾ അന്വേഷിക്കുകയും നിരീക്ഷിക്കുകയും ചെയ്യുക.",
      "പട്ടികവർഗ്ഗക്കാരുടെ അവകാശങ്ങളും സംരക്ഷണവും സംബന്ധിച്ച നിർദ്ദിഷ്ട പരാതികൾ അന്വേഷിക്കുക.",
      "പട്ടികവർഗ്ഗ സംരക്ഷണവുമായി ബന്ധപ്പെട്ട റിപ്പോർട്ട് പ്രധാനമന്ത്രിക്ക് സമർപ്പിക്കുക.",
      "പട്ടിക വർഗ്ഗക്കാരുടെ സാമൂഹിക-സാമ്പത്തിക വികസനവുമായി ബന്ധപ്പെട്ട ആസൂത്രണ പ്രക്രിയയിൽ പങ്കെടുക്കുകയും ഉപദേശം നൽകുകയും ചെയ്യുക.",
    ],
    correctOptionIndex: 2, // Q66: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഗാർഹിക അതിക്രമത്തിന്റെ നിർവ്വചനത്തിൽ വരുന്ന കാര്യങ്ങൾ ഏതൊക്കെ ആണ്?",
    options: [
      "മാനസികവും ശാരീരികവും ആയി പരാതിക്കാരിയായ ആളിനെ ഉപദ്രവിക്കുക",
      "സ്ത്രീധനം നേടുന്നതിന് പരാതിക്കാരിയുടെ ബന്ധുവിനെ ശല്യം ചെയ്യുക",
      "സാമ്പത്തിക ചൂഷണം",
      "മുകളിൽ കൊടുത്തിരിക്കുന്നവ എല്ലാം",
    ],
    correctOptionIndex: 3, // Q67: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ലൈംഗിക അതിക്രമങ്ങളിൽ നിന്നും കുട്ടികളെ സംരക്ഷിക്കുന്ന നിയമം (POCSO Act) നിലവിൽ വന്ന വർഷം:",
    options: ["2012", "2016", "2020", "2010"],
    correctOptionIndex: 0, // Q68: A
  },
  // Q69 deleted ('X' in Final Answer Key Code A)
  {
    subjectCode: "current-affairs",
    questionMl: "ദേശീയ വനിതാ കമ്മീഷൻ ചെയർമാൻ (2024):",
    options: ["രേഖ ശർമ്മ", "പി. സതീദേവി", "മമത കുമാരി", "ഖുശ്ബു സുന്ദർ"],
    correctOptionIndex: 0, // Q70: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "840 രൂപ വില്പന വിലയുള്ള തുണിത്തരങ്ങൾ 714 രൂപയ്ക്ക് വിൽക്കുമ്പോൾ വരുന്ന ഡിസ്കൗണ്ട് ശതമാനം എത്രയാണ്?",
    options: ["20%", "15%", "17%", "10%"],
    correctOptionIndex: 1, // Q71: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "11 സംഖ്യകളുടെ ശരാശരി 66 ആണ്. ഒരു സംഖ്യ കൂടി ചേർത്തപ്പോൾ ശരാശരി 72 ആയി. ചേർത്ത സംഖ്യ ഏത്?",
    options: ["138", "128", "130", "100"],
    correctOptionIndex: 0, // Q72: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു ടാങ്ക് നിറയാൻ 3 പൈപ്പുകൾ 1 മണിക്കൂർ 30 മിനിറ്റ് എടുക്കുന്നു. എന്നാൽ 2 പൈപ്പുകൾ ഉപയോഗിക്കുന്നതുവഴി ടാങ്ക് നിറയുവാൻ എത്ര സമയം വേണ്ടി വരും?",
    options: ["2 മണിക്കൂർ 30 മിനിറ്റ്", "1 മണിക്കൂർ 30 മിനിറ്റ്", "2 മണിക്കൂർ 40 മിനിറ്റ്", "2 മണിക്കൂർ 15 മിനിറ്റ്"],
    correctOptionIndex: 3, // Q73: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "തന്നിരിക്കുന്ന സമവാക്യത്തിലെ 'K'-യുടെ വില എത്ര?\n2^(K+1) × 2^5 = 2^7",
    options: ["1", "4", "3", "2"],
    correctOptionIndex: 0, // Q74: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "'A' ജോലി 20 ദിവസമെടുത്തു പൂർത്തിയാക്കുന്നു. 'A' യും 'B' യും കൂടി ഒരുമിച്ചു ആ ജോലി പൂർത്തികരിക്കാൻ 12 ദിവസമെടുക്കുന്നു. എന്നാൽ 'B' മാത്രമായി പ്രസ്തുത ജോലി പൂർത്തീകരിക്കാൻ എത്ര ദിവസമെടുക്കും?",
    options: ["20 ദിവസം", "15 ദിവസം", "30 ദിവസം", "16 ദിവസം"],
    correctOptionIndex: 2, // Q75: C
  },
  // Q76 deleted ('X' in Final Answer Key Code A)
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "രാജു 8 കിലോമീറ്റർ വടക്കോട്ട് സൈക്കിൾ യാത്ര ചെയ്തു. പിന്നീട് വലത്തോട്ട് തിരിഞ്ഞ് 2 കിലോമീറ്റർ യാത്ര ചെയ്ത ശേഷം, വീണ്ടും വലത്തോട്ട് തിരിഞ്ഞു 1 കിലോമീറ്റർ യാത്ര ചെയ്യുന്നു. ഇപ്പോൾ രാജുവിന്റെ യാത്ര ഏതു ദിശയിലാണ്?",
    options: ["തെക്ക് കിഴക്ക്", "തെക്ക്", "തെക്ക് പടിഞ്ഞാറ്", "വടക്ക്"],
    correctOptionIndex: 1, // Q77: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "'HELLO' എന്ന വാക്ക് 'KHOOR' എന്ന് കോഡ് ചെയ്യപ്പെടുന്നു. എന്നാൽ 'WORLD' എന്ന വാക്കിന്റെ കോഡ് എന്ത്?",
    options: ["ARGUO", "GARUO", "BACGU", "ZRUOG"],
    correctOptionIndex: 3, // Q78: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "തന്നിരിക്കുന്ന സംഖ്യാക്രമത്തിലെ 4-ാം മത്തെ സംഖ്യ ഏത്?\n4, 7, 12, ______",
    options: ["19", "17", "18", "14"],
    correctOptionIndex: 0, // Q79: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "'A' '+' എന്ന ചിഹ്നത്തെയും 'B' '−' എന്ന ചിഹ്നത്തെയും 'C' '÷' എന്ന ചിഹ്നത്തെയും 'D' '×' എന്ന ചിഹ്നത്തെയും സൂചിപ്പിക്കുന്നു. എന്നാൽ '18 A 12 C 6 D 2 B 5' എത്ര സൂചിപ്പിക്കുന്നു?",
    options: ["14", "17", "15", "20"],
    correctOptionIndex: 1, // Q80: B
  },
  {
    subjectCode: "general-english",
    questionMl: "The tourist guide along with the tourists __________ arrived.",
    options: ["has", "have", "are", "will be"],
    correctOptionIndex: 0, // Q81: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Let's go for a walk, __________?",
    options: ["shall you", "will you", "shall we", "may we"],
    correctOptionIndex: 2, // Q82: C
  },
  {
    subjectCode: "general-english",
    questionMl: 'Change to indirect speech:\nHe says, "I am attending a training".',
    options: [
      "He said that he was attending a training.",
      "He says that he was attending a training.",
      "He said that he is attending a training.",
      "He says that he is attending a training.",
    ],
    correctOptionIndex: 3, // Q83: D
  },
  {
    subjectCode: "general-english",
    questionMl: "If I had money, I __________ the poor.",
    options: ["would have helped", "will help", "would help", "will be helped"],
    correctOptionIndex: 2, // Q84: C
  },
  {
    subjectCode: "general-english",
    questionMl: "The doll belongs __________ the child.",
    options: ["at", "to", "over", "of"],
    correctOptionIndex: 1, // Q85: B
  },
  {
    subjectCode: "general-english",
    questionMl: "Identify the correct spelling.",
    options: ["Propreity", "Proprity", "Propreiti", "Propriety"],
    correctOptionIndex: 3, // Q86: D
  },
  {
    subjectCode: "general-english",
    questionMl: "The idiom 'bone of contention' means:",
    options: ["quite worthless", "man of nobility", "subject of dispute", "very rarely"],
    correctOptionIndex: 2, // Q87: C
  },
  {
    subjectCode: "general-english",
    questionMl: "The __________ of wolves howled at the moon.",
    options: ["pack", "pride", "flock", "herd"],
    correctOptionIndex: 0, // Q88: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Identify the synonym for 'amendment'.",
    options: ["reluctant", "hesitant", "modification", "worsen"],
    correctOptionIndex: 2, // Q89: C
  },
  {
    subjectCode: "general-english",
    questionMl: "Identify the antonym for 'deficit'.",
    options: ["smudge", "surplus", "reprise", "sippet"],
    correctOptionIndex: 1, // Q90: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'അനപത്യൻ' എന്ന പദത്തിന്റെ അർത്ഥം:",
    options: ["സന്തതിയില്ലാത്തവൻ", "അനാഥൻ", "ബുദ്ധിയില്ലാത്തവൻ", "ഏകാന്തത അനുഭവിക്കുന്നവൻ"],
    correctOptionIndex: 0, // Q91: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ പറയുന്നതിൽ ശരിയായ പദം ഏത്?",
    options: ["ഐക്യമത്യം", "വിമ്മിഷ്ടം", "സാമ്രാട്ട്", "കവയിത്രി"],
    correctOptionIndex: 3, // Q92: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ സലിംഗബഹുവചനമേത്?",
    options: ["മിടുക്കർ", "ശൂദ്രർ", "പുരുഷന്മാർ", "അധ്യാപകർ"],
    correctOptionIndex: 2, // Q93: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "'ശ്ലോകത്തിൽ കഴിക്കുക' എന്ന ശൈലി കൊണ്ട് അർത്ഥമാക്കുന്നതെന്ത്?",
    options: ["വേഗത്തിൽ പറയുക", "ചുരുക്കിപ്പറയുക", "വിശദീകരിച്ച് പറയുക", "സാവധാനം പറയുക"],
    correctOptionIndex: 1, // Q94: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'പിഞ്ഞാണവർണം' ശരിയായി വിഗ്രഹിച്ചെഴുതുന്നതെങ്ങനെ?",
    options: ["പിഞ്ഞാണവും വർണവും", "പിഞ്ഞാണത്തിന്റെ വർണം", "പിഞ്ഞാണം പോലുള്ള വർണം", "പിഞ്ഞാണത്തിലെ വർണം"],
    correctOptionIndex: 1, // Q95: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'Put out' എന്ന ശൈലിയുടെ അർത്ഥം:",
    options: ["അണക്കുക", "അത്ഭുതപ്പെടുക", "തുറക്കുക", "ചലനമറ്റുപോവുക"],
    correctOptionIndex: 0, // Q96: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവരിൽ ദ്രൗണി ആര്?",
    options: ["ദ്രോണർ", "അശ്വത്ഥാമാവ്", "ദുര്യോധനൻ", "കർണൻ"],
    correctOptionIndex: 1, // Q97: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "'ചിന്മുദ്ര' എന്ന പദം ശരിയായി പിരിച്ചെഴുതിയത് എങ്ങനെ?",
    options: ["ചിൻ + മുദ്ര", "ചിത്ത് + മുദ്ര", "ചിത് + മുദ്ര", "ചിദ് + മുദ്ര"],
    correctOptionIndex: 2, // Q98: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "'കേരളപാണിനി' എന്ന അപരനാമത്തിൽ അറിയപ്പെടുന്നതാര്?",
    options: ["എ. ആർ. രാജരാജവർമ്മ", "രാജാരവിവർമ്മ", "കേരളവർമ്മ വലിയകോയിത്തമ്പുരാൻ", "ആറ്റൂർ രവിവർമ്മ"],
    correctOptionIndex: 0, // Q99: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ അക്ഷരത്തെറ്റുള്ള വാക്കേത്?",
    options: ["വിശ്വസ്ഥൻ", "വിശിഷ്ടൻ", "ശ്രേഷ്ഠൻ", "പ്രേഷ്ടൻ"],
    correctOptionIndex: 0, // Q100: A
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
