import mongoose from "mongoose";
import { env } from "../config/env.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { User } from "../models/User.js";

// Rebuilds/updates Subject-wise & Chapter-wise Official LDC / 10th Mains PYQ MockTests
// directly from all active, verified official_pyq Questions in MongoDB (2021–2026).
// 100% idempotent: re-running updates existing tests instead of duplicating.

const SUBJECT_META = {
  "general-knowledge": {
    labelMl: "പൊതുവിജ്ഞാനം (GK)",
    labelEn: "General Knowledge",
    chunkSize: 50,
    maxSets: 6,
  },
  "current-affairs": {
    labelMl: "ആനുകാലിക വിഷയങ്ങൾ (Current Affairs)",
    labelEn: "Current Affairs",
    chunkSize: 50,
    maxSets: 4,
  },
  "arithmetic-mental-ability": {
    labelMl: "ഗണിതവും മാനസിക ശേഷിയും (Maths & Mental Ability)",
    labelEn: "Arithmetic & Mental Ability",
    chunkSize: 50,
    maxSets: 6,
  },
  "general-english": {
    labelMl: "ജനറൽ ഇംഗ്ലീഷ് (General English)",
    labelEn: "General English",
    chunkSize: 50,
    maxSets: 6,
  },
  "regional-language": {
    labelMl: "മലയാളം (Malayalam)",
    labelEn: "Regional Language (Malayalam)",
    chunkSize: 50,
    maxSets: 6,
  },
};

