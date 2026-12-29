import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2023 (215/2023-M Final Key)";
const EXAM_YEAR = 2023;
const MOCK_TEST_TITLE =
  "Female APO / 10th Mains 2023 (215/2023-M) — Official PYQ Mock Test (90 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 219–235, Code A)
// Post: Female Assistant Prison Officer (Prisons) - 10th Level Mains (02-Nov-2023)
// Official Final Answer Key (page 235, Code A). Duration: 75 min (90 general Qs).
// Included Q1–Q80 (general syllabus) + Q86–Q95 (NHRC & RTI Act). Zero deleted questions.
// Excluded: Q81–Q85 (Prisons rules) & Q96–Q100 (Psychology).
const QUESTIONS = [
  // Q1–Q37 (pages 221–224)
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശ്രീനാരായണഗുരുവിന്റേതല്ലാത്ത കൃതി ഏത് ?", options: ["ആദിഭാഷ", "ദൈവദശകം", "ശിവശതകം", "ദർശനമാല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിന്റെ വിജ്ഞാന മേഖലയുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുത്തിരിക്കുന്നവയിൽ തെറ്റായ പ്രസ്താവന ഏത് ?", options: ["മലബാറിൽ വിദ്യാഭ്യാസം പ്രചരിപ്പിക്കുന്നതിന് നേതൃത്വം നല്കിയത് ബേസൽ ഇവാഞ്ചലിക്കൽ മിഷനാണ്.", "റാണി ഗൗരി പാർവ്വതി സൗജന്യവും നിർബന്ധിതവും ആയ വിദ്യാഭ്യാസം തിരുവിതാംകൂറിൽ നടപ്പിലാക്കി.", "കൊച്ചിയിലെ ആദ്യ സ്കൂൾ 1818-ൽ സ്വാതിതിരുനാളിന്റെ കാലത്ത് സ്ഥാപിക്കപ്പെട്ടു.", "സ്പാനിഷ് മിഷനറി ആയിരുന്ന ട്വിങ്കിൾ ടാബ് നാഗർകോവിൽ ഉൾപ്പെടെയുള്ള പ്രദേശത്ത് ഇംഗ്ലീഷ് സ്കൂളുകൾ സ്ഥാപിക്കുകയുണ്ടായി."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ സമുദ്രത്തിന്റെ ആധിപത്യത്തിന് വേണ്ടി കാർട്ടസ് വ്യവസ്ഥ നടപ്പിലാക്കിയ പാശ്ചാത്യരാജ്യം ഏതായിരുന്നു ?", options: ["ബ്രിട്ടൺ", "ഫ്രാൻസ്", "ഹോളണ്ട് (ഡച്ചുകാർ)", "പോർച്ചുഗൽ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ചൈനയിലെ ബോക്സർ കലാപവുമായി ബന്ധപ്പെട്ട വർഷം ഏത് ?", options: ["1905-1906", "1898-1899", "1900-1901", "1886-1887"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തെക്കേ അമേരിക്കയിലെ ചിലി, പെറു പ്രദേശങ്ങൾ കേന്ദ്രീകരിച്ച് വികാസം പ്രാപിച്ച സംസ്കാരം ഏത് ?", options: ["മായൻ സംസ്കാരം", "ഇൻകാ സംസ്കാരം", "ആസ്ടെക് സംസ്കാരം", "ടോൾട്ടക് സംസ്കാരം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'കോഴിക്കോടിന്റെ കഥ' എന്ന കൃതിയുടെ കർത്താവ് ആര് ?", options: ["MGS നാരായണൻ", "S. K. പൊറ്റെക്കാട്", "സുകുമാർ അഴീക്കോട്", "M. മുകുന്ദൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഗാന്ധി സാഗർ ഡാം സ്ഥിതി ചെയ്യുന്ന നദി ഏതെല്ലാം സംസ്ഥാനങ്ങളിലൂടെയാണ് ഒഴുകുന്നത് ?", options: ["മധ്യപ്രദേശ്, ഉത്തർപ്രദേശ്, രാജസ്ഥാൻ", "മഹാരാഷ്ട്ര, മധ്യപ്രദേശ്, രാജസ്ഥാൻ", "ഗുജറാത്ത്, മധ്യപ്രദേശ്, ഉത്തർപ്രദേശ്", "മഹാരാഷ്ട്ര, മധ്യപ്രദേശ്, ബീഹാർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അന്തരീക്ഷത്തിൽ അടങ്ങിയിരിക്കുന്ന വിവിധ വാതകങ്ങളിൽ മൂന്നാം സ്ഥാനത്തും നാലാം സ്ഥാനത്തും വരുന്ന വാതകങ്ങൾ ഏതെല്ലാം ?", options: ["CO₂, നിയോൺ", "നിയോൺ, ഹീലിയം", "ഓസോൺ, CO₂", "ആർഗൺ, CO₂"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോകത്തിലെ ഏറ്റവും വലിയ മത്സ്യബന്ധന കേന്ദ്രമായ 'ഗ്രാന്റ് ബാങ്ക്'സിൽ വച്ച് കൂടി കലരുന്ന രണ്ട് പ്രധാന ഉഷ്ണ ശീതജല പ്രവാഹങ്ങൾ ഏതെല്ലാം ?", options: ["ഗൾഫ് സ്ട്രീമും ഫ്ലോറിഡ പ്രവാഹവും", "ഗൾഫ് സ്ട്രീമും ലാബ്രഡോർ പ്രവാഹവും", "ഫോക്ക്ലാന്റ് പ്രവാഹവും, ബ്രസീൽ പ്രവാഹവും", "നോർവീജിയൻ പ്രവാഹവും, കാനറി പ്രവാഹവും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'ഹെമിസ്' ദേശീയോദ്യാനത്തിൽ സംരക്ഷിക്കപ്പെട്ടിരിക്കുന്ന പ്രധാന വന്യജീവി ഏത് ?", options: ["ഡാൽ ഷീപ്പ്", "പഫിൻ", "ഹിമപ്പുലി", "ഹിമക്കരടി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര കിഴങ്ങുവർഗ്ഗ ഗവേഷണകേന്ദ്രം സ്ഥിതി ചെയ്യുന്ന ജില്ല", options: ["കാസർഗോഡ്", "തിരുവനന്തപുരം", "എറണാകുളം", "തൃശ്ശൂർ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ വാട്ടർമെട്രോ നഗരം ഏത് ?", options: ["കൊൽക്കത്ത", "വാരണാസി", "കൊച്ചി", "മുംബൈ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴേയ്ക്ക് ചരിഞ്ഞ നേർരേഖ ചോദന വക്രത്തിന്റെ മധ്യബിന്ദുവിലെ ഇലാസ്തികത", options: ["പൂജ്യം", "ഒന്ന്", "രണ്ട്", "മൂന്ന്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉല്പാദന സാധ്യത വക്രത്തിന്റെ ആകൃതി", options: ["നേർരേഖ", "കോൺവെക്സ്", "കോൺകേവ്", "വളഞ്ഞത്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും ഉയർന്ന ധനകാര്യസ്ഥാപനം", options: ["ആർ. ബി. ഐ.", "എസ്. ബി. ഐ.", "ഐ. ബി. ആർ. ഡി.", "ഐ. എം. എഫ്."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മുതലാളിത്ത സമ്പദ്‌വ്യവസ്ഥയിൽ അടിസ്ഥാന സാമ്പത്തിക പ്രശ്നങ്ങൾ പരിഹരിക്കുന്നത്", options: ["സാമ്പത്തിക ആസൂത്രണം", "വിലമെക്കാനിസം", "പാർലമെന്റ്", "ജി. ഡി. പി."], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വ്യക്തിയുടെ ഉപഭോഗം എപ്പോഴും എന്തായിരിക്കും ?", options: ["പോസിറ്റീവ്", "നെഗറ്റീവ്", "അനന്തത", "പൂജ്യം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'ഒരേയൊരു വാങ്ങൽക്കാരൻ' മാത്രമുള്ള കമ്പോളം", options: ["മൊണോപ്പൊളി", "ഒളിഗോപ്പൊളി", "മൊണോപ്സോണി", "ഡ്യുവോപ്പൊളി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മൗലിക കടമകൾ ഇന്ത്യൻ ഭരണഘടനയോട് കൂട്ടിച്ചേർത്ത ഭരണഘടനാ ഭേദഗതി", options: ["44", "42", "39", "52"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ നിർമ്മാണ സമിതിയുടെ അദ്ധ്യക്ഷൻ", options: ["സച്ചിദാനന്ദ സിൻഹ", "ബി. ആർ. അംബേദ്കർ", "മൗലാന അബ്ദുൽ കലാം ആസാദ്", "രാജേന്ദ്ര പ്രസാദ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ ഭേദഗതി വഴി സ്വത്തവകാശത്തെ മൗലികാവകാശങ്ങളുടെ പട്ടികയിൽ നിന്നും നീക്കം ചെയ്ത വർഷം", options: ["1978", "1976", "1975", "1972"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ലോകസഭയുടെ പ്രഥമ സ്പീക്കർ", options: ["കൃഷ്ണാചാര്യ ജോഷി", "സുശീൽ കുമാർ", "ഗുൽസാരിലാൽ നന്ദ", "ജി. വി. മവ്‌ലങ്കർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പൗരത്വ ഭേദഗതി നിയമം പാസാക്കിയത്", options: ["2020 ജനുവരി 10", "2019 ഡിസംബർ 11", "2019 ഡിസംബർ 12", "2019 ഡിസംബർ 9"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "യൂണിയൻ ലിസ്റ്റിൽ ഉൾപ്പെടുന്ന വിഷയം", options: ["വിവാഹവും വിവാഹമോചനവും", "അളവു തൂക്കം", "ഗതാഗതം", "വരുമാന നികുതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ ഇതര സ്ഥാപനം തിരിച്ചറിയുക.", options: ["തെരഞ്ഞെടുപ്പ് കമ്മീഷൻ", "അറ്റോർണി ജനറൽ", "നീതി ആയോഗ്", "ദേശീയ പട്ടികവർഗ്ഗ കമ്മീഷൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നഗരപാലിക ആക്ടുമായി ബന്ധപ്പെട്ട ഭരണഘടനാ ഭേദഗതി", options: ["74", "86", "73", "91"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷന്റെ പ്രഥമ അദ്ധ്യക്ഷൻ", options: ["ജസ്റ്റിസ് ആന്റണി ഡൊമിനിക്ക്", "ജസ്റ്റിസ് കെ. എം. ജോസഫ്", "ജസ്റ്റിസ് എം. എൻ. വെങ്കട ചെല്ലയ്യ", "ജസ്റ്റിസ് എം. എം. പരീത് പിള്ള"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള ഭൂപരിഷ്കരണ ഭേദഗതി നിയമം പാസാക്കിയ വർഷം", options: ["1969", "1964", "1960", "1970"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ഗ്രാമീണ തൊഴിലുറപ്പു പദ്ധതി ഉറപ്പു നൽകുന്ന മിനിമം തൊഴിൽ ദിനങ്ങൾ", options: ["50", "200", "100", "140"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സംസ്ഥാന തണ്ണീർത്തട നിയമം പാസാക്കിയ വർഷം", options: ["2005", "2008", "2010", "2020"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള അഡ്മിനിസ്ട്രേറ്റീവ് സർവ്വീസ് ആരംഭിച്ച വർഷം", options: ["2020", "2016", "2019", "2018"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കോവിഡ് വകഭേദമായ ഒമിക്രോൺ വൈറസിന് ആ പേര് ലഭിച്ചത്", options: ["ഗ്രീക്കിലെ ആദ്യാക്ഷരത്തിൽ നിന്നും", "ഗ്രീക്കിലെ രണ്ടാമത്തെയക്ഷരത്തിൽ നിന്നും", "ഗ്രീക്കിലെ നാലാമത്തെയക്ഷരത്തിൽ നിന്നും", "ഗ്രീക്കിലെ പതിനഞ്ചാമത്തെയക്ഷരത്തിൽ നിന്നും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "എന്താണ് ഡോബ്സൺ യൂണിറ്റ് ?", options: ["അന്തരീക്ഷത്തിലെ താപം അളക്കുന്നത്", "അന്തരീക്ഷത്തിലെ ഓസോണിന്റെ കനം അളക്കുന്നത്", "അന്തരീക്ഷത്തിലെ ജലസാന്ദ്രത അളക്കുന്നത്", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2021-ലെ ലോക മണ്ണ് ദിനത്തിന്റെ പ്രമേയം എന്താണ് ?", options: ["'മണ്ണിന്റെ ലവണീകരണം തടയൂ, മണ്ണിന്റെ ഉത്പാദനക്ഷമത വർദ്ധിപ്പിക്കൂ'", "'മണ്ണറിഞ്ഞ് വിത്തിട്ടാൽ കിണ്ണം നിറയെ ചോറുണ്ണാം'", "'ഓരോ ജീവനും പ്രധാനമാണ് എന്നതുപോലെ തന്നെ ഓരോ തരിമണ്ണും അമൂല്യമാണ്'", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'ആന്റി സ്റ്റെറിലിറ്റി ഫാക്ടർ' എന്നറിയപ്പെടുന്ന ജീവകം ഏതാണ് ?", options: ["ജീവകം ഡി", "ജീവകം ഇ", "ജീവകം കെ", "ജീവകം എ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ മലേറിയയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനയേത് ?\nA) മലേറിയയുടെ രോഗകാരി പ്ലാസ്മോഡിയം എന്ന സൂക്ഷ്മജീവിയാണ്.\nB) കൊതുകാണ് മലേറിയ രോഗത്തെ ഒരാളിൽ നിന്നും മറ്റൊരാളിലേക്ക് പകർത്തുന്നത്.", options: ["പ്രസ്താവന (A) മാത്രം ശരിയാണ്.", "പ്രസ്താവന (B) മാത്രം ശരിയാണ്.", "പ്രസ്താവന (A) യും (B) യും ശരിയാണ്.", "പ്രസ്താവന (A) യും (B) യും തെറ്റാണ്."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "മസ്തിഷ്കത്തിലെ ഏറ്റവും വലിയ ഭാഗം", options: ["തലാമസ്", "സെറിബെല്ലം", "സെറിബ്രം", "ഹൈപ്പോതലാമസ്"], correctOptionIndex: 2 },
  // Q38–Q80 (pages 225–230)
  { subjectCode: "general-knowledge", questionMl: "അന്തർവാഹിനികളുടെ നിർമ്മാണം ഏത് നിയമവുമായി ബന്ധപ്പെട്ട് കിടക്കുന്നു ?", options: ["ആർക്കമിഡീസ് തത്വം", "പാസ്ക്കൽ നിയമം", "ബെർണോളിസ് നിയമം", "ന്യൂട്ടൻ നിയമം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "U.V. തരംഗം ഒരു ലോഹപ്രതലത്തിൽ വന്നു പതിക്കുമ്പോൾ ഫോട്ടോഇലക്ട്രിക് പ്രഭാവം സംഭവിക്കുന്നില്ല എങ്കിൽ ഏത് തരംഗം പതിച്ചാലാണ് ഫോട്ടോഇലക്ട്രിക് പ്രഭാവം സംഭവിക്കുക ?", options: ["ഇൻഫ്രാറെഡ് തരംഗം", "റേഡിയോ തരംഗം", "X തരംഗം", "മൈക്രോ തരംഗം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ നീളത്തിന്റെ ഏറ്റവും വലിയ യൂണിറ്റേത് ?", options: ["പാർസെക്", "ആസ്ട്രോണമിക്കൽ യൂണിറ്റ്", "പ്രകാശവർഷം", "ഫെർമി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു മോട്ടോർ ഉപയോഗിച്ച് 120 m ആഴമുള്ള ഒരു കിണറിൽ നിന്ന് 5 മിനിട്ട് കൊണ്ട് 400 kg ജലം പമ്പ് ചെയ്യാൻ പറ്റുമെങ്കിൽ ആ മോട്ടോറിന്റെ പവർ എത്ര ? g = 10 m/s²", options: ["1400 W", "1500 W", "1300 W", "1600 W"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ഏകാത്മക മിശ്രിതത്തിന് ഉദാഹരണം", options: ["ചെളിവെള്ളം", "കഞ്ഞിവെള്ളം", "ഉപ്പുവെള്ളം", "ചോക്കുപൊടിയും വെള്ളവും"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വാതകത്തിനെ ദ്രാവകമാക്കാൻ ഏറ്റവും അനുകൂലമായ സാഹചര്യം", options: ["മർദ്ദം കുറയ്ക്കുക, ഊഷ്മാവ് കൂട്ടുക", "മർദ്ദം കൂട്ടുക, ഊഷ്മാവ് കുറയ്ക്കുക", "മർദ്ദവും ഊഷ്മാവും കൂട്ടുക", "മർദ്ദവും ഊഷ്മാവും കുറയ്ക്കുക"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സ്വർണ്ണാഭരണം, പഞ്ചസാര, ഉപ്പ് എന്നിവ യഥാക്രമം ഏതെല്ലാം വിഭാഗങ്ങളിൽ ക്രമപ്പെടുത്താം ?", options: ["മിശ്രിതം, സംയുക്തം, മിശ്രിതം", "മൂലകം, സംയുക്തം, മിശ്രിതം", "സംയുക്തം, സംയുക്തം, മിശ്രിതം", "മിശ്രിതം, മൂലകം, സംയുക്തം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നിത്യവും ഉപയോഗിക്കുന്ന സോപ്പിൽ, രണ്ടാം ഗ്രേഡ് സോപ്പിന്റെ TFM ________ ൽ കൂടുതലായിരിക്കും.", options: ["90%", "80%", "70%", "60%"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'ഉപലേന്ദു ചാറ്റർജി' എന്ന കേന്ദ്ര കഥാപാത്രം കടന്നു വരുന്ന റ്റി. ഡി. രാമകൃഷ്ണന്റെ നോവൽ ഏത് ?", options: ["പച്ച മഞ്ഞ ചുവപ്പ്", "മാമ ആഫ്രിക്ക", "ആൽഫ", "ഫ്രാൻസിസ് ഇട്ടിക്കോര"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'ബ്രിഡ്ജ് ഔട്ട്' – എന്ന പദം താഴെ തന്നിരിക്കുന്നവയിൽ ഏത് കായിക മത്സരവുമായി ബന്ധപ്പെട്ടതാണ് ?", options: ["റസ്‌ലിംഗ്", "ഹോക്കി", "ബെയ്സ് ബാൾ", "റഗ്ബി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പണ്ഡിതനും തെയ്യം കലാകാരനുമായ രാമന് 'മണക്കാടൻ ഗുരുക്കൾ' എന്ന ആചാരപ്പട്ടം നല്കി ആദരിച്ച തമ്പുരാൻ ആര് ?", options: ["കൊട്ടാരക്കര തമ്പുരാൻ", "ചിറയ്ക്കൽ തമ്പുരാൻ", "ചെറുവത്തൂർ തമ്പുരാൻ", "പയ്യന്നൂർ തമ്പുരാൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സംഘകാല സാഹിത്യത്തിൽ പരാമർശിച്ചിരിക്കുന്ന 'ഐന്തിണ'കളിലെ അവസാന നിലമായ 'നെയ്തൽ' നിലം സൂചിപ്പിക്കുന്നത്", options: ["നാട്ടിൻ പുറത്തെ", "ഉണങ്ങിവരണ്ട പ്രദേശത്തെ", "കാടും ഗ്രാമ പ്രദേശങ്ങളെയും", "കടലോര പ്രദേശത്തെ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഗീതാഞ്ജലി ശ്രീക്ക് 2022-ലെ ബുക്കർ സമ്മാനം ലഭിച്ച “ടോം ഓഫ് സാന്റ്” എന്ന കൃതി ഹിന്ദിയിലെ ഏത് നോവലിന്റെ പരിഭാഷയാണ് ?", options: ["മായി", "രേത് സമാധി", "ഹമാര സഹർ", "ഖാലി ജഗഹ്"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3²⁶ + 3²⁷ + 3²⁸ + 3²⁹ + 3³⁰ തുകയായി വരുന്ന സംഖ്യയെ സംബന്ധിച്ച് താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\nI) 7 കൊണ്ട് നിശ്ശേഷം ഹരിക്കുവാൻ കഴിയും.\nII) 11 കൊണ്ട് നിശ്ശേഷം ഹരിക്കുവാൻ കഴിയും.", options: ["I ഉം II ഉം ശരിയാണ്", "I ശരിയും II തെറ്റുമാണ്", "I തെറ്റും II ശരിയുമാണ്", "I ഉം II ഉം തെറ്റാണ്"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2020-ലെ കലണ്ടർ വീണ്ടും ഉപയോഗിക്കാൻ കഴിയുന്ന ഏറ്റവും അടുത്ത വർഷം.", options: ["2026", "2048", "2031", "2032"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "P(x) = x³ + 2x² − x − 2 എന്ന ബഹുപദത്തെ സംബന്ധിച്ച് ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\nI) ബഹുപദത്തെ (x + 3) കൊണ്ട് ഹരിക്കുമ്പോൾ ശിഷ്ടം −8 ആണ്.\nII) ബഹുപദത്തിന്റെ ഒരു ഘടകമാണ് (x + 2).", options: ["I ഉം II ഉം തെറ്റാണ്", "I ശരിയും II തെറ്റുമാണ്", "I തെറ്റും II ശരിയുമാണ്", "I ഉം II ഉം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "EQUALITY എന്ന വാക്കിലെ അക്ഷരങ്ങളെ അക്ഷരമാല ക്രമത്തിൽ ക്രമീകരിച്ചാൽ സ്ഥാനമാറ്റം സംഭവിക്കാത്ത സ്വരാക്ഷരങ്ങളുടെ എണ്ണം എത്രയാണ് ?", options: ["0", "1", "2", "3"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "അക്കങ്ങൾ ആവർത്തിക്കാതെ 1, 2, 3, 4, 5 എന്നീ അക്കങ്ങൾ ഉപയോഗിച്ച് എത്ര മൂന്നക്ക സംഖ്യകൾ എഴുതാൻ കഴിയും ?", options: ["125", "27", "60", "120"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "−6, −11/2, −5 ..... എന്ന സമാന്തരശ്രേണിയെ സംബന്ധിച്ച് ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\nI) ആദ്യത്തെ 5 പദങ്ങളുടെ തുകയും ആദ്യത്തെ 20 പദങ്ങളുടെ തുകയും തുല്യമാണ്.\nII) പൊതുവ്യത്യാസം −1/2 ആണ്.", options: ["I ഉം II ഉം ശരിയാണ്", "I ശരിയും II തെറ്റുമാണ്", "I തെറ്റും II ശരിയുമാണ്", "I ഉം II ഉം തെറ്റാണ്"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "P യുടെ അമ്മയാണ് A, G യുടെ സഹോദരനാണ് P, K വിവാഹം ചെയ്തിരിക്കുന്നത് G-യെ ആണ്, L-ന്റെ മകനാണ് K. K യുടെ സഹോദരിയാണ് S. താഴെ കൊടുത്തിരിക്കുന്നവയിൽ S-ന് G-യുമായുള്ള ബന്ധം എന്താണ് ?", options: ["സഹോദരൻ", "സഹോദരി", "അമ്മായി", "സഹോദര ഭാര്യ"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "220 സെ. മീ. ചുറ്റളവുള്ള ഒരു വൃത്തത്തിന്റെ വിസ്തീർണ്ണം ഒരു ചതുരത്തിന്റെ വിസ്തീർണ്ണത്തിന് തുല്യമാണ്. ചതുരത്തിന്റെ വീതി 50 സെ. മീ. ആണ്. താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\nI) വൃത്തത്തിന്റെ ആരം 70 സെ. മീ. ആണ്.\nII) ചതുരത്തിന്റെ നീളം 77 സെ. മീ. ആണ്.", options: ["I ഉം II ഉം തെറ്റാണ്", "I തെറ്റും II ശരിയുമാണ്", "I ഉം II ഉം ശരിയാണ്", "I ശരിയും II തെറ്റുമാണ്"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "400, 274, 209, 181, 172, ___", options: ["168", "171", "169", "170"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു നിശ്ചിത തുക സാധാരണ പലിശ നിരക്കിൽ 5 വർഷം കൊണ്ട് 4,000 രൂപയും 9 വർഷം കൊണ്ട് 6,000 രൂപയും ആയിത്തീരുന്നു. താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\nI) നിക്ഷേപിച്ച തുക 2,000 രൂപ ആണ്.\nII) പലിശ നിരക്ക് 25% ആണ്.", options: ["I ഉം II ഉം തെറ്റാണ്", "I തെറ്റും II ശരിയുമാണ്", "I ശരിയും II തെറ്റുമാണ്", "I ഉം II ഉം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Which of the following word is wrongly spelt ?", options: ["hilarious", "hillarious", "suavely", "squalor"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Each one of you ________ special.", options: ["are", "is", "has", "were"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Choose the best substitute from the given options.\nA dreamy state.", options: ["delirious", "dictum", "disdain", "depletion"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "She can't ________ her husband any longer.", options: ["put on", "put out", "put up", "put up with"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "She couldn't ________ to the new circumstances.", options: ["accede", "adopt", "adept", "adapt"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: 'Select the most appropriate meaning of the given idiom.\n"A hard nut to crack"', options: ["a simple problem", "an interesting problem", "a difficult problem", "a crackable situation"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Reema replied that she would completed the work.\nWhich is the incorrect word in the sentence ?", options: ["she", "would", "completed", "replied"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Complete the sentence.\nI would have bought a gift, if", options: ["you called me on your birthday", "you had called me on your birthday", "you would call me on your birthday", "you call me on your birthday"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Select the correct question tag.\nI often come home late, ________", options: ["am I ?", "aren't I ?", "often I ?", "don't I ?"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Which of the following options are most similar in meaning to the word, pensively ?\ni) speculative   ii) ruminative   iii) thoughtless   iv) thoughtful", options: ["i & iii", "i, ii & iv", "ii & iii", "ii, iii & iv"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'ക്രമമനുസരിച്ച്' എന്നർഥം വരുന്ന പദം ഏത് ?\ni) അതിക്രമം   ii) ക്രമരഹിതം   iii) അനുക്രമം   iv) അക്രമം", options: ["iv മാത്രം ശരി", "ii മാത്രം ശരി", "iii മാത്രം ശരി", "i മാത്രം ശരി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ വാക്യം കണ്ടെത്തുക.\ni) സ്കൂളിൽ മരിച്ച മാനേജരെ അനുശോചിച്ചു അദ്ധ്യാപകരും വിദ്യാർത്ഥികളും സമ്മേളിച്ചു പ്രമേയം പാസ്സാക്കി.\nii) സമർത്ഥരായ കുട്ടികൾ വിലപിടിപ്പുള്ള സമ്മാനങ്ങൾ നേടുന്നു.\niii) അദ്ധ്യാപകൻ പഠിക്കാത്തതിനു വിദ്യാർത്ഥിയെ ശിക്ഷിച്ചു.", options: ["iii മാത്രം ശരി", "ii മാത്രം ശരി", "i മാത്രം ശരി", "ii ഉം i ഉം മാത്രം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "കൈയക്ഷരം എന്ന പദം പിരിച്ചെഴുതിയാൽ\ni) കയ്യ + അക്ഷരം   ii) കയ് + യക്ഷരം   iii) കയ് + അക്ഷരം   iv) കൈ + അക്ഷരം", options: ["ii മാത്രം ശരി", "i മാത്രം ശരി", "iii മാത്രം ശരി", "iv മാത്രം ശരി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "നിഘണ്ടുവിൽ കാണുന്നതുപോലെ ക്രമപ്പെടുത്തിയ കൂട്ടം ഏത് ?\ni) ചക്രവാതം, ചക്രവാളം, ചക്രശ്വാസം, ചക്രവാകം\nii) ചക്രവാകം, ചക്രവാതം, ചക്രവാളം, ചക്രശ്വാസം\niii) ചക്രവാളം, ചക്രവാതം, ചക്രവാകം, ചക്രശ്വാസം\niv) ചക്രശ്വാസം, ചക്രവാളം, ചക്രവാതം, ചക്രവാകം", options: ["ii മാത്രം ശരി", "iv മാത്രം ശരി", "i മാത്രം ശരി", "iii മാത്രം ശരി"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പദം കണ്ടെത്തുക.\ni) അസ്ഥമയം   ii) അസ്തമനം   iii) അസ്ഥമനം   iv) അസ്തമയം", options: ["iii മാത്രം ശരി", "iv മാത്രം ശരി", "i മാത്രം ശരി", "ii മാത്രം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'യഥാശക്തി' എന്നർഥം വരുന്ന പഴഞ്ചൊല്ല് ഏത് ?\ni) പട പേടിച്ച് പന്തളത്ത് ചെന്നപ്പോ പന്തം കൊളുത്തിപ്പട.\nii) ചിനക്കത്തൂർ പൂരം തനിക്കൊത്തവണ്ണം.\niii) പണംകൊണ്ടെറിഞ്ഞാലേ പണത്തിൽ കൊള്ളു.\niv) കുത്തുപാതി പിള്ള പാതി.", options: ["iv മാത്രം ശരി", "i മാത്രം ശരി", "ii മാത്രം ശരി", "iii മാത്രം ശരി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'ഈദൃശ്യം' എന്ന പദത്തിന്റെ വിപരീതം കണ്ടെത്തുക.\ni) അദൃശ്യം   ii) ദൃശ്യം   iii) സദൃശം   iv) അദൃശ്യം", options: ["iii മാത്രം ശരി", "ii മാത്രം ശരി", "iv മാത്രം ശരി", "i മാത്രം ശരി"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "സൂര്യൻ എന്ന പദത്തിന്റെ പര്യായം അല്ലാത്തത് ഏത് ?\ni) അർക്കൻ   ii) മിഹിരൻ   iii) ആദിത്യൻ   iv) സുധാംശു", options: ["ii മാത്രം ശരി", "i മാത്രം ശരി", "iii മാത്രം ശരി", "iv മാത്രം ശരി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'അടയുടെയുള്ളിലൊരു പെരുമ്പട' എന്ന കടങ്കഥ അർത്ഥമാക്കുന്നത് എന്തിനെയാണ് ?\ni) അടുപ്പ്   ii) തേനീച്ചകൂട്   iii) ചേന   iv) കൈതച്ചക്ക", options: ["iv മാത്രം ശരി", "i മാത്രം ശരി", "ii മാത്രം ശരി", "iii മാത്രം ശരി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "തെറ്റായ തർജ്ജമ ഏത് ?\ni) Black sheep of the family — കൂട്ടത്തിൽ കൊള്ളാത്തവൻ\nii) Kicked the bucket — മരണപ്പെട്ടു\niii) Eleventh hour — പതിനൊന്ന് മണി\niv) Red tape — ചുവപ്പുനാട", options: ["iii മാത്രം ശരി", "i മാത്രം ശരി", "ii മാത്രം ശരി", "iv മാത്രം ശരി"], correctOptionIndex: 1 },
  // Q86–Q95 (pages 231–233, NHRC/SHRC & RTI Act)
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ അംഗങ്ങളെ നിയമിക്കുന്ന പ്രക്രിയയിൽ പങ്കാളികൾ ആകുന്നവർ ആരൊക്കെയാണ് ?\n1) പ്രധാനമന്ത്രി\n2) രാഷ്ട്രപതി\n3) കേന്ദ്ര നിയമ മന്ത്രി\n4) കേന്ദ്ര ആഭ്യന്തര മന്ത്രി", options: ["ഒന്നും രണ്ടും നാലും", "ഒന്നും രണ്ടും", "ഒന്നും രണ്ടും മൂന്നും", "ഒന്നും രണ്ടും മൂന്നും നാലും"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷനുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏതാണ് ?\n1) അംഗങ്ങളുടെ കാലാവധി 5 വർഷമോ അല്ലെങ്കിൽ 70 വയസ്സോ, ഇതിൽ ഇതാണോ ആദ്യം.\n2) കമ്മീഷൻ അംഗങ്ങളെ നിയമിക്കുന്നതും നീക്കം ചെയ്യുന്നതും ഗവർണ്ണർ ആണ്.\n3) അംഗങ്ങളെ തിരഞ്ഞെടുക്കുന്ന കമ്മിറ്റിയിൽ നിയമസഭ സ്പീക്കർ അംഗമാണ്.\n4) അംഗങ്ങൾക്ക് പുനർ നിയമനത്തിന് അർഹതയില്ല.", options: ["ഒന്ന് മാത്രം", "മൂന്ന് മാത്രം", "ഒന്നും രണ്ടും മൂന്നും ശരി", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ നിലവിൽ വന്നത് എന്നാണ് ?", options: ["13 ഒക്ടോബർ 1998", "15 ഡിസംബർ 1998", "12 ഒക്ടോബർ 1993", "11 ഡിസംബർ 1998"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "നിലവിലെ ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർപേഴ്സൺ ആരാണ് ?", options: ["ജസ്റ്റിസ് ആന്റണി ഡൊമനിക്", "ജസ്റ്റിസ് അരുൺ കുമാർ മിശ്ര", "ജസ്റ്റിസ് എച്ച്. എൽ. ദത്തു", "ജസ്റ്റിസ് ഉദയ് ഉമേഷ് ലളിത്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷനെ സംബന്ധിച്ച് തെറ്റായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏതാണ് ?\n1) വിരമിച്ച സുപ്രീം കോടതി ചീഫ് ജസ്റ്റിസിന് മാത്രമേ കമ്മീഷൻ അദ്ധ്യക്ഷൻ ആകാൻ കഴിയുകയുള്ളൂ.\n2) ഒരു സ്റ്റാറ്റ്യൂട്ടറി ബോഡിയാണ്.\n3) കമ്മീഷന് 5 ഡിവിഷനുകളാണുള്ളത്.\n4) ശ്രീ. രാജീവ് ജെയിൻ നിലവിലെ കമ്മീഷനിൽ അംഗമാണ്.", options: ["ഒന്നും നാലും മാത്രം", "ഒന്ന് മാത്രം", "രണ്ട് മാത്രം", "ഒന്നും രണ്ടും മൂന്നും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമം 2005 നിലവിൽ വന്നപ്പോൾ റദ്ദാക്കപ്പെട്ട നിയമം ഏത് ?", options: ["ഫ്രീഡം ഓഫ് ഇൻഫർമേഷൻ ആക്ട്, 1995", "ഫ്രീഡം ഓഫ് ഇൻഫർമേഷൻ ആക്ട്, 2002", "ഫ്രീഡം ഓഫ് ഇൻഫർമേഷൻ ആക്ട്, 1976", "ഫ്രീഡം ഓഫ് ഇൻഫർമേഷൻ ആക്ട്, 2001"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര വിവരാവകാശ കമ്മീഷനിലെ അംഗങ്ങളുടെ നിയമനവുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\n1) അംഗങ്ങളെ നിയമിക്കുന്നത് രാഷ്ട്രപതിയാണ്.\n2) 5 പേരടങ്ങുന്ന ഒരു കമ്മിറ്റിയാണ് അംഗങ്ങളുടെ പേരുകൾ രാഷ്ട്രപതിയ്ക്ക് ശുപാർശ ചെയ്യുന്നത്.\n3) ഈ കമ്മിറ്റിയുടെ അദ്ധ്യക്ഷൻ പ്രധാനമന്ത്രിയാണ്.\n4) ലോക സഭയുടെ പ്രതിപക്ഷ നേതാവ് ഇതിൽ അംഗമാണ്.", options: ["ഒന്നും രണ്ടും മാത്രം", "ഒന്നും രണ്ടും നാലും", "ഒന്നും മൂന്നും നാലും", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2019-ലെ ഭേദഗതി പ്രകാരം സംസ്ഥാന വിവരാവകാശ കമ്മീഷണറുടെ ഔദ്യോഗിക കാലാവധി എത്രയാണ് ?", options: ["4 വർഷം അല്ലെങ്കിൽ 60 വയസ്സ് പൂർത്തിയാകുന്നത് വരെ", "5 വർഷം അല്ലെങ്കിൽ 65 വയസ്സ് പൂർത്തിയാകുന്നത് വരെ", "6 വർഷം അല്ലെങ്കിൽ 65 വയസ്സ് പൂർത്തിയാകുന്നത് വരെ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംസ്ഥാനത്തെ നിലവിലെ മുഖ്യ വിവരാവകാശ കമ്മീഷണർ ആരാണ് ?", options: ["വിശ്വാസ് മേഹ്ത", "വിൻസൻ എം. പോൾ", "ടോം ജോസ്", "ഭരത് ഭൂഷൺ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമത്തിന് കീഴിൽ പൊതു അധികാര സ്ഥാനം എന്നതിൽ എന്തൊക്കെ ഉൾപ്പെടുന്നു ?\n1) സർക്കാർ ഓഫീസുകൾ\n2) ഐ. എസ്. ആർ. ഓ.\n3) ഭാരത് പെട്രോളിയം കോർപ്പറേഷൻ\n4) സ്റ്റേറ്റ് ബാങ്ക് ഓഫ് ഇന്ത്യ", options: ["ഒന്നും മൂന്നും മാത്രം", "ഒന്നും നാലും മാത്രം", "ഒന്നും രണ്ടും മൂന്നും മാത്രം", "ഒന്നും രണ്ടും മൂന്നും നാലും"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC Female APO / 10th Mains 2023 (215/2023-M)",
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
