import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC 2025 (023/2025/OL Official Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "LDC 2025 Clerk (023/2025/OL) — Official PYQ Mock Test (96 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 510–529).
// Post: Clerk - Various Dept (023/2025/OL, 11-03-2025).
// Inline Official Answer Key used directly from the /OL question sheet.
// 4 page-break-split questions (Q19, Q40, Q61, Q80) omitted to avoid any partial text.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ ഇന്ത്യൻ നാഷണൽ കോൺഗ്രസ്സിന്റെ 1929-ലെ ലാഹോർ സമ്മേളനവുമായി ബന്ധമില്ലാത്തത് ഏത്?\ni) കോൺഗ്രസ്സിന്റെ ലക്ഷ്യം പൂർണ്ണ സ്വരാജ് ആണെന്ന് പ്രഖ്യാപിച്ചു.\nii) ജവഹർലാൽ നെഹ്രു കോൺഗ്രസ് അധ്യക്ഷനായി.\niii) സിവിൽ നിയമ ലംഘന സമരം ആരംഭിക്കാൻ തീരുമാനിച്ചു.\niv) 1930 ആഗസ്റ്റ് 15ന് സ്വതന്ത്ര്യദിനമായി ആചരിക്കാൻ തീരുമാനിച്ചു.", options: ["i മാത്രം", "i ഉം ii ഉം", "iii ഉം iv ഉം", "iv മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മുഹമ്മദ് അബ്ദു റഹ്മാൻ സാഹിബിനെ കുറിച്ചുള്ള താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ ശരിയേത്?\ni) 1939 ൽ കെ. പി. സി. സി. പ്രസിഡണ്ടായിരുന്നു.\nii) 1930 ലെ ഉപ്പു സത്യാഗ്രഹത്തിൽ പങ്കെടുത്തതിന് കോഴിക്കോട് വെച്ച് അറസ്റ്റ് ചെയ്യപ്പെട്ടു.\niii) അൽ അമീൻ പത്രത്തിന്റെ സ്ഥാപകനായിരുന്നു.\niv) ഫോർവേഡ് ബ്ലോക്കിന്റെ കേരള ഘടകം പ്രസിഡണ്ടായിരുന്നു.", options: ["i ഉം ii ഉം", "ii ഉം iii ഉം", "ii ഉം iv ഉം", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തവയിൽ തെറ്റായ ജോടി ഏത്?\ni) ഫ്രഞ്ച് വിപ്ലവം - ബാസ്റ്റൈലിന്റെ പതനം\nii) റൂസോ - സാമൂഹ്യ കരാർ\niii) സൻയാറ്റ് സൻ - റഷ്യൻ വിപ്ലവം\niv) WTO-1995-ൽ സ്ഥാപിച്ചു", options: ["i മാത്രം", "iii മാത്രം", "iii ഉം iv ഉം", "ii ഉം iv ഉം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ രാജാറാം മോഹൻ റോയിയുമായി ബന്ധപ്പെട്ട ശരിയേത്?\ni) മിറത്-ഉൽ-അക്ബർ എന്ന വാരിക ആരംഭിച്ചു.\nii) ആത്മീയ സഭ സ്ഥാപിച്ചു.\niii) തുഹ്ഫതുൽ മുവഹിദീൻ എന്ന ഗ്രന്ഥം എഴുതി.\niv) സംബാദ് കൗമുദി എന്ന വാരിക തുടങ്ങി.", options: ["ii മാത്രം", "ii ഉം iv ഉം", "iv മാത്രം", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്ത ചരിത്ര സംഭവങ്ങൾ പരിശോധിച്ച് ശരിയായ കാലഗണനാ ക്രമം ഏതെന്ന് കണ്ടെത്തുക:\ni) ഗുരുവായൂർ സത്യാഗ്രഹം\nii) ക്ഷേത്ര പ്രവേശന വിളംബരം\niii) വൈക്കം സത്യാഗ്രഹം\niv) മഹാത്മാ ഗാന്ധിയുടെ ആദ്യ കേരള സന്ദർശനം", options: ["i, iii, iv, ii", "iv, iii, i, ii", "ii, iii, iv, i", "iii, iv, i, ii"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തവയിൽ നിന്ന് ശരിയായ ജോടി കണ്ടെത്തുക:\ni) നീലദർപ്പൺ - ദീനബന്ധുമിത്ര\nii) ഹിന്ദ് സ്വരാജ് - ബി. ആർ. അംബേദ്കർ\niii) ഇന്ത്യ സ്വാതന്ത്ര്യം നേടുന്നു - മൗലാന അബ്ദുൽ കലാം ആസാദ്\niv) തോട്ട്സ് ഓൺ പാക്കിസ്ഥാൻ - എം. എൻ. റോയി", options: ["i മാത്രം", "i ഉം iii ഉം", "ii ഉം iv ഉം", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗ്രാനൈറ്റ് ഏതു തരം ശിലകൾക്കുദാഹരണമാണ്?", options: ["കായാന്തരിക ശിലകൾ", "അവസാദ ശിലകൾ", "ആഗ്നേയ ശിലകൾ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ദ്രാവതി, ശബരി എന്നീ നദികൾ ഏത് ഉപദ്വീപീയ നദിയുടെ പോഷക നദികളാണ്?", options: ["മഹാനദി", "ഗോദാവരി", "കൃഷ്ണ", "താപ്തി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ കൊല്ലം മുതൽ കോട്ടപ്പുറം വരെയുള്ള പശ്ചിമ തീര കനാൽ ഏതു പേരിലറിയപ്പെടുന്നു?", options: ["ദേശീയ ജലപാത-1", "ദേശീയ ജലപാത-2", "ദേശീയ ജലപാത-3", "ദേശീയ ജലപാത-4"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നാഷണൽ റിമോട്ട് സെൻസിങ് സെന്ററിന്റെ (NRSC) ആസ്ഥാനം എവിടെയാണ്?", options: ["ഹൈദരാബാദ്", "ഡൽഹി", "മുംബൈ", "ബാംഗ്ലൂർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'ഡോക്ടർ' എന്നറിയപ്പെടുന്ന പ്രാദേശിക വാതം ഏത്?", options: ["ലൂ", "ഫൊൻ", "ഹർമാറ്റൻ", "ചിനൂക്ക്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭാവിയിലെ കാലാവസ്ഥ വ്യതിയാനത്തിന്റെ അളവ് കുറയ്ക്കുന്നതിനെ വിളിക്കുന്ന പേരെന്ത്?", options: ["ലഘൂകരണം", "ജിയോ എഞ്ചിനീയറിംഗ്", "പൊരുത്തപ്പെടുത്തൽ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ റിസർവ് ബാങ്കിന്റെ ഇപ്പോഴത്തെ (2025) ഗവർണർ ആരാണ്?", options: ["സഞ്ജയ് മൽഹോത്ര", "ശക്തികാന്ത ദാസ്", "ഊർജിത് പട്ടേൽ", "ദുവ്വുരി സുബ്ബറാവു"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെക്കൊടുത്തിട്ടുള്ളവയിൽ പ്രത്യക്ഷ നികുതിക്ക് ഉദാഹരണമാണ്:", options: ["എക്സൈസ് തീരുവ", "വില്പന നികുതി", "കസ്റ്റംസ് തീരുവ", "വരുമാന നികുതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "നബാർഡ് സ്ഥാപിതമായ വർഷം:", options: ["1980", "1981", "1982", "1992"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇപ്പോഴത്തെ (2025) ലോകബാങ്ക് പ്രസിഡണ്ട് ആരാണ്?", options: ["അൻഷുല കാന്ത്", "അജയ് ബംഗ", "ജോർജ് സുറോസ്", "പർഗ്ജിത് സിൻഹ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ആദ്യത്തെ ഔദ്യോഗിക സെൻസസ് നടന്ന വർഷം ഏത്?", options: ["1921", "1951", "1881", "1911"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സുവർണ്ണ വിപ്ലവം എന്തുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["ഹോർട്ടികൾച്ചർ", "സെറികൾച്ചർ", "പിസികൾച്ചർ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദിനേശ് ഗോസ്വാമി കമ്മിറ്റിയുടെ പരിഗണനാ വിഷയം:", options: ["ബാങ്കുകളുടെ ദേശസാൽക്കരണം", "വടക്ക് കിഴക്കൻ മേഖലയിലെ സംസ്ഥാന രൂപീകരണം", "തിരഞ്ഞെടുപ്പ് പരിഷ്കരണം", "കേന്ദ്രസംസ്ഥാന ബന്ധങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "1. സ്വകാര്യതയ്ക്കുള്ള അവകാശം ഭരണഘടനയുടെ അനുച്ഛേദം 21 ന്റെ ഭാഗമാണ്.\n2. ജീവനോപാധികൾ തേടാനുള്ള അവകാശം ഭരണഘടനയുടെ അനുച്ഛേദം 21 ന്റെ ഭാഗമാണ്.\nമുകളിൽ കൊടുത്ത പ്രസ്താവനകളിൽ ശരിയായതേത്?", options: ["1 ശരിയായത്", "2 ശരിയായത്", "1 തെറ്റ് 2 ശരി", "1 ഉം 2 ഉം ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയുടെ ആമുഖപ്രകാരം ഏറ്റവും ശരിയായ പ്രസ്താവന ഏത്?", options: ["ഇന്ത്യ ഒരു മതേതര റിപ്പബ്ലിക്കാണ്", "ഇന്ത്യ ഒരു പരമാധികാര സോഷ്യലിസ്റ്റ് മതേതര ജനാധിപത്യ റിപ്പബ്ലിക്കാണ്", "ഇന്ത്യ ഒരു പരമാധികാര റിപ്പബ്ലിക്കാണ്", "ഇന്ത്യ ഒരു ജനാധിപത്യ രാജ്യമാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണകക്ഷിയിലെ അംഗങ്ങൾ മാത്രം അധ്യക്ഷനാകുന്ന പാർലമെന്ററി കമ്മിറ്റി:", options: ["എസ്റ്റിമേറ്റ് കമ്മിറ്റി", "പബ്ലിക് അക്കൗണ്ട് കമ്മിറ്റി", "പബ്ലിക് അണ്ടർടേക്കിങ് കമ്മിറ്റി", "കമ്മിറ്റി ഓൺ ഡെലിഗേറ്റഡ് റജിസ്ട്രേഷൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സെൻട്രൽ വിസ്ത പദ്ധതി ബന്ധപ്പെട്ടിരിക്കുന്നത്:", options: ["ദേശീയപാത വികസനം", "പാർലമെന്റ് സമുച്ചയ നിർമ്മാണം", "കേന്ദ്രപദ്ധതികളുടെ പ്രചരണം", "കേന്ദ്രജീവനക്കാരുടെ പെൻഷൻ പദ്ധതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടന ദിനമായി ആചരിക്കുന്നത്:", options: ["നവംബർ 26", "ഒക്ടോബർ 26", "ജനുവരി 26", "ആഗസ്റ്റ് 26"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പഞ്ചായത്തിരാജ് സംവിധാനത്തിന് ഭരണഘടന പദവി നൽകിയ കമ്മിറ്റി:", options: ["ബൽവന്ത്റായ് മേത്ത കമ്മിറ്റി", "അശോക് മേത്ത കമ്മിറ്റി", "വി. എൻ. റാവു കമ്മിറ്റി", "തുംഗൻ കമ്മിറ്റി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "പെൺകുട്ടികൾക്ക് സ്വയം രക്ഷയ്ക്കായി ആയോധന കലകളിൽ പരിശീലനം നൽകി ആത്മവിശ്വാസം വളർത്തുന്നതിനായി വിദ്യാഭ്യാസ വകുപ്പ് നടപ്പിലാക്കുന്ന പദ്ധതി:", options: ["കരുത്ത്", "ആയോധനം", "ആശ്വാസം", "ശ്രദ്ധ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ സംസ്ഥാന പബ്ലിക് സർവീസ് കമ്മീഷനുമായി യോജിക്കുന്ന പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\ni) ഇന്ത്യൻ ഭരണഘടനയുടെ 315 വകുപ്പിലാണ് സംസ്ഥാന പബ്ലിക് സർവീസ് കമ്മീഷനെക്കുറിച്ച് പ്രതിപാദിക്കുന്നത്.\nii) സംസ്ഥാന പബ്ലിക് സർവീസ് കമ്മീഷൻ ചെയർമാനേയും മറ്റ് അംഗങ്ങളേയും നിയമിക്കുന്നത് ഗവർണർ ആണ്.\niii) സംസ്ഥാന പബ്ലിക് സർവീസ് കമ്മീഷൻ ചെയർമാന്റെ കാലാവധി 5 വർഷമാണ്.", options: ["i മാത്രം", "i, ii മാത്രം", "i, iii മാത്രം", "ii, iii മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന തണ്ണീർത്തട അതോറിറ്റിയുടെ ചെയർമാൻ ആരാണ്?", options: ["പരിസ്ഥിതി വകുപ്പ് മന്ത്രി", "ചീഫ് സെക്രട്ടറി", "കാലാവസ്ഥാ വ്യതിയാന വകുപ്പ് ഡയറക്ടർ", "കൃഷി വകുപ്പ് മന്ത്രി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2024-ൽ പാരീസ് ഒളിമ്പിക്സിൽ ഹോക്കിയിൽ വെങ്കല മെഡൽ നേടിയ മലയാളി താരം ആരാണ്?", options: ["മാനുവൽ ഫെഡറിക്", "ധനരാജ് പിള്ള", "പി. ആർ. ശ്രീജേഷ്", "പ്രേംകുമാർ പി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മഹാത്മാ ഗാന്ധി ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതി പ്രകാരം ഗ്രാമപഞ്ചായത്തിൽ തൊഴിലിന് അപേക്ഷ നൽകിയാൽ എത്ര ദിവസത്തിനുള്ളിൽ തൊഴിൽ നൽകാനുള്ള ബാധ്യതയുണ്ട്?", options: ["30 ദിവസം", "10 ദിവസം", "15 ദിവസം", "45 ദിവസം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2024-ൽ പ്രഖ്യാപിച്ച 54-ാമത് കേരള സംസ്ഥാന ചലച്ചിത്ര അവാർഡുകളിൽ മികച്ച നടനായി തിരഞ്ഞെടുക്കപ്പെട്ടത് ആരാണ്?", options: ["മമ്മൂട്ടി", "പൃഥ്വിരാജ്", "ജോജു ജോർജ്", "കെ. ആർ. ഗോകുൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ കേരള സംസ്ഥാന വിവരാവകാശ കമ്മീഷനുമായി ബന്ധപ്പെട്ട് യോജിക്കുന്ന പ്രസ്താവന/പ്രസ്താവനകൾ ഏത്?\ni) 2005 ലെ വിവരാവകാശ നിയമമനുസരിച്ച് രൂപീകരിച്ച സ്വയം ഭരണാധികാര സ്ഥാപനമാണ്.\nii) സംസ്ഥാന മുഖ്യ വിവരാവകാശ കമ്മീഷണറെ നിയമിക്കുന്നത് ഗവർണർ ആണ്.\niii) കാലാവധി മൂന്നുവർഷമോ, അല്ലെങ്കിൽ 65 വയസ്സ് തികയുന്നതു വരെയോ ഏതാണോ നേരത്തെ ഉള്ളത് അതായിരിക്കും.", options: ["i മാത്രം", "i, ii മാത്രം", "ii, iii മാത്രം", "ഇവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മലമ്പനിയുടെ രോഗകാരിയായ പ്ലാസ്മോഡിയം താഴെ പറയുന്നവയിൽ ഏത് വിഭാഗത്തിൽ പെടുന്നു?", options: ["അമീബോയിഡ് പ്രോട്ടോസോവ", "സീലിയേറ്റ് പ്രോട്ടോസോവ", "ഫ്ലജെല്ലേറ്റ് പ്രോട്ടോസോവ", "സ്പോറോസോവ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "രക്തം കട്ടപിടിക്കാൻ സഹായിക്കുന്ന പ്രോട്ടീനുകളുടെ ഉത്പാദനം തകരാറിലാകുന്ന ജനിതക രോഗം ഏത്?", options: ["ഹീമോഫീലിയ", "സിക്കിൾ സെൽ അനീമിയ", "ഫെനൈൽ കെറ്റോണൂറിയ", "ഡൗൺ സിൻഡ്രോം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "തലച്ചോറിൽ ഡോപാമിൻ എന്ന നാഡീയ പ്രേഷകത്തിന്റെ ഉത്പാദനം കുറയുകയും മസ്തിഷ്കത്തിലെ പ്രത്യേക ഗാംഗ്ലിയോണുകൾ നശിക്കുകയും ചെയ്യുന്ന രോഗം ഏത്?", options: ["അൽഷിമേഴ്സ് രോഗം", "പാർക്കിൻസൺസ് രോഗം", "അപസ്മാരം", "സ്കിസോഫ്രീനിയ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അമിനോ ആസിഡുകളിൽ നിന്ന് ഗ്ലൂക്കോസ് നിർമ്മിക്കുന്നതിന് സഹായിക്കുന്ന ഹോർമോൺ ഏത്?", options: ["ഗ്ലൂക്കഗോൺ", "ഇൻസുലിൻ", "മെലാടോണിൻ", "വാസോപ്രസിൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സൊമാറ്റോട്രോപിന്റെ അമിത ഉത്പാദനം മൂലം വളർച്ചാഘട്ടത്തിനു ശേഷം മുഖം, താടിയെല്ല്, വിരലുകൾ എന്നിവിടങ്ങളിലെ അസ്ഥികൾ വളരുന്ന അവസ്ഥയെ പറയുന്ന പേരെന്ത്?", options: ["ഭീമാകാരത്വം", "വാമനത്വം", "അക്രോമെഗാലി", "ക്രെറ്റിനിസം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോക പ്രമേഹദിനമായി ആചരിക്കുന്നത് എപ്പോൾ?", options: ["നവംബർ 14", "നവംബർ 22", "നവംബർ 5", "നവംബർ 8"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സൈലന്റ് സ്പ്രിങ് (Silent Spring) എന്ന പ്രസിദ്ധ പുസ്തകം രചിച്ചത് ആര്?", options: ["ബാർബറ കിംഗസോൾവർ", "ആരതി കുമാർ റാവു", "അമിതവ് ഘോഷ്", "റേച്ചൽ കാഴ്സൺ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചലിച്ചുകൊണ്ടിരിക്കുന്ന ദ്രാവക പടലങ്ങൾക്കിടയിൽ അവയുടെ ആപേക്ഷിക ചലനത്തെ തടസ്സപ്പെടുത്തുന്ന ഘർഷണബലമാണ്:", options: ["വിസ്കസ് ബലം", "പ്ലവക്ഷമ ബലം", "അഡ്ഹിഷൻ ബലം", "കോഹീഷൻ ബലം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വാഹനങ്ങളിൽ റിയർവ്യൂ മിറർ ആയി ഉപയോഗിക്കുന്ന ദർപ്പണം ഏതാണ്?", options: ["സമതല ദർപ്പണം", "കോൺകേവ് ദർപ്പണം", "കോൺവെക്സ് ലെൻസ്", "കോൺവെക്സ് ദർപ്പണം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിട്ടുള്ളവയിൽ സ്ഥിതികോർജ്ജവുമായി ബന്ധപ്പെട്ടിട്ടുള്ള സന്ദർഭങ്ങൾ തെരഞ്ഞെടുക്കുക:\ni) അമർത്തിയ സ്പ്രിങ്\nii) ഓടിക്കൊണ്ടിരിക്കുന്ന വാഹനം\niii) ഡാമിൽ സംഭരിച്ചിട്ടുള്ള ജലം", options: ["i and ii", "i and iii", "എല്ലാം", "ii and iii"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ISRO നിർമ്മിക്കുന്ന, ബഹിരാകാശത്തേക്ക് പോയി വരാൻ ഉപയോഗിക്കാവുന്ന (RLV-Reusable Launch Vehicle) വാഹനത്തിന് നൽകിയിരിക്കുന്ന പേര്:", options: ["ചന്ദ്രയാൻ", "പുഷ്പക്", "ഗഗൻയാൻ", "PSLV"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇതിൽ ഏതാണ് ISRO യുടെ ആദ്യ സൗര ദൗത്യം?", options: ["ചന്ദ്രയാൻ-1", "ചന്ദ്രയാൻ-2", "ആദിത്യ L1", "ആദിത്യ L2"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആവർത്തനപ്പട്ടികയിൽ ഗ്രൂപ്പിൽ മുകളിലേക്ക് പോകുംതോറും ലോഹഗുണം:", options: ["കൂടുന്നു", "അതേപടി തുടരുന്നു", "കുറയുന്നു", "ആദ്യം കൂടുകയും പിന്നീട് കുറയുകയും ചെയ്യുന്നു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അമോണിയം സൾഫേറ്റ്:", options: ["ബേസിക് ലവണം", "അസിഡിക് ലവണം", "ന്യൂട്രൽ ലവണം", "സങ്കീർണ്ണ ലവണം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നാഡീ വ്യവസ്ഥയ്ക്ക് ഉത്തേജനം നൽകുന്ന ഏത് ആൽക്കലോയ്ഡ് ആണ് ചായയിലും കാപ്പിയിലും അടങ്ങിയിരിക്കുന്നത്?", options: ["നിക്കോട്ടിൻ", "ക്വിനിൻ", "മോർഫിൻ", "കഫീൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപറയുന്നവയിൽ ഏതാണ് രാസമാറ്റത്തെ പ്രതിനിധീകരിക്കാത്തത്?", options: ["ഇലകൾ കത്തിക്കുന്നത്", "മുന്തിരിയുടെ അഴുകൽ", "പുതുതായി മുറിച്ച വാഴപ്പഴം തവിട്ട് നിറമാകുന്നത്", "ജലം ഐസ് ആകുന്ന പ്രക്രിയ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വായു കുമിളകൾ താഴെ നിന്ന് ജലത്തിന്റെ ഉപരിതലത്തിലേക്ക് നീങ്ങുമ്പോൾ വികസിക്കുന്നു. ഇത് എന്തിന്റെ ഉദാഹരണമാണ്?", options: ["ബോയിൽ നിയമം", "ചാൾസ് നിയമം", "അവോഗാഡ്രോ നിയമം", "ഗ്രഹാം നിയമം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: 'ചുവടെ നൽകിയിരിക്കുന്നവയിൽ ഏതു നോവലിലാണ് "അള്ളാപ്പിച്ച മൊല്ലാക്ക" എന്ന കഥാപാത്രമുള്ളത്?', options: ["സ്മാരക ശിലകൾ", "ദൈവത്തിന്റെ കണ്ണ്", "അറബിപ്പൊന്ന്", "ഖസാക്കിന്റെ ഇതിഹാസം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മാധവ് ഗാഡ്ഗില്ലിന്റെ 'പശ്ചിമഘട്ടം ഒരു പ്രണയകഥ' എന്ന കൃതിക്ക് അവതാരിക എഴുതിയതാരാണ്?", options: ["അംബികാസുതൻ മാങ്ങാട്", "ഡോ. വന്ദന ശിവ", "ഡോ. എം. എസ്. സ്വാമിനാഥൻ", "ശ്രീധർ രാധാകൃഷ്ണൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ആദ്യമായി ഐ. എസ്. ഒ. സർട്ടിഫിക്കേഷൻ ലഭിച്ച റെയിൽവേസ്റ്റേഷൻ ഏതാണ്?", options: ["തിരുവനന്തപുരം സെൻട്രൽ", "കാഞ്ഞങ്ങാട്", "കൊല്ലം", "എറണാകുളം സൗത്ത്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023 ലെ പുരുഷവിഭാഗം ഏഷ്യൻ ചാമ്പ്യൻസ് ട്രോഫി ഹോക്കി ടൂർണമെന്റിൽ മൂന്നാം സ്ഥാനത്തു വന്ന രാജ്യം:", options: ["മലേഷ്യ", "പാകിസ്ഥാൻ", "ദക്ഷിണ കൊറിയ", "ജപ്പാൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "തിരുവനന്തപുരത്തു നിന്നു പ്രസിദ്ധീകൃതമായ ആദ്യ പത്രം ഏതാണ്?", options: ["കേരള ചന്ദ്രിക", "കേരള കൗമുദി", "കേരള പത്രിക", "കേരള ദർപ്പണം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന കായികദിനം എന്നാണ്?", options: ["ഒക്ടോബർ 7", "ഒക്ടോബർ 11", "ഒക്ടോബർ 13", "ഒക്ടോബർ 12"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംഗീത നാടക അക്കാദമിയുടെ ഇപ്പോഴത്തെ (2025) ചെയർമാൻ ആരാണ്?", options: ["അടൂർ ഗോപാലകൃഷ്ണൻ", "മട്ടന്നൂർ ശങ്കരൻ കുട്ടി", "കലാമണ്ഡലം ഉണ്ണികൃഷ്ണൻ", "കരിവെള്ളൂർ മുരളി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കമ്പ്യൂട്ടർ ഉപയോക്താവും കമ്പ്യൂട്ടർ ഹാർഡ്‌വെയറും തമ്മിലുള്ള ഒരു ഇന്റർഫേസായി പ്രവർത്തിക്കുന്ന സോഫ്റ്റ്‌വെയർ ഏതാണ്?", options: ["ലാംഗ്വേജ് പ്രോസസർ", "ഓപ്പറേറ്റിംഗ് സിസ്റ്റം", "ആപ്ലിക്കേഷൻ സോഫ്റ്റ്‌വെയർ", "യൂട്ടിലിറ്റി സോഫ്റ്റ്‌വെയർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വ്യത്യസ്ത പ്രോട്ടോക്കോളുകൾ പിന്തുടരുന്ന രണ്ട് നെറ്റ്‌വർക്കുകളെ തമ്മിൽ ബന്ധിപ്പിക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണത്തിന്റെ പേര് എഴുതുക:", options: ["റൂട്ടർ", "ഹബ്", "സ്വിച്ച്", "ഗേറ്റ് വേ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാർ എല്ലാ വകുപ്പുകളുടെയും ഓൺലൈൻ സേവനങ്ങൾ ഉൾപ്പെടുത്തിക്കൊണ്ട് രൂപം നൽകിയിട്ടുള്ള കേന്ദ്രീകൃത പോർട്ടലിന്റെ പേര്:", options: ["ഇ-ഡിസ്ട്രിക്ട്", "ഇ-സേവനം", "അക്ഷയ", "ഫ്രണ്ട്സ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "IT Act, 2000 ത്തിലെ സെക്ഷൻ 66F എന്തിനെക്കുറിച്ചാണ് പ്രതിപാദിക്കുന്നത്?", options: ["സൈബർ ഭീകരത", "പകർപ്പവകാശ ലംഘനം", "കമ്പ്യൂട്ടർ ഉറവിടങ്ങൾ ഉപയോഗിച്ചുള്ള തട്ടിപ്പ്", "സൈബർ ഹറാസ്മെന്റ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ വിവരാവകാശ നിയമപ്രകാരം ഒരു വ്യക്തിയുടെ ജീവനെയോ സ്വാതന്ത്ര്യത്തെയോ സംബന്ധിച്ചുള്ള വിവരത്തിനുള്ള മറുപടി നൽകേണ്ട സമയ പരിധി എത്രയാണ്?", options: ["അപേക്ഷ ലഭിച്ച് നാല്പത്തിയെട്ട് മണിക്കൂറിനുള്ളിൽ", "ഒരു മാസത്തിനുള്ളിൽ", "ഒരാഴ്ചയ്ക്കുള്ളിൽ", "ഇരുപത്തിനാല് മണിക്കൂറിനുള്ളിൽ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കൺസ്യൂമർ പ്രൊട്ടക്ഷൻ നിയമപ്രകാരം വിശദമായ പരിശോധനയോ ടെസ്റ്റുകളോ ആവശ്യമായ പരാതി തീർപ്പാക്കേണ്ട സമയ പരിധി എത്ര?", options: ["12 മാസം", "6 മാസം", "5 മാസം", "3 മാസം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവ ഏത് നിയമങ്ങളുടെ വകുപ്പുകളിൽ പെട്ടതാണ്?\ni) പങ്കാളിയുടെ വീട്ടിൽ നിന്നും ഇറക്കിവിടൽ ഭീഷണി നേരിടുന്ന ഇന്ത്യയിലെ സ്ത്രീകൾക്ക് ലഭിക്കുന്ന പരിരക്ഷ.\nii) ജോലി സ്ഥലത്തോ വിദ്യാലയത്തിലോ ചെന്ന് പീഡനം ആവർത്തിക്കുന്നത് വിലക്കാം.\niii) ഗാർഹികാതിക്രമങ്ങൾക്കിരയാകുന്നവരെ സഹായിക്കുന്നവരെ പീഡിപ്പിക്കുന്നത് വിലക്കാം.\niv) പങ്കു പാർത്ത വീട്ടിൽ നിന്നും ഒഴിപ്പിക്കുന്നത് വിലക്കി മജിസ്ട്രേറ്റിന് ഉത്തരവിടാം.", options: ["i ഉം ii ഉം സൈബർ നിയമം", "iii ഉം iv ഉം മനുഷ്യാവകാശ നിയമം", "i ഉം ii ഉം iii ഉം iv ഉം ഇന്ത്യൻ ശിക്ഷാ നിയമം", "i ഉം ii ഉം iii ഉം iv ഉം ഗാർഹികാതിക്രമങ്ങളിൽ നിന്നും സ്ത്രീകളെ സംരക്ഷിക്കുന്ന നിയമം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയല്ലാത്ത പ്രസ്താവന ഏത്?", options: ["പോക്സോ കേസ് രജിസ്റ്റർ ചെയ്യപ്പെട്ടാൽ സ്പെഷ്യൽ കോടതികളിൽ വെച്ചാണ് വിചാരണ നടത്തേണ്ടത്", "കുട്ടികളുടെ പോണോഗ്രാഫിക് ദൃശ്യങ്ങൾ കാണുന്നത് കുറ്റകരമാണ്", "കുട്ടിയുടെ തെളിവ് റെക്കോർഡ് ചെയ്യുന്ന സ്പെഷ്യൽ കോടതി 45 ദിവസത്തിനുള്ളിൽ കുട്ടിയുടെ തെളിവ് രേഖപ്പെടുത്തേണ്ടതാണ്.", "കുട്ടികൾക്കെതിരായ അതിക്രമങ്ങൾ അവരുടെ സംരക്ഷണ ചുമതലയുള്ളവരിൽ നിന്നായാൽ ശിക്ഷയുടെ കാഠിന്യം കൂടും"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവ ഏതു നിയമത്തിന്റെ പ്രധാന സവിശേഷതകളാണ്?\ni) പട്ടികജാതി-പട്ടിക വർഗ്ഗ വിഭാഗങ്ങൾക്കെതിരായ അതിക്രമങ്ങൾ തടയുന്ന നിയമം.\nii) പ്രതികൾക്ക് മുൻകൂർ ജാമ്യത്തിന് വ്യവസ്ഥയില്ല.\niii) മുതിർന്ന പോലീസ് ഉദ്യോഗസ്ഥരിൽ നിന്ന് മുൻകൂർ അനുമതി വാങ്ങാതെ അറസ്റ്റ് ചെയ്യാം.", options: ["2018-ലെ പട്ടികജാതി-പട്ടിക വർഗ്ഗ (അതിക്രമങ്ങൾ തടയൽ) ഭേദഗതി നിയമം", "1989-ലെ പട്ടികജാതി-പട്ടിക വർഗ്ഗ (അതിക്രമങ്ങൾ തടയൽ) നിയമം", "1860-ലെ ഇന്ത്യൻ ശിക്ഷാ നിയമം", "1955-ലെ പൗരാവകാശ സംരക്ഷണ നിയമം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒപ്റ്റിക്കൽ ക്യാരക്ടർ റെക്കഗ്നിഷൻ (OCR) എന്നത് ഏത് പ്രസ്താവനയാണ് ശരിയായി വിശദീകരിക്കുന്നത്?\ni) കമ്പ്യൂട്ടറുമായി ബന്ധപ്പെട്ട മോഷണം, വ്യാജരേഖ ചമയ്ക്കൽ.\nii) യന്ത്രങ്ങളുടെ ബുദ്ധിയെയും കമ്പ്യൂട്ടർ ശാസ്ത്ര ശാഖയെയും കുറിക്കുന്നു.\niii) സമ്മതമില്ലാതെ കമ്പ്യൂട്ടർ സിസ്റ്റങ്ങളിൽ അതിക്രമിച്ചു കയറി വിവരങ്ങൾ കൈക്കലാക്കൽ.\niv) സ്കാൻ ചെയ്ത ഡോക്യുമെന്റുകളിൽ നിന്ന് അക്ഷരങ്ങൾ മെഷീൻ എൻകോഡഡ് ടെക്സ്റ്റിലേക്ക് മാറ്റുന്ന സങ്കേതം.", options: ["i ഉം ii ഉം ശരിയാണ്", "i ഉം iii ഉം ശരിയാണ്", "iii ശരിയാണ്", "iv ആണ് ശരിയുത്തരം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോകസഭയെ സംബന്ധിച്ച പ്രസ്താവനകളിൽ ശരിയായ ഉത്തരം എഴുതുക:\ni) ജനസംഖ്യാടിസ്ഥാനത്തിലാണ് സീറ്റുകൾ; അഞ്ചു വർഷമാണ് കാലാവധി.\nii) 25 വയസ്സ് കഴിഞ്ഞ ഏതൊരു ഇന്ത്യൻ പൗരനും മത്സരിക്കാം.\niii) ആകെ അംഗസംഖ്യ 540 ആണ്; 5 പേരെ രാഷ്ട്രപതി നാമനിർദ്ദേശം ചെയ്യുന്നു.\niv) 18 വയസ്സ് തികഞ്ഞവർക്ക് വോട്ട് ചെയ്യാൻ അവകാശമുണ്ട്.", options: ["ഒന്നും രണ്ടും ശരിയാണ്", "രണ്ടും നാലും ശരിയാണ്", "മൂന്നാമത്തേത് ശരിയല്ല", "ഒന്നും നാലും ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ 3000 രൂപ 12% പലിശ നിരക്കിൽ ഒരു ബാങ്കിൽ നിക്ഷേപിക്കുന്നു. എങ്കിൽ 2 വർഷം കഴിഞ്ഞ് അയാൾക്ക് കിട്ടുന്ന തുക എത്ര?", options: ["3,360", "720", "3,800", "3,720"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രണ്ട് അർദ്ധഗോളങ്ങളുടെ ആരങ്ങൾ തമ്മിലുള്ള അനുപാതം 1 : 2 ആണെങ്കിൽ അവയുടെ ഉപരിതല വിസ്തീർണ്ണങ്ങൾ തമ്മിലുള്ള അനുപാതം എത്ര?", options: ["2:4", "1:4", "2:6", "1:8"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "SSLC പരീക്ഷയിൽ 11 കുട്ടികളുടെ മാർക്കുകൾ 38, 30, 25, 20, 24, 33, 27, 36, 32, 28, 24 ആയാൽ മാർക്കുകളുടെ മീഡിയൻ എത്ര?", options: ["27", "30", "28", "24"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിൽ സമയം 8.20 pm കാണിക്കുമ്പോൾ മിനിറ്റ് സൂചിയും മണിക്കൂർ സൂചിയും തമ്മിലുള്ള കോണളവ് എത്ര?", options: ["150°", "130°", "100°", "120°"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "12 + (17 − 12) × 3 + 72 ÷ 8 = ?", options: ["52", "60", "36", "40"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു കോഡ് ഭാഷയിൽ WHITE എന്ന വാക്ക് ZKLWH എന്നാണ് സൂചിപ്പിക്കുന്നതെങ്കിൽ BLACK എന്ന വാക്കിനെ സൂചിപ്പിക്കുന്നത് എങ്ങനെയാണ്?", options: ["FPEGO", "DNCEM", "HJMNP", "EODFN"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക: 59, 73, 87, 47", options: ["87", "59", "47", "73"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രാമു തന്റെ ഓഫീസിൽ നിന്ന് കിഴക്കോട്ട് 40m നടക്കുന്നു. അവിടെ നിന്ന് വലത്തോട്ട് 8m നടന്നു. ശേഷം വലത്തോട്ട് തിരിഞ്ഞ് 25m നടന്നു. എങ്കിൽ രാമു തന്റെ ഓഫീസിൽ നിന്ന് എത്ര മീറ്റർ അകലെയാണ്?", options: ["8m", "15m", "17m", "40m"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്യൂവിൽ ദീപ പിന്നിൽ നിന്ന് ഒൻപതാമതും മുന്നിൽ നിന്ന് ഏഴാമതും ആണെങ്കിൽ എത്ര പേർ ക്യൂവിലുണ്ട്?", options: ["15", "18", "16", "12"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Fill in the blank using the appropriate form of the verb: Usually they play cricket but now they ______ football.", options: ["were playing", "have been playing", "play", "are playing"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Select the appropriate question tag: They rarely visit us, ______?", options: ["do they?", "don't they?", "did they?", "didn't they?"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Select the suitable phrasal verb: The proposal was ______ due to lack of funds.", options: ["turned on", "turned down", "turned up", "turned away"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "'I think the manager is dragging his feet in this case'. This sentence can be interpreted as:", options: ["The manager is trying to find fault with someone in this case.", "The manager is trying to find a solution in this case.", "The manager is acting slowly in this case because he does not want to do it.", "The manager is unnecessarily involving himself in this case."], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Complete the sentence using the correct option: If I had a car, I ______.", options: ["will drop you at the bus stop", "would drop you at the bus stop", "would have dropped you at the bus stop", "could have dropped you at the bus stop"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Which among the following is a synonym of the word 'disposition'?", options: ["Status", "Position", "Disagreement", "Character"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Change into comparative degree: Rajiv is the tallest boy in the class.", options: ["Rajiv is taller than all the other boys in the class.", "Rajiv is taller than many boys in the class.", "Rajiv is taller than no other boy in the class.", "Rajiv is taller than most of the boys in the class."], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "A group of soldiers is called ______.", options: ["Troupe", "Herd", "Troop", "Flock"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Pick out the correctly spelt word from the following:", options: ["Silhoute", "Silhouette", "Silhoutte", "Sillhoute"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: 'Change into indirect speech: Rita asked Ramesh, "Do you know the answer?"', options: ["Rita asked Ramesh did he know the answer", "Rita asked Ramesh does he know the answer", "Rita asked Ramesh if he knows the answer", "Rita asked Ramesh whether he knew the answer"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "വിപരീതപദം എഴുതുക — ശുദ്ധം:", options: ["വിശുദ്ധം", "അശുദ്ധം", "നിർമ്മലം", "പരിശുദ്ധം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "കൂടിച്ചേരാനുള്ള സ്ഥലം എന്ന് അർത്ഥം വരുന്ന വാക്ക്:", options: ["ഉദ്ഘാടന വേദി", "അനുസ്മരണ വേദി", "സംഗമ വേദി", "സമാപന വേദി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ചേർത്തെഴുതുക — സത് + ഭാവം:", options: ["സന്തഭാവം", "സദ്ഭാവം", "സത്താഭം", "സഭാവം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ ജോഡി ഏത്:", options: ["തോഴി - ആളി, സഖി", "മാവ് - ആമ്രം, കേള", "യുദ്ധം - രണം, ആരണ്യകം", "മേദിനി - ധരണി, മേനി"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "എതിർലിംഗം എഴുതുക — ലേഖകൻ:", options: ["ലേഖിണി", "ലേഖിക", "ലേഖക", "ലേഖിഗ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ഒറ്റപ്പദം എഴുതുക — ക്ഷമിക്കാൻ പറ്റാത്തത്:", options: ["ക്ഷമ്യം", "അക്ഷവ്യം", "അക്ഷന്തവ്യം", "വിഷമ്യം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "പിരിച്ചെഴുതുക — മരങ്ങൾ:", options: ["മര + ങ്ങൾ", "മരം + ങ്ങൾ", "മര + കൾ", "മരം + കൾ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം എഴുതുക:", options: ["അതിതി", "അഥിതി", "അദിതി", "അതിഥി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "വിത്തുഗുണം പത്തുഗുണം എന്ന ചൊല്ലിന് യോജിക്കുന്നതെന്ത്:", options: ["വിത്തിന് പത്ത് ഗുണമുണ്ട്", "പത്തുഗുണങ്ങൾ വിത്തിനുണ്ട്", "പൈതൃകത്തിന്റെ ഗുണം മക്കളിൽ ഉണ്ടാകാം", "വിത്തിന്റെ ഗുണം വിളവിൽ ഉണ്ടാവുകയില്ല"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: '"Too many cooks spoil the broth" എന്നതിന് സമാനമായ പഴഞ്ചൊല്ല് ഏത്:', options: ["കാക്കകളിച്ചാൻ കൊക്കാകില്ല", "ആളു കൂടിയാൽ പാമ്പ് ചാകില്ല", "ആവശ്യമാണ് സൃഷ്ടിയുടെ മാതാവ്", "ചങ്ങാതി നന്നെങ്കിൽ കണ്ണാടി വേണ്ട"], correctOptionIndex: 1 },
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
      explanationMl: `Official Final Answer Key (/OL): Option ${String.fromCharCode(65 + item.correctOptionIndex)}`,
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
      titleEn: "Kerala PSC Clerk (023/2025/OL, 11-Mar-2025) Official Key",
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
