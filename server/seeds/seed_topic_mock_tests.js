import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

// Syllabus-wise Mock Test definitions mapped cleanly from our 195 verified official PYQs
// (094/2024-M LDC TVM Final Key + 40/2025/OL Provisional Key).
// Using unique question substrings guarantees exact, deterministic, zero-hallucination mapping.
const TOPIC_TESTS = [
  {
    titleMl: "ചരിത്രവും കേരള നവോത്ഥാനവും (History) — Official PYQs",
    titleEn: "History & Kerala Renaissance",
    subjectCode: "general-knowledge",
    durationMinutes: 20,
    matchers: [
      "ശരിയായ കാലഗണനാക്രമം",
      "പ്രവർത്തിക്കുക അല്ലെങ്കിൽ മരിക്കുക",
      "നോർത്ത് അറ്റ്ലാന്റിക് ട്രീറ്റി",
      "റോബസ്പിയർ",
      "ഖാൻ അബ്ദുൾ ഗഫാർ",
      "സംസ്ഥാന പുനഃസംഘടനാ കമ്മീഷൻ",
      "അപ്പുക്കിളി",
      "കീലേരി കുഞ്ഞിക്കണ്ണൻ",
      "തിക്കോടിയൻ",
      "പാലിലെ വെണ്ണപോൽ",
      "ജ്ഞാനപീഠം പുരസ്കാരം നേടിയ",
      "മാർ കുര്യാക്കോസ് ഏലിയാസ് ചാവറ",
      "ഇലക്ട്രിസിറ്റി സമരത്തിനു",
      "ഗംഗാ തീരത്തുനിന്നും",
      "ഖുദഖിദ്മത്ഗാർ",
      "മെസപ്പൊട്ടോമിയൻ ജനത",
      "രൂപാർ",
      "തെറ്റായ ജോഡി കണ്ടെത്തുക",
      "കമ്പളത്ത് ഗോവിന്ദൻ നായർ",
      "കുണ്ടറ വിളംബരം",
      "ചരിത്ര സംഭവങ്ങൾ കാലഗണനാ ക്രമത്തിൽ",
      "ആദ്യമായി സമൂഹ ശാസ്ത്ര പഠന വകുപ്പ്",
      "വി.പി. മേനോൻ",
      "ട്രാൻസ്ഫർ ഓഫ് പവർ",
      "NATO-യുടെ ആസ്ഥാനം",
      "സമത്വസമാജം",
      "മൗണ്ട് ബാറ്റൺ",
      "ഫ്രഞ്ച് വിപ്ലവവുമായി",
      "കൂത്തിന് ഉപയോഗിക്കുന്ന പ്രധാന വാദ്യമേത്",
      "ഭൂതരായർ",
      "വെട്ടത്തു സമ്പ്രദായം",
      "മേഘരൂപൻ",
      "സന്തോഷ് ട്രോഫി ഫുട്ബോൾ",
      "വിദ്യാപോഷിണി സഭ",
      "നിയമലംഘന പ്രസ്ഥാനം",
      "ആദ്യത്തെ സ്ത്രീ സർവ്വകലാശാല",
      "സ്വരാജ് പാർട്ടി",
      "ജയിംസ് രണ്ടാമൻ",
      "ഐക്യരാഷ്ട്രസഭയുടെ ലക്ഷ്യമല്ലാത്തത്",
      "കവിതകളും കവികളും",
      "ഇരയിമ്മൻതമ്പിയുടെ",
      "കഥാപാത്രങ്ങളും കൃതികളും",
      "മുസിരിസ് പൈതൃകപദ്ധതിയുമായി",
      "ധ്യാൻ ചന്ദ് പുരസ്കാരവുമായി",
    ],
  },
  {
    titleMl: "ഭൂമിശാസ്ത്രം (Geography) — Official PYQs",
    titleEn: "Geography",
    subjectCode: "general-knowledge",
    durationMinutes: 10,
    matchers: [
      "ഏറ്റവും താഴത്തെ പാളി സ്ട്രാറ്റോസ്ഫിയർ",
      "അഗുൾഹാസ്",
      "ഇന്ത്യൻ മഹാസമുദ്രത്തിലെ സമുദ്രജലപ്രവാഹമേത്",
      "ഇന്ത്യൻ സ്റ്റാൻഡേർഡ് സമയം",
      "ഉഷ്ണമേഖലാ ചുഴലിക്കാറ്റുകൾ",
      "കൊല്ലം മുതൽ കോട്ടപ്പുറം",
      "കാലാവസ്ഥാ വകുപ്പിന്റെ മഴ മുന്നറിയിപ്പിനെ",
      "പശ്ചിമഘട്ട പർവ്വത നിരകളെ",
      "അവശിഷ്ട പർവ്വതത്തിന് ഉദാഹരണമാണ്",
      "പൂർവ്വഘട്ടത്തെ മുറിച്ചൊഴുകുന്ന",
      "പെനിൻസുലർ ഇന്ത്യയിലെ ഏറ്റവും നീളം",
      "പ്രൈം മെറിഡിയൻ",
      "ഉത്തരായനരേഖ കടന്നുപോകാത്ത",
      "എൽ നിനോ",
      "വേനൽക്കാലത്ത് വടക്കൻ സമതലങ്ങളിൽ",
      "ആദ്യത്തെ റോഡ് ടണൽ",
      "ഭൂമിയുടെ ശ്വാസകോശം",
      "സിലിക്കേറ്റ് ധാതുക്കൾ",
      "പരുത്തികൃഷിക്ക്",
      "ഡെക്കാൻ ട്രാപ്പ്",
      "ഓസോൺ പാളി",
      "ഇൽമനൈറ്റ്",
      "ടൈറ്റാനിയം ഡയോക്സൈഡ്",
      "ഉരുളക്കിഴങ്ങ് പോലുള്ള",
      "ഇക്കോളജിക്കൽ ഹോട്ട് സ്പോട്ടുകൾ",
    ],
  },
  {
    titleMl: "സാമ്പത്തികശാസ്ത്രവും പദ്ധതികളും (Economics) — Official PYQs",
    titleEn: "Economics & Welfare Schemes",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "ഹരിതവിപ്ലവത്തിന്റെ ഭാഗമല്ലാത്ത",
      "ഗോതമ്പ്, നെല്ല്, ചോളം",
      "റിസർവ് ബാങ്ക് ഓഫ് ഇന്ത്യയുമായി",
      "ഇന്ത്യൻ സമ്പദ്ഘടനയെ സ്വാധീനിച്ച",
      "സാമ്പത്തിക വളർച്ച കൈവരിക്കുക",
      "നീതി ആയോഗിന്റെ ചില സംരംഭങ്ങളും",
      "പുത്തൻ സാമ്പത്തിക നയവുമായി",
      "സ്നേഹ സാന്ത്വനം",
      "വാത്സല്യ നിധി",
      "വിദ്യാജ്യോതി",
      "പ്രമേഹം ബാധിച്ച കുട്ടികൾക്ക്",
      "പെൺകുട്ടികളുടെ വിദ്യാഭ്യാസവും",
      "ബാലൻസ് ഓഫ് പേയ്മെന്റ്",
      "ഹരിതവിപ്ലവത്തിന്റെ നേട്ടങ്ങളെപ്പറ്റിയുള്ള",
      "പുറംകരാർ നൽകൽ",
      "ഇന്ത്യൻ കാർഷികരംഗത്തെക്കുറിച്ചുള്ള",
      "'SWAYAM' പദ്ധതിയുടെ",
      "MUDRA പദ്ധതി",
      "ഒന്നാം പഞ്ചവത്സര പദ്ധതി ആരംഭിച്ച",
      "നീതി ആയോഗ് സ്ഥാപിതമായ",
      "പഞ്ചവത്സര പദ്ധതികളുടെ ലക്ഷ്യങ്ങൾ",
      "ഡിജിറ്റൽ സാക്ഷരതയും",
      "ഹരിതവിപ്ലവത്തിന്റെ ശില്പി",
      "തൊഴിലുറപ്പ് പദ്ധതി",
      "മഹിള സമ്മാൻ",
      "ജീവാനന്ദം പദ്ധതി",
      "ആരോഗ്യകിരണം പദ്ധതി",
    ],
  },
  {
    titleMl: "ഭരണഘടനയും നിയമങ്ങളും (Constitution & Acts) — Official PYQs",
    titleEn: "Constitution, Polity & Acts",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "ഡ്രാഫ്റ്റിംഗ് കമ്മിറ്റിയെ",
      "സാർവ്വത്രിക വോട്ടവകാശം",
      "രാജ്യസഭയുടെ പ്രത്യേക അധികാരങ്ങളെ",
      "പോക്സോ നിയമവുമായി",
      "വിവരാവകാശ നിയമം, 2005",
      "ഉപഭോക്തൃ സംരക്ഷണ നിയമം 2019",
      "പട്ടിക വർഗ്ഗക്കാർക്കായുള്ള ദേശീയ കമ്മീഷന്റെ",
      "ഗാർഹിക അതിക്രമത്തിന്റെ",
      "POCSO Act",
      "ഭരണഘടനാ നിർമ്മാണ സമിതി",
      "സ്ത്രീ സംരക്ഷണ നിയമങ്ങൾ",
      "വികലാംഗ ആക്ട്",
      "ദേശീയ ലീഗൽ സർവ്വീസ് അതോറിറ്റി",
      "ഭരണഘടനാ നിർമ്മാണസഭയുമായി",
      "അമേരിക്കൻ ഭരണഘടനയിൽ നിന്നും",
      "ബ്രിട്ടീഷ് ഭരണഘടനയിൽ നിന്നും",
      "ഭരണഘടനയിലെ 19-ാം വകുപ്പ്",
      "കേവലഭൂരിപക്ഷ സമ്പ്രദായവുമായി",
      "തിരഞ്ഞെടുപ്പ് കമ്മീഷനുമായി",
      "ഉപരാഷ്ട്രപതിയുമായി",
      "73-ാം ഭേദഗതിയുമായി",
      "മുഖ്യമന്ത്രിയെ നിയമിക്കുന്നത്",
      "കേന്ദ്രമന്ത്രിസഭയുടെ ഉപദേശ പ്രകാരം",
      "ഉപഭോക്തൃ സംരക്ഷണ നിയമം, 2019",
      "ദേശീയ വനിതാ കമ്മീഷന്റെ പ്രവർത്തനങ്ങൾ",
      "2005-ലെ വിവരാവകാശ നിയമത്തിന്റെ",
      "കുട്ടികളുടെ ലൈംഗിക കുറ്റകൃത്യങ്ങളിൽ",
      "പോക്സോ നിയമപ്രകാരം കുട്ടി",
      "ഭരണഘടനയുടെ 42-ാം ഭേദഗതിയുമായി",
      "ഭരണഘടനാ നിർമ്മാണസഭ'യിൽ",
      "ഇന്ത്യൻ ഫെഡറലിസം",
      "ഉപരാഷ്ട്രപതി (Vice President)-യുടെ",
      "സംസ്ഥാന ലിസ്റ്റിൽ",
      "അമേരിക്കൻ പ്രസിഡന്റിനെ",
      "ദുരന്ത നിവാരണ അതോറിറ്റിയുടെ",
      "കൊച്ചി കുടിയായ്മ",
      "മാതാപിതാക്കളുടെയും മുതിർന്ന പൗരന്മാരുടെയും",
      "കേരള സംസ്ഥാന സർവീസിലെ",
      "പോക്സോ നിയമം നിലവിൽ വന്നത്",
      "ഉപഭോക്തൃ തർക്ക പരിഹാര",
      "ഗാർഹിക പീഡനങ്ങളിൽ നിന്നുള്ള",
      "NHRC ചെയർപേഴ്സൺ",
      "ദേശീയ വനിതാ കമ്മീഷൻ അതിന്റെ വാർഷിക",
    ],
  },
  {
    titleMl: "ഭൗതികശാസ്ത്രം (Physics) — Official PYQs",
    titleEn: "Physics",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "0.2 kg മാസ്സുള്ള ഒരു ബ്ലോക്കിന്റെ",
      "നക്ഷത്രങ്ങൾ മിന്നിത്തിളങ്ങുന്നതിന്",
      "32°F താപനിലക്ക്",
      "കലോറികമൂല്യത്തിന്റെ അടിസ്ഥാനത്തിൽ",
      "ലെൻസിന്റെ പവർ -2D",
      "ഫേസ് കറണ്ടും ന്യൂട്രൽ കറണ്ടും",
      "വായുവിൽ 50 kgwt",
      "നിശ്ചലാവസ്ഥയിൽ നിന്നും പുറപ്പെടുന്ന",
      "ഇരട്ടി മാസ്സുള്ള ഒരു ലോറിയും",
      "നീളത്തിന്റെ യൂണിറ്റുകളെ",
      "2024 ഭൗതിക ശാസ്ത്രത്തിനുള്ള നൊബേൽ",
      "ഗുരുത്വാകർഷണം മൂലമുള്ള ത്വരണം",
      "പകുതി ദൂരം (h/2)",
      "ശബ്ദതരംഗങ്ങളുടെ പ്രവേഗത്തിന്റെ",
      "സ്ഥാനം കൊണ്ട് ലഭ്യമാകുന്ന",
      "ഗോളീയ ദർപ്പണത്തിന്റെ",
      "ഹൈഡ്രോളിക് ജാക്കിന്റെ",
    ],
  },
  {
    titleMl: "രസതന്ത്രം (Chemistry) — Official PYQs",
    titleEn: "Chemistry",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "രാജദ്രാവകം (അക്വാറീജിയ)",
      "യഥാർത്ഥ ലായനി ഏത്",
      "സിങ്ക് ബ്ലെൻഡ്",
      "2023 രസതന്ത്രത്തിനുള്ള നോബൽ",
      "ന്യൂക്ലിയോണുകളുടെ ആകെ എണ്ണമാണ്",
      "¹⁴₆C ലെ പ്രോട്ടോണുകൾ",
      "അലുമിനിയത്തിന്റെ മുഖ്യ അയിര്",
      "എഥനോയിക് ആസിഡ്",
      "ഓക്സിജൻ ഗ്യാസ് കണ്ടുപിടിച്ചത്",
      "ഹൈഡ്രജൻ ഇലക്ട്രോഡിന്റെ",
      "ദ്വിബന്ധനം ഉള്ള കാർബണിക",
      "വാതകത്തിന്റെ ഭാഗിക മർദ്ദത്തിന്",
      "രാസപ്രവർത്തനത്തിന്റെ നിരക്കിനെ",
      "സ്പോഞ്ചി അയൺ",
      "കലാമിൻ എന്നത് ഏത്",
      "ന്യൂട്രോൺ ഇല്ലാത്ത മൂലകമാണ്",
      "ദ്രവ്യത്തിന്റെ അഞ്ചാമത്തെ അവസ്ഥ",
      "ഗൺമെറ്റലിലടങ്ങിയ",
      "ഫ്രീസിങ് മിശ്രിതം",
      "ഇലക്ട്രിക് കാറുകളിൽ ഉപയോഗിക്കുന്ന ബാറ്ററികളിൽ",
    ],
  },
  {
    titleMl: "ജീവശാസ്ത്രവും ആരോഗ്യവും (Biology) — Official PYQs",
    titleEn: "Biology & Health",
    subjectCode: "general-knowledge",
    durationMinutes: 15,
    matchers: [
      "പേശികളെ അസ്ഥിയുമായി",
      "ജൈവവൈവിദ്ധ്യ സംരക്ഷണാർത്ഥം",
      "ദ്രാവകാവസ്ഥയിലുള്ള യോജകകലയ്ക്ക്",
      "അമോണിയയെ വിഷാംശം കുറഞ്ഞ യൂറിയയാക്കി",
      "സൊമാറ്റോട്രോപ്പിന്റെ അമിത",
      "ഉമിനീരിൽ അടങ്ങിയിരിക്കുന്ന ഏത് രാസാഗ്നിയാണ്",
      "കർണ്ണത്തിലെ കോർട്ടിയുടെ",
      "ഹ്യൂമൻ ബ്ലാസ്റ്റോസിസ്റ്റിലെ",
      "തുറന്ന രക്ത പര്യയന വ്യവസ്ഥ",
      "കവിൾ ഭാഗത്ത് കാണപ്പെടുന്ന ഉമിനീർ",
      "ജീനിന്റെ ബഹുമുഖത്വം",
      "ലൈംഗിക പകർച്ച വ്യാധികളുടെ",
      "അസ്റ്റാക്സിൻ എന്ന പ്രോട്ടീൻ",
      "മനുഷ്യദഹന വ്യവസ്ഥയുടെ",
      "കാൽസ്യത്തിന്റെ അഭാവം",
      "ആരോഗ്യകരമായ കൊഴുപ്പായി",
      "ഏറ്റവും വലിയ ധമനി",
      "ഡെങ്കി പനി പരത്തുന്നത്",
      "ലോകാരോഗ്യ സംഘടന (WHO)",
      "പ്രജനനകാലഘട്ടമുള്ള ജീവികളിൽ",
      "ജീവകം C",
      "വർണ്ണാന്ധത",
      "മസ്തിഷ്കത്തിലെ വൈദ്യുത തരംഗങ്ങളെ",
      "ടൈപ്പ് 2 പ്രമേഹത്തിന്",
    ],
  },
  {
    titleMl: "ആനുകാലിക വിഷയങ്ങളും ഐടിയും (Current Affairs & IT) — Official PYQs",
    titleEn: "Current Affairs & IT",
    subjectCode: "current-affairs",
    durationMinutes: 20,
    matchers: [
      "2024-ലെ ലോകപരിസ്ഥിതി ദിനാഘോഷങ്ങൾക്ക്",
      "2024-ലെ ലോക പരിസ്ഥിതി ദിന ആഗോള",
      "യുവജനകാര്യ-കായികവകുപ്പ്",
      "ദ്രൗപതി മുർമുവിനെ",
      "അബ്ദുൽ ഫത്താഹ് അൽ-സിസി",
      "യുവജനകാര്യ കമ്മീഷൻ ചെയർമാൻ",
      "കേരള ഹൈക്കോടതി ചീഫ് ജസ്റ്റിസ്",
      "ദേശീയ ബഹിരാകാശ ദിനമായി",
      "സൂര്യനെയും ബാഹ്യവലയങ്ങളെയും",
      "നോർവേ ചെസ് ചാമ്പ്യൻഷിപ്പിൽ",
      "മൺസൂർ കോക്ക്സ് ബയോബ്ലിറ്റ്സ്",
      "ബൈറ്റ്, കിലോബൈറ്റ്, മെഗാബൈറ്റ്",
      "സോഫ്റ്റ്‌വെയറും അത് ഉണ്ടാക്കിയ കമ്പനിയും",
      "'മെറ്റ' എന്ന കമ്പനിയുമായി",
      "'ഡീപ്ഫേക്ക്' എന്നാൽ",
      "ദേശീയ വനിതാ കമ്മീഷൻ ചെയർമാൻ",
      "മൂന്ന് യുദ്ധക്കപ്പലുകൾ",
      "ISRO-യും സഹകരിച്ചു നടത്തുന്ന",
      "ക്ലാസിക്കൽ പദവിയിലേക്ക് ഉയർത്തപ്പെട്ട",
      "76-മത് റിപ്പബ്ലിക് ദിനാഘോഷ",
      "രണ്ടാമത്തെ ബഹിരാകാശ തുറമുഖം",
      "ISRO NVS-02",
      "ലിവിംഗ് പ്ലാനറ്റ് റിപ്പോർട്ട്",
      "ഇസ്രായേൽ പാസ്പോർട്ടുമായുള്ള",
      "എൻഫോഴ്സ്മെന്റ് ഡയറക്ടറുമായി",
      "ആദിത്യ L₁-ന് ഭൂമിയിൽ",
      "ആദ്യത്തെ ബ്രെയിൻ ഹെൽത്ത്",
      "ചന്ദ്രയാൻ-3 മിഷൻ റോവർ",
      "അണ്ടർ 17 FIFA ലോകകപ്പിന്",
      "ബാലസാഹിത്യ പുരസ്കാരം",
      "ഫിഷിംഗ്",
      "ബാങ്ക്/ഓൺലൈൻ പേയ്മെന്റ് വിവരങ്ങൾ",
      "നെറ്റ്‌വർക്കുകൾക്കിടയിൽ പാക്കറ്റുകൾ",
      "ഒരു നിർദ്ദിഷ്ട പ്രശ്നം പരിഹരിക്കുന്നതിനോ",
      "Daam ഒരു",
      "വെർച്വൽ ഒബ്ജക്റ്റുകൾ ഓവർലേഡ്",
      "ദേശീയ വനിതാ കമ്മീഷൻ 2024",
      "ജിയോ ടാഗിംഗ്",
      "വൈസ് ചെയർപേഴ്സൺ",
      "അന്റോണിയോ ഗുട്ടറസ്",
      "ഉന്നതി മിഷൻ",
      "കോവിഷീൽഡ്",
      "പോളോ പോണി",
      "മണിപ്പൂർ സർക്കാർ",
      "ചന്ദ്രയാൻ 3 ദൗത്യത്തിന്റെ റോവർ",
      "ദ്രവ്യത്തിന്റെ ഏത് അവസ്ഥയാണ് 2023-ൽ",
      "ട്രാൻസ്മിഷൻ മീഡിയ",
      "മായ OS",
      "ഒപ്റ്റിക്കൽ സ്റ്റോറേജ്",
      "ഇ-മെയിലിന്റെ കാര്യത്തിൽ",
    ],
  },
  {
    titleMl: "ലഘുഗണിതവും മാനസികശേഷിയും (Maths & Mental Ability) — Official PYQs",
    titleEn: "Arithmetic & Mental Ability",
    subjectCode: "arithmetic-mental-ability",
    durationMinutes: 30,
    isSubjectAll: true,
  },
  {
    titleMl: "ജനറൽ ഇംഗ്ലീഷ് (General English) — Official PYQs",
    titleEn: "General English",
    subjectCode: "general-english",
    durationMinutes: 20,
    isSubjectAll: true,
  },
  {
    titleMl: "മലയാളം (Regional Language) — Official PYQs",
    titleEn: "Malayalam",
    subjectCode: "regional-language",
    durationMinutes: 20,
    isSubjectAll: true,
  },
];

