import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2021 (128/2021-M Final Key)";
const EXAM_YEAR = 2021;
const MOCK_TEST_TITLE =
  "Assistant Salesman KSCSC 2021 (128/2021-M) — Official PYQ Mock Test (99 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 81–94, Code A)
// Post: Assistant Salesman (KSCSC Ltd.) - 10th Level Mains (12-Dec-2021)
// Official Final Answer Key (page 94, Code A). Duration: 1 hr 15 min (75 min).
// 1 officially deleted question ('X' in Final Key Code A) excluded: Q48.
const QUESTIONS = [
  // Q1–Q31 (pages 81–84)
  { subjectCode: "general-knowledge", questionMl: "രക്തരഹിത വിപ്ലവത്തിലൂടെ ഇംഗ്ലണ്ടിൽ പുറത്താക്കപ്പെട്ട രാജാവ്.", options: ["ജെയിംസ് രണ്ടാമൻ", "ഹെൻറി", "ചാൾസ്", "വില്യം ഒന്നാമൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഇംഗ്ലീഷുകാരുടെ ആദ്യത്തെ വ്യാപാര കേന്ദ്രം.", options: ["അഹമ്മദാബാദ്", "ബോംബെ", "മദ്രാസ്", "സൂറത്ത്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഡച്ചുകാരുടെ പ്രധാന കോളനിയായിരുന്ന രാജ്യം ഇതിൽ ഏതാണ് ?", options: ["കിഴക്കേ ആഫ്രിക്ക", "പടിഞ്ഞാറെ ആഫ്രിക്ക", "ഇന്തോനേഷ്യ", "മലേഷ്യ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശിപായി ലഹള എന്നറിയപ്പെടുന്ന 1857-ലെ കലാപത്തെ 'ലക്നൗവിൽ' നയിച്ചത് ആരാണ് ?", options: ["ബീഗം ഹസ്റത്ത് മഹൽ", "റാണി ലക്ഷ്മി ഭായി", "നാനാ സാഹിബ്", "താന്തിയാ തോപ്പി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഏഷ്യൻ ബോക്സിംഗ് ചാമ്പ്യൻഷിപ്പ്, 2021ന്റെ വേദി.", options: ["ബംഗ്ലാദേശ്", "ഇന്ത്യ", "ചൈന", "ദുബായ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സമുദ്രനിരപ്പിൽ നിന്ന് ഒരേ ഉയരമുള്ള സ്ഥലങ്ങളെ തമ്മിൽ യോജിപ്പിച്ചു വരയ്ക്കുന്ന സാങ്കൽപിക രേഖകളാണ്", options: ["ഫോം ലൈൻ", "സ്പോട്ട് ഹൈറ്റ്", "ബെഞ്ച് മാർക്ക്", "കോണ്ടൂർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോക്ടക് തടാകം ഏത് സംസ്ഥാനത്താണ് ?", options: ["കേരളം", "മണിപ്പൂർ", "ഉത്തരാഖണ്ഡ്", "രാജസ്ഥാൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉത്തരേന്ത്യൻ സമതല പ്രദേശങ്ങളിൽ ഏപ്രിൽ മെയ് മാസങ്ങളിൽ വീശുന്ന ചൂടുകാറ്റാണ്", options: ["ലൂ", "കാൽബൈശാഖി", "എൽ-നിനോ", "ചീരാ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും വലിയ കൽക്കരിപ്പാടം.", options: ["നെയ്‌വേലി", "ഝാറിയ", "കുൾട്ടി", "ദുർഗ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "സ്പേസ് എക്സ് എന്ന സ്വകാര്യ കമ്പനിയുടെ ബഹിരാകാശ ടൂറിസം പദ്ധതിയുടെ പേരെന്ത് ?", options: ["ഇൻസ്പിരേഷൻ 4", "ഇൻസ്പിരേഷൻ 3", "ഇൻസ്പിരേഷൻ 2", "ഇൻസ്പിരേഷൻ 1"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ഏതാണ് തെറ്റായത് ?\nതാഴെ കൊടുത്തിരിക്കുന്ന കോഡിൽ നിന്ന് തെരഞ്ഞെടുക്കുക.\n1) സുസ്ഥിര വികസനം പരിസ്ഥിതി സൗഹാർദപരമാണ്.\n2) സുസ്ഥിര വികസനം സാധ്യമാകണമെങ്കിൽ പാരമ്പര്യ ഊർജ്ജസ്രോതസ്സുകളെ ആശ്രയിക്കണം.\n3) സുസ്ഥിര വികസനത്തിന് താപ വൈദ്യുത പദ്ധതികൾ പ്രോത്സാഹിപ്പിക്കണം.", options: ["1 ഉം 2 ഉം മാത്രം", "3 ഉം 1 ഉം മാത്രം", "2 ഉം 3 ഉം മാത്രം", "3 മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ നവസാമ്പത്തിക പരിഷ്കാരങ്ങൾ നടപ്പിലാക്കിയതിന് ശേഷമുള്ള നിരീക്ഷണങ്ങൾ ചുവടെ ചേർക്കുന്നു.\n1) പ്രത്യക്ഷ വിദേശ നിക്ഷേപവും വിദേശ സ്ഥാപനങ്ങളുടെ നിക്ഷേപവും വർദ്ധിച്ചു.\n2) ഔട്ട്സോഴ്സിംഗ് (പുറം വാങ്ങൽ) അനേകം തൊഴിലവസരങ്ങൾ സൃഷ്ടിക്കുന്നുണ്ട്.\n3) തൊഴിൽ രഹിത വളർച്ച (Jobless Growth) നിലനിൽക്കുന്നു.", options: ["1 ഉം 3 ഉം മാത്രം തെറ്റാണ്", "1 ഉം 2 ഉം മാത്രം ശരിയാണ്", "1 ഉം 2 ഉം 3 ഉം തെറ്റാണ്", "1 ഉം 2 ഉം 3 ഉം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ സംഘടിത മേഖലയുമായി (Organised Sector) ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏവ ?\nതാഴെ കൊടുത്തിരിക്കുന്ന കോഡിൽ നിന്ന് തെരഞ്ഞെടുക്കുക.\n1) തൊഴിൽ നിബന്ധനകൾ നിശ്ചയിച്ചിരിക്കുന്നു.\n2) ഗവൺമെന്റ് നിയന്ത്രണം ഉണ്ട്.\n3) താഴ്ന്ന വരുമാനം.\n4) ധാരാളം സാമൂഹ്യ സുരക്ഷാ ആനുകൂല്യങ്ങൾ ലഭിക്കുന്നു.", options: ["1 ഉം 2 ഉം 4 ഉം മാത്രം", "3 ഉം 4 ഉം മാത്രം", "1 ഉം 2 ഉം 3 ഉം മാത്രം", "മുകളിൽ പറഞ്ഞവയെല്ലാം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി/ജോഡികൾ കണ്ടെത്തുക.\n1) ആബിദ് ഹുസൈൻ കമ്മീഷൻ — വ്യാപാരനയ പരിഷ്കരണം\n2) ഹരിത വിപ്ലവം — പഴം, പച്ചക്കറി, കൃഷി\n3) ബ്രട്ട്ലാൻഡ് കമ്മീഷൻ — സുസ്ഥിര വികസനം\n4) സുവർണ്ണ വിപ്ലവം — വിപണന മിച്ചം", options: ["1 ഉം 3 ഉം മാത്രം ശരിയാണ്", "2 ഉം 4 ഉം മാത്രം ശരിയാണ്", "2 ഉം 3 ഉം 4 ഉം മാത്രം ശരിയാണ്", "1 ഉം 4 ഉം മാത്രം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2020-21 സാമ്പത്തിക സർവേ പ്രകാരം 2021-22 സാമ്പത്തിക വർഷത്തിൽ ഇന്ത്യയുടെ G. D. P. വളർച്ചാ നിരക്ക് എന്തായിരിക്കും ?", options: ["10%", "11%", "9%", "12%"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ തിരിച്ചറിയൽ രേഖ എന്ന് എൻ. എ. പൽക്കീവാല വിശേഷിപ്പിച്ചത്.", options: ["മൗലികാവകാശങ്ങൾ", "ആമുഖം", "നിർദ്ദേശക തത്വങ്ങൾ", "മൗലിക കടമകൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങൾക്ക് ഭരണഘടനാ പദവി ശുപാർശ ചെയ്ത കമ്മീഷൻ.", options: ["സർക്കാരിയ കമ്മീഷൻ", "മണ്ഡൽ കമ്മീഷൻ", "ബൽവന്ത്‌റായ് മേത്ത കമ്മിറ്റി", "പി. കെ. തൂംഗൻ കമ്മിറ്റി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മൗലികാവകാശങ്ങൾ സംരക്ഷിക്കുന്നതിന് റിട്ട് പുറപ്പെടുവിക്കാൻ സുപ്രീം കോടതിക്ക് അധികാരം നൽകുന്ന അനുഛേദം ഏത് ?", options: ["അനുഛേദം 226", "അനുഛേദം 17", "അനുഛേദം 32", "അനുഛേദം 368"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "രാഷ്ട്രത്തിന്റെ നിർദ്ദേശക തത്വങ്ങൾ ഏതു രാജ്യത്തിന്റെ ഭരണഘടനയുടെ സ്വാധീനത്തിൽ നിന്നും രൂപം കൊണ്ടതാണ് ?", options: ["അയർലന്റ്", "ബ്രിട്ടൺ", "കാനഡ", "ആസ്ത്രേലിയ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "സുപ്രീംകോടതിയുടെ ഇപ്പോഴത്തെ ചീഫ് ജസ്റ്റിസ്.", options: ["ജസ്റ്റിസ്. എസ്. എ. ബോബ്ഡെ", "ജസ്റ്റിസ്. എൻ. വി. രമണ", "ജസ്റ്റിസ്. അൾട്ടമാസ് കബീർ", "ജസ്റ്റിസ്. എച്ച്. ജെ. കനിയ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "തിരുവിതാംകൂർ പ്രദേശത്തെ കൃഷിക്കാരുടെ മാഗ്നാകാർട്ട എന്ന് വിശേഷിപ്പിക്കുന്ന ഭൂനിയമനിർമ്മാണ വിളംബരം.", options: ["പാട്ടം വിളംബരം", "രാജകീയ വിളംബരം", "കുടിയായ്മ നിയമം", "അഞ്ചാം നമ്പർ റഗുലേഷൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റിയുടെ വൈസ് ചെയർമാൻ.", options: ["മുഖ്യമന്ത്രി", "പ്രധാനമന്ത്രി", "റവന്യൂമന്ത്രി", "ആരോഗ്യമന്ത്രി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കാണാതായ കുട്ടികളെ കണ്ടെത്തുന്നതിനു വേണ്ടി സംസ്ഥാന സർക്കാർ രൂപീകരിച്ച പദ്ധതിയാണ്.", options: ["ഓപ്പറേഷൻ വാത്സല്യ", "നിർഭയ", "ഓപ്പറേഷൻ വിജയ്", "പിങ്ക് പോലീസ്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "സംസ്ഥാന വനിതാ കമ്മീഷൻ അധ്യക്ഷ.", options: ["എം. സി. ജോസഫൈൻ", "പി. സതീദേവി", "പി. കെ. ശ്രീമതി", "കെ. കെ. ശൈലജ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യ ശരീരത്തിൽ ഇൻസുലിൻ പുറപ്പെടുവിക്കുന്ന ഗ്രന്ഥി.", options: ["കരൾ", "പാൻക്രിയാസ്", "പിറ്റ്യൂറ്ററി", "പൈനിയൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പരിസ്ഥിതി സംഘടനയായ IUCN ന്റെ ആസ്ഥാനം.", options: ["ആംസ്റ്റർഡാം", "നെയ്റോബി", "സ്വിറ്റ്സർലൻഡ്", "ന്യൂയോർക്ക്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കോവിഡ് രോഗകാരിയായ സാർസ് കോവ് - 2 ജനിതകപരമായി ഏതിനം വൈറസാണ് ?", options: ["RNA വൈറസ്", "DNA വൈറസ്", "ssDNA വൈറസ്", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "B.C.G. വാക്സിൻ ഏത് രോഗപ്രതിരോധത്തിനു വേണ്ടിയുള്ളതാണ് ?", options: ["ഡിഫ്തീരിയ", "മെനിൻജൈറ്റിസ്", "വില്ലൻ ചുമ", "ക്ഷയം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഖരമാലിന്യ സംസ്കരണത്തിലെ മികവിന് തദ്ദേശ സ്ഥാപനങ്ങൾക്കുള്ള കേരള സർക്കാരിന്റെ ശുചിത്വ പുരസ്കാരം.", options: ["നവകേരള പുരസ്കാരം", "ഹരിതകേരള പുരസ്കാരം", "പരിസ്ഥിതി സംരക്ഷണ പ്രവൃത്തി പുരസ്കാരം", "പരിസ്ഥിതി മിത്രം പുരസ്കാരം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ബസ്സിൽ റിയർ വ്യൂ മിറർ ആയി ഉപയോഗിച്ചിരിക്കുന്ന കോൺവെക്സ് ദർപ്പണത്തിന്റെ ഫോക്കസ് ദൂരം 0.5 മീറ്ററാണ്. ഇതിന്റെ വക്രതാ ആരം നിർണ്ണയിക്കുക.", options: ["1 മീറ്റർ", "0.5 മീറ്റർ", "1.2 മീറ്റർ", "0.6 മീറ്റർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ധ്രുവപ്രദേശത്തു നിന്നും ഭൂമധ്യരേഖാ പ്രദേശത്തേക്ക് പോകുന്തോറും ഭൂഗുരുത്വ ത്വരണത്തിന്റെ (g) മൂല്യം.", options: ["കൂടുന്നു", "കുറയുന്നു", "ആദ്യം കൂടുന്നു പിന്നീട് കുറയുന്നു", "മാറ്റമൊന്നുമില്ല"], correctOptionIndex: 1 },
  // Q32–Q60 (pages 85–88; Q48=X skipped)
  { subjectCode: "general-knowledge", questionMl: "ഒരു വസ്തുവിന്റെ സ്ഥാനാന്തരം സമയത്തിന്റെ വർഗ്ഗത്തിന് ആനുപാതികമാണെങ്കിൽ ആ വസ്തുവിന്റെ ചലനം", options: ["സമപ്രവേഗം", "ത്വരണം കൂടുന്നു", "സമത്വരണം", "ത്വരണം കുറയുന്നു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അഷ്ടകനിയമം പാലിക്കാത്ത പൂജ്യം ഗ്രൂപ്പ് മൂലകം ഏത് ?", options: ["ഹീലിയം", "നൈട്രജൻ", "നിയോൺ", "ആർഗൺ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഡയമണ്ടിന്റെ മഞ്ഞ നിറത്തിന് കാരണമായ മൂലകം ഏത് ?", options: ["ബോറോൺ", "സിലിക്കൺ", "ഹീലിയം", "നൈട്രജൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒന്നാം ലോകമഹായുദ്ധത്തിൽ രാസായുധമായി ഉപയോഗിച്ച മൂലകം ഏത് ?", options: ["ക്ലോറിൻ", "ഫ്ലൂറിൻ", "ഓക്സിജൻ", "ഹൈഡ്രജൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഖ്യാൽ എന്ന മനോഹരമായ സംഗീത രൂപത്തിലൂടെ ഹിന്ദുസ്ഥാനി സംഗീതത്തിന് അടിത്തറ പാകിയ വ്യക്തി ആരാണ് ?", options: ["പണ്ഡിറ്റ് രവിശങ്കർ", "അമീർ ഖുസ്രോ", "ടാൻസെൻ", "ബീഗം അക്തർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കായിക രംഗത്തെ മികച്ച പ്രകടനത്തിന് ഇന്ത്യയിൽ നൽകുന്ന ഏറ്റവും ഉയർന്ന അവാർഡ്.", options: ["അർജ്ജുന അവാർഡ്", "ദ്രോണാചാര്യ അവാർഡ്", "മേജർ ധ്യാൻചന്ദ് ഖേൽരത്ന അവാർഡ്", "രാഷ്ട്രീയ ഖേൽ പ്രോത്സാഹൻ പുരസ്കാർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗോവിന്ദൻ കുട്ടി എന്ന കഥാപാത്രം എം. ടി. വാസുദേവൻ നായരുടെ ഏത് കൃതിയുമായി ബന്ധപ്പെട്ടതാണ് ?", options: ["നാലുകെട്ട്", "മഞ്ഞ്", "അറബിപ്പൊന്ന്", "അസുരവിത്ത്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "അയ്യങ്കാളി വള്ളംകളി ഏത് കായലിലാണ് നടക്കുന്നത് ?", options: ["വെള്ളായണിക്കായൽ", "പുന്നമടക്കായൽ", "വേമ്പനാട്ടുകായൽ", "അഷ്ടമുടിക്കായൽ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ടോക്കിയോ പാരാലിമ്പിക്സിൽ രണ്ട് മെഡലുകൾ നേടിയ ഇന്ത്യൻ വനിത.", options: ["ഭവിന പട്ടേൽ", "സോനാൽ പട്ടേൽ", "അവനി ലേഖര", "മീരാബായി ചാനു"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2020 ലെ എഴുത്തച്ഛൻ പുരസ്കാര ജേതാവ് ആരാണ് ?", options: ["പി. സച്ചിദാനന്ദൻ", "പോൾ സക്കറിയ", "എം. മുകുന്ദൻ", "ശൂരനാട് കുഞ്ഞൻപിള്ള"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "MAN ന്റെ പൂർണ്ണരൂപം.", options: ["Minimum Area Network", "Maximum Area Network", "Metropolitan Area Network", "Mono Area Network"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മോസില്ല ഫയർഫോക്സ് എന്തിനുദാഹരണമാണ് ?", options: ["ബ്രൗസർ", "സെർച്ച് എൻജിൻ", "സോഷ്യൽ മീഡിയ", "വെബ്സൈറ്റ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ മഹാസമുദ്ര മേഖലയിൽ നാവിഗേഷൻ ആവശ്യങ്ങൾക്കായി ISRO തദ്ദേശീയമായി വികസിപ്പിച്ചെടുത്ത സിസ്റ്റം ഇവയിൽ ഏതാണ് ?", options: ["IONS", "ICNSS", "IOSNS", "IRNSS"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ വോളറ്റയിൽ മെമ്മറി ഏതാണ് ?", options: ["ROM", "RAM", "ഫ്ലാഷ് ഡ്രൈവ്", "ബ്ലൂ-റേ ഡിസ്ക്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മുഖ്യവിവരാവകാശകമ്മീഷണറെയും മറ്റ് കേന്ദ്രവിവരാവകാശ കമ്മീഷണർമാരെയും തിരഞ്ഞെടുക്കുവാനുള്ള കമ്മറ്റിയിൽ അംഗമല്ലാത്തതാര് ?", options: ["ഇന്ത്യൻ പ്രധാനമന്ത്രി", "ലോക്സഭാ പ്രതിപക്ഷനേതാവ്", "സുപ്രീം കോടതി ചീഫ് ജസ്റ്റിസ്", "പ്രധാനമന്ത്രി നിയമിക്കുന്ന കേന്ദ്ര കാബിനറ്റ് മന്ത്രി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ 2005-ലെ ഗാർഹിക പീഡന നിരോധന നിയമപ്രകാരം പ്രൊട്ടക്ഷൻ ഓഫീസറുടെ ചുമതലയല്ലാത്തതേത് ?", options: ["ബന്ധപ്പെട്ട മന്ത്രാലയങ്ങളുടെയും NGO-കളുടെയും സേവനങ്ങൾ ഏകോപിപ്പിക്കുക.", "സങ്കടപ്പെട്ട വ്യക്തിക്ക് ലീഗൽ സർവ്വീസസ് അതോറിറ്റി നിയമപ്രകാരം നിയമസഹായം ഉറപ്പു വരുത്തുക.", "മജിസ്ട്രേറ്റിനെ അദ്ദേഹത്തിന്റെ ചുമതലകൾ നിർവ്വഹിക്കുവാൻ സഹായിക്കുക.", "ഗാർഹിക സംഭവത്തെക്കുറിച്ച് റിപ്പോർട്ട് തയ്യാറാക്കുക."], correctOptionIndex: 0 },
  // Q48 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "നിർമ്മാതാവോ സേവനദാതാവോ നൽകുന്ന തെറ്റോ തെറ്റിദ്ധരിപ്പിക്കുന്നതോ ആയ പരസ്യങ്ങൾക്ക്, 2019-ലെ ഉപഭോക്തൃ സംരക്ഷണ നിയമപ്രകാരം ചുമത്തുന്ന പരമാവധി ശിക്ഷ.", options: ["2 വർഷം വരെയുള്ള ജയിൽ വാസവും 10 ലക്ഷം രൂപ പിഴയും", "2 വർഷം വരെയുള്ള ജയിൽ വാസവും 20 ലക്ഷം രൂപ പിഴയും", "3 വർഷം വരെയുള്ള ജയിൽ വാസവും 10 ലക്ഷം രൂപ പിഴയും", "5 വർഷം വരെയുള്ള ജയിൽ വാസവും 50 ലക്ഷം രൂപ പിഴയും"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ഏതൊക്കെയാണ് “ബേട്ടി ബച്ചാവോ ബേട്ടി പഠാവോ യോജന”യുടെ പ്രധാന ലക്ഷ്യങ്ങൾ ?\n1) പെൺകുട്ടികളുടെ നിലനിൽപ്പും സംരക്ഷണവും ഉറപ്പുവരുത്തുക.\n2) പെൺകുട്ടികൾക്ക് തൊഴിലധിഷ്ഠിത പരിശീലനം ഉറപ്പു വരുത്തുക.\n3) പെൺകുട്ടികളുടെ വിദ്യാഭ്യാസവും പങ്കാളിത്തവും ഉറപ്പു വരുത്തുക.\n4) ലിംഗാധിഷ്ഠിത ഗർഭച്ഛിദ്രം തടയുക.", options: ["1, 2 & 3", "2 & 3", "1, 2, 3 & 4", "1, 3 & 4"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു പരീക്ഷയിൽ 30% കുട്ടികൾ വിജയിച്ചു. വിജയിച്ച കുട്ടികളുടെ എണ്ണം 60 ആണെങ്കിൽ പരാജയപ്പെട്ടവരുടെ എണ്ണം എത്ര ?", options: ["40", "70", "140", "200"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ത്രികോണത്തിന്റെ കോണളവുകൾ 2 : 3 : 4 എന്ന അംശബന്ധത്തിലാണ്. ആ ത്രികോണത്തിന്റെ ഏറ്റവും വലിയ കോണളവും ഏറ്റവും ചെറിയ കോണളവും തമ്മിലുള്ള വ്യത്യാസം എത്ര ?", options: ["80", "60", "40", "20"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A എന്ന സ്ഥലത്തു നിന്നും B എന്ന സ്ഥലത്തേക്കുള്ള നേർദൂരം 15 കി. മീ ആണ്. ഒരാൾ 6 am ന് A യിൽ നിന്ന് പുറപ്പെട്ട് B യിലേക്ക് 10 കി. മീ/മണിക്കൂർ വേഗതയിൽ സഞ്ചരിക്കുന്നു. മറ്റൊരാൾ അതേസമയത്ത് B യിൽ നിന്ന് പുറപ്പെട്ട് 20 കി. മീ/മണിക്കൂർ വേഗതയിൽ A യിലേക്ക് സഞ്ചരിക്കുന്നു. ഏത് സമയത്ത് ഇവർ പരസ്പരം കണ്ടുമുട്ടും ?", options: ["7 am", "7.30 am", "6.45 am", "6.30 am"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2 മുതലുള്ള ആദ്യത്തെ 50 ഇരട്ട സംഖ്യകളുടെ ശരാശരി എത്ര ?", options: ["100", "50", "51", "49"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "1100 നോട് ഏറ്റവും ചെറിയ ഏത് സംഖ്യ കൂട്ടിയാൽ ഒരു പൂർണ്ണ വർഗ്ഗസംഖ്യ ലഭിക്കും ?", options: ["56", "24", "69", "48"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന ശ്രേണിയിലെ അടുത്ത സംഖ്യ ഏത് ?\n0, 7, 26, 63, 124,", options: ["215", "210", "225", "205"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിൽ സമയം 8.20 ആയാൽ മണിക്കൂർ സൂചിക്കും മിനിറ്റു സൂചിക്കും ഇടയിലുള്ള കോണിന്റെ അളവ് എത്ര ഡിഗ്രി ആയിരിക്കും ?", options: ["100", "110", "120", "130"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "KING = GEJC ആയാൽ LORD = ________", options: ["HLPB", "HRUF", "HKNZ", "HZBC"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ A എന്ന സ്ഥലത്തു നിന്നും നേരെ കിഴക്കോട്ട് 5 കി. മീ സഞ്ചരിച്ച ശേഷം അവിടെ നിന്ന് നേരെ വടക്കോട്ട് 3 കി. മീ സഞ്ചരിച്ചു. വീണ്ടും അവിടെ നിന്ന് നേരെ പടിഞ്ഞാറോട്ട് 1 കി. മീ സഞ്ചരിച്ച് B എന്ന സ്ഥലത്ത് എത്തിച്ചേർന്നു. എങ്കിൽ A യിൽ നിന്നും B യിലേക്കുള്ള ഏറ്റവും കുറഞ്ഞ ദൂരം എത്ര ?", options: ["6 കി. മീ", "5 കി. മീ", "4 കി. മീ", "3 കി. മീ"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്യൂവിൽ അരുണിന്റെ സ്ഥാനം മുൻപിൽ നിന്ന് 17-ാം മതും പുറകിൽ നിന്ന് 33-ാമതും ആണ്. എങ്കിൽ ആ ക്യൂവിൽ ആകെ എത്ര പേരുണ്ട് ?", options: ["48", "49", "50", "51"], correctOptionIndex: 1 },
  // Q61–Q100 (pages 89–93)
  { subjectCode: "general-english", questionMl: "Choose the appropriate verb to fill in the blank.\nEvery boy and every girl ______ given a packet of chocolates.", options: ["was", "were", "are", "has"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Fill in with appropriate articles.\n______ banyan is a kind of fig tree.", options: ["An", "The", "A", "None of the above"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: 'Report the given sentence and choose the correct option.\nHe said to me, "please help me".', options: ["He told me if I could help him", "He said to me that I help him", "He told me please help me", "He requested me to help him"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Choose the passive form of the given sentence.\nI know him", options: ["I have known him", "He is known to me", "He knows me", "I knew him"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the appropriate question tag.\nI am working hard, ______ ?", options: ["amn't I ?", "aren't I ?", "am I ?", "isn't it ?"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correctly spelt word.", options: ["pronounciation", "pronunsiation", "pronunciation", "pronounsiation"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Choose one word substitute for\nA person who undergoes training in any trade or occupation.", options: ["A candidate", "A fellow", "An apprentice", "An examiner"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Find the appropriate meaning of the underlined idiom.\nWe are planning a surprise party for our son. Be careful not to let the cat out of the bag.", options: ["Reveal a secret by mistake", "Do not make judgement", "We are gifting a cat", "Do not let the cat run away"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the word which suits best.\nI ordered pineapple pudding for ______ after my dinner.", options: ["desert", "dessert", "disert", "dissert"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Find the word opposite in meaning to 'Loquacious'.", options: ["Liability", "Relevant", "Reticent", "Stale"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം തെരഞ്ഞെടുക്കുക.", options: ["നിർജരി", "നിർധരി", "നിർജ്ജരി", "നിർത്സരി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "അർത്ഥത്തിന്റെ അടിസ്ഥാനത്തിൽ കൂട്ടത്തിൽ പെടാത്ത പദം ഏത് ?", options: ["അമലം", "വിമലം", "കമലം", "നിർമലം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ദർശകൻ – സ്ത്രീലിംഗപദം", options: ["ദർശിക", "ദർശകി", "ദർശക", "ദർശിനി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "പുറമെ മോടിപിടിപ്പിക്കുന്നത് നിരർത്ഥകമാണെന്ന് സൂചിപ്പിക്കുന്ന ചൊല്ലേതാണ് ?", options: ["ഉപ്പോളം വരുമോ ഉപ്പിലിട്ടത്", "കാക്ക കുളിച്ചാൽ കൊക്കാകുമോ", "കാക്കയ്ക്കും തൻകുഞ്ഞ് പൊൻകുഞ്ഞ്", "കാക്ക കണ്ടറിയും കൊക്ക് കൊണ്ടേ അറിയൂ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "വചനതലത്തിൽ വ്യത്യസ്തത പുലർത്തുന്ന പദം കണ്ടെത്തുക.", options: ["വാദ്ധ്യാർ", "വൈദ്യർ", "സ്വാമികൾ", "കുട്ടികൾ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "നിരീശ്വരൻ – പിരിച്ചെഴുതുക.", options: ["നിര + ഈശ്വരൻ", "നിരി + ഈശ്വരൻ", "നി: + ശ്വരൻ", "നി: + ഈശ്വരൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "അ + അൾ – ചേർത്തെഴുതുക.", options: ["അവകൾ", "അവൾ", "അയാൾ", "ആയാൾ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ഭൂമി എന്ന അർത്ഥം വരാത്ത പദം.", options: ["വപുസ്സ്", "മേദിനി", "ക്ഷോണി", "ധര"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "കുടിക്കാൻ ആഗ്രഹിക്കുന്ന ആൾ.", options: ["ജിജ്ഞാസു", "പിപാസു", "പിപഠിഷു", "മോക്ഷേച്ഛു"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ആകർഷണം – വിപരീത പദം കണ്ടെത്തുക.", options: ["വികർഷണം", "അനാകർഷണം", "നിരാകർഷണം", "പ്രഹർഷണം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് നിയമത്തിന്റെ അടിസ്ഥാനത്തിലാണ് നിലവിൽ കേരളത്തിൽ റേഷനിംഗ് സംവിധാനം പ്രവർത്തിക്കുന്നത് ?", options: ["കേരള റേഷനിംഗ് ഓർഡർ 1966", "സിവിൽ സപ്ലൈസ് മാന്വൽ 1978", "ദേശീയ ഭക്ഷ്യഭദ്രതാ നിയമം, 2013", "TPDS കൺട്രോൾ ഓർഡർ 2021"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അന്ത്യോദയ അന്നയോജന വിഭാഗത്തിൽപ്പെട്ട റേഷൻ കാർഡിന് പ്രതിമാസം എത്ര കി. ഗ്രാം ഭക്ഷ്യധാന്യത്തിന് അർഹതയുണ്ട് ?", options: ["ഒരംഗത്തിന് 5 കി.ഗ്രാം", "30 കി.ഗ്രാം", "35 കി.ഗ്രാം", "25 കി.ഗ്രാം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആദ്യത്തെ കേരള സംസ്ഥാന ഭക്ഷ്യ കമ്മീഷൻ ചെയർമാൻ.", options: ["കെ. വി. മോഹൻ കുമാർ", "പി. തിലോത്തമൻ", "ജി. ആർ. അനിൽ", "ഡോ. സജിത്ത് ബാബു"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഭക്ഷ്യഭദ്രതാ നിയമപ്രകാരം അർഹതപ്പെട്ട ഭക്ഷ്യധാന്യങ്ങൾ ലഭിക്കുന്നില്ലായെന്ന പരാതികളിൽ തീരുമാനമെടുക്കുന്നതിനായി നിയമിക്കപ്പെട്ട ജില്ലാ പരാതി പരിഹാര ഓഫീസർ (DGRO) ആരാണ് ?", options: ["ജില്ല കലക്ടർ", "ജില്ല സപ്ലൈ ഓഫീസർ", "സപ്ലൈകോ റീജണൽ മാനേജർ", "അഡി. ഡിസ്ട്രിക്റ്റ് മജിസ്ട്രേറ്റ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2021 ലെ കേരള ടാർജറ്റഡ് പബ്ലിക് ഡിസ്ട്രിബ്യൂഷൻ സിസ്റ്റം കൺട്രോൾ ഓർഡർ പ്രകാരം റേഷൻ കാർഡിന് അർഹതയുണ്ടാവാൻ നിർബന്ധമില്ലാത്തത് ഏത് ?", options: ["ഇന്ത്യൻ പൗരനായിരിക്കണം", "കേരളത്തിൽ താമസിക്കുന്ന ആളായിരിക്കണം", "ഇന്ത്യയിലെ ഒരു സ്ഥലത്തും റേഷൻ കാർഡിൽ ഉൾപ്പെട്ടിരിക്കരുത്", "സ്വന്തമായി വീടുണ്ടായിരിക്കണം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സപ്ലൈകോയുടെ തനത് ബ്രാന്റ്.", options: ["കൈരളി", "മാവേലി", "ശബരി", "കേര"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നെൽ കർഷകരിൽ നിന്നും നെല്ല് സംഭരിക്കുന്നതിനായി കേരള സർക്കാർ നിയോഗിച്ച ഏജൻസി.", options: ["കൃഷി ഭവനുകൾ", "കൺസ്യൂമർ ഫെഡ്", "സപ്ലൈകോ", "മാർക്കറ്റിംഗ് ഫെഡ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "റേഷൻ ഗോഡൗണുകളിൽ നിന്നും റേഷൻ കടകളിലേക്ക് ഭക്ഷ്യധാന്യങ്ങൾ വിതരണം നടത്തുന്നതിനായി ഉപയോഗിക്കുന്ന സോഫ്റ്റ്‌വെയർ.", options: ["AEPDS", "SCMS", "DMS", "OMS"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സ്ഥാപനങ്ങൾക്ക് ഭക്ഷ്യധാന്യങ്ങൾ വില്പന നടത്തുമ്പോൾ സപ്ലൈകോ ഈടാക്കുന്ന നിരക്ക്.", options: ["ഫ്രീ സെയിൽ റേറ്റ്", "ബൾക്ക് റേറ്റ്", "സബ്സിഡി റേറ്റ്", "ഇതൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സപ്ലൈകോ ഔട്ട്‌ലറ്റുകളിൽ വിൽപ്പനക്കായി ഉപയോഗിക്കുന്ന സോഫ്റ്റ്‌ വെയർ.", options: ["DMS", "OMS", "CMS", "RMS"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഭക്ഷ്യ ഭദ്രതാ നിയമപ്രകാരം കേരളത്തിൽ റേഷൻ കടകളിലേക്ക് വാതിൽപ്പടി വിതരണം നടത്തുന്നതിനായി നിയോഗിക്കപ്പെട്ട നോഡൽ ഏജൻസി.", options: ["കൺസ്യൂമർ ഫെഡ്", "സെൻട്രൽ വെയർ ഹൗസിംഗ് കോർപ്പറേഷൻ", "സ്റ്റേറ്റ് വെയർ ഹൗസിംഗ് കോർപ്പറേഷൻ", "സപ്ലൈകോ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സപ്ലൈകോയുടെ നിയന്ത്രണത്തിലുള്ള കൗൺസിൽ ഫോർ ഫുഡ് റിസർച്ച് ആന്റ് ഡവലപ്പ്മെന്റ് എന്ന സ്ഥാപനം സ്ഥിതി ചെയ്യുന്നത്.", options: ["റാന്നി", "കോന്നി", "കൊച്ചി", "തിരുവനന്തപുരം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ജില്ലാ ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷന്റെ സാമ്പത്തിക അധികാര പരിധി.", options: ["ഒരു കോടി രൂപ", "20 ലക്ഷം രൂപ", "50 ലക്ഷം രൂപ", "10 കോടി രൂപ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ജില്ലാ ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷനിൽ കേസ് ഫയൽ ചെയ്യുന്നതിനുള്ള ഫീസ് നിരക്കുകളിൽ തെറ്റായത് ഏത് ?", options: ["5 ലക്ഷം രൂപ വരെ ഫീസ് ഇല്ല", "5 ലക്ഷം മുതൽ 10 ലക്ഷം വരെ 200 രൂപ", "10 ലക്ഷം മുതൽ 20 ലക്ഷം വരെ 400 രൂപ", "20 ലക്ഷം മുതൽ 50 ലക്ഷം വരെ 2000 രൂപ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം 2019 നിലവിൽ വന്നത്.", options: ["2019 ഡിസംബർ 20", "2020 ജൂലായ് 20", "2020 ജനുവരി 20", "2019 നവംബർ 20"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ജില്ലാ ഉപഭോക്തൃ പരാതി പരിഹാര കമ്മീഷനിൽ നൽകിയ പരാതിയിലെ വിധി തൃപ്തികരമല്ലെങ്കിൽ എത്ര ദിവസത്തിനകമാണ് സംസ്ഥാന ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷനിൽ അപ്പീൽ നൽകേണ്ടത് ?", options: ["30 ദിവസത്തിനകം", "45 ദിവസത്തിനകം", "15 ദിവസത്തിനകം", "25 ദിവസത്തിനകം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മാർക്കറ്റിങ്ങ് മാനേജ്മെന്റിൽ 'CRM' എന്നതിന്റെ പൂർണ്ണരൂപം എന്ത് ?", options: ["ക്രൈറ്റീരിയ റിലേറ്റഡ് മാനേജ്മെന്റ്", "കസ്റ്റമർ റിലേഷൻഷിപ്പ് മാനേജ്മെന്റ്", "കമ്പനി റിലേഷൻഷിപ്പ് മാനേജ്മെന്റ്", "കലക്ഷൻ റിലേറ്റഡ് മാനേജ്മെന്റ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പുതുതായി ഒരു ഉൽപ്പന്നം മാർക്കറ്റിൽ ഇറക്കുമ്പോൾ പെനിട്രേഷൻ വില നിർണ്ണയം നടത്തുക എന്നാൽ", options: ["വലിയ വില നിശ്ചയിക്കുക", "സൗജന്യമായി നൽകുക", "കുറഞ്ഞ വില നിശ്ചയിക്കുക", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മാർക്കറ്റിങ്ങ് മിക്സിലെ നാല് 'P' കളാണ്, ഉൽപ്പന്നം (Product), വില (Price), സ്ഥലം (Place), ________", options: ["പോളിസി (Policy)", "പോപ്പുലേഷൻ (Population)", "പ്രമോഷൻ (Promotion)", "പൊലൂഷൻ (Pollution)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതാണ് രജിസ്റ്റേർഡ് ബ്രാന്റ് നെയിം ?", options: ["ബ്രാന്റ് ലേബൽ", "ഗ്രേഡ് ലേബൽ", "ലേബൽ", "ട്രേഡ് മാർക്ക്"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC Assistant Salesman KSCSC 2021 (128/2021-M) Final Key",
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
