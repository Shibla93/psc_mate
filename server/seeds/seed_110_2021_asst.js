import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC Asst Gr II / Sergeant 2021 (110/2021-M Final Key)";
const EXAM_YEAR = 2021;
const MOCK_TEST_TITLE =
  "Asst Gr II / Sergeant 2021 (110/2021-M) — Official PYQ Mock Test (100 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 22–38, Code A).
// Post: Assistant Gr II / Sergeant (Kerala State Cashew Dev. Corp / Various, 11-Nov-2021).
// Official Final Answer Key (page 38, Code A). Duration: 75 min.
// Zero deleted questions — all 100 official questions included.
const QUESTIONS = [
  // Q1–Q12 (pages 24–25)
  { subjectCode: "general-knowledge", questionMl: "ബ്രിട്ടീഷുകാർക്കെതിരെ ഒളിപ്പോർ നടത്തുവാൻ കേരളവർമ്മ പഴശ്ശിരാജയെ സഹായിച്ചവരെ തിരഞ്ഞെടുക്കുക.\n(i) ചെമ്പൻ പോക്കർ\n(ii) പാലിയത്തച്ചൻ\n(iii) കൈതേരി അമ്പുനായർ\n(iv) എടച്ചേന കുങ്കൻ നായർ", options: ["(i), (ii) & (iii)", "(i), (ii) & (iv)", "(i), (iii) & (iv)", "(i), (ii), (iii) & (iv)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിട്ടുള്ളവയിൽ പഞ്ചശീലതത്ത്വങ്ങളുടെ ഭാഗമായ സമീപനങ്ങൾ ഏതെല്ലാം ?\n(i) സമത്വവും പരസ്പരസഹായവും പുലർത്തുക.\n(ii) സമാധാനപരമായ സഹവർത്തിത്വം പാലിക്കുക.\n(iii) പരസ്പരം ആക്രമിക്കാതിരിക്കുക.\n(iv) ആഭ്യന്തര കാര്യങ്ങളിൽ പരസ്പരം ഇടപെടുക.", options: ["(i), (ii) & (iii)", "(i), (ii), (iii) & (iv)", "(i), (iii) & (iv)", "(i), (ii) & (iv)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അമേരിക്കൻ സ്വാതന്ത്ര്യസമരവുമായി ബന്ധപ്പെട്ട സംഭവങ്ങൾ തിരഞ്ഞെടുക്കുക.\n(i) മെർക്കന്റലിസ്റ്റ് നിയമങ്ങൾ\n(ii) ടെന്നീസ് കോർട്ട് പ്രതിജ്ഞ\n(iii) കോണ്ടിനെന്റൽ കോൺഗ്രസ്സ്\n(iv) പാരിസ് ഉടമ്പടി", options: ["(i), (iii) & (iv)", "(i) & (ii)", "(iii) & (iv)", "(i), (ii) & (iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഫ്രാൻസിൽ ഉണ്ടായിരുന്ന മൂന്നാമത്തെ എസ്റ്റേറ്റിൽ ഉൾപ്പെട്ട വിഭാഗങ്ങൾ ഏതെല്ലാം ?\n(i) ബാങ്കർമാർ\n(ii) പ്രഭുക്കന്മാർ\n(iii) എഴുത്തുകാർ\n(iv) അഭിഭാഷകർ", options: ["(iii) & (iv)", "(i), (iii) & (iv)", "(i), (ii), (iii) & (iv)", "(i), (ii) & (iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ ജോഡികൾ തിരഞ്ഞെടുക്കുക.\n(i) ഝാൻസി — (a) റാണി ലക്ഷ്മീഭായി\n(ii) ലഖ്നൗ — (b) ബീഗം ഹസ്രത്ത് മഹൽ\n(iii) കാൺപൂർ — (c) നാനാസാഹേബ്\n(iv) ഫൈസാബാദ് — (d) മൗലവി അഹമ്മദുള്ള", options: ["(i) – (a), (ii) – (c), (iii) – (d) & (iv) – (b)", "(i) – (c), (ii) – (d), (iii) – (a) & (iv) – (b)", "(i) – (a), (ii) – (b), (iii) – (c) & (iv) – (d)", "(i) – (d), (ii) – (a), (iii) – (b) & (iv) – (c)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "പ്രശസ്തരുടെ സമാധിസ്ഥലങ്ങളിൽ ഉൾപ്പെടാത്തത് ഏത് ?", options: ["രാജ്ഘട്ട്", "ശക്തിസ്ഥൽ", "വീർഭൂമി", "ശാന്തിനികേതൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "0° രേഖാംശ രേഖയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏതെല്ലാം ?\n(i) ഭൂമധ്യരേഖ എന്ന് വിളിക്കപ്പെടുന്നു.\n(ii) ഗ്രീനിച്ച് രേഖാംശം എന്നറിയപ്പെടുന്നു.\n(iii) അന്താരാഷ്ട്ര ദിനാങ്കരേഖ എന്നറിയപ്പെടുന്നു.\n(iv) പ്രൈം മെറിഡിയൻ എന്ന് വിളിക്കപ്പെടുന്നു.", options: ["(i) & (iv)", "(i), (ii) & (iv)", "(i) & (iii)", "(ii) & (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂമിയിലെ എല്ലാത്തരം ശിലകളുടെയും പൂർവ്വിക സ്ഥാനം ചുവടെ നൽകിയിട്ടുള്ളവയിൽ ഏതിനാണ് ?", options: ["അവസാദ ശിലകൾ", "കായാന്തരിത ശിലകൾ", "ആഗ്നേയ ശിലകൾ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കാറ്റിന്റെ ചലനത്തെ സ്വാധീനിക്കുന്ന ഘടകങ്ങൾ തിരഞ്ഞെടുക്കുക.\n(i) മർദ്ദചരിവ് മാനബലം\n(ii) കൊഹിഷൻ ബലം\n(iii) ഘർഷണ ബലം\n(iv) കൊറിയോലിസ് ബലം", options: ["(i), (ii) & (iii)", "(i), (iii) & (iv)", "(ii) & (iii)", "(i) & (iv)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കൂട്ടത്തിൽ പെടാത്തത് തിരഞ്ഞെടുക്കുക.", options: ["ബാരൻദ്വീപ്", "നെവാഷേവ", "ഹാൽഡിയ", "പാരാദ്വീപ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പസഫിക് മഹാസമുദ്രവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ തിരഞ്ഞെടുക്കുക.\n(i) ഏറ്റവും ആഴം കൂടിയ സമുദ്രം.\n(ii) 'S' ആകൃതിയിൽ കാണപ്പെടുന്നു.\n(iii) ഭൗമോപരിതലത്തിന്റെ 1/6 ഭാഗം വിസ്തൃതിയുണ്ട്.\n(iv) അനേകായിരം ചെറുതും വലുതുമായ ദ്വീപുകൾ കാണപ്പെടുന്നു.", options: ["(i), (ii), (iii) & (iv)", "(i), (ii) & (iv)", "(i) & (ii)", "(i) & (iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കിഴക്കൻ മലനിരകളിൽ ഉൾപ്പെടുന്ന കുന്നുകൾ ഏതെല്ലാം ?\n(i) പത്കായിബും\n(ii) ജയന്തിയ കുന്നുകൾ\n(iii) പശ്ചിമഘട്ടം\n(iv) പൂർവ്വഘട്ടം", options: ["(i), (ii) & (iv)", "(i) & (ii)", "(iv) മാത്രം", "(ii) & (iv)"], correctOptionIndex: 1 },
  // Q13–Q44 (pages 26–29)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ഹരിത വിപ്ലവത്തിന്റെ പിതാവ്.", options: ["Dr. M.S. സ്വാമിനാഥൻ", "Dr. അമർത്യസെൻ", "രാജ്കൃഷ്ണ", "മൊറാർജി ദേശായ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "‘ഗരീബി ഹാഠാവോ’ എന്ന മുദ്രാവാക്യം ഏത് പഞ്ചവത്സര പദ്ധതിയുമായി ബന്ധപ്പെട്ടതാണ് ?", options: ["1", "2", "5", "6"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വികസനത്തിന്റെ L.P.G. മാതൃക ഇന്ത്യയിൽ കൊണ്ടുവന്ന ധനകാര്യമന്ത്രി.", options: ["കൃഷ്ണമാചാരി", "യശ്വന്ത് സിൻഹ", "Dr. മൻമോഹൻ സിങ്ങ്", "P. ചിദംബരം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ ധാതു വിഭവങ്ങളുടെ ഗവേഷണത്തിൽ ഏർപ്പെട്ടിരിക്കുന്ന ഏജന്റുകളാണ് താഴെ കൊടുത്തിരിക്കുന്നത്. ഇതിൽ ശരിയായ ജോഡി ഏത് ?\n(i) G. S. I. — ജിയോളജിക്കൽ സർവ്വേ ഓഫ് ഇന്ത്യ\n(ii) O.N.G.C. — ഓയിൽ ആന്റ് നാച്ചുറൽ ഗ്യാസ് കമ്മീഷൻ\n(iii) H. C. L. — ഹിന്ദുസ്ഥാൻ കോപ്പർ ലിമിറ്റഡ്\n(iv) ഇവയെല്ലാം", options: ["(i)", "(ii)", "(iii)", "(iv)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ ശരിയായ പ്രസ്താവന ഏത് ?\n(i) സുസ്ഥിരവികസനം പരിസ്ഥിതി സൗഹാർദ്ദമാണ്.\n(ii) കൽക്കരിയും പെട്രോളും പുതുക്കാൻ സാധിക്കുന്ന വിഭവങ്ങളാണ്.\n(iii) ആഗോളതാപനം ഭൂമാന്തരീക്ഷത്തിലുള്ള താപവർദ്ധനയെ സൂചിപ്പിക്കുന്നു.", options: ["(i) & (iii)", "(ii)", "(i)", "(ii) & (iii)"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2019-20 ൽ ഇന്ത്യയിലെ ദേശീയ വരുമാനത്തിലേക്കുള്ള പ്രാഥമിക മേഖലയുടെ സംഭാവന.", options: ["15%", "16.5%", "10%", "20%"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2020-ലെ സാമ്പത്തികശാസ്ത്ര നോബൽ പുരസ്ക്കാര ജേതാക്കൾ.", options: ["പോൾ ആർ. മിൽഗ്രാം, റോബർട്ട് ബിവിൽസൺ", "ഹാർവി ജെ. ആൾട്ടർ, മൈക്കിൾ ഹൗട്ടൺ", "റെയ്നഡ്ഗെൻസൽ", "റോജർ പെൻറോസ്, ആൻഡ്രിയ ഗെസ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒന്നാം പാർലമെന്റിലെ പ്രതിപക്ഷ നേതാവായിരുന്നു", options: ["ജയപ്രകാശ് നാരായൺ", "ലാൽ ബഹദൂർ ശാസ്ത്രി", "എ. കെ. ഗോപാലൻ", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിലെ തെക്കേയറ്റത്തെ നിയമസഭാ മണ്ഡലം.", options: ["കോവളം", "നെയ്യാറ്റിൻകര", "വർക്കല", "പാറശ്ശാല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വിദ്യാഭ്യാസ വകുപ്പ് തയ്യാറാക്കിയ ഓൺലൈൻ ക്ലാസ്സുകൾ സംപ്രേക്ഷണം ചെയ്യുന്നത്.", options: ["വിക്ടേഴ്സ് ചാനൽ", "കൈരളി ചാനൽ", "മാതൃഭൂമി ചാനൽ", "കേരള വിഷൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനയുടെ 352-ാം വകുപ്പ് പ്രയോഗിക്കുന്നത്.", options: ["സംസ്ഥാന ഗവൺമെന്റിനെ പിരിച്ചുവിടാൻ", "കേന്ദ്രഗവൺമെന്റിന് കടമെടുക്കുന്നതിന്", "അടിയന്തരാവസ്ഥ പ്രഖ്യാപിക്കാൻ", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കോവിഡ് പ്രതിരോധത്തിന്റെ ഭാഗമായി കാലുകൾ അണുവിമുക്തമാക്കുന്നതിന് ‘സാനിമാറ്റ്’ എന്ന ഉല്പന്നം വികസിപ്പിച്ചെടുത്തത്.", options: ["ബാംബൂ കോർപ്പറേഷൻ", "കേരള കശുവണ്ടി വികസന കോർപ്പറേഷൻ", "കേരള ഡ്രഗ്സ് ആന്റ് ഫാർമസ്യൂട്ടിക്കൽസ്", "കേരള കയർ കോർപ്പറേഷൻ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ശ്രീ നാരായണ ഗുരു ഓപ്പൺ സർവ്വകലാശാലയുടെ ആദ്യ വൈസ് ചാൻസലർ.", options: ["ഡോ. പി. എം. മുബാറക്ക് പാഷ", "ഡോ. ആർ. ചന്ദ്രബാബു", "ഡോ. രാജശ്രീ എം. എസ്സ്.", "ഡോ. ധർമ്മരാജൻ പി. കെ."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സമാധാനപരമായി ആയുധമില്ലാതെ സംഘടിക്കുവാനുള്ള അവകാശമാണ്.", options: ["സമത്വത്തിനുള്ള അവകാശം", "സ്വാതന്ത്ര്യത്തിനുള്ള അവകാശം", "ഭരണഘടനാപരമായ പരിഹാരത്തിനുള്ള അവകാശം", "ഇതൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ബാണാസുര സാഗർ ഡാം സ്ഥിതി ചെയ്യുന്നത്.", options: ["ഇടുക്കി", "കാസർഗോഡ്", "പാലക്കാട്", "വയനാട്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "വില്യം ലോഗൻ കമ്മീഷൻ കേരളത്തിലെ ഒരു കർഷക സമരത്തെ കുറിച്ച് പഠിക്കുവാൻ നിയോഗിക്കപ്പെട്ടതാണ്. ആ സമരമാണ്", options: ["മലബാർ കർഷക സമരം", "പുന്നപ്ര വയലാർ സമരം", "കയ്യൂർ – ചീമേനി സമരം", "മൊറാഴ സമരം"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "പിന്നോക്ക വിഭാഗ പട്ടിക തയ്യാറാക്കാൻ അതത് സംസ്ഥാനങ്ങൾക്കുള്ള അധികാരം തിരിച്ചു നൽകുന്ന ഭരണഘടനാ ഭേദഗതിയാണ്", options: ["101-ാം ഭരണഘടനാ ഭേദഗതി", "120-ാം ഭരണഘടനാ ഭേദഗതി", "127-ാം ഭരണഘടനാ ഭേദഗതി", "125-ാം ഭരണഘടനാ ഭേദഗതി"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഓൺലൈൻ പഠനത്തിന് കുടുംബശ്രീയുമായി ചേർന്ന് ‘വിദ്യാശ്രീ’ പദ്ധതി നടപ്പിലാക്കുന്നത്.", options: ["വിദ്യാഭ്യാസ വകുപ്പ്", "കേരള സ്റ്റേറ്റ് ഫിനാൻഷ്യൽ എന്റർപ്രൈസസ്", "സാംസ്ക്കാരിക വകുപ്പ്", "കേരള ഫിനാൻഷ്യൽ കോർപ്പറേഷൻ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ജസ്റ്റിസ് എൻ. വി. രമണ ഇപ്പോഴത്തെ", options: ["ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ്", "അറ്റോർണി ജനറൽ", "സോളിസിറ്റർ ജനറൽ", "സുപ്രീംകോടതി ചീഫ് ജസ്റ്റിസ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഏറ്റവും നല്ല കർഷകന് കേരള സർക്കാർ നൽകുന്ന അവാർഡ്.", options: ["കർഷകോത്തമ", "കേരളോത്തമ", "കർഷകശ്രീ", "കേരകേസരി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സ്റ്റേറ്റ് ലിസ്റ്റിൽ പെടുന്നതാണ്", options: ["റെയിൽവേ", "കമ്പിത്തപാൽ", "പൊതുജനാരോഗ്യം", "ബാങ്കിംഗ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അഡ്രിനൽ കോർട്ടക്സ് ഉൽപാദിപ്പിക്കുന്ന ഹോർമോണുകളുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകളിൽ ശരിയായവ തെരഞ്ഞെടുക്കുക.\n(i) വൃക്കയിൽ പ്രവർത്തിച്ച് ശരീരത്തിലെ ലവണ-ജല സന്തുലനാവസ്ഥ നിലനിർത്തുന്നു.\n(ii) കാൽസ്യത്തിന്റെ അളവ് ക്രമീകരിക്കുന്നു.\n(iii) ലൈംഗിക വളർച്ചയേയും ധർമ്മങ്ങളേയും നിയന്ത്രിക്കുന്നു.\n(iv) ദൈനംദിന പ്രവർത്തനങ്ങളുടെ താളക്രമം പാലിക്കുന്നു.", options: ["ഒന്നും നാലും ശരി", "രണ്ടും നാലും ശരി", "ഒന്നും മൂന്നും ശരി", "രണ്ടും മൂന്നും ശരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അയഡിൻ ചേർത്ത ഉപ്പ് നിർബന്ധമാക്കുക വഴി ഉന്മൂലനം ചെയ്യാനുദ്ദേശിച്ച അപര്യാപ്തതാ രോഗങ്ങൾ തെരഞ്ഞെടുക്കുക.\n(i) ക്രെറ്റിനിസം\n(ii) സ്കർവി\n(iii) മിക്സെഡിമ\n(iv) ഡിമെൻഷ്യ", options: ["ഒന്നും രണ്ടും", "ഒന്നും മൂന്നും", "രണ്ടും നാലും", "രണ്ടും മൂന്നും"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നാഷണൽ പാർക്കുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ കണ്ടെത്തുക.\n(i) ആവാസവ്യവസ്ഥകളെ പരിരക്ഷിച്ചുകൊണ്ട് വന്യജീവികളുടെ വംശനാശം തടയുക.\n(ii) പൊതുജന പങ്കാളിത്തത്തോടെ ഒരു പ്രദേശം സംരക്ഷിക്കപ്പെടുക.\n(iii) വന്യജീവി സംരക്ഷണത്തോടൊപ്പം പ്രകൃതി വിഭവങ്ങളും ഭൂമ സവിശേഷതകളും സംരക്ഷിക്കുക.\n(iv) ഒരു മേഖലയിലെ ചരിത്ര സ്മാരകങ്ങൾ സംരക്ഷിക്കുക.", options: ["മൂന്നും നാലും ശരി", "ഒന്നും നാലും ശരി", "ഒന്നും രണ്ടും ശരി", "രണ്ടും മൂന്നും ശരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "എലിപ്പനി അഥവാ ലെപ്റ്റോസ്പൈറോസിസ് എന്ന രോഗം എന്ത് തരം രോഗാണു ആണ് ഉണ്ടാക്കുന്നത് ?", options: ["വൈറസ്", "ഫംഗസ്", "ബാക്ടീരിയ", "പാരസൈറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആശാപ്രവർത്തകരുടെ യോഗ്യത ; ഇതിൽ തെറ്റായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക.", options: ["പ്ലസ് 2 പാസ്സായിരിക്കണം.", "അതെ പഞ്ചായത്തിലെ വ്യക്തി ആയിരിക്കണം.", "ഒരു വനിത ആയിരിക്കണം.", "25-45 വയസ്സ് പ്രായപരിധിയിൽ ഉള്ള ആളാകണം."], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഫുഡ് & ഡ്രഗ് അഡ്മിനിസ്ട്രേഷൻ (എഫ്. ഡി. എ.) പൂർണ്ണ അംഗീകാരം കിട്ടിയ കോവിഡ് വാക്സിൻ ഏതാണ് ?", options: ["കോവാക്സിൻ", "കോവിഷീൽഡ്", "ഫൈസർ", "മൊഡേണ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "രക്തസമ്മർദ്ദത്തെപ്പറ്റി തെറ്റായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക.", options: ["പുകവലി രക്തസമ്മർദ്ദം കൂട്ടും.", "രക്തസമ്മർദ്ദം പരിശോധിക്കാൻ രക്ത സാമ്പിൾ ആവശ്യമില്ല.", "ഉപ്പ് അധികം ഉപയോഗിക്കുന്നത് രക്തസമ്മർദ്ദം കൂടാൻ കാരണമാകില്ല.", "രക്തസമ്മർദ്ദം വീട്ടിലിരുന്ന് പരിശോധിക്കാം."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാരിന്റെ ആർദ്രം പദ്ധതിയെപ്പറ്റി തെറ്റായ പ്രസ്താവന തിരഞ്ഞെടുക്കുക.", options: ["പ്രാഥമിക ആരോഗ്യകേന്ദ്രങ്ങളിൽ കിടത്തി ചികിത്സ ആരംഭിക്കുക.", "പ്രാഥമിക ആരോഗ്യകേന്ദ്രങ്ങൾ കുടുംബാരോഗ്യ കേന്ദ്രങ്ങൾ ആയി മാറ്റുക.", "രോഗീ സൗഹൃദ ആശുപത്രി ആക്കുക.", "മാതൃ-ശിശു സേവനങ്ങൾ ലഭ്യമാക്കുക."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഏറ്റവും കൂടുതൽ വീക്ഷണവിസ്തൃതിയുള്ളത് ഏത് തരം ദർപ്പണങ്ങൾക്കാണ് ?", options: ["കോൺകേവ്", "കോൺവെക്സ്", "സമതലദർപ്പണം", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചോക്ക് ഉപയോഗിച്ച് ബ്ലാക്ക് ബോർഡിൽ വരച്ചാൽ ചോക്കുകണങ്ങൾ ബ്ലാക്ക് ബോർഡിൽ പറ്റിപിടിക്കുന്നത് എന്തുകൊണ്ടാണ് ?", options: ["അഡ്ഹിഷൻ ബലം", "കൊഹിഷൻ ബലം", "വിസ്കസ് ബലം", "പ്രതലബലം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "1000 kg മാസുള്ള കാറും 2000 kg മാസുള്ള ബസും ഒരേ പ്രവേഗത്തിൽ സഞ്ചരിക്കുന്നുവെങ്കിൽ ഏതിനാണ് ആക്കം കൂടുതൽ ?", options: ["ബസിന്റെയും കാറിന്റെയും ആക്കം തുല്യമായിരിക്കും", "1000 kg മാസുള്ള കാറിന്", "2000 kg മാസുള്ള ബസിന്", "കൃത്യമായി പറയാൻ സാധിക്കില്ല"], correctOptionIndex: 2 },
  // Q45–Q73 (pages 30–33)
  { subjectCode: "general-knowledge", questionMl: "അന്താരാഷ്ട്ര ആസ്ട്രോണമിക്കൽ യൂണിയൻ (IAU) ഏത് ഇന്ത്യൻ ഭൗതികശാസ്ത്രജ്ഞയുടെ പേരാണ് HD86081 എന്ന നക്ഷത്രത്തിന് നൽകിയത് ?", options: ["അർച്ചന ഭട്ടാചാര്യ", "ഇന്ദ്രാണി ബോസ്", "നീലിമ ഗുപ്ത", "ബിഭ ചൗധരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ ന്യൂട്രിനോ ഒബ്സർവേറ്ററി പ്രോജക്ട് സ്ഥാപിക്കുന്നത് എവിടെയാണ് ?", options: ["വയനാട്", "തേനി", "ഹൈദരാബാദ്", "തഞ്ചാവൂർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു അക്വേറിയത്തിന്റെ ചുവട്ടിൽ നിന്നും ഉയരുന്ന വായുകുമിളയുടെ വലിപ്പം മുകളിലേയ്ക്ക് എത്തുന്തോറും കൂടിവരുന്നു. ഇതുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന ഏത് ?", options: ["ബോയിൽ നിയമം – മർദ്ദം കുറയുകയും വ്യാപ്തം കൂടുകയും ചെയ്യുന്നു.", "ചാൾസ് നിയമം – താപനില കൂടുകയും വ്യാപ്തം കൂടുകയും ചെയ്യുന്നു.", "ബോയിൽ നിയമം – മർദ്ദം കൂടുകയും വ്യാപ്തം കൂടുകയും ചെയ്യുന്നു.", "ചാൾസ് നിയമം – താപനില കുറയുകയും വ്യാപ്തം കുറയുകയും ചെയ്യുന്നു."], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു മൂലകം എന്തെന്ന് നിർണയിക്കുന്നത് അതിന്റെ ഒരാറ്റത്തിലുള്ള ഏത് കണമാണ് ?", options: ["ന്യൂട്രോൺ", "ഇലക്ട്രോൺ", "പ്രോട്ടോൺ", "മീസോണുകൾ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അലുമിനിയത്തിന്റെ അയിരിന്റെ സാന്ദ്രീകരണത്തിന് ഉപയോഗിക്കുന്ന പ്രക്രിയയുടെ പേരെന്ത് ?", options: ["പ്ലവനപ്രക്രിയ", "ലീച്ചിങ്", "ജലപ്രവാഹത്തിൽ കഴുകിയെടുക്കുക", "കാന്തികവിഭജനം"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "2020-ൽ രസതന്ത്രത്തിനുള്ള നോബൽ സമ്മാനം ലഭിച്ചത് ഇവരിൽ ആർക്കാണ് ?", options: ["പോൾ R. മിൽഗ്രോവ്", "ലൂയി ഗ്ലക്ക്", "ആൻഡ്രിയ ഗെസ്", "ജെന്നിഫർ ഡൗഡ്ന"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ശാന്തിസ്വരൂപ് ഭട്നഗർ അവാർഡ് നൽകുന്നത് ഏത് മേഖലയിൽ മികച്ച സംഭാവനകൾ നൽകുന്നവർക്കാണ് ?", options: ["ശാസ്ത്രം", "കായികം", "സാഹിത്യം", "സംഗീതം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ടിപ്പുവിന്റെ പടയോട്ടം ചുമർചിത്രമായി ചിത്രണം ചെയ്തിട്ടുള്ള പള്ളി.", options: ["ചേപ്പാട് പള്ളി", "കാഞ്ഞൂർ പള്ളി", "കൊരട്ടി പള്ളി", "അകപ്പറമ്പ് പള്ളി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘ആരൊരാളെൻ കുതിരയെക്കെട്ടുവാൻ\nആരൊരാളതിൻ മാർഗ്ഗം മുടക്കുവാൻ ?\nദിഗ്വിജയത്തിനെൻ സർഗ്ഗശക്തിയാ –\nമിക്കുതിരയെ വിട്ടയയ്ക്കുന്നു ഞാൻ !’\nവയലാർ രാമവർമ്മയുടെ ഈ കാവ്യശകലം ഏത് കവിതയിൽ നിന്നാണ് ?", options: ["മുളങ്കാട്", "തൂലികപ്പടയാളി", "തീജ്വാലകൾ", "അശ്വമേധം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ടോക്കിയോ ഒളിമ്പിക്സ് 2020. തെറ്റായ പ്രസ്താവന ഏത് ?", options: ["ജാവലിൻ ത്രോയിൽ നീരജ് ചോപ്ര സ്വർണം നേടി.", "ഭാരോദ്വഹനത്തിലെ 49 കിലോഗ്രാം വിഭാഗത്തിൽ മീര ഭായ് ചാനു വെള്ളി മെഡൽ നേടി.", "പി. വി. സിന്ധുവാണ് ബാഡ്മിന്റണിൽ വെള്ളി നേടി തുടർച്ചയായ രണ്ട് ഒളിമ്പിക്സിൽ മെഡൽ സ്വന്തമാക്കുന്ന ആദ്യ ഇന്ത്യൻ വനിത കായിക താരം.", "ഡോ. ഫൈൻ സി. ദത്തനാണ് ബാഡ്മിന്റൻ മത്സരം നിയന്ത്രിക്കുന്നതിന് ഒളിമ്പിക്സ് അംപയർ പാനലിലേക്ക് തിരഞ്ഞെടുക്കപ്പെട്ട ഏക ഇന്ത്യക്കാരനായ മലയാളി."], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "കോവിഡ് വാക്സിൻ 100% ജനങ്ങൾക്കും ലഭ്യമാക്കിയ ആദ്യ ഇന്ത്യൻ നഗരം ഏത് ?", options: ["ചെന്നൈ", "മുംബൈ", "ഭുവനേശ്വർ", "കൊച്ചി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന ജോഡികളിൽ ഏതാണ് ശരിയല്ലാത്ത ജോഡി ?", options: ["ഗദ്ദിക — വയനാട്", "അർജ്ജുന നൃത്തം — കോട്ടയം", "കണ്യാർ കളി — പാലക്കാട്", "മാർഗംകളി — തിരുവനന്തപുരം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സാഹിത്യ അക്കാദമി അവാർഡ് നേടിയ ‘തൃക്കോട്ടൂർ പെരുമ’ ആരുടെ കൃതിയാണ് ?", options: ["യു. എ. ഖാദർ", "ആർ. വിശ്വനാഥൻ", "സേതു", "എൻ. മോഹനൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അധ്യാപകർക്ക് കുട്ടികളുമായി നേരിട്ട് സംവദിക്കാനും സ്വകാര്യത ഉറപ്പാക്കാനും പൊതു വിദ്യാഭ്യാസ വകുപ്പ് സജ്ജമാക്കിയ ലേണിംഗ് മാനേജ്മെന്റ് സിസ്റ്റം.", options: ["ആർ. സ്യൂട്ട്", "ജി. സ്യൂട്ട്", "ഫസ്റ്റ് ബെൽ. 1", "ഫസ്റ്റ് ബെൽ. 2"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു Internet resource അഡ്രസ്സിനെ ———— എന്ന് വിളിക്കുന്നു.", options: ["URL", "SQL", "FTP", "HTML"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "MAC അഡ്രസ്സിൽ എത്ര അക്കങ്ങൾ ഉണ്ട് ?", options: ["8", "10", "12", "14"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തന്നിരിക്കുന്നവയിൽ ഏറ്റവും വേഗത കൂടിയ മെമ്മറി ഏതാണ് ?", options: ["Hard disk", "RAM", "CD", "Cache"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ ഫ്രീ സോഫ്റ്റ്‌വെയർ അല്ലാത്തത് ഏത് ?", options: ["MySQL", "GIMP", "Windows", "Apache"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "Indian IT Act-2000 നിയമങ്ങളിൽ Cyber Terrorism ആയി ബന്ധപ്പെട്ട ശിക്ഷകൾ നിർവചിക്കപ്പെട്ടിരിക്കുന്നത് ഏത് സെക്ഷനിൽ ആണ് ?", options: ["65", "66F", "67", "67A"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2005 ലെ വിവരാവകാശ നിയമപ്രകാരം, വിവരാവകാശ കമ്മീഷനിലെ കേന്ദ്ര അംഗങ്ങളെ തിരഞ്ഞെടുക്കുന്നതിന് വേണ്ടിയുള്ള സമിതിയിൽ ഉൾപ്പെടാത്തത് ആരാണ് ?", options: ["പ്രധാനമന്ത്രി", "ലോക്സഭയിലെ പ്രതിപക്ഷ നേതാവ്", "ലോകസഭാ സ്പീക്കർ", "പ്രധാനമന്ത്രി നിർദ്ദേശിക്കാവുന്ന ഒരു കേന്ദ്ര ക്യാബിനറ്റ് മന്ത്രി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഭോക്തൃ നിയമത്തിലെ ജില്ലാ ഉപഭോക്തൃ ഫോറവുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നവയിൽ ശരിയായ ഉത്തരം ഏത് ?", options: ["ജില്ലാ ഉപഭോക്തൃ തർക്ക പരിഹാര ഫോറത്തിന് പ്രസിഡന്റും കൂടാതെ കുറഞ്ഞത് മൂന്ന് അംഗങ്ങളും ഉണ്ടാകണം.", "ജില്ലാ ഉപഭോക്തൃ തർക്ക പരിഹാരത്തിന്റെ പ്രസിഡന്റിനെ നിയമിക്കുന്നത് രാഷ്ട്രപതിയുടെ ഉത്തരവ് പ്രകാരം ആണ്.", "ജില്ലാ ഉപഭോക്തൃ തർക്ക പരിഹാര ഫോറത്തിലെ അംഗങ്ങളെ നിയമിക്കുന്നതിന് ഫോറം പ്രസിഡന്റിന്റെ ശുപാർശ ആവശ്യമാണ്.", "ഇവയിൽ ഒന്നും ശരിയല്ല."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സ്ത്രീകൾക്ക് എതിരെയുള്ള ഗാർഹിക പീഡനത്തിൽ നിന്നും സംരക്ഷണം ലഭിക്കുന്നതിന് വേണ്ടിയുള്ള നിയമത്തിൽ “പ്രൊട്ടക്ഷൻ ഓഫീസറെ” നിയമിക്കുന്നതിന് അധികാരപ്പെടുത്തിയിരിക്കുന്നത് ആരാണ് ?", options: ["സംസ്ഥാന സർക്കാർ", "കേന്ദ്ര സർക്കാർ", "ബന്ധപ്പെട്ട സംസ്ഥാനങ്ങളിലെ ഹൈക്കോടതി", "ഇവരിൽ ആരും അല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "2007 ലെ മാതാപിതാക്കൾക്കും മുതിർന്ന പൗരന്മാർക്കും സംരക്ഷണച്ചിലവിനും അഭിവൃദ്ധിക്കും വേണ്ടിയുള്ള നിയമം അനുസരിച്ച് വകുപ്പ് 7 പ്രകാരം രൂപീകരിക്കേണ്ട ട്രിബ്യൂണലുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നവയിൽ ശരിയായ ഉത്തരം ഏതാണ് ?", options: ["ട്രിബ്യൂണൽ രൂപീകരിക്കേണ്ടത് സംസ്ഥാന സർക്കാർ ആണ്.", "ട്രിബ്യൂണലിന്റെ അദ്ധ്യക്ഷൻ സബ് ഡിവിഷണൽ ഓഫീസർ കുറയാത്ത പദവിയിലുള്ള ഉദ്യോഗസ്ഥൻ ആയിരിക്കണം.", "മേൽപറഞ്ഞ ഉത്തരം ‘A’ യും ‘B’ യും ശരിയാണ്.", "മേൽപറഞ്ഞ ഉത്തരം ‘A’ യും ‘B’ യും ശരിയല്ല."], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ വനിതാ കമ്മീഷൻ നിയമപ്രകാരം അതിന്റെ കമ്മീഷൻ രൂപീകരണവുമായി താഴെ പറയുന്നവയിൽ ശരിയായ ഉത്തരം ഏതാണ് ?", options: ["കമ്മീഷൻ അദ്ധ്യക്ഷയെ നാമ നിർദ്ദേശം ചെയ്യേണ്ടത് കേന്ദ്ര ഗവൺമെന്റാണ്.", "കമ്മീഷൻ അംഗങ്ങളിൽ പട്ടിക ജാതിയിൽ നിന്നും പട്ടിക വർഗ്ഗത്തിൽ നിന്നും ഉള്ള ഓരോ അംഗങ്ങൾ ഉണ്ടായിരിക്കണം.", "കമ്മീഷന്റെ അംഗങ്ങളുടെ കാലാവധി മൂന്ന് വർഷം ആയിരിക്കും.", "മേൽപറഞ്ഞ മൂന്ന് ഉത്തരങ്ങളും ശരിയാണ്."], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷനുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നവയിൽ നിന്നും ശരിയായ ഉത്തരം തിരഞ്ഞെടുക്കുക.", options: ["കമ്മീഷൻ അംഗങ്ങളായി തിരഞ്ഞെടുക്കുന്നവർക്ക് കാലാവധി വ്യത്യാസമില്ലാതെ 70 വയസ്സ് വരെ ആ പദവിയിൽ തുടരാവുന്നതാണ്.", "നിലവിൽ കമ്മീഷന്റെ അദ്ധ്യക്ഷൻ 2021ൽ നിയമിതനായ ജസ്റ്റീസ് അരുൺ കുമാർ മിശ്രയാണ്.", "മേൽപറഞ്ഞവയിൽ ‘A’ യും ‘B’ യും ശരിയല്ല.", "മേൽപറഞ്ഞവയിൽ ‘A’ യും ‘B’ യും ശരിയാണ്."], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ലൈംഗികാതിക്രമങ്ങളിൽ നിന്നും കുട്ടികൾക്കുള്ള സംരക്ഷണം ലഭിക്കുന്നതിനുള്ള നിയമം അനുസരിച്ച് താഴെ പറയുന്ന രണ്ട് പ്രസ്താവനകൾ ശ്രദ്ധിച്ച ശേഷം ശരിയായ ഉത്തരം തിരഞ്ഞെടുക്കുക.\n(i) ഈ നിയമം അനുസരിച്ചുള്ള കുട്ടികൾ എന്ന് ഉള്ളതിന് ആൺ-പെൺ വ്യത്യാസമില്ല.\n(ii) പ്രായം സംബന്ധിച്ച് നിയമത്തിൽ പറഞ്ഞിരിക്കുന്ന നിർവ്വചന പ്രകാരം അത് ‘16’ വയസ്സിൽ താഴെയായിരിക്കണം.", options: ["പ്രസ്താവനകളിൽ (i) ഉം (ii) ഉം ശരിയാണ്", "പ്രസ്താവനകളിൽ (i) മാത്രം ശരിയാണ്", "പ്രസ്താവനകളിൽ (ii) മാത്രം ശരിയാണ്", "പ്രസ്താവനകളിൽ (i) ഉം (ii) ഉം ശരിയല്ല"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2, 6, 10, ... എന്ന ശ്രേണിയുടെ അറുപത്തിയെട്ടാം പദവും എഴുപത്തിരണ്ടാം പദവും തമ്മിലുള്ള വ്യത്യാസം എത്രയാണ് ?", options: ["4", "14", "16", "20"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ചുവടെ നൽകിയിരിക്കുന്നവയിൽ ഏത് സമയം വരുമ്പോഴാണ് ഒരു ക്ലോക്കിലെ മണിക്കൂർ സൂചിയും മിനിട്ട് സൂചിയും തമ്മിൽ 45 ഡിഗ്രി കോണളവ് വരുന്നത് ?", options: ["3 : 15", "2 : 00", "8 : 40", "7 : 30"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3 : 54 ആയാൽ 5 : ————", options: ["150", "67", "100", "97"], correctOptionIndex: 0 },
  // Q74–Q100 (pages 34–36)
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ 30 മീറ്റർ കിഴക്കോട്ട് നടന്ന് വലതു വശത്തേക്ക് തിരിഞ്ഞ് 40 മീറ്റർ നടന്നു. വീണ്ടും വലതുവശത്തേക്ക് തിരിഞ്ഞ് 60 മീറ്റർ നടക്കുകയും തുടർന്ന് ഇടത്തേക്കു തിരിഞ്ഞ് 40 മീറ്റർ നടക്കുകയും ചെയ്തു. വീണ്ടും ഇടത്തേക്കു തിരിഞ്ഞു 30 മീറ്റർ നടന്നു. തുടർന്ന് 50 മീറ്റർ വടക്കു കിഴക്ക് ദിശയിൽ നടന്നു. ഇപ്പോൾ അയാൾ യാത്ര തുടങ്ങിയ സ്ഥലത്തുനിന്ന് എത്ര അകലത്തിലാണ് ?", options: ["250 മീറ്റർ", "50 മീറ്റർ", "150 മീറ്റർ", "100 മീറ്റർ"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു കോഡ് ഭാഷയിൽ D = 32 ഉം G = 98 ഉം ആയാൽ ഈ ഭാഷയിൽ FACE എന്നത് എങ്ങനെ എഴുതാം ?", options: ["4882450", "4882440", "7221850", "54102143"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "√((2²)² + 2(2⁻¹) + (2¹⁰)^(1/2)) =", options: ["6", "√20", "√48", "7"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരാൾ അദ്ദേഹത്തിന്റെ കയ്യിൽ ഉണ്ടായിരുന്ന തുക പകുതി വീതം രണ്ട് ബാങ്കുകളിലായി നിക്ഷേപിച്ചു. ഒന്നാമത്തെ ബാങ്കിൽ സാധാരണ പലിശ നിരക്കിലും രണ്ടാമത്തെ ബാങ്കിൽ കൂട്ടുപലിശ നിരക്കിലുമാണ് നിക്ഷേപിച്ചത്. രണ്ടുവർഷം കഴിഞ്ഞ് പലിശ നോക്കിയപ്പോൾ ആദ്യത്തെ ബാങ്കിൽ 600 രൂപയും രണ്ടാമത്തെ ബാങ്കിൽ 618 രൂപയും ഉണ്ടായിരുന്നു. രണ്ട് ബാങ്കുകളിൽ നിന്നും മൂന്നു വർഷം കഴിയുമ്പോൾ അദ്ദേഹം പലിശ പിൻവലിച്ചാൽ പലിശയിൽ വരുന്ന വ്യത്യാസം എത്രയാണ് ?", options: ["54.00", "36.00", "36.42", "55.08"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ബസ്സിൽ യാത്ര ചെയ്തിരുന്ന 21 പേരുടെ ശരാശരി ടിക്കറ്റ് നിരക്ക് 25 രൂപയായിരുന്നു. അടുത്ത സ്റ്റോപ്പിൽ ഒരാൾ ഇറങ്ങിയപ്പോൾ ബാക്കിയുള്ളവരുടെ ശരാശരി ടിക്കറ്റ് നിരക്ക് 25 രൂപ 40 പൈസയായി മാറിയെങ്കിൽ ഇറങ്ങിയ ആളുടെ ടിക്കറ്റ് നിരക്ക് എത്രയാണ് ?", options: ["17", "25.20", "15.40", "23"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ഗ്രാം സ്വർണത്തിന് 4,500 രൂപ നിരക്കിൽ 10 ഗ്രാമിന്റെ ഒരു സ്വർണാഭരണം വാങ്ങിയപ്പോൾ വിലയുടെ 3% ജി. എസ്. ടി. യും 10% പണിക്കൂലിയും നൽകേണ്ടി വന്നു. കൂടാതെ പണിക്കൂലിയുടെ 5% ജി. എസ്. ടി. യും നൽകേണ്ടി വന്നു. അപ്പോൾ ഈ മോതിരത്തിന്റെ വില എത്രയാണ് ?", options: ["Rs. 50,850", "Rs. 49,500", "Rs. 51,075", "Rs. 49,725"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ആകെ വക്കുകളുടെ നീളം 36 സെന്റീമീറ്റർ ആയ ഒരു സമചതുരക്കട്ടയുടെ വ്യാപ്തം എത്രയാണ് ?", options: ["64", "27", "81", "36"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Read the following four parts of a sentence and rearrange them to make a meaningful sentence. Then identify which part should come second in the sentence.\nA) in relationships with others   B) to be human   C) is to engage   D) and with the world", options: ["in relationships with others", "to be human", "is to engage", "and with the world"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Identify the part of the given sentence which has a grammatical error in it.\n(A) I want to read and write  (B) so that I can stop  (C) having the shadow of others  (D) No error", options: ["I want to read and write", "so that I can stop", "having the shadow of others", "No error"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "She would have reached here in time ————", options: ["if she has a scooter", "if she had a scooter", "if she has had a scooter", "if she had had a scooter"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Ishan asked her, “Why didn't you tell me ?” This sentence can be reported as :", options: ["Ishan asked her why she hadn't told him.", "Ishan asked her why didn't she tell him.", "Ishan asked her why hadn't she told him.", "Ishan asked her why she hasn't told him."], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "The captain as well as the players ————", options: ["were responsible for the failure", "was responsible for the failure", "are responsible for the failure", "have been responsible for the failure"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "The ———— look on her face was really shocking.", options: ["virulent", "vibe", "vicissitude", "virago"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "His ———— was that he was on board the train at the time of the crime.", options: ["impromptu", "ergo", "vice versa", "alibi"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "He sat there for hours ————", options: ["on end", "on hand", "on the fly", "on track"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Her health has always been very fragile. Pick out the word that is similar in meaning to the underlined word. (fragile)", options: ["fickle", "facade", "feeble", "facile"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "He didn't think of the unwelcome consequence for his unwise action. Identify the single word that can replace the underlined words. (unwelcome consequence)", options: ["ratification", "ramification", "rectification", "reification"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "പ്രതിഗ്രാഹികാ വിഭക്തിയുടെ പ്രത്യയം ഏത് ?", options: ["ഓട്", "ക്ക്", "ആൽ", "എ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "വിൺ + തലം = വിണ്ടലം – ഏത് സന്ധി ?", options: ["ആഗമ സന്ധി", "ലോപ സന്ധി", "ആദേശ സന്ധി", "ദ്വിത്വ സന്ധി"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ രൂപമേത് ?", options: ["മനുഷ്യത്വം", "മനുഷ്യത്തം", "മനുഷ്യത്ത്വം", "മനുഷ്യതം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "‘അങ്ങാടിപ്പാട്ട്’ എന്ന ശൈലിയുടെ അർത്ഥം ?", options: ["അങ്ങാടിയിലെ പാട്ട്", "പരസ്യം", "ഉച്ചത്തിൽ പാടുക", "രഹസ്യം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "അർത്ഥം എഴുതുക – അഹി", options: ["പക്ഷി", "മൃഗം", "പാമ്പ്", "തവള"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ആനവാരി രാമൻ നായർ എന്ന കഥാപാത്രത്തെ സൃഷ്ടിച്ചത്.", options: ["വൈക്കം മുഹമ്മദ് ബഷീർ", "തകഴി", "ഒ. വി. വിജയൻ", "കേശവ് ദേവ്"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ആഷാ മേനോൻ ആരുടെ തൂലികാനാമമാണ് ?", options: ["ശ്രീകുമാരൻ തമ്പി", "കുമാരനാശാൻ", "പി. സി. കുട്ടിക്കൃഷ്ണൻ", "കെ. ശ്രീകുമാർ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "എം. ടി. വാസുദേവൻ നായർക്ക് വയലാർ അവാർഡ് നേടിക്കൊടുത്ത കൃതി.", options: ["അസുര വിത്ത്", "രണ്ടാമൂഴം", "കാലം", "വാനപ്രസ്ഥം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "Lion's share എന്നതിന് സമാനമായ മലയാള ശൈലി.", options: ["സിംഹാസനം", "സിംഹ ഗർജ്ജനം", "സിംഹ ഭാഗം", "സിംഹ രാജാവ്"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ഭാര്യ എന്ന പദത്തിന്റെ പര്യായം.", options: ["കളത്രം", "വിധവ", "മിത്രം", "വിഭാര്യൻ"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC Asst Gr II / Sergeant (110/2021-M, 11-Nov-2021) Official Final Key",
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