const CHAPTER_BUCKETS = [
  {
    key: "kerala-history",
    subjectCode: "general-knowledge",
    titleMl: "കേരള ചരിത്രവും നവോത്ഥാനവും",
    titleEn: "Kerala History & Renaissance",
    regex:
      /കേരള.*ചരിത്ര|നവോത്ഥാന|തിരുവിതാംകൂർ|കൊച്ചി|മലബാർ|സാമൂതിരി|മാർത്താണ്ഡവർമ്മ|പഴശ്ശി|വേലുത്തമ്പി|ചട്ടമ്പി|ശ്രീനാരായണ|അയ്യങ്കാളി|വക്കം|സഹോദരൻ|മന്നത്ത്|വൈക്കം|ഗുരുവായൂർ|പുന്നപ്ര|കയ്യൂർ|നിവർത്തന|ചാന്നാർ|മുസിരിസ്|കേരളപിറവി|ലക്ഷ്മീഭായി|പൽപ്പു|പൊയ്കയിൽ|കേളപ്പൻ|എ\.കെ\.ജി|ഇ\.എം\.എസ്|കേസരി|കുമാരഗുരു|സ്വദേശാഭിമാനി|മലയാള രാജ്യം|ചേര|രാജവംശ|കുണ്ടറ|ആറ്റിങ്ങൽ|മാമാങ്കം|അഞ്ചുതെങ്ങ്|പാലിശ്ശേരി|തളിപ്പറമ്പ്|മലബാർ ലഹള|ഖിലാഫത്ത്/i,
  },
  {
    key: "indian-history",
    subjectCode: "general-knowledge",
    titleMl: "ഇന്ത്യൻ ചരിത്രവും സ്വാതന്ത്ര്യസമരവും",
    titleEn: "Indian History & Freedom Struggle",
    regex:
      /സ്വാതന്ത്ര്യ|ഗാന്ധിജി|ഗാന്ധി|നെഹ്റു|സുഭാഷ്|ബോസ്|തിലക്|ഗോഖലെ|ലാജ്പത്|ആസാദ്|ക്വിറ്റ് ഇന്ത്യ|നിസ്സഹകരണ|ഉപ്പുസത്യാഗ്രഹ|സത്യാഗ്രഹ|1857|കോൺഗ്രസ്|ബംഗാൾ വിഭജന|ജാലിയൻവാലാബാഗ്|റൗലറ്റ്|സൈമൺ|മൗണ്ട്ബാറ്റൺ|ക്രിപ്സ്|ക്യാബിനറ്റ് മിഷൻ|ബ്രഹ്മസമാജ|ആര്യസമാജ|സത്യശോധക്|രാജാറാം മോഹൻ|വിവേകാനന്ദ|ദയാനന്ദ|സിന്ധു|മൗര്യ|ഗുപ്ത|മുഗൾ|ഡൽഹി സുൽത്താന|പ്ലാസി|ബക്സർ|സ്വദേശി|ലഖ്നൗ|അഹമ്മദാബാദ്|ചമ്പാരൻ|ദണ്ഡി|ദാമോദർ|ബങ്കിം|ടാഗോർ|ഇന്ത്യൻ ഒപ്പീനിയൻ|യങ്ങ് ഇന്ത്യ|നവജീവൻ|ഹോം റൂൾ/i,
  },
  {
    key: "world-history",
    subjectCode: "general-knowledge",
    titleMl: "ലോക ചരിത്രം",
    titleEn: "World History",
    regex:
      /ബോസ്റ്റൺ|ഫ്രഞ്ച് വിപ്ലവ|റഷ്യൻ വിപ്ലവ|അമേരിക്കൻ|വ്യാവസായിക വിപ്ലവ|ഒന്നാം ലോകമഹായുദ്ധ|രണ്ടാം ലോകമഹായുദ്ധ|ഐക്യരാഷ്ട്ര|യൂണൈറ്റഡ് നേഷൻ|ലീഗ് ഓഫ് നേഷൻ|ചൈനീസ് വിപ്ലവ|നാസി|ഹിറ്റ്ലർ|മുസോളിനി|റൂസോ|വോൾട്ടയർ|മൊണ്ടെസ്ക്യൂ|നെപ്പോളിയൻ|ജപ്പാൻ.*റഷ്യ|പാരീസ് ഉടമ്പടി|ടെന്നീസ് കോർട്ട്|വെർസൈൽ|ബാസ്റ്റിൻ|ചുങ്ക|മാഗ്നകാർട്ട/i,
  },
  {
    key: "geography",
    subjectCode: "general-knowledge",
    titleMl: "ഭൂമിശാസ്ത്രം (കേരളം, ഇന്ത്യ, ലോകം)",
    titleEn: "Geography (Kerala, India & World)",
    regex:
      /നദി|പർവ്വത|കൊടുമുടി|തടാക|കടൽ|സമുദ്ര|ദ്വീപ്|മരുഭൂമി|മണ്ണ്|കാലാവസ്ഥ|മൺസൂൺ|അന്തരീക്ഷ|ട്രോപ്പോ|സ്ട്രാറ്റോ|ഓസോൺ|മീസോ|തെർമോ|കാറ്റ്|ചക്രവാത|സൈക്ലോൺ|ഹരിക്കെയ്ൻ|ടൈഫൂൺ|ഭൂമധ്യരേഖ|അക്ഷാംശ|രേഖാംശ|വനം|ദേശീയോദ്യാന|വന്യജീവി|കടുവ|വെള്ളച്ചാട്ട|തുറമുഖ|റെയിൽവേ|ദേശീയപാത|NH\s*\d+|കായൽ|ചുരം|ഡാം|അണക്കെട്ട്|പീഠഭൂമി|ഗോൾഡൻ ഫൈബർ|നെല്ല്|ഗോതമ്പ്|ചണം|കാപ്പി|തേയില|ബാരോമീറ്റർ|കോണ്ടൂർ|ഭൗമദിനം|ഗൾഫ് സ്ട്രീം|ഹിമാലയ|സഹ്യപർവ്വത|പശ്ചിമഘട്ട|ആനമുടി|ദൊഡ്ഡബെട്ട|പെരിയാർ|കാവേരി|ഗംഗ|സിന്ധു|ബ്രഹ്മപുത്ര|ഗോദാവരി|കൃഷ്ണ|നർമ്മദ|താപി|യമുന|ദാമോദർ|കോസി|ചെനാബ്|ശരാവതി|ഭൂകമ്പ|അഗ്നിപർവ്വത/i,
  },
  {
    key: "economics",
    subjectCode: "general-knowledge",
    titleMl: "സാമ്പത്തികശാസ്ത്രവും പഞ്ചവത്സര പദ്ധതികളും",
    titleEn: "Economics & Five-Year Plans",
    regex:
      /പഞ്ചവത്സര|നിതി ആയോഗ്|NITI|സമ്പദ്|സാമ്പത്തിക|ആസൂത്രണ|മഹലനോബിസ്|ജിഡിപി|GDP|പണപ്പെരുപ്പ|നികുതി|GST|ജിഎസ്ടി|ബജറ്റ്|ധനനയം|പണനയം|റിസർവ് ബാങ്ക്|RBI|നബാർഡ്|NABARD|ലോകബാങ്ക്|IMF|ഗാട്ട്|GATT|WTO|ലോക വ്യാപാര|ഉദാരവത്കരണ|ഉദാരവൽക്കരണ|സ്വകാര്യവത്കരണ|സ്വകാര്യവൽക്കരണ|ആഗോളവത്കരണ|ഹരിത വിപ്ലവ|ധവള വിപ്ലവ|ഭൂപരിഷ്കരണ|ഭൂപരിധി|ചെറുകിട വ്യവസായ|കാർവേ|ഓഹരി|ധനകാര്യ|ബാങ്ക്|ഇറക്കുമതി|കയറ്റുമതി|ചുങ്കം|തൊഴിലില്ലായ്മ|ദാരിദ്ര്യ|പലിശനിരക്ക്|എക്സൈസ്|പുത്തൻ സാമ്പത്തിക/i,
  },
  {
    key: "polity",
    subjectCode: "general-knowledge",
    titleMl: "ഇന്ത്യൻ ഭരണഘടന (Indian Polity)",
    titleEn: "Indian Constitution & Polity",
    regex:
      /ഭരണഘടന|ആർട്ടിക്കിൾ|Article|അനുച്ഛേദം|ഭേദഗതി|മൗലികാവകാശ|മൗലിക കർത്തവ്യ|നിർദ്ദേശക തത്വ|ആമുഖം|Preamble|പാർലമെന്റ്|ലോക്സഭ|ലോകസഭ|രാജ്യസഭ|നിയമസഭ|ദ്വിമണ്ഡല|രാഷ്ട്രപതി|ഉപരാഷ്ട്രപതി|പ്രധാനമന്ത്രി|ഗവർണർ|ഗവർണ്ണർ|മുഖ്യമന്ത്രി|സ്പീക്കർ|സുപ്രീം കോടതി|ഹൈക്കോടതി|റിട്ട്|ഹേബിയസ്|മാൻഡമസ്|കോവാറന്റോ|സെർഷ്യോറ|യൂണിയൻ ലിസ്റ്റ്|സംസ്ഥാന ലിസ്റ്റ്|കൺകറന്റ്|പൗരത്വ|തെരഞ്ഞെടുപ്പ് കമ്മീഷൻ|തിരഞ്ഞെടുപ്പ് കമ്മീഷൻ|അടിയന്തരാവസ്ഥ|പഞ്ചായത്തിരാജ്|പഞ്ചായത്ത്|മുനിസിപ്പ|ബൽവന്ത്|അശോക് മേത്ത|തൂംഗൻ|ഗാഡ്ഗിൽ|സർക്കാരിയ|അംബേദ്കർ|രാജേന്ദ്രപ്രസാദ്|സച്ചിദാനന്ദ|ഡ്രാഫ്റ്റിംഗ്|ലക്ഷ്യ പ്രമേയം|ലക്ഷ്യപ്രമേയം|ഫെഡറൽ|ഉത്ഭവധികാരം|വിവേചന അധികാരം|ധനബില്ല്|പട്ടികജാതി|പിന്നോക്ക/i,
  },
  {
    key: "kerala-governance",
    subjectCode: "general-knowledge",
    titleMl: "കേരള ഭരണവും ക്ഷേമപദ്ധതികളും",
    titleEn: "Kerala Governance & Welfare Schemes",
    regex:
      /കുടുംബശ്രീ|ആർദ്രം|ലൈഫ് മിഷൻ|ഹരിത കേരള|വിദ്യാകിരണം|വിദ്യാസമുന്നതി|സ്നേഹപൂർവ്വം|സ്നേഹസ്പർശം|വയോശ്രീ|ആശ്വാസം|ചങ്ങാതി|യോദ്ധാവ്|വിമുക്തി|ശൈലി|SHAILI|ആശാ|MGNREGS|തൊഴിലുറപ്പ്|ട്രൈബൽ പ്ലസ്|തണ്ണീർത്തട|നെൽവയൽ|സെക്രട്ടറിയേറ്റ്|ജില്ലാ കളക്ടർ|ഗ്രാമസഭ|കേരള സംസ്ഥാന ആസൂത്രണ|ക്ഷേമ|പെൻഷൻ|സ്കോളർഷിപ്പ്|റേഷൻ|പി\.ഡി\.എസ്|ഭക്ഷ്യസുരക്ഷ|കേരളാ പോലീസ്|വയോജന കമ്മീഷൻ/i,
  },
  {
    key: "rti-nhrc",
    subjectCode: "general-knowledge",
    titleMl: "വിവരാവകാശ നിയമവും മനുഷ്യാവകാശങ്ങളും (RTI & NHRC)",
    titleEn: "RTI Act & Human Rights",
    regex:
      /വിവരാവകാശ|RTI|മനുഷ്യാവകാശ|NHRC|SHRC|UDHR|രംഗനാഥ മിശ്ര|48 മണിക്കൂർ|2005|സെക്ഷൻ\s*8|വകുപ്പ്\s*8|വകുപ്പ്\s*9|CRC|ഹ്യൂമൻ റൈറ്റ്|പകർപ്പവകാശ|പബ്ലിക് ഇൻഫർമേഷൻ|കേന്ദ്ര വിവരാവകാശ|വിവരാവകാശ കമ്മീഷണർ/i,
  },
  {
    key: "biology",
    subjectCode: "general-knowledge",
    titleMl: "ജീവശാസ്ത്രവും പൊതുജനാരോഗ്യവും",
    titleEn: "Biology & Public Health",
    regex:
      /വിറ്റാമിൻ|വൈറ്റമിൻ|ജീവകം|അവയവ|മസ്തിഷ്ക|തലച്ചോർ|സെറിബ|മെഡുല്ല|ഹൃദയ|വൃക്ക|കരൾ|ശ്വാസകോശ|രക്ത|അസ്ഥി|വാരിയെല്ല|പേശി|ഹോർമോൺ|ഇൻസുലിൻ|പാൻക്രിയാസ്|തൈറോയ്ഡ്|കോശം|DNA|ഡി\.എൻ\.എ|ബാക്ടീരിയ|വൈറസ്|HIV|എച്ച്\.ഐ\.വി|എയ്ഡ്സ്|AIDS|ക്ഷയരോഗ|TB|DOTS|ഡോട്സ്|ഹെപ്പറ്റൈറ്റിസ്|മലേറിയ|ഡെങ്കി|പോളിയോ|ചിക്കൻപോക്സ്|പ്രമേഹം|രക്തസമ്മർദ്ദം|ജീവിതശൈലി രോഗ|കാൻസർ|പ്രതിരോധ|ഇമ്മ്യൂണിറ്റി|വാക്സിൻ|പ്രകാശസംശ്ലേഷണ|വിഘടന|സൂക്ഷ്മാണു|പരിസ്ഥിതി|ആവാസവ്യവസ്ഥ|ഭക്ഷ്യശൃംഖല|പേയ്സ്മേക്കർ|SA Node|സിറോഫ്താൽമിയ|ബെറിബെറി|സ്കർവി|പെല്ലഗ്ര|ഗ്ലോക്കോമ|വർണ്ണാന്ധത|ഹോമോനലേഡി/i,
  },
  {
    key: "physics",
    subjectCode: "general-knowledge",
    titleMl: "ഭൗതികശാസ്ത്രം (Physics)",
    titleEn: "Physics",
    regex:
      /ബലം|വേഗത|ത്വരണം|ഗുരുത്വാകർഷണ|പ്രകാശ|ദർപ്പണ|ലെൻസ്|ഫോക്കസ്|ആവൃത്തി|തരംഗ|ശബ്ദ|വൈദ്യുത|വോൾട്ട്|ആമ്പിയർ|ഓം|റെസിസ്റ്റൻ|ഊർജ്ജം|ഗതികോർജ്ജം|സ്ഥിതികോർജ്ജം|മർദ്ദം|പ്രതലബലം|കൊഹിഷൻ|കേശിക|സാന്ദ്രത|താപ|ന്യൂട്ടൺ|പാസ്കൽ|ജൂൾ|വാട്ട്|ഹെർട്സ്|ഫോട്ടോ ഇലക്ട്രിക്|പ്രൊജക്ടൈൽ|X കിരണ|മൈക്രോവേവ്|പിണ്ഡം|ഭാരം|m\/s|പ്രവർത്തനവും പ്രതിപ്രവർത്തനവും|ചലനനിയമ|സെക്കൻഡ്|പ്രതിഫലന|അപവർത്തന|ഭൗതിക/i,
  },
  {
    key: "chemistry",
    subjectCode: "general-knowledge",
    titleMl: "രസതന്ത്രം (Chemistry)",
    titleEn: "Chemistry",
    regex:
      /ആറ്റം|തന്മാത്ര|മൂലക|സംയുക്ത|ഐസോടോപ്|അലോട്രോപ്|പ്രോട്ടോൺ|ന്യൂട്രോൺ|ഇലക്ട്രോൺ|അറ്റോമിക|ഹൈഡ്രജൻ|പ്രോട്ടിയം|ഡ്യൂട്ടീരിയം|ട്രിഷ്യം|ഓക്സിജൻ|നൈട്രജൻ|കാർബൺ|സോഡിയം|പൊട്ടാസ്യം|കാൽസ്യം|അലുമിനിയം|ആസിഡ്|ബേസ്|ക്ഷാരം|ലവണം|pH|ബോയിൽ|ചാൾസ്|അവഗാഡ്രോ|വാതക നിയമ|ആവർത്തനപ്പട്ടിക|രാസപ്രവർത്തന|താപമോചക|താപശോഷക|ഓക്സീകരണ|ഓക്സൈഡ്|ആംഫോടെറിക്|NH₃|NH₄|MgO|Na₂O|NaCl|Al₂O₃|ZnO|CH₃|kJ\/mol|ലോഹ|രസതന്ത്ര|ഡൈ എഥിലീൻ|എഥനോൾ|പോളിമർ|രസ/i,
  },
  {
    key: "art-literature-culture",
    subjectCode: "general-knowledge",
    titleMl: "കല, സാഹിത്യം, സംസ്കാരം",
    titleEn: "Art, Literature & Culture",
    regex:
      /കാവ്യം|നോവൽ|കവിത|വരികൾ|കവി|എഴുത്തച്ഛൻ|കുമാരനാശാൻ|വള്ളത്തോൾ|ഉള്ളൂർ|പൂന്താനം|ചങ്ങമ്പുഴ|വൈലോപ്പിള്ളി|വയലാർ|ഒ\.എൻ\.വി|പി\. കുഞ്ഞിരാമൻ|ബഷീർ|തകഴി|എം\.ടി|ഒ\.വി\. വിജയൻ|മാധവിക്കുട്ടി|എസ്\.കെ\. പൊറ്റെക്കാട്|ആട്ടക്കഥ|കഥകളി|ഇരയിമ്മൻ|ഉണ്ണായിവാര്യർ|കോട്ടയത്തുതമ്പുരാൻ|അശ്വതി തിരുനാൾ|തുള്ളൽ|കുഞ്ചൻ|നാടക|കാവാലം|തോപ്പിൽ|വി\.ടി\. ഭട്ടതിരിപ്പാട്|കൂടിയാട്ടം|മോഹിനിയാട്ടം|തെയ്യം|തിറയാട്ടം|പടയണി|കളമെഴുത്ത്|മുടിയേറ്റ്|ചാക്യാർ|ഓട്ടൻതുള്ളൽ|വടക്കൻ പാട്ട്|തെക്കൻ പാട്ട്|നാടൻപാട്ട്|ഫോക്‌ലോർ|സാഹിത്യ അക്കാദമി|കലാമണ്ഡലം|അക്ഷര|ജ്ഞാനപീഠ|സംഗീത|ചിത്രകല|രാജാ രവിവർമ്മ|അനുഷ്ഠാന/i,
  },
  {
    key: "computer-science-tech",
    subjectCode: "general-knowledge",
    titleMl: "കമ്പ്യൂട്ടർ & ബഹിരാകാശ സാങ്കേതികവിദ്യ",
    titleEn: "Computer, IT & Space Tech",
    regex:
      /കമ്പ്യൂട്ടർ|സോഫ്റ്റ്‌വെയർ|ഹാർഡ്‌വെയർ|ഇന്റർനെറ്റ്|ബ്രോഡ്ബാൻഡ്|സൈബർ|വൈറസ്|CPU|RAM|ROM|HTML|HTTP|URL|ISRO|ഐ\.എസ്\.ആർ\.ഒ|ഐഎസ്ആർഒ|നാസ|NASA|ഉപഗ്രഹ|ചന്ദ്രയാൻ|ആദിത്യ|ഗഗൻയാൻ|മംഗൾയാൻ|PSLV|GSLV|LVM3|റോക്കറ്റ്|ബഹിരാകാശ|ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ്|AI|നിസാർ|ബ്ലൂ ബേർഡ്/i,
  },
  {
    key: "ca-sports-awards",
    subjectCode: "current-affairs",
    titleMl: "കായികം, അവാർഡുകൾ & ആനുകാലികം",
    titleEn: "Sports, Awards & Current Affairs",
    regex: /.+/,
  },
  {
    key: "mental-ability",
    subjectCode: "arithmetic-mental-ability",
    titleMl: "മാനസിക ശേഷിയും യുക്തിചിന്തയും (Mental Ability)",
    titleEn: "Mental Ability & Reasoning",
    regex:
      /ശ്രേണി|അടുത്ത സംഖ്യ|അടുത്ത പദം|ഒറ്റയാൻ|വേറിട്ടത്|കോഡ്|ക്ലോക്ക്|വാച്ച്|മണിക്കൂർ സൂചി|മിനിറ്റ് സൂചി|കോൺ|കോണളവ്|ദിശ|വടക്ക്|തെക്ക്|കിഴക്ക്|പടിഞ്ഞാറ്|കലണ്ടർ|ദിവസം|തിങ്കളാഴ്ച|ചൊവ്വാഴ്ച|ബുധനാഴ്ച|വ്യാഴാഴ്ച|വെള്ളിയാഴ്ച|ശനിയാഴ്ച|ഞായറാഴ്ച|ബന്ധം|സഹോദര|സഹോദരി|അച്ഛൻ|അമ്മ|അനുപാതത്തിൽ നിന്ന്|\?|\:\:/i,
  },
  {
    key: "quantitative-maths",
    subjectCode: "arithmetic-mental-ability",
    titleMl: "ലഘുഗണിതം (Quantitative Arithmetic)",
    titleEn: "Quantitative Arithmetic",
    regex: /.+/,
  },
  {
    key: "english-vocabulary",
    subjectCode: "general-english",
    titleMl: "English Vocabulary, Idioms & Spelling",
    titleEn: "English Vocabulary, Idioms & Spelling",
    regex:
      /synonym|antonym|idiom|spelling|spelt|correctly spelt|one word|meaning of|opposite|phrasal|a person who|one who/i,
  },
  {
    key: "english-grammar",
    subjectCode: "general-english",
    titleMl: "English Grammar (Tenses, Tags, Speech & Usage)",
    titleEn: "English Grammar",
    regex: /.+/,
  },
  {
    key: "malayalam-vocab",
    subjectCode: "regional-language",
    titleMl: "മലയാളം പര്യായം, വിപരീതം, ശൈലി & വിവർത്തനം",
    titleEn: "Malayalam Vocabulary, Idioms & Translation",
    regex:
      /പര്യായ|വിപരീത|ശൈലി|ഒറ്റപ്പദം|പരിഭാഷ|തുല്യമായ|പദമേത്.*അർത്ഥ|അർത്ഥം/i,
  },
  {
    key: "malayalam-grammar",
    subjectCode: "regional-language",
    titleMl: "മലയാളം വ്യാകരണം, പദശുദ്ധി & സന്ധി",
    titleEn: "Malayalam Grammar, Spelling & Sandhi",
    regex: /.+/,
  },
];

