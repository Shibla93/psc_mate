import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC LDC Mains 2021 (117/2021-M Final Key)";
const EXAM_YEAR = 2021;
const MOCK_TEST_TITLE =
  "LDC Mains 2021 (117/2021-M) — Official PYQ Mock Test (100 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 39–52, Code A).
// Post: Lower Division Clerk - Various (20-Nov-2021).
// Official Final Answer Key (page 52, Code A). Duration: 75 min.
// Zero deleted questions — all 100 official questions included.
const QUESTIONS = [
  // Q1–Q19 (pages 39–40)
  { subjectCode: "general-knowledge", questionMl: "സമുദ്രനിരപ്പിൽ നിന്ന് ഏകദേശം 75 മീറ്ററിൽ കൂടുതൽ ഉയരമുള്ള കേരളത്തിന്റെ ഭൂപ്രദേശം.", options: ["ഇടനാട്", "മലനാട്", "തീരപ്രദേശം", "സമതലം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മലബാർ കലാപത്തിന്റെ ഭാഗമായി നടന്ന പ്രധാന സംഭവം ?\n1) പൂക്കോട്ടൂർ യുദ്ധം\n2) കുളച്ചൽ യുദ്ധം\n3) കുറച്യർ യുദ്ധം\n4) ചാന്നാർ ലഹള", options: ["1, 2", "2, 3", "3, 4", "1"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പടിഞ്ഞാറോട്ടൊഴുകുന്ന ഉപദ്വീപീയ നദികൾ.", options: ["മഹാനദി, ഗോദാവരി", "കൃഷ്ണ, കാവേരി", "നർമ്മദ, താപ്തി", "സോൺ, ചമ്പൽ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ആദ്യത്തെ അന്റാർട്ടിക് ഗവേഷണ കേന്ദ്രം.", options: ["മൈത്രി", "ഭാരതി", "ഹിമാദ്രി", "ദക്ഷിണഗംഗോത്രി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സിക്കിമിനെയും ടിബറ്റിനെയും തമ്മിൽ ബന്ധിപ്പിക്കുന്ന ചുരം.", options: ["നാഥുലാചുരം", "ലിപുലേഖ്യചുരം", "ഷിപ്കിലാചുരം", "സോജിലാചുരം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ത്രികക്ഷിസൗഹാർദ്ദത്തിൽ ഉൾപ്പെട്ടിരുന്ന രാജ്യങ്ങൾ.\n1) ജർമ്മനി, ആസ്ട്രിയ ഹംഗറി, ഇറ്റലി\n2) ഇംഗ്ലണ്ട്, ഫ്രാൻസ്, റഷ്യ\n3) ജർമ്മനി, ഇറ്റലി, ജപ്പാൻ\n4) ഇംഗ്ലണ്ട്, ഫ്രാൻസ്, ചൈന", options: ["1, 2", "2, 3", "2", "3, 4"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ധരാതലീയ ഭൂപടങ്ങളുടെ ഡിഗ്രിഷീറ്റുകളുടെ അക്ഷാംശ രേഖാംശ വ്യാപ്തി എത്ര ?", options: ["4 ഡിഗ്രി അക്ഷാംശ-രേഖാംശ വ്യാപ്തി", "1 ഡിഗ്രി അക്ഷാംശ-രേഖാംശ വ്യാപ്തി", "15 ഡിഗ്രി അക്ഷാംശ-രേഖാംശ വ്യാപ്തി", "10 ഡിഗ്രി അക്ഷാംശ-രേഖാംശ വ്യാപ്തി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നിബന്ധമാല എന്ന ദേശാഭിമാന ബോധം തുളുമ്പുന്ന കൃതി ഏതു ഭാഷയിൽ രചിക്കപ്പെട്ടതാണ് ?", options: ["ഉർദു", "മറാത്തി", "ബംഗാളി", "ഹിന്ദി"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "പുതിയതായി പശ്ചിമഘട്ടത്തിൽ നിന്ന് കണ്ടെത്തിയ തവളയിനത്തിന്റെ പേരെന്ത് ?", options: ["മൺവെട്ടിക്കാലൻ", "മിനർവാര്യപെന്റാലി", "ഗോലിയാത്ത് തവള", "ടെക്സസ് തവള"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ധാന്യ എ.ടി.എം. പ്രവർത്തിച്ചു തുടങ്ങിയത് എവിടെ ?", options: ["മുംബൈ", "ബംഗാൾ", "ഗുരുഗ്രാം", "തിരുവനന്തപുരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സൂര്യതാപം ഭൂമിയിലെത്തുന്ന രീതിയേത് ?", options: ["അഭിവഹനം", "വികിരണം", "സംവഹനം", "ചാലനം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നിസഹകരണ സമരത്തിന്റെ പ്രഖ്യാപിത ആശയങ്ങളിൽ ഉൾപ്പെടാത്തത് ?", options: ["നികുതി നൽകാതിരിക്കുക", "തിരഞ്ഞെടുപ്പുകൾ ബഹിഷ്കരിക്കുക", "കൃഷിയിടങ്ങൾ തരിശിടുക", "ബ്രിട്ടീഷ് പുരസ്കാരങ്ങൾ തിരികെ നൽകുക"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു രാജ്യത്തിന്റെ ധനകാര്യ അതോറിറ്റിയാണ് ആ രാജ്യത്തിന്റെ കറൻസിയുടെ വിനിമയ നിരക്ക് നിശ്ചയിക്കുന്നതെങ്കിൽ അതിനു പറയുന്ന പേര്.", options: ["സ്ഥിര വിനിമയ നിരക്ക്", "അയവുള്ള വിനിമയ നിരക്ക്", "മാനേജ്ഡ് ഫ്ലോട്ടിംഗ്", "ഇതൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏത് പഞ്ചവത്സര പദ്ധതിക്കാലത്താണ് ഖാദി ഗ്രാമവ്യവസായ കമ്മീഷൻ സ്ഥാപിതമായത് ?", options: ["ഒന്നാം പഞ്ചവത്സര പദ്ധതി", "രണ്ടാം പഞ്ചവത്സര പദ്ധതി", "മൂന്നാം പഞ്ചവത്സര പദ്ധതി", "നാലാം പഞ്ചവത്സര പദ്ധതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഏറ്റവുമധികം ബോക്സൈറ്റ് ഉല്പാദിപ്പിക്കുന്നത് താഴെപ്പറയുന്നവയിൽ ഏതു സംസ്ഥാനമാണ് ?", options: ["ഒഡീഷ", "ജാർഖണ്ഡ്", "ഗുജറാത്ത്", "ബീഹാർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "WTO (ലോകവ്യാപാര സംഘടന) സ്ഥാപിതമായ വർഷം.", options: ["1944", "1948", "1995", "1998"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ സ്വയം തൊഴിൽ പദ്ധതി ഏത് ?", options: ["ആം ആദ്മി ബീമാ യോജന", "പ്രധാനമന്ത്രി ഗ്രാമസഡക് യോജന", "പ്രധാനമന്ത്രി ഗ്രാമോദയ യോജന", "സ്വർണ്ണജയന്തി ഗ്രാമ സ്വരോസ്ഗാർ യോജന"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "നീതി ആയോഗിന്റെ ഇപ്പോഴത്തെ ഉപാധ്യക്ഷൻ ആര് ?", options: ["സിന്ധു ശ്രീ ഖുള്ളർ", "രാജീവ് കുമാർ", "നരേന്ദ്രമോദി", "അരവിന്ദ് പനഗരിയ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2019-2020 വർഷത്തിൽ ഇന്ത്യയിലെ കൂട്ടിച്ചേർത്ത മൊത്തം മൂല്യത്തിലേക്കുള്ള (Gross Value Added) കാർഷിക മേഖലയുടെ സംഭാവന ഏകദേശം എത്ര ശതമാനമായിരുന്നു ?", options: ["24%", "12%", "27%", "18%"], correctOptionIndex: 3 },
  // Q20–Q44 (pages 41–44)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനാ അനുച്ഛേദം 25 മുതൽ 28 വരെയുള്ള ഭാഗങ്ങളിൽ ഏത് മൗലികാവകാശത്തെക്കുറിച്ചാണ് പ്രതിപാദിക്കുന്നത് ?", options: ["മതസ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം", "സമത്വത്തിനുള്ള അവകാശം", "ഭരണഘടനാപരമായ പരിഹാരം കാണാനുള്ള അവകാശം", "സാംസ്കാരികവും വിദ്യാഭ്യാസപരവുമായ അവകാശങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സ്റ്റേറ്റ് ഇലക്ഷൻ കമ്മീഷണർ നിയമനവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏവ ?\n1) സ്റ്റേറ്റ് ഇലക്ഷൻ കമ്മീഷണറെ നിയമിക്കുന്നത് ഗവർണർ ആണ്.\n2) സ്റ്റേറ്റ് ഇലക്ഷൻ കമ്മീഷണറെ നിയമിക്കുന്നത് രാഷ്ട്രപതിയാണ്.\n3) കാലാവധി 65 വയസ്സ് തികയുന്നത്വരെയോ അല്ലെങ്കിൽ പരമാവധി 5 വർഷമോ ആകുന്നു.\n4) ഇന്ത്യൻ ഭരണഘടനാ അനുച്ഛേദം 243K വകുപ്പ് ഒന്ന് പ്രകാരമാണ് സ്റ്റേറ്റ് ഇലക്ഷൻ കമ്മീഷണറെ നിയമിക്കുന്നത്.", options: ["രണ്ടും മൂന്നും", "ഒന്നും മൂന്നും നാലും", "രണ്ടും മൂന്നും നാലും", "രണ്ടും നാലും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേരള കൃഷിവകുപ്പിനു കീഴിലുള്ള സംസ്ഥാന കീടനീരീക്ഷണ കേന്ദ്രം (Kerala Centre for Pest Management) സ്ഥിതി ചെയ്യുന്നത് ഏത് ജില്ലയിലാണ് ?", options: ["കണ്ണൂർ", "ആലപ്പുഴ", "തൃശ്ശൂർ", "കൊല്ലം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ഭരണഘടനാസ്ഥാപനം അല്ലാത്തത് ഏത് ?\n1) കേരളാ പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ\n2) സംസ്ഥാന ധനകാര്യ കമ്മീഷൻ\n3) സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ\n4) സംസ്ഥാന വിവരാവകാശ കമ്മീഷൻ", options: ["രണ്ടും മൂന്നും", "ഒന്നും രണ്ടും", "മൂന്നും നാലും", "ഒന്നും നാലും"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "നിലവിലെ കേരള സാമൂഹ്യനീതിവകുപ്പ് മന്ത്രിയാര് ?", options: ["ശ്രീമതി ചിഞ്ചുറാണി", "ശ്രീമതി വീണാ ജോർജ്", "ആർ. ബിന്ദു", "ശ്രീ. കെ. രാജൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ നിലവിലെ മുൻസിപ്പൽ കോർപ്പറേഷൻ വനിതാമേയർമാർ എത്ര ?", options: ["5", "6", "4", "3"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ സംസ്ഥാന ഗവർണ്ണറായി നിയമിക്കപ്പെടുന്നതിനുള്ള യോഗ്യതകൾ വിവരിക്കുന്ന ഭരണഘടനാ ആർട്ടിക്കിൾ ഏത് ?", options: ["158", "157", "156", "155"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ സാർവ്വത്രിക പ്രായപൂർത്തിവോട്ടവകാശവുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുത്തവയിൽ ശരിയായ പ്രസ്താവനകൾ ഏവ ?\n1) 1950 ജനുവരി 26 ന് ഭരണഘടന നിലവിൽ വന്നതു മുതൽ സാർവ്വത്രിക പ്രായപൂർത്തി വോട്ടവകാശം നിലവിൽ വന്നു.\n2) ഭരണഘടന അനുച്ഛേദം 327 സാർവ്വത്രിക പ്രായപൂർത്തി വോട്ടവകാശത്തെ പരാമർശിക്കുന്നു.\n3) 1989 ലെ 61-ാം ഭരണഘടനാ ഭേദഗതി പ്രകാരം വോട്ടിംഗ് പ്രായം 21-ൽ നിന്ന് 18 ആയി കുറച്ചു.\n4) ജാതി-മത-വർഗ്ഗ-ഭാഷ-ലിംഗ-പ്രദേശ വ്യത്യാസങ്ങളില്ലാതെ പ്രായപൂർത്തിയായ എല്ലാവർക്കും തിരഞ്ഞെടുപ്പിൽ വോട്ട് ചെയ്യാനുള്ള അവകാശമാണ് സാർവ്വത്രിക പ്രായപൂർത്തിവോട്ടവകാശം.", options: ["ഒന്നും രണ്ടും നാലും", "രണ്ടും മൂന്നും നാലും", "മൂന്നും നാലും", "ഒന്നും മൂന്നും നാലും"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "നിലവിലെ ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർമാൻ ആര് ?", options: ["എച്ച്. എൽ. ദത്തു", "രേഖാശർമ്മ", "വിജയ് സബാല", "അരുൺ കുമാർ മിശ്ര"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കൂറുമാറ്റ നിരോധന നിയമവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏവ ?\n1) 52-ാം ഭരണഘടനാ ഭേദഗതി പ്രകാരം നിലവിൽ വന്നു.\n2) 1990-ൽ ആണ് നിലവിൽ വന്നത്.\n3) ഭരണഘടനയുടെ പത്താം ഷെഡ്യൂളിൽ ഉൾപ്പെടുത്തിയിരിക്കുന്നു.\n4) 107-ാം ഭരണഘടനാ അനുച്ഛേദത്തിൽ കൂറുമാറ്റ നിരോധന നിയമത്തെപ്പറ്റി പ്രതിപാദിക്കുന്നു.", options: ["ഒന്നും മൂന്നും", "ഒന്നും രണ്ടും മൂന്നും", "ഒന്നും മൂന്നും നാലും", "രണ്ടും മൂന്നും നാലും"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയല്ലാത്ത ജോഡികൾ ഏതെല്ലാം ?\n1) ഡോ. ബി. ആർ. അംബേദ്കർ – ഭരണഘടനാ ഡ്രാഫ്റ്റിംഗ് കമ്മറ്റിയുടെ ചെയർമാൻ\n2) ജവഹർലാൽ നെഹ്റു – ഭരണഘടനാ നിർമ്മാണ സഭയുടെ താൽക്കാലിക അധ്യക്ഷൻ\n3) ഡോ. രാജേന്ദ്രപ്രസാദ് – ഭരണഘടനാ നിർമ്മാണ സഭയുടെ അധ്യക്ഷൻ\n4) സച്ചിദാനന്ദ സിൻഹ – ഭരണഘടനയുടെ ആമുഖം എഴുതി", options: ["മൂന്നും നാലും", "ഒന്നും നാലും", "രണ്ടും നാലും", "ഒന്നും രണ്ടും"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സാമൂഹ്യനീതി വകുപ്പിന് കീഴിൽ പ്രവർത്തിക്കുന്ന 'ആശാഭവനു'മായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\n1) മാനസികരോഗം ഭേദമായിട്ടും ആരും ശുശ്രൂഷിക്കാൻ ഇല്ലാത്ത നിരാലംബരായി കഴിയുന്നവർക്കുള്ള സ്ഥാപനം.\n2) വയോജനങ്ങളെ പകൽ സമയങ്ങളിൽ പരിപാലിക്കുന്ന കേന്ദ്രം.\n3) വൃദ്ധരും അംഗപരിമിതരുമായ നിരാലംബരെ സംരക്ഷിക്കുന്നതിനുള്ള സ്ഥാപനം.\n4) വികലാംഗരെ സംരക്ഷിക്കുന്ന കേന്ദ്രം.", options: ["ഒന്നും നാലും", "മൂന്ന് മാത്രം", "ഒന്ന് മാത്രം", "രണ്ടും മൂന്നും"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിൽ പൗരത്വം വിശദീകരിക്കുന്ന ആർട്ടിക്കിൾ ഏത് ?", options: ["12 മുതൽ 18 വരെ", "5 മുതൽ 11 വരെ", "1 മുതൽ 4 വരെ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവരിൽ കേരള ദുരന്ത നിവാരണ അതോറിറ്റിയിൽ മെമ്പറല്ലാത്തത് ?\n1) മുഖ്യമന്ത്രി\n2) റവന്യൂവകുപ്പ് മന്ത്രി\n3) ആരോഗ്യവകുപ്പ് മന്ത്രി\n4) കൃഷിവകുപ്പ് മന്ത്രി", options: ["രണ്ടും നാലും", "നാല് മാത്രം", "മൂന്നും നാലും", "മൂന്ന് മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഫേനത്തെ ആവരണം ചെയ്ത് കാണുന്ന സവിശേഷ സ്തരം ഏത് ?", options: ["ക്രോമോപ്ലാസ്റ്റ്", "ഫേനാവരണം", "ക്ലോറോപ്ലാസ്റ്റ്", "ടോണോപ്ലാസ്റ്റ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ദഹനത്തിന് വിധേയമാകാത്ത പോഷകഘടകം ഏത് ?", options: ["പ്രോട്ടീൻ", "കൊഴുപ്പ്", "ധാതുക്കൾ", "ധാന്യകം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന പ്രസ്താവനകളിൽ നിന്നും ശരിയുത്തരം തെരഞ്ഞെടുക്കുക.\n1) ക്രമഭംഗത്തിൽ മാതൃകോശം വിഭജിച്ച് രണ്ട് പുത്രികാകോശങ്ങൾ രൂപപ്പെടുന്നു.\n2) ക്രമഭംഗം ശരീരകോശങ്ങളിൽ വെച്ച് നടക്കുന്നു.\n3) ഊനഭംഗത്തിൽ മാതൃകോശം വിഭജിച്ച് രണ്ടു പുത്രികാകോശങ്ങൾ രൂപപ്പെടുന്നു.\n4) ഊനഭംഗം ബീജകോശങ്ങളിൽ വെച്ച് നടക്കുന്നു.", options: ["1, 2, 3, 4 ശരി", "1, 2, 3 ശരി", "2, 3, 4 ശരി", "1, 2, 4 ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാരിന്റെ “ദിശ (DISHA)” ഹെൽപ്‌ലൈൻ നമ്പർ ഏത് ?", options: ["1066", "1076", "1058", "1056"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "KASP വിപുലീകരിക്കുക.", options: ["കേരള ആരോഗ്യ സുരക്ഷാ പദ്ധതി", "കാരുണ്യ ആരോഗ്യ സുരക്ഷാ പദ്ധതി", "കേരളാ ആരോഗ്യ സേവന പദ്ധതി", "കാരുണ്യ ആരോഗ്യ സേവന പദ്ധതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "“പാപ്പ് സ്മിയർ ടെസ്റ്റ്” (Pap Smear Test) താഴെ പറയുന്നവയിൽ ഏത് ക്യാൻസർ തിരിച്ചറിയാനുള്ള പരിശോധന ആണ് ?", options: ["ശ്വാസ കോശാർബ്ബുദം", "സ്തനാർബ്ബുദം", "ഗർഭാശയമുഖ അർബ്ബുദം", "വായിൽ ഉണ്ടാകുന്ന അർബ്ബുദം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിഷൻ 2020 (Vision 2020) താഴെ പറയുന്നവയിൽ ഏത് അസുഖവുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["Blindness", "Deafness", "Mental illness", "Covid-19"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മലമ്പനിയ്ക്ക് കാരണമാകുന്ന സൂക്ഷ്മാണു ജീവി ?", options: ["വൈറസ്", "ബാക്ടീരിയ", "പ്രോട്ടോസോവ", "അമീബ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ലോഹങ്ങളുടെ ക്രിയാശീലശ്രേണിയുമായി ബന്ധപ്പെട്ട ചുവടെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ തെറ്റായ പ്രസ്താവന ഏതാണ് ?", options: ["ക്രിയാശീല ശ്രേണിയിൽ മുകളിൽ നിന്ന് താഴേക്ക് വരുന്നതോറും ലോഹങ്ങളുടെ ക്രിയാശീലം കൂടി വരുന്നു", "ക്രിയാശീലം കൂടിയ ലോഹങ്ങൾക്ക് ക്രിയാശീലം കുറഞ്ഞ ലോഹങ്ങളെ അവയുടെ ലവണ ലായനിയിൽ നിന്ന് ആദേശം ചെയ്യാൻ കഴിയും", "ക്രിയാശീല ശ്രേണിയിൽ ഹൈഡ്രജനു മുകളിലായി വരുന്ന ലോഹങ്ങൾ നേർപ്പിച്ച ആസിഡുമായി പ്രവർത്തിച്ച് ഹൈഡ്രജനെ ആദേശം ചെയ്യുന്നവയാണ്", "ക്രിയാശീല ശ്രേണിയിൽ ഹൈഡ്രജനു താഴെയായി വരുന്ന ലോഹങ്ങൾ നേർപ്പിച്ച ആസിഡുമായി പ്രവർത്തിക്കാത്തവയുമാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വജ്രത്തെ കുറിച്ച് ചുവടെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏവ ?\n1) കാർബണിന്റെ ഏറ്റവും കാഠിന്യമുള്ള രൂപാന്തരമാണ് വജ്രം.\n2) വജ്രം വൈദ്യുത ചാലകമാണ്.\n3) വജ്രത്തിന് ഉയർന്ന താപചാലകതയുണ്ട്.\n4) വജ്രത്തിന് താഴ്ന്ന അപവർത്തനാങ്കമാണ് ഉള്ളത്.", options: ["1 & 2", "1 & 3", "2 & 3", "2 & 4"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മൂലകങ്ങളുടെ ആവർത്തനപട്ടികയും ഇലക്ട്രോൺ വിന്യാസവുമായി ബന്ധപ്പെട്ട് താഴെ കൊടുത്തിരിക്കുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏവ ?\n1) d സബ് ഷെല്ലിൽ പരമാവധി ഉൾക്കൊള്ളുന്ന ഇലക്ട്രോണുകളുടെ എണ്ണം 10 ആണ്.\n2) എല്ലാ s ബ്ലോക്ക് മൂലകങ്ങളും ലോഹങ്ങളാണ്.\n3) d ബ്ലോക്ക് മൂലകങ്ങളെ സംക്രമണമൂലകങ്ങൾ എന്നുവിളിക്കുന്നു.\n4) ന്യൂക്ലിയസിൽ നിന്നുള്ള അകലം കൂടുംതോറും ഇലക്ട്രോണുകളുടെ ഊർജ്ജം കുറഞ്ഞു വരുന്നു.", options: ["2 & 3", "1 & 2", "1 & 3", "2 & 4"], correctOptionIndex: 2 },
  // Q45–Q71 (pages 45–48)
  { subjectCode: "current-affairs", questionMl: "2020-ലെ രസതന്ത്രത്തിനുള്ള നൊബേൽ പുരസ്കാരം രണ്ട് വനിതാ ശാസ്ത്രജ്ഞരായ ഇമ്മാനുവേൽ കാർപ്പെന്റിയർ (Emmanuelle Charpentier) ജന്നിഫർ എ. ദൗഡ്ന (Jennifer A. Doudna) എന്നിവർക്കാണ് ലഭിച്ചത്. ഇവർക്ക് ഈ പുരസ്കാരം ലഭിക്കാൻ സഹായിച്ച കണ്ടെത്തൽ/നേട്ടം എന്താണ് ?", options: ["ലിഥിയം അയൺ ബാറ്ററി വികസിപ്പിച്ചതിന്", "ക്രിസ്പെർ/കാസ് 9 (CRISPR/Cas 9) ജീൻ എഡിറ്റിങ് വിദ്യ വികസിപ്പിച്ചതിന്", "ബാക്ടീരിയോഫാഗുകൾ, എൻസൈമുകളുടെ പരിണാമം എന്നിവയിൽ നടത്തിയ ഗവേഷണം", "ഇതൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "വജ്രത്തിന്റെ കാഠിന്യമുള്ള ഒരു ഗ്ലാസ്സ് ഒരു രാജ്യത്തെ ഗവേഷകർ വികസിപ്പിക്കുകയുണ്ടായി. എ എം ത്രീ (AM III) എന്ന് പേരു നൽകിയിരിക്കുന്ന ഈ ഗ്ലാസ്സ് ഏത് രാജ്യമാണ് വികസിപ്പിച്ചത് ?", options: ["ഇന്ത്യ", "ഫ്രാൻസ്", "ബ്രിട്ടൻ", "ചൈന"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ ഏതിനൊക്കെയാണ് മനുഷ്യന്റെ ശ്രവണ പരിധിയേക്കാൾ താഴ്ന്ന ആവൃത്തിയിലുള്ള ശബ്ദം ശ്രവിക്കാൻ കഴിയുക ?\n1) നായ\n2) പ്രാവ്\n3) ആന\n4) വവ്വാൽ", options: ["2 & 4", "2 & 3", "2, 3, & 4", "1 & 4"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വസ്തുവിന്റെ താപനിലയുമായി ബന്ധപ്പെട്ട ചില പ്രസ്താവനകൾ നൽകിയിരിക്കുന്നു. ഇവയിൽ ശരിയായവ ഏവ ?\n1) ഒരു വസ്തുവിലെ തന്മാത്രകളുടെ ആകെ ഗതികോർജ്ജത്തിന്റെ അളവാണ് താപനില.\n2) ഒരു വസ്തുവിലെ തന്മാത്രകളുടെ ശരാശരി ഗതികോർജ്ജത്തിന്റെ അളവ് സൂചിപ്പിക്കുന്ന ആനുപാതിക സംഖ്യയാണ് അതിന്റെ താപനില.\n3) താപ നിലയുടെ SI യൂണിറ്റ് ജൂൾ ആണ്.\n4) താപനിലകളിലെ വ്യത്യാസം മൂലമാണ് ഒരിടത്ത് നിന്ന് മറ്റൊരിടത്തേക്ക് താപോർജ്ജം ഒഴുകുന്നത്.", options: ["1 & 4", "2, 3 & 4", "1, 3 & 4", "2 & 4"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു റിയർവ്യൂ മിററിന്റെ (Rearview Mirror) വക്രതാആരം 12 മീറ്ററാണെങ്കിൽ അതിന്റെ ഫോക്കസ് ദൂരം എത്ര ?", options: ["6 മീറ്റർ", "24 മീറ്റർ", "3 മീറ്റർ", "9 മീറ്റർ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2021-ൽ ഇന്ത്യയുടെ പോളാർ സാറ്റലൈറ്റ് ലോഞ്ച് വെഹിക്കിൾ (PSLV-C51) വിക്ഷേപിച്ച ‘അമസോണിയ1’ എന്ന ഉപഗ്രഹം ഏതു രാജ്യത്തിന്റെതാണ് ?", options: ["കാനഡ", "ബ്രിട്ടൻ", "ബ്രസീൽ", "ഫ്രാൻസ്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2020-ലെ ഭൗതികശാസ്ത്രത്തിനുള്ള നൊബേൽ സമ്മാനത്തിനു മൂന്നുപേരാണ് അർഹരായത്. ഇവരിലൊരാളായ റോജർ പെൻറോസിന്റെ ഏത് കണ്ടുപിടിത്തമാണ് അദ്ദേഹത്തെ ഇതിനർഹനാക്കിയത് ?", options: ["ആപേക്ഷികസിദ്ധാന്തം തമോഗർത്തങ്ങളുടെ രൂപീകരണത്തെ സഹായിക്കുന്നുവെന്ന് തെളിയിച്ചതിന്", "പ്രപഞ്ച മധ്യത്തിൽ നക്ഷത്രങ്ങളുടെ ഭ്രമണപഥങ്ങളെ നിയന്ത്രിക്കുന്ന അദൃശ്യമായ സൂപ്പർമാസീവ് എന്ന കൂറ്റൻ തമോഗർത്തങ്ങളെ തിരിച്ചറിഞ്ഞതിന്", "ലേസർ ഫിസിക്സിലെ കണ്ടുപിടിത്തത്തിന്", "ഇതൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കേരളകലാമണ്ഡലത്തിൽ നിന്നും തുള്ളൽ കലാരൂപം പഠിച്ചിറങ്ങിയ ആദ്യ വനിത ആര് ?", options: ["കലാമണ്ഡലം പത്മാവതി", "കലാമണ്ഡലം രേവതി", "കലാമണ്ഡലം പത്മ", "കലാമണ്ഡലം ദേവകി"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ലോക പുരുഷ ഫുട്ബോൾ റാങ്കിംഗിൽ 2021 ആഗസ്റ്റ് മാസം അടിസ്ഥാനത്തിൽ ഇന്ത്യയുടെ സ്ഥാനം എത്ര ?", options: ["102", "92", "113", "105"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ നൽകിയ പ്രസ്താവനകളിൽ ദ്രോണാചാര്യ അവാർഡിനെ സംബന്ധിച്ച് തെറ്റായത് ഏത് ?", options: ["ഒ. എം. നമ്പ്യാർക്ക് 1985-ലാണ് ദ്രോണാചാര്യ അവാർഡ് ലഭിച്ചത്", "ക്രിക്കറ്റിൽ ആദ്യമായി ദ്രോണാചാര്യ ലഭിച്ചത് രമാകാന്ത് അച്‌രേക്കർക്കാണ്", "ആദ്യമായി ഫുട്ബോളിൽ ദ്രോണാചാര്യ ലഭിച്ചത് സയ്യിദ് നയീമുദ്ദീനാണ്", "ആദ്യമായി ഹോക്കിയിൽ ദ്രോണാചാര്യ അവാർഡ് ലഭിക്കുന്നത് 2000-ലാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മലയാളത്തിലെ ആദ്യത്തെ പ്രശസ്ത നിഘണ്ടുവായ സമസ്ത വിജ്ഞാന ഗ്രന്ഥാവലി എഴുതിയത് ആരാണ് ?", options: ["G. പത്മനാഭപിള്ള", "മാത്യു എം. കുഴിവേലി", "ആർ. ഈശ്വരപിള്ള", "വെട്ടം മാണി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്ത പ്രസ്താവനകളിൽ ഏതാണ് കവി. ഒ. എൻ. വി. കുറുപ്പിനെ സംബന്ധിച്ചതിൽ ശരിയല്ലാത്തത് ?", options: ["അദ്ദേഹത്തിന് ജ്ഞാനപീഠം അവാർഡ് ലഭിച്ചത് 2008 ലാണ്", "അദ്ദേഹത്തിന് പദ്മശ്രീ അവാർഡ് ലഭിച്ചത് 1998 ലാണ്", "അദ്ദേഹത്തിന് പത്മവിഭൂഷൺ അവാർഡ് ലഭിച്ചത് 2011 ലാണ്", "അദ്ദേഹത്തിന് എഴുത്തച്ഛൻ പുരസ്കാരം ലഭിച്ചത് 2007 ലാണ്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2021-ലെ ഏറ്റവും മികച്ച ഡോക്യുമെന്ററി (ഫീച്ചർ) ക്കുള്ള ഓസ്കാർ അവാർഡ് നേടിയ ഡോക്യുമെന്ററി ഏത് ?", options: ["കളക്ടീവ്", "ടൈം", "ദി മോൾ ഏജന്റ്", "മൈ ഒക്ടോപസ് ടീച്ചർ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "താഴെ നൽകിയ പ്രസ്താവനകളിൽ 2020 ടോക്യോ ഒളിമ്പിക്സിനെ സംബന്ധിച്ച് ശരിയല്ലാത്തത് ഏത് ?", options: ["പുരുഷഹോക്കിയിൽ സ്വർണ്ണം നേടിയത് ബൽജിയം ആണ്", "വനിതാ ഫുട്ബോളിൽ സ്വർണ്ണം നേടിയത് കാനഡ ആണ്", "പുരുഷ വോളിബോളിൽ സ്വർണ്ണം നേടിയത് അമേരിക്കയാണ്", "വനിതാ ഹോക്കിയിൽ സ്വർണ്ണം നേടിയത് നെതർലാന്റ്സ് ആണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വെബ് പേജുകളിലെ കീവേഡുകളെ കണ്ടുപിടിക്കാൻ സെർച്ച് എഞ്ചിൻ വെബ്സൈറ്റുകൾ ഉപയോഗിക്കുന്ന പ്രോഗ്രാം.", options: ["URL", "സ്പൈഡർ", "ബ്രൗസർ", "ഫയർവാൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സ്വകാര്യതയുടെ ലംഘനവുമായി ബന്ധപ്പെട്ട ഐ.ടി. ആക്ട് 2000-ലെ സെക്ഷൻ.", options: ["66B", "66D", "66E", "66F"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ നോൻ-ഇംപാക്റ്റ് പ്രിന്റർ ഏത് ?\n1) ഡോട്ട് മെട്രിക്സ് പ്രിന്റർ\n2) ഇങ്ക്ജെറ്റ് പ്രിന്റർ\n3) ലേസർ പ്രിന്റർ", options: ["1 മാത്രം", "3 മാത്രം", "1 & 2 മാത്രം", "2 & 3 മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരള ഡിജിറ്റൽ സർവകലാശാലയുടെ പ്രഥമ വൈസ് ചാൻസലർ.", options: ["ഡോ. സജി ഗോപിനാഥ്", "ആരിഫ് മുഹമ്മദ് ഖാൻ", "ഡോ. വി. പി. മഹാദേവൻ പിള്ളൈ", "ഡോ. സാബു തോമസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒന്നു മുതൽ പന്ത്രണ്ട് വരെയുള്ള ക്ലാസ്സുകൾക്കാവശ്യമായ ഡിജിറ്റൽ പഠന വിഭവങ്ങൾ സമാഹരിച്ചിട്ടുള്ള KITE ന്റെ പോർട്ടൽ.", options: ["സമേതം", "സമ്പൂർണ്ണ", "സമഗ്ര", "കൂൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര സർക്കാർ സ്ഥാപിതമായ രഹസ്യാന്വേഷണ സുരക്ഷാ സംഘടനകളുമായി ബന്ധപ്പെട്ട വിവരാവകാശ നിയമത്തിലെ വ്യവസ്ഥയിൽ ഏതാണ് ശരി ഉത്തരം ?", options: ["വിവരാവകാശ നിയമം ബാധകമാണ്", "അഴിമതി ആരോപണങ്ങളും മനുഷ്യാവകാശ ലംഘനങ്ങളും സംബന്ധിച്ച വിവരങ്ങൾക്ക് വിവരാവകാശ നിയമം ബാധകമാണ്", "മനുഷ്യാവകാശ ലംഘനങ്ങൾ സംബന്ധിച്ച വിവരങ്ങൾക്ക് വിവരാവകാശ നിയമം ബാധകമാണ്", "വിവരാവകാശ നിയമം ബാധകമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2019-ലെ ഉപഭോക്തൃ സംരക്ഷണ നിയമപ്രകാരം പരാതി നൽകേണ്ടത് ആരാണ് ?", options: ["ഉപഭോക്താവ്", "ഉപഭോക്താക്കളുടെ സന്നദ്ധ സംഘടന", "സർക്കാർ", "മുകളിൽ പറഞ്ഞവരിൽ ആർക്കും നൽകാവുന്നതാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1989-ലെ പട്ടിക ജാതി, പട്ടിക വർഗ്ഗ (അതിക്രമങ്ങൾ തടയൽ) നിയമത്തിന്റെ പ്രധാന ലക്ഷ്യം എന്താണ് ?", options: ["പട്ടികജാതി, പട്ടികവർഗ്ഗ വിഭാഗത്തിൽപ്പെട്ടവർക്കെതിരെയുള്ള കുറ്റകൃത്യങ്ങൾ തടയുക", "പട്ടികജാതി, പട്ടികവർഗ്ഗ വിഭാഗത്തിൽപ്പെട്ടവർക്കെതിരെയുള്ള കുറ്റകൃത്യങ്ങൾക്കു പ്രത്യേക കോടതികൾ സ്ഥാപിക്കുക", "പട്ടികജാതി, പട്ടികവർഗ്ഗ വിഭാഗത്തിൽ ഇരയാക്കപ്പെട്ടവരുടെ പുനരധിവാസം", "മുകളിൽ പറഞ്ഞവയെല്ലാം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "2005-ലെ ഗാർഹിക പീഡനത്തിൽ നിന്നുള്ള സ്ത്രീസംരക്ഷണ നിയമ പ്രകാരം ഗാർഹിക സംഭവങ്ങളുടെ റിപ്പോർട്ട് (ഡി. ഐ. ആർ) ഫയൽ ചെയ്യേണ്ടത് ആരാണ് ?", options: ["ബാധിക്കപ്പെട്ട സ്ത്രീ", "വക്കീൽ", "സംരക്ഷണ ഉദ്യോഗസ്ഥൻ", "ജില്ലാ കളക്ടർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "2007-ലെ മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും സംരക്ഷണവും ക്ഷേമവും നിയമപ്രകാരം “മുതിർന്ന പൗരൻ” എന്നാൽ", options: ["അറുപതു വയസ്സിലോ മുകളിലോ ഉള്ളവർ", "എഴുപതു വയസ്സിലോ മുകളിലോ ഉള്ളവർ", "അമ്പതു വയസ്സിലോ മുകളിലോ ഉള്ളവർ", "അറുപത്തിയഞ്ചു വയസ്സിലോ മുകളിലോ ഉള്ളവർ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർമാൻ ആരാണ് ?", options: ["എച്ച്. എൽ. ദത്തു", "അരുൺ കുമാർ മിശ്ര", "സെയ്യ്ദ് ഗയോറുൽ ഹസൻ റിസ്‌വി", "രോഹിങ്ടൺ നരിമാൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന വിവരാവകാശ കമ്മീഷണറുടെ നിയമനത്തിൽ പങ്കു വഹിക്കാത്തതാരാണ് ?", options: ["ഗവർണ്ണർ", "മുഖ്യമന്ത്രി", "ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ്", "ക്യാബിനറ്റ് മന്ത്രി"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "−4, −7, −10, ... എന്ന സമാന്തര ശ്രേണിയെ സംബന്ധിച്ച് രണ്ട് പ്രസ്താവനകൾ തന്നിരിക്കുന്നു. ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\nI) പൊതു വ്യത്യാസം −3 ആണ്.\nII) ബീജഗണിത രൂപം −3n + 1.", options: ["I ഉം II ഉം ശരിയാണ്", "I ശരിയും II തെറ്റുമാണ്", "I ഉം II ഉം തെറ്റാണ്", "I തെറ്റും II ശരിയുമാണ്"], correctOptionIndex: 1 },
  // Q72–Q90 (pages 49–50)
  { subjectCode: "arithmetic-mental-ability", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ഗുണനഫലം എണ്ണൽ സംഖ്യകൾ വരുന്ന ജോഡികൾ ഏവ ?\nI) √0.8, √20\nII) √0.8, √0.2\nIII) √30, √1.2\nIV) √0.08, √0.02", options: ["I ഉം II ഉം ശരിയാണ്", "III ഉം IV ഉം ശരിയാണ്", "I ഉം III ഉം ശരിയാണ്", "III ഉം II ഉം ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "|x − 2| + |x − 6| = 10 ആണെങ്കിൽ x ന്റെ വിലകൾ ഏവ ?", options: ["9, −9", "9, 1", "1, −9", "−1, 9"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "1/9 = 0.11111... ആണ്. എങ്കിൽ √(0.44444...) ന്റെ ഭിന്ന സംഖ്യാരൂപം എന്ത് ?", options: ["2/3", "4/3", "2/9", "4/9"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "P(x) = 2x² + 4x − 5 എന്ന ബഹുപദത്തെ സംബന്ധിച്ച് താഴെ തന്നിരിക്കുന്ന പ്രസ്താവന/പ്രസ്താവനകൾ ശരിയായത് എഴുതുക.\nI) P(−1) = 7 ആണ്.\nII) ഈ ബഹുപദത്തെ 2 കൊണ്ട് ഹരിച്ചാൽ ശിഷ്ടം 1 ആണ്.", options: ["I ഉം II ഉം ശരിയാണ്", "I ശരിയും II തെറ്റുമാണ്", "I ഉം II ഉം തെറ്റാണ്", "I തെറ്റും II ശരിയുമാണ്"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ സർക്കാർ സർവ്വീസിൽ നിന്ന് 31/3/2021ൽ വിരമിച്ചു. അയാൾ 25/09/2000-ത്തിൽ സർവ്വീസ് ആരംഭിച്ചുവെങ്കിൽ ആകെ സർവ്വീസ് എത്ര വർഷം എത്ര മാസം എത്ര ദിവസം ആയിരിക്കും ?", options: ["20 വർഷം 6 മാസം 7 ദിവസം", "20 വർഷം 5 മാസം 7 ദിവസം", "20 വർഷം 5 മാസം 6 ദിവസം", "20 വർഷം 6 മാസം 6 ദിവസം"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു പ്രത്യേകതരം കോഡ് ഉപയോഗിച്ച് POLICE എന്നത് 763935 എന്നെഴുതുന്നു. എന്നാൽ ഇതേ കോഡുപയോഗിച്ച് CAT, DOG ഇവയെ എഴുതിയിരിക്കുന്നു.\nI) CAT = 321\nII) DOG = 467\nതാഴെ തന്നിരിക്കുന്നവയിൽ ശരിയായത് ?", options: ["I ഉം II ഉം ശരിയാണ്", "I ശരിയും II തെറ്റുമാണ്", "I ഉം II ഉം തെറ്റാണ്", "I തെറ്റും II ശരിയുമാണ്"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5 പേരെ ഒരു വൃത്തത്തിനു ചുറ്റും വിവിധ രീതിയിൽ ക്രമീകരിക്കുന്നു. ഇങ്ങനെ എത്ര വിധത്തിൽ ക്രമീകരിക്കാം ?", options: ["25", "24", "10", "20"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ശങ്കുവിന്റെ വീട്ടിൽ കുറച്ചു പേരുണ്ട്. അവരുടെ എണ്ണത്തിന്റെ വർഗ്ഗത്തിൽ നിന്ന് 63 കുറച്ച് കിട്ടുന്ന സംഖ്യയുടെ വർഗ്ഗമൂലം കണ്ടാൽ വനിതകളുടെ എണ്ണം കിട്ടും. അത് 9 ആണ്. എന്നാൽ ആകെ ആൾക്കാരുടെ എണ്ണവും പുരുഷന്മാരുടെ എണ്ണവും എത്രയായിരിക്കും ?", options: ["11, 2", "10, 1", "13, 4", "12, 3"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "4, 8, 12, 16, ...\n10, 14, 18, 22, ... ഈ രണ്ട് സമാന്തര ശ്രേണികളുടെ 20 പദങ്ങളുടെ തുകകളുടെ വ്യത്യാസം കാണുക.", options: ["100", "130", "120", "124"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Our teacher used to ———— many interesting examples while teaching grammar.", options: ["cite", "sight", "site", "cight"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Emotional stress is one of the reasons for ————, the crime of killing a new born child.", options: ["infanticide", "genocide", "filicide", "matricide"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "What are the ———— to become a college principal ?", options: ["criterion", "criteria", "criterias", "criterium"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Meera's parents helped her to do her homework, ———— ?", options: ["don't they", "does she", "didn't they", "didn't she"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Arun ———— his grandparents last week.", options: ["called at", "called out", "called off", "called on"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "While I was going to the market, I ———— my friend.", options: ["met", "have met", "had met", "meet"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Identify the correct passive form of the given sentence.\n'She is teaching Mathematics'", options: ["Mathematics are being taught by her", "Mathematics is being taught by her", "Mathematics has been taught by her", "Mathematics is taught by her"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Read the sentence below to find out whether there is any grammatical error in it. The error if any will be in one part of the sentence.\n(A) No sooner had his  (B) father come home  (C) then he started reading  (D) No error", options: ["No sooner had his", "father come home", "then he started reading", "No error"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Rearrange the parts labelled P, Q, R and S to produce the correct sentence :\nP. because they had so little\nQ. Thousands of years ago,\nR. our ancestors had to save and store\nS. whatever they could save", options: ["QRSP", "RSQP", "QPRS", "SPQR"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "The idiom ‘a red letter day’ means", options: ["a boring day", "a sad day", "a dangerous day", "a happy day"], correctOptionIndex: 3 },
  // Q91–Q100 (page 51)
  { subjectCode: "regional-language", questionMl: "പൂരണി തദ്ധിതത്തിനൊരുദാഹരണം.", options: ["കള്ളത്തരം", "ഒന്നാമൻ", "മിടുക്കി", "നല്ലവൻ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "താമര + കുളം – ഇവ ചേർത്തെഴുതുമ്പോൾ ഏതു സന്ധിയിൽ വരുന്നു ?", options: ["ദ്വിത്വസന്ധി", "ലോപസന്ധി", "ആഗമസന്ധി", "ആദേശസന്ധി"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ ഭാഷാ പ്രയോഗം തെരഞ്ഞെടുക്കുക.", options: ["പ്രളയ ബാധിതരായിട്ട് ഏകദേശം അമ്പതോളം പേർ ക്യാമ്പുകളിൽ കഴിയുന്നുണ്ട്.", "ഏകദേശം അമ്പതോളം പ്രളയബാധിതർ ക്യാമ്പുകളിലായി കഴിയുന്നുണ്ട്.", "ക്യാമ്പുകളിലെ പ്രളയബാധിതരായി ഏകദേശം അമ്പതോളം പേർ കഴിയുന്നുണ്ട്.", "ക്യാമ്പുകളിൽ അമ്പതോളം പ്രളയബാധിതർ കഴിയുന്നുണ്ട്."], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശ്ലോകത്തിൽ കഴിക്കുക എന്ന ശൈലിയുടെ ആശയം.", options: ["വളരെ സംഗ്രഹിക്കുക", "ശ്ലോകം പാടുക", "ശ്ലോകം തീർക്കുക", "വളരെ വിപുലമായി കാര്യങ്ങൾ ചെയ്യുക"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "സൂര്യന്റെ പര്യായപദമല്ലാത്തതേത് ?", options: ["ആദിത്യൻ", "അരുണൻ", "സോമൻ", "ആര്യമാവ്"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "വെള്ളായിയപ്പൻ ഏതു കൃതിയിലെ കഥാപാത്രമാണ് ?", options: ["കടലരികത്ത്", "കടൽത്തീരത്ത്", "കടൽക്കാറ്റത്ത്", "കടൽക്കാക്കകൾ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "നന്തനാർ എന്നറിയപ്പെടുന്ന സാഹിത്യകാരൻ ആരാണ് ?", options: ["പി. വി. നാരായണൻ നായർ", "പി. ദാമോദരൻ", "പി. സി. കുട്ടിക്കൃഷ്ണൻ", "പി. സി. ഗോപാലൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ആദ്യത്തെ ജ്ഞാനപീഠ പുരസ്കാരം നേടിയ കൃതി.", options: ["ഉമ്മാച്ചു", "ഖസാക്കിന്റെ ഇതിഹാസം", "ഓടക്കുഴൽ", "അഗ്നിസാക്ഷി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "മുതലക്കണ്ണീർ എന്ന ശൈലിയുടെ ഏറ്റവും അനുയോജ്യമായ ഇംഗ്ലീഷ് വിവർത്തനം.", options: ["Crocodile tears", "Crocodile tales", "Crocodile tails", "Crocodile teeth"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "അക്കിലസ്സിന്റെ ഉപ്പൂറ്റി എന്ന ശൈലിയുടെ ശരിയായ ഇംഗ്ലീഷ് വിവർത്തനം.", options: ["Achilles' knees", "Achilles' footprint", "Achilles' toes", "Achilles' heel"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC LDC Mains (117/2021-M, 20-Nov-2021) Official Final Key",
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