const run = async () => {
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB:", env.mongoUri);

  const subjects = await Subject.find({}).lean();
  const subjectByCode = new Map(subjects.map((s) => [s.code, s._id]));
  const admin = await User.findOne({ role: "admin" }).lean();
  const createdBy = admin?._id || null;

  const allQuestions = await Question.find({ isActive: true }).lean();
  console.log("Total active questions in DB:", allQuestions.length);

  const coveredIds = new Set();

  for (const def of TOPIC_TESTS) {
    const subjectId = subjectByCode.get(def.subjectCode);
    if (!subjectId) {
      throw new Error(`Subject not found: ${def.subjectCode}`);
    }

    let matched = [];
    if (def.isSubjectAll) {
      matched = allQuestions.filter(
        (q) => q.subjectId.toString() === subjectId.toString()
      );
    } else {
      matched = allQuestions.filter((q) =>
        def.matchers.some(
          (m) =>
            q.questionMl.includes(m) ||
            (q.options || []).some((o) => (o.textMl || "").includes(m))
        )
      );
    }

    const uniqueIds = [];
    const seen = new Set();
    for (const q of matched) {
      const idStr = q._id.toString();
      if (!seen.has(idStr)) {
        seen.add(idStr);
        uniqueIds.push(q._id);
        coveredIds.add(idStr);
      }
    }

    if (uniqueIds.length === 0) {
      console.warn("SKIP (0 matched):", def.titleEn);
      continue;
    }

    let test = await MockTest.findOne({ titleMl: def.titleMl });
    if (!test) {
      test = await MockTest.create({
        titleMl: def.titleMl,
        titleEn: def.titleEn,
        testType: "subject",
        subjectId,
        questionIds: uniqueIds,
        durationMinutes: Math.max(5, def.durationMinutes),
        marksPerQuestion: 1,
        negativeMark: 0.33,
        isPublished: true,
        createdBy,
      });
      console.log(`CREATED | ${def.titleEn.padEnd(32)} | ${uniqueIds.length} Qs`);
    } else {
      test.questionIds = uniqueIds;
      test.titleEn = def.titleEn;
      test.subjectId = subjectId;
      test.durationMinutes = Math.max(5, def.durationMinutes);
      test.isPublished = true;
      await test.save();
      console.log(`UPDATED | ${def.titleEn.padEnd(32)} | ${uniqueIds.length} Qs`);
    }
  }

  console.log(
    `Coverage: ${coveredIds.size} / ${allQuestions.length} questions grouped into syllabus-wise tests.`
  );
  if (coveredIds.size < allQuestions.length) {
    const missing = allQuestions.filter((q) => !coveredIds.has(q._id.toString()));
    console.log("Uncategorized questions:");
    for (const m of missing) {
      console.log(" -", m.questionMl.replace(/\n/g, " ").slice(0, 90));
    }
  }

  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error("Failed:", err);
  await mongoose.disconnect();
  process.exit(1);
});
