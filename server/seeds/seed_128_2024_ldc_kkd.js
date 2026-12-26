import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2024 KKD/KTM (128/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "LDC 2024 KKD/KTM (128/2024-M) — Official PYQ Mock Test (92 Qs)";

// Extracted visually from 128-2024 kkd ktm ldc.pdf (Code A) with Official FINAL Answer Key (page 17).
// 8 officially deleted questions ('X' in Final Key Code A) excluded: Q20, Q24, Q61, Q66, Q81, Q85, Q87, Q95.
// Revised Final Key answer applied: Q65 = B.
const QUESTIONS = [
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത് ഏതെല്ലാം?\n(i) കുളച്ചൽ യുദ്ധം നടന്നത് 1748 ലാണ്\n(ii) കുളച്ചൽ യുദ്ധത്തിൽ മാർത്താണ്ഡവർമ്മയുടെ സൈന്യം ഡച്ചു സൈന്യത്തെ പരാജയപ്പെടുത്തി\n(iii) കേരളത്തിൽ ആദ്യമായി എത്തിയ വിദേശശക്തി ഡച്ചുകാരായിരുന്നു\n(iv) ഡച്ചു ഗവർണ്ണർ ആയിരുന്ന വാൻറീഡിന്റെ നേതൃത്വത്തിലാണ് 'ഹോർത്തൂസ് മലബാറിക്കൂസ്' എന്ന ഗ്രന്ഥം പ്രസിദ്ധീകരിച്ചത്",
    options: ["(i) ഉം (iii) ഉം", "(ii) ഉം (iv) ഉം", "(i), (iii), (iv)", "(ii), (iii), (iv)"],
    correctOptionIndex: 1, // Q1: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ്സിന്റെ സമ്മേളനത്തിൽ അദ്ധ്യക്ഷത വഹിച്ച ഏക മലയാളി ചേറ്റൂർ ശങ്കരൻ നായരാണ്. ഇദ്ദേഹം ഏതു സമ്മേളനത്തിലാണ് അദ്ധ്യക്ഷത വഹിച്ചത്?",
    options: ["ഒറ്റപ്പാലം", "സൂററ്റ്", "അമരാവതി", "ഹരിപുര"],
    correctOptionIndex: 2, // Q2: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "എ.പി.ജെ. അബ്ദുൾ കലാമുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്ന പ്രസ്താവനകളിൽ തെറ്റായത് ഏതെല്ലാം?\n(i) ഇദ്ദേഹം ഇന്ത്യയുടെ 'മിസൈൽ മാൻ' എന്നറിയപ്പെടുന്നു\n(ii) തമിഴ്നാട്ടിലെ കുംഭകോണത്താണ് ജനിച്ചത്\n(iii) ഇദ്ദേഹം 'അഗ്നിസാക്ഷി' എന്ന ഗ്രന്ഥം എഴുതി\n(iv) ഇദ്ദേഹം ഇന്ത്യയുടെ 11-ാമത്തെ രാഷ്ട്രപതിയായിരുന്നു",
    options: ["(i) ഉം (iii) ഉം", "(ii) ഉം (iii) ഉം", "(i), (iii), (iv)", "(ii), (iii), (iv)"],
    correctOptionIndex: 1, // Q3: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "നാട്ടുരാജ്യങ്ങളുടെ സംയോജനത്തിൽ സർദാർ വല്ലഭായ് പട്ടേലിനെ സഹായിച്ചതാര്?",
    options: ["സി.ആർ. ദാസ്", "സുഭാഷ് ചന്ദ്രബോസ്", "പോറ്റി ശ്രീരാമലു", "വി.പി. മേനോൻ"],
    correctOptionIndex: 3, // Q4: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'ഫ്രഞ്ചുവിപ്ലവത്തിന്റെ പ്രവാചകൻ' എന്നറിയപ്പെടുന്നത് ആര്?",
    options: ["വോൾട്ടയർ", "റൂസ്സോ", "മൊണ്ടെസ്ക്യൂ", "ലൂയി പതിനാലാമൻ"],
    correctOptionIndex: 1, // Q5: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "കേരളത്തിലെ ഇപ്പോഴത്തെ (2024) റവന്യൂ വകുപ്പ് മന്ത്രി ആര്?",
    options: ["ശ്രീ. കെ. രാധാകൃഷ്ണൻ", "ശ്രീ. കെ. കൃഷ്ണൻ കുട്ടി", "ശ്രീ. ബാലഗോപാൽ", "അഡ്വ. കെ. രാജൻ"],
    correctOptionIndex: 3, // Q6: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "പ്രസ്താവന 1 : സമമർദ്ദരേഖകൾ തമ്മിലുള്ള അകലം കൂടുതലാണെങ്കിൽ മർദ്ദ ചെരിവ് കൂടുതലായിരിക്കും\nപ്രസ്താവന 2 : മദ്ധ്യരേഖാ പ്രദേശങ്ങളിൽ നിന്ന് ധ്രുവങ്ങളിലേക്ക് പോകുന്തോറും കൊറിയോലിസ് ബലം വർദ്ധിക്കുന്നു\nശരിയായ പ്രസ്താവന ഏത്?",
    options: ["പ്രസ്താവന 1", "പ്രസ്താവന 2", "രണ്ട് പ്രസ്താവനകളും ശരി", "രണ്ട് പ്രസ്താവനകളും തെറ്റ്"],
    correctOptionIndex: 1, // Q7: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരളത്തിൽ കൂടുതലായി അനുവർത്തിച്ച് വരുന്ന കാർഷിക സമ്പ്രദായം:",
    options: [
      "തീവ്ര ഉപജീവന കൃഷി (Intensive Subsistence Agriculture)",
      "മാറ്റുകൃഷി (Shifting Cultivation)",
      "പ്രാചീന ഉപജീവന കൃഷി (Primitive Subsistence Agriculture)",
      "ഇവയൊന്നും അല്ല",
    ],
    correctOptionIndex: 0, // Q8: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "തെക്കേ ഇന്ത്യൻ മഹാസമുദ്രത്തിൽ മൺസൂൺ സീസണിൽ രൂപം കൊള്ളുന്നതും ഇന്ത്യയുടെ പടിഞ്ഞാറേ തീരസമതലത്തിൽ ഉയർന്ന മഴ ലഭിക്കാൻ കാരണമാകുന്നതുമായ ഉച്ചമർദ്ദമേഖല:",
    options: ["SOMALI JET", "TIBETAN HIGH", "MASCARENE HIGH", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 2, // Q9: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉപദ്വീപിയ ഇന്ത്യൻ നദികളിൽ കിഴക്കോട്ട് ഒഴുകുന്നവയെയും പടിഞ്ഞാറോട്ട് ഒഴുകുന്നവയെയും തമ്മിൽ വേർതിരിക്കുന്ന ജലവിഭാജകം ഏത്?",
    options: ["പശ്ചിമഘട്ടം", "പൂർവ്വഘട്ടം", "രാജ്മഹൽ കുന്നുകൾ", "വിന്ധ്യ-സാത്പുര കുന്നുകൾ"],
    correctOptionIndex: 0, // Q10: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ഹിമാലയ പർവ്വതവുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന ഏത്?",
    options: [
      "വലനം (Folding) കാരണം രൂപീകരിക്കപ്പെട്ട മടക്ക്പർവ്വതനിര",
      "താരതമ്യേന പ്രായം കുറഞ്ഞ പർവ്വതനിര",
      "സംയോജകസീമയിൽ രൂപം കൊണ്ടത്",
      "ഇവയൊന്നുമല്ല",
    ],
    correctOptionIndex: 3, // Q11: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "സർവ്വേ ഓഫ് ഇന്ത്യയുടെ വിസ്മയാവഹമായ ഭൂപട നിർമ്മാണചരിത്രം വിവരിക്കുന്ന 'ഭൗമചാപം - ഇന്ത്യൻ ഭൂപട നിർമ്മാണത്തിന്റെ വിസ്മയചരിത്രം' എന്ന ഗ്രന്ഥത്തിന്റെ കർത്താവ്:",
    options: ["റൊമില ഥാപ്പർ", "സി.എസ്. മീനാക്ഷി", "ടി.ഡി. രാമകൃഷ്ണൻ", "സേതു"],
    correctOptionIndex: 1, // Q12: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഹരിതവിപ്ലവവുമായി ബന്ധപ്പെട്ട ചുവടെ ചേർത്തിരിക്കുന്ന പ്രസ്താവനയിൽ ശരിയായത് ഏത്?\n(i) ഡോ. എം.എസ്. സ്വാമിനാഥൻ ഇന്ത്യൻ ഹരിത വിപ്ലവത്തിന്റെ പിതാവ് എന്നറിയപ്പെടുന്നു\n(ii) ഇന്ത്യയിൽ ഹരിതവിപ്ലവം ഗോതമ്പ് വിപ്ലവം എന്നറിയപ്പെടുന്നു\n(iii) ഹരിതവിപ്ലവം ധനിക കർഷകരും ദരിദ്ര കർഷകരും തമ്മിലുള്ള വിടവ് വർദ്ധിപ്പിച്ചു\n(iv) ഭക്ഷ്യധാന്യങ്ങളുടെ കാര്യത്തിൽ ഇന്ത്യ സ്വയം പര്യാപ്തത നേടി",
    options: ["(i) ഉം (iv) ഉം മാത്രം", "(ii) മാത്രം", "(iii) ഉം (iv) ഉം", "എല്ലാം ശരിയാണ്"],
    correctOptionIndex: 3, // Q13: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഇന്ത്യയിൽ ആസൂത്രണ കമ്മീഷൻ നിലവിൽ വന്ന വർഷം:",
    options: ["1949", "1950", "1951", "1952"],
    correctOptionIndex: 1, // Q14: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "WTO നിലവിൽ വന്ന വർഷം:",
    options: ["1948", "1995", "1991", "1998"],
    correctOptionIndex: 1, // Q15: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ലോക ബാങ്കിന്റെ മറ്റൊരു പേര്:",
    options: ["IBRD", "IMF", "NABARD", "RBI"],
    correctOptionIndex: 0, // Q16: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ഇന്ത്യയിൽ 1991 ലെ പുത്തൻ സാമ്പത്തിക പരിഷ്ക്കാരങ്ങൾ നടപ്പിലാക്കുവാൻ ഉണ്ടായ കാരണങ്ങൾ:\n(i) ഗൾഫ് യുദ്ധം  (ii) വിദേശനാണയ കരുതൽ ശേഖരത്തിന്റെ കുറവ്  (iii) ഉയർന്ന ഫിസ്കൽ കമ്മി  (iv) പെട്രോളിയം ഉത്പന്നങ്ങളുടെ വില വർദ്ധനവ്",
    options: ["(i) ഉം (iii) ഉം മാത്രം", "(i) മാത്രം", "(ii) ഉം (iv) ഉം മാത്രം", "എല്ലാം ശരിയാണ്"],
    correctOptionIndex: 3, // Q17: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "റിസർവ്വ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ ഇപ്പോഴത്തെ (2024) ഗവർണ്ണർ:",
    options: ["ഊർജ്ജിത് പട്ടേൽ", "ഡി. സുബ്ബറാവു", "ശക്തികാന്ത ദാസ്", "രഘുറാം രാജൻ"],
    correctOptionIndex: 2, // Q18: C
  },
  {
    subjectCode: "current-affairs",
    questionMl: "2022-2023 ലെ കേന്ദ്ര ബഡ്ജറ്റ് അവതരിപ്പിച്ചത് ആര്?",
    options: ["നിർമ്മല സീതാരാമൻ", "അരുൺ ജെയ്റ്റ്ലി", "പി. ചിദംബരം", "നരേന്ദ്രമോദി"],
    correctOptionIndex: 0, // Q19: A
  },
  // Q20 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ ഭരണഘടന കടമെടുത്ത ആശയങ്ങളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) മൗലിക അവകാശങ്ങൾ അമേരിക്കൻ ഭരണഘടനയിൽ നിന്നാണ് കടമെടുത്തത്\n(ii) നിർദ്ദേശക തത്വങ്ങൾ ഐറിഷ് ഭരണഘടനയിൽ നിന്നാണ് കടമെടുത്തത്\n(iii) നിയമനിർമ്മാണ പ്രക്രിയ കനേഡിയൻ ഭരണഘടനയിൽ നിന്നാണ് കടമെടുത്തത്",
    options: ["Only (i) and (ii)", "Only (i) and (iii)", "Only (ii) and (iii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 0, // Q21: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "റിട്ടുകളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) സുപ്രീം കോടതിക്കും ഹൈക്കോടതിക്കും മാത്രമേ റിട്ടുകൾ പുറപ്പെടുവിക്കാനുള്ള അധികാരമുള്ളൂ\n(ii) സുപ്രീം കോടതിക്ക് മാത്രമേ റിട്ടുകൾ പുറപ്പെടുവിക്കാവൂ\n(iii) സുപ്രീം കോടതിക്കും ഹൈക്കോടതിക്കും ജില്ലാ കോടതിക്കും റിട്ടുകൾ പുറപ്പെടുവിക്കാം",
    options: ["All of the above ((i), (ii) and (iii))", "Only (i)", "Only (iii)", "Only (ii)"],
    correctOptionIndex: 1, // Q22: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) കമ്മീഷന് ശിക്ഷ വിധിക്കാനുള്ള അധികാരമില്ല\n(ii) ഗവൺമെന്റിനോട് ശുപാർശ ചെയ്യാനുള്ള അവകാശം മാത്രമേ ഉള്ളൂ\n(iii) കമ്മീഷൻ നടത്തിയ അന്വേഷണത്തിന്റെ അടിസ്ഥാനത്തിൽ നടപടികൾ ആരംഭിക്കാൻ കോടതിയോട് ശുപാർശ നൽകാം",
    options: ["Only (i) and (iii)", "Only (ii) and (iii)", "Only (i) and (ii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 3, // Q23: D
  },
  // Q24 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചുവടെ ചേർക്കുന്നവയിൽ നിർദ്ദേശക തത്വങ്ങളിൽ ഉൾപ്പെടുന്ന പ്രസ്താവന ഏത്?\n(i) ഏക പൗരത്വ നിയമം  (ii) അന്തർദ്ദേശീയ സമാധാനം പരിപോഷിപ്പിക്കുക  (iii) ഇന്ത്യയുടെ അഖണ്ഡത ഊട്ടിയുറപ്പിക്കുക",
    options: ["Only (i) and (iii)", "Only (ii) and (iii)", "Only (i) and (ii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 2, // Q25: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇന്ത്യൻ ഉപരാഷ്ട്രപതിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) ഉപരാഷ്ട്രപതിയെ ആറു വർഷത്തേക്കാണ് തിരഞ്ഞെടുക്കുന്നത്\n(ii) ഇലക്ട്രൽ കോളേജാണ് ഉപരാഷ്ട്രപതിയെ തിരഞ്ഞെടുക്കുന്നത്\n(iii) സംസ്ഥാന നിയമസഭകളിലെ അംഗങ്ങൾ ഇലക്ട്രൽ കോളേജിൽ അംഗങ്ങളല്ല",
    options: ["Only (i) and (ii)", "Only (ii) and (iii)", "Only (i) and (iii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 1, // Q26: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കോടതികളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) ഭരണഘടനയുടെ സംരക്ഷകൻ എന്നറിയപ്പെടുന്നത് സുപ്രീം കോടതിയെയാണ്\n(ii) കീഴ്ക്കോടതികൾ സിവിൽ, ക്രിമിനൽ സ്വഭാവമുള്ള കേസുകൾ പരിഗണിക്കുന്നു\n(iii) സുപ്രീംകോടതിക്ക് പ്രസിഡന്റിന് ഉപദേശം നൽകാം",
    options: ["Only (i) and (ii)", "Only (ii) and (iii)", "Only (i) and (iii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 3, // Q27: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേന്ദ്ര ലിസ്റ്റിൽ ഉൾപ്പെടുന്ന വിഷയങ്ങളുമായി ബന്ധപ്പെട്ട ശരിയായതേത്?\n(i) വിദേശകാര്യം  (ii) പോസ്റ്റ് ആന്റ് ടെലഗ്രാഫ്  (iii) കൃഷി",
    options: ["Only (ii) and (iii)", "All of the above ((i), (ii) and (iii))", "Only (i) and (iii)", "Only (i) and (ii)"],
    correctOptionIndex: 3, // Q28: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയേത്?\n(i) പൊതുജനാരോഗ്യം സംസ്ഥാന ലിസ്റ്റിലെ ഒരു വിഷയമാണ്\n(ii) വനം കൺകറന്റ് ലിസ്റ്റിലെ വിഷയമാണ്\n(iii) സൈബർ നിയമങ്ങൾ ശിഷ്ടാധികാരങ്ങളിൽ വരുന്നതാണ്",
    options: ["All of the above ((i), (ii) and (iii))", "Only (i) and (ii)", "Only (ii) and (iii)", "Only (i) and (iii)"],
    correctOptionIndex: 0, // Q29: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചുവടെ ചേർക്കുന്നതിൽ ശരിയായ പ്രസ്താവന ഏത്?\n(i) 73-ാം ഭേദഗതിയെ 'ചെറുഭരണഘടന' എന്നറിയപ്പെടുന്നു\n(ii) 74-ാം ഭേദഗതിയിലൂടെ നഗരപാലികാസമ്പ്രദായം കൊണ്ടുവന്നു\n(iii) അനുച്ഛേദം 32 പ്രകാരം സുപ്രീംകോടതിക്ക് 'റിട്ട്' പുറപ്പെടുവിക്കാനുള്ള അധികാരമുണ്ട്",
    options: ["Only (ii) and (iii)", "Only (i) and (iii)", "Only (i) and (ii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 0, // Q30: A
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "കേരള വനിതാ കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) ചെയർപേഴ്സൺ ശ്രീമതി സതീദേവിയാണ്\n(ii) സ്ത്രീകൾക്ക് ക്ഷേമവും സുരക്ഷിതത്വവും ഉറപ്പു നൽകാനാണ് കമ്മീഷൻ രൂപീകൃതമായത്\n(iii) കമ്മീഷന് ശിക്ഷാ നടപടികൾ സ്വീകരിക്കാനുള്ള അധികാരമുണ്ട്",
    options: ["All of the above ((i), (ii) and (iii))", "Only (i) and (iii)", "Only (i) and (ii)", "Only (ii) and (iii)"],
    correctOptionIndex: 2, // Q31: C
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "കേരള സംസ്ഥാന തിരഞ്ഞെടുപ്പ് കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) എ. ഷാജഹാനാണ് സംസ്ഥാന തിരഞ്ഞെടുപ്പ് കമ്മീഷണർ\n(ii) നിയമസഭാ തിരഞ്ഞെടുപ്പ് നടത്തുക എന്നതാണ് പ്രധാന ധർമ്മം\n(iii) തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങളിലേക്ക് തിരഞ്ഞെടുപ്പ് നടത്തുക",
    options: ["Only (i) and (ii)", "Only (ii) and (iii)", "Only (i) and (iii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 2, // Q32: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "മൗലിക കർത്തവ്യങ്ങളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത്?\n(i) പതിനൊന്ന് മൗലിക കർത്തവ്യങ്ങളാണുള്ളത്\n(ii) അനുച്ഛേദം 51-A-യിലാണ് കർത്തവ്യങ്ങൾ ഉൾപ്പെടുത്തുന്നത്\n(iii) ഭരണഘടനയിലെ ഭാഗം IV A-യിൽ കർത്തവ്യങ്ങൾ ഉൾക്കൊള്ളിച്ചിരിക്കുന്നു",
    options: ["Only (ii) and (iii)", "Only (i) and (iii)", "Only (i) and (ii)", "All of the above ((i), (ii) and (iii))"],
    correctOptionIndex: 3, // Q33: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "കോവിഡിനെതിരായി എം.ആർ.എൻ.എ. വാക്സിൻ വികസിപ്പിച്ചതിന് 2023-ൽ വൈദ്യശാസ്ത്ര നോബൽ നേടിയ വ്യക്തി ആര്?",
    options: ["സ്വാന്റേ പാബോ", "കാറ്റലിൻ കാരിക്കോ", "പിയർ അഗസ്റ്റിനി", "ജോൺ ഫോസെ"],
    correctOptionIndex: 1, // Q34: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ചീറ്റപദ്ധതിയുടെ ഭാഗമായി ആഫ്രിക്കയിൽ നിന്നും ഇന്ത്യയിലെത്തിച്ച ചീറ്റകളെ ഏത് ദേശീയോദ്യാനത്തിലാണ് പുനരധിവസിപ്പിച്ചത്?",
    options: ["കൻഹ ദേശീയോദ്യാനം", "ഹെമിസ് ദേശീയോദ്യാനം", "കുനോ ദേശീയോദ്യാനം", "ബന്ദിപ്പൂർ ദേശീയോദ്യാനം"],
    correctOptionIndex: 2, // Q35: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "നവജാതശിശുക്കളുടെ സമഗ്ര ആരോഗ്യ പരിശോധനയ്ക്കായി കേരള സർക്കാരിന്റെ ആരോഗ്യ വകുപ്പ് ആവിഷ്കരിച്ച പദ്ധതിയാണ്:",
    options: ["ശലഭം", "ഹൃദ്യം", "ബാലമുകുളം", "താലോലം"],
    correctOptionIndex: 0, // Q36: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ നിന്നും പരസ്പരവിരുദ്ധമായി പ്രവർത്തിക്കാത്ത ജോഡി കണ്ടെത്തുക:",
    options: ["ഇൻസുലിൻ - ഗ്ലൂക്കഗോൺ", "കാൽസിടോണിൻ - പാരാതോർമോൺ", "തൈമോസിൻ - തൈറോക്സിൻ", "സിംപതറ്റിക് - പാരാസിംപതറ്റിക്"],
    correctOptionIndex: 2, // Q37: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കൊറോണറി ധമനികളിൽ കൊഴുപ്പടിഞ്ഞ് രക്തപ്രവാഹം തടസ്സപ്പെടുന്നതുമൂലം ഉണ്ടാകുന്ന രോഗം:",
    options: ["പക്ഷാഘാതം", "ഫാറ്റി ലിവർ", "അമിത രക്തസമ്മർദ്ദം", "ഹൃദയാഘാതം"],
    correctOptionIndex: 3, // Q38: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏതാണ്?",
    options: [
      "ജീവകം A, D, C, K എന്നിവയാണ് കൊഴുപ്പിൽ ലയിക്കുന്നവ",
      "ജീവകം B₃-യുടെ അപര്യാപ്തതാ രോഗമാണ് പെല്ലാഗ്ര",
      "എല്ലുകളുടെ ശരിയായ വളർച്ചയ്ക്ക് ജീവകം A സഹായിക്കുന്നു",
      "ജീവകം K-യുടെ കുറവുമൂലം സ്കർവി ഉണ്ടാകുന്നു",
    ],
    correctOptionIndex: 1, // Q39: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മന്തുരോഗം ഉണ്ടാക്കുന്ന രോഗാണു ഏത്?",
    options: ["ഫൈലേറിയൽ വിര", "പ്ലാസ്മോഡിയം", "ലെപ്റ്റോസ്പൈറ", "സാൽമൊണെല്ല"],
    correctOptionIndex: 0, // Q40: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "എൻസൈമുകളില്ലാത്ത ദഹനരസം:",
    options: ["ഉമിനീർ", "ആമാശയരസം", "ആഗ്നേയരസം", "പിത്തരസം"],
    correctOptionIndex: 3, // Q41: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ദൂരത്തിന്റെ യൂണിറ്റ് ഏത്?\n(i) മീറ്റർ  (ii) പ്രകാശവർഷം  (iii) കാൻഡില",
    options: ["(i) മാത്രം", "(ii), (iii) മാത്രം", "(i), (ii) മാത്രം", "എല്ലാം ((i), (ii), (iii))"],
    correctOptionIndex: 2, // Q42: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മഴവില്ല് ഉണ്ടാകുന്നതിന് കാരണം എന്ത്?",
    options: ["പ്രകാശത്തിന്റെ വിസരണം", "ടിൻഡൽ പ്രഭാവം", "പ്രകാശ പ്രകീർണ്ണനം", "പ്രകാശ പ്രതിപതനം"],
    correctOptionIndex: 2, // Q43: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "മണ്ണെണ്ണയുടെ സാന്ദ്രത 810 kg/m³ ആണെങ്കിൽ മണ്ണെണ്ണയുടെ ആപേക്ഷികസാന്ദ്രത എത്ര?",
    options: ["0.810", "810", "81.0", "8100"],
    correctOptionIndex: 0, // Q44: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ആദിത്യ-L1 വിക്ഷേപിക്കാൻ ഉപയോഗിച്ച വിക്ഷേപണവാഹനം ഏത്?",
    options: ["LVM 3", "HRLV", "PSLV-C35", "PSLV-C57"],
    correctOptionIndex: 3, // Q45: D
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ചന്ദ്രയാൻ-3 ദൗത്യത്തിലെ ലൂണാർ റോവറിന്റെ പേര് എന്ത്?",
    options: ["വിക്രം", "പ്രഗ്യാൻ", "അപ്പോളോ", "ഗഗൻയാൻ"],
    correctOptionIndex: 1, // Q46: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "എന്താണ് കേവലപൂജ്യം ഊഷ്മാവ്?",
    options: ["273°C", "298K", "−273°C", "0°C"],
    correctOptionIndex: 2, // Q47: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "S ബ്ലോക്ക് P ബ്ലോക്ക് മൂലകങ്ങളെ ചേർത്തു പറയുന്ന പേര്:",
    options: ["ലോഹങ്ങൾ", "പ്രാതിനിധ്യ മൂലകങ്ങൾ", "അലോഹങ്ങൾ", "സംക്രമണ മൂലകങ്ങൾ"],
    correctOptionIndex: 1, // Q48: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ലോഹങ്ങൾ നേർപ്പിച്ച ആസിഡുമായി പ്രവർത്തിക്കുമ്പോൾ ഉണ്ടാകുന്ന വാതകം:",
    options: ["ഓക്സിജൻ", "നൈട്രജൻ", "ക്ലോറിൻ", "ഹൈഡ്രജൻ"],
    correctOptionIndex: 3, // Q49: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പുതുതായി കണ്ടുപിടിച്ച കാർബണിന്റെ രൂപാന്തരം:",
    options: ["ഗ്രാഫൈറ്റ്", "കാർബൺ നാനോട്യൂബുകൾ", "ഡയമണ്ട്", "കോക്ക്"],
    correctOptionIndex: 1, // Q50: B
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഇവരിൽ ആർക്കാണ് 2023-ൽ രസതന്ത്രത്തിനുള്ള നോബൽ സമ്മാനം ലഭിച്ചത്?",
    options: [
      "മൌംഗി.ജി.ബവെണ്ടി, ലൂയിസ് ബ്രൂസ്, അലക്സേയേക്കിമോവ്",
      "ക്ലോഡിയ ഗോൾഡിൻ, പിയർ അഗസ്റ്റിനി, നർഗീസ് മുഹമ്മദി",
      "ഡേവിഡ് കാർഡ്, ബെൻ.എസ്. ബെർണാൻകേ, പിയർ അഗസ്റ്റിനി",
      "ആൻ.എൽ. ഹുള്ളിയർ, കഫറെല്ലി, ഫെറെൻക് ക്രൌസ്",
    ],
    correctOptionIndex: 0, // Q51: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഉചിതമായത് ചേർത്തെഴുതുക (കവിതകളും കവികളും):\n(i) താൻതാൻ നിരന്തരം ചെയ്യുന്ന ദുഷ്കൃതം  (ii) ഒരുവേള പഴക്കമേറിയാൽ  (iii) മഴക്കാലമാണ് മറക്കേണ്ട കുഞ്ഞേ  (iv) സന്തോഷമായ് ഗോപിയേട്ടാ\n(1) പി.പി. രാമചന്ദ്രൻ  (2) ഒ.പി. സുരേഷ്  (3) കെ.ആർ. ടോണി  (4) റഫീക്ക് അഹമ്മദ്  (5) അൻവർ അലി",
    options: ["i-5, ii-1, iii-2, iv-4", "i-4, ii-3, iii-1, iv-2", "i-4, ii-1, iii-5, iv-3", "i-3, ii-1, iii-5, iv-2"],
    correctOptionIndex: 3, // Q52: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ആത്മവിദ്യാസംഘവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ തെരഞ്ഞെടുത്തെഴുതുക:\n(i) ഊരാളുങ്കൽ ഐക്യനാണയസംഘം ആരംഭിച്ചു  (ii) ബ്രഹ്മാനന്ദ ശിവയോഗിയുടെ നേതൃത്വത്തിൽ പ്രവർത്തിച്ചു  (iii) അഭിനവകേരളം മുഖപത്രം തുടങ്ങി  (iv) ക്ഷേത്രപ്രതിഷ്ഠകളെ പ്രോത്സാഹിപ്പിച്ചു",
    options: ["(i) ഉം (iii) ഉം ശരി", "(ii) ഉം (iii) ഉം ശരി", "(i) ഉം (ii) ഉം ശരി", "എല്ലാം ശരി"],
    correctOptionIndex: 0, // Q53: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചെസ്സ് കളിയുമായി ബന്ധപ്പെട്ട പദങ്ങൾ താഴെ പറയുന്നവയിൽ ഏതാണ്?\n(i) ലെഗ് ബൈ (leg by)  (ii) കാസ്ലിങ്ങ് (castling)  (iii) പിഞ്ചിംഗ് (pinching)  (iv) സ്റ്റെയിൽമേറ്റ് (stalemate)",
    options: ["(i) ഉം (iv) ഉം ശരി", "(ii) ഉം (iv) ഉം ശരി", "(iv) മാത്രം ശരി", "(iii) ഉം (iv) ഉം ശരി"],
    correctOptionIndex: 1, // Q54: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കാളി-ദാരിക യുദ്ധം പ്രമേയമായ പ്രാചീന കലാരൂപം:",
    options: ["കണ്യാർകളി", "മുടിയേറ്റ്", "ഗദ്ദിക", "കുമ്മാട്ടി"],
    correctOptionIndex: 1, // Q55: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കാലക്രമമനുസരിച്ച് എഴുതുക (പത്രങ്ങൾ):",
    options: [
      "പശ്ചിമോദയം, രാജ്യസമാചാരം, പശ്ചിമതാരക, കേരളമിത്രം",
      "രാജ്യസമാചാരം, പശ്ചിമോദയം, കേരളമിത്രം, പശ്ചിമതാരക",
      "രാജ്യസമാചാരം, പശ്ചിമോദയം, പശ്ചിമതാരക, കേരളമിത്രം",
      "പശ്ചിമോദയം, പശ്ചിമതാരക, കേരളമിത്രം, രാജ്യസമാചാരം",
    ],
    correctOptionIndex: 2, // Q56: C
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കേരള സർക്കാർ നടപ്പാക്കുന്ന സ്നേഹപൂർവ്വം പദ്ധതിയെ സംബന്ധിച്ച ശരിയായ പ്രസ്താവന തെരഞ്ഞെടുത്തെഴുതുക.",
    options: [
      "ഭിന്നശേഷിക്കാരുടെ ക്ഷേമത്തിനും സംരക്ഷണത്തിനുമായി ആവിഷ്കരിച്ച പദ്ധതി",
      "കിടപ്പ് രോഗികളെയും മാനസിക-ശാരീരിക വെല്ലുവിളി നേരിടുന്നവരെയും പരിചരിക്കുന്നവർക്ക് പ്രതിമാസ ധനസഹായം നൽകുന്ന പദ്ധതി",
      "പ്രമേഹം ബാധിച്ച കുട്ടികളുടെയും കൗമാരക്കാരുടെയും ആരോഗ്യപരിരക്ഷയ്ക്കായി ആവിഷ്കരിച്ച പദ്ധതി",
      "മാതാപിതാക്കളിൽ ആരെങ്കിലുമൊരാൾ മരിച്ചുപോകുകയും ജീവിച്ചിരിക്കുന്നയാൾക്ക് കുട്ടിയെ സംരക്ഷിക്കാൻ കഴിയാതെ വരികയും ചെയ്യുന്ന സാഹചര്യത്തിൽ ഒന്നാം ക്ലാസ്സ് മുതൽ ഡിഗ്രി തലം വരെ ധനസഹായം നൽകുന്ന പദ്ധതി",
    ],
    correctOptionIndex: 3, // Q57: D
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "ചേരുംപടി ചേർക്കുക (പുരസ്കാരങ്ങൾ):\n(i) കേരളശ്രീ  (ii) കേരളപ്രഭ  (iii) കേരളജ്യോതി  (iv) പത്മശ്രീ\n(1) ഓംചേരി എൻ.എൻ. പിള്ള  (2) വൈക്കം വിജയലക്ഷ്മി  (3) ചെറുവയൽ രാമൻ  (4) എം.ടി. വാസുദേവൻ നായർ  (5) കെ.ആർ. മീര",
    options: ["i-5, ii-3, iii-2, iv-4", "i-2, ii-1, iii-4, iv-3", "i-4, ii-1, iii-5, iv-3", "i-3, ii-4, iii-5, iv-2"],
    correctOptionIndex: 1, // Q58: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കമ്പ്യൂട്ടറിന്റെ ഔട്ട്പുട്ട് ഉപകരണങ്ങളിൽ പെടാത്തത് ഏത്?",
    options: ["ഹെഡ്ഫോൺ", "സ്പീക്കർ", "സൗണ്ട് കാർഡ്", "മൈക്രോഫോൺ"],
    correctOptionIndex: 3, // Q59: D
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "PDF-ന്റെ പൂർണ്ണരൂപം:",
    options: ["പർച്ചേയ്സ് ഡാറ്റാ ഫോർമാറ്റ്", "പെർമനന്റ് ഡോക്യുമെന്റ് ഫയൽ", "പോർട്ടബിൾ ഡോക്യുമെന്റ് ഫോർമാറ്റ്", "പെർമനന്റ് ഡോക്യുമെന്റ് ഫോർമാറ്റ്"],
    correctOptionIndex: 2, // Q60: C
  },
  // Q61 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിട്ടുള്ളതിൽ വെബ് ബ്രൗസറിന് ഉദാഹരണം ഏത്?",
    options: ["സഫാരി", "കുക്കി", "ടോക്കൺ", "മൈക്രോ"],
    correctOptionIndex: 0, // Q62: A
  },
  {
    subjectCode: "current-affairs",
    questionMl: "ഗൂഗിളിന്റെ പുതിയ എഐ സംവിധാനം:",
    options: ["ചാറ്റ് ജി പി റ്റി", "ജമിനി", "മെറ്റാ എ ഐ", "കോപൈലറ്റ്"],
    correctOptionIndex: 1, // Q63: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു സ്ത്രീയുടെ നഗ്നചിത്രങ്ങൾ പകർത്തി പ്രചരിപ്പിക്കുന്നത് താഴെ പറയുന്നവയിൽ ഏത് കുറ്റകൃത്യമാണ്?",
    options: ["വോയൂറിസം", "ലൈംഗികാതിക്രമം", "ലൈംഗികപീഡനം", "സ്റ്റോക്കിംഗ്"],
    correctOptionIndex: 0, // Q64: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമപ്രകാരം ജില്ലാ കമ്മീഷന്റെ അധികാര പരിധി എത്രയാണ്?",
    options: ["10 കോടി രൂപ വരെ", "50 ലക്ഷം രൂപ വരെ", "1 കോടി രൂപ വരെ", "20 ലക്ഷം രൂപ വരെ"],
    correctOptionIndex: 1, // Q65: B (revised in Final Key!)
  },
  // Q66 deleted ('X')
  {
    subjectCode: "general-knowledge",
    questionMl: "പട്ടികജാതി വിഭാഗത്തിൽ പെടുന്ന ഒരു വ്യക്തിയുടെ ഉടമസ്ഥതയിലുള്ള വസ്തുവിൽ നിന്ന് പ്രസ്തുത വ്യക്തിയുടെ പൂർണ്ണ സമ്മതം ഇല്ലാതെ പുറത്താക്കിയാൽ ലഭിക്കാവുന്ന ശിക്ഷ:",
    options: ["6 മാസം മുതൽ 7 വർഷം വരെ തടവ് ശിക്ഷ", "6 മാസം മുതൽ 5 വർഷം വരെ തടവ് ശിക്ഷ", "1 വർഷം മുതൽ 7 വർഷം വരെ തടവ് ശിക്ഷ", "1 വർഷം മുതൽ 5 വർഷം വരെ തടവ് ശിക്ഷ"],
    correctOptionIndex: 1, // Q67: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ദേശീയ ന്യൂനപക്ഷ കമ്മീഷനിൽ ന്യൂനപക്ഷ വിഭാഗത്തിൽ പെടുന്ന അംഗങ്ങൾ എത്രയാണ്?",
    options: ["3", "5", "6", "2"],
    correctOptionIndex: 1, // Q68: B
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ലൈംഗികാതിക്രമങ്ങളിൽ നിന്ന് കുട്ടികൾക്കുള്ള സംരക്ഷണ നിയമപ്രകാരം താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏതാണ്?\n(i) 18 വയസ്സിന് താഴെയുള്ള പെൺകുട്ടികൾക്ക് സംരക്ഷണം ഉറപ്പാക്കുന്നു  (ii) 18 വയസ്സിന് താഴെ പ്രായം വരുന്ന ആൺകുട്ടികൾക്ക് സംരക്ഷണം ഉറപ്പാക്കുന്നു",
    options: ["എല്ലാ പ്രസ്താവനകളും ശരിയാണ്", "(i)-ാമത്തെ പ്രസ്താവന മാത്രം ശരിയാണ്", "(ii)-ാമത്തെ പ്രസ്താവന മാത്രം ശരിയാണ്", "ഒരു പ്രസ്താവനയും ശരിയല്ല"],
    correctOptionIndex: 0, // Q69: A
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ, വിവരാവകാശ നിയമപ്രകാരം ലഭിക്കാവുന്ന വിവരം ഏതാണ്?",
    options: ["മന്ത്രിസഭയുടെ തീരുമാനങ്ങൾ", "കോപ്പിറൈറ്റ് മുഖേന സംരക്ഷിക്കപ്പെട്ടവ", "ഒരു വ്യക്തിയുടെ ബാങ്ക് നിക്ഷേപങ്ങളുടെ വിവരങ്ങൾ", "മുകളിൽ പറയുന്നവയെല്ലാം"],
    correctOptionIndex: 0, // Q70: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക:",
    options: ["6 : 38", "9 : 85", "11 : 123", "15 : 227"],
    correctOptionIndex: 1, // Q71: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "[168 + (72 ÷ 9) × 3] ÷ [2 × (1 + 12/4)] =",
    options: ["24", "25", "26", "27"],
    correctOptionIndex: 0, // Q72: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "താഴെ തന്നിരിക്കുന്ന സംഖ്യകളുടെ മീഡിയൻ കാണുക:\n6.10, 6.18, 6.25, 6.20, 6.10, 6.20, 6.21, 6.15",
    options: ["6.18", "6.17", "6.20", "6.19"],
    correctOptionIndex: 3, // Q73: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരു കോഡ് ഭാഷയിൽ WHITE എന്ന വാക്കിനെ JUVGR എന്ന് എഴുതാമെങ്കിൽ BLACK എന്ന വാക്കിനെ എങ്ങനെ എഴുതാം?",
    options: ["OYMXP", "OYMPX", "OYNPX", "OXNPY"],
    correctOptionIndex: 2, // Q74: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "1 നും 50 നും ഇടയ്ക്ക് വരുന്ന ഇരട്ടസംഖ്യകളുടെ തുക:",
    options: ["650", "600", "550", "500"],
    correctOptionIndex: 1, // Q75: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഒരേ ചുറ്റളവുള്ള ചതുരങ്ങളിൽ ഏറ്റവും കൂടുതൽ വിസ്തീർണ്ണം ഉള്ള ചതുരത്തിന്റെ നീളവും വീതിയും തമ്മിലുള്ള ബന്ധം:",
    options: ["നീളം വീതിയുടെ പകുതി", "വീതി നീളത്തിന്റെ പകുതി", "നീളവും വീതിയും തുല്യം", "നീളം വീതിയുടെ 3 മടങ്ങ്"],
    correctOptionIndex: 2, // Q76: C
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "3, 8, 15, 24, ______",
    options: ["30", "35", "32", "36"],
    correctOptionIndex: 1, // Q77: B
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "(125/8)^(2/3) × (16/625)^(1/2) =",
    options: ["1", "4", "8", "25"],
    correctOptionIndex: 0, // Q78: A
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "അനന്തുവിനെ ചൂണ്ടി അമൃത പറഞ്ഞു 'അവന്റെ അച്ഛൻ എന്റെ മുത്തശ്ശിയുടെ ഒരേ ഒരു മകനാണ്'. എങ്കിൽ അനന്തുവും അമൃതയും തമ്മിലുള്ള ബന്ധം:",
    options: ["മകൻ", "അച്ഛൻ", "അമ്മാവൻ", "സഹോദരൻ"],
    correctOptionIndex: 3, // Q79: D
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "തന്നിരിക്കുന്ന പേരും മേൽവിലാസത്തോട് തുല്യമായത് ഏത്?\nMuhammed Anzil / Sania Manzil / Raurkela - 690732",
    options: [
      "Muhammed Anzil / Sania Mansil / Raurkela - 690732",
      "Muhammed Anzil / Sania Manzil / Rourkela - 690732",
      "Muhammed Anzil / Sania Manzil / Raurkela - 690732",
      "Mohammed Anzil / Sania Manzil / Raurkela - 690732",
    ],
    correctOptionIndex: 2, // Q80: C
  },
  // Q81 deleted ('X')
  {
    subjectCode: "general-english",
    questionMl: 'Choose the correct punctuation for the following sentence:\nShe opened the door and exclaimed "What a surprise"',
    options: [
      'She opened the door and exclaimed, "What a surprise!"',
      'She opened the door and exclaimed : "What a surprise."',
      'She opened the door and exclaimed "What a surprise."',
      'She opened the door and exclaimed- "What a surprise!"',
    ],
    correctOptionIndex: 0, // Q82: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Select the sentence that uses the correct form of the verb 'to be' in the past tense.",
    options: [
      "Yesterday, She run to the store to buy some milk.",
      "They has been at the party since 6 PM.",
      "He were playing basketball with his friends when it started raining.",
      "We were all very tired after the long hike yesterday.",
    ],
    correctOptionIndex: 3, // Q83: D
  },
  {
    subjectCode: "general-english",
    questionMl: "Identify the sentence with the correct use of a modal verb.",
    options: [
      "I can went to the store yesterday.",
      "You must to finish your homework before the deadline.",
      "She might can help you with the math problem.",
      "We should bring an umbrella in case of rain.",
    ],
    correctOptionIndex: 3, // Q84: D
  },
  // Q85 deleted ('X')
  {
    subjectCode: "general-english",
    questionMl: "Which of the following words is a synonym for 'abundant'?",
    options: ["Meager", "Plentiful", "Scarce", "Sparse"],
    correctOptionIndex: 1, // Q86: B
  },
  // Q87 deleted ('X')
  {
    subjectCode: "general-english",
    questionMl: "Choose the word that means the opposite of 'harmonious'.",
    options: ["Discordant", "Melodious", "Congrous", "Concordant"],
    correctOptionIndex: 0, // Q88: A
  },
  {
    subjectCode: "general-english",
    questionMl: "Select the word that is most similar in meaning to 'ephemeral'.",
    options: ["Lasting", "Temporary", "Eternal", "Brittle"],
    correctOptionIndex: 1, // Q89: B
  },
  {
    subjectCode: "general-english",
    questionMl: "Find the one word for the expression: Craze for flowers.",
    options: ["Florimania", "Hypermania", "Idolomania", "Kleptomania"],
    correctOptionIndex: 0, // Q90: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "ശരിയായ പദം എഴുതുക:",
    options: ["ഉത്ഘാടനം", "ഉൽഘാടനം", "ഉത്ഖാടനം", "ഉദ്ഘാടനം"],
    correctOptionIndex: 3, // Q91: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "ഭാഗികം - വിപരീതപദം ഏത്?",
    options: ["അഭാഗികം", "സമഗ്രം", "അഭംഗം", "നിർഭാഗികം"],
    correctOptionIndex: 1, // Q92: B
  },
  {
    subjectCode: "regional-language",
    questionMl: "കുടിക്കാൻ ആഗ്രഹിക്കുന്ന ആൾ - ഒറ്റപ്പദം ഏത്?",
    options: ["ജിജ്ഞാസു", "പിപരിഷു", "ബുഭുക്ഷു", "പിപാസു"],
    correctOptionIndex: 3, // Q93: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "നീഹാരം - പര്യായപദം ഏത്?",
    options: ["മഞ്ഞ്", "കാറ്റ്", "ജലം", "അഗ്നി"],
    correctOptionIndex: 0, // Q94: A
  },
  // Q95 deleted ('X')
  {
    subjectCode: "regional-language",
    questionMl: "കലാശക്കൊട്ട് - ശൈലിയുടെ അർത്ഥം എന്ത്?",
    options: ["അവസാനത്തെ പ്രവൃത്തി", "ആദ്യത്തെ പ്രവൃത്തി", "ബഹളം കൂട്ടുക", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 0, // Q96: A
  },
  {
    subjectCode: "regional-language",
    questionMl: "Proceedings - ശരിയായ മലയാള പരിഭാഷ ഏത്?",
    options: ["ആജ്ഞാപത്രം", "ഉത്തരവ്", "ക്രമപ്പെടുത്തൽ", "നടപടിക്രമം"],
    correctOptionIndex: 3, // Q97: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "വാക് + മയം - ചേർത്തെഴുതുക:",
    options: ["വാക്മയം", "വാഗ്മയം", "വാങ്മയം", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 2, // Q98: C
  },
  {
    subjectCode: "regional-language",
    questionMl: "അവൻ - പിരിച്ചെഴുതുക:",
    options: ["അ + വൻ", "അ + ആൻ", "അ + വാൻ", "അ + അൻ"],
    correctOptionIndex: 3, // Q99: D
  },
  {
    subjectCode: "regional-language",
    questionMl: "പൂജകബഹുവചനം ഏത്?",
    options: ["വേലക്കാർ", "മിടുക്കർ", "ജനങ്ങൾ", "ആചാര്യർ"],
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
