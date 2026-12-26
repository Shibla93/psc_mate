import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC VFA 2025 (32/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "VFA 2025 (32/2025-M) — Official PYQ Mock Test (99 Qs)";

// Extracted visually from 32-25-VFA.pdf (Code A) with Official FINAL Answer Key (page 14).
// 1 officially deleted question ('X' in Final Key Code A) excluded: Q11.
const QUESTIONS = [
  { subjectCode: "general-knowledge", questionMl: "“ഹിസ്റ്ററി ഓഫ് കേരള” എന്ന പുസ്തകം രചിച്ചതാര്?", options: ["കേരള വർമ്മ പഴശ്ശിരാജ", "മാർത്താണ്ഡ വർമ്മ", "സർദാർ കെ. എം. പണിക്കർ", "വില്യം ലോഗൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മലയാളം സംസാരിക്കുന്ന പ്രദേശങ്ങളെ ഉൾപ്പെടുത്തി കേരളം രൂപീകരിക്കണമെന്ന് സൂചിപ്പിക്കുന്ന ഗ്രന്ഥം ഏത്?", options: ["ഒന്നേകാൽ കോടി മലയാളികൾ", "ഭാഷാ കേരളം", "നവകേരള ശില്പികൾ", "ഇവയൊന്നുമല്ല"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പഞ്ചശീല തത്വങ്ങളിൽ ഒപ്പുവച്ച രാജ്യങ്ങൾ?", options: ["ഇന്ത്യ-ശ്രീലങ്ക", "ഇന്ത്യ-പാകിസ്ഥാൻ", "ഇന്ത്യ-ബംഗ്ലാദേശ്", "ഇന്ത്യ-ചൈന"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1857-ലെ കലാപത്തിൽ നാനാസാഹിബ് നേതൃത്വം നൽകിയ സ്ഥലം ഏതായിരുന്നു?", options: ["ഡൽഹി", "ലഖ്നൗ", "കാൺപൂർ", "ഝാൻസി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "1775-ൽ രണ്ടാം അമേരിക്കൻ കോണ്ടിനെന്റൽ കോൺഗ്രസ്സ് നടന്നത് എവിടെ?", options: ["ന്യൂയോർക്ക്", "ഫിലാഡൽഫിയ", "വാഷിംഗ്ടൺ", "സാൻഫ്രാൻസിസ്കോ"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഐക്യരാഷ്ട്രസഭയുടെ ഇപ്പോഴത്തെ സെക്രട്ടറി ജനറൽ ആര്?", options: ["അന്റോണിയോ ഗുട്ടറസ്", "ബാൻ കി മൂൺ", "കോഫി അന്നൻ", "ട്രിഗ്വേലി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്ന വാതങ്ങളിൽ പ്രാദേശിക വാതത്തിന് ഉദാഹരണമല്ലാത്തത് ഏതാണ്?", options: ["ചിനൂക്ക്", "ലൂ", "ചക്രവാതം", "ഹർമാറ്റൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ആഗ്നേയശിലയുമായി ബന്ധമില്ലാത്ത സവിശേഷത കണ്ടെത്തുക:", options: ["പ്രാഥമിക ശിലയെന്നും വിളിക്കുന്നു", "ഉദാഹരണമാണ് ബസാൾട്ട്", "കേരളത്തിൽ ഏറ്റവുമധികം കാണുന്നത്", "ഭൂമിയ്ക്കകത്തും പുറത്തും രൂപം കൊള്ളുന്നു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "എന്താണ് ക്ലിഫ്?", options: ["തിരമാലയുമായി ബന്ധപ്പെട്ട ഭൂരൂപമാണ്", "ശിലയുടെ പേരാണ്", "കൊടുമുടിയാണ്", "നദികൾ സൃഷ്ടിക്കുന്ന നിക്ഷേപ സമതലമാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ കൂട്ടത്തിൽ ചേരാത്ത ഭൂരൂപമേതെന്ന് തിരിച്ചറിയുക:", options: ["അപവഹന ഗർത്തം", "കൂൺശിലകൾ", "ടെറായി", "മണൽമേടുകൾ"], correctOptionIndex: 2 },
  // Q11 deleted ('X')
  { subjectCode: "current-affairs", questionMl: "സമീപകാലത്ത് ഇന്ത്യൻ കരസേന വിജയ് ദുർഗ് എന്ന് പേര് മാറ്റിയ ഫോർട്ട് വില്യം എവിടെയാണ്?", options: ["ദില്ലി", "കൊൽക്കത്ത", "മുംബൈ", "ചെന്നൈ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "നീതി ആയോഗിന്റെ ലക്ഷ്യങ്ങളിൽ ഉൾപ്പെടുന്ന പ്രസ്താവനകൾ:\ni. വ്യവസായ സേവന മേഖലകളിൽ സർക്കാർ പങ്കാളിത്തം കൂട്ടുക.\nii. നഗരങ്ങളെ സുരക്ഷിത ആവാസ കേന്ദ്രങ്ങളാക്കി മാറ്റുക.\niii. പ്രബല മധ്യ വർഗത്തെ സുസ്ഥിര സാമ്പത്തിക വളർച്ച നേടാൻ പ്രയോജനപ്പെടുത്തുക.", options: ["i and iii", "i, ii and iii", "i and ii", "ii and iii"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഗാന്ധിജിയുടെ സാമ്പത്തിക ശാസ്ത്ര ചിന്തകളിൽ ഉൾപ്പെടുന്ന പ്രസ്താവനകൾ:\ni. സമത്വത്തിൽ അടിയുറച്ച സമ്പദ്‌വ്യവസ്ഥ.\nii. വൻകിട വ്യവസായങ്ങൾക്ക് പരിഗണന.\niii. സ്വയംപര്യാപ്തവും സ്വാശ്രയവുമായ പ്രാദേശിക സമ്പദ്‌വ്യവസ്ഥ.", options: ["i and ii", "ii and iii", "i and iii", "i, ii and iii"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തെറ്റായ ജോഡിയേത്?", options: ["ചാണക്യൻ – അർത്ഥശാസ്ത്രം", "അമർത്യ സെൻ – ക്ഷേമ സാമ്പത്തിക ശാസ്ത്രം", "മഹാത്മാഗാന്ധി – ട്രസ്റ്റിഷിപ്പ്", "ദാദാഭായ് നവറോജി – മിച്ച മൂല്യ സിദ്ധാന്തം"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "താഴെ തന്നിട്ടുള്ളവരിൽ 2024-ലെ പത്മവിഭൂഷൺ ബഹുമതി ലഭിച്ച വ്യക്തി:", options: ["പത്മ സുബ്രഹ്മണ്യം", "L. K. അഡ്വാനി", "M. ഫാത്തിമ ബീവി", "Dr. M. S. സ്വാമിനാഥൻ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഉല്പാദക ഘടകമായ മൂലധനത്തിന്റെ സവിശേഷതകൾ:\ni. മറ്റെല്ലാ ഉല്പാദക ഘടകങ്ങളെയും സഹായിക്കുന്നു.\nii. തൊഴിലാളികളുടെ ഉല്പന്ന നിർമ്മാണ ശേഷി വർദ്ധിപ്പിക്കുന്നു.\niii. മൂലധനത്തിനുള്ള പ്രതിഫലം ലാഭമാണ്.", options: ["ii and iii", "i and ii", "i, ii and iii", "i and iii"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ധനകാര്യ വകുപ്പ് മന്ത്രിയായിട്ടുള്ളവർ ആരെല്ലാം?\ni. നിർമ്മല സീതാരാമൻ  ii. മൊറാർജി ദേശായി  iii. ചരൺ സിങ്", options: ["i and ii", "i, ii and iii", "i and iii", "ii and iii"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായ പ്രസ്താവനകൾ:\ni. കൊട്ടോണോപോളിസ് എന്ന നഗരം ബോംബെയാണ്.\nii. ഭക്ഷ്യ വിളകളിൽ ചോളത്തിന് മൂന്നാം സ്ഥാനമാണ്.\niii. ചണ നാരിനെ യൂണിവേഴ്സൽ ഫൈബർ എന്നും അറിയപ്പെടുന്നു.", options: ["i and ii", "ii and iii", "i and iii", "i, ii and iii"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മന്ത്രിസഭയിലെ മൊത്തം മന്ത്രിമാരുടെ എണ്ണം ലോകസഭയിലെ അംഗങ്ങളുടെ 15 ശതമാനത്തിൽ കവിയാൻ പാടില്ല എന്ന് വ്യവസ്ഥ ചെയ്ത ഭേദഗതി:", options: ["42-ാം ഭരണഘടനാ ഭേദഗതി", "91-ാം ഭരണഘടനാ ഭേദഗതി", "52-ാം ഭരണഘടനാ ഭേദഗതി", "73-ാം ഭരണഘടനാ ഭേദഗതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "രാജ്യസഭയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\ni. മൂന്നിൽ രണ്ട് ഭാഗം അംഗങ്ങൾ ഓരോ രണ്ട് വർഷം കൂടുമ്പോൾ പിരിഞ്ഞു പോകുന്നു.\nii. രാജ്യസഭ ഒരു സ്ഥിരം സഭയാണ്.\niii. ഇന്ത്യയിലെ സംസ്ഥാനങ്ങളെ പ്രതിനിധാനം ചെയ്യുന്നു.\niv. ധനബിൽ ആരംഭിക്കാനുള്ള അധികാരം രാജ്യസഭയ്ക്ക് ഇല്ല.", options: ["എല്ലാം ശരിയാണ്", "i, ii, iii മാത്രം ശരി", "ii, iii, iv മാത്രം ശരി", "ii, iv മാത്രം ശരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "തദ്ദേശ സ്വയംഭരണ സ്ഥാപനങ്ങൾക്ക് ഭരണഘടനാ അംഗീകാരം ശുപാർശ ചെയ്ത കമ്മിറ്റി:", options: ["പി. കെ. തൂംഗൻ കമ്മിറ്റി", "ബൽവന്ത് റായ് മേത്ത കമ്മിറ്റി", "അശോക് മേത്ത കമ്മിറ്റി", "സർക്കാരിയ കമ്മിറ്റി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനയുടെ നാലാം അദ്ധ്യായത്തിൽ പെടാത്തത്:\ni. തുല്യ ജോലിക്ക് തുല്യ വേതനം  ii. ഏകീകൃത സിവിൽ നിയമം  iii. സംഘടനാ സ്വാതന്ത്ര്യം  iv. പൊതു തൊഴിലിൽ തുല്യ അവസരം", options: ["i, iii, iv എന്നിവ", "i, ii, iv എന്നിവ", "i, ii, iii എന്നിവ", "iii, iv എന്നിവ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ മാതൃകാ പെരുമാറ്റച്ചട്ട ലംഘനം അറിയിക്കാൻ തയ്യാറാക്കിയ മൊബൈൽ ആപ്പ്:", options: ["ഇ. സി. ഐ. വിജിൽ", "ഇ – വിജിൽ", "കെ. വൈ. സി.", "സി. വിജിൽ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക:\ni. യൂണിയൻ ലിസ്റ്റ് – പ്രതിരോധം, ആണവോർജ്ജം  ii. സംസ്ഥാന ലിസ്റ്റ് – കൃഷി, മത്സ്യബന്ധനം  iii. കൺകറന്റ് ലിസ്റ്റ് – മദ്യനിയന്ത്രണം, ബാങ്കിങ്", options: ["എല്ലാം ശരിയാണ്", "i, ii എന്നിവ ശരിയാണ്", "ii, iii എന്നിവ ശരിയാണ്", "i മാത്രം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "നിലവിലെ (2025) കേന്ദ്ര പാർലമെന്ററി കാര്യ വകുപ്പ് മന്ത്രി ആരാണ്?", options: ["മൻസുഖ് മാണ്ഡവ്യ", "ഹർദീപ് സിംഗ് പുരി", "അനുരാഗ് താക്കൂർ", "കിരൺ റിജിജു"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന മനുഷ്യാവകാശ കമ്മീഷനുമായി ബന്ധപ്പെട്ട ശരിയായത്:\n1. 1993 ഡിസംബർ 11-നാണ് നിലവിൽ വന്നത്.\n2. ചെയർപേഴ്സൺ ഉൾപ്പെടെ മൂന്ന് അംഗങ്ങൾ.\n3. വിരമിച്ച ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ്/ജഡ്ജി അധ്യക്ഷൻ.", options: ["1 ഉം 2 ഉം", "2 ഉം 3 ഉം", "1 ഉം 3 ഉം", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "വിവരാവകാശ നിയമത്തിന്റെ ലക്ഷ്യങ്ങൾ:\n1. അഴിമതി നിയന്ത്രിക്കുന്നതിന്.  2. ഉദ്യോഗസ്ഥർക്കിടയിൽ ഉത്തരവാദിത്തബോധം.  3. ഗവൺമെന്റ് പ്രവർത്തനങ്ങൾ സുതാര്യമാക്കുന്നതിന്.", options: ["1 ഉം 2 ഉം", "2 ഉം 3 ഉം", "1 ഉം 3 ഉം", "എല്ലാം ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ലോകതണ്ണീർത്തട ദിനം എന്നാണ്?", options: ["ഫെബ്രുവരി 2", "മാർച്ച് 25", "ഫെബ്രുവരി 28", "ഒക്ടോബർ 5"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംസ്ഥാനത്തിലെ തൊഴിൽ വകുപ്പ് മന്ത്രി (2025) ആര്?", options: ["സജി ചെറിയാൻ", "കെ. രാജൻ", "വി. എൻ. വാസവൻ", "വി. ശിവൻകുട്ടി"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരളത്തിൽ ആകെയുള്ള രാജ്യസഭ സീറ്റുകൾ എത്ര?", options: ["9", "8", "11", "12"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "കേരള സംസ്ഥാനത്തിന്റെ ഗവർണർ (2025) ആര്?", options: ["ആർ. എൻ. രവി", "പി. എസ്. ശ്രീധരൻ പിള്ള", "രാജേന്ദ്ര വിശ്വനാഥ് ആർലേക്കർ", "ജിഷ്ണു ദേവ് വർമ്മ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ എഴുത്തച്ഛൻ പുരസ്കാരം നേടിയത് ആര്?", options: ["എസ്. ഹരീഷ്", "എൻ. എസ്. മാധവൻ", "പി. വത്സല", "എം. ടി. വാസുദേവൻ നായർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പല്ലിന്റെ ആന്തര ഘടന:\ni. ഇനാമൽ – ജീവനുള്ള കല  ii. ഡെന്റൈൻ – ഏറ്റവും കാഠിന്യമുള്ള പദാർത്ഥം  iii. പൾപ്പ് ക്യാവിറ്റി – ഏറ്റവും ആന്തര ഭാഗം  iv. സിമന്റം – മോണയിൽ ഉറപ്പിച്ചു നിർത്തുന്ന യോജക കല", options: ["i and ii ശരി", "iii and iv ശരി", "i ശരി iii തെറ്റ്", "എല്ലാം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "'ആന്റിസ്റ്റെറിലിറ്റി ജീവകം' എന്നറിയപ്പെടുന്നത് ഏതാണ്?", options: ["ജീവകം എ", "ജീവകം ഡി", "ജീവകം ഇ", "ജീവകം കെ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സാംക്രമിക രോഗങ്ങളും രോഗകാരികളും — ശരിയായ ജോഡി:\n1. കോളറ – വൈറസ്  2. എലിപ്പനി – ലെപ്റ്റോസ്പൈറ  3. സ്ക്രബ് ടൈഫസ് – വിബ്രിയോ കോളറ  4. കുരങ്ങു പനി – ബാക്ടീരിയ", options: ["1, 2 എന്നിവ", "2, 4 എന്നിവ", "2 മാത്രം", "3 മാത്രം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ജീവിതശൈലി രോഗനിയന്ത്രണത്തിനായി സംസ്ഥാന സർക്കാർ ആരംഭിച്ച പദ്ധതി:", options: ["ധ്വനി", "അമൃതം ആരോഗ്യം", "ശ്രുതി മധുരം", "കാതോരം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ജനിതക രോഗങ്ങൾ വരുന്ന ജോഡി ഏത്?", options: ["കാൻസർ, സിലിക്കോസിസ്", "ഹീമോഫീലിയ, സിക്കിൾസെൽ അനീമിയ", "എയ്ഡ്സ്, ഹെപ്പറ്റൈറ്റിസ്", "പോളിയോ, ടെറ്റനസ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സൂര്യപ്രകാശത്തിന്റെ ലഭ്യതയ്ക്ക് അനുസരിച്ച് സമുദ്രത്തിന്റെ മൂന്ന് മേഖലകൾ:\ni. 0–200m യൂഫോട്ടിക്  ii. 200–1000m എഫോട്ടിക്  iii. >1000m ഡിസ്ഫോട്ടിക്", options: ["i മാത്രം ശരി", "ii ഉം iii ഉം ശരി", "i തെറ്റ് ii ശരി", "എല്ലാം ശരി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ലോക പരിസ്ഥിതി ദിനാചരണത്തിന് 2024-ൽ ആതിഥേയത്വം വഹിച്ച രാജ്യം ഏതാണ്?", options: ["അമേരിക്ക", "ഇന്ത്യ", "കെനിയ", "സൗദിഅറേബ്യ"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "മെനിഞ്ചൈറ്റിസിനെതിരെ 'Men 5 CV' വാക്സിൻ നിർമ്മിച്ച ലോകത്തിലെ ആദ്യത്തെ രാജ്യം ഏതാണ്?", options: ["നൈജീരിയ", "ജർമ്മനി", "കാനഡ", "ഇംഗ്ലണ്ട്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ഒപ്റ്റിക്കൽ ഫൈബറിലൂടെ പ്രകാശം കടന്നുപോകുന്നത് ഏത് തത്വം അനുസരിച്ചാണ്?", options: ["അപവർത്തനം", "പൂർണ്ണാന്തരിക പ്രതിഫലനം", "വിസരണം", "പ്രതിഫലനം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കൂട്ടത്തിൽ പെടാത്തത് ഏത്?", options: ["മീറ്റർ", "പ്രകാശവർഷം", "സെക്കന്റ്", "ആസ്ട്രോണമിക്കൽ യൂണിറ്റ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു കോൺകേവ് ദർപ്പണത്തിനു മുമ്പിൽ 10 cm അകലെ വച്ച വസ്തുവിന്റെ യഥാർത്ഥ പ്രതിബിംബം 40 cm അകലെ രൂപപ്പെടുന്നു. ഫോക്കസ് ദൂരം:", options: ["−8 cm", "+8 cm", "−4 cm", "+4 cm"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഏറ്റവും മികച്ച പൊതുഗതാഗതം ഉള്ള നഗരങ്ങളുടെ പട്ടികയിൽ ഇടം നേടിയ ഇന്ത്യൻ നഗരം:", options: ["മുംബൈ", "കൽക്കത്ത", "ബാംഗ്ലൂർ", "ഡൽഹി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ചാറ്റ് ജിപിടിക്ക് നിരോധനം ഏർപ്പെടുത്തിയ ആദ്യ പാശ്ചാത്യ രാജ്യം:", options: ["ജപ്പാൻ", "ഇറ്റലി", "ഇംഗ്ലണ്ട്", "ആസ്ട്രേലിയ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കുമ്മായം അടിച്ച ചുവരിൽ ഒരു തിളക്കം കാണപ്പെടുന്നത് എന്തു രൂപപ്പെടുന്നതു കൊണ്ടാണ്?", options: ["കാൽസ്യം ഹൈഡ്രോക്സൈഡ്", "കാൽസ്യം ഓക്സൈഡ്", "കാൽസ്യം കാർബണൈറ്റ്", "മഗ്നീഷ്യം ഓക്സൈഡ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഇരുമ്പു ഫയലിംഗുകളിൽ നേർപ്പിച്ച ഹൈഡ്രോക്ലോറിക് ആസിഡ് ചേർക്കുമ്പോൾ എന്തു സംഭവിക്കും?", options: ["FeCl₃, H₂ ഉണ്ടാകുന്നു", "Fe(OH)₂, Cl₂ ഉണ്ടാകുന്നു", "രാസപ്രവർത്തനം നടക്കുന്നില്ല", "Fe, H₂O ഉണ്ടാകുന്നു"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "d സബ്ഷെല്ലിൽ ഉൾക്കൊള്ളുന്ന ഇലക്ട്രോണുകളുടെ പരമാവധി എണ്ണം:", options: ["2", "4", "6", "10"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "______ ഉല്പാദനത്തിനുള്ള അസംസ്കൃത വസ്തുവാണ് ഇൽമനൈറ്റ്.", options: ["MnO₂", "TiO₂", "ThO₂", "VO₂"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "അക്വേറിയത്തിന്റെ അടിയിൽ നിന്ന് ഉയരുന്ന വായു കുമിളകളുടെ വലിപ്പം വർദ്ധിക്കുന്നത് ഏത് വാതകനിയമം അനുസരിച്ചാണ്?", options: ["ബോയിൽ നിയമം", "ചാൾസ് നിയമം", "അവോഗാഡ്രോ നിയമം", "ഡാൾട്ടൻ നിയമം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "പത്ര പ്രവർത്തനത്തിന്റെ പുരോഗതിക്ക് വേണ്ടി സ്ഥാപിച്ച കേരള പ്രസ്സ് അക്കാദമിയുടെ ആസ്ഥാനം എവിടെയാണ്?", options: ["അമ്പലപ്പുഴ", "തിരുവനന്തപുരം", "കാക്കനാട്", "കുണ്ടറ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "മികച്ച സിനിമാനടനുള്ള ദേശീയ അവാർഡ് ലഭിച്ച ആദ്യ മലയാള നടൻ ആര്?", options: ["ബാലൻ കെ. നായർ", "ഭരത്ഗോപി", "പി. ജെ. ആന്റണി", "മമ്മൂട്ടി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ശരിയായത് ഏതൊക്കെ?\ni. മൈമുന എന്ന കഥാപാത്രത്തെ സൃഷ്ടിച്ചത് ഒ. വി. വിജയനാണ്.\nii. സ്മാരക ശിലകൾ എന്ന നോവലിലെ കഥാപാത്രമാണ് മൈമുന.\niii. പുനത്തിൽ കുഞ്ഞബ്ദുള്ള സൃഷ്ടിച്ചിട്ടുള്ള കഥാപാത്രമാണ് മൈമുന.", options: ["i മാത്രം ശരി", "i ഉം ii ഉം ശരി", "ii ഉം iii ഉം ശരി", "ഇവയിൽ ഒന്നും ശരിയല്ല"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "2023-ൽ കേന്ദ്രസാഹിത്യ അക്കാദമി അവാർഡ് നേടിയ “മലയാളത്തിന്റെ ദേശകാലങ്ങൾ” എന്ന സാഹിത്യപഠനം എഴുതിയത് ആര്?", options: ["പി. കെ. രാജശേഖരൻ", "ഇ. വി. രാമകൃഷ്ണൻ", "ആനന്ദ്", "ഷാജി ജേക്കബ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പിറവി സിനിമയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവനകൾ:\ni. ഷാജി എൻ. കരുൺ ആദ്യമായി സംവിധാനം ചെയ്ത സിനിമ.\nii. 1989-ൽ മികച്ച സിനിമയ്ക്കും സംവിധായകനുമുള്ള അവാർഡ് നേടി.\niii. ജി. അരവിന്ദന് ദേശീയ അവാർഡ് ലഭിച്ച സിനിമയാണ് പിറവി.", options: ["ii മാത്രം ശരി", "i ഉം ii ഉം ശരി", "ii ഉം iii ഉം ശരി", "iii മാത്രം ശരി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഏകദിന ക്രിക്കറ്റിൽ ഡബിൾ സെഞ്ച്വറി നേടിയ ആദ്യത്തെ ഇന്ത്യൻ ബാറ്റ്സ്മാൻ ആരാണ്?", options: ["കപിൽ ദേവ്", "സച്ചിൻ തെണ്ടുൽക്കർ", "രോഹിത് ശർമ്മ", "വീരേന്ദ്ര സേവാഗ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇന്ത്യയുടെ ആദ്യത്തെ ഒളിമ്പിക് ഹോക്കി ടീമിന്റെ നായകൻ ആരാണ്?", options: ["ധ്യാൻചന്ദ്", "ജയ്പാൽ സിങ്", "മുഹമ്മദ് ഷാഹിദ്", "ധനരാജ് പിള്ള"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പ്രൈവറ്റ് ബ്രൗസിങ് മോഡ് ഉപയോഗിക്കുന്നത്:", options: ["സ്പീഡ് കൂട്ടാൻ", "ചരിത്രം സൂക്ഷിക്കാൻ", "ചരിത്രം, കുക്കികൾ എന്നിവ സംഭരിക്കാതിരിക്കാൻ", "ഹിസ്റ്ററി ഡിലീറ്റ് ചെയ്യാൻ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "HTML-ൽ ഒരു ചിത്രത്തെ പ്രദർശിപ്പിക്കാൻ ഉപയോഗിക്കുന്ന ടാഗ്:", options: ["<picture>", "<image>", "<pic>", "<img>"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു ലാൻ (LAN) ഇന്റർനെറ്റുമായി ബന്ധിപ്പിക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം:", options: ["ഹബ്ബ്", "റൂട്ടർ", "റിപ്പീറ്റർ", "സ്വിച്ച്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഐ. ടി. ആക്ട് പ്രകാരം ഇന്ത്യയിലെ സൈബർ സുരക്ഷാ സംഭവങ്ങൾ കൈകാര്യം ചെയ്യുന്നതിനുള്ള ബോഡി:", options: ["നാസ്കോം", "സർട്ടിൻ (ഇന്ത്യൻ കമ്പ്യൂട്ടർ എമർജൻസി റെസ്പോൺസ് ടീം)", "ട്രായ്", "നീതി ആയോഗ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഇൻപുട്ട് ഉപകരണം:", options: ["പ്രിന്റർ", "പ്ലോട്ടർ", "സ്പീക്കർ", "സ്കാനർ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "പോക്സോ നിയമം, 2012 പ്രകാരം കുട്ടി ആയി നിർവ്വചിച്ചിരിക്കുന്നത് ആരെയാണ്?", options: ["14 വയസ്സിൽ താഴെ", "15 വയസ്സിൽ താഴെ", "16 വയസ്സിൽ താഴെ", "18 വയസ്സിൽ താഴെ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വർഷത്തിൽ കേന്ദ്ര ഉപഭോക്തൃ സമിതി കുറഞ്ഞത് എത്ര തവണ മീറ്റിംഗ് കൂടിയിരിക്കണം?", options: ["ഒരു തവണ", "രണ്ട് തവണ", "മൂന്ന് തവണ", "നാല് തവണ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ-സംസ്ഥാനങ്ങളിലെ മുഖ്യ വിവരാവകാശ കമ്മീഷണർമാരുടെ കാലാവധി എത്ര?", options: ["അഞ്ച് വർഷം", "മൂന്ന് വർഷം", "രണ്ട് വർഷം", "ഒരു വർഷം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ വനിതാ കമ്മീഷന്റെ ആദ്യത്തെ അദ്ധ്യക്ഷ ആര്?", options: ["ഗിരിജ വ്യാസ്", "ലളിത കുമാരമംഗലം", "ജയന്തി പട്നായിക്", "രേഖ ശർമ്മ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഗാർഹിക പീഡന നിരോധന നിയമം, 2005 പ്രകാരം ശരിയല്ലാത്തത് ഏത്?", options: ["പ്രൊട്ടക്ഷൻ ഓഫീസർമാരും പബ്ലിക് സർവന്റ്സ് ആയിരിക്കും", "കേന്ദ്ര-സംസ്ഥാന സർക്കാരുകൾ പരസ്യം നൽകണം", "ഇര ആയവർക്ക് സൗജന്യ നിയമ സഹായം", "പങ്കാളിയായി താമസിച്ച വീട്ടിൽ താമസിക്കാനുള്ള അവകാശം ഉണ്ടായിരിക്കുന്നതല്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ദേശീയ ന്യൂനപക്ഷ കമ്മീഷനിൽ ചെയർപേഴ്സണെ കൂടാതെ എത്ര അംഗങ്ങൾ ഉണ്ട്?", options: ["7", "6", "5", "4"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന സർക്കാരുകൾ സ്ഥാപിക്കുന്ന വാർദ്ധക്യകാല ഗൃഹങ്ങളിൽ കുറഞ്ഞത് എത്ര മുതിർന്ന പൗരന്മാർക്ക് താമസ സൗകര്യം നൽകേണ്ടതാണ്?", options: ["100", "200", "150", "250"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ത്രികോണത്തിലെ കോണുകൾ 5 : 3 : 4 എന്ന അംശബന്ധത്തിലായാൽ ചെറിയ കോൺ എത്ര?", options: ["90", "40", "38", "45"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "z = x + y-ൽ x = −10, y = 3 ആയാൽ z എത്ര?", options: ["−13", "−7", "7", "13"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "കൂട്ടത്തിൽ പെടാത്തതേത്?", options: ["12", "48", "24", "16"], correctOptionIndex: 3 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "6-ന്റെ ആദ്യ ആറ് ഗുണിതങ്ങളുടെ മാധ്യം എത്ര?", options: ["12", "18", "19", "24"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "40 m നീളവും 30 m വീതിയുമുള്ള ഒരു ചതുരത്തിന്റെ ചുറ്റളവ്, ഒരു സമചതുരത്തിന്റെ ചുറ്റളവിനോട് തുല്യമായാൽ ആ സമചതുരത്തിന്റെ വശം എത്രയായിരിക്കും?", options: ["35", "40", "30", "37"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു വരിയിൽ അരുൺ മുന്നിൽ നിന്ന് നാലാമതും പിന്നിൽ നിന്ന് ഇരുപതാമതും ആയാൽ ആ വരിയിൽ ആകെ എത്ര പേരുണ്ട്?", options: ["24", "22", "23", "20"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "18 − 6 ÷ 3 × 4 =", options: ["10", "64", "16", "4"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "(−2/3)³ × (3/5)² =", options: ["8/75", "25/4", "−8/75", "−75/8"], correctOptionIndex: 2 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "53.6 എന്ന സംഖ്യ 72.29 നേക്കാൾ എത്ര കുറവാണ്?", options: ["125.89", "18.69", "18.23", "18.40"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "1, 2, 4 ... എന്ന സംഖ്യാശ്രേണിയിലെ 10-ാം പദം എത്ര?", options: ["512", "144", "64", "288"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Modern technology makes it easier than ever to 'eavesdrop' on electronic communication. Closest meaning:", options: ["To communicate with diverse groups simultaneously", "To stay away from a confidential discussion", "To give some space for private conversation", "To listen secretly to a private conversation"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Do you remember the passenger ______ travelled yesterday without a ticket.", options: ["whom", "who", "whose", "which"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Martin ate the ______ amount of shawarma at the party, preferring to snack on vegetables.", options: ["little", "less", "lest", "least"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Idiom meaning: 'an arm and a leg'", options: ["Affordable", "Economical", "Expensive", "Inexpensive"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Which one of the following words is an example of a compound word consisting of a verb + adverb pattern?", options: ["Breakthrough", "Dryclean", "Whitewash", "Sailboat"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "The ______ of the royal family still preserve their tradition and cultural heritage. (correct spelling)", options: ["decsendants", "descendants", "descandants", "descendents"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "This cloth used to fade when washed, ______?", options: ["don't this", "didn't this", "don't it", "didn't it"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Close the window. (Change into Passive Voice)", options: ["Let the window has been closed.", "Let the window shall be closed.", "Let the window should be closed.", "Let the window be closed."], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "The Principal ordered a ______ of paper to print the students' hall tickets.", options: ["sheet", "page", "ream", "number"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: 'The Manager asked Raji, "Why didn\'t you come to the office yesterday?" (reported speech)', options: [
    "Why she was not come to the office the previous day ?",
    "Why she has not come to the office the previous day ?",
    "Why she hadn't come to the office the previous day ?",
    "Why she didn't come to the office the previous day ?",
  ], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "വിൺ + തലം = വിണ്ടലം. സന്ധി ഏത്?", options: ["ആഗമസന്ധി", "ആദേശ സന്ധി", "ദ്വിത്വ സന്ധി", "ലോപസന്ധി"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ക്ലീബം എന്ന പദത്തിന്റെ അർത്ഥം എന്ത്?", options: ["പുരുഷൻ", "സ്ത്രീ", "ഗുരു", "നപുംസകം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "കൂട്ടത്തിൽ പെടാത്തത് ഏതെന്ന് കണ്ടെത്തുക:", options: ["സാമുദ്രം", "വസിരം", "അക്ഷീബം", "മഞ്ഞ്"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ശരിയല്ലാത്ത വിപരീതപദ രൂപമേത്?", options: ["അണിയം × അമരം", "വ്യഷ്ടി × സമഷ്ടി", "ആദാനം × പ്രദാനം", "ഉപജയം × അപചയം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ചുട്ടെഴുത്തുകൾ എന്നറിയപ്പെടുന്നത് ഏവ?", options: ["അ, ഇ, എ", "ആ, ഈ, ഏ", "അ, ഉ, ഐ", "ഈ, ഏ, അം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "'ചതയില്ലാത്തിടത്ത് കത്തി വെയ്ക്കരുത്' എന്ന പ്രയോഗത്തിന്റെ അർത്ഥം?", options: ["ശത്രുക്കളെ സൂക്ഷിക്കണം", "ഫലമില്ലാത്തിടത്ത് പ്രവർത്തിക്കരുത്", "പുകവലി പാടില്ല", "ആരേയും സഹായിക്കരുത്"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "തന്നിരിക്കുന്ന എതിർലിംഗ രൂപങ്ങളിൽ തെറ്റായ ജോടി ഏത്?", options: ["നേതാവ് – നേത്രി", "വിദ്വാൻ – വിദുഷി", "കവി – കവിയിത്രി", "അപായം – ഉപായം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'പഠിക്കാൻ ആഗ്രഹിക്കുന്ന ആൾ' ഒറ്റപ്പദമേത്?", options: ["പിപാസു", "ദിദൃക്ഷു", "പിപഠിഷു", "ബുഭുക്ഷു"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "സ്ത്രീപുരുഷ നപുംസകങ്ങളിൽ ഏതെങ്കിലും ഒന്നിന്റെ മാത്രം ബഹുവത്വത്തെ കുറിക്കുന്നതാണ്:", options: ["പൂജക ബഹുവചനം", "ദ്വിവചനം", "സലിംഗ ബഹുവചനം", "അലിംഗ ബഹുവചനം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "'കാലുകൊണ്ട് വെള്ളം കുടിച്ച് തല കൊണ്ട് മുട്ടയിട്ടു' – എന്ന കടങ്കഥയുടെ ഉത്തരമേത്?", options: ["കുതിര", "ചന്ദ്രൻ", "നിലാവ്", "തെങ്ങ്"], correctOptionIndex: 3 },
];

const run = async () => {
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB:", env.mongoUri);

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
