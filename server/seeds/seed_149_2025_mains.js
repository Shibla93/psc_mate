import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2025 (149/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "10th Level Mains / Matron 2025 (149/2025-M) — Official PYQ Mock Test (97 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 736–760, Code A).
// Post: Lift Operator / Mixing Yard Supervisor / Salesman / Cobbler / Matron (15-Nov-2025).
// Official Final Answer Key (page 760, Code A). Duration: 90 min.
// 3 officially deleted questions ('X' in Final Key Code A) excluded: Q8, Q72, Q76.
const QUESTIONS = [
  // Q1–Q7 (pages 738–739)
  { subjectCode: "general-knowledge", questionMl: "ഫ്രഞ്ചു വിപ്ലവത്തെ സംബന്ധിച്ച് തന്നിട്ടുള്ള പ്രസ്താവനകളിൽ ശരിയായത് ഏതൊക്കെയാണ്?\n(i) മൂന്നാം എസ്റ്റേറ്റ് പ്രതിനിധികൾ ടെന്നീസ് കോർട്ടിൽ സമ്മേളിച്ചു.\n(ii) 1791 ജൂലായ് 14ന് ജനക്കൂട്ടം ബാസ്റ്റൈൽ കോട്ട ആക്രമിച്ചു.\n(iii) അബേസിയസ്, മിറാബോ എന്നിവരായിരുന്നു ദേശീയ അസംബ്ലിയുടെ നേതാക്കന്മാർ.", options: ["മൂന്ന് പ്രസ്താവനകളും ശരിയാണ് (i, ii, iii)", "ഒന്നാമത്തേതും മൂന്നാമത്തേതും പ്രസ്താവനകൾ മാത്രം ശരിയാണ് (i, iii)", "ഒന്നാമത്തേതും രണ്ടാമത്തേതും പ്രസ്താവനകൾ മാത്രം ശരിയാണ് (i, ii)", "രണ്ടാമത്തേതും മൂന്നാമത്തേതും പ്രസ്താവനകൾ മാത്രം ശരിയാണ് (ii, iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിരിക്കുന്ന സംഭവങ്ങളുടെ ശരിയായ കാലഗണന ഏതാണ്?\n(i) കുളച്ചൽ യുദ്ധം\n(ii) ആറ്റിങ്ങൽ കലാപം\n(iii) തൃപ്പടി ദാനം", options: ["(i), (iii), (ii)", "(iii), (ii), (i)", "(ii), (i), (iii)", "(ii), (iii), (i)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിരിക്കുന്നവയിൽ ശരിയായ ജോഡി/ജോഡികൾ കണ്ടെത്തുക :\n(i) കല്ലുമാല സമരം — ആറാട്ടുപുഴ വേലായുധ പണിക്കർ\n(ii) നിഴൽ താങ്കലുകൾ — വൈകുണ്ഠ സ്വാമികൾ\n(iii) മൂക്കുത്തി സമരം — അയ്യപ്പൻ\n(iv) ദർശനമാല — ചട്ടമ്പി സ്വാമികൾ", options: ["ഒന്നാമത്തേത് മാത്രം (i)", "ഒന്നാമത്തേതും നാലാമത്തേതും മാത്രം (i), (iv)", "മൂന്നാമത്തേതും നാലാമത്തേതും (iii), (iv)", "രണ്ടാമത്തേത് മാത്രം (ii)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ തന്നിരിക്കുന്നവയിൽ നിസ്സഹകരണ സമരവുമായി ബന്ധമില്ലാത്തത് ഏത്?", options: ["ചൗരി ചൗര സംഭവം", "ഇൽബർട്ട് ബിൽ വിവാദം", "വെയിൽസ് രാജകുമാരന്റെ ഇന്ത്യ സന്ദർശനം", "ഖിലാഫത്ത് പ്രസ്ഥാനം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വൈക്കം സത്യാഗ്രഹവുമായി ബന്ധപ്പെട്ട് ചുവടെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\n(i) കോഴഞ്ചേരി പ്രസംഗത്തിന്റെ പേരിൽ സി. കേശവൻ അറസ്റ്റിലായി.\n(ii) സഞ്ചാര സ്വാതന്ത്ര്യത്തിന് വേണ്ടിയുള്ള സമരം.\n(iii) മന്നത്ത് പത്മനാഭന്റെ നേതൃത്വത്തിൽ സവർണജാഥ സംഘടിപ്പിച്ചു.\n(iv) ഇ.വി. രാമസ്വാമിനായ്ക്കർ സമരത്തെ പിന്തുണച്ചു.", options: ["നാല് പ്രസ്താവനകളും ശരിയാണ് (i), (ii), (iii), (iv)", "രണ്ട്, മൂന്ന്, നാല് പ്രസ്താവനകൾ ശരിയാണ് (ii), (iii), (iv)", "ഒന്നാമത്തെ പ്രസ്താവന മാത്രം ശരിയാണ് (i)", "ഒന്നാമത്തേതും നാലാമത്തേതും പ്രസ്താവനകൾ മാത്രം ശരിയാണ് (i), (iv)"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഉത്തരധ്രുവത്തിനടുത്തുള്ള ഈ ദ്വീപ് പ്രദേശം ഡെൻമാർക്കിന്റെ അധീനതയിലുള്ള അർദ്ധസ്വയംഭരണ മേഖലയാണ്. സിംഹഭാഗവും വർഷംമുഴുവൻ മഞ്ഞുമൂടി കിടക്കുന്നു. അമേരിക്കൻ ഐക്യനാടുകളുടെ സുരക്ഷയ്ക്ക് ഈ മേഖല നിർണ്ണായകമാണ്. ഇത് കാരണമാണ് പ്രസിഡണ്ട് ഡൊണാൾഡ് ട്രംപ് ഈ പ്രദേശത്തിന്റെ നിയന്ത്രണത്തിനായി ശ്രമിക്കുന്നത്.\nചുവടെ നൽകിയിരിക്കുന്നതിൽ ഏത് പ്രദേശത്തെയാണ് ഇവിടെ സൂചിപ്പിക്കുന്നത്?", options: ["ഗ്രീൻലാൻഡ്", "കാനഡ", "മെക്സിക്കോ", "ക്യൂബ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിവിധ തരം മഴകളെക്കുറിച്ചുള്ള പ്രസ്താവനകളിൽ ശരിയായത് കണ്ടെത്തുക :\n(i) പർവതങ്ങളുടെ കാറ്റിന് അഭിമുഖമായ വശങ്ങളിൽ തട്ടി ഉയർന്നുപൊങ്ങി തണുത്തുറഞ്ഞ് പെയ്യുന്ന മഴയാണ് ശൈലവൃഷ്ടി.\n(ii) വായു ചൂടാകുമ്പോൾ ഭാരം കുറഞ്ഞ് വികസിച്ച് മുകളിലേക്ക് ഉയർന്ന് ഘനീഭവിച്ചുണ്ടാകുന്ന ഇടിമിന്നലോടുകൂടിയ മഴയാണ് സംവഹന വൃഷ്ടി.\n(iii) ഭൂമധ്യരേഖാ പ്രദേശങ്ങളിൽ കൂടുതലായി ലഭിക്കുന്നത് ശൈലവൃഷ്ടിയാണ്.", options: ["(i) മാത്രം", "(i), (ii) എന്നിവ മാത്രം", "(ii), (iii) എന്നിവ മാത്രം", "(i), (ii), (iii) എന്നിവയെല്ലാം"], correctOptionIndex: 1 },
  // Q8–Q22 (pages 740–743; Q8=X skipped)
  { subjectCode: "general-knowledge", questionMl: "പശ്ചിമഘട്ടത്തെയും പൂർവ്വഘട്ടത്തെയും താരതമ്യം ചെയ്യുന്ന പ്രസ്താവനകളിൽ ശരിയായത് തിരഞ്ഞെടുക്കുക :\n(i) പശ്ചിമഘട്ടം പൂർവ്വഘട്ടത്തെ അപേക്ഷിച്ച് ഉയരം കൂടിയതും തുടർച്ചയായതുമാണ്.\n(ii) പൂർവ്വഘട്ടത്തിലെ ഏറ്റവും ഉയരം കൂടിയ കൊടുമുടി ആനമുടിയാണ്.\n(iii) മഹാനദി, ഗോദാവരി തുടങ്ങിയ നദികൾ പൂർവ്വഘട്ടത്തെ മുറിച്ച് കടന്നു പോകുന്നു.", options: ["(i), (ii) എന്നിവ മാത്രം", "(ii), (iii) എന്നിവ മാത്രം", "(i), (iii) എന്നിവ മാത്രം", "(i), (ii), (iii) എന്നിവയെല്ലാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിദൂര സംവേദനം സംബന്ധിച്ച പ്രസ്താവനകളിൽ ശരിയായത് തിരഞ്ഞെടുക്കുക :\n(i) ഒരു വസ്തുവിനെയോ പ്രദേശത്തെയോ സംബന്ധിച്ച വിവരങ്ങൾ സ്പർശനബന്ധം കൂടാതെ ശേഖരിക്കുന്ന രീതിയാണിത്.\n(ii) കൃത്രിമ ഉപഗ്രഹങ്ങൾ വിദൂര സംവേദനത്തിന് വ്യാപകമായി ഉപയോഗിക്കുന്നു.\n(iii) ഭൂവിനിയോഗം, ധാതു സമ്പത്തുകളെ കണ്ടെത്തൽ തുടങ്ങിയ മേഖലകളിൽ ഇത് പ്രയോജനകരമാണ്.", options: ["(i) മാത്രം", "(i), (ii) എന്നിവ മാത്രം", "(ii), (iii) എന്നിവ മാത്രം", "(i), (ii), (iii) എന്നിവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏതെല്ലാം?\n(i) ഭൂമിയുടെ ഏറ്റവും പുറമെയുള്ള പാളിയാണ് ഭൂവൽക്കം.\n(ii) ഭൂവൽക്കത്തിനും കാമ്പിനും ഇടയിലായി മാന്റിൽ സ്ഥിതി ചെയ്യുന്നു.\n(iii) ഭൂമിയുടെ കേന്ദ്രഭാഗത്തുള്ള പാളിയാണ് കാമ്പ്, ഇത് പ്രധാനമായും നിക്കലും ഇരുമ്പും കൊണ്ട് നിർമ്മിതമാണ്.", options: ["(i), (ii) എന്നിവ മാത്രം", "(ii), (iii) എന്നിവ മാത്രം", "(i), (iii) എന്നിവ മാത്രം", "(i), (ii), (iii) എന്നിവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "താഴെകൊടുത്തിരിക്കുന്നവയിൽ, ഐ.എസ്.ആർ.ഒ (ISRO)യുടെ “നൈസർ” (NISAR) ദൗത്യത്തെക്കുറിച്ച് ശരിയായ പ്രസ്താവനകൾ ഏതൊക്കെയാണ്?\n(i) ഇത് നാസയും (NASA) ഐ.എസ്.ആർ.ഒ.(ISRO)യും സംയുക്തമായി നടത്തുന്ന ഒരു ബഹിരാകാശ ദൗത്യമാണ്.\n(ii) ഇത് ഭൂമിയുടെ ഉപരിതല മാറ്റങ്ങളെക്കുറിച്ച് പഠിക്കുന്നതിനുള്ള ഒരു റഡാർ ഇമേജിംഗ് ഉപഗ്രഹ ദൗത്യമാണ്.\n(iii) ഈ ദൗത്യത്തിൽ ഉപയോഗിക്കുന്നത് GSLV-Mk III എന്ന വിക്ഷേപണ വാഹനമാണ്.", options: ["(i) മാത്രം", "(i) & (ii) മാത്രം", "(i), (ii) & (iii) എല്ലാം", "(ii) & (iii) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ പ്ലാനിംഗ് കമ്മീഷന്റെ അവസാന ഡെപ്യൂട്ടി ചെയർമാൻ :", options: ["മൊണ്ടെക്‌സിംഗ് അലുവാലിയ", "ഗുൽസാരിലാൽ നന്ദ", "പ്രണബ് മുഖർജി", "കെ.സി. പന്ത്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സമ്പദ്‌വ്യവസ്ഥയിൽ ഉത്തര മഹാസമതലത്തിന്റെ പ്രത്യേകതകൾ :\n1. ഇന്ത്യയുടെ ധാന്യപ്പുര എന്നറിയപ്പെടുന്നു.\n2. ലോകത്തിലെ ഏറ്റവും ജനനിബിഡമായ പ്രദേശം.\n3. ഉയർന്ന വ്യവസായ പുരോഗതി.", options: ["1, 2 ശരി", "2, 3 ശരി", "1, 3 ശരി", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും വലിയ കൃഷിയധിഷ്ഠിത വ്യവസായം :", options: ["ചണ വ്യവസായം", "റബ്ബർ അധിഷ്ഠിത വ്യവസായം", "പരുത്തി തുണി വ്യവസായം", "പഞ്ചസാര വ്യവസായം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാധാരണയായി ബാങ്കുകൾ ഓവർഡ്രാഫ്റ്റ് സൗകര്യം നൽകുന്നത് ഏതുതരം ഡെപ്പോസിറ്റ് ഉള്ളവർക്കാണ്?", options: ["സമ്പാദ്യനിക്ഷേപം", "സ്ഥിരനിക്ഷേപം", "ആവർത്തിതനിക്ഷേപം", "പ്രചലിതനിക്ഷേപം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സമ്പദ് വ്യവസ്ഥയിൽ തൃതീയമേഖലയുടെ പ്രാധാന്യം വർദ്ധിക്കുന്നതിന്റെ കാരണങ്ങൾ :\n1. പ്രൈമറി, സെക്കണ്ടറി മേഖലകളുടെ വികസനം കൂടുന്നതിനനുസരിച്ച് സേവനങ്ങൾക്കുള്ള ഡിമാന്റ് വർദ്ധിച്ചു.\n2. വരുമാനനിലവാരം കൂടുന്നതിനനുസരിച്ച് ആളുകൾ സേവനങ്ങൾ കൂടുതൽ ഡിമാന്റ് ചെയ്യുന്നു.\n3. ICT പോലുള്ള സേവനങ്ങളുടെ പ്രാധാന്യം വർദ്ധിച്ചു.\n4. ഇന്ത്യയിൽ കാർഷികവികസനത്തിന് സാധ്യതകളില്ല.", options: ["എല്ലാം ശരിയാണ്", "1, 2, 3 ശരിയാണ്", "2, 3, 4 ശരിയാണ്", "1, 2, 4 ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2022ലെ സാമ്പത്തികശാസ്ത്ര നോബൽ പ്രൈസ് ജേതാക്കൾ :", options: ["ബെൻ എസ് ബർണാക്, ഡഗ്ലസ് ഡയമണ്ട്, ഫിലിപ്പ് ഡിബ്‌വിഗ്", "ഗുയ്‌ഡോ ഇംബെൻസ്, ഡേവിഡ് കാർഡ്, ജോഷ്വാ എങ്കിസ്റ്റ്", "മൈക്കിൽ ക്രമർ, അഭിജിത്ത് ബാനർജി, എസ്തേർ ഡുഫ്ളോ", "പോൾ മൈക്കിൽ റോമർ, വില്യം നോർഥസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "“മേക്ക് ഇൻ ഇന്ത്യ” സംരംഭഭവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ :\n1. 2014ൽ ഭാരതസർക്കാർ തുടങ്ങിയ ഒരു സംരംഭം.\n2. അന്തർദേശീയ സ്ഥാപനങ്ങളുടെ ഇന്ത്യയിലേക്കുള്ള കടന്നുവരവ് നിരുത്സാഹപ്പെടുത്തുക എന്നതാണ് ലക്ഷ്യം.\n3. ദേശീയ സ്ഥാപനങ്ങളുടെ ഉൽപാദനം പ്രോത്സാഹിപ്പിക്കുക എന്നതാണ് ഉദ്ദേശ്യം.", options: ["1, 2 ശരി", "1, 3 ശരി", "2, 3 ശരി", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025ൽ ഇന്ത്യൻ പാർലമെന്റ് പാസാക്കിയ വഖഫ് (ഭേദഗതി) ബിൽ പരിഗണിച്ച ജോയിന്റ് പാർലമെന്ററി കമ്മറ്റി (JPC) യുടെ ചെയർമാൻ ആര്?", options: ["ജഗദാംബിക പാൽ", "അസറുദ്ദീൻ ഉവൈസി", "നിഷികാന്ത് ദുബേ", "ഗുലാംനബി ആസാദ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലോകസഭയിലും, സംസ്ഥാന നിയമസഭകളിലും വനിതകൾക്ക് 33% സംവരണം നടപ്പിലാക്കാൻ നിർദ്ദേശിക്കുന്ന ഭരണഘടനാഭേദഗതി ഏത്?", options: ["129-ാം ഭരണഘടനാ ഭേദഗതി", "106-ാം ഭരണഘടനാ ഭേദഗതി", "91-ാം ഭരണഘടനാ ഭേദഗതി", "86-ാം ഭരണഘടനാ ഭേദഗതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടന പ്രകാരം പൗരത്വം ആർജ്ജിക്കാനുള്ള മാർഗങ്ങൾ താഴെപ്പറയുന്നു. ഇവയിൽ ശരിയായ പ്രസ്താവന ഏത്?\n1. ജന്മസിദ്ധമായ പൗരത്വം\n2. പിന്തുടർ വഴിയുള്ള പൗരത്വം\n3. രജിസ്ട്രേഷൻ വഴിയുള്ള പൗരത്വം\n4. പ്രദേശ സംയോജനം മൂലം ലഭിക്കുന്ന പൗരത്വം", options: ["1, 2, 3 ശരി", "1, 2, 4 ശരി", "1, 3 ശരി", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  // Q23–Q43 (pages 744–747)
  { subjectCode: "general-knowledge", questionMl: "നിർദ്ദേശക തത്വങ്ങളുമായി ബന്ധപ്പെട്ട് താഴെപ്പറയുന്ന പ്രസ്താവനകളിൽ തെറ്റായത് എഴുതുക :", options: ["നിർദ്ദേശക തത്വങ്ങൾ ന്യായവാദാർഹങ്ങളാണ് (Justiciable). അവ ലംഘിക്കപ്പെട്ടാൽ പൗരന് കോടതിയെ സമീപിക്കാവുന്നതാണ്.", "നിർദ്ദേശക തത്വങ്ങൾ സമൂഹത്തിന്റെ താൽപര്യങ്ങളും ക്ഷേമവും ഉറപ്പുവരുത്തുന്നതിന് വേണ്ടി നില കൊള്ളുന്നു.", "നിർദ്ദേശക തത്വങ്ങൾ ചില കാര്യങ്ങൾ ചെയ്യാൻ ഗവൺമെന്റിനോട് ആവശ്യപ്പെടുന്നു.", "നിർദ്ദേശക തത്വങ്ങൾ സാമ്പത്തിക-സാമൂഹിക നീതിക്ക് ഊന്നൽ നൽകുന്നു."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന പട്ടിക പരിശോധിച്ച് ശരിയായത് കണ്ടെത്തുക :\n(A) യൂണിയൻ ലിസ്റ്റ്: പ്രതിരോധം, ആണവോർജ്ജം, തുറമുഖങ്ങൾ, ആദായനികുതി\n(B) സംസ്ഥാന ലിസ്റ്റ്: മൃഗസംരക്ഷണം, പൊതുജനാരോഗ്യം, പ്രാദേശിക ഗവൺമെന്റുകൾ, ജയിൽ\n(C) കൺകറന്റ് ലിസ്റ്റ്: വിദ്യാഭ്യാസം, വനങ്ങൾ, വിവാഹവും വിവാഹ മോചനവും, മായം ചേർക്കൽ", options: ["കോളം Aയും Bയും ശരി", "കോളം Bയും Cയും ശരി", "കോളം Aയും Cയും ശരി", "ഇവയെല്ലാം ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ “ഹൃദയവും ആത്മാവും” എന്ന് വിശേഷിപ്പിച്ച മൗലികാവകാശം ഏത്?", options: ["സമത്വത്തിനുള്ള അവകാശം", "സ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം", "ഭരണഘടനാപരമായ പരിഹാരത്തിനുള്ള അവകാശം", "മതസ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനനിർമ്മാണ സമിതിയുമായി ബന്ധപ്പെട്ട താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായത് കണ്ടെത്തുക :\n1. ഭരണഘടന നിർമ്മാണസമിതിയുടെ അധ്യക്ഷൻ ഡോക്ടർ ബി.ആർ. അംബേദ്കർ ആയിരുന്നു.\n2. ക്യാബിനറ്റ് മിഷൻ പദ്ധതി അനുസരിച്ചാണ് ഭരണഘടന നിർമ്മാണ സമിതി രൂപം കൊണ്ടത്.\n3. ഭരണഘടന നിർമ്മാണ സമിതിയുടെ ആദ്യ സമ്മേളനം നടന്നത് 1946ൽ കൽക്കട്ടയിൽ വെച്ചാണ്.\n4. 1949 നവംബർ 26നാണ് ഭരണഘടന നിർമ്മാണ സമിതിയിൽ ഭരണഘടന അംഗീകരിച്ചത്.", options: ["1, 2, 3 ശരി", "1, 3, 4 ശരി", "2, 4 ശരി", "എല്ലാം ശരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ട്രാൻസ്ജെൻഡർ വ്യക്തികളെ മുഖ്യധാരയിൽ എത്തിക്കാൻ ഉദ്ദേശിച്ചു കൊണ്ട് കേരള സർക്കാർ ആവിഷ്കരിച്ച പദ്ധതി ഏത്?", options: ["നിഴൽ പദ്ധതി", "അനന്യം പദ്ധതി", "നിർഭയ പദ്ധതി", "മന്ദഹാസം പദ്ധതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ജി.എസ്.ഡി.പി. (GSDP)യിലേക്ക് ഏറ്റവും കൂടുതൽ സംഭാവന നൽകുന്ന മേഖല ഏത്?", options: ["പ്രാഥമിക മേഖല", "ദ്വിതീയ മേഖല", "തൃതീയ മേഖല", "ഇവയെല്ലാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തണ്ണീർത്തടങ്ങളുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയേത്?\n1. തണ്ണീർത്തടങ്ങൾ സംരക്ഷിക്കുന്നതിനുള്ള അന്താരാഷ്ട്ര കരാർ ആണ് ക്യോട്ടോ പ്രോട്ടോക്കോൾ.\n2. ഉപരിതല ജലം സംരക്ഷിക്കപ്പെടുന്ന സ്വാഭാവിക ഇടങ്ങളാണ് തണ്ണീർത്തടങ്ങൾ.\n3. വയലുകൾ, കുളങ്ങൾ, ചതുപ്പ് നിലങ്ങൾ തുടങ്ങിയ എല്ലാ താഴ്ന്ന പ്രദേശങ്ങളും തണ്ണീർത്തടങ്ങളിൽ ഉൾപ്പെടുന്നു.\n4. പ്രകൃതിയിലെ സ്വാഭാവിക ജലസംഭരണികളാണ് തണ്ണീർത്തടങ്ങൾ.", options: ["1, 2, 3 ശരി", "2, 3, 4 ശരി", "1, 3, 4 ശരി", "ഇവയെല്ലാം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള ദുരന്തനിവാരണ അതോറിറ്റിയിലെ അംഗങ്ങൾ ആരെല്ലാം?", options: ["മുഖ്യമന്ത്രി, റവന്യൂമന്ത്രി, കൃഷിമന്ത്രി, ചീഫ്സെക്രട്ടറി", "മുഖ്യമന്ത്രി, റവന്യൂമന്ത്രി, ധനകാര്യമന്ത്രി, ചീഫ്സെക്രട്ടറി", "മുഖ്യമന്ത്രി, ഗവർണർ, റവന്യൂമന്ത്രി, ചീഫ്സെക്രട്ടറി", "മുഖ്യമന്ത്രി, ഗവർണർ, കൃഷിമന്ത്രി, ചീഫ്സെക്രട്ടറി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരള നിയമസഭ പാസാക്കിയ “കേരള കാർഷിക ബന്ധ ബില്ലി”ൽ ഉൾപ്പെടാത്തത് ഏത്?", options: ["കൈവശ ഭൂമിക്ക് പരിധി നിശ്ചയിക്കുക", "പാട്ട വ്യവസ്ഥകൾ റദ്ദാക്കുക", "ജന്മിത്വം അവസാനിപ്പിക്കുക", "മിച്ചഭൂമിയുടെ ഉടമസ്ഥാവകാശം ജന്മിമാർക്ക് നൽകുക"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ ഏഴാം ധനകാര്യകമ്മീഷൻ ചെയർമാൻ ആര്?", options: ["Dr. എ.ബി. പ്രകാശ്", "എസ്.എം. വിജയാനന്ദ", "കെ.എൻ. ഹരിലാൽ", "Prof. എം.എ. ഉമ്മൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ ഇപ്പോഴത്തെ ഡി.ജി.പി. ആര്?", options: ["റവാഡ A ചന്ദ്രശേഖർ", "നിതിൻ അഗർവാൾ", "യോഗേഷ് ഗുപ്ത", "മനോജ് എബ്രഹാം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് സാങ്കേതിക വിദ്യക്കാണ് 2020-ൽ കാർപെന്റിയർ, ജെന്നിഫർ എഡൗഡ്ന എന്നീ ശാസ്ത്രജ്ഞർക്ക് രസതന്ത്ര നോബൽ പുരസ്കാരം ലഭിച്ചത്?", options: ["ക്രിസ്പർ കാസ്-9", "ടാലൻസ്", "ബേസ് എഡിറ്റിംഗ്", "പ്രൈം എഡിറ്റിംഗ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ആന്റിബയോട്ടിക്കുകൾക്കെതിരെ പ്രതിരോധശേഷിയുള്ള മൾട്ടി-ഡ്രഗ്-റെസിസ്റ്റന്റ് ബാക്ടീരിയകൾ അറിയപ്പെടുന്നത് ഏത് നാമത്തിലാണ്?", options: ["സ്ലീപ്പിംഗ് ബഗുകൾ", "ലേഡി ബഗുകൾ", "സൂപ്പർ ബഗുകൾ", "ഇവയിൽ ഒന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കണ്ണുകളെ അണുബാധകളിൽ നിന്ന് സംരക്ഷിക്കുന്ന എൻസൈമിന്റെ പേര് :", options: ["ലിപേസ്", "ലൈസോസൈം", "അമൈലേസ്", "ലിഗേസ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നോസിസെപ്ഷൻ എന്ന പ്രവർത്തനം ഏത് സംവേദനവുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["വേദന", "രുചി", "ഗന്ധം", "കോപം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ DNA-യിൽ ഇല്ലാത്ത നൈട്രജൻ ബേസ് ഏത്?", options: ["യുറാസിൽ", "തൈമിൻ", "ഗ്വാനിൻ", "അഡിനിൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലോകഹൃദയദിനമായി ആചരിക്കുന്നത് എന്ന്?", options: ["സെപ്റ്റംബർ 21", "സെപ്റ്റംബർ 29", "ജൂൺ 21", "ജൂൺ 29"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അനെയ്റോബിക് ശ്വസനം നടക്കുന്നത് ഏതിൽ?", options: ["മനുഷ്യൻ", "കടുവ", "ബാക്ടീരിയ", "സസ്യം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "RBC-യിലെ വർണ്ണകം :", options: ["ഹീമോഗ്ലോബിൻ", "ക്ലോറോഫിൽ", "ആന്തോസയാനിൻ", "കരോട്ടിനോയിഡ്സ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഗോളീയ ദർപ്പണത്തിന്റെ വക്രത ആരം Rഉം ഫോക്കസ് ദൂരം fഉം ആണെങ്കിൽ രണ്ടുംതമ്മിലുള്ള ബന്ധത്തെ സൂചിപ്പിക്കുന്ന സമവാക്യമാണ്?", options: ["f = R/4", "R = f/2", "f = R/2", "f = 2R"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കുത്തനെ മുകളിലേക്ക് എറിഞ്ഞ പന്ത് 100 മീറ്റർ മുകളിലേക്ക് സഞ്ചരിച്ച ശേഷം തിരിച്ചു അതേ സ്ഥാനത്തു തന്നെ എത്തുകയാണെങ്കിൽ പന്തിന്റെ സ്ഥാനാന്തരം എത്രയായിരിക്കും?", options: ["പൂജ്യം", "100 m", "200 m", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  // Q44–Q65 (pages 748–751)
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യന് ശ്രവണസാധ്യമായ ശബ്ദപരിധി താഴെകൊടുക്കുന്നവയിൽ എത്രയാണ്?", options: ["20 Hzൽ താഴെ", "20 Hz – 20000 Hz", "20000 Hzന് മുകളിൽ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ചന്ദ്രയാൻ 3 ചന്ദ്രനിൽ ഇറങ്ങിയ സ്ഥലം ഏത് പേരിലാണ് അറിയപ്പെടുന്നത്?", options: ["ജവഹർ പോയിന്റ്", "ശിവശക്തി", "ചന്ദ്രയാൻ 3", "വ്യോമിത്ര"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "APAAR IDയുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുക്കുന്നവയിൽ ശരിയായത് ഏത്?", options: ["ഒരു രാഷ്ട്രം ഒരു സ്റ്റുഡന്റ് ഐഡി", "നാഷണൽ ഡിജിറ്റൽ യൂണിവേഴ്സിറ്റി", "ഒരു രാജ്യം ഒരു ആരോഗ്യ കാർഡ്", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ തെറ്റായ പ്രസ്താവന ഏത്?", options: ["ഗ്രാഫൈറ്റ്, വജ്രം എന്നിവ കാർബണിന്റെ ക്രിസ്റ്റലീയ രൂപാന്തരങ്ങളാണ്", "പ്രകൃതിദത്തമായ ഏറ്റവും കാഠിന്യം കൂടിയ പദാർത്ഥമാണ് വജ്രം", "വൈദ്യുതിയെ കടത്തിവിടാൻ കഴിവുള്ള ഒരു പദാർത്ഥമാണ് വജ്രം", "സ്നേഹകമായി (Lubricant) ഉപയോഗിക്കാൻ കഴിയുന്ന ഒരു പദാർത്ഥമാണ് ഗ്രാഫൈറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ഏതാണ്/ഏതെല്ലാമാണ് ഉത്കൃഷ്ട വാതകം/വാതകങ്ങൾ?\n(i) ഓക്സിജൻ\n(ii) ഹീലിയം\n(iii) ഹൈഡ്രജൻ\n(iv) നിയോൺ", options: ["(i) മാത്രം", "(i) ഉം (iii) ഉം", "(ii) ഉം (iv) ഉം", "മുകളിൽ കൊടുത്തിരിക്കുന്നവയെല്ലാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കാർബൺ ഡൈഓക്സൈഡുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകളിൽ തെറ്റായിട്ടുള്ളത് ഏത്?", options: ["കാർബൺ ഡൈഓക്സൈഡ് ഇന്ധനമായി ഉപയോഗിക്കാൻ കഴിയാത്ത ഒരു വാതകമാണ്.", "കാർബൺ ഡൈഓക്സൈഡ് അഗ്നിശമനികളിൽ ഉപയോഗിക്കുന്ന ഒരു വാതകമാണ്.", "കാർബൺ ഡൈഓക്സൈഡ് ഒരു ഹരിതഗൃഹ വാതകമാണ്.", "കാർബൺ ഡൈഓക്സൈഡിന്റെ ജലീയ ലായനിയുടെ pH മൂല്യം ഏഴിനേക്കാൾ കൂടുതലായിരിക്കും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ അമ്ല മഴയ്ക്ക് കാരണമാകുന്ന വാതകം/വാതകങ്ങൾ ഏത്?\n(i) അമോണിയ\n(ii) സൾഫർ ഡൈഓക്സൈഡ്\n(iii) കാർബൺ മോണോക്സൈഡ്\n(iv) നൈട്രജൻ ഡൈഓക്സൈഡ്", options: ["ഇവയെല്ലാം", "(ii) ഉം (iv) ഉം", "(i) ഉം (iii) ഉം", "(i) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായത്/ശരിയായവ ഏത്?\n(i) അന്തരീക്ഷത്തിലെ സ്ട്രാറ്റോസ്ഫിയർ എന്ന പാളിയിലാണ് ഓസോൺ കൂടുതലായി കാണപ്പെടുന്നത്.\n(ii) സെപ്റ്റംബർ-16 അന്താരാഷ്ട്ര ഓസോൺ ദിനമായി ആചരിക്കുന്നു.\n(iii) 1996ൽ രൂപം കൊടുത്ത ലണ്ടൻ പ്രോട്ടോകോൾ (London Protocol) ഓസോൺ പാളിയുടെ ശോഷണത്തിന് കാരണമായ വസ്തുക്കളുടെ നിയന്ത്രണവുമായി ബന്ധപ്പെട്ടുള്ളതാണ്.", options: ["(i) ഉം (ii) ഉം", "(i) മാത്രം", "(iii) മാത്രം", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാർ നൽകുന്ന ഏറ്റവും ഉന്നതമായ സാഹിത്യ പുരസ്ക്കാരം എന്താണ്?", options: ["വള്ളത്തോൾ പുരസ്ക്കാരം", "വയലാർ അവാർഡ്", "എഴുത്തച്ഛൻ പുരസ്ക്കാരം", "ഓടക്കുഴൽ പുരസ്ക്കാരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആദ്യമായി ദേശീയ പുരസ്ക്കാരം നേടിയ മലയാള ചലച്ചിത്രം ഏതാണ്?", options: ["ചെമ്മീൻ", "നീലക്കുയിൽ", "രണ്ടിടങ്ങഴി", "ന്യൂസ്പേപ്പർ ബോയ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'വരിക വരിക സഹജരേ സഹന സമര സമയമായ്' എന്ന പ്രസിദ്ധ ഗാനം ഏത് സമരവുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["ഗുരുവായൂർ സത്യാഗ്രഹം", "നിവർത്തന പ്രക്ഷോഭം", "വൈക്കം സത്യാഗ്രഹം", "പയ്യന്നൂർ സത്യാഗ്രഹം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതു ക്ലാസിക്കൽ നൃത്തമാണ് ജനിച്ച ഗ്രാമത്തിന്റെ പേരിൽ അറിയപ്പെടുന്നത്?", options: ["കുച്ചിപ്പുടി", "കഥകളി", "ഭരതനാട്യം", "മോഹിനിയാട്ടം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "എം.ടി. വാസുദേവൻ നായരുടെ 'രണ്ടാമൂഴം' എന്ന നോവലിലെ പ്രധാന കഥാപാത്രം ആരാണ്?", options: ["അർജുനൻ", "ഭീമസേനൻ", "യുധിഷ്ഠിരൻ", "കർണൻ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2023ലെ ഏകദിന ലോകകപ്പ് ക്രിക്കറ്റ് മത്സരം നടക്കുന്നത് ഏത് രാജ്യത്താണ്?", options: ["ശ്രീലങ്ക", "പാക്കിസ്ഥാൻ", "ഇന്ത്യ", "ഓസ്ട്രേലിയ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യൻ ദേശീയ ടീമിൽ ഇടം നേടിയ മലയാളിതാരമായ മിന്നുമണി ഏതു കായിക ഇനവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["വോളിബോൾ", "ബാസ്ക്കറ്റ് ബോൾ", "ക്രിക്കറ്റ്", "ടെന്നീസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാധനങ്ങളിലെ ദ്വിമാന കോഡിന്റെ വിശദാംശങ്ങൾ സ്കാൻ ചെയ്യാൻ വ്യാപകമായി ഉപയോഗിക്കുന്ന ഇൻപുട്ട് ഉപകരണം ഏതാണ്?", options: ["ബാർകോഡ് റീഡർ", "QR കോഡ് റീഡർ", "MICR", "OCR"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഓപ്പൺ സോഴ്സ് ബ്രൗസർ സോഫ്റ്റ്‌വെയറിന് ഒരു ഉദാഹരണം ———— ആണ്.", options: ["ഇന്റർനെറ്റ് എക്സ്പ്ലോറർ", "നെറ്റ്സ്കേപ്പ് നാവിഗേറ്റർ", "ഓപ്പറ", "മോസില്ല ഫയർഫോക്സ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് നെറ്റ്‌വർക്ക് ഉപകരണം അതിലേക്ക് ബന്ധിപ്പിച്ചിരിക്കുന്ന എല്ലാ നോഡുകളുടെയും വിലാസം സംഭരിക്കുന്നു?", options: ["സ്വിച്ച്", "ഹബ്", "റൂട്ടർ", "ഗേറ്റ്‌വേ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വെബ്പേജിൽ സ്ക്രോളിംഗ് ചിത്രങ്ങളും വാചകവും ഉൾപ്പെടുത്തുന്നതിനുള്ള ഒരു HTML ടാഗ് ———— ആണ്.", options: ["<IMG>", "<SCROLL>", "<MARQUEE>", "<FONT>"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിൽ ഭൂമിശാസ്ത്രപരമായ സൂചന ടാഗ് നേടിയ ഏറ്റവും പുതിയ ഉൽപ്പന്നം ഏതാണ്?", options: ["തിരൂർ വെറ്റില", "നിലമ്പൂർ തേക്ക്", "ആലപ്പി കയർ", "കണ്ണാടിപ്പായ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ ആക്ട് 2012 (Protection of Children from Sexual Offences Act, 2012) പ്രകാരം കുട്ടികൾക്ക് നേരെയുള്ള ലൈംഗികാതിക്രമ കേസുകൾ ആർക്കാണ് റിപ്പോർട്ട് ചെയ്യേണ്ടത്?", options: ["മജിസ്ട്രേറ്റ്", "സ്പെഷ്യൽ ജുവനൈൽ പോലീസ് യൂണിറ്റ്", "ലോക്കൽ പോലീസ്", "ഓപ്ഷൻസ് (B) & (C)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വിവാഹിതയായ ഒരു സ്ത്രീയോട് ലൈംഗികബന്ധം പുലർത്തുന്നത് ക്രിമിനൽ കുറ്റം ആയി കാണുന്ന ഇന്ത്യൻ ശിക്ഷാനിയമത്തിലെ (IPC) ഒരു വകുപ്പ് സ്ത്രീകളോട് വിവേചനപരമായി നിലകൊള്ളുന്നു എന്ന കാരണത്താൽ 27 സെപ്റ്റംബർ 2018ലെ ജോസഫ് ഷൈൻ v. യൂണിയൻ ഓഫ് ഇന്ത്യ എന്ന സുപ്രധാന വിധിയിലൂടെ സുപ്രീം കോടതി അസാധു ആക്കി. ഏതാണ് ആ വകുപ്പ്?", options: ["സെക്ഷൻ 496", "സെക്ഷൻ 497", "സെക്ഷൻ 484", "സെക്ഷൻ 448"], correctOptionIndex: 1 },
  // Q66–Q85 (pages 752–755; Q72=X, Q76=X skipped)
  { subjectCode: "general-knowledge", questionMl: "പട്ടികജാതി-പട്ടികവർഗ (അതിക്രമങ്ങൾ തടയൽ) നിയമം, 1989 (The Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989), ഇന്ത്യൻ ഭരണഘടനയുടെ ഏത് ആർട്ടിക്കിളിൽ പ്രതിപാദിക്കുന്ന പ്രത്യേക തരം വിവേചനത്തിന് എതിരേയുള്ള നിയമമാണ്?", options: ["ആർട്ടിക്കിൾ 12", "ആർട്ടിക്കിൾ 13", "ആർട്ടിക്കിൾ 17", "ആർട്ടിക്കിൾ 18"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം 2005 പ്രകാരം സെൻട്രൽ ഇൻഫർമേഷൻ കമ്മീഷണർമാരുടെ പരമാവധി എണ്ണം എത്ര?", options: ["20", "18", "15", "10"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരളാ സ്റ്റേറ്റ് ഫിലിം ഡെവലപ്മെന്റ് കോർപറേഷൻ (KSFDC) ആരംഭിച്ച ഇന്ത്യയിലെ ആദ്യ ഗവൺമെന്റ് പിന്തുണയോടെയുള്ള ഓടിടി പ്ലാറ്റ്ഫോമിന്റെ (Over-The-Top, OTT platform) പേര്?", options: ["സി സ്പേസ് (CSPACE)", "കെ സ്പേസ് (KSPACE)", "എം സ്പേസ് (MSPACE)", "കേരളാ സ്പേസ് (KeralaSPACE)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ ആക്ട് 2012 (Protection of Children from Sexual Offences Act, 2012) പ്രകാരം, നിയമത്തിന്റെ നടത്തിപ്പ് നിരീക്ഷിക്കാൻ ഏത് അധികാരിയാണ് ഉത്തരവാദി?", options: ["സെൻട്രൽ ബ്യൂറോ ഓഫ് ഇൻവെസ്റ്റിഗേഷൻ", "കുട്ടികളുടെ അവകാശ സംരക്ഷണത്തിനായുള്ള ദേശീയ കമ്മീഷൻ", "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ", "മുകളിൽ പറഞ്ഞവ ഒന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിയമപ്രകാരം നിയമിക്കപ്പെടുന്ന സംരക്ഷണ ഉദ്യോഗസ്ഥന്റെ പങ്ക് എന്താണ്?", options: ["കേസ് ഒത്തുതീർപ്പാക്കുന്നതിന് പരാതിക്കാരിക്കും പ്രതിക്കും ഇടയിൽ മധ്യസ്ഥത വഹിക്കാൻ", "ഒരു കസ്റ്റഡി ഉത്തരവ് പുറപ്പെടുവിക്കാൻ", "ഗാർഹിക സംഭവ റിപ്പോർട്ട് തയ്യാറാക്കുകയും നടപടിക്രമങ്ങളിൽ കോടതിയെ സഹായിക്കുകയും ചെയ്യുക", "സംരക്ഷണ ഉത്തരവുകൾ പുറപ്പെടുവിക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിൽ സമയം 10:10 കാണിക്കുമ്പോൾ മണിക്കൂർ സൂചിയും മിനിട്ട് സൂചിയും തമ്മിലുള്ള കോണളവ് എത്രയായിരിക്കും?", options: ["210°", "115°", "60°", "80°"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ജോലി പൂർത്തിയാക്കാൻ Aയ്ക്ക് 40 ദിവസം വേണം. അതേ ജോലി Aയും Bയും ഒരുമിച്ചു ചെയ്തു തീർക്കുവാൻ 8 ദിവസം മതി എങ്കിൽ ആ ജോലി ഒറ്റയ്ക്ക് ചെയ്തു തീർക്കുന്നതിന് Bക്ക് എത്ര ദിവസം വേണം?", options: ["10", "11", "20", "15"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "R = 9, N = 13, BUS = 39 ആയാൽ PSC = ————", options: ["38", "46", "43", "52"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "9 സംഖ്യകളുടെ ശരാശരി 50 ആണ്. അതിൽ ആദ്യത്തെ 4 സംഖ്യകളുടെ ശരാശരി 49ഉം അവസാനത്തെ 4 സംഖ്യകളുടെ ശരാശരി 52ഉം ആയാൽ അഞ്ചാമത്തെ സംഖ്യ എത്ര?", options: ["48", "45", "46", "50"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രണ്ടു സംഖ്യകളുടെ അംശബന്ധം 4:5ഉം അവയുടെ ലസാഗു 140 ആയാൽ വലിയ സംഖ്യ ഏത്?", options: ["35", "32", "45", "55"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വില കാണുക :\n(1.1)³ − (0.9)³ − (0.2)³", options: ["0.945", "0.547", "1.134", "0.594"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3, 8, 13, .........., 253 എന്ന സമാന്തര ശ്രേണിയുടെ അവസാനത്തെ അക്കത്തിൽ നിന്ന് പിന്നിലേക്ക് ഇരുപതാമത്തെ പദം ഏതാണ്?", options: ["158", "147", "151", "154"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "Aയുടെ 50%ഉം Bയുടെ 30%ഉം തുല്യമായാൽ A, B എന്നിവ തമ്മിലുള്ള അംശബന്ധം എത്ര?", options: ["5:3", "8:5", "3:5", "3:8"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Oh! I just forgot to bring the book.\nIdentify the part of speech of the underlined word. (Oh!)", options: ["Conjunction", "Interjection", "Adverb", "Pronoun"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct pair of prepositions to complete the sentence :\nThe documentary will be screened ———— the Conference Hall ———— the second floor tomorrow.", options: ["‘in’ and ‘on’", "‘at’ and ‘in’", "‘on’ and ‘at’", "‘in’ and ‘at’"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Use the correct tense form to complete the given sentence :\nThey ———— the club a year ago.", options: ["has joined", "joins", "joined", "join"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Fill in the blank using the correct word to complete the idiom :\nA bolt from the ————.", options: ["green", "yellow", "brown", "blue"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Convert the following sentence from active voice into passive voice form and choose the correct answer :\nThey selected him.", options: ["He had been selected by them", "He was selected by them", "He has been selected by them", "He is selected by them"], correctOptionIndex: 1 },
  // Q86–Q100 (pages 756–757)
  { subjectCode: "general-english", questionMl: "Find out the incorrectly spelled word from the options given below :", options: ["Venture", "Entrepreneur", "Sucour", "Etiquette"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Find out the idiom which means, ‘decide or agree to stop doing something’.", options: ["beat around the bush", "hit the nail on the head", "miss the boat", "call it a day"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Which of the following is not a synonym for the word ‘assuage’?", options: ["soothe", "alleviate", "mitigate", "aggravate"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "———— is an example for an onomatopoeic word.", options: ["Dale", "Splash", "Love", "Good"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct conditional clause to complete the sentence.\n————, they would have won the match.", options: ["If they had played well", "If they have played well", "If they played well", "If they play well"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നതിൽ ശരിയായി എഴുതിയ വാക്ക് ഏത്?", options: ["അഗാഥം", "വൃശ്ചിഗം", "വിദ്ഡാൻ", "ശ്രേഷ്ഠം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "മയിൽ എന്ന പദത്തിന്റെ പര്യായപദമല്ലാത്തത് ഏത്?", options: ["ബർഹി", "ശിഖി", "കീരം", "കേകി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "തെറ്റായ അർത്ഥമുള്ള ജോഡി കണ്ടെത്തുക.", options: ["ഭ്രമരം – വണ്ട്", "നവനീതം – പ്രാവ്", "പരഭൃതം – കുയിൽ", "നളിനം – താമര"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "‘ജഗന്നാഥൻ’ പിരിച്ചെഴുതിയാൽ", options: ["ജഗൻ + നാഥൻ", "ജഗത് + നാഥൻ", "ജഗ + നാഥൻ", "ജഗന + നാഥൻ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "‘കഷ്ടപ്പെടുത്തുക’ എന്നർത്ഥം വരുന്ന ശൈലിയേത്?", options: ["ശതകം ചൊല്ലിക്കുക", "ശിങ്കിടി പാടുക", "മല മറിക്കുക", "ചെണ്ട കൊട്ടിക്കുക"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ഒറ്റപ്പദം കണ്ടെത്തുക – ന്യായശാസ്ത്രം പഠിച്ചവൻ", options: ["നൈദേശികൻ", "നൈദാനികൻ", "നൈയായികൻ", "നൈരയികൻ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "നൃപ + ഇന്ദ്രൻ ചേർത്തെഴുതിയാൽ", options: ["നൃപേന്ദ്രൻ", "നൃപയീന്ദ്രൻ", "നൃപിന്ദ്രൻ", "നൃപയിന്ദ്രൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പുല്ലിംഗ-സ്ത്രീലിംഗ ജോഡി കണ്ടെത്തുക.", options: ["ലേഖകൻ – ലേഖക", "സിംഹം – സിംഹിക", "സേവകൻ – സേവക", "യവനൻ – യവനി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "‘അധോമുഖൻ’ എന്ന പദത്തിന്റെ വിപരീതപദം ഏത്?", options: ["ദുർമുഖൻ", "ബഹിർമുഖൻ", "സുമുഖൻ", "ഉന്മുഖൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "തന്നിരിക്കുന്നതിൽ ശരിയായ വാക്യം ഏത്?", options: ["ഈ വസ്തുത പ്രത്യേകിച്ച് എടുത്തു പറയാൻ ഞങ്ങൾ തീരുമാനിച്ചു.", "സമ്മേളനത്തിൽ ഏകദേശം രണ്ടായിരത്തോളം പേർ പങ്കെടുത്തു.", "റോഡിൽ കാണുന്ന സീബ്രാ വരകൾ പദയാത്രികർക്ക് വേണ്ടിയുള്ളതാണ്.", "ഉത്സവാഘോഷങ്ങൾ അതിര് കടക്കുകയും പരിധി ലംഘിക്കുകയും ചെയ്യരുത്."], correctOptionIndex: 2 },
];

const run = async () => {
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB");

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
      titleEn: "Kerala PSC 10th Level Mains / Matron (149/2025-M, 15-Nov-2025) Official Final Key",
      testType: "full_mock",
      subjectId: null,
      questionIds,
      durationMinutes: 90,
      marksPerQuestion: 1,
      negativeMark: 0.33,
      isPublished: true,
      createdBy,
    });
    console.log("Created published MockTest:", test._id.toString());
  } else {
    test.questionIds = questionIds;
    test.durationMinutes = 90;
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
