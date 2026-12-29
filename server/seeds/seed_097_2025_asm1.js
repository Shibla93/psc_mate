import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC Assistant Salesman 2025 Stage I (097/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "ASM 2025 Stage I (097/2025-M) — Official PYQ Mock Test (94 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 635–655, Code A).
// Post: Assistant Salesman (TVM, PTA, KTM, TSR, MLP, KKD — 02-Aug-2025).
// Official Final Answer Key (page 655, Code A). Duration: 90 min.
// 6 officially deleted questions ('X' in Final Key Code A) excluded: Q6, Q13, Q26, Q33, Q37, Q65.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ്സ് പൂർണ്ണസ്വരാജ് പ്രഖ്യാപിച്ചത് ഏത് സമ്മേളനത്തിൽ വെച്ചാണ്?", options: ["നാഗ്പൂർ", "ബോംബെ", "ലാഹോർ", "അലഹബാദ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തിരുവിതാംകൂർ ഭരണാധികാരിയായ മാർത്താണ്ഡവർമ്മ കർഷകരായ സൈനികർക്ക് സേവന കാലഘട്ടത്തിൽ നൽകിയിരുന്ന നികുതിയിളവ് ഏതു പേരിലാണ് അറിയപ്പെട്ടത്?", options: ["തൃപ്പടിദാനം", "ഇറയിളി", "പതിവുകണക്ക്", "പണ്ടാരവക"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ബ്രിട്ടീഷുകാരുടെ പ്രത്യക്ഷഭരണത്തിന് കീഴിലുണ്ടായിരുന്ന പ്രദേശം:", options: ["കൊച്ചി", "കൊല്ലം", "തിരുവിതാംകൂർ", "മലബാർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "'ഒന്നേകാൽകോടി മലയാളികൾ' എന്ന ഗ്രന്ഥം രചിച്ചത്:", options: ["S.K. പൊറ്റക്കാട്", "E.M. ശങ്കരൻ നമ്പൂതിരിപ്പാട്", "V.S. അച്യുതാനന്ദൻ", "ഉറൂബ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശുദ്ധിപ്രസ്ഥാനം ഏത് പരിഷ്കരണപ്രസ്ഥാനവുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["ആര്യസമാജം", "ബ്രഹ്മസമാജം", "അലിഗഢ് പ്രസ്ഥാനം", "സമത്വസമാജം"], correctOptionIndex: 0 },
  // Q6 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏത്?\nI. കാറ്റിലൂടെ തിരശ്ചീനതലത്തിൽ താപം വ്യാപിക്കുന്ന പ്രക്രിയ ആണ് അഭിവഹനം.\nII. കാറ്റിലൂടെ തിരശ്ചീനതലത്തിൽ താപം വ്യാപിക്കുന്ന പ്രക്രിയ ആണ് താപചാലനം.\nIII. കാറ്റിലൂടെ തിരശ്ചീനതലത്തിൽ താപം വ്യാപിക്കുന്ന പ്രക്രിയ ആണ് സംവഹനം.", options: ["I ശരി", "II ശരി", "III ശരി", "ശരി ഏതും ഇല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഉപഭൂഖണ്ഡത്തിൽ ഉൾപ്പെടാത്ത രാജ്യം ഏത്?\nI. നേപ്പാൾ  II. ബംഗ്ലാദേശ്  III. അഫ്ഗാനിസ്ഥാൻ  IV. ഭൂട്ടാൻ", options: ["I & IV ശരി", "III മാത്രം ശരി", "II മാത്രം ശരി", "II & IV ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ കിഴക്കേ അറ്റത്തുള്ള രേഖാംശം:", options: ["97° 25' കിഴക്ക്", "77° 6' കിഴക്ക്", "68° 7' കിഴക്ക്", "82° 32' കിഴക്ക്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പഞ്ചാബ്-ഹരിയാന സമതലത്തിന്റെ രൂപീകരണത്തിന് കാരണമാകുന്ന നദി:", options: ["ലൂണി", "ഗംഗ", "ബ്രഹ്മപുത്ര", "സിന്ധു"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "പഹൽഗാം തീവ്രവാദ ആക്രമണത്തെ തുടർന്ന് ഇന്ത്യ പാകിസ്ഥാനിലേക്കൊഴുകുന്ന ചിനാബ് നദിയിലെ നീരൊഴുക്കു തടയാൻ അടച്ച ഡാം ഏത്?\nI. ഭക്രാനംഗൽ ഡാം  II. ഫറാക്ക ഡാം  III. സർദാർ സരോവർ  IV. ബഗ്ലിഹാർ", options: ["I", "IIയും IIIയും", "IV", "IIIയും Iയും"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിൽ സർക്കാർ നടപ്പാക്കുന്ന വേതന തൊഴിൽ പദ്ധതി ഏത്?", options: ["സുഭിക്ഷ കേരളം", "കാരുണ്യ", "നിരാമയ", "ജീവനം"], correctOptionIndex: 3 },
  // Q13 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "സാധനങ്ങളുടെയും സേവനങ്ങളുടെയും ഉൽപ്പാദനപ്രക്രിയയിൽ സാങ്കേതികവിദ്യയുടെ തെരഞ്ഞെടുപ്പിനെക്കുറിച്ച് പ്രതിപാദിക്കുന്നത് ചുവടെ തന്നിരിക്കുന്ന ഏതു ചോദ്യത്തിലാണ്?", options: ["എന്ത് ഉത്പാദിപ്പിക്കണം?", "എങ്ങനെ ഉത്പാദിപ്പിക്കണം?", "ആർക്കുവേണ്ടി ഉത്പാദിപ്പിക്കണം?", "എത്ര അളവിൽ ഉത്പാദിപ്പിക്കണം?"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നതിൽ ഏത് വിഭാഗമാണ് സാമൂഹിക സുരക്ഷാ കോഡ് 2020ൽ ഉൾപ്പെടാത്തത്?", options: ["ദിവസ വേതനക്കാർ", "ഗിഗ് - പ്ലാറ്റ്ഫോം തൊഴിലാളികൾ", "സർക്കാർ ജീവനക്കാർ", "അതിഥി തൊഴിലാളികൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വരും തലമുറയ്ക്ക് അവരുടെ ആവശ്യങ്ങൾ നിറവേറ്റാനുള്ള കഴിവിൽ കുറവ് വരാതെ ഇന്നത്തെ തലമുറ ആവശ്യങ്ങൾ നിറവേറ്റുന്ന സമീപനമാണ് സുസ്ഥിര വികസനം. ഈ പ്രസ്താവന മുന്നോട്ടുവച്ചത്:", options: ["ബ്രണ്ട്ലാന്റ് കമ്മീഷൻ", "കോത്താരി കമ്മീഷൻ", "മൽഹോത്ര കമ്മീഷൻ", "ബ്രട്ടൻവുഡ് സമ്മേളനം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു പ്രദേശത്തെ ഇരുപത് അംഗങ്ങളോളം വരുന്ന ആളുകൾ ഒത്തുചേർന്ന് ചെറിയ സംഘങ്ങൾ രൂപീകരിച്ച് നിക്ഷേപവും വായ്പയും നൽകുന്ന സമ്പ്രദായമാണ്:", options: ["ഓഹരി വിപണി", "മ്യൂച്വൽ ഫണ്ട്", "ലൈഫ് ഇൻഷുറൻസ്", "മൈക്രോ ഫിനാൻസ്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ പതിനാറാം ധനകാര്യ കമ്മീഷൻ ചെയർമാൻ:", options: ["നന്ദ് കിഷോർ സിംഗ്", "ഡോ. അരവിന്ദ് പനഗരിയ", "വൈ.വി. റെഡ്ഡി", "അഭിജിത് സെൻ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "'ഒരു രാജ്യം അതിന്റെ മണ്ണ് മാത്രമല്ല, ഒരു രാജ്യം അതിന്റെ ജനങ്ങളാണ്!' — 2025 കേന്ദ്ര ബജറ്റിൽ ഉദ്ധരിച്ച ഈ വരികൾ എഴുതിയത്:", options: ["ഗുരജഡ അപ്പറാവു", "രവീന്ദ്രനാഥ ടാഗോർ", "ഒ.എൻ.വി. കുറുപ്പ്", "ഡോ. സിദ്ധലിംഗയ്യ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇറാൻ-ഇസ്രായേൽ യുദ്ധത്തെ തുടർന്ന് ഇറാനിൽ നിന്നും ഇന്ത്യക്കാരെ ഇന്ത്യയിലേക്ക് എത്തിക്കുവാനുള്ള ദൗത്യം അറിയപ്പെടുന്നത്:", options: ["ഓപ്പറേഷൻ സിന്ദൂർ", "ഓപ്പറേഷൻ സിന്ധു", "ഓപ്പറേഷൻ ഗംഗ", "ഓപ്പറേഷൻ ശക്തി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിലെ മൗലികാവകാശങ്ങളുമായി ബന്ധപ്പെട്ട വകുപ്പ് 19ൽ പെടാത്ത പ്രസ്താവന ഏത്?", options: ["സംസാര സ്വാതന്ത്ര്യവും ആവിഷ്ക്കാര സ്വാതന്ത്ര്യവും", "ആയുധങ്ങളില്ലാതെ സമാധാനപരമായി സമ്മേളിക്കുക", "നിയമത്തിനുമുമ്പിൽ എല്ലാവരും തുല്യരാണ്", "ഇന്ത്യയിലെവിടെയും സ്വതന്ത്രമായി സഞ്ചരിക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'സോഷ്യലിസം, മതേതരത്വം' എന്ന രണ്ടു പദങ്ങൾ 42-ാം ഭേദഗതിയിലൂടെ ഭരണഘടനയുടെ ഏത് ഭാഗത്താണ് കൂട്ടിച്ചേർത്തത്?", options: ["ആമുഖം", "മൗലികകടമകൾ", "നിർദ്ദേശകതത്ത്വങ്ങൾ", "മൗലിക അവകാശങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: '"സുതാര്യവും ഊർജ്ജസ്വലവുമായ സർക്കാർ പദ്ധതി, ചുവപ്പുനാടയില്ലാതെ എല്ലാവരിലേക്കും സുരക്ഷിതവും വേഗത്തിലുള്ളതുമായ വിവരങ്ങൾ എത്തിച്ചേരുന്നു." ഇ-ഗവേണൻസിനെക്കുറിച്ചുള്ള ഈ പ്രസ്താവന ആരുടേതാണ്?', options: ["നരേന്ദ്ര മോദി", "പിണറായി വിജയൻ", "രാജേന്ദ്ര വിശ്വനാഥ് അർലേക്കർ", "A.P.J. അബ്ദുൾകലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\n(i) യൂണിയൻ ലിസ്റ്റ് — (a) വനം\n(ii) സംസ്ഥാന ലിസ്റ്റ് — (b) സൈബർ നിയമങ്ങൾ\n(iii) കൺകറന്റ് ലിസ്റ്റ് — (c) സെൻസസ്\n(iv) അവശിഷ്ടാധികാരം — (d) ജയിലുകൾ", options: ["(i)-(c) (ii)-(d) (iii)-(a) (iv)-(b)", "(i)-(c) (ii)-(d) (iii)-(b) (iv)-(a)", "(i)-(a) (ii)-(b) (iii)-(d) (iv)-(c)", "(i)-(b) (ii)-(c) (iii)-(d) (iv)-(a)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന തെരഞ്ഞെടുപ്പ് കമ്മീഷനുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവനകൾ:\nI. 73, 74 ഭേദഗതികളുടെ അടിസ്ഥാനത്തിലാണ് നിലവിൽ വന്നത്.\nII. കേരള സംസ്ഥാന തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ നിലവിൽ വന്നത് 1990ലാണ്.\nIII. ആദ്യ കമ്മീഷണർ സുകുമാർ സെൻ ആയിരുന്നു.\nIV. നിലവിലെ (2025) മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ എ. ഷാജഹാൻ ആണ്.", options: ["IIയും IVയും", "IIയും IIIയും", "Iയും IIയും", "IIIയും IVയും"], correctOptionIndex: 1 },
  // Q26 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ദരിദ്രരിൽ ദരിദ്രരായ ജനവിഭാഗത്തിന് തുച്ഛമായ വിലക്ക് ഭക്ഷ്യ ധാന്യങ്ങൾ നൽകുന്ന കേന്ദ്ര സർക്കാരിന്റെ പദ്ധതി ഏത്?", options: ["മഴവിൽ പദ്ധതി", "ദേശീയ ഭക്ഷ്യസുരക്ഷാ പദ്ധതി", "അന്ത്യോദയ അന്നയോജന പദ്ധതി", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള തൊഴിൽ വകുപ്പിനെ സംബന്ധിച്ച തെറ്റായ പ്രസ്താവന കണ്ടെത്തുക:", options: ["കേരളത്തിൽ ആദ്യമായി തൊഴിൽ വകുപ്പ് രൂപീകരിച്ചത് 1946ലാണ്.", "ഇതിനുള്ള നിർദ്ദേശം നൽകിയത് സി.പി. രാമസ്വാമി അയ്യർ ആണ്.", "ഇതിനുള്ള ഉത്തരവ് ഇറക്കിയത് ശ്രീമൂലം തിരുനാൾ രാജാവാണ്.", "1946 വരെ വ്യവസായ വകുപ്പിന്റെ ഭാഗമായിരുന്നു തൊഴിൽ വകുപ്പ്."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "രാജ്യസഭയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ:\nI. രാജ്യസഭയുടെ കാലാവധി 6 വർഷമാണ്.\nII. പാർലമെന്റിന്റെ അധോമണ്ഡലമാണ്.\nIII. അംഗമാകാനുള്ള കുറഞ്ഞ പ്രായം 25 വയസ്സ്.\nIV. എല്ലാ സംസ്ഥാനങ്ങളിൽ നിന്നും പ്രാതിനിധ്യം തുല്യമാണ്.", options: ["I, II and III", "എല്ലാ പ്രസ്താവനകളും തെറ്റാണ്", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്", "III and IV"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'MGNREGA'യുടെ പൂർണ്ണരൂപം ഏത്?", options: ["മഹാത്മാഗാന്ധി നാഷണൽ റൂറൽ എംപ്ലോയ്മെന്റ് ഗ്യാരന്റി ആക്ട്", "മഹാത്മാഗാന്ധി നാഷണൽ റിസേർച്ച് ആന്റ് എംപ്ലോയ്മെന്റ് ജനറൽ ആക്ട്", "മഹാത്മാഗാന്ധി നാച്ചുറൽ റീഹാബിലിറ്റേഷൻ ആന്റ് എനർജി ഗ്യാരന്റി ആക്ട്", "മഹാത്മാഗാന്ധി നാഷണൽ റൂറൽ എംപ്ലോയ്മെന്റ് ജനറേറ്റിങ് ആക്ട്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ജമ്മു കാശ്മീരുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന:\nI. പ്രത്യേക പദവി നൽകിയിരുന്ന വകുപ്പായിരുന്നു വകുപ്പ് 370.\nII. 2018ൽ സംസ്ഥാന പദവി നഷ്ടപ്പെട്ടു.\nIII. ഇപ്പോൾ രണ്ടു കേന്ദ്ര ഭരണ പ്രദേശങ്ങളാണ്.\nIV. നാഷണൽ കോൺഫറൻസ് ഇവിടുത്തെ പ്രധാന പ്രാദേശിക പാർട്ടിയാണ്.", options: ["III and IV", "I", "II", "I and II"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "രാജ്യത്ത് ആദ്യമായി വയോജന കമ്മീഷൻ ബിൽ നിയമസഭ പാസ്സാക്കിയ ഇന്ത്യൻ സംസ്ഥാനം ഏത്?", options: ["തമിഴ്നാട്", "കർണ്ണാടക", "മഹാരാഷ്ട്ര", "കേരളം"], correctOptionIndex: 3 },
  // Q33 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "CRISPR-Cas9 സാങ്കേതിക വിദ്യയുടെ പ്രധാന പ്രയോജനങ്ങൾ എന്തെല്ലാം?", options: ["ജീൻ തെറാപ്പി", "കാർഷിക വിളകളുടെ മെച്ചപ്പെടുത്തൽ", "രോഗചികിത്സ", "മുകളിൽ പറഞ്ഞതെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ വാക്സിൻ — അസുഖം ജോഡി തിരഞ്ഞെടുത്തെഴുതുക:", options: ["BCG - ഹെപ്പറ്റൈറ്റിസ് ബി", "OPV - പോളിയോ", "MR - റോട്ടാവൈറസ്", "PCV - ക്ഷയം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഓസോൺ പാളിയുടെ ശോഷണത്തിന് പ്രധാനകാരണമായ രാസവസ്തു ഏതാണ്?", options: ["ക്ലോറോഫ്ലൂറോകാർബണുകൾ (CFCs)", "കാർബൺഡൈ ഓക്സൈഡ്", "മിഥെയ്ൻ", "നൈട്രസ് ഓക്സൈഡ്"], correctOptionIndex: 0 },
  // Q37 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "'ആരോഗ്യകേരളം' പദ്ധതിയുടെ പ്രധാന ഉദ്ദേശം എന്താണ്?", options: ["എല്ലാ കുട്ടികൾക്കും വിദ്യാഭ്യാസം നൽകുക", "ദുരിതാശ്വാസ ക്യാമ്പുകൾ സ്ഥാപിക്കുക", "ആരോഗ്യ സേവനങ്ങൾ ഗ്രാമപ്രദേശങ്ങളിലെ ജനങ്ങളിലേക്കെത്തിക്കുക", "കാർഷിക ഉത്പാദനം വർദ്ധിപ്പിക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സെറിബ്രത്തെക്കുറിച്ചുള്ള ശരിയായ പ്രസ്താവനകൾ:\nI. തലച്ചോറിന്റെ ഏറ്റവും വലിയ ഭാഗമാണ്.\nII. ഹൃദയമിടിപ്പ്, ശ്വസനം, രക്തസമ്മർദ്ദം എന്നിവ നിയന്ത്രിക്കുന്നു.\nIII. ശരീരത്തിന്റെ സന്തുലിതാവസ്ഥ കാക്കാൻ സഹായിക്കുന്നു.\nIV. ചിന്തനം, ഓർമ്മ, ഭാഷ, തീരുമാനങ്ങൾ എന്നിവ നിയന്ത്രിക്കുന്നു.", options: ["I & IV", "I & II", "II & IV", "III & IV"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏതാണ് ജീവിതശൈലി രോഗങ്ങൾക്ക് കാരണം ആകുന്നത്?", options: ["പരിസ്ഥിതി മലിനീകരണം", "പ്രകൃതിദുരന്തങ്ങൾ", "അനിയന്ത്രിതമായ ഭക്ഷണ ശീലം", "വൈറസ് ആക്രമണം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അമ്ലമഴയുടെ pH മൂല്യം ഏകദേശം:", options: ["5.6ൽ താഴെ", "5.6ൽ കൂടുതൽ", "7.0 തുല്യം", "7.0 കൂടുതൽ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏതൊരു പ്രവർത്തനത്തിനും തുല്യവും വിപരീതവുമായ പ്രതിപ്രവർത്തനം ഉണ്ടായിരിക്കും — ന്യൂട്ടന്റെ എത്രാമത്തെ ചലനനിയമം?", options: ["ഒന്നാം ചലനനിയമം", "രണ്ടാം ചലനനിയമം", "മൂന്നാം ചലനനിയമം", "നാലാം ചലനനിയമം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വൈദ്യുതകാന്തിക തരംഗങ്ങളിൽ ആവൃത്തി ഏറ്റവും കൂടിയ തരംഗം ഏതാണ്?", options: ["ഗാമാകിരണം", "X-കിരണം", "U.V കിരണം", "റേഡിയോ കിരണം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയുടെ കേന്ദ്രത്തിൽ ഗ്രാവിറ്റി മൂലമുള്ള ത്വരണം 'g' യുടെ മൂല്യം:", options: ["9.8 m/s²", "0 m/s²", "11.2 km/s", "7.92 km/s"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ലോകത്തിലെ ഏറ്റവും വേഗത കൂടിയ high-speed train CR450 അനാച്ഛാദനം ചെയ്ത രാജ്യം:", options: ["ജപ്പാൻ", "ഫ്രാൻസ്", "ജർമ്മനി", "ചൈന"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "സുനിത വില്യംസും ബാരി വിൽമോറും 2025 മാർച്ചിൽ ISS-ൽ നിന്ന് ഭൂമിയിലേക്ക് മടങ്ങിയത് ഏത് വാഹനത്തിലായിരുന്നു?", options: ["സ്റ്റാർ ലൈനർ", "അറ്റ്ലസ് V", "സ്പേസ് X ക്രൂഡ്രാഗൺ", "ഫാൽക്കൺ 9"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "132 g കാർബൺ ഡൈ ഓക്സൈഡിൽ എത്ര മോൾ CO₂ അടങ്ങിയിരിക്കുന്നു?", options: ["1 മോൾ", "2 മോൾ", "3 മോൾ", "4 മോൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു നിശ്ചിത താപനിലയിൽ പൂരിതമാകാൻ ആവശ്യമായതിൽ കൂടുതൽ ലീനം ലയിച്ചു ചേർന്ന ലായനി:", options: ["അതിപൂരിത ലായനി", "അപൂരിത ലായനി", "പൂരിത ലായനി", "ജലീയ ലായനി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സ്ഥിരകാന്തങ്ങൾ നിർമ്മിക്കാൻ ഉപയോഗിക്കുന്നത് ഏത് ലോഹസങ്കരമാണ്?", options: ["അൽനിക്കോ", "നിക്രോം", "സ്റ്റെയിൻലെസ് സ്റ്റീൽ", "ഡ്യുറാലുമിൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കാൽസ്യം കാർബൈഡിന് ജലവുമായി സമ്പർക്കമുണ്ടാകുമ്പോൾ പുറത്തു വരുന്ന വാതകം:", options: ["ഹൈഡ്രജൻ", "അസറ്റ്‌ലീൻ", "നൈട്രജൻ", "കാർബൺ ഡൈ ഓക്സൈഡ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "പ്രോട്ടീനുകളുടെ ത്രിമാനഘടന പ്രവചിക്കാൻ സഹായിക്കുന്ന AI ടൂൾ:", options: ["ഡീപ് മൈൻഡ്", "ചാറ്റ് ബോട്ട്", "ആൽഫാ ഫോൾഡ്", "ക്ലോഡ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2024-25 മുതൽ കേരള സ്കൂൾ കലോത്സവത്തിൽ ഉൾപ്പെടുത്തിയ ഗോത്ര കലാരൂപങ്ങൾ:\n1. പണിയ നൃത്തം  2. പളിയ നൃത്തം  3. ഇരുള നൃത്തം  4. മംഗലം കളി  5. മിശ്രവ നൃത്തം  6. മലപ്പുലയ ആട്ടം", options: ["1, 3, 5, 2, 4", "6, 3, 2, 4, 5", "1, 2, 3, 6, 5", "1, 2, 3, 4, 6"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ മേജർ ധ്യാൻചന്ദ് ഖേൽരത്ന അവാർഡ് ജേതാക്കൾ:\n1. ഗുകേഷ് ഡി.  2. ഹർമൻപ്രീത് സിംഗ്  3. പ്രവീൺ കുമാർ  4. മനു ഭാക്കർ", options: ["1, 4, 2", "1, 3, 2", "2, 3, 4", "1, 2, 3, 4"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2025 ജൂണിൽ ഉദ്ഘാടനം ചെയ്യപ്പെട്ട ലോകത്തിലെ ഏറ്റവും ഉയരം കൂടിയ റെയിൽവേ കമാന പാലം:", options: ["ഗോദാവരി ആർച്ച് പാലം", "ചെനാബ് റെയിൽവേ പാലം", "പാമ്പൻ റെയിൽവേ പാലം", "കൊങ്കൺ റെയിൽവേ പാലം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\n(i) നിരീശ്വരൻ — (a) വി. ഷിനിലാൽ\n(ii) മീശ — (b) ഹരിതസാവിത്രി\n(iii) ലന്തൻ ബത്തേരിയിലെ ലുത്തിനിയകൾ — (c) എസ്. ഹരീഷ്\n(iv) സമ്പർക്കക്രാന്തി — (d) വി.ജെ. ജയിംസ്\n(e) എൻ.എസ്. മാധവൻ", options: ["(i)-(d), (ii)-(c), (iii)-(e), (iv)-(a)", "(i)-(c), (ii)-(d), (iii)-(e), (iv)-(a)", "(i)-(a), (ii)-(e), (iii)-(c), (iv)-(b)", "(i)-(b), (ii)-(c), (iii)-(e), (iv)-(d)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാരിന്റെ പരമോന്നത സാഹിത്യബഹുമതി:", options: ["വള്ളത്തോൾ പുരസ്കാരം", "വയലാർ അവാർഡ്", "എഴുത്തച്ഛൻ പുരസ്കാരം", "ഓടക്കുഴൽ അവാർഡ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡികൾ കണ്ടെത്തുക:\n1. വൈശാഖ മഹോത്സവം - കൊട്ടിയൂർ ക്ഷേത്രം\n2. വൃശ്ചികോത്സവം - തളി ക്ഷേത്രം, കോഴിക്കോട്\n3. പുത്തരി തിരുവപ്പന - ശ്രീ മുത്തപ്പൻ ക്ഷേത്രം, പറശ്ശിനിക്കടവ്\n4. പൈങ്കുനി ഉത്സവം - കൽപ്പാത്തി, പാലക്കാട്", options: ["1, 2, 3", "1, 3", "1, 2, 4", "3, 2"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ൽ യുനെസ്കോയുടെ മെമ്മറി ഓഫ് വേൾഡ് രജിസ്റ്ററിൽ ഇടംപിടിച്ച രണ്ട് ഇന്ത്യൻ ഗ്രന്ഥങ്ങൾ:\n1. ഭഗവത് ഗീത  2. നാട്യശാസ്ത്രം  3. രാമായണം  4. യജുർവേദം", options: ["1, 3", "2, 4", "1, 2", "3, 2"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നെറ്റ്‌വർക്കിലുൾപ്പെട്ടിരിക്കുന്ന കമ്പ്യൂട്ടറുകൾക്ക് സ്വയം ഐ.പി. വിലാസം ലഭ്യമാകുന്ന സാങ്കേതികവിദ്യ:", options: ["ഇന്റർനെറ്റ് പ്രോട്ടോക്കോൾ", "ഫയൽ ട്രാൻസ്ഫർ പ്രോട്ടോക്കോൾ", "ഡൈനാമിക് ഹോസ്റ്റ് കോൺഫിഗറേഷൻ പ്രോട്ടോക്കോൾ", "സിമ്പിൾ നെറ്റ്‌വർക്ക് മാനേജ്മെന്റ് പ്രോട്ടോക്കോൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഡാറ്റാബേസ് മാനേജ്മെന്റ് സിസ്റ്റം അല്ലാത്തത് ഏത്?", options: ["MySQL", "Oracle", "Microsoft Access", "LibreOffice Impress"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "________ ഒരു സ്വതന്ത്രവിവര വിനിമയ നവ സാമൂഹിക മാധ്യമം ആണ്.", options: ["ഡയാസ്പൊറ", "ഫേസ്ബുക്ക്", "ട്വിറ്റർ", "വാട്ട്സ്ആപ്പ്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2025 ജനുവരിയിൽ ചൈനീസ് കമ്പനി അവതരിപ്പിച്ച AI ചാറ്റ്ബോട്ട്:", options: ["ChatGPT", "DeepSeek", "Gemini", "Claude"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ക്വാണ്ടം വാലി ടെക് പാർക്ക് ആരംഭിച്ചത് ഏത് നഗരത്തിലാണ്?", options: ["ബെംഗളൂരു", "ഹൈദരാബാദ്", "അമരാവതി", "പൂനെ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമപ്രകാരം വെളിപ്പെടുത്തലിൽ നിന്ന് ഒഴിവാക്കാത്ത വിവരങ്ങൾ:\n(i) സംസ്ഥാന നിയമസഭയ്ക്ക് നിഷേധിക്കാനാവാത്ത വിവരങ്ങൾ\n(ii) കാബിനറ്റ് പേപ്പറുകൾ\n(iii) പ്രത്യേകാവകാശ ലംഘനത്തിന് കാരണമാകുന്നവ\n(iv) മന്ത്രിസമിതി ചർച്ചാ രേഖകൾ", options: ["(ii) മാത്രം", "(i) മാത്രം", "ഇതൊന്നുമല്ല", "(iii), (iv) മാത്രം"], correctOptionIndex: 1 },
  // Q65 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനയുടെ ഏത് അനുച്ഛേദം പ്രകാരമാണ് പട്ടികജാതിക്കാർക്കായുള്ള ദേശീയ കമ്മീഷൻ രൂപീകരിച്ചിരിക്കുന്നത്?\n(i) 311  (ii) 319  (iii) 317  (iv) 338", options: ["(iv)", "(ii)", "(i)", "(iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിയമത്തിലെ 12-ാം വകുപ്പ് പ്രകാരം ആർക്കൊക്കെ അപേക്ഷ നൽകാം?\n(i) പീഡിപ്പിക്കപ്പെട്ട വ്യക്തിയ്ക്ക് മാത്രം\n(ii) ഏതൊരാൾക്കും\n(iii) പീഡിപ്പിക്കപ്പെട്ട വ്യക്തിക്കും പ്രൊട്ടക്ഷൻ ഓഫീസർക്കും മാത്രം\n(iv) എല്ലാം ശരിയാണ്", options: ["(iii) മാത്രം", "(iv) മാത്രം", "(i), (iii) മാത്രം", "(i) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ നിയമപ്രകാരം കുട്ടിയുടെ നിർവചനത്തിൽ വിഭാവനം ചെയ്യപ്പെട്ട പ്രായം:\n(i) 15 വയസ്സിനു താഴെ  (ii) 18 വയസ്സിനു താഴെ  (iii) ആൺകുട്ടികൾ 16 / പെൺകുട്ടികൾ 18  (iv) ഇതൊന്നുമല്ല", options: ["(i) മാത്രം", "(iv) മാത്രം", "(ii) മാത്രം", "(iii) മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ നിയമപ്രകാരം കൗമാരക്കാർക്കിടയിലെ ലൈംഗികതയെ അപ്പാടെ കുറ്റകരമാക്കുന്നത് ആശങ്കാജനകമാണെന്ന് പ്രതിപാദിക്കുന്ന ലോ കമ്മീഷൻ റിപ്പോർട്ട്:\n(i) 173  (ii) 283  (iii) 144  (iv) 212", options: ["(ii) മാത്രം", "(iv) മാത്രം", "(iii) മാത്രം", "(i), (ii) മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും സംരക്ഷണ നിയമം S.2(d) രക്ഷിതാവ്:\n(i) ജന്മം നൽകിയ രക്ഷിതാവും, ദത്ത് എടുക്കുന്നവരും\n(ii) രണ്ടാനച്ഛനും രണ്ടാനമ്മയും\n(iii) (i), (ii) മാത്രം\n(iv) (ii) മാത്രം", options: ["(ii) മാത്രം", "(i) മാത്രം", "(iii) മാത്രം", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു മുറിയുടെ നീളവും വീതിയും യഥാക്രമം 10 m 75 cm-ഉം 8 m 25 cm-ഉം ആണ്. തറയിൽ പാകാവുന്ന ചതുരാകൃതി ടൈലിന്റെ ഏറ്റവും വലിയ വലിപ്പം:", options: ["20 cm × 20 cm", "25 cm × 25 cm", "30 cm × 30 cm", "15 cm × 15 cm"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "9808 × 625 =", options: ["6.13 × 10⁵", "613 × 10⁵", "61.3 × 10⁵", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A, B എന്നീ പൈപ്പുകൾ യഥാക്രമം 12 മണിക്കൂറും 15 മണിക്കൂറും കൊണ്ട് ഒരു ടാങ്ക് നിറയ്ക്കും. രണ്ടും ഒരുമിച്ചു തുറന്നാൽ എത്ര മണിക്കൂർ കൊണ്ട് നിറയും?", options: ["6 മണിക്കൂർ 40 മിനിറ്റ്", "5 മണിക്കൂർ 30 മിനിറ്റ്", "4 മണിക്കൂർ 35 മിനിറ്റ്", "4 മണിക്കൂർ 20 മിനിറ്റ്"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(x/y)¹² · y²⁴ · (z³)⁴ =", options: ["(xyz)⁶", "(xyz)⁸", "(xyz)¹²", "(xyz)²⁴"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രഘു ആദ്യ ഗഡുവായി 1000 രൂപ അടച്ചു. ഓരോ മാസവും 150 രൂപ വീതം വർദ്ധിപ്പിച്ചാൽ 30-ാമത്തെ ഗഡു എത്രയായിരിക്കും?", options: ["4450", "4750", "5250", "5350"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ദിവസം എത്ര തവണ ഒരു ക്ലോക്കിലെ സൂചികൾ പരസ്പരം ലംബ കോണിലായിരിക്കും?", options: ["12", "24", "44", "48"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "WFB, TGD, QHG, ______", options: ["NIK", "NIJ", "OIK", "OIJ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5, 16, 51, 158, ______", options: ["452", "481", "470", "485"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക:", options: ["SORE", "SOTLU", "MEJNIAS", "NORGAE"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "16/04/2020 തുടങ്ങി 9 മാസവും 5 ദിവസവും പൂർത്തിയാകുന്ന തീയതി:", options: ["16/01/2021", "16/12/2020", "22/01/2021", "20/01/2021"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Teacher could not help ______ at the criticism.", options: ["laughs", "to laugh", "laughing", "laugh"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "If I have the money, I ______ a new dress for you.", options: ["will buy", "would buy", "would have bought", "will have bought"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "My mother ______ in this house for ten years.", options: ["was living", "had been living", "has been living", "had lived"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "The poem tempts the readers to ponder ______ the beauty of nature.", options: ["in", "after", "into", "over"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Give a one word substitute for 'a person who loves books':", options: ["Bibliophile", "Omniscient", "Polyglot", "Omnipotent"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "The correctly spelt word is:", options: ["vacum", "vaccum", "vacuum", "vaccuum"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "What does the foreign phrase 'vis a vis' mean?", options: ["in addition to", "in relation to", "in contact with", "in charge of"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Sheep : Flock, Fish : ?", options: ["Cluster", "Colony", "Pod", "School"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: 'Change into reported speech: His father asked, "Do you think you know the lesson better than your teacher?"', options: ["His father asked whether he thought he knew the lesson better than his teacher", "His father asked whether he thinks he knew the lesson better than his teacher", "His father asked whether he thought he know the lesson better than his teacher", "His father asked whether he think he did know the lesson better than his teacher"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: 'Expand "RDX":', options: ["Research Department for Explosives", "Royal Defense Explosives", "Royal Demolition Explosive", "None of the above"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ പറയുന്നവയിൽ 'മകന്റെ ഭാര്യ' എന്നർത്ഥം വരുന്ന പദം ഏത്?", options: ["ജാമാതാവ്", "പ്രപൗത്രി", "സ്നുഷ", "ദൗഹിത്രി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "വ്യാകരണം പഠിച്ചിട്ടുള്ളവൻ — ഒറ്റപ്പദമേത്?", options: ["വ്യാകരണൻ", "വൈയാകരണൻ", "വ്യായാകരണൻ", "വേദപാരഗൻ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "തെറ്റായ പുല്ലിംഗ - സ്ത്രീലിംഗ ജോഡി കണ്ടെത്തുക:", options: ["ലേഖകൻ - ലേഖിക", "സ്വാമി - സ്വാമിനി", "ദേവൻ - ദേവി", "ജനകൻ - ജാനകി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "കൊന്നമരം എന്ന അർത്ഥം വരാത്ത പദമേത്?", options: ["അരഗ്വധം", "കർണ്ണികാരം", "സുവർണ്ണകം", "സൗപർണ്ണം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "അവസാനിപ്പിക്കുക എന്നർത്ഥം വരുന്ന ശൈലി ഏത്?", options: ["ഭരതവാക്യം ചൊല്ലുക", "കച്ച കെട്ടുക", "ഭാണ്ഡം മുറുക്കുക", "നക്ഷത്രക്കാലെണ്ണുക"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "പരോപകാരം എന്ന പദം പിരിച്ചെഴുതിയാൽ:", options: ["പരോ + ഉപകാരം", "പര + ഉപകാരം", "പരന് + ഉപകാരം", "പരൻ + ഉപകാരം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "അന്തർമുഖൻ എന്ന പദത്തിന്റെ വിപരീത പദം:", options: ["ബഹിർമുഖൻ", "അധോമുഖൻ", "ഏകമുഖൻ", "നാന്മുഖൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "'പാത്രമറിഞ്ഞ് ദാനം ചെയ്യണം' എന്ന പഴഞ്ചൊല്ലിന്റെ പൊരുൾ:", options: ["ഭിക്ഷക്കാർക്ക് ദാനം നൽകണം", "ആളറിഞ്ഞ് ദാനം നൽകണം", "ബുദ്ധിയുള്ളവർക്ക് ദാനം നൽകണം", "എല്ലാവർക്കും ദാനം നൽകണം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "തന്നിരിക്കുന്നവയിൽ തെറ്റായ ജോഡി ഏത്?", options: ["ക്ഷിതി - ഭൂമി", "രുധിരം - ചോര", "കപോലം - തലയോട്ടി", "സൂരൻ - ദേവൻ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "തന്നിരിക്കുന്നവയിൽ ശരിയായ വാക്യം ഏത്?", options: ["പരേതൻ ഒരു വയസ് പ്രായമുള്ള രണ്ട് ഇരട്ടക്കുട്ടികളുടെ പിതാവാണ്", "പരേതൻ ഒരു വയസ് മാത്രം പ്രായമുള്ള ഇരട്ടക്കുട്ടികളുടെ പിതാവാണ്", "പരേതൻ ഒരു വയസുള്ള ഇരട്ടക്കുട്ടികളുടെ പിതാവാണ്", "പരേതൻ ഒരു വയസുള്ള രണ്ട് ഇരട്ടക്കുട്ടികളുടെ പിതാവാണ്"], correctOptionIndex: 2 },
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
      titleEn: "Kerala PSC Assistant Salesman Stage I (097/2025-M, 02-Aug-2025) Final Key",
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
