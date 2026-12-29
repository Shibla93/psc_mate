import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2021 (127/2021-M Final Key)";
const EXAM_YEAR = 2021;
const MOCK_TEST_TITLE =
  "Office Attendant / Lab Attender 2021 (127/2021-M) — Official PYQ Mock Test (94 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 67–80, Code A)
// Post: Office Attendant / Lab Attender - 10th Level Mains (11-Dec-2021)
// Official Final Answer Key (page 80, Code A). Duration: 1 hr 15 min (75 min).
// 6 officially deleted questions ('X' in Final Key Code A) excluded: Q16, Q17, Q28, Q45, Q59, Q87.
const QUESTIONS = [
  // Q1–Q27 (pages 67–70, Code A Final Key; Q16=X, Q17=X skipped)
  { subjectCode: "general-knowledge", questionMl: "സാമൂഹിക പരിഷ്ക്കരണ പ്രസ്ഥാനങ്ങളുടെ പ്രവർത്തന ഫലമായി ഇന്ത്യയിൽ നിയമം മൂലം ബ്രിട്ടീഷുകാർ നിരോധിച്ച അനാചാരങ്ങൾ ഏതെല്ലാം ?\ni) വിധവാ പുനർവിവാഹം നിരോധിച്ചു.   ii) അടിമത്തം നിരോധിച്ചു.\niii) സതി നിരോധിച്ചു.   iv) ശൈശവ വിവാഹം നിരോധിച്ചു.", options: ["(ii), (iii) & (iv)", "(i), (iii) & (iv)", "(iii) & (iv)", "(i) & (ii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഗാന്ധിജി ഇടപെട്ട പ്രാദേശിക സമരങ്ങളിൽ പെടാത്തവ തിരഞ്ഞെടുക്കുക.\ni) അഹമ്മദാബാദിലെ തുണിമിൽ സമരം   ii) ഖേഡയിലെ കർഷക സമരം\niii) തെലങ്കാന സമരം   iv) സ്വദേശി പ്രസ്ഥാനം", options: ["(i) & (ii)", "(ii) & (iii)", "(iii) & (iv)", "(i) & (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡികൾ തിരഞ്ഞെടുക്കുക (പത്രങ്ങൾ — നേതൃത്വം നൽകിയവർ).\ni) യങ്ങ് ഇന്ത്യ, ഹരിജൻ — ദാദാഭായ് നവറോജി\nii) കേസരി, മറാത്തെ — ബാലഗംഗാധര തിലക്\niii) വോയ്സ് ഓഫ് ഇന്ത്യ — സുരേന്ദ്രനാഥ് ബാനർജി\niv) വന്ദേമാതരം — ലാലാ ലജ്പത് റായ്", options: ["(i) & (iii)", "(ii) & (iv)", "(ii), (iii) & (iv)", "(ii) & (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വെനസ്വേല, കൊളംബിയ, ഇക്വഡോർ, പെറു തുടങ്ങിയ രാജ്യങ്ങളെ സ്പെയിനിന്റെ ആധിപത്യത്തിൽ നിന്നും മോചിപ്പിച്ചതാര് ?", options: ["ബെഞ്ചമിൻ ഫ്രാങ്ക്ളിൻ", "ജോർജ് വാഷിംഗ്ടൺ", "ഫ്രാൻസിസ്കോ മിരാൻഡ", "സൈമൺ ബൊളിവർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1956-ൽ പാർലമെന്റ് പാസ്സാക്കിയ ഇന്ത്യൻ സംസ്ഥാന പുനഃസംഘടനാ നിയമപ്രകാരം നിലവിൽ വന്ന സംസ്ഥാനങ്ങളും കേന്ദ്രഭരണ പ്രദേശങ്ങളും എത്ര ?", options: ["14 സംസ്ഥാനങ്ങളും 9 കേന്ദ്രഭരണപ്രദേശങ്ങളും", "18 സംസ്ഥാനങ്ങളും 7 കേന്ദ്രഭരണപ്രദേശങ്ങളും", "20 സംസ്ഥാനങ്ങളും 7 കേന്ദ്രഭരണപ്രദേശങ്ങളും", "14 സംസ്ഥാനങ്ങളും 6 കേന്ദ്രഭരണപ്രദേശങ്ങളും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ നടന്ന മൂക്കുത്തി സമരവും അച്ചിപ്പുടവ സമരവും നയിച്ചതാര് ?", options: ["സി. വി. കുഞ്ഞുരാമൻ", "കെ. കേളപ്പൻ", "ആറാട്ടുപുഴ വേലായുധപ്പണിക്കർ", "കെ. പി. ശങ്കരമേനോൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമധ്യരേഖയ്ക്ക് നേർമുകളിൽ സൂര്യൻ വരുന്ന ദിവസം/ദിവസങ്ങൾ ഏതെല്ലാം ?\ni) മാർച്ച് 21   ii) ജൂൺ 21   iii) സെപ്തംബർ 23   iv) ഡിസംബർ 22", options: ["(ii) & (iv)", "(i) & (iii)", "(i) മാത്രം", "(iv) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ നിന്നും അന്തരീക്ഷത്തിൽ താപം പ്രസരിക്കുന്ന വിവിധ രീതികൾ തിരഞ്ഞെടുക്കുക.\ni) ചാലനം   ii) സംവഹനം   iii) അഭിവഹനം   iv) ബാഷ്പീകരണം", options: ["(i), (ii) & (iii)", "(ii) & (iv)", "(ii) & (iii)", "(i) & (iv)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നാം അധിവസിക്കുന്ന ഭൂമിയും സൗരയൂഥവും ക്ഷീരപഥഗാലക്സിയിൽ ഉൾപ്പെട്ടതാണ്. ഇതിന്റെ ആകൃതി എന്താണ് ?", options: ["സർപ്പിളാകാരം", "അണ്ഡാകാരം", "കാചാകാരം", "അനിയത രൂപം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കൂട്ടത്തിൽ പെടാത്തത് തിരഞ്ഞെടുക്കുക.", options: ["ഒക്ടോബർ ചൂട്", "ചിനൂക്ക്", "മാംഗോഷവേഴ്സ്", "പശ്ചിമ അസ്വസ്ഥത"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂസ്ഥിര ഉപഗ്രഹങ്ങളുടെ സവിശേഷതകളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\ni) സഞ്ചാരപഥം ഭൂമിയിൽ നിന്നും ഏകദേശം 36000 കി. മീ. ഉയരത്തിൽ.\nii) ഭൂമിയുടെ ഭ്രമണ വേഗത്തിനു തുല്യമായ വേഗത്തിൽ സഞ്ചരിക്കുന്നു.\niii) പ്രദേശത്തിന്റെ ആവർത്തിച്ചുള്ള വിവരശേഖരണം സാധ്യമാക്കുന്നു.\niv) വാർത്താവിനിമയത്തിന് പ്രയോജനപ്പെടുന്നു.", options: ["(ii), (iii) & (iv)", "(i) & (iii)", "(i), (ii) & (iv)", "(ii) & (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാംസ്കാരിക ഭൂപടങ്ങൾക്ക് ഉദാഹരണങ്ങൾ തിരഞ്ഞെടുക്കുക.\ni) സൈനിക ഭൂപടം   ii) ഭൂവിനിയോഗ ഭൂപടം   iii) കാലാവസ്ഥാ ഭൂപടം   iv) രാഷ്ട്രീയ ഭൂപടം", options: ["(i), (iii) & (iv)", "(ii) & (iv)", "(ii) & (iii)", "(i), (ii) & (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന പ്രസ്താവനകളിൽ നബാർഡുമായി ബന്ധപ്പെട്ട തെറ്റായ പ്രസ്താവന ഏത് ?", options: ["ശിവരാമൻ കമ്മിറ്റിയുടെ ശുപാർശ പ്രകാരം സ്ഥാപിക്കപ്പെട്ടു.", "കൃഷിയ്ക്കും ഗ്രാമവികസനത്തിനും വേണ്ടിയുള്ള ദേശീയബാങ്ക്.", "നബാർഡിന്റെ ആസ്ഥാനം മുംബൈ ആണ്.", "വ്യവസായ വായ്പകൾ നൽകുന്ന പരമോന്നത ബാങ്ക്."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര പൊതുമേഖല വ്യവസായ സംരംഭങ്ങൾക്ക്, പ്രവർത്തന മികവിന്റെ അടിസ്ഥാനത്തിൽ കൂടുതൽ സ്വതന്ത്ര അധികാരങ്ങൾ നൽകുന്നതിനായി ഭാരത സർക്കാർ നൽകുന്ന പ്രത്യേക പദവി ഏതാണ് ?", options: ["മഹാരത്ന", "നവരത്ന", "മിനിരത്ന", "മേൽപ്പറഞ്ഞവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന ജോഡികളിൽ ശരിയായി യോജിക്കുന്നത് ഏത് ? (പദ്ധതികൾ — പ്രധാന ലക്ഷ്യം)", options: ["മൂന്നാം പഞ്ചവത്സര പദ്ധതി – വ്യവസായ വികസനം", "അഞ്ചാം പഞ്ചവത്സര പദ്ധതി – സുസ്ഥിര വികസനം", "എട്ടാം പഞ്ചവത്സര പദ്ധതി – മാനവശേഷി വികസനം", "പന്ത്രണ്ടാം പഞ്ചവത്സര പദ്ധതി – ഗ്രാമീണ വികസനം"], correctOptionIndex: 2 },
  // Q16 skipped (X in Final Key)
  // Q17 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "2017-ജൂലൈ 1 ന് ഇന്ത്യയിൽ നിലവിൽ വന്ന ജി. എസ്. ടി. (GST) യിൽ ലയിക്കപ്പെടാത്ത നികുതി ഏത് ?", options: ["കേന്ദ്ര എക്സൈസ് ഡ്യൂട്ടി", "കേന്ദ്ര വിൽപ്പന നികുതി", "ആദായ നികുതി", "സേവന നികുതികൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന ആസൂത്രണ ബോർഡ് രൂപീകരിച്ച വർഷം ഏത് ?", options: ["1960 സെപ്തംബർ", "1967 സെപ്തംബർ", "1950 സെപ്തംബർ", "1955 സെപ്തംബർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "“കേരള നെൽവയൽ തണ്ണീർത്തട സംരക്ഷണ ആക്ട്” നിലവിൽ വന്നത്.", options: ["2018 ജൂൺ 9", "2011 ആഗസ്റ്റ് 8", "2001 ജൂൺ 5", "2008 ആഗസ്റ്റ് 11"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുമായി ബന്ധപ്പെട്ട കേശവാനന്ദഭാരതി കേസിൽ താഴെ പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏത് ?", options: ["ആമുഖം ഇന്ത്യൻ ഭരണഘടനയുടെ ഭാഗമാണെന്ന് സുപ്രീംകോടതി പ്രഖ്യാപിച്ചു.", "ഭരണഘടനയുടെ അടിസ്ഥാന ഘടന എന്ന ആശയം സുപ്രീംകോടതി കൊണ്ടു വന്നു.", "ആമുഖം ഭരണഘടനയുടെ അവിഭാജ്യ ഘടകമല്ല എന്ന് സുപ്രീം കോടതി പ്രഖ്യാപിച്ചു.", "A, B, C എന്നീ പ്രസ്താവനകൾ ശരിയാണ്."], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ “ഹരിതകേരളം” പദ്ധതിയെപ്പറ്റി ശരിയായ പ്രസ്താവന ഏത് ?", options: ["ഗ്രാമീണമേഖലയിൽ യുവാക്കളുടെ സഹകരണത്തോടെ വനവൽക്കരണത്തിന് വേണ്ടി ആരംഭിച്ച പദ്ധതി.", "സംസ്ഥാന രൂപീകരണത്തിന്റെ വജ്ര ജൂബിലിയോട് അനുബന്ധിച്ച് ആരംഭിച്ച സംസ്ഥാന സമഗ്ര വികസന പദ്ധതി.", "മാലിന്യ നിർമ്മാർജ്ജനം, പരിസ്ഥിതി സംരക്ഷണം, കാർഷിക വികസനം തുടങ്ങിയ ലക്ഷ്യങ്ങൾക്ക് വേണ്ടി ആരംഭിച്ച പദ്ധതി.", "ആദിവാസി യുവാക്കൾക്ക് വേണ്ടിയുള്ള കാർഷിക വികസന പദ്ധതി."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "രാഷ്ട്രപതിയെ തൽസ്ഥാനത്തു നിന്ന് നീക്കം ചെയ്യുന്നതിനുള്ള “ഇംപീച്ച്മെന്റ്” നെ പറ്റി ശരിയായ പ്രസ്താവന കണ്ടെത്തുക.", options: ["14 ദിവസത്തെ മുൻകൂർ നോട്ടീസ് നൽകിയതിനു ശേഷമേ പാർലമെന്റിൽ ഇംപീച്ച്മെന്റ് പ്രമേയം അവതരിപ്പിക്കാവൂ.", "ഇംപീച്ച്മെന്റ് പ്രമേയം ആദ്യം ലോകസഭയിൽ അവതരിപ്പിക്കണം.", "ഇംപീച്ച്മെന്റ് പ്രമേയം പാസാകുന്നതിന് സഭയിൽ ഹാജരായി വോട്ട് ചെയ്യുന്ന അംഗങ്ങളുടെ കേവല ഭൂരിപക്ഷം ആവശ്യമാണ്.", "A, B, C എന്നീ പ്രസ്താവനകൾ ശരിയാണ്."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മഴക്കെടുതികൾക്കെതിരെ ജാഗ്രത പുലർത്തുന്നതിനുവേണ്ടി കേരള ദുരന്ത നിവാരണ അതോറിറ്റി “യെല്ലോ അലർട്ട്” പുറപ്പെടുവിക്കുന്നതിന്റെ ഉദ്ദേശ്യം.", options: ["24 മണിക്കൂറിൽ 20 cm മുതൽ 26 cm വരെ മഴ പെയ്യുമെന്ന മുന്നറിയിപ്പ്", "24 മണിക്കൂറിൽ 10 cm മുതൽ 18 cm വരെ മഴ പെയ്യുമെന്ന മുന്നറിയിപ്പ്", "24 മണിക്കൂറിൽ 12 cm മുതൽ 20 cm വരെ മഴ പെയ്യുമെന്ന മുന്നറിയിപ്പ്", "24 മണിക്കൂറിൽ 6 cm മുതൽ 11 cm വരെ മഴ പെയ്യുമെന്ന മുന്നറിയിപ്പ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടന നിർമ്മാണ സഭയിലെ ഡ്രാഫ്റ്റിംഗ് കമ്മിറ്റിയിൽ ഡി. പി. ഖെയ്ത്താന്റെ നിര്യാണത്തെത്തുടർന്നുണ്ടായ ഒഴിവിലേക്ക് തിരഞ്ഞെടുക്കപ്പെട്ട അംഗം.", options: ["അല്ലാടി കൃഷ്ണസ്വാമി അയ്യർ", "എൻ. മാധവ റാവു", "ടി. ടി. കൃഷ്ണമാചാരി", "എൻ. ഗോപാലസ്വാമി അയ്യങ്കാർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "എന്തിനു വേണ്ടിയുള്ള പദ്ധതിയാണ് “സെൻട്രൽ വിസ്ത” ?", options: ["കേന്ദ്ര ഭരണ പ്രദേശങ്ങളിലെ അടിസ്ഥാനവികസനം", "പുതിയ പാർലമെന്റ് സമുച്ചയ നിർമ്മാണം", "കേന്ദ്ര-സംസ്ഥാന തലങ്ങളിൽ തെരഞ്ഞെടുപ്പ് കമ്മീഷന് ആസ്ഥാന നിർമ്മാണം", "സംസ്ഥാന തലസ്ഥാനങ്ങളെ തമ്മിൽ ബന്ധിപ്പിക്കുന്ന റെയിൽ പാത നിർമ്മാണം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഏത് വിഭാഗം ഉദ്യോഗസ്ഥരാണ് “കേരള സബോർഡിനേറ്റ് സർവീസ്” വിഭാഗത്തിൽ ഉൾപ്പെടുന്നത് ?", options: ["കേരള ജുഡീഷ്യൽ മിനിസ്റ്റീരിയൽ സർവീസ്", "കേരള ട്രഷറി സർവീസ്", "കേരള റവന്യൂ സർവീസ്", "കേരള വാട്ടർ ട്രാൻസ്പോർട്ട് സർവീസ്"], correctOptionIndex: 0 },
  // Q28 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്രവും സംസ്ഥാനങ്ങളും തമ്മിൽ നികുതി പങ്കിടുന്നതിനെപ്പറ്റി രാഷ്ട്രപതിക്ക് നിർദ്ദേശം സമർപ്പിക്കുന്നതിന് അധികാരമുള്ള ഭരണഘടനാ സ്ഥാപനം ഏത് ?", options: ["അറ്റോർണി ജനറൽ", "കംപ്ട്രോളർ ആൻഡ് ഓഡിറ്റർ ജനറൽ", "ധനകാര്യ കമ്മീഷൻ", "സെൻട്രൽ വിജിലൻസ് കമ്മീഷൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ സ്ത്രീ ശാക്തീകരണ പദ്ധതിയായ “കുടുംബശ്രീ”യുടെ ഉദ്ഘാടനം നിർവഹിച്ച പ്രധാനമന്ത്രി.", options: ["ഐ. കെ. ഗുജ്റാൾ", "എ. ബി. വാജ്പേയ്", "മൻമോഹൻ സിംഗ്", "പി. വി. നരസിംഹറാവു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഭരണഘടനയിലെ അനുച്ഛേദങ്ങളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത് ?", options: ["അനുച്ഛേദം 20 : ഒരു കുറ്റത്തിന് ഒന്നിലധികം പ്രാവശ്യം ഒരു വ്യക്തിയെ ശിക്ഷിക്കാൻ പാടില്ല എന്ന് അനുശാസിക്കുന്നു.", "അനുച്ഛേദം 14 : നിയമവിധേയമല്ലാത്ത അറസ്റ്റിനും തടങ്കലിനുമെതിരെ സംരക്ഷണം നൽകുന്നു.", "അനുച്ഛേദം 22 : സർക്കാർ ഉദ്യോഗങ്ങളിൽ പൗരന്മാർക്ക് അവസരസമത്വം ഉറപ്പുനൽകുന്നു.", "അനുച്ഛേദം 18 : ജീവിക്കുന്നതിനുള്ള അവകാശം ഉറപ്പുവരുത്തുന്നു."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏത് കേന്ദ്രഭരണ പ്രദേശത്തിനാണ് രാജ്യസഭയിൽ പ്രാതിനിധ്യം ഉള്ളത് ?", options: ["ദാമൻ-ദിയു", "ലഡാക്ക്", "ലക്ഷദ്വീപ്", "ജമ്മുകാശ്മീർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മാതാപിതാക്കളുടെ മരണം മൂലം സാമ്പത്തിക പരാധീനത അനുഭവിക്കുന്ന കുട്ടികളെ വിദ്യാഭ്യാസം നൽകി സമൂഹത്തിന്റെ മുഖ്യധാരയിലേക്ക് കൊണ്ടുവരുന്നതിന് കേരള സാമൂഹ്യ സുരക്ഷാമിഷൻ ഏർപ്പെടുത്തിയിരിക്കുന്ന ധനസഹായ പദ്ധതി.", options: ["ആശ്വാസകിരണം", "സ്നേഹപൂർവ്വം", "താലോലം", "ശ്രുതി തരംഗം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പ്രൈമേറ്റ് വിഭാഗത്തിൽപ്പെടുന്ന ജീവികളെ പ്രൊസീമിയൻസ് എന്നും ആന്ത്രോപോയിഡ് എന്നും തരംതിരിച്ചിട്ടുണ്ട്. ഇതിൽ പ്രൊസീമിയൻസ് വിഭാഗത്തിൽപ്പെടുന്ന ഒരു ജീവിക്ക് ഉദാഹരണമാണ്", options: ["ചിമ്പാൻസി", "ലിമർ", "ഗിബ്ബൺ", "ഗോറില്ല"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "തിരുവനന്തപുരം, ഇടുക്കി ജില്ലകളിൽ നിന്ന് പുതുതായി കണ്ടെത്തിയ ഏതിനം സസ്യവിഭാഗത്തിനാണ് മുൻ കേരളസംസ്ഥാന ആരോഗ്യവകുപ്പ് മന്ത്രി കെ. കെ. ശൈലജയോടുള്ള ബഹുമാനാർത്ഥം ഇൻപേഷ്യൻസ് ശൈലജേ എന്ന പേർ നൽകിയത് ?", options: ["ആര്യവേപ്പ്", "കാശീതുമ്പ", "കണിക്കൊന്ന", "ശീമക്കൊന്ന"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യന്റെ ദഹനപ്രക്രിയയിൽ രാസാഗ്നികൾക്ക് പ്രധാന പങ്കുണ്ട്. മാംസ്യത്തിന്റെ ദഹനത്തെ സഹായിക്കുന്ന ആഗ്നേയരസത്തിലെ രാസാഗ്നിയാണ്", options: ["പെപ്സിൻ", "ലിപേസ്", "ട്രിപ്സിൻ", "അമിലേസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വൈറസ് വഴി ഉണ്ടാകുന്ന രോഗം.", options: ["എലിപ്പനി", "മലമ്പനി", "മഞ്ഞപ്പിത്തം", "മന്ത്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്ന പ്രാഥമികാരോഗ്യ കേന്ദ്രങ്ങളിൽ കിട്ടുന്ന സേവനങ്ങളിൽ ഏതാണ് ശരി ?\ni) പ്രസവവും പരിചരണവും  ii) മരുന്ന് കൊടുത്തുള്ള ചികിത്സ  iii) പ്രതിരോധ കുത്തിവെയ്പ്പ്  iv) കിടത്തി ചികിത്സ", options: ["(i) & (iv)", "(ii) & (iii)", "(i), (iii) & (iv)", "(i), (ii), (iii) & (iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘പാപ്പ് സ്മിയർ’ പരിശോധന ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["പക്ഷാഘാതം", "രക്തസമ്മർദ്ദം", "അർബുദം", "പ്രമേഹം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പുകയില ഉൽപന്നങ്ങളുടെ വില്പന നിയന്ത്രിക്കുന്ന നിയമം.", options: ["പബ്ലിക് ഹെൽത്ത് ആക്ട്", "COTPA", "THOT ആക്ട്", "FSS ആക്ട്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആധുനിക വൈദ്യശാസ്ത്രപഠനം നടത്തിവരുന്ന കേരളത്തിലെ സർക്കാർ സ്ഥാപനം.", options: ["ഡയറക്ടറേറ്റ് ഓഫ് മെഡിക്കൽ എഡ്യൂക്കേഷൻ", "കേരള യൂണിവേഴ്സിറ്റി ഓഫ് ഹെൽത്ത് സയൻസസ്", "ഡയറക്ടറേറ്റ് ഓഫ് ഹെൽത്ത് സർവ്വീസസ്", "കണ്ണൂർ യൂണിവേഴ്സിറ്റി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഉപഗ്രഹത്തിന്റെ ഗതികോർജ്ജം 2 MJ ആണ്. എങ്കിൽ ആ ഉപഗ്രഹത്തിന്റെ ആകെ ഊർജ്ജം എത്രയായിരിക്കും ?", options: ["4 MJ", "6 MJ", "−2 MJ", "−4 MJ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ദ്വിതീയ മഴവില്ലിൽ വയലറ്റ് നിറത്തിന്റെ വ്യതിയാന കോൺ എത്ര ?", options: ["42°", "54.2°", "40°", "50.8°"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വായുമൂലമുണ്ടാകുന്ന ഘർഷണം എങ്ങനെ കുറയ്ക്കാം ?", options: ["സ്ട്രീംലൈനിംഗ്", "ലൂബ്രിക്കേഷൻ", "ബോൾ ബെയറിംഗുകൾ ഉപയോഗിച്ച്", "പോളിഷ്"], correctOptionIndex: 0 },
  // Q45 skipped (X in Final Key)
  { subjectCode: "current-affairs", questionMl: "സൂര്യന്റെ അന്തരീക്ഷമായ കൊറോണയിൽ അനുഭവപ്പെടുന്ന കഠിനമായ ചൂടിനെക്കുറിച്ചും മറ്റ് സൗരപ്രതിഭാസങ്ങളെക്കുറിച്ച് പഠിക്കാനും ഇന്ത്യ വിക്ഷേപിക്കാനൊരുങ്ങുന്ന പേടകം.", options: ["ആദിത്യ L1", "ഓഷൻസാറ്റ് 1", "നെക്സ്റ്റ് അപ്പാച്ചേ", "പി. എസ്. എൽ. വി. C 11"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരേസമയം വൈദ്യുത ചാലകമായും വൈദ്യുതരോധിയായും അവതരിക്കാൻ കഴിയുന്ന ദ്രവ്യരൂപം.", options: ["ബോസ്-ഐൻസ്റ്റൈൻ കണ്ടൻസേറ്റ്", "ക്വാർക്ക്-ഗ്ലുവോപ്ലാസ്മ", "ഫെർമിയോണിക് കണ്ടൻസേറ്റ്", "ജാൻ-ടെല്ലർ മെറ്റൽ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ആദ്യത്തെ കൃത്രിമമൂലകം ഏത് ?", options: ["ടെക്നീഷ്യം", "യുറേനിയം", "ടെലൂറിയം", "പ്രോമേത്തിയം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നൈട്രജൻ വാതകത്തിന്റെ ക്രിട്ടിക്കൽ താപനില.", options: ["33.2 K", "126.4 K", "304.2 K", "140 K"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ആംഫോടെറിക് ഓക്സൈഡിന് ഉദാഹരണമാണ്", options: ["Mg(OH)₂", "NaOH", "Al₂O₃", "Cu(OH)₂"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കോവിഡുമായി ബന്ധപ്പെട്ട് ‘Swab Seq’ എന്താണ് ?", options: ["വാക്സിൻ കാൻഡിഡേറ്റ്", "ടെസ്റ്റിംഗ് പ്ലാറ്റ്ഫോം", "ഓറൽ മെഡിസിൻ", "ഗ്ലോബൽ അലയൻസ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ഏറ്റവും വലിയ ചുമർചിത്രമായ ഗജേന്ദ്രമോക്ഷം ചിത്രണം ചെയ്യപ്പെട്ടിട്ടുള്ളത് എവിടെ ?", options: ["തിരുനന്തിക്കര", "മട്ടാഞ്ചേരി കൊട്ടാരം", "കൃഷ്ണപുരം കൊട്ടാരം", "പുന്നത്തൂർ കോട്ട"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "‘ഉറൂബ്’ എന്ന തൂലികാനാമത്തിൽ പ്രസിദ്ധനായ എഴുത്തുകാരൻ ആര് ?", options: ["പി. സി. ഗോപാലൻ", "പി. സി. കുട്ടിക്കൃഷ്ണൻ", "പി. കെ. നാരായണപിള്ള", "പി. എൻ. പണിക്കർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘ജലത്തിലെ പൂരം’ എന്നറിയപ്പെടുന്നത് ?", options: ["നെഹ്റു ട്രോഫി വള്ളംകളി", "പിറവം വള്ളംകളി", "ആറന്മുള ഉത്രട്ടാതി വള്ളംകളി", "താഴത്തങ്ങാടി വള്ളംകളി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ എല്ലാ വിദ്യാർത്ഥികൾക്കും ഡിജിറ്റൽ & ഓൺലൈൻ പഠനം ഉറപ്പുവരുത്താനായി കേരള സർക്കാർ ആരംഭിച്ച പദ്ധതി.", options: ["ഫസ്റ്റ് ബെൽ", "വിക്ടേഴ്സ്", "കിളിക്കൊഞ്ചൽ", "വിദ്യാകിരണം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കണ്ണശ്ശസ്മാരകം ആരുടെ സ്മരണയ്ക്കുള്ളത് ?", options: ["പി. കുഞ്ഞിരാമൻ നായർ", "നിരണം കവികൾ", "മോയിൻകുട്ടി വൈദ്യർ", "വി. കെ. എൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ ആദ്യ ഫിലിം സ്റ്റുഡിയോ.", options: ["ഉദയാ സ്റ്റുഡിയോ", "ചിത്രാഞ്ജലി സ്റ്റുഡിയോ", "മെരിലാൻഡ് സ്റ്റുഡിയോ", "ഇതൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "പാരാലിമ്പിക്സിൽ സ്വർണ്ണം നേടുന്ന ആദ്യ ഇന്ത്യൻ വനിത.", options: ["വന്ദനാ കട്ടാരിയ", "അവാനി ലേഖര", "പി. വി. സിന്ധു", "മീരാ ബായ് ചാനു"], correctOptionIndex: 1 },
  // Q59 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ഇനിപ്പറയുന്ന പ്രസ്താവനകൾ പരിഗണിക്കുക.\ni) ഓപ്പറേറ്റിംഗ് സിസ്റ്റങ്ങളും ഭാഷാ പ്രോസസ്സറുകളും സിസ്റ്റം സോഫ്റ്റ്‌വെയറിന്റെ ഘടകങ്ങളാണ്.\nii) കമ്പ്യൂട്ടർ ഹാർഡ് ഡിസ്കിലെ ഫയലുകൾ പുനഃക്രമീകരിക്കുന്ന ഒരു പ്രോഗ്രാമാണ് ഡിസ്ക് ഡിഫ്രാഗ്മെന്റർ.\niii) ഒരു ഉയർന്ന ഭാഷാ പ്രോഗ്രാമിനെ മെഷീൻ ഭാഷയിലേക്ക് വരികളായി പരിവർത്തനം ചെയ്യുന്ന ഒരു തരം ഭാഷാ പ്രോസസറാണ് (ലൈൻ ബൈ ലൈൻ എക്സിക്യൂട്ടറാണ്) കംപൈലർ.\nമുകളിൽ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ ഏതാണ് ശരിയായത് ?", options: ["(i) ഉം (ii) ഉം മാത്രം", "(ii) ഉം (iii) ഉം മാത്രം", "(i) ഉം (iii) ഉം മാത്രം", "(iii) മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സൈബർ കുറ്റകൃത്യ വിഭാഗങ്ങളുമായി ബന്ധപ്പെട്ട ഇനിപ്പറയുന്ന ജോഡികൾ പരിഗണിക്കുക.\ni) ക്രെഡിറ്റ് കാർഡ് തട്ടിപ്പ് — വസ്തുവകകൾക്കെതിരായ സൈബർ കുറ്റകൃത്യങ്ങൾ\nii) ഇന്റർനെറ്റ് സമയ മോഷണം — വ്യക്തികൾക്കെതിരെയുള്ള സൈബർ കുറ്റകൃത്യങ്ങൾ\niii) സൈബർ ഭീകരത — സർക്കാരിനെതിരായ സൈബർ കുറ്റകൃത്യങ്ങൾ\niv) സ്വകാര്യതയുടെ ലംഘനം — വസ്തുവകകൾക്കെതിരായ സൈബർ കുറ്റകൃത്യങ്ങൾ\nമുകളിൽ കൊടുത്തിരിക്കുന്ന ജോഡികളിൽ ഏതാണ് ശരിയായി പൊരുത്തപ്പെടുന്നത് ?", options: ["(i) ഉം (ii) ഉം (iii) ഉം മാത്രം", "(i) ഉം (iii) ഉം മാത്രം", "(i) ഉം (ii) ഉം (iv) ഉം മാത്രം", "(iii) ഉം (iv) ഉം മാത്രം"], correctOptionIndex: 0 },
  // Q62–Q90 (pages 75–78, Code A Final Key; Q87=X skipped)
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഏതാണ് വേഡ് പ്രോസസ്സറുകൾ ഫ്രീ ആൻഡ് ഓപ്പൺ സോഴ്സ് സോഫ്റ്റ്‌വെയറിന് കീഴിൽ വരുന്നത് ?", options: ["വിൻഡോസ്", "പൊളാരിസ് ഓഫീസ്", "ആപ്പിൾ പേജസ്", "ലിബ്രോഓഫീസ് റൈറ്റർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന ഓപ്ഷനുകളിൽ നിന്ന്, ഇന്റർനെറ്റിലെ സേവനങ്ങൾ അല്ലാത്തതു തിരഞ്ഞെടുക്കുക.", options: ["ഇമെയിൽ", "ഡബ്ല്യു. ഡബ്ല്യു. ഡബ്ല്യു.", "ടോപ്പോളജി", "സെർച്ച് എഞ്ചിനുകൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ വിവരാവകാശ നിയമമനുസരിച്ച് മുഖ്യ വിവരാവകാശ കമ്മീഷണറുടെ നിയമനവുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നവയിൽ ശരിയായത് തിരഞ്ഞെടുക്കുക.", options: ["സംസ്ഥാന മുഖ്യ വിവരാവകാശ കമ്മീഷണർക്ക് ആ പദവിയിൽ തുടരുവാൻ വയസ്സ് സംബന്ധമായ തടസ്സങ്ങൾ ഒന്നും ഇല്ല.", "സംസ്ഥാനത്തിന്റെ മുഖ്യവിവരാവകാശകമ്മീഷണർ ആ പദവിയിൽ നിന്നും രാജി വക്കണമെങ്കിൽ മുഖ്യമന്ത്രിക്ക് രാജി സമർപ്പിക്കണം.", "സംസ്ഥാനത്ത് നിയമിക്കുന്ന മുഖ്യ വിവരാവകാശ കമ്മീഷണറെ കാലാവധിക്ക് ശേഷം പുനർനിയമനം നടത്തുവാൻ സാധ്യമല്ല.", "മേൽപറഞ്ഞ എല്ലാം ശരിയാണ്."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന രണ്ട് പ്രസ്താവനകൾ മനസ്സിലാക്കിയ ശേഷം ഉചിതമായ ഉത്തരം തിരഞ്ഞെടുക്കുക.\ni) ഉപഭോക്തൃ സംരക്ഷണ നിയമ പ്രകാരം നിയമിക്കുന്ന ദേശീയ ഉപഭോക്തൃ പരിഹാര കമ്മീഷനിൽ പ്രസിഡന്റും കൂടാതെ നാലിൽ കുറയാത്ത അംഗങ്ങളും ഉണ്ടായിരിക്കണം.\nii) ദേശീയ കമ്മീഷന് മുമ്പാകെ നേരിട്ട് സമർപ്പിക്കുന്ന പരാതികൾക്ക് അതിന്റെ അധികാര പരിധി നിശ്ചയിക്കുന്നതിനായി 10 കോടിയിലധികം രൂപയുടെ വില ഉണ്ടായിരിക്കണം.", options: ["പ്രസ്താവനകൾ രണ്ടും ശരിയല്ല", "പ്രസ്താവന (i) മാത്രം ശരിയാണ്", "പ്രസ്താവനകൾ രണ്ടും ശരിയാണ്", "പ്രസ്താവന (ii) മാത്രം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡനങ്ങളിൽ നിന്നും സ്ത്രീകൾക്ക് സംരക്ഷണം നൽകുന്ന 2005 ലെ നിയമം അനുസരിച്ച് 'ഗാർഹിക പീഡനം' എന്ന നിർവ്വചനത്തിന്റെ പരിധിയിൽ വരാവുന്നത് ഏതാണ് ? ഉചിതമായത് തിരഞ്ഞെടുക്കുക.", options: ["ശാരീരികമായ പീഡനം", "ലൈംഗികമായ പീഡനം", "വാക്കുകൾ കൊണ്ടും മാനസികവുമായ പീഡനം", "മേൽപറഞ്ഞ എല്ലാം ഉൾപ്പെടും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മാതാപിതാക്കൾക്കും, മുതിർന്ന പൗരന്മാർക്കും സംരക്ഷണച്ചിലവ് നൽകുന്ന 2007 ലെ നിയമം അനുസരിച്ച് ശരിയായ ഉത്തരം തിരഞ്ഞെടുക്കുക.", options: ["സംരക്ഷണചിലവിലേക്കായി പ്രതിമാസം പരമാവധി പതിനായിരം രൂപയാണ് ട്രിബ്യൂണലിന് വിധിക്കാവുന്നത്.", "ഈ നിയമപ്രകാരം അപ്പീൽ നൽകുവാൻ ഉദ്ദേശിക്കുന്നുവെങ്കിൽ അത് ബന്ധപ്പെട്ട ജില്ലാ ജഡ്ജിക്ക് സമർപ്പിക്കണം.", "മേൽ പറഞ്ഞ 'A' യും 'B' യും ശരിയല്ല.", "മേൽ പറഞ്ഞ 'A' യും 'B' യും ശരിയാണ്."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷനിലേക്ക് ഉള്ള ചെയർപേഴ്സണെയും അംഗങ്ങളെയും സംബന്ധിച്ച് താഴെ പറയുന്ന രണ്ട് പ്രസ്താവനകൾ ശ്രദ്ധിച്ചശേഷം ശരിയായത് തിരഞ്ഞെടുക്കുക.\ni) സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷനിലേക്ക് ചെയർപേഴ്സണിനെയും അംഗങ്ങളെയും നിയമിക്കുന്നതിനുള്ള ശുപാർശ ചെയ്യുന്ന സമിതിയിൽ നിയമസഭയിലെ പ്രതിപക്ഷ നേതാവും ഉൾപ്പെടുന്നു.\nii) ചെയർപേഴ്സൺ ആയി നിയമിതനായ ജസ്റ്റിസ് ആന്റണി ഡൊമിനിക്ക് കേരള ഹൈക്കോടതിയുടെ മുൻചീഫ് ജസ്റ്റിസായിരുന്നു.", options: ["പ്രസ്താവനകൾ രണ്ടും ശരിയാണ്", "പ്രസ്താവനകളിൽ (i) മാത്രം ശരിയാണ്", "പ്രസ്താവനകളിൽ (ii) മാത്രം ശരിയാണ്", "പ്രസ്താവനകൾ രണ്ടും ശരിയല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലൈംഗികാതിക്രമങ്ങളിൽ നിന്നും കുട്ടികൾക്ക് സംരക്ഷണം നൽകുന്ന നിയമം അനുസരിച്ച് താഴെ പറയുന്ന രണ്ട് പ്രസ്താവനകൾ ശ്രദ്ധിച്ച ശേഷം ശരിയായത് തിരഞ്ഞെടുക്കുക.\ni) ഈ നിയമത്തിൽ പറഞ്ഞിരിക്കുന്ന വിവിധ കുറ്റകൃത്യങ്ങളിൽ അതിന്റെ ഗൗരവം അനുസരിച്ച് പരമാവധി വധശിക്ഷ വരെ ലഭിക്കാവുന്നതാണ്.\nii) നിയമവുമായി ബന്ധപ്പെട്ട് കുട്ടികളിൽ നിന്ന് മൊഴികൾ രേഖപ്പെടുത്തുമ്പോൾ പോലീസ് ഉദ്യോഗസ്ഥർ യൂണിഫോമിൽ ആയിരിക്കരുത്.", options: ["പ്രസ്താവന (ii) മാത്രം ശരിയാണ്", "പ്രസ്താവനകൾ രണ്ടും ശരിയാണ്", "പ്രസ്താവനകൾ രണ്ടും ശരിയല്ല", "പ്രസ്താവന (i) മാത്രം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന ന്യൂനപക്ഷ കമ്മീഷൻ ആക്ട് -2014 അനുസരിച്ച് താഴെ പറയുന്ന രണ്ട് പ്രസ്താവനകൾ ശ്രദ്ധിച്ച ശേഷം ഉചിതമായ ഉത്തരം തിരഞ്ഞെടുക്കുക.\ni) “ന്യൂനപക്ഷം” എന്നത് 1992-ലെ ദേശീയ ന്യൂനപക്ഷ കമ്മീഷൻ നിയമപ്രകാരം പ്രസിദ്ധപ്പെടുത്തിയിട്ടുള്ള സമുദായം ആയിരിക്കണം.\nii) കമ്മീഷൻ അംഗങ്ങളിൽ ഒരു വനിത ഉണ്ടായിരിക്കേണ്ടതും അത് ന്യൂനപക്ഷ സമുദായത്തിൽ നിന്നും ആയിരിക്കേണ്ടതുമാണ്.", options: ["പ്രസ്താവനകൾ രണ്ടും ശരിയല്ല", "പ്രസ്താവനകൾ രണ്ടും ശരിയാണ്", "പ്രസ്താവനകളിൽ (i) മാത്രം ശരിയാണ്", "പ്രസ്താവനകളിൽ (ii) മാത്രം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "√(15612 + √(154 + √225)) = ?", options: ["81", "100", "125", "144"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ജോണും ദീപുവും ചേർന്ന് ഒരു ജോലി ചെയ്തു തീർക്കാൻ 45 ദിവസം എടുക്കുന്നു. എന്നാൽ ജോൺ ഒറ്റയ്ക്ക് ഈ ജോലി 70 ദിവസം കൊണ്ട് ചെയ്തു തീർക്കും. ദീപു ഒറ്റയ്ക്ക് ഇതേ ജോലി ചെയ്തു തീർക്കാൻ എത്ര ദിവസം എടുക്കും ?", options: ["120 ദിവസം", "136 ദിവസം", "126 ദിവസം", "130 ദിവസം"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സ്കൂളിലെ ആകെ കുട്ടികളിൽ 60% ആൺകുട്ടികളാണ്. പെൺകുട്ടികളുടെ ആകെ എണ്ണം 500 ആയാൽ, ആ സ്കൂളിൽ എത്ര ആൺകുട്ടികൾ ഉണ്ട് ?", options: ["750", "1250", "800", "850"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "14, 20, 26, .... എന്ന സമാന്തരശ്രേണിയുടെ 40-ാംപദം എന്ത് ?", options: ["246", "248", "308", "240"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രണ്ടു ഗോളങ്ങളുടെ ഉപരിതലപരപ്പളവുകളുടെ അംശബന്ധം 16 : 25 ആയാൽ അവയുടെ വ്യാപ്തങ്ങളുടെ അംശബന്ധം എത്ര ?", options: ["125 : 64", "8 : 25", "25 : 8", "64 : 125"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "'÷' നെ '+' എന്നും, '-' നെ '÷' എന്നും, '×' നെ '-' എന്നും, '+' നെ '×' എന്നും പ്രസ്താവിച്ചാൽ\n((54 × 6) - 12 × 4) / (8 + 16 × 4 + 32 ÷ 2) = ?", options: ["3", "4", "0", "1"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "12.15 ന് ഒരു ക്ലോക്കിലെ രണ്ടു സൂചികൾക്ക് ഇടയിലുള്ള കോണളവ് എത്ര ഡിഗ്രിയാണ് ?", options: ["82½°", "90°", "87½°", "80°"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "അഞ്ചു പേർ വഴിയിലൂടെ നടന്നു പോകുകയാണ്. P യുടെ മുന്നിലായി S ഉം, Q നു പിന്നിലായി T യും P യ്ക്കും Q നും മധ്യത്തിലായി R ഉം നടക്കുന്നു. എങ്കിൽ ഏറ്റവും മധ്യത്തായി നടക്കുന്നത് ആര് ?", options: ["P", "R", "Q", "S"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "RAILWAY എന്നതിനു 18191223125 എന്ന രഹസ്യ കോഡ് നൽകിയാൽ STATION എന്നതിന്റെ കോഡ് എത്രയാണ് ?", options: ["192020115914", "192012091541", "192012091145", "192012091514"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "BEDC : MPON :: GJIH : ?", options: ["RUTS", "RTSU", "RSTU", "STUR"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "You have got to arrive before ten, ______ ?", options: ["didn't you ?", "did you ?", "haven't you ?", "have you ?"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Let them build a hospital here (Change to passive voice).", options: ["Let them build hospital here", "Let a hospital be build here by them", "Let a hospital be built here by them", "Let them built a hospital here"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Which is the correct sentence ?", options: ["The children had better wear their coats", "You had better to consult a doctor", "The driver had better wore seat belt", "I had not better to be late"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "You ______ Wash those glasses. They are clean.", options: ["wont", "daren't", "can't", "needn't"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Which part of the sentence has an error ?", options: ["The Leader", "has took", "the responsibility", "No error"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "One word for 'The state of being unmarried'.", options: ["Mariology", "Celibacy", "Spinster", "Fiancée"], correctOptionIndex: 1 },
  // Q87 skipped (X in Final Key)
  { subjectCode: "general-english", questionMl: 'The idiom "Let the cat out of the bag" means', options: ["Do things carefully and regularly", "Get oneself into trouble", "To make something public", "Not restart a debate"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: 'The synonym of the word "Bait".', options: ["Allure", "Achieve", "Ardent", "Admit"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "An example of compound word.", options: ["Optimist", "Railroad", "Counselor", "General"], correctOptionIndex: 1 },
  // Q91–Q100 (page 79, Code A Final Key)
  { subjectCode: "regional-language", questionMl: "തെക്കൻ കാറ്റ് വീശുന്നു. ഇതിലെ തെക്കൻ എന്ന പദം ഏത് തദ്ധിതത്തിന് ഉദാഹരണമാണ് ?", options: ["തദ്വത്തദ്ധിതം", "നാമനിർമ്മയിതദ്ധിതം", "പൂരണിതദ്ധിതം", "തന്മാത്ര തദ്ധിതം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "തെറ്റായ വാക്യഭാഗം ഏത് ?", options: ["വിവാഹ ആഘോഷത്തിന്/", "സദ്യ തയ്യാറാക്കാൻ/", "ആയിരം തേങ്ങകൾ/", "ആവശ്യമാണ്."], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ഒറ്റപ്പദം എഴുതുക.\nപഠിക്കുവാൻ ആഗ്രഹമുള്ള ആൾ", options: ["ജിജ്ഞാസു", "പിപഠിഷു", "പിപാസു", "വിജ്ഞാനി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ആളി എന്ന വാക്കിന്റെ പര്യായമല്ലാത്ത പദം ഏത് ?", options: ["തോഴി", "ചേടി", "വണ്ട്", "സഖി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "മേയനാമത്തിന് ഉദാഹരണമായി പറയാവുന്ന രൂപം ഏത് ?", options: ["സാവിത്രി", "അവ", "പശു", "നിലാവ്"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ഉന്മീലനം എന്ന വാക്കിന്റെ വിപരീത പദമായി വരുന്ന പദം ഏത് ?", options: ["മിലനം", "അലീനം", "നിമീലനം", "ലീനം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ രൂപം ഏത് ?", options: ["ധാർഷ്ട്യക്കാരൻ", "ധാർഷ്ട്യംക്കാരൻ", "ദാർഷ്ട്യക്കാരൻ", "ധാർഷ്യക്കാരൻ"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ഇവിടം പിരിച്ചെഴുതുക.", options: ["ഇവ + ഇടം", "ഇവി + ഇടം", "ഈ + ഇടം", "ഇ + ഇടം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ഉത്സവം തുടങ്ങി; ഇനി ബഹളത്തിന്റെ പൊടി പൂരം ആയിരിക്കും. ഇത് ഏത് വാക്യ വിഭാഗത്തിൽ ഉൾപ്പെടുന്നു ?", options: ["മഹാവാക്യം", "ചൂർണ്ണിക വാക്യം", "സങ്കീർണ്ണ വാക്യം", "നിയോജക വാക്യം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "Wisdom and beauty are rarely united in the same person. ഇതിന് തുല്യമായ പ്രയോഗം ഏത് ?", options: ["പൊന്നിൻ കുടത്തിന് പൊട്ടു വേണ്ട", "അഴകുള്ള ചക്കയിൽ ചുളയില്ല", "വല്ലഭന് പുല്ലുമായുധം", "അല്പജ്ഞാനം ആപത്ത്"], correctOptionIndex: 1 },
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
      titleEn: "Kerala PSC Office Attendant / Lab Attender 2021 (127/2021-M) Final Key",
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
