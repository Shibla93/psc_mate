import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

const EXAM_NAME = "Kerala PSC Assistant Time Keeper 2025 (125/2025-M Final Key)";
const EXAM_YEAR = 2025;
const MOCK_TEST_TITLE =
  "Assistant Time Keeper 2025 (125/2025-M) — Official PYQ Mock Test (98 Qs)";

// Extracted visually from 5_6168182922412044245.pdf (pages 702–718, Code A).
// Post: Assistant Time Keeper (SSLC Level Main Examination, 07-Oct-2025).
// Official Final Answer Key (page 718, Code A). Duration: 90 min.
// 2 officially deleted questions ('X' in Final Key Code A) excluded: Q68, Q79.
const QUESTIONS = [
  // Q1–Q13 (pages 704–705)
  { subjectCode: "current-affairs", questionMl: "17-ാം മത് ബ്രിക്സ് ഉച്ചകോടിയ്ക്ക് വേദിയായ നഗരം", options: ["ടോക്കിയോ", "റിയോഡി ജനീറോ", "കൊൽക്കൊത്ത", "മോസ്കോ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "‘ഒരു ദിവസം നമ്മുടെ വായിൽ വീഴാൻ പോകുന്ന ചെറി’ എന്ന് അവധിനെപ്പറ്റി പരാമർശിച്ച ബ്രിട്ടീഷ് ഉദ്യോഗസ്ഥൻ ആരാണ് ?", options: ["കഴ്സൺ പ്രഭു", "ഡഫറിൻ പ്രഭു", "ഡൽഹൗസി പ്രഭു", "വെല്ലസ്ലി പ്രഭു"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ ശരിയായ ജോഡി/ജോഡികൾ ഏതെല്ലാം ?\ni. യങ്ങ് ഇന്ത്യ — മഹാത്മാഗാന്ധി\nii. കേസരി — ബാലഗംഗാധർ തിലക്\niii. ദി ലീഡർ — മോത്തിലാൽ നെഹ്റു\niv. കോമൺ വീൽ — ആനിബസന്റ്", options: ["എല്ലാം ശരിയാണ്", "i & iii എന്നിവ ശരിയാണ്", "i മാത്രം ശരിയാണ്", "i, ii & iv ശരിയാണ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ജനകീയ ചൈന നിലവിൽ വന്നത് എന്നാണ് ?", options: ["1949 നവംബർ 1", "1949 ഒക്ടോബർ 1", "1948 ഒക്ടോബർ 1", "1949 ഒക്ടോബർ 11"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ മാർത്താണ്ഡവർമ്മയുമായി ബന്ധപ്പെട്ട ശരിയായ പ്രസ്താവന/പ്രസ്താവനകൾ ഏവ ?\ni. അദ്ദേഹം ഫ്രഞ്ചുകാരുമായി നടത്തിയ യുദ്ധമാണ് കുളച്ചൽ യുദ്ധം.\nii. അദ്ദേഹം ആധുനിക തിരുവിതാംകൂറിന്റെ ശില്പിയാണ്.\niii. പതിവുകണക്ക് എന്ന ബഡ്ജറ്റ് പദ്ധതിയ്ക്ക് രൂപം നൽകി.\niv. തൃശ്ശൂർ പൂരത്തിന്റെ അമരക്കാരനായി അറിയപ്പെട്ടു.", options: ["ii & iii എന്നിവ", "i & iv എന്നിവ", "എല്ലാ പ്രസ്താവനകളും ശരിയാണ്", "i മാത്രം ശരിയാണ്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ മൂഷകവംശ മഹാകാവ്യവുമായി ബന്ധപ്പെട്ട ശരി പ്രസ്താവനകൾ ഏതെല്ലാം ?\ni. ഈ കൃതി 11-ാം നൂറ്റാണ്ടിൽ രചിക്കപ്പെട്ടു.\nii. ശ്രീകണ്ഠൻ എന്ന രാജാവിന്റെ കാലത്താണ് രചിക്കപ്പെട്ടത്.\niii. അതുലൻ എന്ന കവിയാണ് രചയിതാവ്.\niv. രാജതരംഗിണി എന്ന ഗ്രന്ഥം രചിക്കുന്നതിനു മുമ്പ് രചിക്കപ്പെട്ടതാണ് ഈ കൃതി.", options: ["i മാത്രം ശരിയാണ്", "iv മാത്രം ശരിയാണ്", "എല്ലാം ശരിയാണ്", "i, iii & iv എന്നിവ ശരിയാണ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഭൂകമ്പം വിവിധ ദിശകളിലേക്ക് തരംഗരൂപത്തിൽ ഊർജ്ജം മോചിപ്പിക്കപ്പെടുന്നതിന് കാരണമാകുന്നു. ഭൂകമ്പം സൃഷ്ടിക്കുന്ന തരംഗങ്ങൾ വ്യത്യസ്ത തരത്തിലാണ് സഞ്ചരിക്കുന്നത്. താഴെ നൽകിയിട്ടുള്ള ഭൂകമ്പ തരംഗങ്ങളിൽ ഏത് തരംഗമാണ് തരംഗ ദിശയ്ക്ക് സമാന്തരമായി കമ്പനം സൃഷ്ടിക്കുകയും തന്മൂലം പദാർത്ഥങ്ങൾക്ക് വികാസ സങ്കോചങ്ങൾ ഉണ്ടാക്കുകയും ചെയ്യുന്നത് ?", options: ["പ്രാഥമിക തരംഗം", "ദ്വിതീയ തരംഗം", "പ്രാഥമിക തരംഗവും ദ്വിതീയ തരംഗവും", "പ്രതല തരംഗം"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "നദികൾ വിവിധ നിക്ഷേപണ ഭൂരൂപങ്ങൾ സൃഷ്ടിക്കാറുണ്ട്, അതിൽ ഒന്നാണ് ഡെൽറ്റകൾ. താഴെ നൽകിയിട്ടുള്ള നദികളിൽ ഡെൽറ്റ സൃഷ്ടിക്കുന്ന നദി/നദികൾ കണ്ടെത്തുക.\nനർമ്മദ, കാവേരി, പെരിയാർ, മഹാനദി", options: ["നർമ്മദ", "നർമ്മദയും മഹാനദിയും", "കാവേരിയും പെരിയാറും", "കാവേരിയും മഹാനദിയും"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "1 : 50,000 സ്കെയിലിലുള്ള ഒരു ടോപ്പോഗ്രാഫിക് മാപ്പിൽ 2 സെ. മീ. അളവിലുള്ള ദൂരം യഥാർത്ഥത്തിൽ എത്ര കിലോമീറ്ററാണ് ?", options: ["0.5 കിലോമീറ്റർ", "1 കിലോമീറ്റർ", "2 കിലോമീറ്റർ", "10 കിലോമീറ്റർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ നൽകിയിട്ടുള്ള സ്ഥലങ്ങളിൽ ഏതൊക്കെ സ്ഥലങ്ങളെയാണ് ദേശീയ ജലപാത 2 (NW-2) ബന്ധിപ്പിക്കുന്നത് ?", options: ["ഹാൽദിയ – അലഹബാദ്", "കോട്ടപ്പുറം – കൊല്ലം", "സാദിയ – ധുബ്രി", "കാക്കിനട – രാജമുദ്രി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നതിൽ ഏത് ജില്ലയാണ് കൂടുതൽ ജില്ലകളുമായി അതിർത്തി പങ്കിടുന്നത് ?", options: ["കൊല്ലം", "വയനാട്", "പത്തനംതിട്ട", "പാലക്കാട്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ലോക സുസ്ഥിര വികസന ഉച്ചകോടി-2025 (WSDS-2025) നടന്ന രാജ്യം", options: ["റഷ്യ", "ചൈന", "ഇന്ത്യ", "ബ്രസീൽ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "അന്താരാഷ്ട്ര സാമ്പത്തിക സ്ഥാപനങ്ങളിൽ ഉൾപ്പെടുന്നത് താഴെ പറയുന്നവയിൽ ഏതാണ് ?\n1. IBRD  2. IMF  3. WTO  4. WHO", options: ["1 & 3 ശരി", "3 & 4 ശരി", "1 & 2 ശരി", "1 മാത്രം ശരി"], correctOptionIndex: 2 },
  // Q14–Q43 (pages 706–709)
  { subjectCode: "general-knowledge", questionMl: "1980 കളിൽ ഇന്ത്യയിലെ സാമ്പത്തിക പ്രതിസന്ധി കൂടുതൽ രൂക്ഷമാകാൻ കാരണമായ ഘടകം\n1. വിദേശവിനിമയക്ഷാമവും എണ്ണവില വർദ്ധനവും.\n2. വിലചുരുക്കവും വിദേശ വിനിമയമിച്ചവും.\n3. കയറ്റുമതി മിച്ചം.", options: ["ഇവയൊന്നുമല്ല", "1 മാത്രം", "2 മാത്രം", "3 മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത വിപ്ലവത്തിന്റെ ആദ്യഘട്ടത്തിൽ (1960-1970) ഏറ്റവും കൂടുതൽ പ്രയോജനം ലഭിച്ചത് ഏത് സംസ്ഥാനങ്ങൾക്കാണ് ?\n1. കേരളം, ഗോവ\n2. പഞ്ചാബ്, ആന്ധ്രപ്രദേശ്, തമിഴ്നാട്\n3. ബീഹാർ, ഒഡീഷ\n4. ഗുജറാത്ത്, മഹാരാഷ്ട്ര", options: ["4, 3 മാത്രം", "2 മാത്രം", "1 മാത്രം", "4 മാത്രം"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "പഞ്ചവത്സര പദ്ധതിയുടെ ലക്ഷ്യവുമായി ബന്ധപ്പെട്ടവ ചേരുംപടി ചേർക്കുക.\n1. ആധുനികവൽക്കരണം  2. സ്വാശ്രയത്വം  3. സമത്വം  4. നീതി\na. അടിസ്ഥാന ആവശ്യങ്ങളുടെ സാക്ഷാത്ക്കാരം  b. പുതിയ സാങ്കേതികവിദ്യ  c. ഇറക്കുമതി ബദൽ", options: ["1-c, 2-a, 3-b", "1-c, 2-b, 4-a", "1-b, 2-c, 3-a", "1-a, 2-b, 4-c"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "ഹരിത വിപ്ലവത്തിന്റെ പ്രധാന ഘടകങ്ങൾ ഇവയാണ്\n1. HYV വിത്തുകൾ.\n2. സുസ്ഥിര വികസനം.\n3. രാസവളങ്ങളും കീടനാശിനികളും.\n4. ട്രാക്ടർ പമ്പ് സെറ്റ് തുടങ്ങിയ ആധുനിക ഉപകരണങ്ങൾ.\n5. ജൈവ വിത്തിന്റെയും ജൈവവളങ്ങളുടെയും ഉപയോഗം.", options: ["1, 4, 5 ശരി", "ഇവയെല്ലാം", "1, 3, 4 ശരി", "1, 2, 4 ശരി"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "നീതി ആയോഗിന്റെ വൈസ് ചെയർമാൻ ആര് ?", options: ["സുമൻ ബേരി", "അമിത് ഷാ", "നരേന്ദ്രമോദി", "ദ്രൗപതി മുർമു"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ആഗസ്റ്റ് 25 മുതൽ അമേരിക്ക ഇന്ത്യയിലെ കയറ്റുമതികൾക്ക് ഏർപ്പെടുത്തിയിരിക്കുന്ന നികുതി നിരക്ക് എത്ര ശതമാനമാണ് ?", options: ["25%", "30%", "40%", "50%"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനാ നിർമ്മാണ സമിതി രൂപീകരിക്കാൻ കാരണമായ ബ്രിട്ടീഷ് പദ്ധതി ഏത് ?", options: ["ക്യാബിനറ്റ് മിഷൻ പദ്ധതി", "മൗണ്ട്ബാറ്റൻ പദ്ധതി", "സൈമൺ കമ്മീഷൻ പദ്ധതി", "ക്രിപ്സ് മിഷൻ പദ്ധതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ പറയുന്നവയിൽ വിദ്യാഭ്യാസത്തിനുള്ള അവകാശവുമായി ബന്ധപ്പെട്ട പ്രസ്താവനകളിൽ ശരിയായത് ഏത് ?\n1. രാഷ്ട്രം 14 വയസ്സിന് താഴെയുള്ള കുട്ടികൾക്ക് നിർബന്ധിതവും സൗജന്യവുമായ വിദ്യാഭ്യാസം നൽകേണ്ടതാണ്.\n2. 2002-ലെ 86-ാം ഭരണഘടനാ ഭേദഗതിയിലൂടെയാണ് വിദ്യാഭ്യാസത്തിനുള്ള അവകാശം മൗലികാവകാശങ്ങളുടെ പട്ടികയിൽ ഉൾപ്പെടുത്തിയത്.\n3. ഭരണഘടനയുടെ ആർട്ടിക്കിൾ 21 (B) യിലാണ് വിദ്യാഭ്യാസത്തിനുള്ള അവകാശം ഉൾപ്പെടുത്തിയിരിക്കുന്നത്.\n4. 1976-ലെ 42-ാം ഭരണഘടനാ ഭേദഗതിയിലൂടെയാണ് വിദ്യാഭ്യാസത്തിനുള്ള അവകാശം മൗലികാവകാശങ്ങളുടെ പട്ടികയിൽ ഉൾപ്പെടുത്തിയത്.", options: ["2 & 4 ശരി", "1 & 3 ശരി", "1 & 2 ശരി", "എല്ലാം ശരി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സൈബർ നിയമങ്ങളിൽ നിയമനിർമ്മാണങ്ങൾ നടത്തുവാനുള്ള അധികാരം ആർക്ക് ?", options: ["സംസ്ഥാന മന്ത്രിസഭകൾക്ക്", "സംസ്ഥാന നിയമസഭകൾക്ക്", "കേന്ദ്രമന്ത്രി സഭയ്ക്ക്", "കേന്ദ്രപാർലമെന്റിന്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഭരണഘടനയുടെ ആമുഖത്തിൽ വിട്ടുപോയ ഭാഗം എഴുതുക.\nഭാരതത്തിലെ ജനങ്ങളായ നാം ഭാരതത്തെ ഒരു ———— സോഷ്യലിസ്റ്റ് മതേതര ജനാധിപത്യ റിപ്പബ്ലിക്കായി പ്രഖ്യാപിക്കുന്നു.", options: ["പരമാധികാര", "സ്വതന്ത്ര", "സമത്വാധിഷ്ഠിത", "നീതിയുക്ത"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "മഹാത്മാഗാന്ധി ഗ്രാമീണ തൊഴിലുറപ്പ് പദ്ധതി നടപ്പിലാക്കുന്നത് ആരാണ് ?", options: ["ബ്ലോക്ക് പഞ്ചായത്ത്", "ഗ്രാമ പഞ്ചായത്ത്", "ജില്ലാ പഞ്ചായത്ത്", "ഇവരെല്ലാവരും"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിൽ ആദ്യമായി ഏകീകൃത സിവിൽ കോഡ് നടപ്പിലാക്കിയ സംസ്ഥാനം ഏത് ?", options: ["ഝാർഖണ്ഡ്", "ഉത്തർപ്രദേശ്", "ഉത്തരാഖണ്ഡ്", "ഗുജറാത്ത്"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയുടെ ഇപ്പോഴത്തെ സംയുക്ത സൈനിക മേധാവി ആര് ?", options: ["ജനറൽ വി. ആർ. ചൗധരി", "ജനറൽ ബിപിൻ റാവത്ത്", "ജനറൽ മനോജ് പാണ്ഡെ", "ജനറൽ അനിൽ ചൗഹാൻ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "രാത്രികാലങ്ങളിൽ ഒറ്റപ്പെട്ടുപോകുന്ന സ്ത്രീകൾക്ക് പോലീസ് സഹായം ലഭ്യമാക്കുന്ന പദ്ധതിയുടെ പേര് എന്ത് ?", options: ["നിഴൽ പദ്ധതി", "നിർഭയ പദ്ധതി", "ശക്തി സെൽ പദ്ധതി", "പിങ്ക് പ്രൊട്ടക്ഷൻ പദ്ധതി"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന സിവിൽ സർവ്വീസുമായി ബന്ധപ്പെട്ട് താഴെ പറയുന്ന പ്രസ്താവനകളിൽ തെറ്റായ പ്രസ്താവന ഏത് ?", options: ["സംസ്ഥാന ലിസ്റ്റിൽപ്പെട്ട വിഷയങ്ങളുടെ ഭരണനിർവ്വഹണം നടത്തുന്ന ഉദ്യോഗസ്ഥ വിഭാഗമാണ് സംസ്ഥാന സിവിൽ സർവ്വീസ്.", "സംസ്ഥാന സിവിൽ സർവ്വീസ് ഉദ്യോഗസ്ഥരുടെ നിയമനങ്ങൾ നടത്തുന്നത് സംസ്ഥാന പബ്ലിക് സർവ്വീസ് കമ്മീഷനാണ്.", "സംസ്ഥാന ഗവർണ്ണറുടെ നേതൃത്വത്തിലുള്ള ഒരു ഉദ്യോഗസ്ഥ ഭരണ സംവിധാനമാണ് സംസ്ഥാന സിവിൽ സർവ്വീസ്.", "ഇവരുടെ സേവന വേതന വ്യവസ്ഥകൾ നിശ്ചയിക്കുന്നത് സംസ്ഥാന ഗവൺമെന്റാണ്."], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "ഇപ്പോഴത്തെ കേരള സംസ്ഥാന ബാലാവകാശ കമ്മീഷൻ ചെയർമാൻ ആര് ?", options: ["Dr. വിൽസൺ F", "K. V. മനോജ് കുമാർ", "മോഹൻകുമാർ B", "സിസിലി ജോസഫ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ലോക തണ്ണീർത്തട ദിനം എന്ന് ?", options: ["ജൂൺ 5", "മാർച്ച് 21", "മാർച്ച് 22", "ഫെബ്രുവരി 2"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "കേരള ദുരന്തനിവാരണ അതോറിറ്റി (KSDMA) യുടെ അധ്യക്ഷൻ ആര് ?", options: ["ചീഫ് സെക്രട്ടറി", "ഗവർണർ", "മുഖ്യമന്ത്രി", "റവന്യൂ മന്ത്രി"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "കേരള സർക്കാരിന്റെ “മന്ദഹാസം” പദ്ധതി ഏതുമായി ബന്ധപ്പെട്ടിരിക്കുന്നു ?", options: ["സ്ത്രീ സംരക്ഷണം", "വയോജന സംരക്ഷണം", "കുട്ടികളുടെ സംരക്ഷണം", "ഇവയെല്ലാം"], correctOptionIndex: 1 },
  { subjectCode: "current-affairs", questionMl: "രാജ്യത്തെ ആദ്യത്തെ സമ്പൂർണ്ണ ഡിജിറ്റൽ കോടതി സ്ഥിതി ചെയ്യുന്ന ജില്ല ഏത് ?", options: ["കൊല്ലം", "തിരുവനന്തപുരം", "എറണാകുളം", "കോഴിക്കോട്"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചിക്കൻപോക്സ് രോഗം ഉണ്ടാക്കുന്ന വൈറസ്", options: ["റിനോ വൈറസ്", "വാരിയോള വൈറസ്", "വാരിസെല്ല-സോസ്റ്റർ വൈറസ്", "ഇൻഫ്ലുവൻസ വൈറസ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "നിറങ്ങൾ തിരിച്ചറിയാനും തീവ്രപ്രകാശത്തിൽ വസ്തുക്കളെ കാണാനും സഹായിക്കുന്ന കണ്ണിലെ കോശങ്ങൾ", options: ["കോൺ കോശങ്ങൾ", "റോഡ് കോശങ്ങൾ", "ലാക്രിമൽ കോശങ്ങൾ", "ഓപ്റ്റിക് കോശങ്ങൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "“ഉപ്പ് നിലനിറുത്തൽ ഹോർമോൺ” എന്നറിയപ്പെടുന്ന ഹോർമോൺ ഏത് ?", options: ["വാസോപ്രസ്സിൻ", "ആൽഡോസ്റ്റിറോൺ", "അഡ്രിനാലിൻ", "സൊമാറ്റോ സ്റ്റാറ്റിൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "രക്തത്തിലെ ഏതു ഘടകം അനാരോഗ്യകരമായ അളവിലേക്ക് താഴുമ്പോഴാണ് അനിയന്ത്രിതമായ രക്തസ്രാവം ഉണ്ടാകുന്നത് ?", options: ["എരിത്രോസൈറ്റ്സ്", "ലൂക്കോസൈറ്റ്സ്", "ഹീമോഗ്ലോബിൻ", "ത്രോംബോസൈറ്റ്സ്"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "‘റെഡ് ഡേറ്റാ ബുക്ക്’ പ്രസിദ്ധീകരിക്കുന്നതും പരിപാലിക്കുന്നതും ഏത് അന്താരാഷ്ട്ര സംഘടനയാണ് ?", options: ["IUCN", "ICZN", "ICBN", "IBWL"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "‘ബയോഡൈവേഴ്സിറ്റി’ എന്ന പദം പ്രചാരത്തിലാക്കിയ ജീവശാസ്ത്രകാരൻ", options: ["ഏണസ്റ്റ് ഹെയ്ക്കൽ", "എഡ്വേർഡ് വിൽസൺ", "ആർതർ ടാൻസ്ലി", "റോബർട്ട് മേയ്"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "2021-ൽ മലേറിയ തടയുന്നതിനായി ലോകാരോഗ്യ സംഘടന അംഗീകരിച്ച വാക്സിൻ ഏത് ?", options: ["ഹാവിഷർ", "സൈകോവ് – ഡി", "മോസ്ക്വിറിക്സ്", "പ്രിവെനാർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "താഴെപ്പറയുന്നവയിൽ വാക്സിനേഷൻ വഴി തടയാൻ കഴിയാത്ത രോഗം ഏത് ?", options: ["ബെറിബെറി", "റേബീസ്", "ടൈഫോയ്ഡ്", "അഞ്ചാം പനി"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ISRO യുടെ നിലവിലെ ചെയർമാൻ ആരാണ് ?", options: ["എസ്. സോമനാഥ്", "കെ. ശിവൻ", "വി. നാരായണൻ", "കെ. രാധാകൃഷ്ണൻ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "വൈക്കം മുഹമ്മദ് ബഷീറിന്റെ മതിലുകൾ എന്ന നോവലിന്റെ എത്രാമത്തെ വാർഷികമാണ് 2025 ജൂലൈ മാസത്തിൽ ആചരിച്ചത് ?", options: ["50", "60", "55", "70"], correctOptionIndex: 1 },
  // Q44–Q70 (pages 710–713; Q68=X skipped)
  { subjectCode: "general-knowledge", questionMl: "അന്തരീക്ഷ ആർദ്രത അളക്കാൻ ഉപയോഗിക്കുന്ന ഉപകരണം", options: ["ബാരോ മീറ്റർ", "തെർമോ മീറ്റർ", "ഹൈഗ്രോ മീറ്റർ", "ഹൈഡ്രോ മീറ്റർ"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "രാത്രി കാഴ്ചാ ഉപകരണങ്ങൾ പ്രവർത്തിക്കാൻ സഹായിക്കുന്ന വൈദ്യുത കാന്തിക തരംഗം ഏത് ?", options: ["അൾട്രാ വയലറ്റ് രശ്മികൾ", "എക്സ് കിരണങ്ങൾ", "റേഡിയോ തരംഗങ്ങൾ", "ഇൻഫ്രാറെഡ് രശ്മികൾ"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ഒരു വസ്തുവിൽ 10 N ബലം അഞ്ചു സെക്കന്റു നേരത്തേക്ക് അനുഭവപ്പെടുന്നു. വസ്തു സഞ്ചരിച്ച ദൂരം 4 മീറ്റർ ആണെങ്കിൽ ചിലവഴിക്കപ്പെട്ട പവർ എത്ര ?", options: ["8 W", "12.5 W", "2 W", "6 W"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അറ്റോമിക നമ്പറും ആവർത്തന പട്ടികയിലെ സ്ഥാനവും അനുസരിച്ച് ചുവടെ തന്നിരിക്കുന്ന മൂലകങ്ങളെ ലോഹ സ്വഭാവത്തിന്റെ അടിസ്ഥാനത്തിൽ ക്രമീകരിക്കുക.\nGe, Mg, K, Se, Rb", options: ["Ge > K > Mg > Rb > Se", "Rb > K > Mg > Ge > Se", "K > Mg > Ge > Rb > Se", "Se > Ge > K > Mg > Rb"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ലൗറി-ബ്രോൺസ്റ്റഡ് തത്വമനുസരിച്ച് ആസിഡും ബേസും വിശേഷിപ്പിച്ചിരിക്കുന്നത്", options: ["ആസിഡ് H⁺ ദാതാവ്, ബേസ് OH⁻ ദാതാവ്", "ആസിഡ് OH⁻ ദാതാവ്, ബേസ് H⁺ ദാതാവ്", "ആസിഡ് H⁺ ദാതാവ്, ബേസ് H⁺ സ്വീകർത്താവ്", "ആസിഡ് H⁺ സ്വീകർത്താവ്, ബേസ് H⁺ ദാതാവ്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "സർജിക്കൽ ഉപകരണങ്ങൾ ഓട്ടോക്ലേവ് ഉപയോഗിച്ച് അണു നശീകരണം നടത്തുമ്പോൾ സംഭവിക്കുന്നത്\n1. ജലത്തിന്റെ തിളനില കൂടുന്നു.\n2. ജലത്തിന്റെ തിളനില കുറയുന്നു.\n3. ഓട്ടോക്ലേവിലെ മർദ്ദം അന്തരീക്ഷ മർദ്ദത്തേക്കാൾ കൂടുതൽ.\n4. ഓട്ടോക്ലേവിലെ മർദ്ദം അന്തരീക്ഷ മർദ്ദത്തേക്കാൾ കുറവ്.", options: ["1 മാത്രം", "2 and 3", "1 and 4", "1 and 3"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ലോകത്ത് ആദ്യമായി സമ്പൂർണമായും ഹൈഡ്രജൻ ഊർജ്ജത്തിൽ പ്രവർത്തിക്കുന്ന യാത്രാ റെയിൽ സംവിധാനം സ്ഥാപിച്ച രാജ്യം", options: ["ജർമ്മനി", "ഫ്രാൻസ്", "ജപ്പാൻ", "അമേരിക്ക"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ആദ്യത്തെ ഫ്ലോ കെമിസ്ട്രി ടെക്നോളജി ഹബ് എവിടെയാണ് ?", options: ["വിശാഖപട്ടണം", "ജയ്പൂർ", "ഹൈദരാബാദ്", "ചെന്നൈ"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2024-ലെ കേരള സാഹിത്യ അക്കാദമി പുരസ്ക്കാരം ലഭിച്ച കൃതികൾ ഏതെല്ലാം ?\n1. ആനോ\n2. ഗരിസപ്പാ അരുവി അഥവാ ഒരു ജലയാത്ര\n3. മുഴക്കം\n4. ആരോഹണം ഹിമാലയം", options: ["1, 2", "2, 3, 4", "1, 2, 4", "1, 3, 4"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "2025-ലെ പത്മഭൂഷൺ പുരസ്കാരം ലഭിച്ച മലയാളി കായികതാരം", options: ["ഐ. എം. വിജയൻ", "ശ്രീജേഷ് പി. ആർ.", "കെ. എം. ബീനാമോൾ", "എൽദോസ് പോൾ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "തകഴി ശിവശങ്കരപ്പിള്ളയുടെ ഏതു നോവലിലെ കേന്ദ്രകഥാപാത്രങ്ങളാണ് കോരനും ചിരുതയും ചാത്തനും ?", options: ["രണ്ടിടങ്ങഴി", "ഏണിപ്പടികൾ", "കയർ", "അനുഭവങ്ങൾ പാളിച്ചകൾ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "ചേരുംപടി ചേർക്കുക.\n1. കൂടിയാട്ടം — a. ഏഴുപറ\n2. തോൽപാവ കൂത്ത് — b. തപ്പ്\n3. പടയണി — c. ഓണവില്ല്\n4. കുമ്മാട്ടിക്കളി — d. മിഴാവ്", options: ["1-c, 2-d, 3-a, 4-b", "1-d, 2-c, 3-b, 4-a", "1-a, 2-d, 3-c, 4-b", "1-d, 2-a, 3-b, 4-c"], correctOptionIndex: 3 },
  { subjectCode: "current-affairs", questionMl: "ഇന്ത്യയിലെ ഏറ്റവും പ്രായം കുറഞ്ഞ ഒളിമ്പിക് മെഡൽ ജേതാവ്", options: ["അമൻ സെഹ്റാവത്ത്", "ഹർമൻപ്രീത് സിംഗ്", "നിരജ് ചോപ്ര", "മനു ബാക്കർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "അന്യജീവനുതകി സ്വജീവിതം\nധന്യമാക്കുമമലേ വിവേകികൾ\n– ഈ വരികൾ ആരുടേതാണ് ?", options: ["ശ്രീനാരായണഗുരു", "കുമാരനാശാൻ", "വള്ളത്തോൾ", "പി. പി. രാമചന്ദ്രൻ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്നവയിൽ തെറ്റായ ജോഡി കണ്ടെത്തുക.", options: ["ചിനക്കത്തൂർ പൂരം – പാലക്കാട് ജില്ല", "ചെട്ടിക്കുളങ്ങര ഭരണി – ആലപ്പുഴ ജില്ല", "അത്തച്ചമയം – എറണാകുളം ജില്ല", "മച്ചാട്ടു മാമാങ്കം – മലപ്പുറം ജില്ല"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "ട്വിസ്റ്റഡ് പെയർ (Twisted Pair) കേബിളിനെ കംപ്യൂട്ടറുമായി ബന്ധിപ്പിക്കാൻ ഉപയോഗിക്കുന്ന കണക്ടർ ഏതാണ് ?", options: ["RJ45", "RJ11", "BNC", "ST Connector"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ തന്നിരിക്കുന്നവയിൽ വെബ് ഡിസൈനിങ് സോഫ്റ്റ്‌വെയർ അല്ലാത്തത് ഏതാണ് ?", options: ["ബ്ലൂഫിഷ് (Bluefish)", "ബൂട്ട്സ്ട്രാപ്പ് (Bootstrap)", "അഡോബ് ഡ്രീം വീവർ (Adobe Dreamweaver)", "ഫയൽസില്ല (Filezila)"], correctOptionIndex: 3 },
  { subjectCode: "general-knowledge", questionMl: "താഴെ കൊടുത്തിരിക്കുന്ന മെമ്മറി ഉപകരണങ്ങളെ അവയുടെ സംഭരണ ശേഷിയുടെ ആരോഹണ ക്രമത്തിൽ (കുറഞ്ഞ ശേഷിയിൽ നിന്ന് കൂടിയ ശേഷിയിലേക്ക്) ക്രമീകരിച്ചിരിക്കുന്നത് ഏതാണ് ?", options: ["രജിസ്റ്റർ, ക്യാഷ്, റാം, ഹാർഡ് ഡിസ്ക്", "ക്യാഷ്, രജിസ്റ്റർ, ഹാർഡ് ഡിസ്ക്, റാം", "ഹാർഡ് ഡിസ്ക്, ക്യാഷ്, രജിസ്റ്റർ, റാം", "റാം, ക്യാഷ്, രജിസ്റ്റർ, ഹാർഡ് ഡിസ്ക്"], correctOptionIndex: 0 },
  { subjectCode: "current-affairs", questionMl: "കേരളത്തിലെ സ്കൂൾ അദ്ധ്യാപകർക്ക് ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ് (AI) പരിശീലനം നൽകിയത് ഏതു സ്ഥാപനം ആണ് ?", options: ["CDIT", "NIC", "KITE", "KELTRON"], correctOptionIndex: 2 },
  { subjectCode: "current-affairs", questionMl: "71-ാമത് ദേശീയ ചലച്ചിത്ര അവാർഡുകളിൽ മികച്ച മലയാള ചിത്രത്തിനുള്ള അവാർഡ് ലഭിച്ചത്", options: ["നൻപകൽ നേരത്ത് മയക്കം", "ഉള്ളൊഴുക്ക്", "മധുര മനോഹര മോഹം", "ദി കേരള സ്റ്റോറി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "കേന്ദ്ര വിവരാവകാശ കമ്മീഷന്റെ ഘടന", options: ["ഒരു മുഖ്യ കമ്മീഷണർ മാത്രം", "മുഖ്യ കമ്മീഷണർ + പരമാവധി 10 കമ്മീഷണർമാർ", "15 അംഗങ്ങൾ", "സംസ്ഥാന ഗവർണർമാർ"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "സംസ്ഥാന വിവരാവകാശ കമ്മീഷന്റെ ചെയർമാനെയും അംഗങ്ങളെയും നിയമിക്കുന്നത് ആര് ?", options: ["ഗവർണർ", "മുഖ്യമന്ത്രി", "രാഷ്ട്രപതി", "നിയമസഭാ സ്പീക്കർ"], correctOptionIndex: 0 },
  { subjectCode: "general-knowledge", questionMl: "POCSO നിയമം ഏത് തരത്തിലുള്ള നിയമമാണ് ?", options: ["പുരുഷന്മാർക്കെതിരെയുള്ളത് മാത്രം", "സ്ത്രീകൾക്കെതിരെയുള്ളത് മാത്രം", "ലിംഗനിരപേക്ഷം (Gender Neutral)", "കുട്ടികൾക്കുള്ളത് മാത്രം പെൺകുട്ടികൾക്ക്"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "POCSO നിയമ പ്രകാരം കേസ് തീർക്കേണ്ട പരമാവധി സമയം", options: ["3 മാസം", "6 മാസം", "1 വർഷം", "2 വർഷം"], correctOptionIndex: 2 },
  { subjectCode: "general-knowledge", questionMl: "PWDVA, 2005 പ്രകാരം മജിസ്ട്രേറ്റിന്റെ ഉത്തരവിനെതിരെയുള്ള അപ്പീൽ നൽകേണ്ടത് ?", options: ["ഹൈക്കോടതി", "സെഷൻസ് കോടതി", "ജില്ലാ ജഡ്ജി", "സുപ്രീം കോടതി"], correctOptionIndex: 1 },
  { subjectCode: "general-knowledge", questionMl: "ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019 (CPA 2019) പ്രകാരം ജില്ലാ കമ്മീഷന്റെ അധികാരം (Jurisdiction) ബാധകമാകുന്നത് എത്ര രൂപ വരെയുള്ള പരാതികളിലേക്കാണ് ?", options: ["₹ 20 ലക്ഷം വരെ", "₹ 50 ലക്ഷം വരെ", "₹ 1 കോടി വരെ", "₹ 5 കോടി വരെ"], correctOptionIndex: 1 },
  // Q71–Q100 (pages 714–716; Q79=X skipped)
  { subjectCode: "arithmetic-mental-ability", questionMl: "(3⁵ × 5⁴ × 7³) / (21³ × 25²) ന്റെ വില കാണുക.", options: ["9", "35", "15", "21"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "2, 4, 6, 8, 10 ... എന്ന സംഖ്യാശ്രേണിയിലെ 20-ാമത്തെ പദം കാണുക.", options: ["40", "36", "52", "44"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്ലോക്കിൽ സമയം 5 മണി 20 മിനിറ്റ് ആകുമ്പോൾ മണിക്കൂർ സൂചിയും മിനിട്ട് സൂചിയും തമ്മിലുള്ള കോണളവ് എത്ര ?", options: ["40°", "30°", "80°", "60°"], correctOptionIndex: 0 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ത്രികോണത്തിന്റെ വശങ്ങൾ 3 cm, 4 cm, 5 cm ആയാൽ ആ ത്രികോണത്തിന്റെ വിസ്തീർണ്ണം കാണുക.", options: ["9 cm²", "6 cm²", "10 cm²", "15 cm²"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "3 മീറ്ററിന്റെ എത്ര ശതമാനമാണ് 90 cm ?", options: ["10%", "30%", "27%", "45%"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "രണ്ട് അർദ്ധഗോളങ്ങളുടെ ആരങ്ങൾ തമ്മിലുള്ള അനുപാതം 3 : 4 ആണെങ്കിൽ അവയുടെ വക്രതല വിസ്തീർണ്ണങ്ങൾ തമ്മിലുള്ള അനുപാതം എത്ര ?", options: ["16 : 9", "9 : 16", "9 : 18", "16 : 32"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "P എന്നത് + ഉം, Q എന്നത് − ഉം, R എന്നത് × ഉം, S എന്നത് ÷ ഉം ആയാൽ 20 P 32 Q 5 R 10 S 2 എത്ര ?", options: ["22", "27", "25", "30"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "ഒരു ക്യൂവിൽ കേശു പിന്നിൽ നിന്ന് പത്താമതും മുന്നിൽ നിന്നു എട്ടാമതും ആണെങ്കിൽ എത്ര പേർ ക്യൂവിലുണ്ട് ?", options: ["18", "17", "19", "20"], correctOptionIndex: 1 },
  { subjectCode: "arithmetic-mental-ability", questionMl: "16 1/4 % ന്റെ പകുതിയുടെ ദശാംശ രൂപം എഴുതുക.", options: ["0.8125", "0.08125", "0.625", "0.0625"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "Which of the following is an adjective ?", options: ["Sad", "Sadly", "Sadness", "Sadden"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "Change the sentence “I know him.” into passive voice.", options: ["He was known by me.", "He is known to me.", "He has been known to me.", "He is being known by me."], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "He climbed ———— highest mountain in the region.", options: ["a", "an", "the", "no article"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Which sentence uses a gerund correctly ?", options: ["He suggested to go for a walk.", "He suggested go for a walk.", "He suggested to going for a walk.", "He suggested going for a walk."], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "He had hardly finished his meal, ———— ?", options: ["hadn't he", "had he", "did he", "didn't he"], correctOptionIndex: 1 },
  { subjectCode: "general-english", questionMl: "The antonym of “melancholy” is", options: ["Sorrow", "Gloom", "Joy", "Misery"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "Choose the appropriate collective noun.\nThe ———— of judges took a unanimous decision.", options: ["committee", "jury", "panel", "bench"], correctOptionIndex: 3 },
  { subjectCode: "general-english", questionMl: "Identify the correctly spelled word.", options: ["Refference", "Referance", "Reference", "Referrence"], correctOptionIndex: 2 },
  { subjectCode: "general-english", questionMl: "One who is new to a profession or activity.", options: ["Novice", "Amateur", "Recruit", "Learner"], correctOptionIndex: 0 },
  { subjectCode: "general-english", questionMl: "What does the idiom “let the cat out of the bag” mean ?", options: ["To release a cat", "To reveal a secret carelessly", "To say something suspicious", "To drop the bag"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "കൂട്ടത്തിൽ പെടാത്തത് ഏത് ?", options: ["കനകം", "കാഞ്ചനം", "ഹേമം", "ബന്ധുരം"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "ചന്ദ്രഹാസമിളക്കുക എന്ന ശൈലിയുടെ അർത്ഥം", options: ["കോപിക്കുക", "അട്ടഹസിക്കുക", "പരിഹസിക്കുക", "പുച്ഛിക്കുക"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "താഴെക്കൊടുത്തിരിക്കുന്നതിൽ ശരിയായ പദം ഏത് ?", options: ["ഹരിച്ചന്ദ്രൻ", "ഹരിച്ഛന്ദ്രൻ", "ഹരിശ്ചന്ദ്രൻ", "ഹരിചന്ദ്രൻ"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "അത്യധ്വാനം കൊണ്ടുള്ള അവശത എന്നതിന്റെ ഒറ്റപ്പദം", options: ["ക്ലേശം", "ഊപ്പാട്", "താന്തത", "പരവശത"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "പത്രാധിപർ എന്ന പദം താഴെക്കൊടുത്തിരിക്കുന്നതിൽ ഏത് വിഭാഗത്തിൽ പ്പെടുന്നു ?", options: ["ഏകവചനം", "ബഹുവചനം", "പൂജക ബഹുവചനം", "സർവ്വനാമം"], correctOptionIndex: 2 },
  { subjectCode: "regional-language", questionMl: "ഗാഢം എന്ന പദത്തിന്റെ വിപരീതം ഏത് ?", options: ["ശിഥിലം", "അഗാധം", "അവഗാഢം", "സാന്ദ്രം"], correctOptionIndex: 0 },
  { subjectCode: "regional-language", questionMl: "ചിദാകാശം എന്ന പദം പിരിച്ചെഴുതിയാൽ", options: ["ചിത്ത + ആകാശം", "ചിത് + ആകാശം", "ചിദ് + ആകാശം", "ചിന്ത് + ആകാശം"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ജാമാതാവ് എന്നതിന്റെ സ്ത്രീലിംഗ രൂപം ഏത് ?", options: ["സ്വസാവ്", "ഭ്രാതാവ്", "ഹന്താവ്", "സ്നുഷ"], correctOptionIndex: 3 },
  { subjectCode: "regional-language", questionMl: "To smell a rat എന്ന ഇംഗ്ലീഷ് ശൈലിയുടെ ശരിയായ വിവർത്തനം", options: ["മൂഷികമണം", "സംശയാസ്പദം", "കൈപിടിയിലാക്കുക", "പാത്തും പതുങ്ങിയും"], correctOptionIndex: 1 },
  { subjectCode: "regional-language", questionMl: "ഏട്ടിലെ പശു പുല്ലു തിന്നില്ല എന്ന പഴഞ്ചൊല്ലിന് ചേരുന്ന അർത്ഥം", options: ["പുസ്തകജ്ഞാനം പ്രധാനം", "പ്രായോഗിക ജ്ഞാനം അല്ല തത്ത്വമാണ് പ്രധാനം", "അനുഭവമല്ല അറിവാണ് പ്രധാനം", "തത്ത്വമല്ല പ്രായോഗിക ജ്ഞാനമാണ് പ്രധാനം"], correctOptionIndex: 3 },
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
      titleEn: "Kerala PSC Assistant Time Keeper (125/2025-M, 07-Oct-2025) Official Final Key",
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
