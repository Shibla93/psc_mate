import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 40/2025/OL (Provisional Answer Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE = "40/2025/OL — Official PSC 2025 Full PYQ Mock Test (100 Qs)";
const OLD_MOCK_TEST_TITLE = "40/2025/OL — Official PSC 2025 PYQ Mock Test (49 Qs)";

// Extracted visually from official Kerala PSC 40/2025/OL Provisional Answer Key PDF (pages 1–10)
const QUESTIONS = [
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ മാർ കുര്യാക്കോസ് ഏലിയാസ് ചാവറയുടെ പ്രസിദ്ധീകരണമല്ലാത്തത്?\nI. നാലാഗമങ്ങൾ  II. അഭിനവ കേരളം  III. ഇടയനാടകങ്ങൾ  IV. ആദിഭാഷ",
    options: ["I, II എന്നിവ", "II, IV എന്നിവ", "III മാത്രം", "I മാത്രം"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കൊച്ചിയിൽ നടന്ന ഇലക്ട്രിസിറ്റി സമരത്തിനു കാരണക്കാരനായ ദിവാൻ?",
    options: [
      "ശങ്കുണ്ണി മേനോൻ",
      "ടി. ഗോവിന്ദമേനോൻ",
      "ആർ. ഷൺമുഖം ചെട്ടി",
      "ടി. ശങ്കരവാരിയർ",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "\"ഗംഗാ തീരത്തുനിന്നും എല്ലാ നല്ല വസ്തുക്കളും വലിച്ചെടുത്ത് തെംസ് നദിക്കരയിൽ പിഴിഞ്ഞു കളയുന്ന ഒരു സ്പോഞ്ച് പോലെയാണ് നമ്മുടെ വ്യവസ്ഥ പ്രവർത്തിക്കുന്നത്\" - ബ്രിട്ടീഷ് ഭരണകാലത്ത് ഇങ്ങനെ ഒരഭിപ്രായപ്രകടനം നടത്തിയതാര്?",
    options: [
      "വില്യം ബെന്റിക് പ്രഭു",
      "ഇർവിൻ പ്രഭു",
      "ചാൾസ് മെറ്റ്കാഫ്",
      "ജോൺ സള്ളിവൻ",
    ],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഖുദഖിദ്മത്ഗാർ എന്ന സംഘടനയിലൂടെ സ്വാതന്ത്ര്യ സമര ചരിത്രത്തിൽ സുപ്രധാന ഇടം നേടിയ വ്യക്തി?",
    options: [
      "മൗലവി അഹമ്മദുള്ള ഷാ",
      "റാഷ് ബിഹാരി ബോസ്",
      "ഖാൻ അബ്ദുൾ ഗാഫർ ഖാൻ",
      "ഷൗക്കത്ത് അലി",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "2025-ൽ ജനുവരിയിൽ ഇന്ത്യയിൽ നിർമ്മിക്കപ്പെട്ട മൂന്ന് യുദ്ധക്കപ്പലുകൾ ഒരുമിച്ച് കമ്മീഷൻ ചെയ്യപ്പെട്ടു. അവ ഏതെല്ലാം?",
    options: [
      "ഐ.എൻ.എസ്. ഇംഫാൽ, ഐ.എൻ.എസ്. വിക്രമാദിത്യ & ഐ.എൻ.എസ്. ശിവാലിക്",
      "ഐ.എൻ.എസ്. നീലഗിരി, ഐ.എൻ.എസ്. സൂററ്റ് & ഐ.എൻ.എസ്. വാഗ്‌ഷീർ",
      "ഐ.എൻ.എസ്. മൈസൂർ, ഐ.എൻ.എസ്. കൊൽക്കത്ത & ഐ.എൻ.എസ്. വിക്രാന്ത്",
      "ഇവയൊന്നുമല്ല",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "യുദ്ധത്തിന്റെയും പ്രണയത്തിന്റെയും ദൈവമായി മെസപ്പൊട്ടോമിയൻ ജനത ആരാധിച്ചിരുന്നത് ആരെയാണ്?",
    options: ["ക്ലിയോ", "ഇനന്ന", "വീനസ്", "ഡാഗൺ"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ തെറ്റായ ജോഡി കണ്ടെത്തുക.",
    options: [
      "രൂപാർ - പഞ്ചാബ്",
      "അലാംഗീർപൂർ - ഉത്തർപ്രദേശ്",
      "രാഖിഗാർഹി - മധ്യപ്രദേശ്",
      "ധോളവീര - ഗുജറാത്ത്",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "യു.എസ്. ബഹിരാകാശ ഗവേഷണ ഏജൻസിയായ നാസയും ഇന്ത്യയുടെ ISRO-യും സഹകരിച്ചു നടത്തുന്ന ബഹിരാകാശയാത്രയ്ക്ക് തയ്യാറെടുക്കുന്ന ഇന്ത്യൻ വിങ്-കമാൻഡർ ആരാണ്?",
    options: [
      "സുനിത വില്യംസ്",
      "ശുഭാംശു ശുക്ല",
      "പെഗ്ഗി വിറ്റ്സൺ",
      "ഇവരാരുംഅല്ല",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ ഏറ്റവും പുതിയതായി ക്ലാസിക്കൽ പദവിയിലേക്ക് ഉയർത്തപ്പെട്ട ഭാഷ അല്ലാത്തത്?",
    options: ["ഭോജ്പുരി", "മറാത്തി", "ആസാമീസ്", "ബംഗാളി"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഏത് കലാപവുമായി ബന്ധപ്പെട്ടാണ് കമ്പളത്ത് ഗോവിന്ദൻ നായർ പടപ്പാട്ട് രചന നിർവ്വഹിച്ചത്?",
    options: [
      "പഴശ്ശി കലാപം",
      "ആറ്റിങ്ങൽ കലാപം",
      "മലബാർ കലാപം",
      "ഇവയൊന്നുമല്ല",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "പ്രശസ്തമായ കുണ്ടറ വിളംബരം നടന്ന വർഷം?",
    options: [
      "10 ജനുവരി 1890",
      "11 ജനുവരി 1709",
      "9 ജൂൺ 1819",
      "11 ജനുവരി 1809",
    ],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചുവടെ കൊടുത്തിരിക്കുന്ന ചരിത്ര സംഭവങ്ങൾ കാലഗണനാ ക്രമത്തിൽ (ആദ്യം നടന്നത് ആദ്യം) എഴുതുക.",
    options: [
      "ചൗരി ചൗരാ സംഭവം, ലക്നൗ ഉടമ്പടി, അഹമ്മദാബാദ് മിൽ സമരം, സൂററ്റ് പിളർപ്പ്",
      "സൂററ്റ് പിളർപ്പ്, ലക്നൗ കരാർ, അഹമ്മദാബാദ് മിൽ സമരം, ചൗരി ചൗരാ സംഭവം",
      "ലക്നൗ കരാർ, സൂററ്റ് പിളർപ്പ്, ചൗരി ചൗരാ സംഭവം, അഹമ്മദാബാദ് മിൽ സമരം",
      "അഹമ്മദാബാദ് മിൽ സമരം, ചൗരി ചൗരാ സംഭവം, സൂററ്റ് പിളർപ്പ്, ലക്നൗ കരാർ",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ പറയുന്നവയിൽ പശ്ചിമഘട്ട പർവ്വത നിരകളെ സംബന്ധിച്ച് ശരിയല്ലാത്തതേത്?\nI. തെക്ക് കന്യാകുമാരി മുതൽ വടക്ക് ഗുജറാത്ത് വരെ 1600 km നീളത്തിൽ കാണപ്പെടുന്നു.\nII. വടക്കുനിന്ന് തെക്കോട്ട് എന്ന ക്രമത്തിൽ ഈ പർവ്വതനിരയുടെ ഉയരം കുറഞ്ഞു വരുന്നു.\nIII. മഹാരാഷ്ട്രയിൽ പശ്ചിമഘട്ട മലനിരകളെ സഹ്യാദ്രി എന്ന് വിളിക്കുന്നു.",
    options: ["I & III", "III മാത്രം", "II, III", "II മാത്രം"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ദീർഘകാലമായി നടക്കുന്ന അപരദന പ്രക്രിയയിലൂടെ തേയ്മാനം സംഭവിച്ച് രൂപംകൊള്ളുന്ന അവശിഷ്ട പർവ്വതത്തിന് ഉദാഹരണമാണ്",
    options: ["ഹിമാലയം", "ആരവല്ലി", "പശ്ചിമഘട്ടം", "പൂർവ്വഘട്ടം"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ പറയുന്നവയിൽ പൂർവ്വഘട്ടത്തെ മുറിച്ചൊഴുകുന്ന ഉപദ്വീപിയ നദികൾ ഏതെല്ലാം?\nI. നർമ്മദ  II. മഹാനദി  III. കൃഷ്ണ  IV. താപ്തി",
    options: ["I & IV", "I & II", "II & III", "III & IV"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "1946 ഡിസംബർ 6ന് ഭരണഘടനാ നിർമ്മാണ സമിതി രൂപീകരിക്കപ്പെട്ടത്, ഏതു കമ്മീഷന്റെ നിർദ്ദേശ പ്രകാരമായിരുന്നു?",
    options: [
      "മൊണ്ടാഗു ചെംസ്ഫോർഡ്",
      "ക്യാബിനറ്റ് മിഷൻ",
      "മിന്റോ മോർലി",
      "സൈമൺ കമ്മീഷൻ",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഇരുപതാം നൂറ്റാണ്ടിന്റെ തുടക്കത്തിൽ, ഇന്ത്യയിൽ ആദ്യമായി സമൂഹ ശാസ്ത്ര പഠന വകുപ്പ് ആരംഭിച്ച സർവ്വകലാശാല",
    options: [
      "ബോംബെ സർവ്വകലാശാല",
      "കേരള സർവ്വകലാശാല",
      "കൽക്കത്ത സർവ്വകലാശാല",
      "മദ്രാസ് സർവ്വകലാശാല",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "ഇന്ത്യയുടെ 76-മത് റിപ്പബ്ലിക് ദിനാഘോഷ ചടങ്ങിൽ മുഖ്യാതിഥിയായി പങ്കെടുത്ത രാഷ്ട്രതലവൻ",
    options: [
      "റിഷി സുനാക് (ബ്രിട്ടൻ)",
      "ജേർ ബോൽസനാരോ (ബ്രസീൽ)",
      "സിറിൽ രാമഫോസ (ദക്ഷിണാഫ്രിക്ക)",
      "പ്രബാവോ സുബിയാന്തോ (ഇന്തോനേഷ്യ)",
    ],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "ഇന്ത്യൻ ബഹിരാകാശ ഗവേഷണ സ്ഥാപനമായ ISROയുടെ രണ്ടാമത്തെ ബഹിരാകാശ തുറമുഖം എവിടെ സ്ഥിതി ചെയ്യുന്നു?",
    options: ["കുലശേഖരപട്ടണം", "ഉത്ക്കൽ", "കട്ടക്ക്", "കാക്കിനഡ"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ തന്നിരിക്കുന്ന ഇന്ധനങ്ങളിൽ കലോറികമൂല്യത്തിന്റെ അടിസ്ഥാനത്തിൽ ഏറ്റവും മികച്ച ഇന്ധനമായി കണക്കാക്കാവുന്നത് ഏതാണ്?",
    options: ["ഹൈഡ്രജൻ", "സി എൻ ജി", "എൽ പി ജി", "മീതെയ്ൻ"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കാഴ്ചയ്ക്ക് ബുദ്ധിമുട്ടുള്ള ഒരാൾക്ക് നേത്ര വിദഗ്ധൻ കണ്ണട വാങ്ങാനായി കൊടുത്ത കുറിപ്പിൽ ഒരു ലെൻസിന്റെ പവർ -2D എന്ന് രേഖപ്പെടുത്തിയിരിക്കുന്നു എങ്കിൽ താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏതെല്ലാം?\n(i) അയാളുടെ ഒരു കണ്ണിന് ഹ്രസ്വ ദൃഷ്ടിയുണ്ട്\n(ii) ന്യൂനത പരിഹരിക്കാൻ ഒരു കോൺകേവ് ലെൻസാണ് ഉപയോഗിക്കേണ്ടത്\n(iii) ലെൻസിന്റെ ഫോക്കസ് ദൂരം -0.5 cm ആണ്",
    options: [
      "Only (i) & (iii)",
      "Only (i) & (ii)",
      "Only (ii)",
      "മുകളിലുള്ളവയെല്ലാം",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഫേസ് കറണ്ടും ന്യൂട്രൽ കറണ്ടും തമ്മിലുള്ള വ്യത്യാസത്തിലൂടെ കറണ്ട് ലീക്ക് തിരിച്ചറിഞ്ഞ് സർക്കീട്ട് വിച്ഛേദിക്കുന്ന സംവിധാനം ഏതാണ്?",
    options: ["ഫ്യൂസ്", "MCB", "ELCB", "RCCB"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "വായുവിൽ 50 kgwt ഭാരമുള്ള ഒരു വസ്തു മുഴുവനായും ജലത്തിൽ മുങ്ങിയിരിക്കുമ്പോഴുള്ള ഭാരം 30 kgwt ആണ്. എങ്കിൽ താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ തെറ്റായത് ഏത്?\n(i) വസ്തുവിനുണ്ടാകുന്ന ഭാരനഷ്ടം 20 kgwt ആണ്.\n(ii) ആദേശം ചെയ്ത ജലത്തിന്റെ ഭാരമാണ് 20 kgwt.\n(iii) വസ്തുവിന് അനുഭവപ്പെടുന്ന പ്ലവക്ഷമ ബലമാണ് 20 kgwt.",
    options: [
      "Only (i) & (iii)",
      "Only (ii)",
      "Only (i) & (ii)",
      "ഇവയൊന്നുമല്ല",
    ],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "നിശ്ചലാവസ്ഥയിൽ നിന്നും പുറപ്പെടുന്ന ഒരു വസ്തുവിന്റെ പ്രവേഗം 4 s കൊണ്ട് 40 m/sഉം 8 s കൊണ്ട് 60 m/sഉം ആയി. ഈ സമയ ഇടവേളയിൽ വസ്തുവിനുണ്ടായ സ്ഥാനാന്തരമെത്ര?",
    options: ["5 m", "160 m", "200 m", "40 m"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഒരു കാറും അതിന്റെ ഇരട്ടി മാസ്സുള്ള ഒരു ലോറിയും ഒരേ ഗതികോർജ്ജത്തിൽ നേർദിശയിൽ പോകുന്നു. താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത് ഏത്?",
    options: [
      "ലോറിക്ക് കാറിനേക്കാൾ വേഗത കൂടുതലായിരിക്കും",
      "കാറിനും ലോറിക്കും ഒരേ വേഗതയായിരിക്കും",
      "ലോറിക്ക് കാറിനേക്കാൾ മൊമെന്റം കൂടുതലായിരിക്കും",
      "കാറിനും ലോറിക്കും ഒരേ മൊമെന്റം ആയിരിക്കും",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "നീളത്തിന്റെ യൂണിറ്റുകളെ വലുതിൽ നിന്ന് ചെറുത് വരുന്ന രീതിയിൽ ശരിയായി ക്രമീകരിച്ചിരിക്കുന്നത് ഏത്?",
    options: [
      "പർസക്, ആസ്ട്രോണമിക്കൽ യൂണിറ്റ്, പ്രകാശവർഷം, കിലോമീറ്റർ",
      "പ്രകാശവർഷം, പർസക്, ആസ്ട്രോണമിക്കൽ യൂണിറ്റ്, കിലോമീറ്റർ",
      "പർസക്, പ്രകാശവർഷം, ആസ്ട്രോണമിക്കൽ യൂണിറ്റ്, കിലോമീറ്റർ",
      "പ്രകാശവർഷം, ആസ്ട്രോണമിക്കൽ യൂണിറ്റ്, പർസക്, കിലോമീറ്റർ",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "2025 ജനുവരി 29ന് ISRO NVS-02 എന്ന ഉപഗ്രഹം ശ്രീഹരിക്കോട്ടയിൽ നിന്ന് വിക്ഷേപിച്ചു. ഈ ഉപഗ്രഹത്തെ കുറിച്ച് താഴെ പറയുന്ന പ്രസ്താവനകളിൽ തെറ്റായത് ഏത്?\n(i) ഇത് ISROയുടെ ശ്രീഹരിക്കോട്ടയിൽ നിന്നുള്ള നൂറാമത്തെ ദൗത്യമാണ്.\n(ii) GSLV-F12 എന്ന റോക്കറ്റ് ആണ് NVS-02 ഉപഗ്രഹത്തെ വഹിച്ചു കൊണ്ടുപോയത്.\n(iii) ഭൗമ, വ്യോമ, സമുദ്ര നാവിഗേഷൻ, മൊബൈൽ ഉപകരണങ്ങളിലെ ലോകേഷൻ അധിഷ്ഠിത സേവനങ്ങൾ എന്നിവ ഉപഗ്രഹത്തിന്റെ പ്രധാനപ്പെട്ട ആപ്ലിക്കേഷനുകളാണ്.",
    options: ["Only (i)", "Only (ii)", "Only (i) & (ii)", "ഇവയൊന്നുമല്ല"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "2024 ഭൗതിക ശാസ്ത്രത്തിനുള്ള നൊബേൽ ജോൺ ഹോപ്ഫീൽഡ്, ജെഫ്രി ഹിന്റൺ എന്നിവർക്ക് ലഭിച്ചത് എന്ത് കണ്ടുപിടിത്തത്തിനാണ്?",
    options: [
      "നിർമ്മിത ന്യൂറൽ ശൃംഖല അടിസ്ഥാനമാക്കിയുള്ള മെഷീൻ ലേർണിംഗ്",
      "നിർമ്മിതബുദ്ധി ഉപയോഗിച്ച് പ്രോട്ടീൻ 3D ഘടന കണ്ടുപിടിച്ചതിന്",
      "ഇലക്ട്രോൺ ഡയനാമിക്സ് പഠനവുമായി ബന്ധപ്പെട്ട സംഭാവനക്ക്",
      "ക്വാണ്ടം ഡോട്ടുകളുടെ കണ്ടെത്തലും സമന്വയവും",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഒരു ആറ്റത്തിലെ ന്യൂക്ലിയോണുകളുടെ ആകെ എണ്ണമാണ് ______.",
    options: [
      "അറ്റോമിക സംഖ്യ",
      "മാസ് സംഖ്യ",
      "അറ്റോമിക ഭാരം",
      "ന്യൂട്രോണുകളുടെ എണ്ണം",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "¹⁴₆C ലെ പ്രോട്ടോണുകൾ, ന്യൂട്രോണുകൾ, ഇലക്ട്രോണുകൾ എന്നിവയുടെ എണ്ണം യഥാക്രമം:",
    options: ["6, 8, 6", "6, 6, 8", "6, 14, 6", "6, 6, 14"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "അലുമിനിയത്തിന്റെ മുഖ്യ അയിര് ഏത്?",
    options: ["ഹേമറ്റൈറ്റ്", "സിഡറൈറ്റ്", "ബോക്സൈറ്റ്", "മാലക്കൈറ്റ്"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ തന്നിരിക്കുന്നതിൽ ഏതിലാണ് എഥനോയിക് ആസിഡ് അടങ്ങിയിട്ടുള്ളത്?",
    options: ["സോപ്പ്", "വൈൻ", "തൈര്", "വിനാഗിരി"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ആരാണ് ഓക്സിജൻ ഗ്യാസ് കണ്ടുപിടിച്ചത്?",
    options: [
      "ജോസഫ് പ്രീസ്റ്റ്ലി",
      "ജോൺ ഡാൾട്ടൻ",
      "ആന്റണി ലവോസിയർ",
      "ജെ.ജെ. തോംസൺ",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഒരു ഇലക്ട്രോഡിന്റെ (അർധ സെല്ലിന്റെ) പൊട്ടൻഷ്യൽ മൂല്യം കണ്ടുപിടിക്കാൻ ഉപയോഗിക്കുന്ന പ്രമാണ ഹൈഡ്രജൻ ഇലക്ട്രോഡിന്റെ പൊട്ടൻഷ്യൽ ഏതൊരു താപനിലയിലും ______ ആയി നിശ്ചയിച്ചിരിക്കുന്നു.",
    options: ["1 വോൾട്ട്", "0 വോൾട്ട്", "2 വോൾട്ട്", "4 വോൾട്ട്"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കാർബൺ ആറ്റങ്ങൾക്കിടയിൽ ദ്വിബന്ധനം ഉള്ള കാർബണിക സംയുക്തത്തിന് ഒരു ഉദാഹരണം:",
    options: ["C₂H₆", "C₂H₂", "C₂H₄", "C₂H₅OH"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "\"ഒരു സ്ഥിര താപനിലയിൽ, ഒരു വാതകത്തിന് ഒരു ലായകത്തിലുള്ള ലേയത്വം, വാതകത്തിന്റെ ഭാഗിക മർദ്ദത്തിന് നേർ അനുപാതത്തിലായിരിക്കും\" എന്ന് പ്രസ്താവിക്കുന്ന നിയമം ഏത്?",
    options: ["ഹെൻറി നിയമം", "റൗൾ നിയമം", "ചാൾസ് നിയമം", "ബോയിൽ നിയമം"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ തന്നിരിക്കുന്ന ഘടകങ്ങളിൽ ഏതാണ് ഒരു രാസപ്രവർത്തനത്തിന്റെ നിരക്കിനെ സ്വാധീനിക്കാത്തത്?",
    options: ["അഭികാരകങ്ങളുടെ ഗാഢത", "താപനില", "ഉൽപ്രേരകം", "നിറം"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "മനുഷ്യ കർണ്ണത്തിലെ കോർട്ടിയുടെ അവയവത്തിൽ കാണപ്പെടുന്ന രോമകോശങ്ങളുടെ മുകളിലെ സ്തരത്തിന്റെ പേരെന്ത്?",
    options: [
      "ബാസിലാർ സ്തരം",
      "റീസ്നർ സ്തരം",
      "ടെക്ടോറിയൽ സ്തരം",
      "ലാബറിന്ത്",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ഹ്യൂമൻ ബ്ലാസ്റ്റോസിസ്റ്റിലെ പുറം പാളിയുടെ പേര്:",
    options: [
      "പോഷകാരകം",
      "ആന്തര കോശ സമൂഹം",
      "ഭ്രൂണഖണ്ഡം",
      "കലാന്തര കോശങ്ങൾ",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "തുറന്ന രക്ത പര്യയന വ്യവസ്ഥ കാണപ്പെടുന്ന ജീവികൾ ഏതൊക്കെ?",
    options: [
      "മണ്ണിര, കളയട്ട",
      "ഒബീലിയ, കടൽ പൂവ്",
      "കൊക്കപ്പുഴു, വുക്കറേറിയ",
      "ചെമ്മീൻ, തേനീച്ച",
    ],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "കവിൾ ഭാഗത്ത് കാണപ്പെടുന്ന ഉമിനീർ ഗ്രന്ഥിയുടെ ഭാഗത്തിന്റെ പേര്:",
    options: [
      "കർണ്ണ പാർശ്വഗ്രന്ഥികൾ",
      "ഉപഹനാസ്ഥി ഗ്രന്ഥികൾ",
      "ഉപജിഹ്വ ഗ്രന്ഥികൾ",
      "ഇവയിൽ ഒന്നുമല്ല",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "ജീനിന്റെ ബഹുമുഖത്വം എന്ന സ്വഭാവത്തിന് ഉദാഹരണം:",
    options: [
      "ഹീമോഫീലിയ",
      "തലസീമിയ",
      "അരിവാൾ രോഗം",
      "ഫീനൈൽ കീറ്റോൺ യൂറിയ",
    ],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ചില ലൈംഗിക പകർച്ച വ്യാധികളുടെ പ്രത്യേകത:\n(i) ജനിറ്റൽ ഹെർപ്പിസ് - പൂർണ്ണമായി ഭേദമാക്കാൻ കഴിയും\n(ii) പറങ്കിപ്പുണ്ണ് - പൂർണ്ണമായി ഭേദമാക്കാൻ കഴിയും\n(iii) ഹെപ്പറ്റൈറ്റിസ് B - പൂർണ്ണമായി ഭേദമാക്കാൻ കഴിയില്ല\n(iv) ഗോണേറിയ - പൂർണ്ണമായി ഭേദമാക്കാൻ കഴിയില്ല",
    options: [
      "(ii), (iii) - ശരി; (i), (iv) - തെറ്റ്",
      "(ii), (iv) - ശരി; (i), (iii) - തെറ്റ്",
      "(i), (ii), (iii) - ശരി; (iv) - തെറ്റ്",
      "(ii), (iii), (iv) - ശരി; (i) - തെറ്റ്",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "current-affairs",
    questionMl:
      "WWF-ന്റെ ലിവിംഗ് പ്ലാനറ്റ് റിപ്പോർട്ട് അനുസരിച്ച് കഴിഞ്ഞ അമ്പത് വർഷത്തിനിടയിൽ ലോക വ്യാപകമായി വന്യജീവികളുടെ ജനസംഖ്യ എത്ര ശതമാനം വരെ കുറഞ്ഞിട്ടുണ്ട്?",
    options: ["81 ശതമാനം", "73 ശതമാനം", "44 ശതമാനം", "40 ശതമാനം"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "അസ്റ്റാക്സിൻ എന്ന പ്രോട്ടീൻ ഹോർമോണിന് മനുഷ്യ ശരീരത്തിൽ ഉള്ള ധർമ്മം എന്ത്?",
    options: [
      "രക്ത സമ്മർദ്ദം നിയന്ത്രിക്കുക",
      "കരളിൽ നിന്ന് ഗ്ലൂക്കോസ് റിലീസ് പ്രോത്സാഹിപ്പിക്കുക",
      "അസ്ഥികളിൽ കാത്സ്യം ആഗിരണം വർദ്ധിപ്പിക്കുക",
      "ചുവന്ന രക്ത കോശങ്ങളുടെ ഉത്പാദനം കൂട്ടുക",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ഏറ്റവും ചെറിയ അഭാജ്യ സംഖ്യ:",
    options: ["0", "1", "2", "3"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "[(1/2)⁻¹ + (2/3)² − (3/4)⁰]⁻² = ______",
    options: ["81/16", "16/81", "169/81", "81/169"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "(7.83 × 7.83 − 1.17 × 1.17) / 6.66 ന്റെ വില:",
    options: ["9", "6", "8", "7"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "a, a+d, a+2d, ..., a+30d എന്ന സമാന്തരശ്രേണിയുടെ ശരാശരി:",
    options: ["a + 16d", "a + 15d", "a + 14d", "a + 13d"],
    correctOptionIndex: 1,
  },
  // Pages 11–21 (Q50–Q100)
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "x/3 = y/4 = z/7 ആണെങ്കിൽ (x + y + z) : z =",
    options: ["1:7", "7:1", "1:2", "2:1"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "ഒരു ചതുരത്തിന്റെ നീളവും വീതിയും 4 : 3 എന്ന അംശബന്ധത്തിലാണ്. അതിന്റെ വികർണ്ണത്തിന്റെ നീളം 25 cm ആണെങ്കിൽ ചുറ്റളവ് എത്ര?",
    options: ["56 cm", "65 cm", "70 cm", "75 cm"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏത്?",
    options: [
      "0.09 > 7/8",
      "6% < 0.09",
      "8.0 × 10⁻³ > 8/100",
      "0.09 > 66 × 10⁻²",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "'A'-യുടെ വരുമാനം 'B'-യുടെ വരുമാനത്തേക്കാൾ 60% കൂടുതലാണെങ്കിൽ, 'B'-യുടെ വരുമാനം 'A'-യുടെ വരുമാനത്തേക്കാൾ എത്ര ശതമാനം കുറവായിരിക്കും?",
    options: ["37%", "37.15%", "37.25%", "37.5%"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "തുടക്കത്തിൽ 70 km/hr വേഗതയിൽ സഞ്ചരിക്കുന്ന ഒരു കാർ ഓരോ 2 മണിക്കൂറിലും വേഗത 10 km/hr വർദ്ധിപ്പിക്കുന്നുവെങ്കിൽ, കാർ 345 km സഞ്ചരിക്കാൻ എടുക്കുന്ന സമയം:",
    options: ["2¼ മണിക്കൂർ", "4½ മണിക്കൂർ", "4 മണിക്കൂർ 5 മിനിട്ട്", "3 മണിക്കൂർ"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "'a'-യുടെയും 'b'-യുടെയും ഉ.സാ.ഘ.യും ല.സാ.ഗു.വും യഥാക്രമം 'x'-ഉം 'y'-ഉം ആണ്. കൂടാതെ a + b = x + y ആണെങ്കിൽ x² + y² = ______.",
    options: ["a² − b²", "2a² + b²", "a² + b²", "a² + 2b²"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl: "ab²m = (2ab + 5b)² − (2ab − 5b)² ആണെങ്കിൽ m-ന്റെ വില:",
    options: ["100", "−100", "−40", "40"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "ഒരു കരാറുകാരന് ഒരു നിശ്ചിത ജോലി നിശ്ചിത എണ്ണം തൊഴിലാളികളെ ഉപയോഗിച്ച് 9 ദിവസം കൊണ്ട് തീർക്കാൻ കഴിയും. എന്നാൽ 6 തൊഴിലാളികൾ ആദ്യ ദിവസം വന്നില്ല. ബാക്കിയുള്ള തൊഴിലാളികൾക്ക് ആ ജോലി 15 ദിവസത്തിൽ പൂർത്തിയാക്കാൻ കഴിയുമെങ്കിൽ, യഥാർത്ഥത്തിൽ എത്ര തൊഴിലാളികളാണ് ജോലി ചെയ്യേണ്ടിയിരുന്നത്?",
    options: ["15", "12", "18", "24"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "അനിൽ ജഷാദിൽ നിന്നും രണ്ട് വർഷത്തേക്ക് 6% സാധാരണ പലിശയ്ക്ക് 12000 രൂപ കടം വാങ്ങി. ഈ തുക 6% വാർഷിക കൂട്ടു പലിശയ്ക്ക് കടം വാങ്ങിയിരുന്നെങ്കിൽ, പലിശയിനത്തിൽ എത്ര അധിക തുക നൽകേണ്ടി വരും?",
    options: ["432 രൂപ", "43.20 രൂപ", "144 രൂപ", "14.40 രൂപ"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "7 cm ആരമുള്ള ഒരു ഇരുമ്പ് ഗോളം ഉരുക്കി 0.2 cm വ്യാസമുള്ള ഒരു കമ്പിയാക്കി മാറ്റുന്നു. കമ്പിയുടെ നീളം കണ്ടെത്തുക.",
    options: ["457.33 മീറ്റർ", "475.33 മീറ്റർ", "547.33 മീറ്റർ", "745.33 മീറ്റർ"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "arithmetic-mental-ability",
    questionMl:
      "33 മീറ്റർ തുണി വിൽക്കുന്നതിലൂടെ ഒരു വസ്ത്രവ്യാപാരിക്ക്, 3 മീറ്റർ തുണിയുടെ വിൽപന വിലയ്ക്ക് തുല്യമായ തുക നഷ്ടം വരുന്നു. അയാളുടെ ലാഭ/നഷ്ട ശതമാനം:",
    options: ["8⅓% ലാഭം", "8⅓% നഷ്ടം", "7% ലാഭം", "7% നഷ്ടം"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "പഠനപ്രവർത്തനങ്ങൾ ഏറ്റെടുക്കുമ്പോൾ ചുവടെ കൊടുത്തിരിക്കുന്ന തെറ്റുകൾ വരുത്തുന്നതിന് കാരണം എന്ത്?\n1. തെറ്റിച്ചു വായിക്കുക.\n2. വാക്കുകളിലെ അക്ഷരങ്ങൾ മാത്രം വായിക്കുക.\n3. കണ്ണാടിയിൽ കാണുന്നതുപോലെ എഴുതുക.\n4. M ഉം W തമ്മിലും W ഉം Mഉം തമ്മിലും എഴുതുമ്പോൾ തിരിഞ്ഞു പോകുക.",
    options: [
      "ഡിസ്കാൽകുലിയയും അനോറക്സിയയും",
      "ഡിസ്ഗ്രാഫിയയും ഡിസ്‌ലക്സിയയും",
      "ഡിസ്ഗ്രാഫിയയും അനോറക്സിയയും",
      "മുകളിൽ പറഞ്ഞവയൊന്നും അല്ല",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ ഏതെല്ലാമാണ് ഓട്ടിസം ബാധിച്ച കുട്ടികളുടെ പൊതുസ്വഭാവ സവിശേഷതകൾ?\nI. ഒരിടത്തും അടങ്ങിയിരിക്കാത്ത പ്രകൃതം.\nII. കളിപ്പാട്ടങ്ങളും മറ്റു വസ്തുക്കളും നിരനിരയായി വയ്ക്കുക.\nIII. ആശ്ലേഷണവും ലാളന തുടങ്ങിയ ശാരീരിക സ്പർശങ്ങൾ ഇഷ്ടപ്പെടാതിരിക്കുക.\nIV. കൈകളും ശരീരഭാഗങ്ങളും പ്രത്യേക രീതിയിൽ ചലിപ്പിക്കുക.",
    options: ["I, II, III, IV & V", "I, II & IV", "I, III & IV", "II, III & IV"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ആമോദിൻ ഏഴാം ക്ലാസിലെ സാമൂഹ്യശാസ്ത്ര പഠനവുമായി ബന്ധപ്പെട്ട് മാപ്പ് തയ്യാറാക്കുന്നതിനും മോഡലുകൾ നിർമ്മിക്കുന്നതിനും അതിസമർത്ഥനാണ്. ഏത് ബുദ്ധിയിൽ ആണ് അവൻ മികവ് പുലർത്തുന്നത്?",
    options: [
      "വ്യക്തിയാന്തര ബുദ്ധി",
      "ശാരീരിക ചലനപരമായ ബുദ്ധി",
      "ദൃശ്യസ്ഥലപരമായ ബുദ്ധി",
      "പ്രകൃതിപരമായ ബുദ്ധി",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്നവയിൽ ഗിൽഫോർഡ് മുന്നോട്ടുവെച്ച ബുദ്ധിയുമായി ബന്ധപ്പെട്ട സിദ്ധാന്തം ഏത്?",
    options: [
      "ത്രിമുഖ സിദ്ധാന്തം",
      "ബഹുഘടക സിദ്ധാന്തം",
      "ദ്വി ഘടക സിദ്ധാന്തം",
      "ട്രയാർക്കിക് സിദ്ധാന്തം",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ പട്ടിക ഏത്?",
    options: [
      "ശാരീരിക ചാലക വികാസം - ഹാവി ഗസ്റ്റ്; വികസന പ്രവൃത്തി - ഹാർ ലോക്ക്; മാനവ വികസന തത്വശാസ്ത്രജ്ഞൻ - ഏണസ്റ്റ് ആർ ഹിൽ ഗാർഡ്; വിഭജിതബോധന തത്വം - ആർനോൾഡ് ഗസേൽ",
      "ശാരീരിക ചാലക വികാസം - ഏണസ്റ്റ് ആർ ഹിൽ ഗാർഡ്; വികസന പ്രവൃത്തി - ഹാവിഗസ്റ്റ്; മാനവ വികസന തത്വശാസ്ത്രജ്ഞൻ - ആർനോൾഡ് ഗസേൽ; വിഭജിതബോധന തത്വം - ഹാർലോക്ക്",
      "ശാരീരിക ചാലക വികാസം - ഹാർലോക്ക്; വികസന പ്രവൃത്തി - ഹാവി ഗസ്റ്റ്; മാനവ വികസന തത്വശാസ്ത്രജ്ഞൻ - ആർനോൾഡ് ഗസേൽ; വിഭജിതബോധന തത്വം - ഏണസ്റ്റ് ആർ ഹിൽ ഗാർഡ്",
      "ശാരീരിക ചാലക വികാസം - ഏണസ്റ്റ് ആർ ഹിൽ ഗാർഡ്; വികസന പ്രവൃത്തി - ഹാവിഗസ്റ്റ്; മാനവ വികസന തത്വശാസ്ത്രജ്ഞൻ - ആർനോൾഡ് ഗസേൽ; വിഭജിതബോധന തത്വം - ഹാർലോക്ക്",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ പറയുന്ന ടെസ്റ്റുകൾ എന്ത് കണ്ടെത്തുന്നതിനാണ്?\n1. മിനസോട്ട മെക്കാനിക്കൽ കോംപ്രിഹെൻഷൻ ടെസ്റ്റ്\n2. മിനസോട്ട മെക്കാനിക്കൽ അസംബ്ലി\n3. ഒ കോണർ ഫിംഗർ ഡെക്സ്റ്ററിറ്റി\n4. കോക്സ് ഓർലിസ് പ്രഗ്നോസ്റ്റിക് ടെസ്റ്റ്",
    options: [
      "അഭിക്ഷമത",
      "അഭിഭാവം",
      "അഭിക്ഷമതയും അഭിഭാവവും",
      "മുകളിൽ പറഞ്ഞവയൊന്നുമല്ല",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "അഭിപ്രേരണയെ നിർണ്ണയിക്കുന്നത്?",
    options: ["പരാജയ ഭീതി", "മത്സരം", "അഭിരുചി", "മുകളിൽ പറഞ്ഞവയെല്ലാം"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "പെൺകുട്ടികളുടെ വിദ്യാഭ്യാസവും ഭാവിയിലുള്ള സാമ്പത്തിക സുരക്ഷയും ഉറപ്പാക്കുന്ന സർക്കാർ പദ്ധതി:",
    options: [
      "സംയോജന ശിശു സംരക്ഷണ പദ്ധതി",
      "സുകന്യ സമൃദ്ധി യോജന",
      "ബേട്ടി ബച്ചാവോ ബേട്ടി പഠാവോ",
      "മുകളിൽ പറഞ്ഞവയൊന്നും അല്ല",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെപ്പറയുന്ന പാരമ്പര്യ നിയമങ്ങൾ ആവിഷ്കരിച്ച ശാസ്ത്രജ്ഞൻ ആര്?\n1. സമാനമായത് സമാനമായവരെ ജനിപ്പിക്കുന്നു എന്ന ആശയം\n2. വിചലന നിയമം\n3. പ്രത്യാവർത്തന നിയമം",
    options: ["വുഡ് വർത്ത്", "ഷീസിംഗർ", "എച്ച്.എച്ച്. ഗൊദാർദ്", "മെൻഡൽ"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെക്കൊടുത്തിരിക്കുന്നവയിൽ ക്രഷ്മറുടെ വ്യക്തിത്വത്തിന്റെ വർഗ്ഗീകരണത്തിൽ ഉൾപ്പെടാത്തവ ഏതെല്ലാം?\n1. പിക്നിക്  2. എക്ടോമോർഫിക്  3. അസ്തനിക്  4. എൻഡോ മോർഫിക്",
    options: ["രണ്ടും മൂന്നും", "ഒന്നും രണ്ടും", "ഒന്നും മൂന്നും", "രണ്ടും നാലും"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ സഹവർത്തിത പഠനവുമായി ബന്ധപ്പെട്ടവ ഏതെല്ലാം?\n1. അധ്യാപകരും കുട്ടികളും തമ്മിൽ അറിവും അധികാരവും പങ്കുവയ്ക്കും.\n2. ഒരു സംഘം പഠിതാക്കൾ ഒരുമിച്ച് ഒരു ലക്ഷ്യത്തിനായി പ്രവർത്തിക്കുന്നു.\n3. പഠന ലക്ഷ്യവും ചുമതലയും അധ്യാപകർ നിശ്ചയിക്കും.\n4. പഠന ലക്ഷ്യം ചുമതല ഇവ നിശ്ചയിക്കുന്നതിന് പഠിതാക്കൾക്ക് കൂടി അവസരം.\n5. അധ്യാപകൻ ഒരു സഹായി എന്ന നിലയിൽ മാത്രം പ്രവർത്തിക്കുന്നു.",
    options: ["2, 3 & 5", "1, 3, 4 & 5", "1, 2, 4 & 5", "1, 2, 3, 4 & 5"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കുട്ടികൾ പാവക്കുട്ടികൾക്ക് ആഹാരം നൽകുന്നത് കണ്ടിട്ടില്ലേ? പിയാഷെയുടെ അഭിപ്രായത്തിൽ ഏത് വികാസ ഘട്ടത്തിന്റെ സവിശേഷതയാണ് സചേതനചിന്ത?",
    options: [
      "ഇന്ദ്രിയ ചാലകഘട്ടം",
      "പ്രാഗ് മനോവ്യാപാരഘട്ടം",
      "മൂർത്ത മനോവ്യാപാരഘട്ടം",
      "ഔപചാരിക മനോവ്യാപാര ഘട്ടം",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "സ്ത്രീ സംരക്ഷണ നിയമങ്ങൾ:\nI. ആർട്ടിക്കിൾ 15(3)  II. ആർട്ടിക്കിൾ 51(a)  III. ആർട്ടിക്കിൾ 14  IV. ആർട്ടിക്കിൾ 39(e) & (f)  V. ആർട്ടിക്കിൾ 24",
    options: ["I, II, III, IV & V", "I, II & III", "I, III & IV", "III, IV & V"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "ഗാന്ധിജിയുടെ സത്യസന്ധത ആൽപോർട്ടിന്റെ ട്രയിറ്റ് തിയറിയിൽ ഏത് സവിശേഷതകളിൽ ഉൾപ്പെടുന്നു?",
    options: [
      "കേന്ദ്ര സവിശേഷതകൾ",
      "ദ്വിതീയ സവിശേഷതകൾ",
      "മുഖ്യ സവിശേഷതകൾ",
      "ബാഹ്യ സവിശേഷതകൾ",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "വികലാംഗ ആക്ട് നടപ്പിലാക്കുന്നതിനുള്ള കേന്ദ്ര കോർഡിനേഷൻ കമ്മിറ്റിയുടെ അധ്യക്ഷൻ ആര്?",
    options: [
      "കേന്ദ്ര വിദ്യാഭ്യാസ വകുപ്പിന്റെ പ്രിൻസിപ്പൽ സെക്രട്ടറി",
      "കേന്ദ്ര സാമൂഹിക ക്ഷേമ വകുപ്പ് പ്രിൻസിപ്പൽ സെക്രട്ടറി",
      "കേന്ദ്ര സാമൂഹിക ക്ഷേമ വകുപ്പ് ചുമതലയുള്ള മന്ത്രി",
      "കേന്ദ്ര സാമൂഹിക ക്ഷേമ വകുപ്പ് ചുമതലയുള്ള സഹമന്ത്രി",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "താഴെക്കൊടുത്തിരിക്കുന്നവയിൽ ഏതെല്ലാം സ്ഥാപനങ്ങളാണ് 1986 ലെ ദേശീയ വിദ്യാഭ്യാസ നയത്തിന്റെ ഭാഗമായി നിലവിൽ വന്നത്?\n1. ബ്ലോക്ക് റിസോഴ്സ് സെന്റർ  2. കേന്ദ്രീയ വിദ്യാലയങ്ങൾ  3. നവോദയ വിദ്യാലയങ്ങൾ  4. ജില്ലാവിദ്യാഭ്യാസ പരിശീലന സ്ഥാപനങ്ങൾ  5. ക്ലസ്റ്റർ റിസോഴ്സ് സെന്റർ",
    options: ["1, 2, 3", "1, 2 & 4", "1, 2, 4 & 5", "3 & 4"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "'Learning without burden' എന്നറിയപ്പെടുന്നത് ഏത്?",
    options: [
      "1986ലെ ദേശീയ വിദ്യാഭ്യാസ നയം 'ബോർഡ്തരിക്കേഷൻ കമ്മിറ്റി റിപ്പോർട്ട്'",
      "2020ലെ ദേശീയ വിദ്യാഭ്യാസ നയം",
      "കോത്താരി കമ്മീഷൻ റിപ്പോർട്ട്",
      "യശ്പാൽ കമ്മീഷൻ റിപ്പോർട്ട്",
    ],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "1948 ഏപ്രിൽ 7ന് നിലവിൽ വന്ന ഏജൻസി ഏത്?",
    options: ["WHO", "UNESCO", "UNICEF", "BSS"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-knowledge",
    questionMl:
      "കേരള പാഠ്യപദ്ധതി സമീപനരേഖയിൽ ഉൾപ്പെടാത്തവ ഏവ?\n1. അധ്യാപക കേന്ദ്രീകൃതം  2. ശിശുകേന്ദ്രീകൃതം  3. ഉല്പന്നകേന്ദ്രീകൃതം  4. ചാക്രികം  5. രേഖീയം  6. പ്രക്രിയാധിഷ്ഠിതം",
    options: ["1, 2, 3, 4, 5 & 6", "1, 3 & 5", "2, 4, 3 & 6", "2, 4 & 6"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-knowledge",
    questionMl: "താഴെ പറയുന്നവയിൽ ഒരേ വിചാരധാരയിൽ പെടുന്ന ശാസ്ത്രജ്ഞർ ആരെല്ലാം?",
    options: [
      "ബ്രൂണർ, വൈഗോട്സ്കി, പിയാഷെ",
      "കോഫ്ക, കോഹ്ളർ, ടോൾമാൻ",
      "എറിക്സൺ, തോൺഡൈക്, ബുറേ",
      "വാട്ട്സൺ, വില്യം ജെയിംസ്, വില്യം വൂണ്ട്",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "general-english",
    questionMl: "Which of the following sentences correctly uses an article?",
    options: [
      "I found cat lying dead in the street.",
      "Arjun caught an fish from the pond.",
      "She is best singer in the band.",
      "They stayed at a hotel near the sea.",
    ],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-english",
    questionMl: "Identify the correct sentence with proper subject-verb concord?",
    options: [
      "My Cousin and friend have gone.",
      "Neither he nor his wife was there.",
      "Either Babu or his brothers is to blame.",
      "One of my friends are going to Bangalore this evening.",
    ],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "general-english",
    questionMl:
      "Choose the correct preposition to complete the sentence: I am fond ______ music.",
    options: ["on", "in", "of", "with"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-english",
    questionMl: "Which of the following is a phrasal verb?",
    options: ["maid-servants", "on time", "first of all", "look into"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-english",
    questionMl:
      'Rewrite the sentence using the correct form of a Gerund: "To see is to believe."',
    options: [
      "Seeing is to believe.",
      "To see is believing.",
      "Seeing is believing.",
      "None of the above",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-english",
    questionMl: "Which of the following is an example of a Determiner?",
    options: ["Singing", "Loudly", "Several", "Beautiful"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-english",
    questionMl:
      "In which of the following sentence is the auxiliary verb correctly used?",
    options: [
      "He speaks a lot of English.",
      "A beggar came to my house yesterday.",
      "They have finished their duty.",
      "She do not like to play cricket.",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-english",
    questionMl:
      "What are the fundamental abilities required for effective language learning?",
    options: [
      "Focusing on popular Grammar Text Books",
      "Memorizing Vocabulary",
      "Acquiring listening, speaking, reading and writing skills",
      "None of the above",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "general-english",
    questionMl: "A Great literary or artistic work is known as ______",
    options: ["Milestone", "Modus Operandi", "Methodology", "Magnum Opus"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "general-english",
    questionMl:
      "The key objectives to build a strong foundation in communication skills in lower primary classes include:\n(i) To teach scientific experimentation.\n(ii) Develop writing and speaking skills.\n(iii) Improve listening and understanding.\n(iv) Develop drawing skills.",
    options: [
      "Only (ii) & (iii)",
      "Only (i) & (ii)",
      "All of the above (i), (ii), (iii), (iv)",
      "Only (i) and (iii)",
    ],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "regional-language",
    questionMl: "സഹരക്ഷാകർതൃത്വം/മെന്ററിംഗ് (Mentoring) ലക്ഷ്യമാക്കുന്നതെന്ത്?",
    options: [
      "മാതാപിതാക്കൾ നഷ്ടപ്പെട്ട വിദ്യാർത്ഥികളെ സംരക്ഷിക്കുക",
      "വിദ്യാർത്ഥികളുടെ കുടുംബത്തിന്റെ സാമ്പത്തിക സുരക്ഷിതത്വം ഉറപ്പാക്കുക",
      "വിദ്യാർത്ഥികളുടെ പഠന പുരോഗതിയും വ്യക്തിവികാസവും ഉറപ്പുവരുത്തുക",
      "മെച്ചപ്പെട്ട ചികിത്സാസൗകര്യങ്ങൾ ലഭ്യമാക്കുക",
    ],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "regional-language",
    questionMl: "'പുതുമലയാളത്തൻ മഹേശ്വരൻ' എന്ന് എഴുത്തച്ഛനെ വിശേഷിപ്പിച്ചതാര്?",
    options: ["ഒ എൻ വി", "വള്ളത്തോൾ", "വയലാർ", "ജി ശങ്കരക്കുറുപ്പ്"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "regional-language",
    questionMl: "'രാഷ്ട്രീയ ആക്ഷേപഹാസ്യ നോവൽ' എന്ന് വിശേഷിപ്പിക്കാവുന്ന കൃതി ഏത്?",
    options: ["ധർമ്മപുരാണം", "അവകാശികൾ", "നാലുകെട്ട്", "ഇന്ദുലേഖ"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "regional-language",
    questionMl: "'അധ്യാപകകഥകൾ' രചിച്ചതാര്?",
    options: ["അക്ബർ കക്കട്ടിൽ", "ടിവി കൊച്ചുബാവ", "എസ് ഹരീഷ്", "കെ ആർ മീര"],
    correctOptionIndex: 0,
  },
  {
    subjectCode: "regional-language",
    questionMl: "രണ്ടു പദങ്ങൾക്കും തുല്യപ്രാധാന്യമുള്ള സമാസം ഏത്?",
    options: ["തത്പുരുഷൻ", "ദ്വന്ദ്വൻ", "ബഹുവ്രീഹി", "അവ്യയീഭാവൻ"],
    correctOptionIndex: 1,
  },
  {
    subjectCode: "regional-language",
    questionMl:
      "പഠന പ്രവർത്തനങ്ങളുടെ ഭാഗമായി വാർഷികാസൂത്രണം, യൂണിറ്റ് ആസൂത്രണം, ദൈനംദിനാസൂത്രണം ഇവ തയ്യാറാക്കേണ്ടത് ആര്?",
    options: ["സ്കൂൾ പിടിഎ", "വിദ്യാർത്ഥികൾ", "സ്കൂൾ മാനേജ്മെന്റ് കമ്മിറ്റി", "അധ്യാപകർ"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "regional-language",
    questionMl: "'ആത്മകഥയ്ക്ക് ഒരാമുഖം' എഴുതിയതാര്?",
    options: ["മാധവിക്കുട്ടി", "പി വത്സല", "കെ ആർ മീര", "ലളിതാംബിക അന്തർജനം"],
    correctOptionIndex: 3,
  },
  {
    subjectCode: "regional-language",
    questionMl: "'നിന്നുപോയി' എന്ന പ്രയോഗത്തിലെ 'പോയി' എന്ന പദം ഏത് വിഭാഗത്തിൽപ്പെടുന്നു?",
    options: ["കർത്തരിപ്രയോഗം", "കർമ്മണിപ്രയോഗം", "അനുപ്രയോഗം", "പ്രാക്പ്രയോഗം"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "regional-language",
    questionMl: "'സർവ്വഭാഷാവ്യാകരണം' (Universal Grammar) എന്ന ആശയം അവതരിപ്പിച്ചത്?",
    options: ["ജീൻ പിയാഷെ", "ജെറോം എസ് ബ്രൂണർ", "നോം ചോംസ്കി", "ലെവിസ്ട്രോസ്"],
    correctOptionIndex: 2,
  },
  {
    subjectCode: "regional-language",
    questionMl: "സമ്പത്ത് + രംഗം - ചേർത്തെഴുതുമ്പോൾ ശരിയായ രൂപം ഏത്?",
    options: ["സമ്പദ് രംഗം", "സാമ്പത്തികരംഗം", "സമ്പത് രംഗം", "സമ്പത്ത് രംഗം"],
    correctOptionIndex: 0,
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
      explanationMl: `Official Answer Key: Option ${String.fromCharCode(65 + item.correctOptionIndex)}`,
      difficulty: "medium",
      isVerified: true,
      isActive: true,
    });
    questionIds.push(created._id);
    inserted += 1;
  }

  let test = await MockTest.findOne({
    titleMl: { $in: [MOCK_TEST_TITLE, OLD_MOCK_TEST_TITLE] },
  });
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
    test.titleMl = MOCK_TEST_TITLE;
    test.durationMinutes = 75;
    test.questionIds = questionIds;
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
