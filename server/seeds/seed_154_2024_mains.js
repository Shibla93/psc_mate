import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2024 (154/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "10th Level Mains 2024 (154/2024-M) — Official PYQ Mock Test (96 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 476–492, Code A).
// Post: Matron Grade I (Social Justice / WCD — SSLC Main Examination, 08-Nov-2024).
// Official Final Answer Key (page 492, Code A). Duration: 90 min.
// 4 officially deleted questions ('X' in Final Key Code A) excluded: Q21, Q74, Q87, Q91.
const QUESTIONS = [
  // Q1–Q13 (pages 478–479)
  { subjectCode: "general-knowledge", questionMl: "വേലുത്തമ്പി ദളവയുമായി ബന്ധപ്പെട്ട പ്രസ്താവനയിൽ ശരിയായത് ഏത് ?\ni. തിരുവിതാംകൂറിലെ ദളവ\nii. ആധുനിക തിരുവിതാംകൂറിന്റെ ശില്പി\niii. കുണ്ടറ വിളംബരം", options: ["i, iii", "i, ii", "ii, iii", "i, ii, iii"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1857-ലെ കലാപവുമായി ബന്ധപ്പെട്ട ശരിയായ ജോഡി തിരഞ്ഞെടുക്കുക.\ni. 1857-ലെ കലാപം ആരംഭിച്ചത് മീററ്റിലാണ്.\nii. 1857-ലെ കലാപത്തെ ഒന്നാം സ്വാതന്ത്ര്യസമരം എന്ന് വിളിക്കുന്നു.\niii. 1857-ലെ കലാപത്തിൽ ശിപായിമാർ പങ്കെടുത്തിരുന്നില്ല.", options: ["ii, iii", "i, ii", "i, ii, iii", "i, iii"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഐക്യരാഷ്ട്ര സംഘടനയുടെ പ്രധാന ഘടകങ്ങളിൽ ഉൾപ്പെടാത്തത്\ni. ജനറൽ അസംബ്ലി\nii. ഐ. എൻ. എ.\niii. സെക്യൂരിറ്റി കൗൺസിൽ", options: ["i, ii", "ii", "i, ii, iii", "iii"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചൈനീസ് വിപ്ലവവുമായി ബന്ധപ്പെട്ട ശരിയായ ജോഡി തിരഞ്ഞെടുക്കുക.\ni. സൺയാത്സെൻ – കുമിന്താങ്\nii. മാവോസേതുങ് – ലോങ് മാർച്ച്\niii. മുസ്സോളിനി – റെഡ്ഷർട്സ്", options: ["i, iii", "i, ii", "i, ii, iii", "ii, iii"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ബുദ്ധമതവുമായി ബന്ധപ്പെട്ട ശരിയായ ആശയങ്ങൾ തിരഞ്ഞെടുത്തെഴുതുക.\ni. ത്രിരത്നങ്ങൾ\nii. അഷ്ടാംഗമാർഗം\niii. നാല് മഹദ് സത്യം", options: ["ii, iii", "i, ii, iii", "i, iii", "i, ii"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഐക്യകേരള രൂപീകരണത്തിന് ശേഷം കേരളത്തിൽ മുഖ്യമന്ത്രി പദത്തിൽ ഏറ്റവും കൂടുതൽ കാലം തുടർച്ചയായി അധികാരത്തിൽ ഇരുന്നതിന്റെ റെക്കോർഡ് പിണറായി വിജയന്റെ പേരിലാണ്. ആരുടെ റെക്കോർഡ് ആണ് പിണറായി മറികടന്നത് ?", options: ["ഉമ്മൻചാണ്ടി", "കെ. കരുണാകരൻ", "സി. അച്യുതമേനോൻ", "ഇ. കെ. നായനാർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "a. വർഷം മുഴുവൻ സൂര്യരശ്മികൾ ലംബമായി പതിക്കുന്ന മേഖലയാണ് മധ്യന്യൂന മർദ്ദമേഖല.\nb. സൂര്യന്റെ ചൂടേറ്റ് വായു വികസിക്കുകയും വൻതോതിൽ ഉയരുകയും ചെയ്യുന്നതാണ് മധ്യരേഖയിൽ ന്യൂനമർദ്ദം അനുഭവപ്പെടാൻ കാരണം.", options: ["പ്രസ്താവന a ശരി b തെറ്റ്", "പ്രസ്താവന b ശരി a തെറ്റ്", "രണ്ട് പ്രസ്താവനകളും തെറ്റ്", "രണ്ട് പ്രസ്താവനകളും ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള കാർഷിക സർവകലാശാലയുടെ കീഴിൽ കൈതച്ചക്ക ഗവേഷണകേന്ദ്രം പ്രവർത്തിക്കുന്നത്", options: ["വാഴക്കുളം", "പീലിക്കോട്", "ശാന്തൻപാറ", "ഓടക്കാലി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കാൽസ്യം കാർബണേറ്റ്, മഗ്നീഷ്യം, പൊട്ടാഷ് എന്നിവയുടെ സാന്നിദ്ധ്യമുള്ളതും ഫോസ്ഫറസിന്റെ സാന്നിദ്ധ്യം കുറവും ആണ്. വേനൽക്കാലത്ത് വീണ്ട് കീറി വിള്ളലുണ്ടാകുന്നു. പ്രസ്താവനകൾക്ക് യോജിക്കുന്ന മണ്ണിനം", options: ["എക്കൽ മണ്ണ്", "ലാറ്ററൈറ്റ് മണ്ണ്", "കറുത്ത മണ്ണ്", "വനമണ്ണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കെയ്ബുൾ ലംജാവോ ദേശീയോദ്യാനം സ്ഥിതി ചെയ്യുന്ന സംസ്ഥാനം", options: ["മിസോറാം", "മണിപ്പൂർ", "സിക്കിം", "മേഘാലയ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉത്തരമഹാസമതലത്തിലും പഞ്ചാബിലും ശൈത്യകാല വിളകൾക്ക് പ്രയോജനകരമായ ശൈത്യകാല മഴ ലഭിക്കുന്നതിന് കാരണമായ പ്രതിഭാസം", options: ["പശ്ചിമ അസ്വസ്ഥത", "ഉഷ്ണമേഖലാ ചുഴലിക്കാറ്റ്", "കാൽബൈശാഖി", "മൺസൂൺ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഗ്രഹ വിദൂര സംവേദനത്തിൽ വസ്തു പ്രതിഫലിപ്പിക്കുന്ന ഊർജ്ജത്തിന്റെ അളവാണ് സംവേദകങ്ങൾ പകർത്തുക. ഇത് എന്ത് പേരിലാണ് അറിയപ്പെടുക ?", options: ["സ്റ്റീരിയോസ്കോപിക് വിഷൻ", "സ്പേഷ്യൽ റെസല്യൂഷൻ", "സ്പെക്ട്രൽ സിഗ്നേച്ചർ", "ഓവർലാപ്പ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്ലാനിങ് കമ്മീഷന് പകരം നിലവിൽവന്ന 'നീതി ആയോഗ്' ഇന്ത്യയുടെ വികസനത്തിനായി വിഭാവനം ചെയ്ത പ്രധാന പദ്ധതികളിൽ അനുയോജ്യമല്ലാത്തത് ഏത് ?\n1. ADP - ആസ്പിരേഷണൽ ഡിസ്ട്രിക്റ്റ് പ്രോഗ്രാം\n2. AIM - അടൽ ഇന്നൊവേഷൻ മിഷൻ\n3. (SDG India Index) SDG ഇന്ത്യ ഇൻഡക്സ്\n4. ട്രാൻസ്ഫോർമിങ് ഇന്ത്യ ലെക്ചർ സീരീസ്", options: ["2, 4 എന്നിവ അനുയോജ്യമല്ല", "4 മാത്രം അനുയോജ്യമല്ല", "എല്ലാം അനുയോജ്യമാണ്", "ഒന്നും തന്നെ അനുയോജ്യമല്ല"], correctOptionIndex: 2 },
  // Q14–Q36 (pages 480–483; Q21=X skipped)
  { subjectCode: "general-knowledge", questionMl: "“ഉല്പാദന പ്രക്രിയയിൽ പങ്കെടുക്കുന്ന അധ്വാനശേഷിയുള്ള ജനങ്ങളാണ് മാനവ വിഭവം”. മാനവ വിഭവത്തെ മനുഷ്യമൂലധനമാക്കി മാറ്റുന്നതിനെ സ്വാധീനിക്കുന്ന ഘടകങ്ങളാണ്\na. വിദ്യാഭ്യാസം\nb. ആരോഗ്യം\nc. കുടിയേറ്റം\nd. തൊഴിൽ പരിശീലനം\ne. വിവരലഭ്യത", options: ["a, b, c മാത്രം ശരി", "a, b, d മാത്രം ശരി", "a, b, d, e മാത്രം ശരി", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക (സാമ്പത്തിക നയം — വിവരണം).\na. ഉദാരവൽക്കരണം  b. സ്വകാര്യവൽക്കരണം  c. ആഗോളവൽക്കരണം\n1. വിദേശവ്യാപാരം വർദ്ധിപ്പിക്കുക\n2. ബിസിനസ്സ് രംഗത്ത് ഗവൺമെന്റ് ഏർപ്പെടുത്തിയ നിയന്ത്രണങ്ങൾ പരമാവധി കുറക്കുക\n3. ഗവൺമെന്റ് ഉടമസ്ഥതയിലുള്ള കമ്പനികൾ സ്വകാര്യ മേഖലക്ക് വിറ്റഴിക്കുക", options: ["a – 1, b – 2, c – 3", "a – 2, b – 3, c – 1", "a – 3, b – 1, c – 2", "a – 3, b – 2, c – 1"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക (വിവിധതരം തൊഴിലില്ലായ്മ — വിവരണം).\na. പ്രകടമായ തൊഴിലില്ലായ്മ  b. ഘടനാപരമായ തൊഴിലില്ലായ്മ  c. കാലികമായ തൊഴിലില്ലായ്മ  d. പ്രച്ഛന്ന തൊഴിലില്ലായ്മ\n1. പ്രത്യേക കാലത്ത് മാത്രം തൊഴിൽ ലഭിക്കുകയും, മറ്റ് സമയം തൊഴിൽ ഇല്ലാതാവുകയും ചെയ്യുക\n2. വേണ്ടതിലധികം ആളുകൾ, ഒരു തൊഴിലിൽ ഏർപ്പെടുന്നു\n3. തൊഴിൽ ചെയ്യാൻ സന്നദ്ധരായിട്ടും തൊഴിൽ ലഭിക്കാത്ത അവസ്ഥ\n4. സാങ്കേതികവിദ്യയുടെ പ്രയോഗം മൂലം തൊഴിൽ നഷ്ടമാകുന്ന അവസ്ഥ", options: ["a – 2, b – 1, c – 4, d – 3", "a – 3, b – 4, c – 1, d – 2", "a – 4, b – 3, c – 2, d – 1", "a – 1, b – 2, c – 3, d – 4"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക (പദ്ധതികൾ — പ്രത്യേകതകൾ).\na. ഒന്നാം പഞ്ചവത്സര പദ്ധതി  b. രണ്ടാം പഞ്ചവത്സര പദ്ധതി  c. മൂന്നാം പഞ്ചവത്സര പദ്ധതി  d. ഒൻപതാം പദ്ധതി  e. പതിനൊന്നാം പദ്ധതി\n1. ഗാഡ്ഗിൽ യോജന  2. കൃഷിക്ക് പ്രാധാന്യം  3. പി. സി. മഹലനോബിസ്  4. സാമൂഹ്യ നീതിയിലും സമത്വത്തിലും അധിഷ്ഠിതമായ വളർച്ച  5. ഇൻക്ലൂസീവ് ഗ്രോത്ത്", options: ["a – 2, b – 3, c – 1, d – 4, e – 5", "a – 3, b – 1, c – 2, d – 5, e – 4", "a – 2, b – 3, c – 1, d – 5, e – 4", "a – 4, b – 3, c – 2, d – 1, e – 5"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഒരു ബജറ്റിലെ മൊത്തം ചിലവിൽ നിന്ന് മൊത്തം വരവ് കുറച്ചാൽ കിട്ടുന്നതാണ് ബജറ്റ് കമ്മി. അതേ സമയം കടം വാങ്ങൽ ഒഴികെയുള്ള മൊത്തം വരവ്, മൊത്തം ചിലവിൽ നിന്ന് കുറച്ചാൽ കിട്ടുന്നതാണ് ധനകമ്മി. ഇന്ത്യയുടെ യൂണിയൻ ബജറ്റ് 2024-25 പ്രകാരം GDP യുടെ എത്ര ശതമാനമാണ് ധനകമ്മി ?", options: ["5.8%", "5.1%", "4.5%", "6.5%"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "യൂണിയൻ ബജറ്റ് 2024-25 പ്രകാരം പ്രഖ്യാപിക്കപ്പെട്ട റെയിൽവേ കോറിഡോറുകളിൽ ഉൾപ്പെടാത്തത് ഏത് ?", options: ["ഊർജ്ജം – ധാതുസമ്പത്ത് – സിമന്റ് കോറിഡോർ", "തുറമുഖങ്ങളെ ബന്ധിപ്പിക്കുന്ന കോറിഡോർ", "ഉയർന്ന ട്രാഫിക് ഡെൻസിറ്റി കോറിഡോർ", "സമുദ്രോൽപന്നങ്ങൾ – സുഗന്ധദ്രവ്യങ്ങൾ കോറിഡോർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പഞ്ചായത്ത് രാജ് സമ്പ്രദായത്തിൽ ത്രിതല പഞ്ചായത്തിനു പകരം ദ്വിതല പഞ്ചായത്ത് ശുപാർശ ചെയ്ത കമ്മിറ്റി ഏത് ?", options: ["P. K. തൂംഗൻ കമ്മിറ്റി", "അശോക്മേത്ത കമ്മിറ്റി", "ബൽവന്ത് റായ് മേത്ത കമ്മിറ്റി", "കാക്കാകലേൽക്കർ കമ്മിറ്റി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അംഗങ്ങളുടെ കൂറുമാറ്റം നിർത്തലാക്കിയ ഭരണഘടനാഭേദഗതി", options: ["44-ാം ഭേദഗതി", "42-ാം ഭേദഗതി", "71-ാം ഭേദഗതി", "52-ാം ഭേദഗതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കൺകറന്റ് സബ്ജക്ടിൽ ഉൾപ്പെട്ട വിഷയം ഏത് ?", options: ["കൃഷി", "വിദ്യാഭ്യാസം", "ജയിൽ", "ബാങ്കിംഗ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നിർദ്ദേശകതത്ത്വങ്ങളിൽ ഉൾപ്പെടാത്തത് ഏത് ?", options: ["അയിത്ത നിർമ്മാർജ്ജനം", "കൃഷിയും മൃഗപരിപാലനവും", "ഏകീകൃത സിവിൽ നിയമം", "വ്യവസായ മാനേജ്മെന്റിൽ തൊഴിലാളികളുടെ പങ്കാളിത്തം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2024-July-1ന് നിലവിൽ വന്ന ഭാരതീയ ന്യായ സംഹിത പാർലമെന്റിൽ അവതരിപ്പിച്ച എത്രാമത്തെ ബിൽ ആയിരുന്നു ?", options: ["ബിൽ No. 163/2023", "ബിൽ No. 175/2023", "ബിൽ No. 173/2023", "ബിൽ No. 183/2023"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ സാംസ്കാരിക മന്ത്രാലയം ലോകപൈതൃക സമിതി യോഗത്തിന് സമർപ്പിച്ച പ്രോജക്ടായ 'PARI' യുടെ പൂർണരൂപം", options: ["പെർഫോമിങ്ങ് ആർട്ട് ഓഫ് ഇന്ത്യ", "പബ്ലിക് ആർട്ട് ഓഫ് ഇന്ത്യ", "പീപ്പിൾസ് ആർട്ട് ഓഫ് ഇന്ത്യ", "പോപ്പുലർ ആർട്ട് ഓഫ് ഇന്ത്യ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന നിയമസഭകളുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത് ?\ni. ചില സംസ്ഥാന നിയമസഭകൾക്ക് രണ്ടു സഭകളുണ്ട്.\nii. അപ്പർ ഹൗസ് എന്നറിയപ്പെടുന്നത് ലെജിസ്ലേറ്റീവ് കൗൺസിലാണ്.\niii. മധ്യപ്രദേശ്, തമിഴ്നാട് എന്നിവയ്ക്ക് രണ്ടു സഭകളുണ്ട്.", options: ["All of the above (i, ii and iii)", "Only (i and ii)", "Only (ii and iii)", "Only (i and iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ലോക് അദാലത്തുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത് ?\ni. ലോക് അദാലത്ത് ഒരു നീതിന്യായ സംവിധാനമാണ്.\nii. ജനങ്ങളുടെ കോടതി എന്നാണ് ഇത് അർത്ഥമാക്കുന്നത്.\niii. താമസം കൂടാതെ കേസുകൾ തീർപ്പാക്കുക എന്നുള്ളതാണ് ഇതിന്റെ ലക്ഷ്യം.", options: ["Only (i and ii)", "Only (ii and iii)", "All of the above (i, ii and iii)", "Only (i and iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കല്ലേൻ പൊക്കുടനുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത് ?\ni. പ്രസിദ്ധനായ സാമൂഹ്യ പരിഷ്കർത്താവാണ്.\nii. പ്രസിദ്ധനായ പരിസ്ഥിതി സംരക്ഷകനാണ്.\niii. ആന്ധ്രാപ്രദേശാണ് സ്വദേശം.", options: ["Only (i and iii)", "Only (ii and iii)", "Only (i and ii)", "All of the above (i, ii and iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തണ്ണീർമുക്കം ബണ്ടുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത് ?\ni. വേമ്പനാട്ട് കായലിന് കുറുകെയാണ് ഇത് നിർമ്മിച്ചിരിക്കുന്നത്.\nii. തണ്ണീർമുക്കം ബണ്ട് ആലപ്പുഴ പത്തനംതിട്ട ജില്ലകളെ തമ്മിൽ ബന്ധിപ്പിക്കുന്നു.\niii. ഇതിനെ രാജ്യത്തെ ഏറ്റവും വലിയ മൺ റെഗുലേറ്ററായി കണക്കാക്കുന്നു.", options: ["All of the above (i, ii and iii)", "Only (i and ii)", "Only (ii and iii)", "Only (i and iii)"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "വിവിധ കമ്മീഷനുകളുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത് ?\ni. കേരള പിന്നോക്ക കമ്മീഷൻ ചെയർമാൻ ജസ്റ്റിസ്. ജി. ശശിധരനാണ്.\nii. കേരള മുന്നോക്ക കമ്മീഷൻ ചെയർമാൻ ശ്രീ. കെ. ജി. പ്രേംജിത്ത് ആണ്.\niii. കേരളാ വിമൻസ് കമ്മീഷൻ ചെയർ പേഴ്സൺ Adv. P. സതീദേവിയാണ്.", options: ["Only (i and ii)", "Only (ii and iii)", "Only (i and iii)", "All of the above (i, ii and iii)"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരള ഗവൺമെന്റുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത് ?\ni. കേരള ഗവർണർ ശ്രീ. ആരിഫ് മുഹമ്മദ് ഖാൻ.\nii. കേരള ചീഫ് സെക്രട്ടറി Dr. V. V. Venu.\niii. ഡെപ്യൂട്ടി സ്പീക്കർ ചിറ്റയം ഗോപകുമാർ.", options: ["Only (i and ii)", "Only (i and iii)", "Only (ii and iii)", "All of the above (i, ii and iii)"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഹേമ കമ്മിറ്റിയുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത് ?\ni. ഹേമ കമ്മിറ്റിയെ നിയമിച്ചത് കേരള ഗവൺമെന്റാണ്.\nii. ഹേമ കമ്മിറ്റിയിൽ മൂന്നംഗങ്ങളാണുള്ളത്.\niii. വിരമിച്ച IAS ഉദ്യോഗസ്ഥ K. B. വൽസല കുമാരി ഒരംഗമാണ്.", options: ["Only (i and iii)", "Only (i and ii)", "All of the above (i, ii and iii)", "Only (ii and iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ജീവിതശൈലി രോഗമല്ലാത്തത് ഏത് ?", options: ["ഹൃദ്രോഗം", "അമിതവണ്ണം", "പക്ഷാഘാതം", "മലേറിയ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയുടെ ശ്വാസകോശം എന്നറിയപ്പെടുന്ന പ്രദേശം", options: ["സഹാറ മരുഭൂമി", "ആമസോൺ മഴക്കാടുകൾ", "ധ്രുവ പ്രദേശം", "കോണിഫറസ് വനങ്ങൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മന്ത് രോഗം ഒരു വ്യക്തിയിൽ നിന്ന് മറ്റൊരു വ്യക്തിയിലേക്ക് വ്യാപിപ്പിക്കുന്ന ജീവി", options: ["ക്യൂലക്സ് കൊതുക്", "ഈച്ച", "അനോഫിലസ് കൊതുക്", "എലി"], correctOptionIndex: 0 },
  // Q37–Q70 (pages 484–487)
  { subjectCode: "general-knowledge", questionMl: "അനാഥരോ മാതാപിതാക്കളുടെ അനാരോഗ്യത്താൽ സംരക്ഷിക്കാൻ ആളില്ലാതിരിക്കുകയോ ചെയ്യുന്ന കുട്ടികൾക്ക് പ്രതിമാസ ധനസഹായം നൽകുന്ന പദ്ധതി", options: ["ഉഷസ്", "സുകൃതം", "മെഡിസെപ്", "സ്നേഹപൂർവം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യശരീരത്തിൽ സൂര്യപ്രകാശമേൽക്കുമ്പോൾ നിർമ്മിക്കപ്പെടുന്ന ജീവകം", options: ["ജീവകം സി", "ജീവകം എ", "ജീവകം ഡി", "ജീവകം ഇ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഹെപ്പറ്റൈറ്റിസ് അസുഖം ബാധിക്കുന്ന അവയവം", options: ["ശ്വാസകോശം", "ആമാശയം", "കുടൽ", "കരൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ആന്റി ഡെയൂറെറ്റിക് ഹോർമോൺ (ADH) എന്നറിയപ്പെടുന്ന ഹോർമോൺ ഏത് ?", options: ["ഓക്സിടോസിൻ", "വാസോപ്രെസ്സിൻ", "പ്രൊലാക്ടിൻ", "സൊമാറ്റോട്രോപിൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കണ്ണിലെ ലെൻസ് അതാര്യമാകുന്നതുകൊണ്ട് ഉണ്ടാകുന്ന അസുഖം", options: ["തിമിരം", "ഗ്ലൂക്കോമ", "നിശാന്ധത", "ഹ്രസ്വദൃഷ്ടി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "തെറ്റായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\n1. ഘർഷണം ഊർജ്ജനഷ്ടമുണ്ടാക്കുന്നില്ല.\n2. നിരങ്ങൽ ഘർഷണം ഉരുളൽ ഘർഷണത്തെക്കാൾ കൂടുതലാണ്.\n3. ഘർഷണം കുറയ്ക്കുവാൻ ലൂബ്രിക്കന്റുകൾ സഹായിക്കുന്നു.\n4. ഘർഷണം ചലനത്തെ എതിർക്കുന്നു.", options: ["1 മാത്രം", "1, 2", "2, 3", "2 മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വസ്തുവിന്റെ ഊഷ്മാവ് ഡിഗ്രി സെൽഷ്യസിൽ T_C എന്നും കെൽവിൻ സ്കെയിലിൽ T_K എന്നും ഫാരൻഹീറ്റ് സ്കെയിലിൽ T_F എന്നും രേഖപ്പെടുത്തിയാൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\n1. T_K-യ്ക്ക് നെഗറ്റീവ് മൂല്യം ഇല്ല.\n2. ഒരു യൂണിറ്റ് ഫാരൻഹീറ്റ് ഒരു യൂണിറ്റ് ഡിഗ്രി സെൽഷ്യസിനെക്കാൾ കുറവായിരിക്കും.\n3. ഒരു യൂണിറ്റ് കെൽവിൻ ഒരു യൂണിറ്റ് ഡിഗ്രി സെൽഷ്യസിനെക്കാൾ കൂടുതൽ ആയിരിക്കും.", options: ["1 മാത്രം", "2 മാത്രം", "1, 2 എന്നിവ", "1, 3 എന്നിവ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ വികർഷണം ഇല്ലാത്ത ബലമേത് ?", options: ["വൈദ്യുത ബലം", "കാന്തിക ബലം", "ന്യൂക്ലിയർ ബലം", "ഗുരുത്വാകർഷണ ബലം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ISRO-യുടെ കേന്ദ്രം അല്ലാത്തത്", options: ["IISU", "ISTRAC", "SDSC", "NPL"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2023-ലെ ഭൗതികശാസ്ത്രത്തിനുള്ള നോബൽ സമ്മാനം ലഭിച്ചത് പ്രകാശത്തിന്റെ അറ്റോസെക്കന്റ് പൾസുകളെക്കുറിച്ചുള്ള കണ്ടുപിടിത്തത്തിനാണ്. അറ്റോസെക്കന്റ് പൾസുകൾ ഏതു ഗവേഷണത്തിനെ സഹായിക്കുന്നു ?", options: ["ബഹിരാകാശ ഗവേഷണത്തിനെ", "വിവരസാങ്കേതിക വിദ്യയെ", "ഇലക്ട്രോൺ, ദ്രവ്യം എന്നിവയുടെ സ്വഭാവത്തെക്കുറിച്ചുള്ള ഗവേഷണത്തിനെ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലിറ്റ്മസ് ലായനി അമ്ലമോ ക്ഷാരമോ അല്ലാത്തപ്പോൾ അതിന്റെ നിറം എന്താണ് ?", options: ["ചുവപ്പ്", "നീല", "പർപ്പിൾ", "പച്ച"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "pH പേപ്പറിൽ കാണിച്ചിരിക്കുന്ന ശുദ്ധജലത്തിന്റെ നിറം എന്താണ് ?", options: ["പച്ച", "നീല", "മഞ്ഞ", "ചുവപ്പ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു മൂലകത്തിന് W അറ്റോമിക ഭാരവും N അറ്റോമിക സംഖ്യയും ഉണ്ട്. എന്നാൽ അതിന്റെ ആറ്റത്തിന്റെ ന്യൂക്ലിയസിലെ പ്രോട്ടോണുകളുടെ എണ്ണം എത്ര ?", options: ["N", "W", "W − N", "W + N"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലോഹങ്ങളിലൊന്ന് മെർക്കുറി ആണെങ്കിൽ ആ ലോഹസങ്കരം എന്തു പേരിൽ അറിയപ്പെടുന്നു ?", options: ["വെങ്കലം", "മാഗ്നാലിൻ", "അമാൽഗം", "സ്റ്റെയിൻലെസ്സ് സ്റ്റീൽ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭക്ഷണ ക്യാനുകൾ സിങ്കിനു പകരം ടിൻ കൊണ്ട് പൊതിഞ്ഞിരിക്കുന്നത് എന്തുകൊണ്ട് ?", options: ["സിങ്ക് ടിന്നിനേക്കാൾ ചെലവേറിയതാണ്", "ടിന്നിനേക്കാൾ ഉയർന്ന ദ്രവണാങ്കം സിങ്കിനുണ്ട്", "സിങ്ക് ടിന്നിനേക്കാൾ കൂടുതൽ റിയാക്ടീവാണ്", "ടിൻ സിങ്കിനേക്കാൾ കൂടുതൽ റിയാക്ടീവാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മലയാള നോവലിലെ ശ്രദ്ധേയമായ ഒരു കഥാപാത്രമാണ് അപ്പുക്കിളി. ഈ കഥാപാത്രത്തിന്റെ സ്രഷ്ടാവ് ആരാണ് ?", options: ["എം. മുകുന്ദൻ", "ഒ. വി. വിജയൻ", "പുനത്തിൽ കുഞ്ഞബ്ദുള്ള", "എൻ. പി. മുഹമ്മദ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘പുതുമലയാണ്മതൻ മഹേശ്വരൻ’ എന്ന് വള്ളത്തോൾ വിശേഷിപ്പിച്ച കവി", options: ["എഴുത്തച്ഛൻ", "ചെറുശ്ശേരി", "കുമാരനാശാൻ", "കുഞ്ചൻ നമ്പ്യാർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭാരതരത്ന പുരസ്കാരം നേടിയ ആദ്യ കായികതാരം ആരാണ് ?", options: ["വിശ്വനാഥൻ ആനന്ദ്", "മിൽഖാസിംഗ്", "സച്ചിൻ ടെണ്ടുൽക്കർ", "ധ്യാൻചന്ദ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "“ഉയിരിൻ കൊലക്കുടുക്കാക്കാവും കയറിനെ – യുഴിഞ്ഞാലാക്കിത്തീർക്കാൻ കഴിഞ്ഞതല്ലേ ജയം ?” – ആരുടേതാണ് ഈ വരികൾ ?", options: ["ഇടശ്ശേരി", "ചങ്ങമ്പുഴ", "എൻ. വി. കൃഷ്ണവാരിയർ", "വൈലോപ്പിള്ളി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2023-ലെ വയലാർ അവാർഡ് നേടിയത് ആരാണ് ?", options: ["ബെന്യാമിൻ", "ഏഴാച്ചേരി രാമചന്ദ്രൻ", "ശ്രീകുമാരൻ തമ്പി", "എസ്. ഹരീഷ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ കേരളീയ കലാരൂപം ഏത് ?", options: ["മോഹിനിയാട്ടം", "ഭരതനാട്യം", "കുച്ചുപ്പുടി", "യക്ഷഗാനം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭരതന്റെ പ്രതിഷ്ഠയുള്ള ക്ഷേത്രങ്ങളിൽ ഒന്നാണ് കൂടൽ മാണിക്യം ക്ഷേത്രം. ഇത് ഏത് ജില്ലയിലാണ് സ്ഥിതി ചെയ്യുന്നത് ?", options: ["തിരുവനന്തപുരം", "തൃശ്ശൂർ", "കൊല്ലം", "പത്തനംതിട്ട"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വെബ്‌ഡിസൈനിങ്ങിൽ എച്ച്. ടി. എം. എൽ. ടാഗുകളുടെയും, ആട്രിബ്യൂട്ടുകളുടെയും ആവർത്തിച്ചുള്ള ഉപയോഗം ഒഴിവാക്കാൻ സഹായിക്കുന്ന സംവിധാനം", options: ["സി. എസ്. എസ്.", "പാരഗ്രാഫ്", "യു. എം. എൽ.", "എച്ച്. എം. എൽ."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു പൊതു ലക്ഷ്യം വച്ചു പ്രവർത്തിക്കുന്ന ലോകത്തിലെ വിവിധ ഭാഗങ്ങളിലായി വിന്യസിച്ചിരിക്കുന്ന കമ്പ്യൂട്ടർ വിഭവങ്ങളുടെ ശേഖരങ്ങളെ പറയുന്ന പേര്", options: ["ഹാർഡ്ഡിസ്ക്", "മെമ്മറി", "ഗ്രിഡ്", "പെൻഡ്രൈവ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരസാങ്കേതിക വിദ്യ നിയമത്തിൽ\ni. 66F അനുസരിച്ചാണ് സൈബർ ഭീകരതയ്ക്ക് ശിക്ഷ നിർണ്ണയിക്കുന്നത്.\nii. ജീവിതാവസാനം വരെ തടവ് ലഭിക്കാം.", options: ["എല്ലാം ശരിയാണ്", "ഒന്നും ശരിയല്ല", "i മാത്രം ശരി", "ii മാത്രം ശരി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ ആദ്യത്തെ ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് ലാബ് ഏതാണ് ?", options: ["വിറ്റാ ലാബ്", "ഐ. എ. ഐ.", "സ്റ്റിങ്ക് എക്സ്", "ഇ. എ. ഐ."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നാഷണൽ സൈബർ ക്രൈം പോർട്ടൽ\ni. സ്ത്രീകൾക്കും കുട്ടികൾക്കും എതിരെയുള്ള സൈബർ കുറ്റകൃത്യങ്ങൾ രജിസ്റ്റർ ചെയ്യാനുള്ള വെബ്സൈറ്റ് ആണ്.\nii. കുട്ടികൾക്കെതിരെയുള്ള സൈബർ കുറ്റകൃത്യങ്ങൾ മാത്രം രജിസ്റ്റർ ചെയ്യാനുള്ള വെബ്സൈറ്റ് ആണ്.\niii. ഇത് നിലവിൽ വന്നത് 2019 ഓഗസ്റ്റിൽ ആണ്.", options: ["i, ii ശരി", "i, iii ശരി", "എല്ലാം ശരിയാണ്", "ഒന്നും ശരിയല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറഞ്ഞവയിൽ ഉപഭോക്താവിന്റെ അവകാശങ്ങൾ ഏതെല്ലാം ?\ni. തിരഞ്ഞെടുക്കുവാനുള്ള അവകാശം.\nii. സൗജന്യമായി ലഭിക്കുവാനുള്ള അവകാശം.\niii. പരിഹാരം തേടാനുള്ള അവകാശം.", options: ["പ്രസ്താവന i, ii ശരിയാണ്", "പ്രസ്താവന ii, iii ശരിയാണ്", "പ്രസ്താവന i, iii ശരിയാണ്", "പ്രസ്താവന i മാത്രം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വ്യക്തിയുടെ ജീവനെയോ സ്വത്തിനെയോ ബാധിക്കുന്ന വിവരത്തിനുള്ള അപേക്ഷ ആണെങ്കിൽ മറുപടി നൽകാൻ ഉള്ള സമയ പരിധി എത്ര ?", options: ["24 മണിക്കൂർ", "48 മണിക്കൂർ", "മൂന്ന് ദിവസം", "അഞ്ച് ദിവസം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചൈൽഡ് വെൽഫെയർ കമ്മിറ്റിയിൽ എത്ര അംഗങ്ങൾ ഉണ്ട് ?", options: ["ഒരു ചെയർപേഴ്സണും രണ്ട് അംഗങ്ങളും", "ഒരു ചെയർപേഴ്സണും മൂന്ന് അംഗങ്ങളും", "ഒരു ചെയർപേഴ്സണും നാല് അംഗങ്ങളും", "ഒരു ചെയർപേഴ്സണും അഞ്ച് അംഗങ്ങളും"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ദേശീയ പട്ടികജാതി കമ്മീഷന്റെ നിലവിലെ ചെയർമാൻ ആര് ?", options: ["കിഷോർ മക്‌വാന", "വിജയ് സംപ്ല", "ലവ് കുഷ് കുമാർ", "അരുൺ ഹാൽദർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കുട്ടികൾക്കെതിരായ ലൈംഗികാതിക്രമത്തിന് വധശിക്ഷ നൽകാൻ വ്യവസ്ഥ ചെയ്തുകൊണ്ട് പോക്സോ നിയമം ഭേദഗതി ചെയ്ത വർഷം ഏത് ?", options: ["2018", "2019", "2020", "2021"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2011-ൽ നിലവിൽ വന്ന മുതിർന്ന പൗരന്മാരുടെ ദേശീയ നയരൂപീകരണത്തിന് പിന്നിൽ പ്രവർത്തിച്ച കമ്മിറ്റി ഏത് ?", options: ["കടിയം ശ്രീഹരി കമ്മിറ്റി", "ജസ്റ്റിസ് ശ്രീകൃഷ്ണ കമ്മിറ്റി", "ദരിയ കമ്മിറ്റി", "ഡോ. മോഹിനി ഗിരി കമ്മിറ്റി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക അതിക്രമങ്ങളിൽ നിന്ന് വനിതകളെ സംരക്ഷിക്കാനുള്ള നിയമം, 2005 പ്രകാരം സംരക്ഷണ ഉത്തരവുകൾ പുറപ്പെടുവിക്കുന്നത് ആര് ?", options: ["മജിസ്ട്രേറ്റ്", "പ്രൊട്ടക്ഷൻ ഓഫീസർ", "ജില്ലാ കളക്ടർ", "സർക്കിൾ ഇൻസ്പെക്ടർ"], correctOptionIndex: 0 },
  // Q71–Q100 (pages 488–490; Q74=X, Q87=X, Q91=X skipped)
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സംഖ്യയെ 4 കൊണ്ട് ഗുണിച്ച് 10 കൂട്ടിയപ്പോൾ 130 കിട്ടി. സംഖ്യ ഏതാണ് ?", options: ["20", "30", "40", "50"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "10% വാർഷിക നിരക്കിൽ കൂട്ടുപലിശ കണക്കാക്കുന്ന ബാങ്കിൽ നിന്ന് തോമസ് 15,000 രൂപ കടമെടുത്തു. 2 വർഷം കഴിഞ്ഞപ്പോൾ 10,000 രൂപ തിരിച്ചടച്ചു. ബാക്കി എത്ര രൂപ അടക്കണം ?", options: ["18,150", "8,150", "18,510", "8,510"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ചതുരത്തിന്റെ നീളവും വീതിയും 5:4 എന്ന അംശബന്ധത്തിലാണ്. അതിന്റെ പരപ്പളവ് 320 ചതുരശ്രമീറ്റർ. എന്നാൽ വീതി എത്ര ?", options: ["16", "20", "24", "28"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "സമചതുര സ്തംഭാകൃതിയിലുള്ള ഒരു തടികഷ്ണത്തിന്റെ പാദത്തിന്റെ വശങ്ങൾക്ക് 10 സെ. മീ. നീളമുണ്ട്. സ്തംഭത്തിന് 20 സെ. മീ. ഉയരമുണ്ട്. ഇതിൽ നിന്ന് ചെത്തിയെടുക്കാവുന്ന ഏറ്റവും വലിയ വൃത്തസ്തംഭത്തിന്റെ വ്യാപ്തം എത്ര ?", options: ["100 πcm²", "200 πcm²", "300 πcm²", "500 πcm²"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "താഴെ പറയുന്നവയിൽ സമാന്തര ശ്രേണി ഏത് ?", options: ["2-ന്റെ കൃതികളുടെ ശ്രേണി", "എണ്ണൽ സംഖ്യകളുടെ വ്യുൽക്രമത്തിന്റെ ശ്രേണി", "ഒറ്റസംഖ്യകളുടെ പകുതിയായ ഭിന്നസംഖ്യകളുടെ ശ്രേണി", "3-ന്റെ കൃതികളുടെ ശ്രേണി"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5/16-ന്റെ ദശാംശ രൂപം എന്ത് ?", options: [".3125", "3.125", ".125", ".325"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "6 പൈപ്പുകൾ ഉപയോഗിച്ച് ഒരു ടാങ്കിൽ വെള്ളം നിറയ്ക്കുവാൻ 1 മണിക്കൂർ 20 മിനിട്ട് വേണം. എന്നാൽ 5 പൈപ്പുകൾ ഉപയോഗിച്ചാണ് നിറയ്ക്കുന്നതെങ്കിൽ എത്ര സമയം വേണം ?", options: ["90", "76", "86", "96"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിലെ സമയം 7.30 ആണെങ്കിൽ മണിക്കൂർ സൂചിയും മിനിട്ട് സൂചിയും തമ്മിലുള്ള കോണളവ് എത്ര ?", options: ["25", "35", "45", "60"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഏത് നമ്പറിന്റെ 35% ആണ് 21 ?", options: ["60", "50", "40", "30"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Use an appropriate article.\nAfter a long enquiry, they bought ———— ewe from Chennai.", options: ["an", "a", "the", "No article"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Complete the given sentence using a suitable preposition.\nThe proposal had significant drawbacks so she was angry ———— my decision to accept it.", options: ["on", "in", "by", "at"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Which of the following is correctly spelt ?", options: ["Laepidary", "Lapeadary", "Lapidary", "None of these"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Find one word for ‘A public place for walking’.", options: ["Promenade", "Byway", "Alley", "Maze"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "She said to him, “Stay here until your turn comes”. Report the given sentence.", options: ["She requested him to stay there until her turn came.", "She requested him that he should stay there until his turn came.", "She requested him to stay there until his turn came.", "She told him to stay there until his turn came."], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Which of the following words is the antonym of the word ‘defiance’ ?", options: ["Contumacy", "Submission", "Insolence", "Resistance"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Identify the underlined word with correct parts of speech.\nA long night of travelling left me with bloodshot eyes. (underlined: bloodshot)", options: ["Adjective", "Adverb", "Noun", "Verb"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct question tag.\nFew people seem to understand these new regulations, ———— ?", options: ["Do we", "Don't we", "Do they", "Don't they"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Complete the given sentence using a suitable phrasal verb.\nEveryone expected him to ———— within a week and start succeeding.", options: ["come around", "come by", "come about", "come up"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "“Femiliarity breeds contempt” എന്നതിന് സമാനമായ മലയാള പഴഞ്ചൊല്ലേത് ?", options: ["വേണമെങ്കിൽ ചക്ക വേരിലും കായ്ക്കും", "കൈ നനയാതെ മീൻ പിടിക്കുക", "മുറ്റത്തെ മുല്ലയ്ക്ക് മണമില്ല", "പരിചയം അവജ്ഞയ്ക്ക് കാരണം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ വാക്യം തിരഞ്ഞെടുത്ത് എഴുതുക.", options: ["രണ്ടു കുതിരകളെ കെട്ടിയ വണ്ടിയിൽ നാലു ഭടൻ കയറി വന്നു.", "രണ്ടു കുതിരകെട്ടിയ വണ്ടിയിൽ നാലു ഭടന്മാർ കയറി വന്നു.", "രണ്ടു കുതിരകൾ കെട്ടിയ വണ്ടിയിൽ നാലു ഭടന്മാർ കയറി വന്നു.", "നാലു ഭടൻ രണ്ടു കുതിരകളെ കെട്ടിയ വണ്ടിയിൽ കയറി വന്നു."], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "മാങ്ങാക്കറി എന്ന പദത്തിന്റെ ശരിയായ വിഗ്രഹരൂപമേത് ?", options: ["മാങ്ങയുള്ള കറി", "മാങ്ങയാൽ കറി", "മാങ്ങയുടെ കറി", "മാങ്ങയിൽ നിന്നുള്ള കറി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താഴെ തന്നിരിക്കുന്ന എതിർ ലിംഗപദങ്ങളിൽ തെറ്റായ ജോഡി ഏത് ?", options: ["പിട – പൂവൻ", "പിടി – കൊമ്പൻ", "മഹതി – മഹാൻ", "മാനി – മാനൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ലാഭേച്ഛയോടെയുള്ള വിലപേശൽ ഈ അർത്ഥം വരുന്ന ശൈലി ഏത് ?", options: ["കുതിരകയറുക", "കുതിരക്കൊമ്പ്", "കുതിരക്കച്ചവടം", "കുതിരക്കണ്ണട"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "കാട് എന്ന അർത്ഥം വരാത്ത പദം ഏത് ?", options: ["കാന്താരം", "കന്ദരം", "വിപിനം", "അടവി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താഴെ തന്നിരിക്കുന്ന വിപരീത പദങ്ങളിൽ തെറ്റായ ജോഡി ഏത് ?", options: ["പ്രയാസം × ആയാസം", "പ്രഭാതം × പ്രദോഷം", "അപേക്ഷ × ഉപേക്ഷ", "നിർജീവം × സജീവം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെ തന്നിരിക്കുന്നതിൽ ശരിയായ പദം തിരഞ്ഞെടുത്ത് എഴുതുക.", options: ["യാദൃശ്ചികം", "യാദൃച്ഛികം", "യാദൃച്ഛീകം", "യാദൃശ്ഛീകം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "നമ്മെ എന്ന പദം പിരിച്ചെഴുതുക.", options: ["നം + എ", "നമ്മ് + എ", "ന + അമ്മെ", "നമ് + എ"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC 10th Level Mains (154/2024-M, 08-Nov-2024) Official Final Key",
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
