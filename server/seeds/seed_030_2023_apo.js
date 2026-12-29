import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC 10th Level Mains 2023 (030/2023-M Final Key)";
const EXAM_YEAR = 2023;
const MOCK_TEST_TITLE =
  "Asst. Prison Officer / 10th Mains 2023 (030/2023-M) — Official PYQ Mock Test (87 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 147–163, Code A)
// Post: Assistant Prison Officer / Female APO - 10th Level Mains (25-Apr-2023)
// Official Final Answer Key (page 163, Code A). Duration: 75 min (87 general Qs).
// Included Q1–Q80 (general syllabus) + Q86–Q95 (NHRC & RTI Act), excluding:
//   - Q7, Q31, Q60 ('X' deleted in Final Key Code A)
//   - Q81–Q85 (Kerala Prisons Act rules) & Q96–Q100 (Prison psychology)
const QUESTIONS = [
  // Q1–Q17 (pages 149–151; Q7=X skipped)
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ തെറ്റായ ബന്ധം ഏതാണ് ?\ni) അയ്യങ്കാളി — സാധുജന പരിപാലന സംഘം\nii) വക്കം അബ്ദുൽ ഖാദർ മൗലവി — തിരുവിതാംകൂർ മുസ്ലീം മഹാജനസഭ\niii) വാഗ്ഭടാനന്ദൻ — സമത്വ സമാജം", options: ["i and iii", "iii മാത്രം", "ii and iii", "i മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1857-ലെ ഒന്നാം സ്വാതന്ത്ര്യസമരത്തെ സംബന്ധിച്ച് തെറ്റായ പ്രസ്താവന ഏതാണ് ?\ni) ഡൽഹിയിലെ സമരത്തിന്റെ നേതാവ് റാണിലക്ഷ്മിഭായ് ആണ്.\nii) ബീഹാറിലെ ആറയിൽ നേതൃത്വം വഹിച്ചത് നവാബ് വാജിദ് അലിഷായാണ്.\niii) കാൺപൂരിൽ സമരം നയിച്ചത് നാനാസാഹിബ് ആണ്.", options: ["i and ii", "ii and iii", "i മാത്രം", "iii മാത്രം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപറയുന്നവയിൽ ശരിയായ ക്രമം ഏതാണ് ?\ni) റൗലക്റ്റ് ആക്റ്റ് – 1915\nii) ദണ്ഡി മാർച്ച് – 1930\niii) സൈമൺ കമ്മീഷൻ ഇന്ത്യയിൽ – 1928\niv) ഗാന്ധി – ഇർവിൻ ഉടമ്പടി – 1931", options: ["i and ii", "ii and iv", "ii and iii", "ii, iii and iv"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "'സോഷ്യൽ കോൺട്രാക്റ്റ്' എന്ന ഗ്രന്ഥത്തിന്റെ രചയിതാവ് ആര് ?", options: ["വോൾട്ടയർ", "റൂസ്സോ", "പ്ലേറ്റോ", "മൊണ്ടസ്ക്യൂ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ സൺയാൽസെന്നിന്റെ “മൂന്ന്തത്വങ്ങളിൽ” ബാധകമല്ലാത്തത് ഏത് ?\ni) ദേശീയത\nii) സമഗ്രാധിപത്യം\niii) സോഷ്യലിസം\niv) ജനാധിപത്യം", options: ["i, ii and iii", "ii and iii", "iii and i", "ii മാത്രം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "2022-ഖത്തർ ലോകകപ്പ് ഫുട്ബോൾ മത്സരവുമായി ബന്ധപ്പെട്ട് താഴെപ്പറയുന്നവയിൽ തെറ്റായ പ്രസ്താവന ഏതാണ് ?\ni) ഏറ്റവും കൂടുതൽ ഗോളുകൾ നേടിയത് ഫ്രാൻസിന്റെ കൈലിയൻ എംബാപ്പെയാണ്.\nii) മികച്ച കളിക്കാരനുള്ള 'ഗോൾഡൻ ബോൾ' പുരസ്ക്കാരം നേടിയത് ലയണൽ മെസ്സിയാണ്.\niii) 2022-ലേത് അർജന്റീനയുടെ രണ്ടാം ലോകകപ്പ് കിരീട നേട്ടമാണ്.", options: ["iii മാത്രം", "ii and iii", "എല്ലാം ശരിയാണ്", "എല്ലാം തെറ്റാണ്"], correctOptionIndex: 0 },
  // Q7 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "ഉപ്പുജലതടാകമായ 'സാംബാർ തടാകം' സ്ഥിതി ചെയ്യുന്നത് ?", options: ["രാജസ്ഥാൻ", "പഞ്ചാബ്", "ഹരിയാന", "ഗുജറാത്ത്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ കൊടുത്തിരിക്കുന്നവയിൽ 'ഗംഗാനദീവ്യവസ്ഥ'യിൽ ഉൾപ്പെടാത്തതേത് ?", options: ["ചമ്പൽ", "ബൈതർണി", "ബെത്വ", "സോൺ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പമ്പാനദിയുടെ പതനസ്ഥാനം", options: ["അറബിക്കടൽ", "വേമ്പനാട്ട് കായൽ", "ബംഗാൾ ഉൾക്കടൽ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ അന്തരീക്ഷത്തിന്റെ ഏറ്റവും മുകളിലത്തെ പാളിയേത് ?", options: ["ട്രോപോസ്ഫിയർ", "സ്ട്രാറ്റോസ്ഫിയർ", "തെർമോസ്ഫിയർ", "മെസോസ്ഫിയർ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "പർവേസ് മുഷറഫ് ഏതു രാജ്യത്തിന്റെ മുൻ പട്ടാളമേധാവിയും, പ്രസിഡന്റും ആയിരുന്നു ?", options: ["അഫ്ഗാനിസ്ഥാൻ", "പാകിസ്ഥാൻ", "ഇറാൻ", "സൗദി അറേബ്യ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിൽ 1991 മുതൽ നടപ്പാക്കിയ സാമ്പത്തിക പരിഷ്കാരങ്ങളിൽ പെടാത്തതേത് ?", options: ["സ്വകാര്യവത്കരണം", "ഭൂപരിഷ്കരണം", "ആഗോളവൽക്കരണം", "ഉദാരവൽക്കരണം"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ 2023-24 ലെ കേന്ദ്രബജറ്റിൽ പ്രഖ്യാപിച്ചിട്ടുള്ളതിൻ പ്രകാരം ഓരോ വിഭാഗത്തിലുമുള്ള സർക്കാർ ചിലവ് താഴെ തന്നിരിക്കുന്ന പട്ടികയിൽ നിന്ന് ചേരുംപടി ചേർക്കുക.\n1) പ്രതിരോധം — a) 20%\n2) സബ്സിഡികൾ — b) 7%\n3) പെൻഷനുകൾ — c) 8%\n4) പലിശ തിരിച്ചടവ് — d) 4%", options: ["1 – c, 2 – b, 3 – d, 4 – a", "1 – a, 2 – c, 3 – d, 4 – b", "1 – d, 2 – a, 3 – c, 4 – b", "1 – c, 2 – b, 3 – a, 4 – d"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭാരതീയ റിസർവ്വ് ബാങ്കിനെ (RBI) സംബന്ധിച്ച് താഴെപറയുന്ന പ്രസ്താവനകളിൽ ശരിയായവ തിരഞ്ഞെടുക്കുക.\n1) 1935-ൽ സ്ഥാപിതമായി.\n2) ഒരു രൂപ മുതൽ എല്ലാ നോട്ടുകളും പുറത്തിറക്കുന്നു.\n3) 1949-ൽ ദേശസാൽക്കരിച്ചു.\n4) ആസ്ഥാനം മുംബൈ ആണ്.", options: ["1, 2 ഇവ ശരിയാണ്", "2, 3, 4 എന്നിവ ശരിയാണ്", "1, 3, 4 എന്നിവ ശരിയാണ്", "എല്ലാം ശരിയാണ് (1, 2, 3, 4)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന ഇന്ത്യയിലെ പ്രധാന ധാതുക്കളെ ലോകത്തിലെ അവയുടെ ഉല്പാദനസ്ഥാനത്തിന്റെ അടിസ്ഥാനത്തിൽ ശരിയായ ക്രമം ഏതാണെന്ന് കണ്ടെത്തുക.", options: ["കല്ലുരി, ഇരുമ്പയിര്, അഭ്രം (മൈക്ക), മാംഗനീസ്", "മാംഗനീസ്, അഭ്രം (മൈക്ക), ഇരുമ്പയിര്, കല്ലുരി", "അഭ്രം (മൈക്ക), കല്ലുരി, ഇരുമ്പയിര്, മാംഗനീസ്", "അഭ്രം (മൈക്ക), മാംഗനീസ്, ഇരുമ്പയിര്, കല്ലുരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയിലെ പഞ്ചവത്സര പദ്ധതികളുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്ന പ്രസ്താവനകളിൽ ശരിയായവ ഏത് ?\ni) ആസൂത്രണ കമ്മീഷൻ 1950-ൽ സ്ഥാപിച്ചു.\nii) ഒന്നാം പഞ്ചവത്സരപദ്ധതി കാർഷിക മേഖലയ്ക്ക് പ്രാധാന്യം നൽകി.\niii) ഇപ്പോൾ (2022-23) 14-ാമത് പഞ്ചവത്സര പദ്ധതിയാണ് നടക്കുന്നത്.\niv) 'സമത്വം' പഞ്ചവത്സര പദ്ധതിയുടെ പ്രധാന ലക്ഷ്യമാണ്.", options: ["i, ii ശരിയാണ്", "ii, iii, iv ശരിയാണ്", "i, ii, iv ശരിയാണ്", "i, ii, iii, iv ശരിയാണ്"], correctOptionIndex: 2 },
  // Q18–Q60 (pages 152–157; Q31=X, Q60=X skipped)
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഹരിതവിപ്ലവവുമായി ബന്ധമില്ലാത്തതേത് ?", options: ["എം. എസ്. സ്വാമിനാഥൻ", "ഉയർന്ന വിളവ് തരുന്ന വൈവിധ്യമാർന്ന വിളകൾ", "സി. സുബ്രഹ്മണ്യൻ", "ഡോ. വർഗീസ് കുര്യൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ നിർമ്മാണസഭയുമായി ബന്ധപ്പെട്ട ചുവടെ ചേർക്കുന്ന പ്രസ്താവനകളിൽ ശരിയേത് ?\ni) ഭരണഘടനാ നിർമ്മാണസഭയിലെ അംഗങ്ങളെ പ്രായപൂർത്തി വോട്ടവകാശത്തിന്റെ അടിസ്ഥാനത്തിലല്ല തിരഞ്ഞെടുക്കുന്നത്.\nii) എല്ലാ മതത്തിലേയും പ്രതിനിധികൾ ഭരണഘടനാ നിർമ്മാണസഭയിൽ ഉണ്ടായിരുന്നു.\niii) രാഷ്ട്രീയ പാർട്ടികളിൽ കോൺഗ്രസാണ് ഭരണഘടനാ നിർമ്മാണസഭയിൽ ആധിപത്യം സ്ഥാപിച്ചിരുന്നത്.", options: ["Only (i and ii)", "Only (ii and iii)", "Only (i and iii)", "All of the above (i, ii and iii)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ബ്രിട്ടീഷ് ഭരണഘടനയിൽ നിന്നും ഇന്ത്യൻ ഭരണഘടന കടം കൊണ്ടിട്ടുള്ള ആശയങ്ങളിൽ ശരിയായതേത് ?\ni) പാർലമെന്ററി സമ്പ്രദായം\nii) നിയമവാഴ്ച\niii) മൗലിക അവകാശങ്ങൾ", options: ["Only (i and iii)", "Only (ii and iii)", "Only (i and ii)", "All of the above (i, ii and iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ ചേർക്കുന്ന പ്രസ്താവനകളിൽ ശരിയേത് ?\ni) കീഴ്ക്കോടതികൾക്ക് മേൽ ചുമത്തുന്ന പ്രത്യേക ഉത്തരവുകളാണ് പ്രൊഹിബിഷൻ.\nii) അറസ്റ്റ് ചെയ്യപ്പെട്ട വ്യക്തിയെ ഹാജരാക്കുവാൻ ഇറക്കുന്ന പ്രത്യേക ഉത്തരവാണ് ഹാബിയസ് കോർപസ്.\niii) ഒരു ഉദ്യോഗസ്ഥന് മേൽ ചുമത്തുന്ന പ്രത്യേക ഉത്തരവാണ് മാൻഡമസ്.", options: ["All of the above (i, ii and iii)", "Only (ii and iii)", "Only (i and ii)", "Only (i and iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിലെ അനുച്ഛേദം 19 പ്രകാരമുള്ള സ്വാതന്ത്ര്യങ്ങളിൽ പെടാത്തതേത് ?\ni) ആവിഷ്കാര സ്വാതന്ത്ര്യം\nii) സംഘടനാ സ്വാതന്ത്ര്യം\niii) വിദ്യാഭ്യാസ സ്വാതന്ത്ര്യം", options: ["Only (i and ii)", "Only (ii and iii)", "Only (iii)", "All of the above (i, ii and iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നിർദ്ദേശക തത്വങ്ങളുടെ ലക്ഷ്യങ്ങളുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്നതിൽ ശരിയായ പ്രസ്താവന ഏതാണ് ?\ni) അന്തർദേശീയ സമാധാനം പരിപോഷിപ്പിക്കുക.\nii) കുടിൽ വ്യവസായം പരിപോഷിപ്പിക്കുക.\niii) ജീവിത നിലവാരം ഉയർത്തുക.", options: ["All of the above (i, ii and iii)", "Only (i and iii)", "Only (ii and iii)", "Only (i and ii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ ചേർക്കുന്നതിൽ സ്വത്തവകാശവുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനയേത് ?\ni) സ്വത്തവകാശം ഒരു മൗലിക അവകാശമാണ്.\nii) സ്വത്തവകാശം ഒരു നിയമാവകാശമാണ്.\niii) സ്വത്തവകാശം മൗലികാവകാശവും നിയമാവകാശവുമാണ്.", options: ["Only (ii)", "Only (i)", "Only (iii)", "All of the above (i, ii and iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ ചേർക്കുന്ന പ്രസ്താവനകളിൽ ശരിയേത് ?\ni) ഇന്ത്യൻ ഭരണഘടനാ ഭേദഗതി പ്രതിപാദിക്കുന്ന അനുച്ഛേദമാണ് 368.\nii) 12 മുതൽ 35 വരെയുള്ള അനുച്ഛേദങ്ങൾ മൗലിക അവകാശങ്ങളെക്കുറിച്ച് പ്രതിപാദിക്കുന്നു.\niii) അനുച്ഛേദം 32 പ്രകാരം ഹൈക്കോടതികൾക്ക് റിട്ട് പുറപ്പെടുവിക്കാം.", options: ["Only (ii and iii)", "Only (i and ii)", "Only (i)", "All of the above (i, ii and iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യൻ ഭരണഘടനയിലെ മൂന്നു ലിസ്റ്റുകളിൽ ഉൾപ്പെട്ട വിഷയങ്ങളുമായി ബന്ധപ്പെട്ട പ്രസ്താവനയാണ് ചുവടെ ചേർക്കുന്നത്. ശരിയായ പ്രസ്താവനയേത് ?\ni) കേന്ദ്ര ലിസ്റ്റ് — ബാങ്കിംഗ്, പൊതുജനാരോഗ്യം, പോലീസ്\nii) സംസ്ഥാന ലിസ്റ്റ് — ജയിൽ, മദ്യം, വാണിജ്യം\niii) കൺകറന്റ് ലിസ്റ്റ് — വനം, വിദ്യാഭ്യാസം, തൊഴിലാളിസംഘടനകൾ", options: ["Only (i and ii)", "Only (ii and iii)", "Only (i and iii)", "All of the above (i, ii and iii)"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ ചേർക്കുന്നതിൽ തെറ്റായ പ്രസ്താവന ഏത് ?\ni) യൂണിയൻ പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ (UPSC) ഒരു ഭരണഘടനാ സ്ഥാപനമാണ്.\nii) സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ (PSC) ഒരു ഭരണഘടനാ സ്ഥാപനമല്ല.\niii) സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷൻ (PSC) ചെയർമാനെ നിയമിക്കുന്നത് പ്രസിഡന്റാണ്.", options: ["Only (ii and iii)", "Only (i and iii)", "Only (i and ii)", "All of the above (i, ii and iii)"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ ചേർക്കുന്ന പ്രസ്താവനകളിൽ ശരിയേത് ?\ni) ഹിമാചൽപ്രദേശ്, മധ്യപ്രദേശ് എന്നിവയ്ക്ക് ഇരുസഭകളുള്ള നിയമനിർമ്മാണ സഭയാണുള്ളത്.\nii) ഉത്തർപ്രദേശ്, ആന്ധ്രാപ്രദേശ് എന്നിവയ്ക്ക് ഇരുസഭകളുള്ള നിയമനിർമ്മാണ സഭകളാണുള്ളത്.\niii) കർണാടകം, ബിഹാർ എന്നിവയ്ക്ക് ഇരുസഭകളുള്ള നിയമനിർമ്മാണ സഭകളാണുള്ളത്.", options: ["Only (i and ii)", "Only (i)", "Only (ii and iii)", "All of the above (i, ii and iii)"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ ചേർക്കുന്നതിൽ ശരിയായ പ്രസ്താവനയേത് ?\ni) ഭൂമിക്കടിയിലെ ജലസമൃദ്ധമായ ഭാഗത്തിന്റെ മുകൾ പരപ്പാണ് ജലപീഠം.\nii) ഉപരിതലജലം സംഭരിക്കപ്പെടുന്ന സ്വാഭാവിക ഇടങ്ങളാണ് തണ്ണീർത്തടങ്ങൾ.\niii) ജല പീഠത്തിന്റെ മുകൾ പരപ്പാണ് കിണറ്റിലെ ജലനിരപ്പ്.", options: ["Only (i and iii)", "Only (ii and iii)", "Only (i and ii)", "All of the above (i, ii and iii)"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനയേത് ?\ni) കേരള സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ ആദ്യത്തെ ചെയർപേഴ്സൺ ജസ്റ്റിസ് എം. എം. പരീദ് പിള്ളയാണ്.\nii) കേരള സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷൻ ഇപ്പോഴത്തെ ചെയർപേഴ്സൺ ജസ്റ്റിസ് ആന്റണി ഡൊമിനിക് ആണ്.\niii) ഡോക്ടർ എസ്. ബലരാമൻ, ശ്രീ. ടി. കെ. വിൽസൺ എന്നിവർ ആദ്യ മനുഷ്യാവകാശകമ്മീഷനിലെ അംഗങ്ങളായിരുന്നു.", options: ["Only (i and ii)", "Only (ii and iii)", "Only (i and iii)", "All of the above (i, ii and iii)"], correctOptionIndex: 3 },
  // Q31 skipped (X in Final Key)
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ 'O' രക്തഗ്രൂപ്പിനെ സംബന്ധിക്കുന്ന ശരിയായ വസ്തുത ഏത് ?", options: ["ആന്റിജനുകളായ 'A', 'B' എന്നിവ കാണുന്നു", "ആന്റിജൻ 'A' മാത്രം കാണുന്നു", "ആന്റിബോഡികളായ a, b എന്നിവ കാണുന്നു", "ആന്റിബോഡി 'a' മാത്രം കാണുന്നു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "'ജീവമണ്ഡലത്തിന്റെ സംരക്ഷകർ' എന്നറിയപ്പെടുന്നത് ആര് ?", options: ["സൂക്ഷ്മജീവികൾ", "സസ്യങ്ങൾ", "ജന്തുക്കൾ", "മലനിരകൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഹെപ്പറ്റൈറ്റിസിനെ സംബന്ധിക്കുന്ന തെറ്റായ പ്രസ്താവന ഏത് ?", options: ["ഒരു കരൾ സംബന്ധരോഗമാണ്", "ഫൈലേറിയൽ വിരകളാണ് ഇതിന് കാരണം", "മലിനജലത്തിലൂടെ വ്യാപിക്കുന്നു", "രക്തത്തിലെ ബിലിറൂബിന്റെ അളവ് കൂടുന്നു"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "DNA യിൽ ജീനിന്റെ സ്ഥാനം കണ്ടെത്താൻ സഹായിക്കുന്ന സങ്കേതികവിദ്യ ഏത് ?", options: ["ജീൻ എഡിറ്റിംഗ്", "ജീൻ തെറാപ്പി", "DNA ഫിംഗർ പ്രിന്റിംഗ്", "ജീൻ മാപ്പിംഗ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ജീവിതശൈലിരോഗം അല്ലാത്തത് ?", options: ["തൊണ്ടമുള്ള്", "ഫാറ്റിലിവർ", "ഹൃദയാഘാതം", "അമിത രക്തസമ്മർദ്ദം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "'ജനിതക പശ' എന്നറിയപ്പെടുന്ന എൻസൈം ഏത് ?", options: ["റെസ്ട്രിക്ഷൻ എൻഡോന്യൂക്ലിയേസ്", "ലയേസ്", "ലിഗേസ്", "ഹൈഡ്രോലേസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അൾട്രാവയലറ്റ് രശ്മികളുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ ഏത് ?\ni) തരംഗദൈർഘ്യം 400 nm മുതൽ 700 nm വരെയാണ്.\nii) മനുഷ്യശരീരത്തിൽ മെലാനിൻ ഉത്പാദിപ്പിക്കാൻ കാരണമാകുന്നു.\niii) ക്യാൻസർ സെല്ലുകളെ നശിപ്പിക്കാൻ ഉപയോഗിക്കുന്നു.\niv) ജലം ശുദ്ധീകരിക്കാൻ ഉപയോഗിക്കുന്നു.", options: ["i, ii", "i, iii", "ii, iv", "iii, iv"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഫോക്കസ്ദൂരം 20 cm ഉള്ള കോൺവെക്സ് ലെൻസിന്റെ വക്രതാ ആരം എത്ര ?", options: ["40 cm", "5 cm", "10 cm", "20 cm"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "10 kg മാസ്സ് ഉള്ള ഒരു വസ്തു 5 m/s പ്രവേഗത്തിൽ സഞ്ചരിക്കുന്നുവെങ്കിൽ വസ്തുവിന്റെ ആക്കം എത്ര ?", options: ["2 kg m/s", "0.5 kg m/s", "5 kg m/s", "50 kg m/s"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ശ്രീഹരിക്കോട്ടയിൽ നിന്നും എസ്എസ്എൽ വി ഡി 2 വിക്ഷേപിച്ച് ഭ്രമണപഥത്തിൽ എത്തിച്ച ഉപഗ്രഹങ്ങളിൽ മലയാളികൾ ഉൾപ്പെടെയുള്ള വിദ്യാർത്ഥിനികൾ തയ്യാറാക്കിയ ഉപഗ്രഹമേത് ?", options: ["ഇ ഒ എസ് – 07", "ആസാദിസാറ്റ് – 2", "ജാനസ് – 1", "കാർട്ടോസാറ്റ് – 3"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "W ഏത് മൂലകത്തിന്റെ പ്രതീകമാണ് ?", options: ["വനേഡിയം", "ടങ്സ്റ്റൺ", "മെർക്കുറി", "ടിൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ചുവടെ നൽകിയിരിക്കുന്നവയിൽ കപട സംക്രമണ മൂലകം ഏത് ?", options: ["കാഡ്മിയം", "മാംഗനീസ്", "കൊബാൾട്ട്", "ക്രോമിയം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ന്യൂക്ലിയർ റിയാക്ടറുകളിൽ ഉപയോഗിക്കുന്ന ഇന്ധനം ഏത് ?", options: ["ജർമ്മേനിയം", "സിർക്കോണിയം", "ടൈറ്റാനിയം", "പ്ലൂട്ടോണിയം"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "അറ്റോമികസംഖ്യ 11 ആയ മൂലകത്തിന്റെ L ഷെല്ലിൽ എത്ര ഇലക്ട്രോണുകൾ ഉണ്ട് ?", options: ["2", "1", "8", "7"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വെള്ളായിയപ്പൻ കേന്ദ്രകഥാപാത്രമായി വരുന്ന ഒ. വി. വിജയൻ രചിച്ച ചെറുകഥ ഏത് ?", options: ["അശാന്തി", "കടൽത്തീരത്ത്", "കാറ്റുപറഞ്ഞ കഥ", "ബാലബോധിനി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശബ്ദസുന്ദരൻ എന്നറിയപ്പെടുന്ന കവി ആര് ?", options: ["ചങ്ങമ്പുഴ കൃഷ്ണപിള്ള", "വയലാർ രാമവർമ്മ", "വള്ളത്തോൾ", "പി. ഭാസ്കരൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒളിമ്പിക്സിൽ ആദ്യമായി മെഡൽ നേടിയ ഇന്ത്യൻ വനിത ആര് ?", options: ["പി. ടി. ഉഷ", "മേരികോം", "പി. വി. സിന്ധു", "കർണ്ണം മല്ലേശ്വരി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഉരുളക്കിഴങ്ങ് തിന്നുന്നവർ (പൊട്ടറ്റോ ഈറ്റേഴ്സ്) എന്ന ചിത്രം വരച്ചത് ആര് ?", options: ["ലിയോനാർഡോ ഡാവിഞ്ചി", "റാഫേൽ സാൻസിയോ", "പോൾ സെസാൻ", "വിൻസെന്റ് വാൻഗോഗ്"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ആദ്യ കടലാസ് രഹിത ഹൈക്കോടതി ഏത് ?", options: ["ഡൽഹി ഹൈക്കോടതി", "ഗുജറാത്ത് ഹൈക്കോടതി", "കേരള ഹൈക്കോടതി", "തമിഴ്നാട് ഹൈക്കോടതി"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "1 + 2 + 3 + ... + 50 = ________", options: ["100", "1275", "2500", "1000"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "9 − [8 − (8 − 6 × 2) ÷ 4]", options: ["0", "6", "−6", "1"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "0.1 ന്റെ എത്ര ശതമാനമാണ് 0.01 ?", options: ["100", "1/10", "0.1", "10"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(x)^0.7 / 48 = 36 / (x)^2.3 എങ്കിൽ x ന്റെ വില എന്ത് ?", options: ["23", "10", "12", "70"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു സാധനത്തിന്റെ വില 80 രൂപ. ഇതിന്റെ വില 25% കൂടി. അതിനുശേഷം കൂടിയ വില 25% കുറഞ്ഞു. എങ്കിൽ അതിന്റെ ഇപ്പോഴത്തെ വില എന്ത് ?", options: ["75", "80", "85", "100"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "'JUNE' എന്നത് 'VKFO' എന്നും, 'ANIMAL' എന്നത് 'JOBMBN' എന്നും കോഡ് ചെയ്താൽ 'TIME' എന്നതിന്റെ കോഡ് എന്തായിരിക്കും ?", options: ["JUFN", "UJNF", "FNJU", "RGKC"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2008 ജനുവരി 1 ചൊവ്വാഴ്ചയാണെങ്കിൽ 2009 ജനുവരി 1 ഏതു ദിവസമായിരിക്കും ?", options: ["തിങ്കൾ", "ചൊവ്വ", "വ്യാഴം", "ബുധൻ"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3 : 108 :: ? : 500, ആയാൽ '::' എന്ന ചിഹ്നത്തിന്റെ ഇടതുവശത്തുള്ള രണ്ടു സംഖ്യകൾക്കിടയിലുള്ള അതേ ബന്ധം പാലിക്കത്തക്ക വിധത്തിൽ ചോദ്യചിഹ്നത്തിനുയോജിക്കുന്ന സംഖ്യ ഏത് ?", options: ["6", "5", "4", "7"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "A × B എന്നാൽ A, B യുടെ മകളാണ്.\nA + B എന്നാൽ A, B യുടെ ഭർത്താവാണ്.\nA − B എന്നാൽ A, B യുടെ സഹോദരിയാണ്.\nഎങ്കിൽ P + Q − R × S എന്നതിനെ സംബന്ധിച്ച് ശരിയായത് ഏത് ?", options: ["P, S ന്റെ മകനാണ്", "Q, R ന്റെ സഹോദരനാണ്", "S, R ന്റെ മകളാണ്", "P, S ന്റെ മരുമകനാണ്"], correctOptionIndex: 3 },
  // Q60 skipped (X in Final Key)
  // Q61–Q80 & Q86–Q95 (pages 158–161)
  { subjectCode: "general-english", questionMl: "Use the correct question tag for the following sentence.\nSuma broke the glass, ________", options: ["did she ?", "didn't she ?", "does she ?", "doesn't she ?"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Drugs and liquor ________ injurious to health.", options: ["is", "has", "are", "was"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Pick out the correct spelling from the following options.", options: ["Lazyness", "Lazynes", "Lazyiness", "Laziness"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Pick out the most suitable word from the options given below.\nLily gave up the struggle in ________", options: ["grievous", "delay", "despair", "exclaim"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Misty plays a ________ role in the film.", options: ["dual", "duel", "done", "do"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Antonym of dusk", options: ["Daily", "Bench", "Dawn", "Day"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Opposite gender of drake", options: ["Doe", "Duck", "Donkey", "Dove"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Ronald is coming ________ an aeroplane.", options: ["if", "on", "by", "with"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Correct the following sentence using the appropriate option.\nRamesh saw a eagle in the zoo.", options: ["an", "of", "a", "on"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Change the following sentence into passive voice.\nKamala loves Mini.", options: ["Mini loved Kamala.", "Mini is loved by Kamala.", "Mini loves Kamala.", "Mini is loving Kamala."], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "അഗ്നി – പര്യായപദം എഴുതുക.", options: ["അനിലൻ", "അനിലം", "അനലൻ", "അനിശം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ലേഖകൻ – സ്ത്രീലിംഗം എഴുതുക.", options: ["ലേഖിനി", "ലേഖിക", "ലേഖ", "ലേഖനി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ശരത് + ചന്ദ്രൻ ചേർത്തെഴുതുമ്പോൾ", options: ["ശരശ്ചന്ദ്രൻ", "ശരത്ചന്ദ്രൻ", "ശരച്ഛന്ദ്രൻ", "ശരച്ചന്ദ്രൻ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "'ഫലേച്ഛ കൂടാതെ' എന്നർത്ഥം വരുന്ന പദം ഏത് ?", options: ["നിഷ്കാമം", "നിഷ്ഫലം", "നിഷ്കൃതം", "നിഷ്കൃപം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ശ്ലാഘ്യം – വിപരീതപദം എഴുതുക.", options: ["ഗാർഹ്യം", "ഗർഹ്യം", "ഗ്രാഹ്യം", "ഗൃഹ്യം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "വാഗർഥം പിരിക്കുമ്പോൾ", options: ["വാഗ് + അർഥം", "വാഗ + അർഥം", "വാഗ്ഗ് + അർഥം", "വാക് + അർഥം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയായ വാക്യം എടുത്തെഴുതുക.", options: ["അവന്റെ ഭാവിയെപ്പറ്റി ഓർത്തു ഞാൻ ആശങ്കാകുലനാണ്.", "ഓരോ വീടുതോറും കയറണം.", "ആ സമയത്ത് എനിക്ക് ഒന്നും തോന്നിയില്ല.", "ഇങ്ങനെ നാണം കെട്ട് ജീവിക്കുന്നതിനെക്കാൾ ഭേദം മരിക്കുകയല്ലേ നല്ലത് ?"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "പൂജക ബഹുവചനത്തിനുദാഹരണം എഴുതുക.", options: ["പെങ്ങൾ", "നിങ്ങൾ", "ഞങ്ങൾ", "കുഞ്ഞുങ്ങൾ"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "അർഥ വ്യത്യാസം എഴുതുക.\nകന്ദരം – ഗുഹ\nകന്ധരം – ________", options: ["പല്ലക്ക്", "കഴുത്ത്", "മുള", "മുല്ല"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "'ഉട്ടോപ്യ' എന്ന ശൈലി സൂചിപ്പിക്കുന്ന ആശയമെന്ത് ?", options: ["ദുർഘടമായ സ്ഥലം", "പ്രായോഗികമല്ലാത്തത്", "ആശങ്കയുണ്ടാക്കുന്നത്", "ദുരിത പൂർണ്ണമായ ഭാവനാലോകം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "1993-ലെ മനുഷ്യാവകാശ നിയമം അനുസരിച്ച് ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ നിലവിൽ വന്നതെന്ന് ?", options: ["1993 ഒക്ടോബർ 12", "1993 ജനുവരി 23", "1994 ജനുവരി 23", "1993 ഡിസംബർ 10"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ ചെയർമാനെ നിയമിക്കാനുള്ള അധികാരം ആർക്കാണ് ?", options: ["രാഷ്ട്രപതി", "സുപ്രീം കോടതി ചീഫ് ജസ്റ്റിസ്", "പ്രധാനമന്ത്രി", "മാനവ വിഭവശേഷി വകുപ്പ് മന്ത്രി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നതിൽ ദേശീയ മനുഷ്യാവകാശ കമ്മീഷനിൽ എക്സ് ഒഫീഷ്യോ മെമ്പറല്ലാത്തത് ആര് ?", options: ["ദേശീയ വനിത കമ്മീഷൻ ചെയർപേഴ്സൺ", "കേന്ദ്ര നിയമ വകുപ്പ് മന്ത്രി", "ദേശീയ പട്ടികവർഗ്ഗ കമ്മീഷൻ ചെയർമാൻ", "ദേശീയ പട്ടികജാതി കമ്മീഷൻ ചെയർമാൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷൻ അംഗങ്ങളെ ശുപാർശ ചെയ്യുന്ന കമ്മറ്റിയുടെ ചെയർമാൻ ആര് ?", options: ["ഉപരാഷ്ട്രപതി", "ലോക്സഭാ പ്രതിപക്ഷ നേതാവ്", "പ്രധാനമന്ത്രി", "ഇതൊന്നുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ മനുഷ്യാവകാശ കമ്മീഷന്റെ മുഖ്യ കാര്യനിർവഹണ ഉദ്യോഗസ്ഥൻ.", options: ["സെക്രട്ടറി ജനറൽ", "അദ്ധ്യക്ഷൻ", "കമ്മീഷണർ", "ഉപാദ്ധ്യക്ഷൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ആദ്യത്തെ വനിതാ മുഖ്യ വിവരാവകാശ കമ്മീഷണർ.", options: ["സുഷമ സിങ്ങ്", "ദീപക് സന്ധു", "പൂർണ്ണിമ അദ്വാനി", "സുഷമ സ്വരാജ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമ പ്രകാരം വിവരം ലഭിക്കുന്നതിന് ദാരിദ്ര്യരേഖയ്ക്ക് മുകളിലുള്ളവർ നൽകേണ്ട ഫീസ്.", options: ["100 രൂപ", "150 രൂപ", "50 രൂപ", "ഇതൊന്നുമല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ജനാധിപത്യത്തിന്റെ സൂര്യ തേജസ്സ് എന്നറിയപ്പെടുന്ന നിയമം താഴെ പറയുന്നതിൽ ഏതാണ് ?", options: ["മനുഷ്യാവകാശ നിയമം", "ബാലാവകാശ നിയമം", "വിവരാവകാശ നിയമം", "ബാല വേല നിരോധന നിയമം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമത്തിൽ ഒപ്പു വച്ച രാഷ്ട്രപതിയാര് ?", options: ["കെ. ആർ. നാരായണൻ", "പ്രണബ് കുമാർ മുഖർജി", "എ. പി. ജെ. അബ്ദുൾ കലാം", "ഇവരാരുമല്ല"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര മുഖ്യ വിവരാവകാശ കമ്മീഷണറെയും, കമ്മീഷണർമാരെയും നിയമിക്കുന്നതാര് ?", options: ["രാഷ്ട്രപതി", "പ്രധാനമന്ത്രി", "സുപ്രീംകോടതി ചീഫ് ജസ്റ്റിസ്", "ഇവരാരുമല്ല"], correctOptionIndex: 0 },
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
      titleEn: "Kerala PSC Asst. Prison Officer / 10th Mains 2023 (030/2023-M)",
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
