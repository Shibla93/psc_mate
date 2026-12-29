import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2021 (125/2021-M Final Key)";
const EXAM_YEAR = 2021;
const MOCK_TEST_TITLE =
  "10th Level Mains General Set 2021 (125/2021-M) — Official PYQ Mock Test (79 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 53–66, Code A)
// Post: Medical Photographer - 10th Level Mains (06-Dec-2021)
// Official Final Answer Key (page 66, Code A). Scaled duration: 60 min for 79 general Qs.
// Included Q1–Q80 (100% pure general 10th Level Mains syllabus), excluding:
//   - Q2 ('X' deleted in Final Key Code A)
//   - Q81–Q100 (specialized Medical Photography technical section)
const QUESTIONS = [
  // Q1–Q25 (pages 53–56; Q2=X skipped)
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്ന കേരള മുഖ്യമന്ത്രിമാരുടെ ശരിയായ കാലഗണനാക്രമം തിരഞ്ഞെടുക്കുക.\ni) ഇ. എം. എസ്. നമ്പൂതിരിപ്പാട്   ii) പട്ടം താണുപിള്ള\niii) സി. അച്യുതമേനോൻ   iv) ആർ. ശങ്കർ", options: ["ii, i, iii, iv", "i, ii, iv, iii", "iv, i, ii, iii", "i, ii, iii, iv"], correctOptionIndex: 1 },
  // Q2 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "തിരുവിതാംകൂർ ഭരിച്ച താഴെപ്പറയുന്ന രാജാക്കന്മാരെ കാലക്രമത്തിന്റെ അടിസ്ഥാനത്തിൽ കണ്ടെത്തുക.\ni) കാർത്തികതിരുനാൾ രാമവർമ്മ   ii) ആയില്യം തിരുനാൾ\niii) ഗൗരി പാർവ്വതി ഭായി   iv) ശ്രീമൂലം തിരുനാൾ", options: ["iii, ii, iv, i", "iv, iii, i, ii", "i, iii, ii, iv", "i, ii, iii, iv"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്രധാന യു. എൻ. ദിനങ്ങളിൽ തെറ്റായത് കണ്ടെത്തുക.", options: ["ലോക വന്യജീവി ദിനം മാർച്ച് 3", "ലോക ജലദിനം മാർച്ച് 22", "അന്താരാഷ്ട്ര യോഗദിനം ജൂൺ 15", "പരിസ്ഥിതി ദിനം ജൂൺ 5"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കാർഷിക നിയമങ്ങളെപ്പറ്റി പഠനറിപ്പോർട്ട് സമർപ്പിക്കുന്നതിനായി സുപ്രീംകോടതി നിയോഗിച്ച കമ്മിറ്റിയിലെ അംഗങ്ങളിൽ ശരിയായ ജോഡി രേഖപ്പെടുത്തുക.\ni) പി. കെ. ജോഷി   ii) വി. ആർ. ലളിതാംബിക\niii) അനിൽ ഗണ്‍വദ്   iv) അശോക് ഗുലാത്തി", options: ["i, ii, iii", "i, iii, iv", "ii, iii, iv", "iv, iii, ii"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'പന്തലാസ' എന്നത് താഴെ പറയുന്നവയിൽ ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["പിഠഭൂമി", "വൻകര", "സമുദ്രം", "മലനിര"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "റൂർക്കേല സ്റ്റീൽ പ്ലാന്റ് നിർമ്മാണത്തിന് ഏത് രാജ്യത്തിന്റെ സഹകരണമാണ് ഇന്ത്യയ്ക്ക് ലഭിച്ചത് ?", options: ["ജർമ്മനി", "കാനഡ", "അമേരിക്കൻ ഐക്യനാടുകൾ", "റഷ്യ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയുടെ ഉൾഭാഗമായ നൈഫിൽ (NIFE)ഏതൊക്കെ മൂലകങ്ങളാണ് പ്രധാനമായി അടങ്ങിയിരിക്കുന്നത് ?", options: ["നിയോണും ഫ്ലൂറിനും", "നൈട്രജനും ഫോസ്ഫറസും", "സിലിക്കണും ഓക്സിജനും", "നിക്കലും ഇരുമ്പും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ഏത് തരം ഉൽപാദന നിലയങ്ങളിൽ നിന്നാണ് ഏറ്റവും അധികം വൈദ്യുതി ഉൽപാദിപ്പിക്കുന്നത് ?", options: ["ജലവൈദ്യുതി നിലയങ്ങൾ", "താപ വൈദ്യുതി നിലയങ്ങൾ", "സൗരോർജ്ജ നിലയങ്ങൾ", "കാറ്റിൽ നിന്നുള്ള വൈദ്യുതി ഉൽപാദന നിലയങ്ങൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "മണ്ണിടിച്ചിൽ ദുരന്തമുണ്ടായ 'പെട്ടിമുടി' ഏത് ജില്ലയിൽ സ്ഥിതി ചെയ്യുന്നു ?", options: ["പത്തനംതിട്ട", "മലപ്പുറം", "ഇടുക്കി", "വയനാട്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത വിപ്ലവവുമായി ബന്ധപ്പെട്ട ശരിയായ നിരീക്ഷണങ്ങൾ തിരിച്ചറിയുക.\ni) ഇന്ത്യയിൽ ഹരിതവിപ്ലവം ശക്തമായത് രണ്ടാം പഞ്ചവത്സര പദ്ധതി കാലഘട്ടത്തിലാണ്.\nii) ഹരിത വിപ്ലവത്തിന്റെ അടിസ്ഥാനഘടകം അത്യുല്പാദന ശേഷിയുള്ള വിവിധയിനം വിത്തുകളുടെ ഉപയോഗമാണ്.\niii) ഹരിത വിപ്ലവത്തിൽ ഏറ്റവും മെച്ചമുണ്ടാക്കിയ നാണ്യവിള പരുത്തിയാണ്.", options: ["i ഉം iii ഉം മാത്രം", "i ഉം ii ഉം മാത്രം", "ii ഉം iii ഉം മാത്രം", "ii മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചരക്ക് സേവന നികുതിയു (G.S.T.) മായി ബന്ധപ്പെട്ട ശരിയായ വസ്തുതയാണ് താഴെപ്പറയുന്ന കോഡിൽ നിന്ന് തെരഞ്ഞെടുക്കുക.\ni) ഒരു പ്രത്യക്ഷ (Direct Tax) നികുതിയാണ്.\nii) കേന്ദ്രസംസ്ഥാന ഗവർമ്മെന്റുകൾ ചേർന്നാണ് നടപ്പിലാക്കുന്നത്.\niii) G.S.T. കൗൺസിലിൽ അദ്ധ്യക്ഷ്യം വഹിക്കുന്നത് കേന്ദ്ര ധനകാര്യമന്ത്രിയാണ്.", options: ["ii ഉം iii ഉം മാത്രം", "i ഉം iii ഉം മാത്രം", "i ഉം ii ഉം മാത്രം", "ii മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ കാർഷിക വിളകളുമായി ബന്ധപ്പെട്ട തെറ്റായ വസ്തുത ഏത് ?\ni) കാർഷികവിള വർഷം ജൂലൈ മുതൽ ജൂൺ വരെയാണ്.\nii) വടക്ക് കിഴക്കൻ മൺസൂണിന്റെ ആരംഭത്തിലാണ് റാബിസീസൺ ആരംഭിക്കുന്നത്.\niii) തെക്ക് പടിഞ്ഞാറൻ മൺസൂണിന്റെ ആരംഭത്തിലാണ് ഖാരീഫ് സീസൺ ആരംഭിക്കുന്നത്.\niv) ഗോതമ്പ് ഖാരീഫ് വിളയാണ്.", options: ["i ഉം iv ഉം മാത്രം", "ii ഉം iii ഉം മാത്രം", "i മാത്രം", "iv മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡി/ജോഡികൾ കണ്ടെത്തുക.\ni) ആഗോളവത്കരണം — പുറംവാങ്ങൽ (Out Sourcing)\nii) ആബിദ് ഹുസൈൻ കമ്മീഷൻ — മൂലധന വിപണികളുടെ വികസനം\niii) സുസ്ഥിര വികസനം — കംപ്രസ്ഡ് നാച്ചറൽ ഗ്യാസ് (CNG)", options: ["i ഉം ii ഉം മാത്രം", "ii ഉം iii ഉം മാത്രം", "i ഉം ii ഉം iii ഉം", "i ഉം iii ഉം മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "നീതി ആയോഗ് (NITI Ayog) 2021 ൽ പുറപ്പെടുവിച്ച സുസ്ഥിര വികസന സൂചികയിൽ ഒന്നും രണ്ടും സ്ഥാനങ്ങൾ നേടിയ സംസ്ഥാനങ്ങൾ.", options: ["കേരളം, ആന്ധ്രാപ്രദേശ്", "തെലങ്കാന, തമിഴ്നാട്", "കേരളം, ഹിമാചൽപ്രദേശ്", "ഹിമാചൽപ്രദേശ്, തെലങ്കാന"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മൗലിക അവകാശങ്ങളിൽ പെടാത്തത് ഏത് ?\ni) ചൂഷണത്തിനെതിരെയുള്ള അവകാശം.\nii) സ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം.\niii) സാമ്പത്തിക സമത്വത്തിനുള്ള അവകാശം.\niv) സ്വത്തിനുള്ള അവകാശം.", options: ["i & iii", "i & iv", "iii & iv", "i, iii & ii"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏത് ?\ni) 42-ാം ഭേദഗതിയിലൂടെ മതേതരത്വം എന്ന ആശയം ഭരണഘടനയുടെ ആമുഖത്തിൽ ചേർക്കപ്പെട്ടു.\nii) 52-ാം ഭേദഗതിയിലൂടെ മൗലികമായ കടമകൾ ചേർക്കപ്പെട്ടു.\niii) 73-ാം ഭേദഗതി പഞ്ചായത്ത്‌രാജ് സമ്പ്രദായം നടപ്പിലാക്കി.\niv) 86-ാം ഭേദഗതി നഗരപാലിക ബിൽ നടപ്പിലാക്കി.", options: ["i & iii", "iv & i", "i, iii & iv", "iv & ii"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിലെ 'മൗലികമായ കടമകൾ' 'നിർദ്ദേശക തത്വങ്ങൾ' എന്നിവ ഏതെല്ലാം രാജ്യത്തിന്റെ ഭരണഘടനയിൽ നിന്നുമാണ് കടമെടുത്തിട്ടുള്ളത് ?\ni) റഷ്യ   ii) ബ്രിട്ടൻ   iii) അമേരിക്ക   iv) അയർലന്റ്", options: ["i & iii", "iv & iii", "ii & iv", "i & iv"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "'കൺകറന്റ്' ലിസ്റ്റിൽപെടുന്ന വകുപ്പുകൾ ഏതെല്ലാം ?\ni) പോലീസ്, ജയിൽ   ii) വനം, വിദ്യാഭ്യാസം\niii) ബാങ്കിംഗ്, പൊതുജനാരോഗ്യം   iv) വിവാഹം, വിവാഹമോചനം", options: ["iii & i", "ii & iii", "ii & iv", "i, iii & iv"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സൈബർ നിയമങ്ങൾ ഏത് ലിസ്റ്റിൽ ആണ് ഉൾപ്പെടുത്തിയിരിക്കുന്നത് ?", options: ["യൂണിയൻ ലിസ്റ്റ്", "കൺകറന്റ് ലിസ്റ്റ്", "സ്റ്റേറ്റ് ലിസ്റ്റ്", "ഇവയിലൊന്നുമല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര സംസ്ഥാന ബന്ധങ്ങളെപ്പറ്റി പഠിക്കാൻ കേന്ദ്രഗവൺമെന്റ് നിയോഗിച്ച ആദ്യത്തെ കമ്മിറ്റി ഏത് ?", options: ["തൂംഗൻ കമ്മിറ്റി", "സർക്കാരിയ കമ്മിറ്റി", "ബൽവന്ത്‌റായ് മേത്ത കമ്മിറ്റി", "സന്താനർ കമ്മിറ്റി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഏതു കോടതികൾക്കാണ് 'റിട്ടുകൾ' പുറപ്പെടുവിക്കാനുള്ള അധികാരം ഉള്ളത് ?", options: ["ഹൈക്കോടതി, ജില്ലാകോടതി", "സുപ്രീംകോടതി, ജില്ലാകോടതി", "ഹൈക്കോടതി, സുപ്രീംകോടതി", "ജില്ലാകോടതി, മുൻസിഫ്കോടതി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ സ്ഥിരം എക്സിക്യൂട്ടീവ് ഏത് ?\ni) ഗവർണർ   ii) കളക്ടർ   iii) മുഖ്യമന്ത്രി   iv) ചീഫ് സെക്രട്ടറി", options: ["i & iv", "ii & iv", "iii & ii", "i, iii & iv"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "രാജ്യസഭാ ചെയർമാൻ ആര് ?", options: ["സ്പീക്കർ", "രാഷ്ട്രപതി", "പ്രധാനമന്ത്രി", "ഉപരാഷ്ട്രപതി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ശരീര തുലനനില പാലിക്കാൻ സഹായിക്കുന്ന മസ്തിഷ്ക ഭാഗം.", options: ["സെറിബെല്ലം", "സെറിബ്രം", "മെഡുല്ല ഒബ്ലോംഗേറ്റ", "തലാമസ്"], correctOptionIndex: 0 },
  // Q26–Q70 (pages 57–61)
  { subjectCode: "general-knowledge", questionMl: "മനുഷ്യ ശരീരത്തിൽ ഗ്ലോക്കോമ ബാധിക്കുന്ന അവയവം.", options: ["ചെവി", "കണ്ണ്", "ത്വക്ക്", "നാവ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഡയബെറ്റിസ് മെലിറ്റസ് എന്ന ജീവിത ശൈലി രോഗം ഏത് ഹോർമോണിന്റെ അപര്യാപ്തത മൂലം ആണ് ?", options: ["ഗ്ലൂക്കഗോൺ", "വാസോപ്രസ്സിൻ", "ഇൻസുലിൻ", "തൈറോക്സിൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പക്ഷിപ്പനിയ്ക്ക് കാരണമായ വൈറസ്.", options: ["എച്ച് 1 എൻ 5", "വേരിയോള വൈറസ്", "കൊറോണ വൈറസ്", "എച്ച് 5 എൻ 1"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ആയുഷ്മാൻ ഭാരത് പ്രധാനമന്ത്രി ജൻ ആരോഗ്യ യോജനയുടെ മൂന്നാം വാർഷികത്തോടനുബന്ധിച്ച് കേന്ദ്ര സർക്കാർ സംഘടിപ്പിക്കുന്ന 'ആരോഗ്യ മന്ഥൻ 3.0'-ന്റെ ഭാഗമായി രാജ്യത്ത് ഏറ്റവും കൂടുതൽ സൗജന്യ ചികിത്സ നൽകിയതിനുള്ള ദേശീയ പുരസ്കാരം ലഭിച്ച സംസ്ഥാനം.", options: ["കേരളം", "തമിഴ്നാട്", "ഹിമാചൽ പ്രദേശ്", "പഞ്ചാബ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "രണ്ടു വസ്തുക്കൾ തമ്മിലുള്ള ദൂരം ഇരട്ടിയാക്കിയാൽ അവ തമ്മിലുള്ള ഗുരുത്വാകർഷണ സ്ഥിരാങ്കത്തിന്റെ മൂല്യം", options: ["കൂടുന്നു", "കുറയുന്നു", "പൂജ്യം", "മാറ്റം സംഭവിക്കുന്നില്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വാഹനങ്ങളിലെ റിയർവ്യൂമിറർ ആയി ഉപയോഗിക്കുന്ന ദർപ്പണം ഏതാണ് ?", options: ["കോൺവെക്സ് ദർപ്പണം", "സമതലദർപ്പണം", "കോൺകേവ് ദർപ്പണം", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വാഹനങ്ങളിലെ ഹൈഡ്രോളിക് ബ്രേക്കിൽ പ്രയോജനപ്പെടുത്തിയിരിക്കുന്ന നിയമം ഏത് ?", options: ["പാസ്ക്കൽ നിയമം", "വിസ്റ്റസ് നിയമം", "ആർക്കമിഡീസ് നിയമം", "ഹുക്സ് നിയമം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "വാതകനിയമങ്ങളിൽ താപനില സ്ഥിരമായിരിക്കുമ്പോൾ ഒരു നിശ്ചിത മാസ് വാതകത്തിന്റെ വ്യാപ്തവും, മർദ്ദവും വിപരീത അനുപാതത്തിലായിരിക്കും എന്ന ബന്ധം പരീക്ഷണങ്ങളിലൂടെ സ്ഥാപിച്ച ശാസ്ത്രജ്ഞൻ ആര് ?", options: ["റോബർട്ട് ബോയിൽ", "ജാക്വസ് ചാൾസ്", "അമേഡിയോ അവോഗാഡ്രോ", "നീൽസ് ബോർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "d സബ്ഷെല്ലിൽ എത്ര ഓർബിറ്റലുകൾ ഉണ്ട് ?", options: ["3", "5", "4", "2"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സൾഫ്യൂരിക് ആസിഡ് വ്യാവസായികമായി നിർമ്മിക്കുന്ന പ്രക്രിയയ്ക്ക് പറയുന്ന പേര് എന്ത് ?", options: ["സ്റ്റാർട്സ് പ്രക്രിയ", "സമ്പർക്ക പ്രക്രിയ", "ഓസ്വാൾഡ് പ്രക്രിയ", "ഹേബർ പ്രക്രിയ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഈ വർഷത്തെ സാഹിത്യരംഗത്തെ സമഗ്രസംഭാവനയ്ക്കുള്ള കേന്ദ്ര സാഹിത്യ അക്കാദമി ഫെലോഷിപ്പ് ജേതാവ്.", options: ["എം. ലീലാവതി", "അരുന്ധതി റോയി", "പ്രൊഫ. ഓംചേരി എൻ. എൻ. പിള്ള", "വി. മധുസൂദനൻ നായർ"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "റഷ്യയുടെ മരിയ ഷറപ്പോവയ്ക്ക് ശേഷം ഗ്രാൻസ്ലാം ഫൈനൽ കളിക്കുന്ന ഏറ്റവും പ്രായം കുറഞ്ഞ വനിതാ ടെന്നീസ് താരം.", options: ["ലെയ്ല ഫെർണാണ്ടസ്", "എമ്മ റഡുകാനു", "മരിയ സക്കാരി", "അരീന സബലേങ്ക"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'A farrago of legendary nonsense' എന്ന് കേരളോത്പത്തിയെപ്പറ്റി അഭിപ്രായപ്പെട്ടത് ആര് ?", options: ["വില്യം ലോഗൻ", "മാഹ്യാൻ", "ബാർബോസ", "ഫ്രാൻസിസ് ബുക്കാനൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'വോൾക്ക്‌കുണ്ടെ' എന്ന പദം താഴെ തന്നിരിക്കുന്നവയിൽ ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["തത്വചിന്ത", "ശാസ്ത്രം", "ഫോക്‌ലോർ", "സംസ്കാരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒളിംപിക്സിൽ ഇന്ത്യയുടെ ആദ്യ വ്യക്തിഗത സ്വർണം നേടിയതാര് ?", options: ["നീരജ് ചോപ്ര", "കർണ്ണം മല്ലേശ്വരി", "ദീപ കർമാക്കർ", "അഭിനവ് ബിന്ദ്ര"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "'അറപ്പുകൈ', 'വട്ടൻതിരിപ്പ്', 'പിള്ളതാങ്ങി' എന്നീ പദങ്ങൾ താഴെ പറയുന്ന കലകളിൽ ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["കളരിപ്പയറ്റ്", "കോൽക്കളി", "തെയ്യം", "മംഗലം കളി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1 നിബിൾ =", options: ["4 ബിറ്റുകൾ", "2 ബിറ്റുകൾ", "8 ബിറ്റുകൾ", "16 ബിറ്റുകൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "കമ്പ്യൂട്ടർ സ്ക്രീനിൽ ലഭിക്കുന്ന ഔട്ട്പുട്ടിന്റെ പേരെന്ത് ?", options: ["ഹാർഡ് കോപ്പി", "ഫയൽ", "സോഫ്റ്റ് കോപ്പി", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "Microsoft Access എന്തിനുദാഹരണമാണ് ?", options: ["പ്രസന്റേഷൻ സോഫ്റ്റ്‌വെയർ", "വേഡ് പ്രോസസ്സിങ്ങ് സോഫ്റ്റ്‌വെയർ", "സ്പ്രെഡ് ഷീറ്റ് സോഫ്റ്റ്‌വെയർ", "ഡേറ്റാ ബേസ് സോഫ്റ്റ്‌വെയർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "IT Act ന്റെ Section 66A താഴെ പറയുന്നവയിൽ ഏത് സൈബർ കുറ്റകൃത്യത്തിന്റെ ശിക്ഷ നിർദ്ദേശിക്കുന്നു ?", options: ["ഓൺലൈൻ സാമ്പത്തിക തട്ടിപ്പ്", "വ്യാജ സോഫ്റ്റ്‌വെയറിന്റെ ഉപയോഗം", "വെബ്സൈറ്റ് ഹാക്ക് ചെയ്യൽ", "തെറ്റായതും കുറ്റകരവുമായ വിവരങ്ങൾ ഇലക്ട്രോണിക് മാധ്യമങ്ങൾ വഴി പ്രചരിപ്പിക്കുന്നത്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന വിവരാവകാശ കമ്മീഷനിൽ നിയമിക്കപ്പെടേണ്ട പരമാവധി അംഗങ്ങളുടെ എണ്ണം എത്ര ?", options: ["5", "10", "3", "15"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ ലൈംഗിക അതിക്രമങ്ങളിൽ നിന്നും കുട്ടികളെ സംരക്ഷിക്കുന്നതിനുള്ള നിയമം ഏത് ?", options: ["പോക്സോ ആക്റ്റ്", "ജുവനൈൽ ജസ്റ്റിസ് ആക്റ്റ്", "ശൈശവ വിവാഹ നിരോധന നിയമം", "ഇന്ത്യൻ ശിക്ഷാനിയമം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ജില്ലാ ഉപഭോക്തൃ തർക്ക പരിഹാര കമ്മീഷനിൽ എത്ര രൂപ വരെ മൂല്യമുള്ള പരാതികൾ സമർപ്പിക്കാം ?", options: ["ഒരു കോടി", "പത്തുലക്ഷം", "ഒരു ലക്ഷം", "അൻപതിനായിരം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർമാൻ.", options: ["ജസ്റ്റിസ് കെ. ജി. ബാലകൃഷ്ണൻ", "ജസ്റ്റിസ് ദീപക് മിശ്ര", "ജസ്റ്റിസ് അരുൺ കുമാർ മിശ്ര", "ജസ്റ്റിസ് എ. എസ്. ആനന്ദ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന സംരക്ഷണ നിയമപ്രകാരം കേസുകളിൽ വിചാരണ നടത്താനുള്ള അധികാരം ആർക്കാണ് ?", options: ["സംരക്ഷണ ഉദ്യോഗസ്ഥൻ", "സേവന ദാതാക്കൾ", "കളക്ടർ", "മജിസ്ട്രേറ്റ്"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ചതുരത്തിന്റെ നീളവും വീതിയും തമ്മിലുള്ള അംശബന്ധം 4 : 3 ആണ്. നീളം 3 സെ. മീ. കുറയുകയും വീതി 3 സെ. മീ. കൂടുകയും ചെയ്തപ്പോൾ അത് ഒരു സമചതുരമായി. ആ സമചതുരത്തിന്റെ വശത്തിന്റെ നീളം എത്ര ?", options: ["24 സെ. മീ.", "21 സെ. മീ.", "18 സെ. മീ.", "20 സെ. മീ."], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "5⁶ + 5⁶ + 5⁶ + 5⁶ + 5⁶ = 5ˣ ആയാൽ x-ന്റെ വില എന്ത് ?", options: ["5", "6", "7", "10"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒന്നുമുതൽ തുടർച്ചയായി കുറെ ഒറ്റസംഖ്യകൾ കൂട്ടിയപ്പോൾ 5184 കിട്ടി. എത്ര ഒറ്റ സംഖ്യകളാണ് കൂട്ടിയത് ?", options: ["82", "78", "72", "76"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു കാർ A എന്ന സ്ഥലത്തു നിന്നും B എന്ന സ്ഥലത്തേക്ക് സഞ്ചരിക്കുന്നു. ദൂരത്തിന്റെ ആദ്യപകുതിയിൽ കാറിന്റെ വേഗത 40 കി. മീ. / മണിക്കൂറും രണ്ടാം പകുതിയിൽ 60 കി. മീ./മണിക്കൂറും ആണ് എങ്കിൽ കാറിന്റെ ശരാശരി വേഗത എത്ര ?", options: ["50 കി. മീ./മണിക്കൂർ", "48 കി. മീ./മണിക്കൂർ", "52 കി. മീ./മണിക്കൂർ", "46 കി. മീ./മണിക്കൂർ"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ ഒരു ജോലി 10 ദിവസം കൊണ്ടും അതേ ജോലി മറ്റൊരാൾ 15 ദിവസം കൊണ്ടും ചെയ്തു തീർക്കും. എങ്കിൽ ഇവർ രണ്ടുപേരും കൂടി ചേർന്ന് ആ ജോലി എത്ര ദിവസം കൊണ്ട് ചെയ്തു തീർക്കും ?", options: ["6", "8", "5", "4"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "സംഖ്യാശ്രേണിയിലെ അടുത്ത സംഖ്യ ഏത് ?\n6, 11, 20, 37, 70, ______", options: ["125", "135", "130", "140"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A യുടെ വടക്കാണ് B. A യുടെ കിഴക്കാണ് C. D യുടെ പടിഞ്ഞാറാണ് C. എങ്കിൽ B അടിസ്ഥാനമാക്കി D എവിടെയാണ് ?", options: ["തെക്കു കിഴക്ക്", "തെക്കു പടിഞ്ഞാറ്", "വടക്കു കിഴക്ക്", "വടക്കു പടിഞ്ഞാറ്"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "225 = 81, 113 = 25 ആയാൽ 350 എത്രയാണ് ?", options: ["100", "49", "64", "92"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "വിട്ടഭാഗങ്ങളിൽ ചേർക്കേണ്ട ശരിയായ ചിഹ്നങ്ങളുടെ ക്രമം ഏത് ?\n13 ___ 4 ___ 2 ___ 7 = 12", options: ["−, +, ×", "+, +, ×", "÷, ×, +", "−, ×, +"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A + B എന്നാൽ, B യുടെ സഹോദരനാണ് A\nA − B എന്നാൽ, B യുടെ പിതാവാണ് A\nA × B എന്നാൽ, B യുടെ ഭാര്യയാണ് A\nഎങ്കിൽ, P × R − S + T എന്ന ബന്ധത്തിൽ ശരിയായത് ഏത് ?", options: ["T യുടെ മുത്തച്ഛനാണ് R", "T യും R ഉം സഹോദരിമാരാണ്", "T യുടെ അമ്മയാണ് P", "P യുടെ സഹോദരിയാണ് T"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Insert the correct articles for the blanks.\nI only have ______ half ______ hour break to finish off my work.", options: ["a, a", "an, an", "an, a", "a, an"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Change the given sentence to passive voice.\nAn uneasy silence succeeded the pistol shot.", options: ["The pistol shot had been succeeded by an uneasy silence.", "A pistol shot had succeeded an uneasy silence.", "The pistol shot was succeeded by an uneasy silence.", "The pistol shot succeeded an uneasy silence."], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Report the given question and choose the correct option.\n'Which of you knows how to make chicken stew ?' Said the chief cook.", options: ["The chief cook asked which of them knew how to make chicken stew.", "The chief cook asked if anyone knew how to make chicken stew.", "The chief cook asked if they had known to make chicken stew.", "The chief cook asked which of you had known to make chicken stew."], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Choose the correct preposition to fill the blanks.\nHe has been working here ______ three years now and the company has made rapid progress ______ he joined there.", options: ["by, since", "for, since", "since, since", "since, unto"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Put the correct question tag for the sentence.\nHe hardly ever makes a mistake.", options: ["does he ?", "don't he ?", "doesn't he ?", "did he ?"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "What do you call a person who never drinks alcohol ?", options: ["Non-smoker", "Teetotaller", "Vegetarian", "Purist"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Give the antonym of the word 'liability'.", options: ["accept", "asset", "assent", "extent"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Insert the correct verb for the sentence.\nEither of the candidates ______ scored good marks.", options: ["have", "has", "are", "is"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Give the appropriate meaning of the idiom 'build castles in the air'.", options: ["build palaces of light material", "makes foolish calculations", "make funny remarks", "build expensive buildings"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Which is the correct spelt word.", options: ["Industrious", "Industries", "Industous", "Intantrious"], correctOptionIndex: 0 },
  // Q71–Q80 (page 62)
  { subjectCode: "regional-language", questionMl: "നല് + നൂൽ = നന്നൂൽ – സന്ധി നിർണ്ണയിക്കുക.", options: ["ലോപ സന്ധി", "ദ്വിത്വസന്ധി", "ആഗമ സന്ധി", "ആദേശ സന്ധി"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'നൈയായികൻ' എന്ന പദം വിവക്ഷിയ്ക്കുന്നത്.", options: ["ന്യായമായി ചിന്തിയ്ക്കുന്നവൻ", "ന്യായമില്ലാത്തത് വാദിയ്ക്കുന്നവൻ", "ന്യായശാസ്ത്രം പഠിച്ചവൻ", "ന്യായം മാത്രം ചെയ്യുന്നവൻ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "മഴ പെയ്തു; ഉഷ്ണം ശമിച്ചില്ല – ഇവിടെ ചേർക്കാവുന്ന ഘടക പദം കണ്ടെത്തുക.", options: ["എങ്കിലും", "എന്നിട്ടും", "തീർന്നിട്ടും", "പോയിട്ടും"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "'സാരം' എന്ന പദത്തിന്റെ വിപരീതം.", options: ["അസ്സാരം", "നിസ്സാരം", "അതിസാരം", "ഗൗരവം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "മാംസം എന്ന അർത്ഥം വരാത്ത പദമേത് ?", options: ["പലലം", "പിശിതം", "അശനം", "ആമിഷം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "A hungry dog will eat dung – ഈ വാക്യത്തിന് യോജിച്ച മലയാളം ചൊല്ല്.", options: ["ഗതികെട്ടാൽ പുലി പുല്ലും തിന്നും", "പട്ടി പുല്ല് തിന്നുകയുമില്ല പശുവിനെ തീറ്റിയ്ക്കുകയുമില്ല", "നായ നടുക്കടലിലും നക്കിയേ കുടിയ്ക്കൂ", "പട്ടിയുണ്ടോ അറിയുന്നു കുട്ടിയുടെ വേദന"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "പൂജക ബഹുവചനത്തിന് ഉദാഹരണം.", options: ["നിങ്ങൾ", "ബന്ധുക്കൾ", "അമ്മമാർ", "അവർകൾ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ പ്രയോഗം.", options: ["പ്രസംഗ പാഠവം", "പ്രസംഗ പാടവം", "പ്രസംങ്ഗ പാടവം", "പ്രസംഗ പാധവം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'ശവത്തിൽ കുത്തുക' എന്ന ശൈലികൊണ്ട് അർത്ഥമാക്കുന്നത്.", options: ["ക്രൂരമായി വധിയ്ക്കുക", "കൊടിയ അവഗണന നേരിടുക", "അവശനെ ഉപദ്രവിയ്ക്കുക", "ക്രൂരത കാണിയ്ക്കുക"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'പൊൽക്കലശം' പിരിച്ചെഴുതുമ്പോൾ", options: ["പൊൻ + കലശം", "പൊൽ + കലശം", "പൊണ് + കലശം", "പൊല് + കലശം"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC 10th Level Mains General Set 2021 (125/2021-M, Q1-Q80)",
      testType: "full_mock",
      subjectId: null,
      questionIds,
      durationMinutes: 60,
      marksPerQuestion: 1,
      negativeMark: 0.33,
      isPublished: true,
      createdBy,
    });
    console.log("Created published MockTest:", test._id.toString());
  } else {
    test.questionIds = questionIds;
    test.durationMinutes = 60;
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
