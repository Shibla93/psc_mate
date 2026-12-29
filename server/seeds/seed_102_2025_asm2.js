import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC Assistant Salesman 2025 Stage II (102/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "ASM 2025 Stage II (102/2025-M) — Official PYQ Mock Test (94 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 658–680, Code A).
// Post: Assistant Salesman (527/2024, 09-Aug-2025).
// Official Final Answer Key (page 680, Code A). Duration: 90 min.
// 5 deleted ('X') excluded: Q1, Q8, Q16, Q27, Q70. Graph image Q42 omitted.
const QUESTIONS = [
  // Q1 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "'ചിനാംബസ്' എന്ന കൃത്രിമ ദ്വീപുകൾ ഏത് സംസ്കാരവുമായി ബന്ധപ്പെട്ടതാണ്?", options: ["ചൈനീസ് സംസ്കാരം", "മായൻ സംസ്കാരം", "ആസ്ടെക് സംസ്കാരം", "ഇൻകാ സംസ്കാരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ പോർച്ചുഗീസുകാരുമായി ബന്ധമില്ലാത്ത പ്രസ്താവന ഏത്?", options: ["1663-ൽ കൊച്ചി പിടിച്ചെടുത്തു", "മിശ്രകോളനി വ്യവസ്ഥ സ്ഥാപിച്ചു", "കാർട്ടസ് സമ്പ്രദായം ഏർപ്പെടുത്തി", "ബിജാപ്പൂർ സുൽത്താനിൽ നിന്നും ഗോവ പിടിച്ചെടുത്തു"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\na. ജെ.എം. ചാറ്റർജി — i. അഭിനവ് ഭാരത്\nb. ബരിന്ദ്രനാഥ് ഘോഷ് — ii. ഹിന്ദുസ്ഥാൻ റിപ്പബ്ലിക്കൻ അസോസിയേഷൻ\nc. ചന്ദ്രശേഖർ ആസാദ് — iii. ഭാരത്മാതാ സൊസൈറ്റി\nd. വി.ഡി. സവർക്കർ — iv. അനുശീലൻ സമിതി", options: ["a-iv, b-i, c-iii, d-ii", "a-i, b-iv, c-ii, d-iii", "a-ii, b-iii, c-i, d-iv", "a-iii, b-iv, c-ii, d-i"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1857 ലെ കലാപത്തിൽ ആറയിൽ നേതൃത്വം നല്കിയ നേതാവ്:", options: ["നാനാസാഹിബ്", "ഭക്ത് ഖാൻ", "കുൻവർസിംഗ്", "ബഹദൂർ ഖാൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കാലഗണന അനുസരിച്ച് ക്രമപ്പെടുത്തി എഴുതുക:\na) കുറിച്യലഹള  b) സന്യാസികലാപം  c) സന്താൾ കലാപം  d) പഴശ്ശികലാപം", options: ["b, d, a, c", "c, d, a, b", "b, c, d, a", "a, c, b, d"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നദികളുടെ ഉപരിഘട്ടവുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത്?", options: ["ഉപരിഘട്ടത്തിൽ നിരവധി റില്ലുകൾ കൂടിച്ചേർന്ന് അരുവികൾ ആകുന്നു", "നദിയുടെ ഉപരിഘട്ടത്തിൽ ഡൽറ്റകൾ കാണപ്പെടുന്നു", "ഉപരിഘട്ടത്തിലെ പർവ്വത ഉയരങ്ങളിൽ ഓക്സ്ബോ തടാകങ്ങൾ കാണപ്പെടുന്നു", "സൂക്ഷ്മമായ മണൽ തരികളാൽ സമ്പന്നമാണ് നദികളുടെ ഉപരിഘട്ടം"], correctOptionIndex: 0 },
  // Q8 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ട്രോപ്പോസ്ഫിയറിൽ അനുഭവപ്പെടുന്ന ക്രമമായ താപനഷ്ട നിരക്കുമായി ബന്ധപ്പെട്ട് ശരിയായ പ്രസ്താവന ഏത്?", options: ["ഓരോ 175 മീറ്റർ ഉയരത്തിനും 1°C എന്ന നിരക്കിൽ താപം കുറയുന്നു", "ഓരോ 165 മീറ്റർ ഉയരത്തിനും 1°C എന്ന നിരക്കിൽ താപം കുറയുന്നു", "ഓരോ 175 മീറ്റർ ഉയരത്തിനും 1°C എന്ന നിരക്കിൽ താപം കൂടുന്നു", "ഓരോ 165 മീറ്റർ ഉയരത്തിനും 1°C എന്ന നിരക്കിൽ താപം കൂടുന്നു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നിത്യഹരിത വന മേഖലകൾ കൂടുതലായും കണ്ടുവരുന്ന കാലാവസ്ഥ പ്രദേശം:", options: ["ഭൂമധ്യരേഖാ കാലാവസ്ഥ പ്രദേശം", "മെഡിറ്ററേനിയൻ കാലാവസ്ഥ പ്രദേശം", "സാവന്നാ കാലാവസ്ഥ പ്രദേശം", "തുൺട്രാ കാലാവസ്ഥ പ്രദേശം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ധുന്ദർ വെള്ളച്ചാട്ടം ഏത് നദിയിലാണ് കാണപ്പെടുന്നത്?", options: ["താപ്തി", "നർമ്മദ", "സോൺ", "ബെത്വ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ട്രൈപനോ സോമിയാസിസ് എന്ന പരാദ ജീവി രോഗത്തിന് കാരണമായ പ്രാണി:", options: ["ബാക്ട്രോസെറ കുക്കുർബിറ്റേ", "ഡ്രോസോഫില മെലനോഗാസ്റ്റർ", "മസ്ക്കാ ഡൊമസ്റ്റിക്ക", "സെറ്റ്സെ ഫ്ലൈ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "അന്താരാഷ്ട്ര വിപണിയിൽ ഏറെ ആവശ്യക്കാരുള്ള 'അറബിക്ക' എന്ന മുന്തിയ ഇനം വിള ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["തേയില", "കാപ്പി", "ചോളം", "കരിമ്പ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പാരമ്പര്യേതര ഊർജ്ജസ്രോതസ്സുകളിൽ ഉൾപ്പെടാത്തതേത്?", options: ["സൗരോർജ്ജം", "വേലിയോർജ്ജം", "പെട്രോളിയം", "കാറ്റിൽ നിന്നുള്ള ഊർജ്ജം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോക സാമ്പത്തിക ഫോറത്തിന്റെ സ്ഥിരം വേദി ഏത്?", options: ["ദാവോസ്", "ലണ്ടൻ", "ഡൽഹി", "പാരീസ്"], correctOptionIndex: 0 },
  // Q16 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യ ലോക വ്യാപാര സംഘടനയിൽ അംഗമാകുന്നത് ഏത് പഞ്ചവത്സര പദ്ധതിയുടെ കാലയളവിലാണ്?", options: ["ഒമ്പതാം പഞ്ചവത്സര പദ്ധതി", "എട്ടാം പഞ്ചവത്സര പദ്ധതി", "ഏഴാം പഞ്ചവത്സര പദ്ധതി", "പത്താം പഞ്ചവത്സര പദ്ധതി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുടെ അകത്തും പുറത്തും കടലാസുപ്രയോഗം കുറയ്ക്കുന്നതിനുള്ള ഡിജിറ്റൽ പദ്ധതികൾ ഏതെല്ലാം?", options: ["ഉദ്ഗം, ഉത്കൽ", "സഞ്ചയ, സാംഖ്യ", "സാരഥി, പ്രവാഹ്", "സുലേഖ, സേവന"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "അന്താരാഷ്ട്ര ബഹിരാകാശ നിലയത്തിൽ നിന്നും സുനിത വില്യംസും ബുച്ച് വിൽമോറും മടക്കയാത്രയ്ക്ക് ഉപയോഗിച്ച ബഹിരാകാശ പേടകം:", options: ["സ്റ്റാർലൈനർ", "ഡിസ്കവറി", "കൊളംബിയ", "ഡ്രാഗൺ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടന നിയമനിർമ്മാണ സഭയിലെ 17 മലയാളി അംഗങ്ങളിൽ തിരുവിതാംകൂർ പ്രവിശ്യയിൽ നിന്നുള്ള അംഗം:", options: ["K.A. മുഹമ്മദ്", "പനമ്പള്ളി ഗോവിന്ദ മേനോൻ", "എ.കെ. മേനോൻ", "കെ. മാധവമേനോൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിലെ സാമൂഹ്യനീതി, സാമ്പത്തിക നീതി, രാഷ്ട്രീയ നീതി എന്നീ 3 തരം നീതികളും കടമെടുത്തിരിക്കുന്നത് എവിടെ നിന്നാണ്?", options: ["ഫ്രഞ്ച് വിപ്ലവത്തിൽ നിന്ന്", "റഷ്യൻ വിപ്ലവത്തിൽ നിന്ന്", "അമേരിക്കൻ ഭരണഘടനയിൽ നിന്ന്", "ദക്ഷിണ ആഫ്രിക്കയിൽ നിന്ന്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "തുടർച്ചയായി എത്ര വർഷക്കാലം ഇന്ത്യക്ക് പുറത്ത് സ്ഥിര താമസമാക്കിയാലാണ് പൗരത്വാപഹരണം വഴി കേന്ദ്ര ഗവൺമെന്റിന് ഒരാളുടെ പൗരത്വം ഇല്ലാതാക്കാൻ കഴിയുന്നത്?", options: ["7 വർഷം", "5 വർഷം", "10 വർഷം", "12 വർഷം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "എത്രാമത്തെ ഭരണഘടന ഭേദഗതിയിലൂടെയാണ് മൗലിക കർത്തവ്യങ്ങൾ ഭരണഘടനയിൽ ഉൾപ്പെടുത്തിയത്?", options: ["73-ാം ഭേദഗതി", "44-ാം ഭേദഗതി", "42-ാം ഭേദഗതി", "52-ാം ഭേദഗതി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ യൂണിയൻ ലിസ്റ്റിൽ ഉൾപ്പെടുന്നത് ഏതാണ്?", options: ["ഫിഷറീസ്", "കാർഷിക വരുമാന നികുതി", "വിലനിയന്ത്രണം", "ലോട്ടറി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "സ്വന്തമായി ഉപഗ്രഹം നിർമ്മിക്കാൻ ഒരുങ്ങുന്ന ഇന്ത്യയിലെ ആദ്യ സംസ്ഥാനം?", options: ["ആസാം", "മഹാരാഷ്ട്ര", "ഗുജറാത്ത്", "കർണ്ണാടക"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ക്രമത്തിലെഴുതുക (Important Days & Themes):\ni) എന്റെ ആരോഗ്യം എന്റെ അവകാശം — a) യോഗാദിനം\nii) നമ്മുടെ അവകാശങ്ങൾ നമ്മുടെ ഭാവി ഇപ്പോൾ — b) ഭൗമദിന പ്രമേയം 2025\niii) നമ്മുടെ ഊർജ്ജം നമ്മുടെ ഭൂമി — c) ലോകാരോഗ്യ ദിനം\niv) തനിക്കും സമൂഹത്തിനുംവേണ്ടിയുള്ള യോഗ — d) മനുഷ്യാവകാശ ദിനം", options: ["i – c, ii – d, iii – b, iv – a", "i – d, ii – b, iii – a, iv – c", "i – c, ii – a, iii – b, iv – d", "i – b, ii – c, iii – d, iv – a"], correctOptionIndex: 0 },
  // Q27 deleted ('X')
  { subjectCode: "general-knowledge", questionMl: "ലോക് അദാലത്ത് എന്ന പദം കൊണ്ട് ഏത് വിഭാഗത്തിൽ പെടുന്ന കോടതിയാണ്?", options: ["ജനങ്ങളുടെ കോടതി", "മുൻസിഫ് കോടതി", "മജിസ്ട്രേറ്റ് കോടതി", "ഇവയൊന്നിലും പെടുന്നില്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഗ്രാമപ്രദേശങ്ങളിൽ അന്ത്യോദയ, അന്നയോജന റേഷൻകാർഡിന് അന്തിമ അനുമതി നൽകുന്നത്?", options: ["അർബൻ ഡെവലപ്പ്മെന്റ് ഡിപ്പാർട്ട്മെന്റ്", "റൂറൽ ഡെവലപ്പ്മെന്റ് ഡിപ്പാർട്ട്മെന്റ്", "മിനിസ്ട്രി ഓഫ് റൂറൽ ഡെവലപ്പ്മെന്റ്", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതി ആദ്യമായി നടപ്പാക്കിയ കേരളത്തിലെ ജില്ലകൾ?", options: ["വയനാട്, ഇടുക്കി", "കൊല്ലം, കോട്ടയം", "പത്തനംതിട്ട, തൃശ്ശൂർ", "പാലക്കാട്, വയനാട്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന ദുരന്ത നിവാരണ അതോറിറ്റി സ്ഥാപിക്കുമ്പോൾ കേരളത്തിന്റെ മുഖ്യമന്ത്രിയാര്?", options: ["ഉമ്മൻചാണ്ടി", "V.S. അച്യുതാനന്ദൻ", "പിണറായി വിജയൻ", "A. K. ആന്റണി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ ഇപ്പോഴത്തെ (2025) മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ താഴെ തന്നിരിക്കുന്നവരിൽ ആരാണ്?", options: ["ഷാജഹാൻ", "രാജീവ്കുമാർ", "പ്രണബ് ജ്യോതിനാഥ്", "ഗ്യാനേഷ്കുമാർ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "കൃഷി വകുപ്പിന്റെ നിയന്ത്രണത്തിലുള്ള കേരളത്തിലെ ആദ്യത്തെ അഗ്രി എക്സ്പോ സെന്റർ പ്രവർത്തനം ആരംഭിക്കുന്നത് എവിടെയാണ്?", options: ["ആനയറ", "കുട്ടനാട്", "പാലക്കാട്", "വയനാട്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ തൃതീയ ആരോഗ്യ സ്ഥാപനങ്ങൾ ഏവ?", options: ["ജനറൽ ആശുപത്രികൾ", "താലൂക്ക് ആശുപത്രികൾ", "മെഡിക്കൽ കോളേജുകൾ", "സാമൂഹികാരോഗ്യ കേന്ദ്രങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ജന്തുക്കളിൽ ഏറ്റവുമധികം വൈവിധ്യമുള്ള ജീവിവർഗ്ഗമാണ്:", options: ["മത്സ്യങ്ങൾ", "പക്ഷികൾ", "സസ്തനികൾ", "ഷഡ്പദങ്ങൾ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരള സർക്കാർ 2025 ഫെബ്രുവരിയിൽ തുടക്കമിട്ട “ആരോഗ്യം ആനന്ദം” എന്ന പദ്ധതി വഴി ഉദ്ദേശിക്കുന്നത് എന്താണ്?", options: ["കാൻസർ ബോധവത്കരണം", "പേവിഷ പ്രതിരോധം", "എയ്ഡ്സ് ബോധവത്കരണം", "കോവിഡ് പ്രതിരോധം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പെല്ലാഗ്ര ഏത് ജീവകത്തിന്റെ അപര്യാപ്തത കൊണ്ടുണ്ടാകുന്ന രോഗമാണ്?", options: ["വിറ്റാമിൻ B₃", "വിറ്റാമിൻ C", "വിറ്റാമിൻ K", "വിറ്റാമിൻ B₁₂"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കോശത്തിനാവശ്യമായ ഊർജ്ജം ATP യുടെ രൂപത്തിൽ നിർമ്മിക്കുന്നതും സംഭരിക്കുന്നതുമായ കോശ ഘടകം:", options: ["മൈറ്റോകോൺട്രിയ", "ഗോൾഗി വസ്തുക്കൾ", "ലൈസോസോമുകൾ", "ഫേനങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "എംഫിസീമ എന്ന മാരക രോഗത്തിന് കാരണമാകുന്നത് എന്ത്?", options: ["രോഗാണു ബാധ", "ജീവകങ്ങളുടെ അപര്യാപ്തത", "സിഗരറ്റ് സ്മോക്കിംഗ്", "ഹോർമോൺ വ്യതിയാനം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "AB⁻ (AB നെഗറ്റീവ്) രക്തഗ്രൂപ്പുള്ള ഒരു വ്യക്തിക്ക് അടിയന്തിരമായി നൽകാവുന്ന രക്ത ഗ്രൂപ്പുകൾ ഏവ?", options: ["A⁺, B⁺, AB⁺, O⁺", "A⁻, B⁻, AB⁻, O⁻", "AB⁻ മാത്രം", "O⁻ മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മന്ത് രോഗവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\ni) രോഗകാരികൾ വൂച്ചറേറിയ ബാങ്ക്രോഫ്റ്റി എന്ന വിരകൾ\nii) പരത്തുന്നത് അനോഫിലസ് പെൺ കൊതുകുകളാണ്\niii) പ്രായപൂർത്തിയായ മന്ത് വിരകൾ ലസിക വ്യവസ്ഥയിൽ വസിക്കുന്നു\niv) ജനിതക വൈകല്യങ്ങളാണ് പ്രധാന കാരണം", options: ["i, ii ശരിയാണ്", "i, ii, iii ശരിയാണ്", "i, iii ശരിയാണ്", "iv മാത്രം ശരിയാണ്"], correctOptionIndex: 2 },
  // Q42 graph image skipped
  { subjectCode: "general-knowledge", questionMl: "പ്രേഷണത്തിന് മാധ്യമം ആവശ്യമുള്ള തരംഗം ഏതാണ്?", options: ["പ്രകാശ തരംഗം", "റേഡിയോ തരംഗം", "ശബ്ദ തരംഗം", "ഗാമാ തരംഗം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഘർഷണം ഇല്ലാത്ത പ്രതലത്തിൽ 10 kg മാസുള്ള വസ്തുവിൽ ഇടത്തോട്ട് 8 N-ഉം വലത്തോട്ട് 20 N-ഉം ബലം പ്രയോഗിച്ചാൽ ത്വരണം എത്ര?", options: ["2m/s²", "0.8m/s²", "2.8m/s²", "1.2m/s²"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "സൂര്യനെക്കുറിച്ച് പഠിക്കുവാൻ ISRO വിക്ഷേപിച്ച ബഹിരാകാശ പേടകം ഏതാണ്?", options: ["ചന്ദ്രയാൻ-III", "RISAT", "ആദിത്യ-L1", "മംഗൾയാൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: 'അടുത്തിടെ വാർത്തകളിൽ കണ്ട "സ്നോബ്ലൈൻഡ്" എന്താണ്?', options: ["ഛിന്നഗ്രഹം", "സസ്തനി", "ഉൽക്ക", "മാൽവെയർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ആറ്റത്തിന്റെ M ഷെല്ലിൽ 6 ഇലക്ട്രോണുകൾ ഉണ്ടെങ്കിൽ ആ ആറ്റത്തിന്റെ അറ്റോമിക് നമ്പർ ഏതാണ്?", options: ["6", "8", "16", "10"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "300°C-ൽ ഒരു വാതകത്തിന്റെ മർദ്ദം 1.3 atm, വ്യാപ്തം 10 L. താപം മാറ്റാതെ വ്യാപ്തം 2.6 L ആക്കിയാൽ പുതിയ മർദ്ദം എത്ര?", options: ["10 atm", "5 atm", "2.6 atm", "1.3 atm"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മാഗ്നറ്റൈറ്റ് എന്ന ഇരുമ്പിന്റെ അയിരിനെ SiO₂ വിൽ നിന്നും വേർതിരിക്കാൻ ഉപയോഗിക്കുന്ന മാർഗ്ഗം:", options: ["കാന്തിക വിഭജനം", "ലീച്ചിങ്", "പ്ലവനപ്രക്രിയ", "കഴുകിയെടുക്കുക"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ തീരദേശത്തെ കരിമണലിൽ അടങ്ങിയിരിക്കുന്ന വ്യാവസായികമായി ഉപയോഗിക്കുന്ന ധാതു:", options: ["ഇൽമിനേറ്റ്", "ഓക്സിജൻ", "നൈട്രജൻ", "കാർബൺ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന സംയുക്തങ്ങളിൽ ഏതാണ് ജലവുമായി പ്രവർത്തിച്ചാൽ കത്തുന്ന വാതകത്തെ ഉണ്ടാക്കുന്നത്?", options: ["കാൽസ്യം ഹൈഡ്രോക്സൈഡ് (Ca(OH)₂)", "കാൽസ്യം കാർബണേറ്റ് (CaCO₃)", "കാൽസ്യം കാർബൈഡ് (CaC₂)", "കാൽസ്യം നൈട്രേറ്റ് (Ca(NO₃)₂)"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരള ലളിതകലാ അക്കാദമിയുടെ നിലവിലെ (2025) ചെയർമാൻ ആര്?", options: ["കെ സച്ചിദാനന്ദൻ", "മുരളി ചീരോത്ത്", "നേമം പുഷ്പരാജ്", "കരിവെള്ളൂർ മുരളി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ പാരാലിമ്പിക്സിൽ പുരുഷ വിഭാഗം ജാവലിൻത്രോ F41-ൽ സ്വർണ്ണമെഡൽ നേടിയ ഇന്ത്യൻ കായികതാരം:", options: ["നവ്ദീപ് സിങ്", "നിതേഷ് കുമാർ", "ഹർവീന്ദർ സിങ്", "പ്രവീൺ കുമാർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ജ്ഞാനപീഠം അവാർഡ് നേടിയ മലയാളികളും വർഷങ്ങളും — ശരിയായ ജോഡി:", options: ["എസ്.കെ. പൊറ്റക്കാട് - 1982", "തകഴി ശിവശങ്കരപ്പിള്ള - 1984", "ഒ.എൻ.വി. കുറുപ്പ് - 2009", "എം.ടി. വാസുദേവൻ നായർ - 1998"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ശരിയല്ലാത്തവ:\ni) കുമാരഗുരുദേവൻ - പ്രത്യക്ഷരക്ഷാദൈവസഭ\nii) വൈകുണ്ഠ സ്വാമികൾ - ആത്മവിദ്യാ സംഘം\niii) പണ്ഡിറ്റ് കെ.പി. കറുപ്പൻ - അരയസമാജം\niv) അയ്യങ്കാളി - സമത്വസമാജം", options: ["i മാത്രം", "ii ഉം iv ഉം", "ii ഉം iii ഉം", "i ഉം iii ഉം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആദ്യത്തെ മലയാള പത്രമായ 'രാജ്യസമാചാരം' പ്രസിദ്ധീകരിച്ച സ്ഥലം ഏത്?", options: ["വക്കം", "ഇല്ലിക്കുന്ന്", "ചെറുതുരുത്തി", "കോഴിക്കോട്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "'ഓപ്പറേഷൻ സിന്ദൂർ' വിശദീകരിക്കാൻ നിയോഗിക്കപ്പെട്ട രണ്ട് വനിതാ സൈനിക ഉദ്യോഗസ്ഥർ:\ni) സോഫിയ ഖുറേഷി  ii) ഹിമാൻഷി നർവാൾ  iii) വ്യോമിക സിങ്  iv) അഷന്യ ദ്വിവേദി", options: ["i ഉം ii ഉം", "ii ഉം iv ഉം", "i ഉം iii ഉം", "iii ഉം iv ഉം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ കേരള വനിതാ കമ്മീഷൻ അധ്യക്ഷ ആര്?", options: ["അഡ്വ. കുഞ്ഞായിഷ", "പി. സതീദേവി", "എ.കെ. പ്രേമജം", "വി.ആർ. മഹിളാമണി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇ-ഗവേണൻസ് എന്നാൽ എന്താണ്?", options: ["സർക്കാരിന്റെ സോഷ്യൽ മീഡിയ പ്രചാരണങ്ങൾ നടത്തുന്നത്", "സർക്കാർ ഓഫീസുകളിൽ ഇന്റർനെറ്റ് ഉപയോഗം നിയന്ത്രിക്കുന്നത്", "ഓൺലൈൻ സേവനങ്ങൾ ഉപയോഗിച്ച് ഒരു സ്വകാര്യ കമ്പനി നടത്തുന്നത്", "സർക്കാർ സേവനങ്ങൾ നൽകുന്നതിന് ഇലക്ട്രോണിക് മാർഗങ്ങൾ ഉപയോഗിക്കുന്നത്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഹാർഡ് കോപ്പി ഔട്ട്പുട്ട് നല്കാൻ കഴിയുന്ന കമ്പ്യൂട്ടർ അനുബന്ധ ഉപകരണം ഏതാണ്?", options: ["മോണിറ്റർ", "പ്രിന്റർ", "സ്പീക്കർ", "കീബോർഡ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതാണ് ഒരു LAN-ന്റെ നിർവചനം?", options: ["ലോകമെമ്പാടുമുള്ള കമ്പ്യൂട്ടറുകളെ ബന്ധിപ്പിക്കുന്ന പ്രക്രിയ", "ഭൂമിശാസ്ത്രപരമായി ഒരു ചെറിയ പ്രദേശത്തിനുള്ളിൽ (ഉദാ. കെട്ടിടം/കാമ്പസ്) കമ്പ്യൂട്ടറുകളെ ബന്ധിപ്പിക്കുന്ന പ്രക്രിയ", "വ്യത്യസ്ത രാജ്യങ്ങളിലെ കമ്പ്യൂട്ടറുകളെ ബന്ധിപ്പിക്കുന്ന പ്രക്രിയ", "ഉപഗ്രഹ ലിങ്കുകൾ വഴി മാത്രം കമ്പ്യൂട്ടറുകളെ ബന്ധിപ്പിക്കുന്ന പ്രക്രിയ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "കൃത്രിമ ന്യൂറൽ നെറ്റ്‌വർക്കുകൾ ഉപയോഗിച്ച് മെഷീൻ ലേണിംഗ് പ്രാപ്തമാക്കുന്ന കണ്ടെത്തലുകൾക്ക് 2024 ഭൗതികശാസ്ത്ര നോബൽ ലഭിച്ചവർ:", options: ["ഡേവിഡ് ബേക്കർ, ഡെമിസ് ഹസാബിസ്, ജോൺ ജമ്പർ", "വിക്ടർ ആംബ്രോസ്, ഗാരി റുവ്കുൻ", "ജോൺ ജെ. ഹോപ്ഫീൽഡ്, ജെഫ്രി ഹിന്റൻ", "സൈമൺ ജോൺസൺ, ജെയിംസ് എ. റോബിൻസൺ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ക്വാണ്ടം കമ്പ്യൂട്ടിംഗിനെ അടിസ്ഥാനമാക്കി ഗൂഗിൾ നിർമ്മിച്ച പ്രോസസർ ചിപ്പ്:", options: ["വില്ലോ", "ജി.പി.ടി. 4.ഒ", "ഗ്രോക്ക് 3", "മജോറാന 1"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2019ൽ ഉപഭോക്തൃ സംരക്ഷണ നിയമം പരിഷ്കരിച്ചതിൽ പുതുതായി രൂപം കൊണ്ട സ്ഥാപനം?", options: ["ഉപഭോക്തൃ സംരക്ഷണ അതോറിറ്റി", "ഉപഭോക്തൃ സമിതി", "ഉപഭോക്തൃ കമ്മീഷൻ", "ഇതൊന്നുമില്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ നിയമപ്രകാരം തെറ്റായ പരാതിയോ വിവരമോ നൽകുന്നതിനുള്ള ശിക്ഷയെക്കുറിച്ചു പറയുന്ന വകുപ്പ്:", options: ["സെക്ഷൻ 22", "സെക്ഷൻ 17", "സെക്ഷൻ 20", "സെക്ഷൻ 24"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം ആദ്യമായി പാസ്സാക്കിയത് ഏതു രാജ്യമാണ്?", options: ["ഇന്ത്യ", "ചൈന", "സ്വീഡൻ", "അമേരിക്ക"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "MWP ആക്ട് പ്രകാരം വൃദ്ധ സദനങ്ങളെക്കുറിച്ച് ഏതു അദ്ധ്യായത്തിലാണ് പറയുന്നത്?", options: ["അദ്ധ്യായം 3", "അദ്ധ്യായം 2", "അദ്ധ്യായം 7", "അദ്ധ്യായം 5"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2025 കബഡി ലോകകപ്പ് വേദി ഏത്?", options: ["ചൈന", "ഇംഗ്ലണ്ട്", "അയർലൻഡ്", "ജപ്പാൻ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ ഇന്റർനാഷണൽ ബുക്കർ പ്രൈസ് നേടിയ കന്നഡ എഴുത്തുകാരി:", options: ["ഷാജഹാൻ കരുണ തിലക്", "ദാമൻ ഗൾഗർദ്", "ഡഗ്ലസ് സ്റ്റുവേർഡ്", "ബാനു മുഷ്താഖ്"], correctOptionIndex: 3 },
  // Q70 deleted ('X')
  { subjectCode: "arithmetic-mental-ability", questionMl: "10, 15, 24 മിനിറ്റ് ഇടവേളകളിൽ മൂന്ന് മണികൾ മുഴങ്ങുന്നു. രാവിലെ 8 മണിക്ക് ഒരുമിച്ച് മുഴങ്ങിയാൽ വീണ്ടും ഒരുമിച്ച് മുഴങ്ങുന്നത്:", options: ["8 : 49 am", "9 : 25 am", "10 : 45 am", "10 : 00 am"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(0.003 × 0.45) / 0.009 =", options: ["0.015", "0.15", "1.5", "15"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "108 കി.മീ./മണിക്കൂർ വേഗത ______ നു സമാനമാണ്.", options: ["35 മീ / സെക്കന്റ്", "30 മീ / സെക്കന്റ്", "45 മീ / സെക്കന്റ്", "60 മീ / സെക്കന്റ്"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "16 പുരുഷന്മാർക്ക് 30 ദിവസം കൊണ്ട് ഒരു ജോലി പൂർത്തിയാക്കാൻ കഴിയും. 24 പുരുഷന്മാർ എത്ര ദിവസം കൊണ്ട് പൂർത്തിയാക്കും?", options: ["22 ദിവസം", "20 ദിവസം", "25 ദിവസം", "15 ദിവസം"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "24 സെ.മീ. ഉയരവും 6 സെ.മീ ആരവുമുള്ള കോൺ ഉരുക്കി ഗോളമാക്കിയാൽ ആ ഗോളത്തിന്റെ ആരം എത്ര?", options: ["6 സെ.മീ", "8 സെ.മീ", "3 സെ.മീ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക:", options: ["24", "72", "36", "168"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "0, 6, 24, 60, ______", options: ["85", "100", "135", "120"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "WFB, TGD, QHG, ______", options: ["NIJ", "NIK", "NJK", "OIK"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "6/09/2022 മുതൽ 8 മാസം 7 ദിവസം പൂർത്തിയാകുന്ന തീയതി:", options: ["12/04/2022", "12/05/2022", "12/05/2023", "11/05/2023"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "E = 5, PEN = 35 എങ്കിൽ PAGE = ______?", options: ["36", "32", "28", "29"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Choose the suitable collective noun: A ______ of stairs.", options: ["flight", "suite", "fleet", "pack"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Add the right question tag: She seldom goes out, ______?", options: ["does she?", "don't she?", "doesn't she?", "did she?"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Fill up with the correct preposition: Rohan is interested ______ learning new languages.", options: ["to", "in", "with", "for"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Change from active to passive: My cousin has drawn this picture.", options: ["This picture is drawn by my cousin", "This picture was drawn by my cousin", "This picture has been drawn by my cousin", "This picture had been drawn by my cousin"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "'Wide' means the same as ______.", options: ["long", "narrow", "high", "broad"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Replace 'cancel' with the suitable phrasal verb: We will cancel the trip if the weather is bad.", options: ["call off", "call on", "go off", "go on"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correctly spelt word from the following:", options: ["arguement", "argeument", "argument", "argumant"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: 'Change into reported speech: "How do you feel this morning?", he asked me.', options: ["He asked me how I felt this morning", "He asked me how I feel that morning", "He asked me how I felt that morning", "He asked me how I had felt that morning"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "When her mother arrived, Isha ______ (finish) the laundry.", options: ["finished", "has finished", "will finish", "had finished"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Unless you study well, ______.", options: ["you will pass", "you will not pass", "you could pass", "you could have passed"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "സന്ദർഭത്തിന് അനുയോജ്യമായ പദം (അടിവരയിട്ടതിൽ ശരിയായത്) ഏത്?", options: ["ശിരസ്സിന്റെ അർദ്ധം തല", "നിന്റെ ഈ വരവിന്റെ ഉദ്ദേശം എന്ത്?", "എല്ലാത്തിനും ഒരേ വ്യവസ്ഥ വേണ്ട", "നേതാവിനെ ഐക്യകണ്ഠേന തിരഞ്ഞെടുത്തു"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "വചനപ്രത്യയം ഇല്ലാത്ത വരി ഏത്?", options: ["ഈ വല്ലിയിൽനിന്നു ചെമ്മേ പൂക്കൾ പോകുന്നിതാ പറന്നമ്മേ", "തെറ്റി നിനക്കുണ്ണി ചൊല്ലാം നൽപൂമാറ്റുകളല്ലേയിതെല്ലാം", "ഒന്നല്ലി നാമയി സഹോദരരല്ലി? പൂവേ...", "കണ്ണേ, മടങ്ങുക, കരിഞ്ഞുമലിഞ്ഞുമാശുമണ്ണാകുമീമലരു..."], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പര്യായപദം ഏത്?", options: ["അച്ഛൻ - ജനയിതാവ്", "ജ്യേഷ്ഠൻ - കനിഷ്ഠൻ", "അമ്മ - ജനിതാവ്", "അമ്പ് - ചാപം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: 'കേരളസർക്കാർ കത്തുകളിൽ ഇംഗ്ലീഷിലെ "ഫ്രം" എന്നതിനുപകരം ഉപയോഗിക്കാൻ നിശ്ചയിക്കപ്പെട്ട വാക്ക്?', options: ["പ്രേഷിതൻ", "പ്രേഷകൻ", "പ്രേക്ഷിതൻ", "പ്രേക്ഷകൻ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "പിരിച്ചെഴുതിയതിൽ ശരിയേത്?", options: ["കേട് + തു = കേട്ടു", "കല്ല് + മദം = കന്മദം", "ധനം + തെ = ധനത്തെ", "കൺ + നീർ = കണ്ണീർ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ വിപരീതപദങ്ങൾ ഏതെല്ലാം?\n1) അബദ്ധം - സുബദ്ധം  2) ദക്ഷിണം - പ്രദക്ഷിണം  3) ബാഹ്യം - അന്തരം  4) ഖണ്ഡനം - മണ്ഡനം", options: ["ഒന്നും നാലും", "ഒന്നും രണ്ടും", "ഒന്നു മാത്രം", "ഒന്നും മൂന്നും"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "വാക്യത്തിൽ തെറ്റുള്ള ഭാഗങ്ങൾ ഏവ?\n1) വിദ്യാർത്ഥികൾ അവധിക്കാലം  2) ചിലവഴിക്കുന്നതിനെക്കുറിച്ച്  3) അധ്യാപകരും രക്ഷിതാക്കളോടും  4) ആലോചിക്കേണ്ടതാണ്", options: ["മൂന്നു മാത്രം", "ഒന്നും രണ്ടും", "രണ്ടും മൂന്നും", "മൂന്നും നാലും"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിട്ടുള്ളതിൽ സമാന അർത്ഥം വരാത്ത പ്രയോഗം ഏത്?", options: ["ഐകമത്യം മഹാബലം", "നാരുൾ ചേർന്നുള്ള കയറാൽ പാരിൽ കെട്ടുന്നു ദന്തിയെ", "ഒരു പടി അടച്ചാൽ ഒമ്പതുപടി തുറക്കും", "ഒരുമയുണ്ടെങ്കിൽ ഉലക്കമേലും കിടക്കാം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിട്ടുള്ളവയിൽ ഏതിന്റെ ഒറ്റപ്പദമാണ് ഭാഗിനേയൻ?", options: ["അമ്മയുടെ അനുജൻ", "അച്ഛന്റെ സഹോദരൻ", "മകളുടെ മകൻ", "സഹോദരിയുടെ മകൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "വ്യത്യസ്തമായ സമാസം ഉള്ള പദമേത്?", options: ["മരപ്പൊടി", "പീതാംബരൻ", "സുമുഖി", "നാന്മുഖൻ"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC Assistant Salesman Stage II (102/2025-M, 09-Aug-2025) Final Key",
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
