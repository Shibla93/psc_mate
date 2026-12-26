import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 40/2025/OL (Provisional Answer Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE = "40/2025/OL — Official PSC 2025 PYQ Mock Test (49 Qs)";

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

  let test = await MockTest.findOne({ titleMl: MOCK_TEST_TITLE });
  if (!test) {
    test = await MockTest.create({
      titleMl: MOCK_TEST_TITLE,
      testType: "full_mock",
      subjectId: null,
      questionIds,
      durationMinutes: 40,
      marksPerQuestion: 1,
      negativeMark: 0.33,
      isPublished: true,
      createdBy,
    });
    console.log("Created published MockTest:", test._id.toString());
  } else {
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