const chunkArray = (arr, size) => {
  const out = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
};

const upsertMockTest = async ({
  titleMl,
  titleEn,
  testType,
  subjectId,
  questionIds,
  durationMinutes,
  createdBy,
}) => {
  const existing = await MockTest.findOne({ titleMl });
  if (existing) {
    existing.titleEn = titleEn;
    existing.testType = testType;
    existing.subjectId = subjectId;
    existing.questionIds = questionIds;
    existing.durationMinutes = durationMinutes;
    existing.marksPerQuestion = 1;
    existing.negativeMark = 0.33;
    existing.isPublished = true;
    await existing.save();
    return "updated";
  }

  await MockTest.create({
    titleMl,
    titleEn,
    testType,
    subjectId,
    chapterId: null,
    questionIds,
    durationMinutes,
    marksPerQuestion: 1,
    negativeMark: 0.33,
    isPublished: true,
    createdBy,
  });
  return "created";
};

const run = async () => {
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB");

  const subjects = await Subject.find({ isActive: true }).lean();
  const subjectByCode = new Map(subjects.map((s) => [s.code, s]));
  const subjectCodeById = new Map(subjects.map((s) => [s._id.toString(), s.code]));
  const admin = await User.findOne({ role: "admin" }).lean();
  const createdBy = admin?._id || null;

  // Prefer newest official PYQs first (2026 -> 2021)
  const questions = await Question.find({
    isActive: true,
    isVerified: true,
    category: "official_pyq",
  })
    .select("_id subjectId questionMl examYear examName")
    .sort({ examYear: -1, createdAt: -1 })
    .lean();

  console.log(`Loaded ${questions.length} active verified Official PYQs.`);

  let created = 0;
  let updated = 0;

  // 1) Subject-wise Official LDC / 10th Mains PYQ Sets
  const bySubject = new Map();
  for (const q of questions) {
    const code = subjectCodeById.get(q.subjectId?.toString());
    if (!code || !SUBJECT_META[code]) continue;
    if (!bySubject.has(code)) bySubject.set(code, []);
    bySubject.get(code).push(q);
  }

  for (const [code, meta] of Object.entries(SUBJECT_META)) {
    const subjectDoc = subjectByCode.get(code);
    const list = bySubject.get(code) || [];
    if (!subjectDoc || list.length === 0) continue;

    const chunks = chunkArray(list, meta.chunkSize).slice(0, meta.maxSets);
    for (let i = 0; i < chunks.length; i += 1) {
      const chunk = chunks[i];
      if (chunk.length < 15) continue;
      const setNum = i + 1;
      const years = chunk.map((x) => x.examYear).filter(Boolean);
      const minYr = years.length ? Math.min(...years) : 2021;
      const maxYr = years.length ? Math.max(...years) : 2026;
      const yrLabel = minYr === maxYr ? `${maxYr}` : `${minYr}–${maxYr}`;
      const duration = Math.max(15, Math.round(chunk.length * 0.75));

      const status = await upsertMockTest({
        titleMl: `${meta.labelMl} — Official LDC PYQ Set ${setNum} (${yrLabel})`,
        titleEn: `${meta.labelEn} — Official PYQ Set ${setNum} (${chunk.length} Qs)`,
        testType: "subject",
        subjectId: subjectDoc._id,
        questionIds: chunk.map((x) => x._id),
        durationMinutes: duration,
        createdBy,
      });
      if (status === "created") created += 1;
      else updated += 1;
      console.log(
        `[SUBJECT] ${code} Set ${setNum} (${yrLabel}): ${chunk.length} Qs (${duration}m) [${status}]`
      );
    }
  }

  // 2) Chapter-wise / Topic-wise Official LDC PYQ Sets (keyword-classified)
  const bucketMap = new Map(CHAPTER_BUCKETS.map((b) => [b.key, []]));
  for (const q of questions) {
    const code = subjectCodeById.get(q.subjectId?.toString());
    if (!code) continue;
    const candidates = CHAPTER_BUCKETS.filter((b) => b.subjectCode === code);
    for (const bucket of candidates) {
      if (bucket.regex.test(q.questionMl || "")) {
        bucketMap.get(bucket.key).push(q);
        break;
      }
    }
  }

  for (const bucket of CHAPTER_BUCKETS) {
    const subjectDoc = subjectByCode.get(bucket.subjectCode);
    const list = bucketMap.get(bucket.key) || [];
    if (!subjectDoc || list.length < 10) continue;

    // Take up to 2 sets × 40 Qs per topic bucket (keeps Chapter-wise crisp & fast!)
    const chunks = chunkArray(list, 40).slice(0, 2);
    for (let i = 0; i < chunks.length; i += 1) {
      const chunk = chunks[i];
      if (chunk.length < 10) continue;
      const setLabel = chunks.length > 1 ? ` — Part ${i + 1}` : "";
      const duration = Math.max(10, Math.round(chunk.length * 0.75));

      const status = await upsertMockTest({
        titleMl: `${bucket.titleMl}${setLabel} — LDC Official PYQs (${chunk.length} Qs)`,
        titleEn: `${bucket.titleEn}${setLabel} (${chunk.length} Official PYQs)`,
        testType: "chapter",
        subjectId: subjectDoc._id,
        questionIds: chunk.map((x) => x._id),
        durationMinutes: duration,
        createdBy,
      });
      if (status === "created") created += 1;
      else updated += 1;
      console.log(
        `[CHAPTER] ${bucket.key}${setLabel}: ${chunk.length} Qs (${duration}m) [${status}]`
      );
    }
  }

  const totalPublished = await MockTest.countDocuments({ isPublished: true });
  const totalSubject = await MockTest.countDocuments({
    isPublished: true,
    testType: "subject",
  });
  const totalChapter = await MockTest.countDocuments({
    isPublished: true,
    testType: "chapter",
  });
  const totalFull = await MockTest.countDocuments({
    isPublished: true,
    testType: "full_mock",
  });

  console.log(
    `\nDone! Created: ${created}, Updated: ${updated}\nPublished Totals => All: ${totalPublished} | Full: ${totalFull} | Subject: ${totalSubject} | Chapter: ${totalChapter}`
  );
  await mongoose.disconnect();
};

run().catch(async (err) => {
  console.error("Failed:", err);
  await mongoose.disconnect();
  process.exit(1);
});
