import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2023 (228/2023-M Final Key)";
const EXAM_YEAR = 2023;
const MOCK_TEST_TITLE =
  "10th Level Mains 2023 (228/2023-M) — Official PYQ Mock Test (96 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 236–254, Code A).
// Post: Office Attender Gr.II / Lab Asst. / L D Clerk / Clay Worker (18/11/2023).
// Official Final Answer Key (page 254, Code A). Duration: 90 min.
// 4 officially deleted questions ('X' in Final Key Code A) excluded: Q58, Q73, Q77, Q80.
const QUESTIONS = [
  // Q1–Q23 (pages 236–239)
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ ബന്ധം ഏതാണ്?\n(i) ചമ്പാരൻ സത്യാഗ്രഹം – ബീഹാർ\n(ii) ഖേഡ സത്യാഗ്രഹം – മഹാരാഷ്ട്ര\n(iii) അഹമ്മദാബാദ് മിൽ സമരം – ഗുജറാത്ത്", options: ["എല്ലാം ശരിയാണ്", "(i) & (ii)", "(i) & (iii)", "(ii) & (iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ മാർത്താണ്ഡവർമ്മയുമായി ബന്ധപ്പെട്ട് തെറ്റായത് ഏത്?\n(i) തൃശ്ശൂർ പൂരം ആരംഭിച്ചത് മാർത്താണ്ഡവർമ്മയാണ്\n(ii) 1750-ൽ മാർത്താണ്ഡവർമ്മ തൃപ്പടിദാനം നടത്തി\n(iii) 1741 ൽ മാർത്താണ്ഡവർമ്മയുടെ സൈന്യം ഡച്ചുകാരെ കുളച്ചൽ യുദ്ധത്തിൽ പരാജയപ്പെടുത്തി", options: ["(i) മാത്രം", "എല്ലാം ശരിയാണ്", "എല്ലാം തെറ്റാണ്", "(iii) മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ നൽകിയിട്ടുള്ളതിൽ ഇഎംഎസ് നമ്പൂതിരിപ്പാടിന്റെ കൃതി ഏതാണ്?", options: ["കണ്ണീരും കിനാവും", "ആദിഭാഷ", "മലബാർ മാനുവൽ", "ഒന്നേകാൽ കോടി മലയാളികൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ സമരകാലത്തെ ഇന്ത്യൻ പത്രങ്ങളും അവയുടെ സ്ഥാപക നേതാക്കളുമാണ് താഴെ കൊടുത്തിരിക്കുന്നത്. ശരിയായ ബന്ധം ഏതാണ്?\n(i) കേസരി – ബാലഗംഗാധര തിലകൻ\n(ii) യങ്ങ് ഇന്ത്യ – ആനി ബസന്റ്\n(iii) വോയ്സ് ഓഫ് ഇന്ത്യ– ദാദാഭായ് നവറോജി", options: ["എല്ലാം ശരി", "(i) & (iii)", "(ii) & (iii)", "(i) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന ഉദ്ധരണികളിൽ തെറ്റായതേതാണ്?\n(i) 'എനിക്ക് ശേഷം പ്രളയം' – ലൂയി പതിനഞ്ചാമൻ\n(ii) 'ഞാനാണ് രാഷ്ട്രം' – ലൂയി പതിനാലാമൻ\n(iii) 'സ്വതന്ത്രനായി ജനിക്കുന്ന മനുഷ്യൻ എവിടെയും ചങ്ങലയിലാണ്' – വോൾട്ടയർ", options: ["(iii) മാത്രം", "(i) & (ii)", "(ii) & (iii)", "(i) & (iii)"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023 ഏഷ്യൻ ഗെയിംസ് നടക്കുന്നത് ഏത് രാജ്യത്ത് വച്ചാണ്?", options: ["ഇന്ത്യ", "ഉത്തരകൊറിയ", "ചൈന", "ജപ്പാൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചവറ കരിമണൽ നിക്ഷേപത്തിൽ ഏറ്റവും കൂടുതൽ കാണപ്പെടുന്ന ധാതു ഏത്?", options: ["അലുമിനിയം", "ഇൽമനൈറ്റ്", "യുറേനിയം", "ഇരുമ്പ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പത്മനാഭസ്വാമി ക്ഷേത്രത്തിലെ ഗോപുര വാതിലുകളിലൂടെ സൂര്യനെ ദർശിക്കാൻ (വിഷുവം) സാധിക്കുന്നത് ഏതു മാസത്തിലാണ്?", options: ["സെപ്തംബർ", "ജനുവരി", "ഏപ്രിൽ", "ഡിസംബർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് സംസ്ഥാനത്തിന്റെ ദേശീയ പുഷ്പമാണ് 'ബ്രഹ്മകമലം'?", options: ["രാജസ്ഥാൻ", "മണിപ്പൂർ", "മഹാരാഷ്ട്ര", "ഉത്തരാഖണ്ഡ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "'സുവർണ്ണ ചതുഷ്കോണം' എന്നത് ഒരു ———— ആണ്.", options: ["ആകാശപാത", "ജലപാത", "ഹൈവേ", "റെയിൽപാത"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സതീഷ് ധവാൻ സ്പേസ് സെന്റർ സ്ഥിതി ചെയ്യുന്നത് ഏതു സംസ്ഥാനത്തിലാണ്?", options: ["കേരളം", "തമിഴ്നാട്", "ആന്ധ്രപ്രദേശ്", "മധ്യപ്രദേശ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ആദിത്യ-L₁ ദൗത്യത്തിനു ഉപയോഗിച്ച റോക്കറ്റ് ഏത്?", options: ["PSLV", "GSLV", "BSLV", "ESLV"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സാമ്പത്തിക ആസൂത്രണത്തെ സംബന്ധിച്ച് താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏതെല്ലാം?\n(i) ആസൂത്രണ കമ്മീഷൻ 1950 സ്ഥാപിച്ചു\n(ii) 1951ൽ ഒന്നാം പഞ്ചവത്സര പദ്ധതി ആരംഭിച്ചു\n(iii) ഇപ്പോൾ പന്ത്രണ്ടാം പഞ്ചവത്സര പദ്ധതി നടക്കുന്നു\n(iv) സ്വാശ്രയത്വം ഒരു പ്രധാന ലക്ഷ്യമാണ്", options: ["(i), (ii) & (iii) ശരിയാണ്", "(i), (iii) & (iv) ശരിയാണ്", "(i), (ii) & (iv) ശരിയാണ്", "എല്ലാം ശരിയാണ് (i), (ii), (iii) & (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത വിപ്ലവുമായി ബന്ധമില്ലാത്തതേത്?\n(i) ഇന്ത്യയിലെ എല്ലാ കാർഷിക വിളകളുടെ ഉൽപാദനം അഭൂതപൂർവ്വമായി വർദ്ധിച്ചു\n(ii) ഡോ. എം.എസ്. സ്വാമിനാഥൻ പ്രധാന പങ്കു വഹിച്ചു\n(iii) അത്യുൽപാദനശേഷിയുള്ള വിത്തിനങ്ങൾ (HYV) ഉപയോഗിച്ചു\n(iv) രാസവളങ്ങളുടെയും കീടനാശിനികളുടെയും ഉപയോഗം വർദ്ധിച്ചു", options: ["(i) & (iii) മാത്രം", "(i) മാത്രം", "എല്ലാം (i), (ii), (iii) & (iv) ബന്ധമുള്ളതാണ്", "(iii) & (iv) മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ജി 20 (G-20 ) ഉച്ചകോടി 2023 ആയി ബന്ധപ്പെട്ട് താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായ ഏത്?\n(i) ന്യൂഡൽഹിയിൽ വെച്ച് നടന്നു\n(ii) ശ്രീ നരേന്ദ്രമോദി ചെയർമാൻ ആയിരുന്നു\n(iii) 'വസുധൈവ കുടുംബകം' മുദ്രാവാക്യം (Moto) ആയിരുന്നു\n(iv) പതിനെട്ടാമത്തെ ഉച്ചകോടി ആയിരുന്നു", options: ["(i), (ii) & (iii) മാത്രം ശരിയാണ്", "(ii), (iii) & (iv) മാത്രം ശരിയാണ്", "(i), (iii) & (iv) മാത്രം ശരിയാണ്", "എല്ലാം (i), (ii), (iii) & (iv) ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "റിവേഴ്സ് റീപ്പോ നിരക്ക് എന്നാൽ:", options: ["റിസർവ് ബാങ്ക് രാജ്യത്തെ വാണിജ്യ ബാങ്കുകളിൽ നിന്ന് പണം കടം വാങ്ങുന്ന നിരക്കാണ്", "വാണിജ്യ ബാങ്കുകൾ, റിസർവ് ബാങ്കിൽ നിന്ന് പണം കടം വാങ്ങുന്ന നിരക്കാണ്", "സർക്കാർ, റിസർവ് ബാങ്കിൽ നിന്ന് പണം കടം വാങ്ങുന്ന നിരക്കാണ്", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ കാനേഷുമാരി (സെൻസസ്) തുടങ്ങിയ വർഷം :", options: ["1781", "1881", "1681", "1901"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചരക്ക് സേവന നികുതി (GST) എന്നാൽ:", options: ["പ്രത്യക്ഷ നികുതി മാത്രം", "പ്രത്യക്ഷ നികുതിയും പരോക്ഷ നികുതിയും ചേർന്നത്", "പരോക്ഷ നികുതിയും ഭൂനികുതിയും ചേർന്നത്", "പരോക്ഷ നികുതി മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "'ഏഷ്യൻ ഗെയിംസ് 2023' ഇന്ത്യ സ്വർണ്ണം നേടാത്ത മത്സരയിനങ്ങൾ ഏവ?", options: ["ഹോക്കി, ക്രിക്കറ്റ്, കബഡി", "റോവിംഗ്, ചെസ്സ്, ഗോൾഫ്", "ആർച്ചറി, ബാഡ്മിന്റൺ, അത്‌ലറ്റിക്സ്", "ടെന്നീസ്, സ്ക്വാഷ്, ഷൂട്ടിംഗ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1946 ഡോ രാജേന്ദ്രപ്രസാദിന്റെ അധ്യക്ഷതയിൽ ഭരണഘടനാ നിർമ്മാണ സഭ രൂപീകരിച്ചത് ഏതു കമ്മിറ്റിയുടെ നിർദ്ദേശപ്രകാരമാണ്?", options: ["യൂണിയൻ കോൺസ്റ്റിറ്റ്യൂഷൻ കമ്മിറ്റി", "നെഹ്റു കമ്മിറ്റി", "ക്യാബിനറ്റ് മിഷൻ", "മൗണ്ട് ബാറ്റൺ കമ്മിറ്റി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സ്വതന്ത്ര ഇന്ത്യയുടെ ആദ്യ വിദ്യാഭ്യാസ മന്ത്രി ആയിരുന്ന മൗലാന അബ്ദുൾ കലാം ആസാദ് രചിച്ച ശ്രദ്ധേയമായ ഗ്രന്ഥം ഏത്?", options: ["ഇന്റഗ്രേഷൻ ഓഫ് ഇന്ത്യൻ സ്റ്റേറ്റ്സ്", "ഇന്ത്യ വിൻസ് ഫ്രീഡം", "ട്രെയിൻ ടു പാകിസ്ഥാൻ", "വിങ്സ് ഓഫ് ഫയർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന ആശയങ്ങളിൽ ഇന്ത്യൻ ഭരണഘടനയിലെ നിർദ്ദേശക തത്വങ്ങളുമായി ബന്ധപ്പെട്ടവ ഏതൊക്കെയെന്ന് കണ്ടെത്തുക?\n(i) ഇന്ത്യയെ ഒരു ക്ഷേമ രാഷ്ട്രമായി മാറ്റുകയാണ് ഇതിന്റെ ലക്ഷ്യം\n(ii) ഈ നിർദ്ദേശങ്ങൾ സംരക്ഷിക്കുന്നതിനായി കോടതിയെ സമീപിക്കാവുന്നതാണ്\n(iii) നമ്മുടെ രാഷ്ട്രപിതാവായ മഹാത്മാഗാന്ധിയുടെ ആശയങ്ങളും ഇതിൽ ഉൾപ്പെടുത്തിയിട്ടുണ്ട്\n(iv) നയ രൂപീകരണത്തിലും പദ്ധതി നടത്തിപ്പിലും രാഷ്ട്രം പരിഗണിക്കേണ്ടതും നടപ്പിലാക്കേണ്ടതുമായ നിർദ്ദേശങ്ങളാണിവ", options: ["എല്ലാം ശരിയാണ്", "(ii) മാത്രം", "(ii), (iv) മാത്രം", "(i), (iii), (iv) മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏതൊക്കെയാണ്?\n(i) സംസ്ഥാന തലത്തിലും കേന്ദ്ര തലത്തിലും വിവരാവകാശ കമ്മീഷനുകൾ രൂപവൽക്കരിച്ചിട്ടുണ്ട്\n(ii) മുഖ്യ വിവരാവകാശ കമ്മീഷണർ ഉൾപ്പെടെ പത്തിൽ കവിയാത്ത അംഗങ്ങൾ ഉണ്ടാകും\n(iii) തെറ്റായ വിവരങ്ങൾ നൽകുകയോ കൃത്യസമയത്തിനകം മറുപടി നൽകാതിരിക്കുകയോ ചെയ്താൽ ഉദ്യോഗസ്ഥന് മേൽ പിഴ ഈടാക്കാം\n(iv) കോടതിയുടെ പരിഗണനയിലുള്ള വിവരങ്ങൾ വെളിപ്പെടുത്താൻ നിർദ്ദേശിക്കാൻ അധികാരമില്ല", options: ["(i), (ii), (iii) പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "(ii), (iv) പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "(i), (iii) പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്"], correctOptionIndex: 3 },
  // Q24–Q48 (pages 240–243)
  { subjectCode: "general-knowledge", questionMl: "'ഇന്ത്യൻ ഭരണഘടനയുടെ ഹൃദയവും ആത്മാവും' എന്ന് ഡോ. ബി. ആർ. അംബേദ്കർ വിശേഷിപ്പിച്ച ഭരണഘടനാ വകുപ്പ് ഏത്?", options: ["മതസ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം", "നിയമത്തിനു മുന്നിൽ സമത്വം, നിയമം മുഖേന തുല്യസംരക്ഷണം", "ജീവനും വ്യക്തിസ്വാതന്ത്ര്യത്തിനുമുള്ള സംരക്ഷണം", "ഭരണഘടനാപരമായ പരിഹാരത്തിനുള്ള അവകാശം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ഏതൊക്കെ തെരഞ്ഞെടുപ്പുകളാണ് കേന്ദ്ര തെരഞ്ഞെടുപ്പ് കമ്മീഷൻ നേരിട്ട് നടത്തുന്നത്?\n(i) രാഷ്ട്രപതി, ഉപരാഷ്ട്രപതി തെരഞ്ഞെടുപ്പ്\n(ii) തദ്ദേശസ്വയംഭരണ സ്ഥാപനങ്ങളിലേക്കുള്ള തെരഞ്ഞെടുപ്പ്\n(iii) സംസ്ഥാന നിയമസഭാ/കൗൺസിൽ തെരഞ്ഞെടുപ്പ്\n(iv) രാജ്യസഭ, ലോകസഭ തെരഞ്ഞെടുപ്പ്", options: ["(i), (ii) മാത്രം", "(i), (iii), (iv) മാത്രം", "(ii), (iii), (iv) മാത്രം", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'പിംഗലി വെങ്കയ്യ' എന്ന പേര് താഴെ പറയുന്നവയിൽ ഏതു വിഷയവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു?", options: ["ദേശീയ പതാക", "ഇന്ത്യൻ ഭരണഘടന", "ദേശീയ ഗാനം", "സുപ്രീം കോടതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സാമൂഹ്യ സുരക്ഷാ മിഷൻ എൻഡോസൾഫാൻ ദുരിതബാധിതർക്ക് വേണ്ടി നടത്തുന്ന പ്രതിമാസ ധനസഹായ പദ്ധതിയുടെ പേരെന്ത്?", options: ["ശ്രുതിതരംഗം", "താലോലം", "സ്നേഹസാന്ത്വനം", "ആശ്വാസകിരണം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനയുടെ ആർട്ടിക്കിൾ 166 പ്രകാരമുള്ള കാര്യ നിർവ്വഹണ ചട്ടങ്ങളിലെ തെറ്റായ പ്രസ്താവന ഏത്?\n(i) സെക്രട്ടറിയേറ്റിലെ ഓരോ വകുപ്പിന്റെയും തലവൻ സെക്രട്ടറിയാണ്\n(ii) ഗവർണറുടെ ചുമതലകളിൽ അദ്ദേഹത്തെ സഹായിക്കാനും ഉപദേശിക്കാനുമാണ് മന്ത്രിസഭ\n(iii) തന്റെ വകുപ്പിന് കീഴിലുള്ള ജീവനക്കാരുടെ മേൽനോട്ടവും നിയന്ത്രണവും മന്ത്രിയുടെ ചുമതലയാണ്\n(iv) സെക്രട്ടറിയേറ്റിലെ വിവിധ വകുപ്പുകളിലൂടെയാണ് ഗവൺമെന്റിന്റെ ഇടപാടുകൾ നടക്കുന്നത്", options: ["(i), (iii) പ്രസ്താവനകൾ തെറ്റാണ്", "(i), (ii), (iii) പ്രസ്താവനകൾ തെറ്റാണ്", "പ്രസ്താവന (ii) തെറ്റാണ്", "പ്രസ്താവന (iii) തെറ്റാണ്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിന്റെ ഏഴാമത് സംസ്ഥാന തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ ആയി നിയമിക്കപ്പെട്ട വ്യക്തിയുടെ പേരെന്ത്?", options: ["എ. ഷാജഹാൻ", "ലോകനാഥ് ബെഹ്റ", "ഇ. കെ. മാഞ്ചി", "സഞ്ജയ് കൗൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "എല്ലാ വർഷവും ലോക തണ്ണീർത്തട ദിനമായി ആചരിക്കുന്നത് ഏത് ദിവസമാണ്?", options: ["മാർച്ച് 10", "ഫെബ്രുവരി 2", "ഒക്ടോബർ 24", "ഡിസംബർ 6"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സിവിൽ സർവീസിന്റെ ഭാഗമായ അഖിലേന്ത്യാ സർവീസുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏതൊക്കെ?\n(i) ദേശീയ തലത്തിൽ തിരഞ്ഞെടുക്കുന്നു\n(ii) കേന്ദ്ര സർവീസിലോ സംസ്ഥാന സർവീസിലോ നിയമിക്കപ്പെടുന്നു\n(iii) ഇന്ത്യൻ അഡ്മിനിസ്ട്രേറ്റീവ് സർവീസ് ഒരു അഖിലേന്ത്യാ സർവീസ് ആണ്\n(iv) കേന്ദ്ര ഗവൺമെന്റിന് മാത്രം അധികാരമുള്ള ഭരണ വകുപ്പുകളിൽ നിയമിക്കപ്പെടുന്നു", options: ["(i), (ii), (iii) പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "(i), (iii), (iv) പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "(i), (iii) പ്രസ്താവനകൾ മാത്രം ശരിയാണ്", "(i), (ii), (iv) പ്രസ്താവനകൾ മാത്രം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2011-ലെ സെൻസസ് പ്രകാരം കേരളത്തിൽ ഏറ്റവും ഉയർന്ന സ്ത്രീപുരുഷ അനുപാതം ഉള്ള ജില്ല ഏത്?", options: ["കണ്ണൂർ", "പത്തനംതിട്ട", "എറണാകുളം", "കോട്ടയം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന ഗവൺമെന്റ് ഓഫീസുകളിലെ അഴിമതിയെക്കുറിച്ച് അന്വേഷിക്കുന്നതിനായി സ്ഥാപിക്കപ്പെട്ട ഏജൻസി:", options: ["സംസ്ഥാന ഭരണ പരിഷ്കാര കമ്മീഷൻ", "സംസ്ഥാന വിജിലൻസ് കമ്മീഷൻ", "ലോക്പാൽ", "കേരള അഡ്മിനിസ്ട്രേറ്റീവ് ട്രിബ്യൂണൽ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഗർഭാശയഭിത്തിയിലെ പേശികളെ സങ്കോചിപ്പിക്കുന്ന ഹോർമോൺ ഏത്?", options: ["ഓക്സിടോസിൻ", "വാസോപ്രസിൻ", "പ്രോലാക്ടിൻ", "മെലാടോണിൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കർണ്ണപടത്തിന്റെ ഇരുവശത്തെയും മർദ്ദം തുല്യമാക്കാൻ സഹായിക്കുന്ന ഭാഗം ഏത്?", options: ["ഗ്രസനി", "യൂസ്റ്റേഷ്യൻനാളി", "കർണനാളം", "ചെവിക്കുട"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "IUCN എന്ന സംഘടനയെ സംബന്ധിക്കുന്ന ശരിയായ പ്രസ്താവനകൾ ഏവ?\n(i) ജൈവവൈവിധ്യ സംരക്ഷണമാണ് ഇതിന്റെ ലക്ഷ്യം\n(ii) ജപ്പാനാണ് IUCN ന്റെ ആസ്ഥാനം\n(iii) റെഡ് ഡാറ്റാ ബുക്ക് തയ്യാറാക്കുന്നു\n(iv) ഈ സംഘടന വിവിധ രാജ്യങ്ങളിൽ പ്രവർത്തിച്ചുവരുന്നു", options: ["(i), (ii), (iii) എന്നിവ ശരി", "(ii), (iii), (iv) എന്നിവ ശരി", "(i), (iii), (iv) എന്നിവ ശരി", "(i), (ii), (iv) എന്നിവ ശരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരീരത്തിന്റെ രോഗപ്രതിരോധശേഷിയെ തകരാറിലാക്കുന്ന രോഗം ഏതാണ്?", options: ["ഡിഫ്തീരിയ", "ക്ഷയം", "എയ്ഡ്സ്", "ഹെപ്പറ്റൈറ്റിസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഏത് സംസ്ഥാനത്തിലാണ് ഏറ്റവും കൂടുതൽ കണ്ടൽക്കാടുകൾ കാണുന്നത്?", options: ["തമിഴ്നാട്", "മധ്യപ്രദേശ്", "ഗുജറാത്ത്", "പശ്ചിമബംഗാൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ രോഗാണുക്കൾ ഇല്ലാതെയുണ്ടാകുന്ന രോഗങ്ങൾ ഏവ?\n(1) സിക്കിൾ സെൽ അനീമിയ\n(2) ഹീമോഫീലിയ\n(3) ഡിഫ്തീരിയ\n(4) സിലിക്കോസിസ്", options: ["(1), (2) എന്നിവ", "(1), (3) എന്നിവ", "(2), (3) എന്നിവ", "(3), (4) എന്നിവ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏതു ഗ്രന്ഥിയാണ് ശരീര വളർച്ചയെ നിയന്ത്രിക്കുന്നത്?", options: ["തൈറോയ്ഡ്", "പൈനിയൽ ഗ്രന്ഥി", "പാരാതൈറോയ്ഡ്", "പിറ്റ്യൂറ്ററി ഗ്രന്ഥി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "വായിലൂടെ വലിച്ചെടുക്കാൻ കഴിയുന്ന വാക്സിൻ (inhalable vaccine) വികസിപ്പിച്ചെടുത്ത രാജ്യം ഏത്?", options: ["ഇന്ത്യ", "ചൈന", "ജപ്പാൻ", "അമേരിക്ക"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു കോൺകേവ് ദർപ്പണത്തിന്റെ വക്രതാ ദൂരം 20 cm ആണെങ്കിൽ അതിന്റെ ഫോക്കൽ ദൂരം ———— ആയിരിക്കും.", options: ["5 cm", "10 cm", "20 cm", "40 cm"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "തിരശ്ചീനദിശക്കു മുകളിലായി 45° കോണളവിൽ ഒരു ക്രിക്കറ്റ് പന്ത് എറിയുകയാണെങ്കിൽ അതിന്റെ തിരശ്ചീനപരിധിയും പരമാവധി ഉയരവും തമ്മിലുള്ള അനുപാതം ———— ആയിരിക്കും.", options: ["1 : √2", "1 : 4", "1 : 2", "4 : 1"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ജലം അണുവിമുക്തമാക്കുന്നതിനുള്ള ശുദ്ധീകരണികളിൽ ഉപയോഗിക്കുന്ന വൈദ്യുത കാന്തിക തരംഗം ഏതാണ്?", options: ["മൈക്രോതരംഗങ്ങൾ", "ഇൻഫ്രാറെഡ് തരംഗങ്ങൾ", "അൾട്രാവയലറ്റ് തരംഗങ്ങൾ", "ദൃശ്യതരംഗങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ചന്ദ്രയാൻ 3 ലെ വിക്രം ലാൻഡറും പ്രജ്ഞാൻ റോവറും രൂപകൽപ്പന ചെയ്തിട്ടുള്ളത് എത്ര ദിവസത്തെ പരീക്ഷണ ദൗത്യത്തിനു വേണ്ടിയാണ്?", options: ["14 ചാന്ദ്രദിനങ്ങൾ", "28 ചാന്ദ്രദിനങ്ങൾ", "14 ഭൗമദിനങ്ങൾ", "28 ഭൗമദിനങ്ങൾ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഏതു മേഖലയിലെ പഠനവുമായി ബന്ധപ്പെട്ട സംഭാവനയ്ക്കാണ് 2023 ലെ ഭൗതികശാസ്ത്ര നോബൽ പുരസ്കാരം പ്രഖ്യാപിച്ചത്?", options: ["ഇലക്ട്രോൺ ഡൈനാമിക്സ്", "തെർമോ ഡൈനാമിക്സ്", "ന്യൂക്ലിയർ ഫിസിക്സ്", "ഇലക്ട്രോസ്റ്റാറ്റിക്സ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നിത്യവും പാചകത്തിനുപയോഗിക്കുന്ന LPG ദ്രാവകാവസ്ഥയിലാണ്. നാം ശ്വസിക്കുന്ന വായുവിനെ വരെ ദ്രാവകമാക്കാൻ ഏറ്റവും അനുകൂലമായ സാഹചര്യം ഏത്?", options: ["മർദ്ദവും ഊഷ്മാവും കൂട്ടുക", "മർദ്ദവും ഊഷ്മാവും കുറയ്ക്കുക", "മർദ്ദം കൂട്ടുക ഊഷ്മാവ് കുറയ്ക്കുക", "മർദ്ദം കുറയ്ക്കുക ഊഷ്മാവ് കൂട്ടുക"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തിളക്കം വർദ്ധിപ്പിച്ചു തരാം എന്ന പേരിൽ സ്വർണ്ണാഭരണങ്ങൾ ലയിപ്പിച്ച് കബളിപ്പിച്ചു കൊണ്ടുപോകുന്ന തട്ടിപ്പ് സംഘങ്ങളെക്കുറിച്ച് കേട്ടിട്ടുണ്ടാകും. സ്വർണ്ണം ലയിപ്പിക്കാനുപയോഗിക്കുന്ന അക്വാറീജിയയിൽ അടങ്ങിയിട്ടുള്ളത്:", options: ["HCl, H₂SO₄", "HNO₃, H₂SO₄", "HCl, H₂SO₃", "HCl, HNO₃"], correctOptionIndex: 3 },
  // Q49–Q74 (pages 244–247; Q58=X, Q73=X skipped)
  { subjectCode: "general-knowledge", questionMl: "പൂരിത ലായനി അല്ലാത്ത ഉപ്പുവെള്ളം ഒരു ———— ആണ്.", options: ["ഏകാത്മക മിശ്രിതം", "ഭിന്നാത്മക മിശ്രിതം", "മൂലകം", "സംയുക്തം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023ലെ രസതന്ത്ര നോബൽ സമ്മാനം ലഭിച്ചത് ഏത് മേഖലയിലുള്ള സംഭാവനക്കാണ്?", options: ["ക്വാണ്ടം ഡോട്ടുകൾ", "ഹൈഡ്രജൻ ഇന്ധനം", "ഫോട്ടോ ഇലക്ട്രിക് പ്രഭാവം", "ഇലക്ട്രോൺ ഡൈനാമിക്സ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സാധാരണ ഉപയോഗിക്കുന്ന സിമന്റിൽ ഏറ്റവും കൂടുതലുള്ള ഘടകം:", options: ["CaO", "SiO₂", "Al₂O₃", "ജിപ്സം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മലയാള നാടകങ്ങളിൽ സ്ത്രീ കഥാപാത്രങ്ങളെ അവതരിപ്പിച്ച് പ്രസിദ്ധി നേടിയ ഓച്ചിറ വേലുക്കുട്ടിയുടെ ജീവിതം പ്രമേയമായ നോവൽ :", options: ["അലിംഗം", "ആനന്ദഭാരം", "സമ്പർക്കക്രാന്തി", "അന്ധകാരനഴി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഏഷ്യൻ ഗെയിംസ് 2023 സ്വർണ്ണ മെഡൽ നേടിയ വനിതകളുടെ ക്രിക്കറ്റ് ടീമിനെ ഫൈനലിൽ നയിച്ചതാരാണ്?", options: ["സ്മൃതി മന്ഥാന", "മിന്നുമണി", "ഷഫാലി വർമ്മ", "ഹാർമൻപ്രീത് കൗർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "“ഇവിടെയുണ്ടുഞാൻ\nഎന്നറിയിക്കുവാൻ\nമധുരമാമൊരു\nകൂവൽ മാത്രം മതി” – ആരുടെ വരികൾ?", options: ["അയ്യപ്പപ്പണിക്കർ", "സുഗതകുമാരി", "പി. പി. രാമചന്ദ്രൻ", "കടമ്മനിട്ട"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "താഴെപ്പറയുന്നവയിൽ വാഹന സുരക്ഷയുമായി ബന്ധപ്പെട്ട പദ്ധതി ഏതാണ്?", options: ["BNCAP", "NSAP", "NREGA", "MDM"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി കണ്ടെത്തുക :\n(1) സി. വി. രാമൻ പിള്ള – പീറ്റർസ്കോട്ട്\n(2) എം ടി വാസുദേവൻ നായർ – ഹെമിംഗ് വേ\n(3) ഒ.എൻ.വി. കുറുപ്പ് – അലക്സാണ്ടർ പുഷ്കിൻ\n(4) വള്ളത്തോൾ – മാർക്ക് ട്വയിൻ", options: ["(1), (2), (4) മാത്രം ശരി", "(2), (3), (4) മാത്രം ശരി", "(1), (3), (4) മാത്രം ശരി", "(1), (2), (3) മാത്രം ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "‘കഥകളിവിജ്ഞാനകോശം’ രചിച്ചത് ആര്?", options: ["കൊട്ടാരക്കരത്തമ്പുരാൻ", "കെ.പി.എസ്. മേനോൻ", "എസ്. കെ. നായർ", "അയ്മനം കൃഷ്ണക്കൈമൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം?\n(i) ഒരു നെറ്റ് വർക്കിൽ ഡിജിറ്റൽ സിഗ്നലുകളെ അനലോഗായും തിരിച്ചും മാറ്റാൻ കഴിവുള്ള ഉപകരണമാണ് മോഡം\n(ii) ഒരു നെറ്റ് വർക്കിൽ ഹബ്ബിലേക്ക് വരുന്ന വിവരങ്ങൾ പ്രസ്തുത നെറ്റ് വർക്കിൽ ഉൾപ്പെട്ടിരിക്കുന്ന എല്ലാ കമ്പ്യൂട്ടറുകളിലേക്കും കൈമാറുകയാണ് ഹബ്ബ് ചെയ്യുന്നത്\n(iii) ഒരു നെറ്റ് വർക്കിൽ ഏതു കമ്പ്യൂട്ടറിലേക്കാണോ വിവരം എത്തിക്കേണ്ടത് ആ കമ്പ്യൂട്ടറിലേക്ക് മാത്രമേ സ്വിച്ച് വിവരം അയക്കുകയുള്ളൂ", options: ["(i) ഉം (iii) ഉം മാത്രം", "മുകളിൽ പറഞ്ഞ എല്ലാ പ്രസ്താവനകളും", "(iii) മാത്രം", "(i) ഉം (ii) ഉം മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇൻഫർമേഷൻ ടെക്നോളജി ആക്ട്, 2000 (ഐടിഎ 2000 അല്ലെങ്കിൽ ഐ ടി ആക്റ്റ്) ഇന്ത്യൻ പാർലമെന്റിൽ വിജ്ഞാപനം ചെയ്ത തീയതി:", options: ["2000 നവംബർ 07ന്", "2000 ഒക്ടോബർ 10ന്", "2000 ഓഗസ്റ്റ് 07ന്", "2000 ഒക്ടോബർ 17ന്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വിവിധ ഓപ്പറേറ്റിംഗ് സിസ്റ്റത്തിൽ ഉപയോഗിക്കുന്ന ഫയൽ സിസ്റ്റങ്ങൾ ഏതെല്ലാം? അനുയോജ്യമായ രീതിയിൽ ബന്ധിപ്പിക്കുക.\n(1) ഗ്നുലിനക്സ് — (i) HPFS\n(2) മൈക്രോസോഫ്റ്റ് വിൻഡോസ് — (ii) Ext4\n(3) ആപ്പിൾ മാക് OS X — (iii) NTFS", options: ["(1)-(ii), (2)-(iii), (3)-(i)", "(1)-(i), (2)-(iii), (3)-(ii)", "(1)-(ii), (2)-(iii), (3)-(ii)", "(1)-(iii), (2)-(ii), (3)-(i)"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ നിലവിലെ ഏറ്റവും മൂല്യവത്തായ ബ്രാൻഡ് :", options: ["ടാറ്റാ കൺസൾട്ടൻസി സർവീസസ്", "HDFC", "ഇൻഫോസിസ്", "റിലയൻസ് ഇൻഡസ്ട്രീസ്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2023 ഏഷ്യൻ ഗെയിംസ് ഷൂട്ടിങ്ങിൽ രണ്ട് സ്വർണ്ണവും ഒരു വെള്ളിയും ഒരു വെങ്കലവും നേടിയ ഇന്ത്യൻ താരം:", options: ["പൃഥ്വിരാജ് ടോൺഡെമൻ", "മേഹുലി ഘോഷ്", "കിരൺ ബാലി", "ഐശ്വരി പ്രതാപ് സിംഗ് ടോമർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമത്തിലെ വ്യവസ്ഥകൾ പ്രകാരം ഏത് സാഹചര്യത്തിലാണ് ഒരു വിശ്വസ്ത ബന്ധത്തിൽ (fiduciary relationship) ലഭിക്കുന്ന വിവരങ്ങൾ വെളിപ്പെടുത്താൻ കഴിയുക?", options: ["ഏതെങ്കിലും വ്യക്തി ആവശ്യപ്പെടുമ്പോൾ", "അത് പൊതുപ്രവർത്തനത്തിൽ ഉൾപ്പെടുമ്പോൾ", "ഒരു വലിയ പൊതു താൽപര്യത്തിന് അത് ആവശ്യമാണെന്ന് യോഗ്യതയുള്ള അധികാരി കരുതുമ്പോൾ", "അത് വാണിജ്യ പ്രാധാന്യം ഉൾപ്പെടുമ്പോൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇനി പറയുന്നവയിൽ ഏതാണ് ഉപഭോക്തൃ അവകാശങ്ങളിൽ ഉൾപ്പെടാത്തത്?", options: ["അപകടകരമായ ചരക്കുകൾ ഉൽപന്നങ്ങൾ അല്ലെങ്കിൽ സേവനങ്ങൾ എന്നിവയിൽ നിന്ന് സംരക്ഷിക്കപ്പെടാനുള്ള അവകാശം", "ചരക്കുകളുടെയോ സേവനങ്ങളുടെയോ ഗുണനിലവാരത്തെയും വിലയെയും കുറിച്ച് അറിയിക്കാനുള്ള അവകാശം", "അന്യായമായ വ്യാപാര സമ്പ്രദായങ്ങൾക്കെതിരെ പരിഹാരം തേടാനുള്ള അവകാശം", "ഏതെങ്കിലും ചരക്കുകളിലേക്കോ ഉൽപ്പന്നങ്ങളിലേക്കോ സേവനങ്ങളിലേക്കോ പരിധിയില്ലാത്ത ആക്സസ് ചെയ്യാനുള്ള അവകാശം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ ഗാർഹിക അതിക്രമ നിയമത്തിൽ നിന്നുള്ള സ്ത്രീകളുടെ സംരക്ഷണത്തിന് കീഴിലുള്ള ‘ഗാർഹിക പീഡനം’ എങ്ങനെ നിർണ്ണയിക്കപ്പെടുന്നു?", options: ["ശാരീരിക ഉപദ്രവത്തെ മാത്രം അടിസ്ഥാനമാക്കി", "പ്രതികരിക്കുന്നയാളുടെ ഉദ്ദേശത്തെ അടിസ്ഥാനമാക്കി", "കേസിന്റെ മൊത്തത്തിലുള്ള വസ്തുതകളും സാഹചര്യങ്ങളും കണക്കിലെടുത്ത്", "ഇരയുടെ ധാരണ പ്രകാരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മാതാപിതാക്കളുടെയും മുതിർന്നവരുടെയും പരിപാലനം ക്ഷേമം എന്നീ വ്യവസ്ഥകൾ പ്രകാരം ഒരു മുതിർന്ന പൗരനെ നിലനിർത്താൻ ബന്ധു ബാധ്യസ്ഥനായിരിക്കുന്നത് ഏതു വ്യവസ്ഥയിലാണ്?", options: ["മുതിർന്ന പൗരൻ മെയിന്റനൻസ് ആവശ്യപ്പെടുകയാണെങ്കിൽ", "മുതിർന്ന പൗരന് മറ്റു വരുമാന മാർഗ്ഗങ്ങൾ ഇല്ലെങ്കിൽ", "ബന്ധു മുതിർന്ന പൗരന്റെ ഏക കുട്ടിയാണെങ്കിൽ", "മുതിർന്ന പൗരന്റെ സ്വത്ത് ബന്ധു കൈവശം വയ്ക്കുകയോ അല്ലെങ്കിൽ അനന്തരാവകാശമായി സ്വീകരിക്കുകയോ ചെയ്താൽ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2012-ലെ ലൈംഗിക കുറ്റകൃത്യങ്ങളിൽ നിന്നുള്ള കുട്ടികളുടെ സംരക്ഷണം നിയമം അനുസരിച്ച് ഒരു കുട്ടിയെ ലൈംഗികമായി ഉപദ്രവിക്കുന്നതിനുള്ള (sexual harassment) ശിക്ഷ എന്താണ്?", options: ["ഒരു വർഷത്തിൽ കൂടാത്ത തടവ്", "മൂന്ന് വർഷത്തിൽ കൂടാത്ത തടവ്", "അഞ്ച് വർഷത്തിൽ കൂടാത്ത തടവ്", "തടവില്ലാതെ പിഴ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാപരമായ പരിഹാരങ്ങൾക്കുള്ള അവകാശം നൽകുന്ന ഇന്ത്യൻ ഭരണഘടനയുടെ ഏത് ആർട്ടിക്കിളാണ്, ഇന്ത്യൻ പൗരന്മാർക്ക് അവർക്കെതിരെയും ഇന്ത്യൻ സർക്കാരിനെതിരെ പോലും അവരുടെ അവകാശങ്ങൾക്കായി നിലകൊള്ളാൻ അനുവദിക്കുന്നത്?", options: ["ആർട്ടിക്കിൾ 31", "ആർട്ടിക്കിൾ 32", "ആർട്ടിക്കിൾ 33", "ആർട്ടിക്കിൾ 34"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവരിൽ ആരാണ് ദേശീയ വനിതാ കമ്മീഷന്റെ ആദ്യ അധ്യക്ഷൻ?", options: ["ജയന്തി പട്നായിക്", "ഡോ. പൂർണിമ അദ്വാനി", "ഡോ. ഗിരിജ വ്യാസ്", "മോഹിനി ഗിരി"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "x − y = 5, x² − y² = 55 ആയാൽ y യുടെ വില എന്ത്?", options: ["8", "3", "5", "7"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു മട്ടത്രികോണത്തിന്റെ കർണ്ണം 1½ മീറ്ററും മറ്റൊരുവശം ½ മീറ്ററും ആയാൽ അതിന്റെ ചുറ്റളവ് എന്ത്? (√2 = 1.41)", options: ["3.04 സെ. മീ", "3.08 സെ. മീ", "3.41 സെ. മീ", "3 സെ. മീ"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സംഖ്യയും അതിന്റെ 3/5 ഭാഗവും തമ്മിലുള്ള വ്യത്യാസം 50 ആയാൽ സംഖ്യ ഏത്?", options: ["75", "100", "125", "225"], correctOptionIndex: 2 },
  // Q75–Q100 (pages 248–251; Q77=X, Q80=X skipped)
  { subjectCode: "arithmetic-mental-ability", questionMl: "ശശി ഒരു വസ്തു വാങ്ങിയപ്പോൾ അതിൽ രേഖപ്പെടുത്തിയതിനേക്കാൾ 30% കുറവ് ലഭിച്ചു. അയാൾ അത് 25% ലാഭത്തിൽ 8750 രൂപയ്ക്ക് വിറ്റാൽ അതിൽ രേഖപ്പെടുത്തിയിരിക്കുന്ന വില എന്ത്?", options: ["10,000", "12,000", "16,000", "17,000"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z\nമുകളിൽ നൽകിയിരിക്കുന്ന അക്ഷരമാല നിരയിൽ നിങ്ങളുടെ ഇടത്ത് നിന്ന് 15 മത്തേതായി വന്നിരിക്കുന്ന അക്ഷരത്തിന്റെ വലത് വശത്ത് നിൽക്കുന്ന എട്ടാമത്തെ അക്ഷരം ഏത്?", options: ["G", "H", "V", "W"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒറ്റയാനെ കണ്ടെത്തുക :", options: ["RNJ", "XTP", "MIE", "ZWR"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4, 9, 19, 39, 79, ?", options: ["169", "159", "119", "139"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Hari is very good ———— mimicry.", options: ["in", "of", "at", "with"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "She ———— (sing) for two hours.", options: ["were singing", "sings", "would sing", "has been singing"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "He hardly remembers anything, ————?", options: ["do he?", "does he?", "will he?", "was he?"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct passive form of the sentence given below :\nHe is painting the house.", options: ["The house is being painted by him", "The house was being painted by him", "The house were being painted by him", "The house are being painted by him"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct form of the verb to make conditional sentence.\nIf I were a millionaire, I ———— generously to good causes.", options: ["would give", "would have given", "had given", "will give"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct antonym of the given word 'defeat' :", options: ["complete", "support", "triumph", "adapt"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Choose the correct phrasal verb to complete the sentence.\nWhy did you ———— our meeting?", options: ["call on", "call off", "call at", "call for"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the correct synonym of the word 'sublime'.", options: ["privilege", "exhortation", "naive", "noble"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "The feminine gender of the 'fox' is ————", options: ["mare", "vixen", "doe", "ewe"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Which is the correct spelling?", options: ["Milenium", "Milennium", "Millennium", "Millenium"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "വിഷം എന്ന പദത്തിന് സമാനമല്ലാത്ത പദം :", options: ["വായസം", "ഗരദം", "ക്ഷ്വേളം", "ഗരളം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "മാരാർ ചെണ്ട കൊട്ടുന്നു. അടിവരയിട്ട പദം ഏത് വിഭാഗത്തിൽ പെടുന്നു?", options: ["അലിംഗ ബഹുവചനം", "സലിംഗ ബഹുവചനം", "ബഹുവചനം", "പൂജക ബഹുവചനം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തവയിൽ പുല്ലിംഗത്തിൽ പെടാത്തത് :", options: ["അദ്ധ്യാപകൻ", "പുരുഷൻ", "കുട്ടി", "അവൻ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം തെരഞ്ഞെടുത്ത് എഴുതുക :", options: ["അല്ഭുതം", "അൽഭുതം", "അൽബുതം", "അത്ഭുതം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "അണിഞ്ഞൊരുങ്ങി നടക്കുന്നവൻ എന്നർത്ഥം ലഭിക്കുന്ന പ്രയോഗ ശൈലി :", options: ["ആനച്ചന്തം", "ആഷാഢഭൂതി", "അഴകിയ രാവണൻ", "ആപാദചൂഡം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തവയിൽ 'ഭൂമി' എന്നർത്ഥം ലഭിക്കുന്ന പദം :", options: ["ക്ഷിതി", "തടിനി", "വാഹിനി", "കുലായം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "നിന്ദ എന്ന പദത്തിന്റെ വിപരീതം :", options: ["നന്ദി", "അനിന്ദ", "അധമം", "സ്തുതി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'കാറ്റുള്ളപ്പോൾ തൂറണം' എന്ന് ചൊല്ലിന്റെ അർത്ഥം :", options: ["ഒഴുക്കിനെതിരെ നീന്തണം", "അവസരത്തിനൊത്ത് പ്രവർത്തിക്കണം", "ശ്രദ്ധയോടെ കാര്യങ്ങൾ ചെയ്യണം", "ചിന്തിച്ചു പ്രവർത്തിക്കണം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താഴെ തന്നിട്ടുള്ളവയിൽ ആഗമസന്ധിക്കുദാഹരണം :", options: ["താമരക്കുളം", "ഇറ്റിറ്റ്", "മണ്ഡലം", "വഴിയുണ്ട്"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "യഥാ + ഇഷ്ടം എന്നത് ചേർത്തെഴുതിയാൽ :", options: ["യഥാഇഷ്ടം", "യഥേഷ്ടം", "യഥോഷ്ടം", "യഥായിഷ്ടം"], correctOptionIndex: 1 },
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
      titleEn: "Kerala PSC 10th Level Mains (228/2023-M, 18-Nov-2023) Official Final Key",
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
