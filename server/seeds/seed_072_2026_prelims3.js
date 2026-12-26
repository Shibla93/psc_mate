import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Prelims 2026 Stage 3 (072/2026 Final Key)";
const EXAM_YEAR = 2026;
const MOCK_TEST_TITLE =
  "10th Prelims 2026 Stage 3 (072/2026) — Official PYQ Mock Test (98 Qs)";

// Extracted visually from 072-2026-10th prelims stage 3.pdf (Code A) with Official FINAL Answer Key (page 17).
// 2 officially deleted questions ('X' in Final Key Code A) excluded: Q53, Q61.
// Revised Final Key answers applied: Q1=C, Q43=A, Q51=D, Q65=A.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "ജലസംഭരണികളുടെ അവശിഷ്ടങ്ങൾ കണ്ടെത്തിയ സിന്ധുനദീതട നഗരം:", options: ["ഷോർട്ടുഗായ്", "ചാൻഹുദാരോ", "ധോളവീര", "മോഹൻജോ ദാരോ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സി.ഇ. ഒന്നാം നൂറ്റാണ്ടിൽ നാണയങ്ങൾ പുറത്തിറക്കിയ ഇന്ത്യൻ ഗോത്ര റിപ്പബ്ലിക്:", options: ["പാഞ്ചാലം", "യൗധേയർ", "വജ്ജി", "ഛേദി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ബ്രിട്ടീഷുകാർ രാജ്മഹൽ കുന്നിന്റെ താഴ്വരയിൽ സന്താളുകളെ അധിവസിപ്പിച്ച പ്രദേശം:", options: ["ഹസാരിബാഗ്", "പഹാരിയ", "ദൽഭൂം", "ദാമിൻ കോഹ്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരള ഹൈക്കോടതിയുടെ പുതിയ ചീഫ് ജസ്റ്റിസ് (2026) ആരാണ്?", options: ["സൗമൻ സെൻ", "കെ.ടി. കോശി", "നിധിൻ മധുകർ ജാംദാർ", "ആശിഷ് ജിതേന്ദ്ര ദേശായ്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "64-ാമത് കേരള സ്കൂൾ കലോത്സവത്തിൽ കിരീടം നേടിയ ജില്ല:", options: ["പാലക്കാട്", "കോഴിക്കോട്", "കണ്ണൂർ", "തൃശ്ശൂർ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ ഓടക്കുഴൽ പുരസ്കാരം നേടിയ വ്യക്തി:", options: ["ഇ.വി. രാമകൃഷ്ണൻ", "ഇ.പി. രാജഗോപാലൻ", "എൻ. പ്രഭാകരൻ", "അംബികാസുതൻ മാങ്ങാട്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അയ്യാവഴി എന്നറിയപ്പെടുന്ന വിശ്വാസ സമ്പ്രദായത്തിന്റെ സ്ഥാപകൻ:", options: ["ഇ.വി. രാമസ്വാമി", "വൈകുണ്ഠ സ്വാമികൾ", "ചട്ടമ്പി സ്വാമികൾ", "തൈക്കാട് അയ്യാസ്വാമി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അഭിനവ കേരളം മാസിക പ്രസിദ്ധീകരിച്ച സാമൂഹ്യപരിഷ്കർത്താവ്:", options: ["വക്കം അബ്ദുൾ ഖാദർ മൗലവി", "ചട്ടമ്പി സ്വാമി", "ശ്രീനാരായണഗുരു", "വാഗ്ഭടാനന്ദൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1818 കൊച്ചിയിൽ ആദ്യത്തെ ഇംഗ്ലീഷ് മീഡിയം സ്കൂൾ സ്ഥാപിച്ച മിഷണറി:", options: ["ഡൗസൻ", "ബഞ്ചമിൻ ബെയ്ലി", "ഗുണ്ടർട്ട്", "അർണോസ് പാതിരി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ആദ്യത്തെ സമ്പൂർണ്ണ സ്വദേശീയ അച്ചടിശാല:", options: ["സി.എം.എസ്. പ്രസ്സ്", "ബേസൽ മിഷൻ പ്രസ്സ്", "സെന്റ് ജോസഫ് പ്രസ്സ്", "ട്രാവൻകൂർ പ്രസ്സ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഉയർന്ന പർവ്വത ചരിവുകളിൽ കാണപ്പെടുന്ന വേനൽക്കാല പുൽമേടുകളായ 'ബുഗ്യാൽ' ഉൾപ്പെടുന്ന ഹിമാലയ പർവ്വത മേഖല:", options: ["ഹിമാചൽ ഹിമാലയം", "കാശ്മീർ ഹിമാലയം", "ഉത്തരാഖണ്ഡ് ഹിമാലയം", "കിഴക്കൻ ഹിമാലയം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെത്തന്നിരിക്കുന്നവയിൽ അവശിഷ്ട പർവ്വതത്തിനുദാഹരണമാണ്:", options: ["ഹിമാലയം", "ആരവല്ലി", "പശ്ചിമഘട്ടം", "കാറക്കോറം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സമ്പൂർണ്ണമായി സൗരോർജ്ജം ഉപയോഗിച്ച് പ്രവർത്തിക്കുന്ന ലോകത്തിലെ ആദ്യത്തെ വിമാനത്താവളം:", options: ["ജോൺ എഫ്. കെന്നഡി അന്താരാഷ്ട്ര വിമാനത്താവളം", "കൊച്ചി അന്താരാഷ്ട്ര വിമാനത്താവളം", "ബീജിങ് ക്യാപിറ്റൽ അന്താരാഷ്ട്ര വിമാനത്താവളം", "ഇന്ദിരാഗാന്ധി അന്താരാഷ്ട്ര വിമാനത്താവളം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പടിഞ്ഞാറൻ തീരസമതലത്തിന്റെ സവിശേഷതകൾ:\n(i) ഉപദ്വീപീയ പീഠഭൂമിയ്ക്കും അറബിക്കടലിനുമിടയിൽ സ്ഥിതിചെയ്യുന്നു\n(ii) ഇത് ഒരു ഉയർത്തപ്പെട്ട തീരസമതലമാണ്\n(iii) തീരത്തോടടുത്ത് കായലുകൾ കാണപ്പെടുന്നു\n(iv) നദികളുടെ നിക്ഷേപണ പ്രക്രിയ മൂലം ഡെൽറ്റകൾ രൂപം കൊള്ളുന്നു", options: ["(i), (ii) ശരിയാണ്", "(ii), (iii) ശരിയാണ്", "(iii), (iv) ശരിയാണ്", "(i), (iii) ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ നാല് പ്രധാന മെട്രോ നഗരങ്ങളായ ഡൽഹി, കൊൽക്കത്ത, മുംബൈ, ചെന്നൈ എന്നിവയെ തമ്മിൽ ബന്ധിപ്പിക്കുന്ന ദേശീയപാതാ ശൃംഖല:", options: ["വടക്ക്-തെക്ക് ഇടനാഴി", "കിഴക്ക്-പടിഞ്ഞാറ് ഇടനാഴി", "സുവർണ്ണ ചതുഷ്കോണം", "ദേശീയപാത-66"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കൃഷ്ണരാജസാഗർ നദീതട പദ്ധതി ഏത് നദിയിലാണ് സ്ഥിതിചെയ്യുന്നത്?", options: ["കാവേരി", "മഹാനദി", "ഗോദാവരി", "നർമ്മദ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഥാർ മരുഭൂമിയുടെ കിഴക്കൻ ഭാഗം ഒരു അർധ വരണ്ട സമതലമാണ്. ഈ പ്രദേശം അറിയപ്പെടുന്നത്:", options: ["മരുസ്ഥലി", "രാജസ്ഥാൻ ബാഗർ", "ടെറായ്", "ഡ്രിയാൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെത്തന്നിരിക്കുന്നവയിൽ ഇന്ത്യൻ ഉപഭൂഖണ്ഡത്തിൽ ഉൾപ്പെടാത്ത രാജ്യം ഏത്?", options: ["പാക്കിസ്ഥാൻ", "മാലിദ്വീപ്", "നേപ്പാൾ", "അഫ്ഗാനിസ്ഥാൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ ഒരു അലോഹ ധാതുവാണ്:", options: ["മാഗ്നറ്റൈറ്റ്", "സിന്നബാർ", "മൈക്ക", "ബോക്സൈറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഉത്തരേന്ത്യൻ സമതലത്തിൽ കാണപ്പെടുന്ന പഴയ എക്കൽ നിക്ഷേപങ്ങൾ അറിയപ്പെടുന്നത്:", options: ["ഭംഗർ", "ഭാബർ", "ഖാദർ", "ദോബ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ നാട്ടുരാജ്യങ്ങളെ ഇന്ത്യൻ യൂണിയനോട് ലയിപ്പിക്കാൻ പ്രധാന പങ്കുവഹിച്ച നേതാവ് ആരാണ്?", options: ["ജവഹർലാൽ നെഹ്റു", "മൗലാനാ ആസാദ്", "സർദാർ വല്ലഭായ് പട്ടേൽ", "ഡോ. ബി.ആർ. അംബേദ്കർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭാഷാടിസ്ഥാനത്തിൽ സംസ്ഥാനങ്ങൾ പുന:സംഘടിപ്പിക്കുന്നതിനായി രൂപീകരിച്ച കമ്മീഷൻ ഏതാണ്?", options: ["സർക്കാരിയ കമ്മീഷൻ", "സംസ്ഥാന പുന:സംഘടനാ കമ്മീഷൻ", "മണ്ഡൽ കമ്മീഷൻ", "കോത്താരി കമ്മീഷൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: 'ഇന്ത്യൻ ദേശീയപ്രസ്ഥാനത്തിലെ “വന്ദ്യവയോധിക” എന്നറിയപ്പെടുന്നത് ആരാണ്?', options: ["അരുണാ അസഫലി", "അമൃതാ കൗർ രാജകുമാരി", "വിജയലക്ഷ്മി പണ്ഡിറ്റ്", "സരോജിനി നായിഡു"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: 'ഇന്ത്യൻ സ്വാതന്ത്ര്യസമരകാലത്ത് “ഗദർ പാർട്ടി” സ്ഥാപിതമായ വർഷം ഏതാണ്?', options: ["1921", "1935", "1916", "1913"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: '“നിങ്ങൾ എനിക്ക് രക്തം തരൂ. ഞാൻ നിങ്ങൾക്ക് സ്വാതന്ത്ര്യം തരാം”. ആരുടെ വാക്കുകൾ?', options: ["ഭഗത് സിംഗ്", "ലാലാ ലജ്പത് റായ്", "ബാലഗംഗാധര തിലക്", "സുഭാഷ് ചന്ദ്രബോസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ബ്രിട്ടീഷ് അധികാരത്തിനെതിരെ നടന്ന ആദ്യ കലാപം ഏത്?", options: ["പാലിയം സത്യാഗ്രഹം", "വയലാർ കലാപം", "ആറ്റിങ്ങൽ കലാപം", "മലബാർ കലാപം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'ഇന്ത്യ വിൻസ് ഫ്രീഡം' എന്ന പുസ്തകം രചിച്ചതാരാണ്?", options: ["രവീന്ദ്രനാഥ ടാഗോർ", "മൗലാനാ അബ്ദുൾ കലാം ആസാദ്", "ലാലാ ലജ്പത് റായ്", "ഡോ. രാജേന്ദ്രപ്രസാദ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സാർവ്വത്രിക പ്രായപൂർത്തി വോട്ടവകാശത്തിന്റെ അടിസ്ഥാനത്തിൽ ഇന്ത്യയിൽ തെരഞ്ഞെടുപ്പ് നടന്ന ആദ്യത്തെ പ്രദേശം:", options: ["മണിപ്പൂർ", "പഞ്ചാബ്", "ഹൈദരാബാദ്", "ജുനഗഡ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഭാഷാടിസ്ഥാനത്തിൽ രൂപീകരിച്ച ആദ്യത്തെ സംസ്ഥാനം:", options: ["രാജസ്ഥാൻ", "ഉത്തർപ്രദേശ്", "ഒറീസ്സ", "ആന്ധ്രാപ്രദേശ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മഹാത്മാഗാന്ധി അധ്യക്ഷത വഹിച്ച ആദ്യത്തെ കോൺഗ്രസ്സ് സമ്മേളനം ഏത്?", options: ["ലാഹോർ സമ്മേളനം", "ബെൽഗാം സമ്മേളനം", "കൽക്കട്ട സമ്മേളനം", "ബോംബെ സമ്മേളനം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ ഹൃദയവും ആത്മാവുമെന്ന് ഡോ. ബി.ആർ. അംബേദ്കർ വിശേഷിപ്പിച്ചത് എന്തിനെയാണ്?", options: ["ഭരണഘടനയുടെ ആമുഖം", "മൗലിക അവകാശങ്ങൾ", "നിർദ്ദേശക തത്വങ്ങൾ", "ഭരണഘടനാപരമായ പരിഹാരങ്ങൾക്കുള്ള അവകാശം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് ഭരണഘടനാ ഭേദഗതിയിലൂടെയാണ് വിദ്യാഭ്യാസത്തിനുള്ള അവകാശം മൗലിക അവകാശങ്ങളുടെ പട്ടികയിൽ ഉൾപ്പെടുത്തിയത്?", options: ["എഴുപത്തി ഒന്നാം ഭേദഗതി", "എൺപത്തി ആറാം ഭേദഗതി", "നാൽപത്തി രണ്ടാം ഭേദഗതി", "അറുപത്തി ഒൻപതാം ഭേദഗതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മൗലിക കർത്തവ്യങ്ങളെ കുറിച്ച് നിർദ്ദേശങ്ങൾ സമർപ്പിക്കുന്നതിനായി രൂപീകൃതമായ കമ്മിറ്റി ഏതാണ്?", options: ["സ്വരൻസിംഗ് കമ്മിറ്റി", "സർക്കാരിയ കമ്മീഷൻ", "രാജമന്നാർ കമ്മിറ്റി", "കേൽക്കർ കമ്മീഷൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ അംഗങ്ങളെ നിയമിക്കുന്നത് ആരാണ്?", options: ["ഗവർണ്ണർ", "മുഖ്യമന്ത്രി", "സംസ്ഥാന ആഭ്യന്തര മന്ത്രി", "രാഷ്ട്രപതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മസ്ദൂർ കിസാൻ ശക്തി സംഘാതൻ ഏത് സംസ്ഥാനത്താണ് പ്രവർത്തിച്ചിരുന്നത്?", options: ["ഗുജറാത്ത്", "മഹാരാഷ്ട്ര", "രാജസ്ഥാൻ", "ഹരിയാന"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ വിവരാവകാശ നിയമം നിലവിൽ വന്ന വർഷം ഏതാണ്?", options: ["2003", "2005", "2002", "2004"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമത്തിന്റെ പരിധിയിൽ വരാത്തത് തിരിച്ചറിയുക:", options: ["സർക്കാർ പത്രക്കുറിപ്പുകൾ", "കോടതിയുടെ പരിഗണനയിലുള്ള വിഷയങ്ങൾ", "ഇലക്ട്രോണിക് രൂപത്തിൽ കൈവശം വച്ചിരിക്കുന്ന വിവരങ്ങൾ", "ഗവൺമെന്റ് സർക്കുലറുകൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അന്താരാഷ്ട്ര വേദിയിൽ ഇന്ത്യയുടെ ത്രിവർണ്ണ പതാക ആദ്യമായി ഉയർത്തിയത് ആരാണ്?", options: ["മാഡം ബികാജി കാമ", "ആനി ബസന്റ്", "സുരയ്യ ത്യാബ്ജി", "സിസ്റ്റർ നിവേദിത"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ജന-ഗണ-മന ഇന്ത്യയുടെ ദേശീയഗാനമായി അംഗീകരിച്ചത് എന്നാണ്?", options: ["ജനുവരി 26, 1950", "ജനുവരി 23, 1950", "ജനുവരി 25, 1950", "ജനുവരി 24, 1950"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഉദ്യോഗസ്ഥൻ അർഹതയില്ലാത്ത സ്ഥാനം വഹിക്കുന്നത് തടഞ്ഞുകൊണ്ട് കോടതി പുറപ്പെടുവിക്കുന്ന ഉത്തരവ് ഏതാണ്?", options: ["കോ വാറന്റോ", "മാൻഡമാസ്", "ഹേബിയസ് കോർപ്പസ്", "പ്രൊഹിബിഷൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ചുരങ്ങളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(i) താമരശ്ശേരി ചുരം - കോഴിക്കോട് ജില്ലയെ മൈസൂരുമായി ബന്ധിപ്പിക്കുന്നു\n(ii) നാടുകാണി ചുരം - നിലമ്പൂർ, ഗൂഡല്ലൂർ വഴി ഊട്ടിയിലേക്ക്\n(iii) കമ്പം ചുരം - തൊടുപുഴ, കട്ടപ്പന, നെടുങ്കണ്ടം പ്രദേശങ്ങളെ കമ്പം, മധുരയുമായി ബന്ധിപ്പിക്കുന്നു", options: ["(i) മാത്രം ശരി", "(ii) മാത്രം ശരി", "(i) & (ii) ശരിയാണ്", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇടുക്കി ജലവൈദ്യുത പദ്ധതിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏതാണ്?", options: ["കേരളത്തിലെ ആദ്യത്തെ ജലവൈദ്യുത പദ്ധതിയായിരുന്നു", "ഇടുക്കി, ചെറുതോണി, കുളമാവ് എന്നീ ഡാമുകൾ ഇടുക്കി ജലവൈദ്യുത പദ്ധതിയുമായി ബന്ധപ്പെട്ടതാണ്", "സ്വകാര്യ ആവശ്യത്തിനായി ആരംഭിച്ച പദ്ധതിയായിരുന്നു", "കേരളത്തിലെ രണ്ടാമത്തെ ജലവൈദ്യുത പദ്ധതിയാണിത്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ഇടുക്കി ജില്ലയിൽ മാത്രം ഉൾപ്പെടുന്ന വന്യജീവി സങ്കേതങ്ങൾ ഏതൊക്കെ?\n(i) ചിന്നാർ വന്യജീവി സങ്കേതം  (ii) ചിമ്മിണി വന്യജീവി സങ്കേതം  (iii) പെരിയാർ വന്യജീവി സങ്കേതം", options: ["(i) മാത്രം", "(i) & (ii)", "(i) & (iii)", "(i) & (ii) & (iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിന്റെ അടിസ്ഥാന വിവരങ്ങളിൽ ശരിയായത്:\n(i) തൃശ്ശൂർ ജില്ലയാണ് കൂടുതൽ ജില്ലകളുമായി അതിർത്തി പങ്കിടുന്നത്\n(ii) വയനാട് - തമിഴ്നാട്, കർണ്ണാടക സംസ്ഥാനവുമായി അതിർത്തി പങ്കിടുന്നു\n(iii) വയനാട് കർണ്ണാടകയുമായി മാത്രമാണ് അതിർത്തി പങ്കിടുന്നത്", options: ["(i) മാത്രം ശരി", "(i) & (ii) ശരിയാണ്", "(i) & (iii) ശരിയാണ്", "(ii) മാത്രം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭാരതപ്പുഴ കേരളത്തിൽക്കൂടി ഒഴുകുന്ന ജില്ലകൾ:", options: ["പാലക്കാട്, മലപ്പുറം, തൃശ്ശൂർ", "മലപ്പുറം, കോഴിക്കോട്", "കോഴിക്കോട്, മലപ്പുറം, തൃശ്ശൂർ", "പാലക്കാട്, തൃശ്ശൂർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ഏറ്റവും ചെറിയ ദേശീയോദ്യാനം ഏതാണ്?", options: ["പാമ്പാടുംചോല", "ആനമുടിചോല", "ഇരവികുളം", "മതികെട്ടാൻ ചോല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അർജ്ജുന അവാർഡ് നേടിയ കെ.സി. ഏലമ്മയെക്കുറിച്ചുള്ള ശരിയായ പ്രസ്താവനകൾ:\n(i) അർജ്ജുന അവാർഡ് നേടിയ ആദ്യ മലയാളി വനിത  (ii) വോളിബോൾ കായിക ഇനത്തിൽ പ്രസിദ്ധമായി  (iii) അർജ്ജുന അവാർഡ് നേടിയ രണ്ടാം മലയാളി വനിത", options: ["(i) മാത്രം ശരി", "(i) & (ii) ശരിയാണ്", "(i), (ii) & (iii) ശരിയാണ്", "ഇവ ഒന്നും ശരിയല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നെഹ്റു ട്രോഫി വള്ളംകളിയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(i) വിയപുരം ചുണ്ടനാണ് നെഹ്റു ട്രോഫി നേടിയ ആദ്യത്തെ ചുണ്ടൻ വള്ളം\n(ii) വിയപുരം ചുണ്ടനാണ് ഏറ്റവും കൂടുതൽ തവണ വിജയിച്ചത്\n(iii) 71-ാമത് നെഹ്റു ട്രോഫി വള്ളംകളിയാണ് 2025-ൽ നടന്നത്", options: ["(i) മാത്രം ശരിയാണ്", "(iii) മാത്രം ശരി", "(ii) & (iii) ശരിയാണ്", "(i), (ii) & (iii) ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു നദിയും നേരിട്ട് വന്നുചേരാത്ത കേരളത്തിലെ കായൽ ഏതാണ്?", options: ["കായംകുളം കായൽ", "ശാസ്താംകോട്ട തടാകം", "വേമ്പനാട്ടു കായൽ", "അഞ്ചുതെങ്ങ് കായൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1972-ലെ ഇന്തോ-നോർവീജിയൻ ഫിഷറീസ് പ്രൊജക്റ്റ് കേരളത്തിലെ ഏത് തുറമുഖത്താണ് ആദ്യമായി നടപ്പിലാക്കിയത്?", options: ["വിഴിഞ്ഞം", "മുനമ്പം", "നീണ്ടകര", "കായംകുളം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മലബാർ കലാപവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന കണ്ടെത്തുക:\n(i) വാഗൺ ട്രാജഡി  (ii) ഖിലാഫത്ത് പ്രസ്ഥാനവുമായി ബന്ധപ്പെട്ട് നടന്ന പ്രക്ഷോഭം  (iii) കലാപത്തെ അടിച്ചമർത്താൻ മലബാർ സ്പെഷ്യൽ പോലീസ് രൂപീകരിച്ചു  (iv) നിസ്സഹകരണ പ്രസ്ഥാനത്തിന്റെ ഭാഗമായി നടന്ന കലാപം", options: ["(i), (ii) & (iv) ശരി", "(i), (ii) & (iii) ശരി", "(i), (iii) & (iv) ശരി", "എല്ലാം ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പണ്ഡിറ്റ് കെ. പി. കറുപ്പൻ സ്ഥാപിച്ച സമുദായ സംഘടന:", options: ["യോഗക്ഷേമസഭ", "നായർ സർവ്വീസ് സൊസൈറ്റി", "വാലസമുദായ പരിഷ്കരണ സഭ", "സാധുജന പരിപാലന യോഗം"], correctOptionIndex: 2 },
  // Q53 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "പൊയ്കയിൽ ശ്രീ കുമാരഗുരുദേവൻ ആരംഭിച്ച ആത്മീയ പ്രസ്ഥാനം:", options: ["അരയസമാജം", "ജാതിവിരുദ്ധ പ്രസ്ഥാനം", "പ്രത്യക്ഷരക്ഷാ ദൈവസഭ", "ആത്മപോഷിണി സഭ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലാദ്യമായി പണിമുടക്ക് സമരം സംഘടിപ്പിച്ച സാമൂഹ്യ പരിഷ്കർത്താവ്:", options: ["പണ്ഡിറ്റ് കറുപ്പൻ", "ചട്ടമ്പി സ്വാമികൾ", "അയ്യങ്കാളി", "വാഗ്ഭടാനന്ദൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വയലേരി കുഞ്ഞിക്കണ്ണൻ ഗുരുക്കൾക്ക് വാഗ്ഭടാനന്ദൻ എന്ന ബഹുമതിനാമം നൽകിയ സാമൂഹ്യപരിഷ്കർത്താവ്:", options: ["മന്നത്ത് പദ്മനാഭൻ", "ബ്രഹ്മാനന്ദ ശിവയോഗി", "ചട്ടമ്പി സ്വാമികൾ", "വി.ടി. ഭട്ടതിരിപ്പാട്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശ്രീനാരായണഗുരുവിനെ സംബന്ധിച്ച് ശരിയായ പ്രസ്താവന കണ്ടെത്തുക:\n(i) ഒരു ജാതി ഒരു മതം ഒരു ദൈവം മനുഷ്യന്  (ii) മതപരിവർത്തനരസവാദം എന്ന കൃതിയുടെ കർത്താവ്  (iii) കാവുപാട്ട് എന്ന ചടങ്ങ് പരിഷ്കരിച്ചു  (iv) അരുവിപ്പുറത്ത് ശിവപ്രതിഷ്ഠ നടത്തി", options: ["(i), (ii) & (iii) ശരി", "(i), (iii) & (iv) ശരി", "(i), (ii) & (iv) ശരി", "എല്ലാം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ആദ്യത്തെ മിശ്രഭോജന സംരംഭമായി ആരംഭിച്ച സാമൂഹ്യ സംഘടന:", options: ["സഹോദര പ്രസ്ഥാനം", "ആത്മവിദ്യാ സംഘം", "സമത്വ സമാജം", "ശ്രീനാരായണ ധർമ്മ പരിപാലന യോഗം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2026-ലെ ലോക പരിസ്ഥിതി ദിനത്തിന്റെ ആതിഥേയ രാജ്യം:", options: ["തുർക്മെനിസ്ഥാൻ", "കസാക്കിസ്ഥാൻ", "ഉസ്ബെക്കിസ്ഥാൻ", "അസർബൈജാൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗുരുവായൂർ സത്യാഗ്രഹത്തിന്റെ ഭാഗമായി പയ്യന്നൂരിൽ നിന്നും ഗുരുവായൂരിലേക്ക് നടത്തിയ കാൽനട സമര പ്രചരണ ജാഥയ്ക്ക് നേതൃത്വം നൽകിയ നേതാവ്:", options: ["കെ. കേളപ്പൻ", "മന്നത്ത് പത്മനാഭൻ", "എ.കെ. ഗോപാലൻ", "പി. കൃഷ്ണപിള്ള"], correctOptionIndex: 2 },
  // Q61 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "DNA-യിൽ ഉള്ളതും RNA-യിൽ ഇല്ലാത്തതുമായ നൈട്രജൻ ബേസ് ഏതാണ്?", options: ["അഡിനിൻ", "തൈമിൻ", "ഗ്വാനിൻ", "സൈറ്റോസിൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നാവികരുടെ പ്ലേഗ് എന്നറിയപ്പെടുന്ന രോഗം ഏത് ജീവകത്തിന്റെ കുറവ് മൂലമാണ് ഉണ്ടാകുന്നത്?", options: ["ജീവകം D", "ജീവകം A", "ജീവകം E", "ജീവകം C"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പക്ഷിപ്പനിയ്ക്ക് കാരണമായ വൈറസ്:", options: ["H1N3", "H5N1", "NH", "HN"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഷിക്ക് ടെസ്റ്റ് ഏത് രോഗനിർണ്ണയത്തിന് ഉപയോഗിക്കുന്നു?", options: ["ഡിഫ്ത്തീരിയ", "ടെറ്റനസ്", "ഇൻഫ്ലുവൻസ", "കോളറ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'ആനക്കൊമ്പൻ' ഏത് കാർഷിക വിളയുടെ ഇനമാണ്?", options: ["പയർ", "വെണ്ട", "വെള്ളരി", "മരച്ചീനി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'അശ്വമേധം' പദ്ധതിയെക്കുറിച്ചുള്ള ശരിയായ പ്രസ്താവന ഏത്?", options: ["ഭക്ഷ്യസുരക്ഷ ഉറപ്പാക്കൽ", "ഭിന്നശേഷി ക്ഷേമത്തിന്", "പകർച്ചവ്യാധി പ്രതിരോധം", "കുഷ്ഠരോഗ നിർമ്മാർജ്ജനം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സിംഹവാലൻ കുരങ്ങുകൾക്ക് പ്രസിദ്ധമായ ദേശീയോദ്യാനം:", options: ["സൈലന്റ് വാലി", "ആനമുടിചോല", "മതികെട്ടാൻ ചോല", "പാമ്പാടും ചോല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും വലിയ സസ്യശാസ്ത്ര ഉദ്യാനം സ്ഥിതിചെയ്യുന്നത്:", options: ["പാലോട്", "ഡാർജിലിംഗ്", "കൊൽക്കത്ത", "ഊട്ടി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "റേച്ചൽ കാഴ്സൺ രചിച്ച 'സൈലന്റ് സ്പ്രിംഗ്' എന്ന ഗ്രന്ഥത്തിന്റെ പ്രതിപാദ്യവിഷയം:", options: ["ഡി.ഡി.ടി.", "ആഗോളതാപനം", "ഓസോൺ നാശനം", "മെർക്കുറി മലിനീകരണം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ധാതുക്കളെയും അയിരുകളെയും സംബന്ധിച്ച് ശരിയായ പ്രസ്താവന:", options: ["എല്ലാ ധാതുക്കളും അയിരുകളാണ് എന്നാൽ എല്ലാ അയിരുകളും ധാതുക്കളല്ല", "എല്ലാ അയിരുകളും ധാതുക്കളാണ് എന്നാൽ എല്ലാ ധാതുക്കളും അയിരുകളല്ല", "ധാതുക്കളും അയിരുകളും ഒന്നു തന്നെയാണ്", "അയിരുകളിൽ ലോഹങ്ങൾ അടങ്ങിയിട്ടില്ല, എന്നാൽ ധാതുക്കളിൽ ലോഹങ്ങളുണ്ട്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സിങ്ക് ലോഹവും നേർപ്പിച്ച ഹൈഡ്രോക്ലോറിക് ആസിഡും തമ്മിൽ പ്രവർത്തിപ്പിച്ചാൽ പുറത്തേക്കു വരുന്ന വാതകം ഏത്?", options: ["ഓക്സിജൻ", "ഹൈഡ്രജൻ", "ക്ലോറിൻ", "കാർബൺ ഡയോക്സൈഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശുദ്ധജലത്തിന് പരമാവധി സാന്ദ്രത ലഭിക്കുന്നത് ഏത് ഊഷ്മാവിൽ ആണ്?", options: ["0 °C", "2 °C", "4 °C", "100 °C"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരാറ്റത്തിന്റെ മൂന്നാമത്തെ ഓർബിറ്റിൽ ഉൾക്കൊള്ളാവുന്ന പരമാവധി ഇലക്ട്രോൺ എത്ര?", options: ["10", "3", "18", "9"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വസ്തുവിന്റെ സ്വാഭാവിക ആവൃത്തിയെ സ്വാധീനിക്കാത്ത ഘടകമേത്?", options: ["വസ്തുവിന്റെ നീളം", "വസ്തുവിന്റെ വലുപ്പം", "വസ്തുവിന്റെ ഇലാസ്തികത", "വസ്തുവിന്റെ നിറം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പ്രകാശം ഒരു പ്രതലത്തിൽ പതിക്കുമ്പോൾ പതനകോണും പ്രതിഫലനകോണും തുല്യമാകുന്നത് എപ്പോൾ?", options: ["എപ്പോഴും തുല്യമാണ്", "ചിലപ്പോൾ തുല്യമാണ്", "ഒരിക്കലും തുല്യമല്ല", "പ്രത്യേക സാഹചര്യങ്ങളിൽ തുല്യമാകുന്നു"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു കലോറി എത്ര ജൂൾ ആണ്?", options: ["100 ജൂൾ", "3.6 ജൂൾ", "4.2 ജൂൾ", "2.5 ജൂൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്രവൃത്തിയുടെ അതേ യൂണിറ്റ് ഉള്ള അളവ് ഏത്?", options: ["പവർ", "ഊർജ്ജം", "ബലം", "സ്ഥാനാന്തരം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ക്യാൻസർ ചികിത്സയ്ക്ക് ഉപയോഗിക്കുന്ന ഐസോടോപ്പ് ഏത്?", options: ["കോബാൾട്ട്-60", "യുറേനിയം-235", "സോഡിയം-24", "അയേൺ-59"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അടിസ്ഥാന യൂണിറ്റുകളായ മീറ്റർ, കിലോഗ്രാം, സെക്കന്റ് എന്നിവ ഉപയോഗിച്ച് പവറിന്റെ യൂണിറ്റ് എഴുതിയാൽ ശരിയായത് ഏത്?", options: ["kg m²/s³", "kg m/s", "kg m/s²", "kg m²/s"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "എണ്ണൽ സംഖ്യകളിൽ ആദ്യത്തെ 10 ഇരട്ടസംഖ്യകളുടെ തുക എത്ര?", options: ["130", "115", "125", "110"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "24, 60 എന്നീ സംഖ്യകളുടെ ലസാഗു എത്ര?", options: ["60", "120", "12", "24"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "0.061 × 1.3 എത്ര?", options: ["0.793", "0.0793", "79.3", "7.93"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വർഗ്ഗവും വർഗ്ഗമൂലവും തുല്യമായി വരുന്ന എണ്ണൽ സംഖ്യ ഏത്?", options: ["25", "10", "1", "2"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ആദ്യത്തെ അഞ്ച് അഖണ്ഡസംഖ്യകളുടെ ഗുണനഫലം എന്ത്?", options: ["5", "−1", "1", "0"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു കാർ 2 മണിക്കൂർ കൊണ്ട് 120 കിലോമീറ്റർ സഞ്ചരിച്ചാൽ അതിന്റെ വേഗത എത്ര?", options: ["120 കി.മീ./മണിക്കൂർ", "100 കി.മീ./മണിക്കൂർ", "60 കി.മീ./മണിക്കൂർ", "2 കി.മീ./മണിക്കൂർ"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "500 രൂപയ്ക്ക് വാങ്ങിയ ഒരു സാധനം 550 രൂപയ്ക്ക് വിറ്റാൽ ലാഭശതമാനം എത്ര?", options: ["20", "50", "100", "10"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2/7 ന്റെയും 1/4 ന്റെയും തുക എത്ര?", options: ["15/28", "3/28", "3/11", "9/28"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "നാല് വ്യക്തികളുടെ ശരാശരി പ്രായം 40 ആണ്. പുതിയ ഒരാൾ കൂടി വന്നപ്പോൾ ശരാശരി പ്രായം 45 ആയി വർദ്ധിച്ചു. എങ്കിൽ പുതിയതായി വന്നയാളുടെ പ്രായം എത്ര?", options: ["45", "5", "65", "60"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "60 നും 70 നും ഇടയിലുള്ള അഭാജ്യസംഖ്യകളുടെ തുക എത്ര?", options: ["10", "61", "130", "128"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2, 6, 12, 20, 30, ____ എന്ന ശ്രേണിയിലെ അടുത്ത പദം എത്രയാണ്?", options: ["38", "42", "44", "40"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സംഖ്യയുടെ 2/3 ഭാഗം 80 ആണെങ്കിൽ സംഖ്യ ഏത്?", options: ["100", "150", "120", "130"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "15 × 6 + 120 ÷ 4 − 50 =", options: ["80", "20", "50", "70"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2¹⁰ നോട് എത്ര കൂട്ടിയാൽ 2¹¹ കിട്ടും?", options: ["2⁰", "2¹⁰", "2¹", "2¹¹"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "അച്ഛന്റെയും മകന്റെയും ഇപ്പോഴത്തെ വയസ്സുകൾ തമ്മിലുള്ള അനുപാതം 5 : 1 ആണ്. 4 വർഷം കഴിഞ്ഞ് ഇത് 4 : 1 ആകുന്നുവെങ്കിൽ അച്ഛന്റെ ഇപ്പോഴത്തെ വയസ്സ് എത്ര?", options: ["60", "50", "40", "65"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ഒറ്റയാനെ കണ്ടെത്തുക: 25, 9, 16, 42, 49, 64", options: ["25", "9", "42", "49"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു വാച്ച് 20% നഷ്ടത്തിൽ 400 രൂപയ്ക്ക് വിറ്റു. എന്നാൽ വാങ്ങിയ വില എത്ര?", options: ["450", "600", "800", "500"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "8, 11, 14, 17, 20, .... എന്ന സമാന്തരശ്രേണിയിലെ ആദ്യത്തെ 20 പദങ്ങളുടെ തുക എത്ര?", options: ["800", "710", "730", "700"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സംഖ്യയോട് 3 കൂട്ടിയതിന്റെ വർഗ്ഗം 64 ആയാൽ സംഖ്യ ഏത്?", options: ["6", "7", "5", "12"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലാസ്സിലെ 30 കുട്ടികളുടെ ശരാശരി ഭാരം 35 കി.ഗ്രാം ആണ്. ടീച്ചറേയും ഉൾപ്പെടുത്തിയപ്പോൾ ശരാശരി ഭാരം 36 കി.ഗ്രാം ആയാൽ ടീച്ചറുടെ ഭാരം എത്ര?", options: ["50", "60", "66", "45"], correctOptionIndex: 2 },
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
