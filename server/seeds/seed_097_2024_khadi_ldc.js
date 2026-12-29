import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC Khadi Board LDC 2024 (097/2024-M Final Key)";
const EXAM_YEAR = 2024;
const MOCK_TEST_TITLE =
  "Khadi Board LDC 2024 (097/2024-M) — Official PYQ Mock Test (92 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 324–342, Code A).
// Post: LD Clerk / Accountant / Cashier / Clerk Cum Accountant (Khadi Board, 30-Jul-2024).
// Official Final Answer Key (page 342, Code A). Duration on cover page: 1 hr 30 min (90 min).
// 8 officially deleted questions ('X' in Final Key Code A) excluded: Q9, Q14, Q20, Q21, Q38, Q41, Q71, Q95.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന സംഭവങ്ങളിലും അവയുടെ കാലഗണനയിലും തെറ്റായ ജോടിയേതെന്ന് കണ്ടെത്തുക:\n(i) പാലിയം സത്യാഗ്രഹം — 1947-48\n(ii) നിവർത്തന പ്രക്ഷോഭം — 1935\n(iii) പട്ടിണി ജാഥ — 1936\n(iv) ഗുരുവായൂർ സത്യാഗ്രഹം — 1931-32", options: ["(i) & (iii)", "(ii) & (iv)", "(ii)", "(iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പോർച്ചുഗീസ് കാലഘട്ടത്തിൽ നടന്ന ഉദയംപേരൂർ സൂനഹദോസിന്റെ (1599) അദ്ധ്യക്ഷൻ:", options: ["ജോവന്നീസ് ഗോൺസാൽവെസ്", "ബിഷപ്പ് അലെക്സിസ് ഡി മെനസ്സിസ്", "ഗാഷ്യാ ഡി ഓർത്താ", "ബിഷപ്പ് അഹറ്റല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ സാമൂഹിക പ്രസ്ഥാനങ്ങളുടേയും അവയുടെ സ്ഥാപകരുടേയും ശരിയായ ജോഡിയേത്?\n(i) സത്യശോധക് സമാജം — ജ്യോതിറാവുഫൂലെ\n(ii) ആര്യസമാജം — ആത്മാറാം പാണ്ഡുരംഗ്\n(iii) പ്രാർത്ഥനാസമാജം — സ്വാമി ദയാനന്ദ സരസ്വതി\n(iv) ഹിതകാരിണി സമാജം — വീരേശലിംഗം", options: ["(i) & (iv) എന്നിവ ശരി", "(i), (iii) & (iv) എന്നിവ ശരി", "(ii) & (i) എന്നിവ ശരി", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സ്വാതന്ത്ര്യസമരവുമായി ബന്ധപ്പെട്ട് “പിൻ തിയതി വച്ച ചെക്ക്” എന്ന് ഗാന്ധിജി വിശേഷിപ്പിച്ചത്:", options: ["രണ്ടാം വട്ടമേശ സമ്മേളനം", "കാബിനറ്റ് മിഷൻ", "ആഗസ്റ്റ് ഓഫർ", "ക്രിപ്സ് മിഷൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ജർമ്മൻ ഏകാധിപതിയായിരുന്ന അഡോൾഫ് ഹിറ്റ്‌ലറുടെ രഹസ്യപോലീസ് അറിയപ്പെട്ടിരുന്നത്:", options: ["ബ്ലാക്ക് ഷർട്ട്സ്", "റെഡ് ഷർട്ട്സ്", "റെഡ് ആർമി", "ഗസ്റ്റപ്പോ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2024 T-20 ക്രിക്കറ്റ് ലോകകപ്പിന് ആതിഥേയത്വം വഹിച്ച രാജ്യങ്ങൾ ഏവ?\n(i) ഇന്ത്യ & ശ്രീലങ്ക  (ii) ഓസ്ട്രേലിയ  (iii) വെസ്റ്റ് ഇൻഡീസ് & യു.എസ്.എ.  (iv) ദക്ഷിണാഫ്രിക്ക", options: ["(i) & (iv) എന്നിവ ശരി", "(ii) & (iv) എന്നിവ ശരി", "(iii) മാത്രം ശരി", "(iii) & (i) എന്നിവ ശരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദുർഘടമായ പ്രദേശങ്ങളുടെ ഉയരം തുടർച്ചയില്ലാത്ത രേഖകളാൽ ഭൂപടങ്ങളിൽ സൂചിപ്പിക്കുന്ന രീതി:", options: ["കോണ്ടൂർ ലൈൻ", "ഫോം ലൈൻ", "സ്പോട്ട് ഹൈറ്റ്", "ബെഞ്ച് മാർക്ക്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ലിപുലേഖ് ചുരം ബന്ധിപ്പിക്കുന്ന പ്രദേശങ്ങൾ:", options: ["ഉത്തരാഖണ്ഡ് - ടിബറ്റ്", "ഹിമാചൽ പ്രദേശ് - ടിബറ്റ്", "സിക്കിം - ടിബറ്റ്", "ശ്രീനഗർ - കാർഗിൽ"], correctOptionIndex: 0 },
  // Q9 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "നിംബസ് മേഘങ്ങളുടെ പ്രത്യേകതകൾ ഉൾപ്പെടുന്ന ജോഡി കണ്ടെത്തുക:\n(i) താഴ്ന്ന വിതാനത്തിൽ കാണപ്പെടുന്ന ഇരുണ്ട മേഘങ്ങൾ\n(ii) ഉയർന്ന സംവഹന പ്രവാഹ ഫലമായി രൂപം കൊള്ളുന്നു\n(iii) തെളിഞ്ഞ ദിനാന്തരീക്ഷത്തിൽ വളരെ ഉയരത്തിൽ പഞ്ഞിക്കെട്ടുകൾ പോലെ കാണപ്പെടുന്നു\n(iv) സൂര്യപ്രകാശത്തെ കടത്തി വിടാതെ ഇരുണ്ട നിറത്തിൽ കാണപ്പെടുന്നു", options: ["(i) & (ii)", "(ii) & (iv)", "(ii) only", "(i) & (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കാഞ്ചൻ ജംഗയെക്കുറിച്ചുള്ള ശരിയായ പ്രസ്താവനകൾ:\n(i) ലോകത്തിലെ ഏറ്റവും ഉയരം കൂടിയ മൂന്നാമത്തെ കൊടുമുടി\n(ii) കൊടുമുടികളുടെ ശൃംഗത്തിൽ ചവിട്ടരുത് എന്ന വ്യവസ്ഥയോടെ കയറ്റി വിടുന്ന കൊടുമുടി\n(iii) നേപ്പാളിൽ സാഗർമാതാ എന്നറിയപ്പെടുന്നു\n(iv) ലോകത്തിലെ ഏറ്റവും അപകടകാരിയായ പർവ്വത നിര", options: ["(i) & (ii)", "(ii) & (iv)", "(ii) only", "(i) & (iv)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെക്കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായവ കണ്ടെത്തുക (ഡാം — സംസ്ഥാനം — നദി):", options: ["ദുൽഹസ്തി ഡാം - ഹിമാചൽ പ്രദേശ് - ചിനാബ്", "അലമാട്ടി ഡാം - കർണാടക - കൃഷ്ണ", "സർദാർ സരോവർ - രാജസ്ഥാൻ - താപ്തി", "ശ്രീശൈലം - ആന്ധ്രാപ്രദേശ് - ഗോദാവരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ കാർഷികോല്പന്ന കയറ്റുമതിയിൽ ആദ്യ മൂന്ന് സ്ഥാനത്ത് നിൽക്കുന്ന കാർഷിക വിളകൾ ശരിയായ ക്രമത്തിലുള്ളത്:", options: ["ബസ്മതി ഒഴികെയുള്ള അരി, സമുദ്രോൽപ്പന്നങ്ങൾ, പഞ്ചസാര", "സമുദ്രോൽപ്പന്നങ്ങൾ, ബസ്മതി ഒഴികെയുള്ള അരി, പഞ്ചസാര", "പഞ്ചസാര, സമുദ്രോൽപ്പന്നങ്ങൾ, ബസ്മതി ഒഴികെയുള്ള അരി", "ബസ്മതി ഒഴികെയുള്ള അരി, പഞ്ചസാര, സമുദ്രോൽപ്പന്നങ്ങൾ"], correctOptionIndex: 1 },
  // Q14 deleted ('X')
  { subjectCode: "current-affairs", questionMl: "നിതി ആയോഗിന്റെ നാലാം വട്ട വാർഷിക ആരോഗ്യ സൂചിക (2019-20) പ്രകാരം വലിയ സംസ്ഥാനങ്ങളിൽ മുന്നിൽ നിൽക്കുന്ന നാലു സംസ്ഥാനങ്ങൾ:", options: ["കേരളം, തമിഴ്നാട്, തെലുങ്കാന, ആന്ധ്രാപ്രദേശ്", "കേരളം, ആന്ധ്രാപ്രദേശ്, തമിഴ്നാട്, തെലുങ്കാന", "തമിഴ്നാട്, കേരളം, ആന്ധ്രാപ്രദേശ്, തെലുങ്കാന", "തമിഴ്നാട്, കേരളം, തെലുങ്കാന, ആന്ധ്രാപ്രദേശ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "രണ്ടാം പഞ്ചവത്സര പദ്ധതിയുമായി ബന്ധപ്പെട്ട് ശരിയല്ലാത്ത വസ്തുത:", options: ["അടിസ്ഥാന വ്യവസായങ്ങൾക്ക് പ്രാധാന്യം നൽകി", "വളർച്ചലക്ഷ്യം 5.6 ശതമാനമായിരുന്നു", "പൊതുമേഖലക്കു കൂടുതൽ പ്രാധാന്യം നൽകി", "മഹലനോബിസ് മോഡലിനെ അടിസ്ഥാനമാക്കിയാണ് പ്ലാൻ നടപ്പിലാക്കിയത്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "റിസർവ് ബാങ്കിന്റെ പണനയവുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകൾ:\n(i) വാണിജ്യ ബാങ്കുകൾക്ക് വായ്പ നൽകുമ്പോൾ റിസർവ് ബാങ്ക് ഈടാക്കുന്ന നിരക്കാണ് റിപ്പോ റേറ്റ്\n(ii) വാണിജ്യ ബാങ്കുകളിൽ നിന്നും വായ്പയെടുക്കുമ്പോൾ റിസർവ് ബാങ്ക് നൽകുന്ന നിരക്കാണ് റിവേഴ്സ് റിപ്പോ റേറ്റ്\n(iii) റിവേഴ്സ് റിപ്പോ നിരക്ക് എല്ലായ്പ്പോഴും റിപ്പോ നിരക്കിനേക്കാൾ കൂടുതലായിരിക്കും", options: ["(i), (ii) ശരി, (iii) ശരിയല്ല", "(i), (iii) ശരി, (ii) ശരിയല്ല", "(ii), (iii) ശരി, (i) ശരിയല്ല", "(i), (ii), (iii) ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിതവിപ്ലവത്തിന്റെ ഫലങ്ങളിൽ ഉൾപ്പെടാത്തത്:", options: ["ഭക്ഷ്യധാന്യ ഉത്പാദനത്തിൽ സ്വയംപര്യാപ്തത കൈവരിച്ചു", "ഭക്ഷ്യധാന്യങ്ങളുടെ വില കുറഞ്ഞു", "കാർഷികോൽപ്പാദനക്ഷമത വർദ്ധിച്ചു", "തൊഴിൽ ലഭ്യത കുറഞ്ഞു"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2021-22 ലെ മൊത്തം കൂട്ടിച്ചേർത്ത മൂല്യത്തിലേക്കുള്ള (GVA) വിവിധ മേഖലകളുടെ സംഭാവന ചേരുംപടി ചേർക്കുക:\n(i) പ്രാഥമിക മേഖല  (ii) ദ്വിതീയ മേഖല  (iii) തൃതീയ മേഖല\n(a) 52.50%  (b) 26.50%  (c) 21.00%", options: ["(i)-(a), (ii)-(b), (iii)-(c)", "(i)-(a), (ii)-(c), (iii)-(b)", "(i)-(c), (ii)-(b), (iii)-(a)", "(i)-(b), (ii)-(a), (iii)-(c)"], correctOptionIndex: 2 },
  // Q20, Q21 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിലെ മൗലികകടമകളെക്കുറിച്ച് തെറ്റായ പ്രസ്താവന:\n(i) 6-18 വയസ്സ് പ്രായമുള്ള കുട്ടികളെ സ്കൂളിൽ അയക്കേണ്ടത് എല്ലാ രക്ഷകർത്താക്കളുടേയും കടമയാണ്\n(ii) പൊതുസ്വത്ത് സംരക്ഷിക്കുക, അക്രമം ഒഴിവാക്കുക\n(iii) ശാസ്ത്രബോധവും മനുഷ്യത്വവും വളർത്തിയെടുക്കുക\n(iv) ആവശ്യപ്പെടുമ്പോൾ രാജ്യത്തെ സംരക്ഷിക്കുകയും ദേശീയ സേവനങ്ങൾ നൽകുകയും ചെയ്യുക", options: ["(ii), (iii)", "(i), (iii)", "(i)", "(iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്രമന്ത്രിസഭയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\n(i) ഒരു വകുപ്പിന്റെയും സ്വതന്ത്ര ചുമതല ലഭിക്കാത്ത മന്ത്രിമാരാണ് ഉപമന്ത്രിമാർ\n(ii) ഏറ്റവും പ്രധാനപ്പെട്ട വകുപ്പുകളുടെ സ്വതന്ത്ര ചുമതലയുള്ള മന്ത്രിമാരാണ് സഹമന്ത്രിമാർ\n(iii) നിർമ്മലാ സീതാരാമൻ, അമിത്ഷാ തുടങ്ങിയവർ ക്യാബിനറ്റ് മന്ത്രിമാരാണ്\n(iv) ഇന്ത്യയിലെ മന്ത്രിമാരിൽ ഏറ്റവും ഉയർന്ന റാങ്കിലുള്ളവരാണ് സഹമന്ത്രിമാർ", options: ["(i), (ii)", "(iii), (iv)", "(ii), (iii)", "(i), (iii)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഉപരാഷ്ട്രപതിമാരെ കാലക്രമത്തിൽ എഴുതുക:\n(i) വി.വി. ഗിരി  (ii) ആർ. വെങ്കിട്ടരാമൻ  (iii) ജഗദീപ് ധൻകർ  (iv) മൊഹമ്മദ് ഹമീദ് അൻസാരി", options: ["(i), (ii), (iii), (iv)", "(i), (ii), (iv), (iii)", "(ii), (iii), (iv), (i)", "(ii), (i), (iv), (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\n(i) ഹേബിയസ് കോർപ്പസ് — (1) എന്ത് അധികാരത്തിൽ\n(ii) മാൻഡമസ് — (2) ശരീരം ഹാജരാക്കുക\n(iii) പ്രൊഹിബിഷൻ — (3) നിരോധനം\n(iv) കൊവാറന്റോ — (4) ഞങ്ങൾ ആജ്ഞാപിക്കുന്നു", options: ["(i)-(2), (ii)-(4), (iii)-(3), (iv)-(1)", "(i)-(2), (ii)-(3), (iii)-(4), (iv)-(1)", "(i)-(3), (ii)-(4), (iii)-(1), (iv)-(2)", "(i)-(4), (ii)-(1), (iii)-(2), (iv)-(3)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ പ്രസ്താവനകൾ ഏവ?\n(i) ഐക്യരാഷ്ട്ര സംഘടനയിൽ 193 അംഗരാജ്യങ്ങളും 2 നിരീക്ഷക രാജ്യങ്ങളുമുണ്ട്\n(ii) ആസ്ഥാനം ന്യൂയോർക്ക് ആണ്\n(iii) സെക്രട്ടറി ജനറൽ ആയിരുന്ന കോഫി അന്നൻ ഘാനക്കാരൻ ആയിരുന്നു\n(iv) യുനെസ്കോയുടെ (UNESCO) ആസ്ഥാനം പാരീസ് ആണ്", options: ["(i), (ii), (iii)", "(i), (iii), (iv)", "(i), (ii)", "(i), (ii), (iii), (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "നിതി ആയോഗിന്റെ (NITI Aayog) പൂർണ്ണരൂപം ഏത്?", options: ["നാഷണൽ ഇൻസ്റ്റിറ്റ്യൂഷൻ ഫോർ ട്രെയിനിംഗ് ഇന്ത്യ", "നേഷൻ ഇൻസ്റ്റിറ്റ്യൂഷൻ ഫോർ ട്രാൻസ്ഫോർമിംഗ് ഇന്ത്യ", "നാഷണൽ ട്രാൻസ്ഫോർമിംഗ് ഇൻസ്റ്റിറ്റ്യൂഷൻ ഓഫ് ഇന്ത്യ", "നാഷണൽ ഇൻസ്റ്റിറ്റ്യൂഷൻ ഫോർ ട്രാൻസ്ഫോർമിംഗ് ഇന്ത്യ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയെ അഖിലേന്ത്യാ സർവ്വീസ്, കേന്ദ്ര സർവ്വീസ്, സംസ്ഥാന സർവ്വീസ് എന്നിങ്ങനെ തരംതിരിക്കുക:\n(i) ഇന്ത്യൻ തപാൽ സർവ്വീസ്  (ii) ഇന്ത്യൻ ഫോറസ്റ്റ് സർവ്വീസ്  (iii) വില്പന നികുതി  (iv) റെയിൽവേ  (v) ഇന്ത്യൻ പോലീസ് സർവ്വീസ്", options: ["സംസ്ഥാനം: വില്പന നികുതി | അഖിലേന്ത്യ: IFS, IPS | കേന്ദ്രം: തപാൽ, റെയിൽവേ", "സംസ്ഥാനം: വില്പന നികുതി | അഖിലേന്ത്യ: IPS, തപാൽ | കേന്ദ്രം: റെയിൽവേ, IFS", "സംസ്ഥാനം: വില്പന നികുതി | അഖിലേന്ത്യ: റെയിൽവേ, തപാൽ | കേന്ദ്രം: IFS, IPS", "സംസ്ഥാനം: തപാൽ | അഖിലേന്ത്യ: റെയിൽവേ, വില്പന നികുതി | കേന്ദ്രം: IPS, IFS"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "73-ാം ഭരണഘടനാ ഭേദഗതിയുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ?\n(i) XI-ാം പട്ടിക ഇതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു\n(ii) സ്ത്രീകൾക്ക് സീറ്റുകൾ സംവരണം ചെയ്തു\n(iii) 73-ാം ഭേദഗതി നിലവിൽ വന്നത് 1990 ൽ ആണ്\n(iv) നരസിംഹറാവു പ്രധാനമന്ത്രിയായിരുന്ന കാലത്താണ് ഈ ഭേദഗതി നിലവിൽ വന്നത്", options: ["(iii), (iv)", "(i), (iv)", "(iii)", "(iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏവ?\n(i) 1987-1991 ലെ ഇ.കെ. നായനാർ മന്ത്രിസഭയിലെ വിദ്യാഭ്യാസമന്ത്രി കെ. ചന്ദ്രശേഖരൻ\n(ii) കേരളത്തിലെ ആദ്യ വിദ്യാഭ്യാസമന്ത്രി ജോസഫ് മുണ്ടശ്ശേരി\n(iii) 2011-2016 ലെ ഉമ്മൻ ചാണ്ടി മന്ത്രിസഭയിലെ വിദ്യാഭ്യാസമന്ത്രി പി.കെ. അബ്ദുറബ്ബ്\n(iv) പട്ടം എ. താണുപിള്ള മന്ത്രിസഭയിലെ ആർ. ശങ്കർ രണ്ടാമത്തെ വിദ്യാഭ്യാസമന്ത്രി", options: ["(i), (iii), (iv)", "(i), (ii), (iv)", "(ii), (iii), (iv)", "(i), (ii), (iii)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളാ ഭൂപരിഷ്കരണ നിയമവുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന:\n(i) തുടക്കം കുറിച്ചത് ഇ.എം.എസ്. നമ്പൂതിരിപ്പാടാണ്\n(ii) 1957-ൽ കേരളാ ഒഴിപ്പിക്കൽ നിരോധനിയമം നടപ്പാക്കി\n(iii) ഐക്യ കേരളത്തിലെ ആദ്യത്തെ ഭൂപരിഷ്കരണ നിയമം 1959 ജൂൺ 10-ന് പാസ്സാക്കി\n(iv) കേരളത്തിലെ സമ്പന്നവിഭാഗം ഭൂസ്വത്ത് സംരക്ഷിക്കാനായി നടത്തിയ സമരമാണ് കള്ളിക്കാട് സമരം", options: ["(iv)", "(iii)", "(ii)", "(i)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മഹാത്മാഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതിയിൽ ഉൾപ്പെടുത്താവുന്ന പ്രവർത്തികൾ:\n(i) പ്രകൃതി വിഭവ പരിപാലനവുമായി ബന്ധപ്പെട്ട പൊതുപ്രവർത്തികൾ\n(ii) മൃഗപരിപാലനം പ്രോത്സാഹിപ്പിക്കാനുള്ള പ്രവർത്തികൾ\n(iii) ഗ്രാമീണ അടിസ്ഥാന സൗകര്യങ്ങൾക്കു വേണ്ടിയുള്ള പ്രവർത്തനങ്ങൾ\n(iv) റോഡുകളുടെ പുനരുദ്ധാരണം, ദുരന്ത പ്രതിരോധ തയ്യാറെടുപ്പുകൾ", options: ["(i), (ii), (iii)", "(i), (ii), (iv)", "(ii), (iii), (iv)", "(i), (ii), (iii), (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\n(i) ധനകാര്യ കമ്മീഷൻ — (1) 226-ാം വകുപ്പ്\n(ii) സ്വത്തവകാശം — (2) 280-ാം വകുപ്പ്\n(iii) രാഷ്ട്രപതിയുടെ ഇംപീച്ച്മെന്റ് — (3) 300 A വകുപ്പ്\n(iv) ഹൈക്കോടതിയുടെ റിട്ട് അധികാരം — (4) 61-ാം വകുപ്പ്", options: ["(i)-(3), (ii)-(1), (iii)-(2), (iv)-(4)", "(i)-(2), (ii)-(1), (iii)-(4), (iv)-(3)", "(i)-(2), (ii)-(3), (iii)-(4), (iv)-(1)", "(i)-(2), (ii)-(3), (iii)-(1), (iv)-(4)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മിനുസപേശിയെക്കുറിച്ച് തെറ്റായ പ്രസ്താവനകൾ:\n(i) അസ്ഥികളുമായി ചേർന്നു കാണപ്പെടുന്നു\n(ii) രക്തക്കുഴലുകളിൽ കാണപ്പെടുന്നു\n(iii) കുറുകെ വരകൾ കാണപ്പെടുന്നു\n(iv) അനൈച്ഛിക ചലനങ്ങൾ സാധ്യമാക്കുന്നു", options: ["(i), (ii)", "(i), (iii)", "(iii), (iv)", "(ii), (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അക്ഷാസ്ഥികൂടവുമായി ബന്ധപ്പെട്ട ശരിയായ ജോഡി:", options: ["വാരിയെല്ലുകൾ - 24 അസ്ഥികൾ", "നട്ടെല്ല് - 1 അസ്ഥി", "മാറെല്ല് - 4 അസ്ഥികൾ", "തലയോട് - 39 അസ്ഥികൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ശ്വാസകോശത്തെ പൊതിഞ്ഞുള്ള ഇരട്ടസ്തരം ഏത്?", options: ["കോർണിയ", "വായുഅറ", "പ്ലൂറ", "ഡയഫ്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സന്ധികളെക്കുറിച്ച് ശരിയായ പ്രസ്താവന:\n(i) വിജാഗിരി സന്ധി കാൽമുട്ടിൽ കാണപ്പെടുന്നു\n(ii) ഇടുപ്പെല്ല്, തുടയെല്ല് ചേരുന്ന സന്ധിയാണ് കീലസന്ധി\n(iii) ഗോളര സന്ധി നട്ടെല്ലിന്റെ ആദ്യ കശേരുവുമായി തലയോട്ടിനെ ബന്ധിപ്പിക്കുന്നു\n(iv) തെന്നി നീങ്ങുന്ന സന്ധി രണ്ട് അസ്ഥികളുടെ ചെറുതായ ചലനം സാധ്യമാക്കുന്നു", options: ["(i)", "(iv)", "(ii)", "(iii)"], correctOptionIndex: 0 },
  // Q38 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "രക്തം കട്ടപിടിക്കലിന്റെ ശരിയായ ക്രമം ഏത്?\n(i) ഫൈബ്രിനോജൻ → ഫൈബ്രിൻ നാരുകൾ\n(ii) പ്രോത്രോംബിൻ → ത്രോംബിൻ\n(iii) ത്രോംബോപ്ലാസ്റ്റിൻ എന്ന രാസാഗ്നി ഉണ്ടാകുന്നു", options: ["(i) → (iii) → (ii)", "(iii) → (i) → (ii)", "(i) → (ii) → (iii)", "(iii) → (ii) → (i)"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യൻ ടിബി റിപ്പോർട്ട് 2023 അനുസരിച്ച് ഇന്ത്യയിൽ ഏറ്റവും കൂടുതൽ ടിബിഎച്ച്ഐവി ഇൻഫെക്ഷൻ കേസുകൾ ഉള്ള സംസ്ഥാനമേത്?", options: ["കർണ്ണാടക", "ആന്ധ്രാപ്രദേശ്", "മഹാരാഷ്ട്ര", "കേരളം"], correctOptionIndex: 2 },
  // Q41 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ഒരു വസ്തുവിലടങ്ങിയിരിക്കുന്ന ദ്രവ്യത്തിന്റെ അളവ്:", options: ["ആക്കം", "മാസ്", "ഭാരം", "പ്രവേഗം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദർപ്പണത്തിന്റെ പ്രതിപതനതലത്തിന്റെ മധ്യബിന്ദു:", options: ["വക്രതാ ആരം", "അപ്പർച്ചർ", "പോൾ", "മുഖ്യഅക്ഷം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോഹങ്ങളെ അടിച്ചു പരത്തി കനം കുറഞ്ഞ തകിടുകളാക്കി മാറ്റുന്ന സവിശേഷത:", options: ["കാഠിന്യം", "ലോഹദ്യുതി", "മാലിയബിലിറ്റി", "താപചാലകത"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സൗരയൂഥത്തിലുള്ള ഏറ്റവും ചെറിയ ഗ്രഹം:", options: ["ബുധൻ", "ശുക്രൻ", "ചൊവ്വ", "ശനി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023-ലെ ഭൗതികശാസ്ത്രത്തിൽ നോബൽ സമ്മാനം ലഭിച്ചത് ഏത് മേഖലയിലെ കണ്ടുപിടുത്തത്തിനാണ്?", options: ["വൈദ്യുതി", "പ്രകാശം", "ക്വാണ്ടം തിയറി", "അർദ്ധചാലകം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "P₁V₁ = P₂V₂ എന്ന സമവാക്യം ഏതു വാതക നിയമത്തെ സൂചിപ്പിക്കുന്നു?", options: ["ചാൾസ് നിയമം", "ബോയിൽ നിയമം", "അവൊഗാഡ്രോ നിയമം", "ഡാൾട്ടൻസ് നിയമം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് ലോഹം പ്രധാന ഘടകമായുള്ള മിശ്രലോഹത്തെയാണ് അമാൽഗം എന്നു പറയുന്നത്?", options: ["ഇരുമ്പ്", "മഗ്നീഷ്യം", "മെർക്കുറി", "കോപ്പർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഐസോടോണിക് ലായനികളുടെ ________ തുല്യമായിരിക്കും.", options: ["വിസ്കോസിറ്റി", "പ്രതലബലം", "സാന്ദ്രത", "ഓസ്മോട്ടിക് മർദ്ദം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ബയോകെമിക്കൽ ഓക്സിജൻ ഡിമാന്റ് (BOD) — കുടിവെള്ളത്തിന്റെ BOD എത്രയാണ്?", options: ["1–2 ppm", "10–12 ppm", "5–7 ppm", "17–20 ppm"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ബ്ലൂ ബേബി സിൻഡ്രോം എന്ന അവസ്ഥയ്ക്കു കാരണമായ ലവണം ഏത്?", options: ["ക്ലോറൈഡ്", "സൾഫേറ്റ്", "നൈട്രേറ്റ്", "കാർബോണേറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള കലാമണ്ഡലത്തിന്റെ സ്ഥാപകനാര്?", options: ["കുമാരനാശാൻ", "കുഞ്ചൻ നമ്പ്യാർ", "ഉള്ളൂർ എസ് പരമേശ്വരയ്യർ", "വള്ളത്തോൾ നാരായണ മേനോൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒളിമ്പിക്സിൽ ഏറ്റവും കൂടുതൽ സ്വർണ്ണമെഡൽ നേടിയ കായികതാരം ആര്?", options: ["മേരി കോം", "പി.ആർ. ശ്രീജേഷ്", "മൈക്കിൾ ഫെൽപ്സ്", "മൈക്ക് ടൈസൺ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കെ.സി. ലേഖ ഏത് കായികമേഖലയിലാണ് തന്റെ വ്യക്തിമുദ്ര പതിപ്പിച്ചിട്ടുള്ളത്?", options: ["ബോക്സിംഗ്", "ബാസ്ക്കറ്റ് ബാൾ", "ഹൈജമ്പ്", "ഹോക്കി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഫയദോർ ദസ്തയേവ്സ്കിയുടെ ജീവിതത്തെ അടിസ്ഥാനമാക്കി പെരുമ്പടവം ശ്രീധരൻ രചിച്ച നോവൽ ഏത്?", options: ["എന്റെ ഹൃദയത്തിന്റെ ഉടമ", "ഒരു സങ്കീർത്തനം പോലെ", "അഷ്ടപദി", "ഒറ്റച്ചിലമ്പ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'ഇലഞ്ഞിത്തറമേളം' ഏത് ഉത്സവവുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["ഉത്രാളിക്കാവ് പൂരം", "തൃശ്ശൂർ പൂരം", "ചമ്പക്കുളം വള്ളംകളി", "ആറന്മുള വള്ളംകളി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2023-ലെ സമാധാനത്തിനുള്ള നൊബേൽ പുരസ്കാരം നേടിയ വ്യക്തി:", options: ["ദിമിത്രി മുറടോവ്", "ആനി എർണോ", "നർഗേസ് മൊഹമ്മദി", "യോൻ ഫോസ്സെ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിതവിപ്ലവത്തിന്റെ ഉപജ്ഞാതാവായ ഡോ. എം.എസ്. സ്വാമിനാഥൻ അന്തരിച്ച വർഷം:", options: ["2020", "2023", "2021", "2022"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഓപ്പൺ ഓഫീസ് റൈറ്റർ ഏത് സോഫ്റ്റ്‌വെയർ വിഭാഗത്തിൽ ഉൾപ്പെടുന്നു?", options: ["വേഡ് പ്രോസസ്സർ", "സ്പ്രെഡ് ഷീറ്റ്", "ഇമേജ് എഡിറ്റർ", "പ്രസന്റേഷൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേബിൾ ടി.വി. നെറ്റ്‌വർക്കിന് ഉദാഹരണമാണ്:", options: ["LAN", "WAN", "MAN", "PAN"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2 KB = ________ ബൈറ്റ്സ്.", options: ["2000", "2020", "2024", "2048"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ആദിത്യ-L1 ദൗത്യത്തിൽ ഉപയോഗിച്ച റോക്കറ്റ് ഏതാണ്?", options: ["GSLV MK3", "LVM3", "PSLV C57", "ASLV"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2023 G20 ഉച്ചകോടിയിലെ ഇന്ത്യൻ ഷെർപ ആരാണ്?", options: ["ഡോ. പി.കെ. മിശ്ര", "അമിതാഭ് കാന്ത്", "തരുൺ കപൂർ", "വിവേക് കുമാർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ബാലവേല നിരോധനം നിഷ്കർഷിക്കുന്ന ഇന്ത്യൻ ഭരണഘടനയിലെ അനുച്ഛേദം ഏത്?", options: ["അനുച്ഛേദം 25", "അനുച്ഛേദം 24", "അനുച്ഛേദം 23", "അനുച്ഛേദം 22"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\n(i) സംസ്ഥാന പട്ടികജാതി പട്ടികവർഗ്ഗ കമ്മീഷൻ — (a) 2013\n(ii) സംസ്ഥാന ന്യൂനപക്ഷ കമ്മീഷൻ — (b) 1996\n(iii) സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ — (c) 1998\n(iv) സംസ്ഥാന വനിതാ കമ്മീഷൻ — (d) 2007", options: ["(i)-(d), (ii)-(a), (iii)-(c), (iv)-(b)", "(i)-(a), (ii)-(b), (iii)-(d), (iv)-(c)", "(i)-(c), (ii)-(d), (iii)-(a), (iv)-(b)", "(i)-(d), (ii)-(a), (iii)-(b), (iv)-(c)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2005 ലെ വിവരാവകാശ നിയമപ്രകാരം വിവരം ലഭിക്കുന്നതിനായി എത്ര ഫീസ് അടയ്ക്കണം?", options: ["50 രൂപ", "20 രൂപ", "10 രൂപ", "5 രൂപ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2019 ലെ ഉപഭോക്തൃ സംരക്ഷണ നിയമത്തിനെ കുറിച്ചുള്ള ശരിയായ പ്രസ്താവനകൾ:\n(i) ഉപഭോക്താവിന് ഓൺലൈൻ ആയി പരാതി നൽകാം\n(ii) ഉപഭോക്താവിന് അയാൾ താമസിക്കുന്ന സ്ഥലത്ത് പരാതി നൽകാം\n(iii) പരാതി മൂന്നു വർഷത്തിനുള്ളിൽ നൽകേണ്ടതാണ്", options: ["(i) മാത്രം ശരിയാണ്", "(i), (ii) ശരിയാണ്", "(ii), (iii) ശരിയാണ്", "(i), (iii) ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2005 ലെ ഗാർഹിക പീഡന നിയമത്തിലെ 9-ാം വകുപ്പ് പ്രകാരം പ്രൊട്ടക്ഷൻ ഓഫീസർമാരുടെ ചുമതലയിൽ പെടാത്തത് ഏത്?", options: ["ഷെൽട്ടർ ഹോമുകളുടെ ഡയറക്ടറി തയ്യാറാക്കുക", "സാമ്പത്തിക സഹായത്തിനുള്ള ഉത്തരവ് പുറപ്പെടുവിക്കുക", "വൈദ്യസഹായം നൽകുക", "സൗജന്യ നിയമസഹായം ഉറപ്പുവരുത്തുക"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ദേശീയ ന്യൂനപക്ഷ കമ്മീഷന്റെ നിലവിലെ (2024) ചെയർപേഴ്സൺ ആര്?", options: ["നസീം അഹമ്മദ്", "ആതിഫ് റാഷിദ്", "മുഹമ്മദ് ഹമീദ് അൻസാരി", "ഇക്ബാൽ സിംഗ് ലാൽപുര"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2007 ലെ മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും സംരക്ഷണവും ക്ഷേമവും നിയമപ്രകാരം മുതിർന്ന പൗരൻ:", options: ["അറുപതു വയസ്സോ അതിനു മുകളിലോ", "അറുപത്തിയഞ്ച് വയസ്സോ അതിനു മുകളിലോ", "എഴുപത് വയസ്സോ അതിനു മുകളിലോ", "അറുപത്തിരണ്ട് വയസ്സോ അതിനു മുകളിലോ"], correctOptionIndex: 0 },
  // Q71 deleted ('X')
  { subjectCode: "arithmetic-mental-ability", questionMl: "(11³ + 20² − 3)^(1/3) =", options: ["15", "14", "13", "12"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3, 8, 15, 24, ______", options: ["35", "32", "36", "38"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രാജുവിന് ഒന്നാംപാദ പരീക്ഷയിൽ 62 മാർക്കും രണ്ടാം പാദ പരീക്ഷയിൽ 48 മാർക്കും കിട്ടി. വാർഷിക പരീക്ഷയിൽ ഏറ്റവും കുറഞ്ഞത് എത്ര മാർക്ക് കിട്ടിയാൽ ശരാശരി 60 മാർക്ക് കിട്ടും?", options: ["50", "70", "60", "80"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രാഹുൽ പടിഞ്ഞാറുനിന്ന് കിഴക്കോട്ട് 5 km സഞ്ചരിക്കുന്നു. വലത്തോട്ട് 3 km, ഇടത്തോട്ട് 4 km, വീണ്ടും ഇടത്തോട്ട് 3 km സഞ്ചരിച്ചാൽ തുടങ്ങിയ സ്ഥലത്തു നിന്ന് എത്ര km അകലെയാണ്?", options: ["8 കിലോമീറ്റർ", "9 കിലോമീറ്റർ", "12 കിലോമീറ്റർ", "15 കിലോമീറ്റർ"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(0.36 × 6.25) ÷ (0.5 × 0.5 × 0.06) =", options: ["250", "200", "150", "350"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ആനന്ദിന്റെ അച്ഛന്റെ സഹോദരിമാരാണ് രാഖിയും രേണുവും. രാഖിയുടെ അമ്മയുടെ ഒരേ ഒരു മകന്റെ ഭാര്യയാണ് നിഷ. എങ്കിൽ നിഷയും ആനന്ദും തമ്മിലുള്ള ബന്ധം:", options: ["മകൻ", "സഹോദരൻ", "അച്ഛൻ", "അമ്മാവൻ"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു കോഡ് ഭാഷയിൽ APPLE എന്ന വാക്ക് ETTPI എന്ന് സൂചിപ്പിക്കാമെങ്കിൽ ORANGE എന്ന വാക്കിനെ എങ്ങനെ സൂചിപ്പിക്കാം?", options: ["SVERKI", "TVERKI", "SVEQKI", "TVESKI"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "60 km/hr സ്പീഡിൽ സഞ്ചരിക്കുന്ന 200 m നീളമുള്ള ഒരു ട്രെയിൻ വഴിയരികിൽ നിൽക്കുന്ന ഒരു വ്യക്തിയെ കടന്നുപോകാൻ എത്ര സമയം വേണം?", options: ["14 Sec", "12 Sec", "16 Sec", "18 Sec"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "15 cm ആരമുള്ള ഒരു ലോഹഗോളത്തെ ഉരുക്കി 27 തുല്യ വലിപ്പമുള്ള ചെറുഗോളങ്ങളാക്കി. ചെറുഗോളങ്ങളുടെ ആരം എത്ര ആയിരിക്കും?", options: ["4", "5", "6", "7"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "She ______ the examination, if she had studied well.", options: ["had passed", "would have passed", "would pass", "will pass"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "He has hardly any money ______?", options: ["has he?", "does he?", "hasn't he?", "had he?"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: 'Report the sentence properly: "Have you met the Principal?" the teacher said to me.', options: ["The teacher asked me, have I met the Principal", "The teacher asked me to meet the Principal", "The teacher asked me, if I have met the Principal", "The teacher asked me, whether I had met the Principal"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "After ______ year or two, the question can be reconsidered.", options: ["an", "a", "one", "the"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "The bell ______ (ring), before I reached the school.", options: ["was ringing", "rang", "had rung", "rings"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "A person who studies about the Sun, the Moon, Stars and the Universe:", options: ["Astrologer", "Cobbler", "Astronomer", "Astrologist"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Opposite of cheerful: Swalih looked cheerful whereas Sumin looked ______.", options: ["gloomy", "happy", "content", "joyous"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Synonym of weak: The woman looked very weak.", options: ["smart", "feeble", "wicked", "amiable"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "If you ______ money, you will quit the business.", options: ["loss", "lost", "loose", "lose"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Right phrasal verb for abandon: The doctor advised me to abandon smoking.", options: ["The Doctor advised me to give away smoking", "The Doctor advised me to call off smoking", "The Doctor advised me to give up smoking", "The Doctor advised me to put out smoking"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "പിരിച്ചെഴുതുക : വെൺതിങ്കൾ", options: ["വെൺ + തിങ്കൾ", "വെണ്മ + തിങ്കൾ", "വെൾ + തിങ്കൾ", "വെണ്ണ് + തിങ്കൾ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ആദേശസന്ധിയ്ക്ക് ഉദാഹരണം :", options: ["വിണ്ടലം", "തീക്കാറ്റ്", "തിരുവാതിര", "തണുപ്പുണ്ട്"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "തദ്ധിതത്തിന് ഉദാഹരണം :", options: ["ആണ്മ", "പെണ്മ", "തിന്മ", "വെണ്മ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "വിപരീതപദമെഴുതുക : അഗ്രജൻ", options: ["അഭിജ്ഞൻ", "അവരജൻ", "ആശ്രിതൻ", "അഗ്രഗണ്യൻ"], correctOptionIndex: 1 },
  // Q95 deleted ('X')
  { subjectCode: "regional-language", questionMl: '“ആനചന്തം” എന്ന ശൈലിയുടെ ആശയം :', options: ["ആനയുടെ ചന്തം", "വൈരൂപ്യം തോന്നിക്കുന്നത്", "ആകപ്പാടെ ഉള്ള ഭംഗി", "ആനയുടെ നടത്തം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ പറയുന്നതിൽ ശരിയായ പദം എടുത്തെഴുതുക :", options: ["ചൂഡാമണി", "ചൂഢാമണി", "ചൂടാമണി", "ചൂദാമണി"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: 'താഴെ തന്നിരിക്കുന്ന ശൈലിയുടെ വിവർത്തനം എഴുതുക: “Adding fuel to the fire”', options: ["എണ്ണയൊഴിച്ചു തീ കെടുത്തുക", "എണ്ണയൊഴിച്ചു തീ കത്തിക്കുക", "എരിതീയിൽ എണ്ണ ഒഴിക്കുക", "തീ കത്തിക്കാൻ എണ്ണ വേണം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "“കവി”യുടെ സ്ത്രീലിംഗ പദമേത്?", options: ["കവയിത്രി", "കവിയത്രി", "കവയത്രി", "കവിയിത്രി"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ഒറ്റപ്പദമാക്കുക : വർഷം തോറും", options: ["പ്രതിദിനം", "പ്രതികർഷം", "പ്രതിക്രമം", "പ്രതിവർഷം"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC Khadi Board LDC (097/2024-M, 30-Jul-2024) Official Final Key",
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
