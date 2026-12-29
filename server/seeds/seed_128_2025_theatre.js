import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2025 (128/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "Store Keeper / Theatre Asst 2025 (128/2025-M) — Official PYQ Mock Test (99 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 719–735, Code A)
// Post: Store Keeper (Main) / Theatre Assistant - 10th Level Mains (16-Oct-2025)
// Official Final Answer Key (page 735, Code A). Duration: 1 hr 30 min (90 min).
// 1 officially deleted question ('X' in Final Key Code A) excluded: Q22.
const QUESTIONS = [
  // Q1–Q23 (pages 721–724; Q22=X skipped)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ്സിന്റെ ലാഹോർ സമ്മേളനവുമായി ബന്ധപ്പെട്ട് എടുത്തിട്ടുള്ള തീരുമാനങ്ങളിൽ ചുവടെയുള്ള ഏതൊക്കെ പ്രസ്താവനകൾ ശരിയാണ് ?\ni. ജവഹർലാൽ നെഹ്റുവിനെ കോൺഗ്രസ്സിന്റെ പ്രസിഡണ്ടായി തിരഞ്ഞെടുത്തു.\nii. കോൺഗ്രസ്സിന്റെ ലക്ഷ്യം പൂർണ്ണ സ്വരാജ് ആണെന്ന് പ്രഖ്യാപിച്ചു.\niii. ഗാന്ധിജിയുടെ നേതൃത്വത്തിൽ സിവിൽ നിയമലംഘന പ്രസ്ഥാനം ആരംഭിക്കാൻ തീരുമാനിച്ചു.", options: ["i മാത്രം ശരി", "ii മാത്രം ശരി", "iii മാത്രം ശരി", "i, ii, iii എന്നിവയെല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ക്വിറ്റിന്ത്യാ സമരവുമായി ബന്ധപ്പെട്ട് ചുവടെ നൽകിയിട്ടുള്ള ഏതൊക്കെ പ്രസ്താവനകൾ ശരിയാണ് ?\ni. പ്രവർത്തിക്കുക അല്ലെങ്കിൽ മരിക്കുക എന്ന മന്ത്രവുമായി സമരരംഗത്തിറങ്ങാൻ ഗാന്ധിജി ജനങ്ങളോട് ആവശ്യപ്പെട്ടു.\nii. ബോംബെയിൽ ചേർന്ന കോൺഗ്രസ് സമ്മേളനമാണ് ക്വിറ്റിന്ത്യാ സമരം തുടങ്ങാൻ തീരുമാനമെടുത്തത്.\niii. ഗാന്ധിജി ഈ സമരത്തെ ‘പിൻതീയ്യതിവെച്ച ചെക്ക്’ എന്ന് വിശേഷിപ്പിച്ചു.", options: ["i മാത്രം ശരി", "ii മാത്രം ശരി", "i, ii മാത്രം ശരി", "iii മാത്രം ശരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മാവോസേതുങ്ങുമായി ബന്ധപ്പെട്ട് ചുവടെ കൊടുത്തിരിക്കുന്ന ഏതൊക്കെ പ്രസ്താവനകൾ ശരിയാണ് ?\ni. 1911-ലെ ചൈനീസ് വിപ്ലവത്തിന്റെ നേതാവായിരുന്നു.\nii. ചൈനീസ് കമ്മ്യൂണിസ്റ്റ് പാർട്ടിയുടെ നേതാവായിരുന്നു.\niii. ലോങ്ങ് മാർച്ചിന്റെ നേതാവായിരുന്നു.\niv. 1949 ഒക്ടോബർ 1-ന് ജനകീയ ചൈനീസ് റിപ്പബ്ലിക്കിന്റെ ചെയർമാനായി സ്ഥാനമേറ്റു.", options: ["i മാത്രം ശരി", "ii, iii, iv മാത്രം ശരി", "ii, iii മാത്രം ശരി", "iii, iv മാത്രം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പഴശ്ശി കലാപവുമായി ബന്ധപ്പെട്ട് ചുവടെ കൊടുത്തിരിക്കുന്ന ഏതൊക്കെ പ്രസ്താവനകൾ ശരിയാണ് ?\ni. കോട്ടയം പ്രദേശത്തെ നികുതി പിരിക്കാനുള്ള അവകാശം പഴശ്ശിയുടെ അമ്മാവനായ കുറുമ്പ്രനാട് രാജക്ക് നൽകിയത് കലാപകാരണമായി.\nii. ഗോത്രവർഗ്ഗക്കാരായ കുറിച്യരുടേയും കുറുമ്പരുടെയും സഹായം കലാപത്തിന് ലഭിച്ചു.\niii. വയനാട്ടിലെ കോൽക്കാരുടെ സഹായത്തോടെ ബ്രിട്ടീഷുകാർ പഴശ്ശിയുടെ താവളം കണ്ടെത്തി.\niv. തിരുവിതാംകൂറിലെ രാജാവായിരുന്നു പഴശ്ശിരാജ.", options: ["i, ii എന്നിവ മാത്രം ശരിയാണ്", "ii, iii എന്നിവ മാത്രം ശരിയാണ്", "iv മാത്രം ശരിയാണ്", "i, ii, iii എന്നിവ മാത്രം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യാ-പാകിസ്ഥാൻ വിഭജനകാലത്തെ ദുരിതങ്ങൾ വിവരിക്കുന്ന “നിശബ്ദതയുടെ മറുവശം” (‘അദർ സൈഡ് ഓഫ് സൈലൻസ്’) എന്ന കൃതി എഴുതിയതാര് ?", options: ["ഉർവശി ഭൂട്ടാലിയ", "അരുന്ധതി റോയ്", "മഹാശ്വേതാദേവി", "സുഭദ്ര കുമാരി ചൗഹാൻ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യൻ ബഹിരാകാശ സഞ്ചാരിയായ ശുഭാൻഷു ശുക്ലയുടെ നേതൃത്വത്തിൽ നടന്ന ബഹിരാകാശ ദൗത്യത്തിന്റെ പേരെന്താണ് ?", options: ["ചന്ദ്രയാൻ", "ഗഗൻയാൻ", "ആക്സിയം 4", "സ്പിരിറ്റ് 4"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദക്ഷിണ അമേരിക്കയുടെ പടിഞ്ഞാറൻ തീരത്ത് കൂടി ഒഴുകുന്ന സമുദ്രജല പ്രവാഹം", options: ["ഹംബൾട്ട് പ്രവാഹം", "ബെൻഗ്വേലാ പ്രവാഹം", "ഒയാഷിയോ പ്രവാഹം", "ഗൾഫ് സ്ട്രീം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് അന്താരാഷ്ട്ര ഉടമ്പടിയാണ് ഓസോൺ ശോഷണത്തിന് കാരണമാവുന്ന ഉത്പന്നങ്ങളുടെ ഉത്പാദനം കുറക്കുന്നതിന് ലക്ഷ്യം വയ്ക്കുന്നത് ?", options: ["ക്യോട്ടോ പ്രോട്ടോക്കോൾ", "പാരീസ് എഗ്രിമെന്റ്", "മോൺട്രിയാൽ പ്രോട്ടോക്കോൾ", "ബേസൽ കൺവെൻഷൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യൻ ഉപഗ്രഹങ്ങൾ തമ്മിൽ ഓർബിറ്റിലുള്ള ഡോക്കിംഗ് വിജയകരമായി നടത്തിയ ദൗത്യം ഏത് പേരിൽ അറിയപ്പെടുന്നു ?", options: ["ആദിത്യ – L1", "SpaDeX", "NISAR", "ചാന്ദ്രയാൻ – 4"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏതാണ് എന്ന് കണ്ടെത്തുക.\ni. സഹാറ മരുഭൂമിയിലെ ഹർമാറ്റൻ കടുത്ത ചൂട് കുറക്കുന്നതിന് സഹായകമാവുന്നു.\nii. ഉത്തരേന്ത്യൻ സമതലങ്ങളിൽ വീശുന്ന ഉഷ്ണക്കാറ്റാണ് ലൂ.\niii. വടക്കേ അമേരിക്കയിലെ റോക്കി പർവ്വത ചരിവിൽ ഫൊൻ ശീതക്കാറ്റ് വീശുന്നു.", options: ["i Only", "i and ii", "i, ii and iii", "i and iii"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചിൽക്കാ തടാകം ഏത് നദി ഡൽറ്റകൾക്കിടയിലാണ് സ്ഥിതി ചെയ്യുന്നത് ?", options: ["ഗോദാവരി – കൃഷ്ണ ഡൽറ്റ", "ഗംഗ – മഹാനദി ഡൽറ്റ", "മഹാനദി – ഗോദാവരി ഡൽറ്റ", "കൃഷ്ണ – കാവേരി ഡൽറ്റ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സർദാർ സരോവർ പദ്ധതിയുടെ ഗുണഭോക്താക്കളായ സംസ്ഥാനങ്ങൾ", options: ["ഗുജറാത്ത്, മഹാരാഷ്ട്ര, മദ്ധ്യപ്രദേശ്, രാജസ്ഥാൻ", "രാജസ്ഥാൻ, കർണ്ണാടക, മഹാരാഷ്ട്ര, ഗുജറാത്ത്", "പഞ്ചാബ്, രാജസ്ഥാൻ, ഗുജറാത്ത്, തെലുങ്കാന", "രാജസ്ഥാൻ, ഗുജറാത്ത്, മദ്ധ്യപ്രദേശ്, ഉത്തർപ്രദേശ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നൽകിയിരിക്കുന്ന സൂചനകളുടെ അടിസ്ഥാനത്തിൽ പദ്ധതിയുടെ പേര് കണ്ടെത്തുക.\n1. നഗരങ്ങളിലെ തൊഴിൽ രഹിതർക്കാണ് ഈ പദ്ധതികൊണ്ടുള്ള പ്രയോജനം.\n2. സ്വയം തൊഴിൽ പ്രോത്സാഹിപ്പിക്കുന്നു.\n3. ദാരിദ്ര്യ നിർമ്മാർജ്ജന പരിപാടിയുടെ ഭാഗമാണ്.", options: ["അന്ത്യോദയ അന്നയോജന", "അന്നപൂർണ്ണ", "സ്വർണ്ണ ജയന്തി ഷഹാരി റോസ്ഗർ യോജന", "ഗ്രാമസമൃദ്ധി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'ദേശീയ തൊഴിലുറപ്പ് പദ്ധതി' പ്രഖ്യാപിക്കപ്പെട്ടത് ഏത് പഞ്ചവത്സര പദ്ധതി കാലത്താണ് ?", options: ["അഞ്ചാം പഞ്ചവത്സര പദ്ധതി", "പത്താം പഞ്ചവത്സര പദ്ധതി", "പന്ത്രണ്ടാം പഞ്ചവത്സര പദ്ധതി", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ‘നീതി ആയോഗിന്റെ’ ലക്ഷ്യമല്ലാത്തത്\ni. വ്യവസായ – സേവന മേഖലകളിൽ സർക്കാർ പങ്കാളിത്തം കുറയ്ക്കുക.\nii. മിശ്രകാർഷിക ഉൽപ്പാദനത്തിലൂടെ കാർഷികമേഖലയെ പുരോഗതിയിലേക്ക് എത്തിക്കുക.\niii. പ്രവാസി ഇന്ത്യക്കാരുടെ സേവനം സാമ്പത്തിക-സാങ്കേതിക വളർച്ചയ്ക്ക് ഉപയോഗപ്പെടുത്തുക.\niv. ആഗോള മാറ്റങ്ങളുടെയും വിപണിശക്തികളുടെയും ഇടപെടലുകൾ നേരിടാൻ രാജ്യത്തെ പ്രാപ്തമാക്കുക.", options: ["i", "i, ii", "i, ii, iii", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പന്ത്രണ്ടാം പഞ്ചവത്സര പദ്ധതിയുടെ ലക്ഷ്യം", options: ["സ്ത്രീ ശാക്തീകരണം", "ദാരിദ്ര്യ നിർമ്മാർജ്ജനം", "സ്വയംപര്യാപ്തത", "സുസ്ഥിര വികസനം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സ്വർണ്ണ നിക്ഷേപം ഏറ്റവും കൂടുതലുള്ള കോളാർ സ്വർണ്ണ ഖനികൾ സ്ഥിതിചെയ്യുന്ന സംസ്ഥാനം", options: ["മധ്യപ്രദേശ്", "ബീഹാർ", "കർണ്ണാടക", "തെലുങ്കാന"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആഗോളവൽക്കരണം ഒരു നയമല്ല, ഒരു പ്രതിഭാസമാണ് എന്ന അഭിപ്രായം ആരുടേതാണ് ?", options: ["അമർത്യസെൻ", "ജെ. എം. കെയ്ൻസ്", "മൻമോഹൻ സിങ്ങ്", "ജോസഫ് ഷുംപീറ്റർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "‘ലെയ്സസ് ഫെയർ’ എന്ന തിയറിയുടെ ഉപജ്ഞാതാവ്", options: ["കാൾ മാർക്സ്", "ആഡംസ്മിത്ത്", "അമർത്യസെൻ", "ജെ. ബി. സേ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനാ നിർമ്മാണസമിതിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\ni. ഭരണഘടനാ നിർമ്മാണ സഭ എന്ന ആശയം മുന്നോട്ടുവച്ചത്, M.N. റോയ് (1934) ആണ്.\nii. ആദ്യസമ്മേളനം നടന്നത് 1946 ഡിസംബർ 9-നാണ്.\niii. ഭരണഘടന എഴുതി തയ്യാറാക്കി അംഗീകാരം ലഭിച്ചത് 1949 നവംബർ 26-നാണ്.\niv. സഭയുടെ ആദ്യത്തെ പ്രസിഡന്റ് Dr. രാജേന്ദ്ര പ്രസാദ് ആയിരുന്നു.", options: ["i, ii and iv", "i and ii", "i, ii and iii", "i, ii, iii and iv"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ജവഹർലാൽ നെഹ്റു ഭരണഘടനാ നിർമ്മാണ സമിതിയുടെ അസംബ്ലിയിൽ അവതരിപ്പിച്ച ലക്ഷ്യപ്രമേയത്തിന്റെ അടിസ്ഥാനത്തിൽ തയ്യാറാക്കിയ ഭരണഘടനയുടെ ഭാഗം ഏത് ?", options: ["നിർദേശകതത്ത്വങ്ങൾ", "ആമുഖം", "മൗലിക അവകാശങ്ങൾ", "മൗലിക കടമകൾ"], correctOptionIndex: 1 },
  // Q22 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക.\n1. ഹേബിയസ്കോർപ്പസ് — A. എന്ത് അധികാരത്തിൽ ?\n2. മാൻഡമസ് — B. ശരീരം ഹാജരാക്കുക\n3. ക്വോവാറന്റോ — C. ഞങ്ങൾ ആജ്ഞാപിക്കുന്നു\n4. പ്രൊഹിബിഷൻ — D. റദ്ദാക്കുക", options: ["1 – B, 2 – A, 3 – C, 4 – D", "1 – B, 2 – A, 3 – D, 4 – C", "1 – B, 2 – C, 3 – D, 4 – A", "1 – B, 2 – C, 3 – A, 4 – D"], correctOptionIndex: 3 },
  // Q24–Q70 (pages 725–730)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ വകുപ്പ് 44 ഉൾപ്പെട്ടിരിക്കുന്നത് ഭരണഘടനയുടെ ഏത് തത്ത്വങ്ങളിലാണ് ?", options: ["മൗലിക കർത്തവ്യങ്ങളിൽ", "സുപ്രീംകോടതിയുടെ അധികാരത്തിൽ", "ഗവർണ്ണറുടെ അധികാരം", "നിർദ്ദേശകതത്ത്വങ്ങളിൽ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ചേരുംപടി ചേർക്കുക.\n1. ഇന്ത്യയുടെ മുഖ്യ തിരഞ്ഞെടുപ്പ് കമ്മീഷണർ — A. ആർ. വെങ്കിട്ടരമണി\n2. കേന്ദ്രപ്രതിരോധ മന്ത്രി — B. ഗ്യാനേഷ്കുമാർ\n3. ഇന്ത്യയുടെ അറ്റോർണിജനറൽ — C. ഓം ബിർള\n4. ലോകസഭാ സ്പീക്കർ — D. രാജ്നാഥ് സിങ്", options: ["1 – B, 2 – D, 3 – A, 4 – C", "1 – B, 2 – A, 3 – C, 4 – D", "1 – A, 2 – B, 3 – C, 4 – D", "1 – A, 2 – C, 3 – B, 4 – D"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "BNSS ന്റെ പൂർണ്ണരൂപം ഏത് ?", options: ["ഭാരതീയ ന്യായ സുരക്ഷാ സംഹിത", "ഭാരതീയ നാഗരിക് സാമൂഹ്യ സംഹിത", "ഭാരതീയ നാഗരിക് സുരക്ഷാ സംഹിത", "ഭാരതീയ നഗര സ്റ്റേറ്റ് സ്കീം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാമൂഹ്യ നീതി വകുപ്പ് നടപ്പിലാക്കിയ പ്രതിഭാപദ്ധതി ഏത് വിഭാഗത്തിന്റെ ക്ഷേമത്തിനായുള്ളതാണ് ?", options: ["രക്ഷകർത്താക്കൾ നഷ്ടപ്പെട്ട പെൺകുട്ടിയ്ക്ക് വേണ്ടി", "ട്രാൻസ്ജെൻഡർ വ്യക്തികൾക്ക് വേണ്ടി", "വിധവകളുടെ ക്ഷേമത്തിനായി", "വികലാംഗരുടെ പുനരധിവാസത്തിനായി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളസർക്കാരിന്റെ അഡ്മിനിസ്ട്രേറ്റീവ് കേഡറായ കേരള അഡ്മിനിസ്ട്രേറ്റീവ് സർവ്വീസ് (KAS) ആരംഭിച്ചത് എന്നുമുതൽ ?", options: ["2018-ൽ", "2019-ൽ", "2020-ൽ", "2017-ൽ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ കണക്ക് അനുസരിച്ച്, കേന്ദ്ര സ്റ്റാറ്റിസ്റ്റിക്സ് ആൻഡ് പ്രോഗ്രാം ഇംപ്ലിമെന്റേഷൻ മന്ത്രാലയം തയ്യാറാക്കിയ റിപ്പോർട്ട് പ്രകാരം, തൊഴിലില്ലായ്മ നിരക്ക് ഏറ്റവും കൂടിയ സംസ്ഥാനം ഏത് ?", options: ["ഗുജറാത്ത്", "ഉത്തർപ്രദേശ്", "കേരളം", "തമിഴ്നാട്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള കർഷക കടാശ്വാസ കമ്മീഷൻ ________ വർഷം രൂപീകരിക്കുകയും അതിന്റെ ആസ്ഥാനം സ്ഥിതിചെയ്യുന്നത് ________ സ്ഥലത്തുമാണ്.", options: ["2006, തിരുവനന്തപുരം", "2007, എറണാകുളം", "2009, മലപ്പുറം", "2007, തിരുവനന്തപുരം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിയമബില്ലിൽ ഒപ്പുവച്ച രാഷ്ട്രപതി ആര് ?", options: ["K.R. നാരായണൻ", "പ്രതിഭാ പാട്ടീൽ", "A.P.J. അബ്ദുൾ കലാം", "പ്രണബ് മുഖർജി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റി (SDMA) ഒരു __________ സ്ഥാപനമാണ്.", options: ["ഭരണഘടനാ സ്ഥാപനം (Constitutional Body)", "നിയമാനുസൃത സ്ഥാപനം (Statutory Body)", "എക്സിക്യൂട്ടീവ് സ്ഥാപനം", "ഇതൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അട്ടപ്പാടിയിലെ പട്ടികവർഗ്ഗക്കാരുടെ പരമ്പരാഗത കൃഷി പുനരുജ്ജീവിപ്പിക്കാൻ കൃഷിവകുപ്പും പട്ടികവർഗ്ഗ വികസനവകുപ്പും സംയുക്തമായി നടപ്പിലാക്കിയ പദ്ധതി ഏത് ?", options: ["മില്ലറ്റ് വില്ലേജ് പദ്ധതി", "സ്വയംപ്രഭ പദ്ധതി", "അനന്യം പദ്ധതി", "വിജയാമൃതം പദ്ധതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യനിൽ രക്തം കട്ടപിടിക്കാനാവശ്യമായ വിറ്റാമിനേത് ?", options: ["വിറ്റാമിൻ കെ", "വിറ്റാമിൻ ഡി", "വിറ്റാമിൻ സി", "വിറ്റാമിൻ എ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലോകാരോഗ്യ ദിനമായി ആചരിക്കുന്നത്", options: ["ഡിസംബർ – 7", "ഒക്ടോബർ – 7", "നവംബർ – 7", "ഏപ്രിൽ – 7"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ജൈവ വൈവിധ്യമെന്ന നാമം ജനകീയമാക്കിയ സാമൂഹ്യ ജീവശാസ്ത്രജ്ഞനാണ്", options: ["എഡ്വേർഡ് ജെന്നർ", "എഡ്വേർഡ് വിൽസൺ", "അലക്സാണ്ടർ വോൺ ഹംബോൾട്ട്", "അലക്സാണ്ടർ ഫ്ലെമ്മിങ്ങ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യ ശരീരത്തിലെ ഏറ്റവും നീളം കൂടിയ അസ്ഥിയേത് ?", options: ["ഫീമർ", "ഫിബുല", "ഹ്യൂമെറസ്", "റേഡിയസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മലേറിയ ഉണ്ടാക്കുന്ന രോഗാണുവേത് ?", options: ["മൈക്കോ പ്ലാസ്മ", "മൈക്കോ ബാക്ടീരിയം", "പ്ലാസ്മോഡിയം", "റിട്രോ വൈറസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ പോളിജെനിക് പാരമ്പര്യത്തിനുദാഹരണമേത് ?", options: ["മനുഷ്യ രക്ത ഗ്രൂപ്പുകൾ", "പയർ ചെടിയുടെ പൂവിന്റെ നിറം", "മനുഷ്യ മൂക്കിന്റെ ആകൃതി", "മനുഷ്യ ത്വക്കിന്റെ നിറം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് മന്ത്രിസഭയുടെ കീഴിലാണ് ഇന്ത്യാ സെമികണ്ടക്ടർ മിഷൻ (ഐ. എസ്. എം.) പ്രവർത്തിക്കുന്നത് ?", options: ["സയൻസ് ആന്റ് ടെക്നോളജിയുടെ മന്ത്രിസഭ", "ഇലക്ട്രോണിക്സിന്റെയും ഇൻഫോർമേഷൻ ടെക്നോളജിയുടെയും മന്ത്രിസഭ", "കൊമേഴ്സിന്റെയും വ്യവസായത്തിന്റെയും മന്ത്രിസഭ", "ഹെവി വ്യവസായങ്ങളുടെ മന്ത്രിസഭ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ ഐ. സി. സി. ചാമ്പ്യൻസ് ട്രോഫി ക്രിക്കറ്റ് മൽസരം ജയിച്ച രാജ്യമേത് ?", options: ["ഇന്ത്യ", "ഓസ്ട്രേലിയ", "ന്യൂസിലന്റ്", "ശ്രീലങ്ക"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ആകാശം നീല നിറത്തിൽ കാണുവാൻ കാരണമായ പ്രകാശത്തിന്റെ പ്രതിഭാസം ഏതാണ് ?", options: ["അപവർത്തനം", "പ്രകീർണ്ണനം", "വിസരണം", "പ്രതിപതനം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "25 kg മാസുള്ള ഒരു വസ്തു ഭൂഗുരുത്വാകർഷണബലത്താൽ നിർബാധം താഴേയ്ക്ക് പതിക്കുമ്പോൾ അതിന്റെ ഭാരം എത്രയായിരിക്കും ?", options: ["25 N", "25 kgwt", "245 N", "പൂജ്യം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കർണാടകയിലെ ബിജാപൂരിലുള്ള ഗോൾഗുമ്പസ് എന്ന മർമര ഗോപുരത്തിനുള്ളിൽ ഒരു ചെറിയ ശബ്ദം ഉണ്ടാക്കുകയാണെങ്കിൽ പോലും ആ ശബ്ദം ഗാലറിക്കുള്ളിൽ ആവർത്തിച്ച് കേൾക്കാം. ഇതിന് കാരണം ശബ്ദത്തിന്റെ ഏത് പ്രതിഭാസമാണ് ?", options: ["അനുരണനം", "പ്രതിധ്വനി", "പ്രതിപതനം", "അപവർത്തനം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സ്പെയിസിൽ പോയ ആദ്യത്തെ ഇന്ത്യക്കാരൻ ആരാണ് ?", options: ["ശുഭാംശു ശുക്ല", "രാകേഷ് ശർമ്മ", "കൽപന ചൗള", "സുനിത വില്യംസ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "റഷ്യയിലെ വ്യോമത്താവളത്തിൽ യുക്രൈൻ നടത്തിയ ഡ്രോൺ ആക്രമണത്തിന് നൽകിയ പേര് എന്താണ് ?", options: ["ഓപ്പറേഷൻ സ്പൈഡേഴ്സ് വെബ്", "ഓപ്പറേഷൻ സിന്ദൂർ", "ഓപ്പറേഷൻ മിഡ്നൈറ്റ് ഹാമർ", "ഓപ്പറേഷൻ ട്രൂ പ്രോമിസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ജലത്തിൽ പി എച്ച് മൂല്യം ഏറ്റവും കൂടുതൽ കാണിക്കുന്ന ലവണമെത് ?", options: ["പൊട്ടാസ്യം ക്ലോറൈഡ്", "സോഡിയം ക്ലോറൈഡ്", "സോഡിയം കാർബണേറ്റ്", "കോപ്പർ സൾഫേറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചൂടാക്കുമ്പോൾ നൈട്രജൻ വാതകം പുറത്തുവിടുന്ന സംയുക്തമേത് ?", options: ["സോഡിയം നൈട്രേറ്റ്", "സിൽവർ നൈട്രേറ്റ്", "ബേരിയം നൈട്രേറ്റ്", "അമോണിയം നൈട്രേറ്റ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ രൂപാന്തരം കാണിക്കാത്ത മൂലകമേത് ?", options: ["നൈട്രജൻ", "ബിസ്മത്ത്", "ആന്റിമണി", "ആർസെനിക്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ൽ ഉദ്ഘാടനം ചെയ്ത ഇന്ത്യയിലെ ആദ്യത്തെ കേബിൾ റെയിൽവേ പാലം", options: ["ചെനാബ് പാലം", "പാമ്പൻ പാലം", "ആൻജിഘട്ട്", "സുദർശൻ സേതു"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ ഐ. സി. സി. ലോകടെസ്റ്റ് ചാമ്പ്യൻഷിപ്പ് കിരീടം നേടിയ ടീമിന്റെ പ്ലയർ ഓഫ് ദി മാച്ച് ആര് ?", options: ["സ്റ്റീവ് സ്മിത്ത്", "പാറ്റ്കമിൻസ്", "എയ്ഡൻ മാർക്രം", "വിയാൻ മുൾഡർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി തെരഞ്ഞെടുക്കുക.\ni. അയ്യങ്കാളി — സാധുജനപരിപാലന സംഘം\nii. വാഗ്ഭടാനന്ദൻ — പ്രത്യക്ഷരക്ഷാ ദൈവസഭ\niii. ശ്രീനാരായണഗുരു — ശ്രീനാരായണ ധർമ്മപരിപാലന യോഗം", options: ["i and ii മാത്രം", "i and iii മാത്രം", "ii മാത്രം", "എല്ലാം ശരിയാണ് (i, ii and iii)"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "‘എഴുത്തച്ഛൻ പുരസ്ക്കാരം’വുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന ഏത് ?\ni. കേരള സർക്കാരിന്റെ ഏറ്റവും വലിയ സാഹിത്യ ബഹുമതിയാണ് എഴുത്തച്ഛൻ പുരസ്ക്കാരം.\nii. 5 ലക്ഷം രൂപയും പ്രശസ്തി പത്രവും ശില്പവും അടങ്ങുന്നതാണ് അവാർഡ്.\niii. 2024-ലെ എഴുത്തച്ഛൻ പുരസ്ക്കാരം ലഭിച്ചത് ശൂരനാട് കുഞ്ഞൻപിള്ളയ്ക്കാണ്.", options: ["i മാത്രം", "i and ii മാത്രം", "iii മാത്രം", "ii and iii"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ പ്രധാന ആഘോഷങ്ങളെക്കുറിച്ച് താഴെക്കൊടുക്കുന്നു. ശരിയായവ കണ്ടെത്തുക.\ni. തിരുവാതിര — ധനുമാസത്തിലെ തിരുവാതിര നക്ഷത്രത്തിൽ ആഘോഷിക്കുന്നു\nii. ഓണം — കേരളത്തിന്റെ ദേശീയോത്സവം\niii. വിഷു — പുതുവർഷാരംഭത്തേയും പ്രകൃതിയുടെ ഉണർവിനേയും സൂചിപ്പിക്കുന്നു", options: ["i മാത്രം", "എല്ലാം ശരിയാണ് (i, ii and iii)", "ii മാത്രം", "iii മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ പാരീസ് ഒളിമ്പിക്സിന്റെ സമാപന ചടങ്ങിൽ ഇന്ത്യൻ പതാകയേന്തിയത് ?\ni. പി. വി. സിന്ധു, പി. ടി. ഉഷ\nii. പി. ആർ. ശ്രീജേഷ്, മനുഭാക്കർ\niii. നീരജ് ചോപ്ര, പി. വി. സിന്ധു", options: ["ii and iii മാത്രം", "i and iii മാത്രം", "i മാത്രം", "ii മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കെ. ആർ. മീരയുടെ കൃതികളിൽ ഉൾപ്പെടാത്തത് ഏത് ?\ni. ആരാച്ചാർ, മീരാസാധു, ആ മരത്തേയും മറന്നു മറന്നു ഞാൻ\nii. ആവേ മരിയ, ഓർമ്മയുടെ ഞരമ്പ്, ഗില്ലറ്റിൻ\niii. അമാവാസി, ഗസൽ, മാനസാന്തരം", options: ["iii മാത്രം", "i, ii and iii", "i and iii", "i and ii മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "‘ഓപ്പറേഷൻ സിന്ദൂറു’മായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏവ ?\ni. ജമ്മു-കാശ്മീരിലെ പഹൽഗാം ഭീകരാക്രമണത്തിന് ഇന്ത്യ നൽകിയ തിരിച്ചടിയാണ് ‘ഓപ്പറേഷൻ സിന്ദൂർ’.\nii. 2025-മെയ് 7-ന് ആയിരുന്നു ഇത് നടന്നത്.\niii. ഈ ആക്രമണത്തിൽ ഇന്ത്യൻ കര, വ്യോമ, നാവികസേനകൾ പങ്കെടുത്തു.", options: ["i മാത്രം", "iii മാത്രം", "എല്ലാം ശരിയാണ് (i, ii and iii)", "ഒന്നും ശരിയല്ല"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "യു. എൻ. സുസ്ഥിരവികസന റിപ്പോർട്ട് റാങ്കിംഗ് 2025-ൽ ഉൾപ്പെട്ട രാജ്യങ്ങളുടെ പട്ടിക ചുവടെ ചേർക്കുന്നു. ശരിയായത് കണ്ടെത്തുക.\ni. ഒന്നാം സ്ഥാനം — ഫിൻലാൻഡ്\nii. രണ്ടാം സ്ഥാനം — സ്വീഡൻ\niii. മൂന്നാം സ്ഥാനം — ഇന്ത്യ", options: ["iii മാത്രം", "ii മാത്രം", "i മാത്രം", "i and ii മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏത് ?\ni. ഒരു സോഫ്റ്റ്‌വെയറിന്റെ കോപ്പീസ് വിതരണം ചെയ്യുന്നതിനുള്ള ഫ്രീഡം, ഫ്രീ സോഫ്റ്റ്‌വെയർ ഫൗണ്ടേഷന്റെ ഫ്രീഡം 2-ൽ ആണ് ഉൾപ്പെടുത്തിയിരിക്കുന്നത്.\nii. ഒരു സോഫ്റ്റ്‌വെയർ വാങ്ങുന്നതിനു മുമ്പ് ചില ഭാഗങ്ങൾ മാത്രം ഉപയോഗിച്ചു നോക്കി വാങ്ങുവാൻ കഴിയുന്ന സോഫ്റ്റ്‌വെയേഴ്സിനെ ആണ് ഷെയർവെയർ എന്ന് പറയുന്നത്.\niii. GNU/LINUX സോഫ്റ്റ്‌വെയർ ഫ്രീ ആൻഡ് ഓപ്പൺ സോഴ്സ് സോഫ്റ്റ്‌വെയറിനു ഉദാഹരണമാണ്.", options: ["എല്ലാം ശരിയാണ്", "i മാത്രം ശരി", "ii, iii മാത്രം ശരിയാണ്", "എല്ലാം തെറ്റാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന നെറ്റ്‌വർക്കിനെ കുറിച്ചുള്ള പ്രസ്താവനകളിൽ ശരിയല്ലാത്തത് ഏതാണ് ?\ni. ഡിജിറ്റൽ സിഗ്നലുകളെ അനലോഗ് സിഗ്നലുകളാക്കി മാറ്റാൻ മോഡം ഉപയോഗിക്കുന്നു.\nii. സിഗ്നലുകളെ പുനർ നിർമ്മിക്കുവാൻ വേണ്ടി റിപ്പീറ്റേഴ്സ് ഉപയോഗിക്കുന്നു.\niii. ഒരു സ്കൂൾ കാമ്പസ് പരിധിയിൽ വരുന്ന നെറ്റ്‌വർക്ക് മെട്രോപൊളിറ്റൻ ഏരിയ നെറ്റ്‌വർക്ക് ആണ്.", options: ["i, ii", "i, ii, iii", "iii", "i, ii"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "വിത്തുകളുടെ ഉത്പാദന, വിതരണ ശൃംഖല ഫലപ്രദമായി നിരീക്ഷിക്കാനും, വിത്തുകൾ പ്രവേശനസ്ഥാനത്ത് നിന്നൊരു കർഷകന് എത്തുന്നതുവരെ പൂർണ്ണമായി പിന്തുടരാനും കഴിയുന്ന ഒരു ഡിജിറ്റൽ ഇക്കോസിസ്റ്റം ഭാരത സർക്കാർ 2023-ൽ തുടങ്ങിയിട്ടുണ്ട്. അതിന്റെ പേര്", options: ["സാഥി", "ഹരിതം", "നൻമ", "പച്ച"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "സൈബർ ക്രൈം ഇരകൾക്ക് ജൂറിസ്ഡിക്ഷൻ പരിമിതികൾ മറികടന്ന് ഓൺലൈനായി FIR നൽകാൻ കഴിയുന്ന ഭാരത സർക്കാർ സംരംഭം", options: ["o-FIR", "e-FIR", "e-Zero FIR", "Online FIR"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സെർവർ സൈഡ് സ്ക്രിപ്റ്റിങ് ഭാഷകൾക്ക് ഒരു ഉദാഹരണം ഏതാണ് ?", options: ["Perl", "C++", "Java", "BASIC"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മുതിർന്ന പൗരന്മാരുടെ സംരക്ഷണത്തിനായി മാത്രം നടപ്പിലാക്കിയ നിയമനിർമ്മാണം", options: ["മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും പരിപാലനവും ക്ഷേമവും സംബന്ധിച്ച നിയമം, 2007", "സീനിയർ സിറ്റിസൺസ് ആക്ട്, 2007", "മുതിർന്ന പൗരന്മാരുടെ സംരക്ഷണ നിയമം, 2007", "മുകളിൽ പറഞ്ഞവ ഒന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ എന്താണ് \"ഉപഭോക്തൃ അവകാശങ്ങളിൽ\" ഉൾപ്പെടുന്നത് ?", options: ["ജീവനും സ്വത്തിനും അപകടകരമായ വസ്തുക്കളുടെ വിപണനത്തിനെതിരെ സംരക്ഷണം ലഭിക്കാനുള്ള അവകാശം", "അന്യായമായ വ്യാപാര രീതിക്കെതിരെ പരിഹാരം തേടാനുള്ള അവകാശം", "ഉപഭോക്തൃ അവബോധത്തിനുള്ള അവകാശം", "മുകളിലുള്ളതെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ എന്താണ് ശരി ?\nA) കേന്ദ്ര വിവരാവകാശ ഓഫീസറെ പ്രധാനമന്ത്രി നിയമിക്കും\nB) ലോക്സഭയിലെ പ്രതിപക്ഷ നേതാവിന്റെ ശുപാർശ പ്രകാരമാണ് കേന്ദ്ര വിവരാവകാശ ഓഫീസറെ നിയമിക്കുന്നത്\nC) രാജ്യസഭയിലെ പ്രതിപക്ഷ നേതാവിന്റെ ശുപാർശ പ്രകാരമാണ് കേന്ദ്ര വിവരാവകാശ ഓഫീസറെ നിയമിക്കുന്നത്\nD) മുകളിലുള്ളതെല്ലാം", options: ["കേന്ദ്ര വിവരാവകാശ ഓഫീസറെ പ്രധാനമന്ത്രി നിയമിക്കും", "ലോക്സഭയിലെ പ്രതിപക്ഷ നേതാവിന്റെ ശുപാർശ പ്രകാരമാണ് കേന്ദ്ര വിവരാവകാശ ഓഫീസറെ നിയമിക്കുന്നത്", "രാജ്യസഭയിലെ പ്രതിപക്ഷ നേതാവിന്റെ ശുപാർശ പ്രകാരമാണ് കേന്ദ്ര വിവരാവകാശ ഓഫീസറെ നിയമിക്കുന്നത്", "മുകളിലുള്ളതെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ലൈംഗിക കുറ്റകൃത്യങ്ങളിൽ നിന്ന് കുട്ടികളെ സംരക്ഷിക്കുന്നതിനുള്ള നിയമം നടപ്പിലാക്കിയ വർഷം", options: ["2011", "2013", "2012", "2014"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഏത് നിയമമാണ് ദേശീയ ന്യൂനപക്ഷ കമ്മീഷന്റെ ഭരണഘടനയ്ക്ക് വ്യവസ്ഥ ചെയ്യുന്നത് ?", options: ["നാഷണൽ കമ്മീഷൻ ഫോർ മൈനോറിറ്റീസ് ആക്ട്, 1992", "ഇന്ത്യൻ ന്യൂനപക്ഷ നിയമം, 1992", "1992-ലെ സംസ്ഥാന ന്യൂനപക്ഷ കമ്മീഷൻ നിയമം", "മുകളിൽ പറഞ്ഞവ ഒന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഏതാണ് ദേശീയ പ്രതിസന്ധി മാനേജ്മെന്റ് കമ്മിറ്റിയുടെ ഭരണഘടനയ്ക്ക് വ്യവസ്ഥ ചെയ്യുന്നത് ?", options: ["ദേശീയ ദുരന്ത നിവാരണ അതോറിറ്റി നിയമം, 2005", "ദേശീയ അടിയന്തര നിയമം, 2005", "ദുരന്തനിവാരണ നിയമം, 2005", "മുകളിൽ പറഞ്ഞവ ഒന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025 ഓഗസ്റ്റിൽ യുവാക്കളുടെ തൊഴിൽ വർദ്ധിപ്പിക്കുന്നതിനായി കേന്ദ്ര സർക്കാർ ആരംഭിച്ച പദ്ധതി.", options: ["പ്രധാനമന്ത്രി യുവ യോജന", "പ്രധാനമന്ത്രി വികസിത് ഭാരത് റോസ്ഗർ യോജന", "പ്രധാനമന്ത്രി കൗശൽ വികാസ് യോജന", "യുവജന കൗമാര വികസനത്തിനായുള്ള ദേശീയ പരിപാടി"], correctOptionIndex: 1 },
  // Q71–Q100 (pages 731–733)
  { subjectCode: "arithmetic-mental-ability", questionMl: "7 സംഖ്യകളുടെ ശരാശരി 31 ആണ്. 39 എന്ന സംഖ്യ കൂടി ചേർത്താൽ 8 സംഖ്യകളുടെ ശരാശരി എത്രയാണ് ?", options: ["35", "36", "33", "32"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5 / (1 − √3) =", options: ["(5/2)(1 + √3)", "(5/2)(√3 − 1)", "(-5/2)(1 + √3)", "(5/2)(1 − √3)"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വൃത്താകൃതിയിലുള്ള ഒരു കളിസ്ഥലത്തിന്റെ വ്യാസം 49 മീ. ആണ്. മീറ്ററിനു 40 പൈസ നിരക്കിൽ കളിസ്ഥലത്തിനു ചുറ്റും വേലി കെട്ടുന്നതിനുള്ള ചെലവ് എത്ര രൂപയാണ് ?", options: ["61.60 രൂപ", "62.30 രൂപ", "65.10 രൂപ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "12% കിഴിവ് ലഭിച്ച ശേഷം ഒരാൾ 330 രൂപയ്ക്ക് ഒരു സൈക്കിൾ വാങ്ങുന്നു. എങ്കിൽ സൈക്കിളിന്റെ അടയാളപ്പെടുത്തിയ വില എത്രയാണ് ?", options: ["375 രൂപ", "385 രൂപ", "345 രൂപ", "355 രൂപ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(81)⁻⁴ ÷ (729)²⁻ˣ = 9⁴ˣ എങ്കിൽ x =", options: ["−12", "−14", "−16", "−10"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രണ്ട് സംഖ്യകളുടെ ല.സാ.ഗു ഉം ഉസാഘയും യഥാക്രമം 108 ഉം 9 ഉം ആണ്. രണ്ട് സംഖ്യകളിൽ ഒന്ന് 27 ആണെങ്കിൽ മറ്റേ സംഖ്യ കണ്ടെത്തുക.", options: ["45", "36", "42", "34"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഇന്ന് തിങ്കളാഴ്ചയാണെങ്കിൽ 75 ദിവസങ്ങൾക്ക് ശേഷം ആഴ്ചയിലെ ഏത് ദിവസമാണ് ?", options: ["ചൊവ്വ", "തിങ്കൾ", "ഞായർ", "ശനി"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2, 8, 18, 32, _____", options: ["64", "68", "56", "50"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A 729, G 343, ______, S 27", options: ["N 225", "M 225", "M 125", "N 125"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "7 + 0.7 + 0.007 + 0.0007 =", options: ["7.7077", "7.0777", "7.7707", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Give the correct verb form.\nSeven hundred rupees ______ too much for this sari.", options: ["is", "are", "has", "has been"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the best antonym for thrifty.", options: ["deceit", "extravagant", "turbulent", "baffled"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Remember to switch off the fan, ______ ?\nChoose the appropriate tag.", options: ["Won't you ?", "Did you ?", "Doesn't he ?", "Haven't you ?"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct preposition.\nWe celebrate Independence Day ______ 15 August.", options: ["in", "on", "at", "by"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "She was mending socks.\nChoose the correct passive form.", options: ["Socks are mending by her", "Socks were mended by her", "Socks were being mended by her", "Socks have been mended by her"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: 'The meaning of the idiom "at sixes and sevens" is', options: ["Achieve two results with one effort", "In a state of confusion", "Be highly successful", "Do everything one can"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correctly spelled word.", options: ["Circumlocution", "Pavilien", "Drowcy", "Perenniel"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: 'Mrs. Kamala said to Raju, “Place the dishes on the table”.\nChoose the most appropriate indirect speech.', options: ["Mrs. Kamala asked Raju to place the dishes on the table.", "Mrs. Kamala told Raju that he placed the dishes on the table.", "Mrs. Kamala asked Raju that he could place the dishes on the table.", "Mrs. Kamala told Raju that he had placed the dishes on the table."], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: 'The meaning of the word “alma mater” is', options: ["Master piece", "The university, school or college that one formerly attended", "In the memory of", "Jovial companion"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "I can't ______ my roommate's messiness.\nFill in the blank using the correct phrasal verb.", options: ["Put off", "Put up with", "Put on", "Put out"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'ഓശ' എന്ന വാക്കിന്റെ സമാനാർത്ഥം വരുന്ന പദം ഏത് ?", options: ["ദോഷം", "ശബ്ദം", "വാക്ക്", "പരിഹാരം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "പക്ഷി എന്നർത്ഥം വരാത്ത പദം ഏത് ?", options: ["വിഹഗം", "പത്രി", "ദ്വിജം", "ശകുന്തം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "അയയ്ക്കുന്നയാൾ എന്നർത്ഥം വരുന്ന പദം ഏത് ?", options: ["പ്രേഷകൻ", "പ്രേക്ഷകൻ", "പ്രേഷിതൻ", "പ്രേക്ഷിതൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ബഹുവചന രൂപമായി വരാത്ത പദം ഏത് ?", options: ["ഗുരുക്കൾ", "വധുക്കൾ", "പിതാക്കൾ", "കുഞ്ഞുങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നതിൽ ശരിയായ പദം ഏത് ?", options: ["മഠയൻ", "മടയൻ", "മധയൻ", "മഢയൻ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "Castle in the air എന്ന ഇംഗ്ലീഷ് ശൈലിയുടെ വിവർത്തനമേത് ?", options: ["ആകാശഗോപുരം", "ആകാശവിസ്മയം", "ആകാശക്കോട്ട", "ആകാശഗോളം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "സർവ്വജ്ഞൻ എന്ന വാക്കിന്റെ വിപരീതപദം ഏത് ?", options: ["അവിജ്ഞൻ", "അനഭിജ്ഞൻ", "കിഞ്ചിജ്ഞൻ", "അവജ്ഞൻ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "പൊൻ + കുടം – ചേർത്തെഴുതുക.", options: ["പൊൻകുടം", "പൊർക്കുടം", "പൊങ്കുടം", "പൊൽക്കുടം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "പഠിത്തമവസാനിപ്പിക്കുക എന്നർത്ഥം വരുന്ന ശൈലി ഏത് ?", options: ["ഏട്ട് കെട്ടുക", "ധനാശി പാടുക", "ഭരതവാക്യം ചൊല്ലുക", "ശിങ്കിടി പാടുക"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ശ്വശുരൻ എന്ന പദത്തിന്റെ എതിർലിംഗമേത് ?", options: ["ശ്വശുരു", "ശ്വശ്രൂ", "ശ്വശുര", "ശ്വശു"], correctOptionIndex: 1 },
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
      titleEn: "Kerala PSC Store Keeper / Theatre Asst 2025 (128/2025-M) Final Key",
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
