import mongoose from "mongoose";
import { PDFParse } from "pdf-parse";
import Parser from "rss-parser";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { MockTest } from "../models/MockTest.js";
import { Question } from "../models/Question.js";
import { Subject } from "../models/Subject.js";
import { ApiError } from "../utils/ApiError.js";
import { getDateKey } from "../utils/dateUtils.js";

const LETTER_TO_INDEX = { A: 0, B: 1, C: 2, D: 3 };

const DEFAULT_RSS_FEEDS = [
  {
    name: "24 News - Malayalam",
    url: "https://www.twentyfournews.com/feed",
    category: "kerala",
  },
  {
    name: "Reporter Live - Malayalam",
    url: "https://www.reporterlive.com/feed",
    category: "kerala",
  },
  {
    name: "Google News - Malayalam (National)",
    url: "https://news.google.com/rss?hl=ml&gl=IN&ceid=IN:ml",
    category: "national",
  },
];

const sanitizeXmlEntities = (xml) =>
  xml.replace(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g, "&amp;");

const stripHtml = (html = "") =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();

/**
 * Strict unambiguous tabloid/crime/suicide/scandal regex safe for auto-purging
 * old RSS entries without touching legitimate historical or exam facts.
 */
export const STRICT_TABLOID_CLEANUP_REGEX =
  /പീഡന|പീഡിപ്പിച്ച|ബലാത്സംഗ|അവിഹിത ബന്ധം|അവിഹിത|ജീവനൊടുക്കി|ജീവനൊടുക്ക|ആത്മഹത്യ|തൂങ്ങിമരിച്ച|മുങ്ങിമരിച്ച|മൃതദേഹം|നടുക്കുന്ന വിവരങ്ങൾ|നടുക്കുന്ന|കൊലപാതകം|കൊലക്കേസ്|അറുത്തെടുത്ത|തല കണ്ടെത്തി|വെടിവെപ്പ്|വെടിയുതിർ|പാമ്പുകടിയേറ്റ്|ഫ്ലാറ്റിൽനിന്നു ചാടി|ഗുണ്ടാ|കഞ്ചാവ്|മയക്കുമരുന്ന്|വ്യാജമദ്യ|ബിഗ് ബോസ്|ചികിത്സാ പിഴവ്|sexual assault|\brape\b|suicide|affair|dead body/i;

/**
 * Removes any previously ingested crime/suicide/tabloid RSS entries from MongoDB
 * and unpublishes auto-ingested English "The Hindu" RSS items (no Malayalam text)
 * so the live Daily CA feed stays clean, exam-focused, and Malayalam-first.
 */
export const cleanupBlockedCurrentAffairs = async () => {
  try {
    const res = await CurrentAffair.deleteMany({
      $or: [
        { titleMl: STRICT_TABLOID_CLEANUP_REGEX },
        { summaryMl: STRICT_TABLOID_CLEANUP_REGEX },
      ],
    });
    if (res.deletedCount > 0) {
      console.log(
        `[CA Cleanup] Removed ${res.deletedCount} non-exam tabloid/crime entry(ies).`
      );
    }

    const englishRssRes = await CurrentAffair.updateMany(
      {
        isPublished: true,
        titleMl: { $not: /[\u0D00-\u0D7F]/ },
        $or: [
          { quizQuestions: { $exists: false } },
          { quizQuestions: { $size: 0 } },
          { sourceName: /The Hindu|Indian Express|PTI|Reuters|NDTV|News18|Onmanorama/i },
        ],
      },
      { $set: { isPublished: false } }
    );
    if (englishRssRes.modifiedCount > 0) {
      console.log(
        `[CA Cleanup] Moved ${englishRssRes.modifiedCount} English-only RSS entry(ies) back to drafts.`
      );
    }

    const cleanSourceRes = await CurrentAffair.updateMany(
      { sourceName: /site:\s*manoramaonline|google\s*വാർത്ത/i },
      { $set: { sourceName: "Malayalam Daily CA" } }
    );
    if (cleanSourceRes.modifiedCount > 0) {
      console.log(
        `[CA Cleanup] Cleaned raw Google News query sourceName on ${cleanSourceRes.modifiedCount} entry(ies).`
      );
    }

    return res.deletedCount + englishRssRes.modifiedCount;
  } catch (err) {
    console.error("[CA Cleanup] Failed:", err.message);
    return 0;
  }
};

/**
 * Strict filter to keep ONLY PSC exam-level Current Affairs.
 * Rejects crime, violence, accidents, gossip, cinema releases, and partisan bickering.
 */
export const isExamRelevantCurrentAffair = (title = "", summary = "") => {
  const text = `${title} ${summary}`.toLowerCase();

  // Hard reject scary / crime / suicide / scandal / tabloid / accident / entertainment-gossip / partisan gossip items
  const blockedPatterns =
    /കൊലപാതകം|കൊല്ലപ്പെട്ട|കൊലക്കേസ്|കൊല|അറുത്തെടുത്ത|തല കണ്ടെത്തി|വെടിവെപ്പ്|വെടിയുതിർ|പീഡന|പീഡിപ്പിച്ച|ബലാത്സംഗ|ആത്മഹത്യ|ജീവനൊടുക്കി|ജീവനൊടുക്ക|തൂങ്ങിമരിച്ച|തൂങ്ങി|മുങ്ങിമരിച്ച|മൃതദേഹം|ജഡം|പാമ്പുകടിയേറ്റ്|നടുക്കുന്ന|അവിഹിത|അവിഹിത ബന്ധം|കാമുക|കാമുകി|ഭാര്യ|ഭർത്താവ്|അറസ്റ്റ്|അറസ്റ്റിലാ|കേസുകൾ രജിസ്റ്റർ|പോലീസ് കേസ്|പൊലീസ് കേസ്|കുറ്റപത്രം|എഫ്ഐആർ|\bfir\b|ജാമ്യം|പോസ്റ്റ്മോർട്ടം|മർദിച്ച|മർദ്ദന|അക്രമം|ഗുണ്ടാ|കഞ്ചാവ്|ലഹരി|മയക്കുമരുന്ന്|മോഷണം|കവർച്ച|തട്ടിക്കൊണ്ടു|വ്യാജമദ്യ|അപകടം|വാഹനാപകട|മരണം|മരിച്ചു|ഹർത്താൽ|ബന്ദ്|ഡിപ്രഷൻ|വിവാഹം കഴിഞ്ഞ്|വിവാദം|ആരോപണം|വിമർശന|ചികിത്സാ പിഴവ്|റിലീസ് തീയതി|സിനിമ റിലീസ്|ട്രെയിലർ|ടീസർ|ബിഗ് ബോസ്|ഗോഡ് ഫാദർ|അക്ഷന്തവ്യമായ|സൂപ്പര്‍ പ്രതിപക്ഷ|പൊടിക്കൊന്ന് അടങ്ങണം|ഇരപിടിയന്മാരായി|വൈറൽ താര|ഫ്ലാറ്റിൽനിന്നു ചാടി|live updates|live blog|abortion|pregnancy|allegations|\bideology\b|\bruined\b|slams\b|\bkharge\b|\brss\b|\bbjp\b|\bcongress\b|murder|killed|shooting|rape|sexual assault|suicide|affair|scandal|shocking|dead body|hanged|drowned|arrested|bail|chargesheet|robbery|drug|gang|accident|fatal|hartal|gossip|box office|trailer|celebrity|biggboss/i;

  if (STRICT_TABLOID_CLEANUP_REGEX.test(text) || blockedPatterns.test(text)) {
    return false;
  }

  // Skip opinion-piece question headlines
  if (title.trim().endsWith("?")) {
    return false;
  }

  // Must match at least one PSC exam-relevant domain keyword
  const examRelevantPatterns =
    /അവാർഡ്|പുരസ്കാര|നൊബേൽ|നോബൽ|ഓസ്കാർ|ഓസ്‌കാർ|അക്കാദമി അവാർഡ്|ഗ്രാമി|ഗോൾഡൻ ഗ്ലോബ്|കാൻസ്|ബാലൺ ഡി ഓർ|പത്മ|ഭാരതരത്ന|ജ്ഞാനപീഠ|സാഹിത്യ അക്കാദമി|ഓടക്കുഴൽ|എഴുത്തച്ഛൻ|വയലാർ|അർജ്ജുന|ഖേൽ രത്ന|ദാദാസാഹിബ്|സംസ്ഥാന ചലച്ചിത്ര|ദേശീയ ചലച്ചിത്ര|ഫിലിം അവാർഡ്|കായിക|ഒളിമ്പിക്|പാരാലിമ്പിക്|ഏഷ്യൻ ഗെയിംസ്|കോമൺവെൽത്ത്|സന്തോഷ് ട്രോഫി|വേൾഡ് കപ്പ്|ലോകകപ്പ്|ഫിഫ|\bfifa\b|യുഎഫ|\buefa\b|കോപ്പ അമേരിക്ക|യൂറോ കപ്പ്|ചാമ്പ്യൻസ് ലീഗ്|ഐസിസി|\bicc\b|ചാമ്പ്യൻസ് ട്രോഫി|ടി20|ഏകദിന|വിംബിൾഡൺ|ഗ്രാൻഡ് സ്ലാം|റോളണ്ട് ഗാരോസ്|ഓസ്ട്രേലിയൻ ഓപ്പൺ|യുഎസ് ഓപ്പൺ|ഫ്രഞ്ച് ഓപ്പൺ|ചാമ്പ്യൻ|മെഡൽ|ചെസ്|ഗ്രാൻഡ്മാസ്റ്റർ|isro|ഐഎസ്ആർഒ|ഐ\.എസ്\.ആർ\.ഒ|നാസ|nasa|ഉപഗ്രഹ|ബഹിരാകാശ|റോക്കറ്റ്|ചന്ദ്രയാൻ|ആദിത്യ|ഗഗൻയാൻ|ശാസ്ത്ര|മിസൈൽ|യുദ്ധക്കപ്പൽ|കമ്മീഷൻ ചെയ്യ|നിയമസഭ|പാർലമെന്റ്|ലോക്സഭ|രാജ്യസഭ|ഭരണഘടന|ഭേദഗതി|സുപ്രീം കോടതി|ഹൈക്കോടതി|ചീഫ് ജസ്റ്റിസ്|ഗവർണർ|രാഷ്ട്രപതി|ഉപരാഷ്ട്രപതി|പ്രധാനമന്ത്രി|ചെയർമാൻ|ചെയർപേഴ്സൺ|മുഖ്യ തെരഞ്ഞെടുപ്പ്|വിവരാവകാശ|കമ്മീഷണർ|നീതി ആയോഗ്|ആർബിഐ|\brbi\b|റിസർവ് ബാങ്ക്|ബജറ്റ്|സാമ്പത്തിക സർവേ|ജിഡിപി|\bgdp\b|പദ്ധതി|നയം|നിയമം|ബിൽ|ഉച്ചകോടി|സമ്മിറ്റ്|സമ്മേളനം|സൂചിക|റാങ്കിംഗ്|റിപ്പോർട്ട്|സെൻസസ്|പരിസ്ഥിതി ദിനം|ലോക .* ദിനം|ദേശീയ .* ദിനം|ആതിഥേയ|ആരോഗ്യ|വിദ്യാഭ്യാസ|കാർഷിക|ജല|പുനരുപയോഗ|സൗരോർജ|കേരള സർക്കാർ|കേന്ദ്ര സർക്കാർ|യുഎൻ|\bun\b|ലോകാരോഗ്യ|\bwho\b|\bunesco\b|\bimf\b|\bbrics\b|\bg20\b|award|oscar|academy award|grammy|golden globe|nobel|padma|ballon d'or|olympic|paralympic|asian games|commonwealth|world cup|fifa|uefa|icc|wimbledon|grand slam|championship|isro|satellite|space|rocket|budget|economic survey|summit|conference|index|report|census|scheme|policy|bill|amendment|parliament|supreme court|high court|chief justice|governor|president|commissioner|appointment/i;

  return examRelevantPatterns.test(text);
};

/**
 * Auto-classify a Malayalam/English news item into the right Current Affairs category
 * so Kerala, National, International, Sports, Awards, Science, Appointments & Schemes stay cleanly separated.
 */
export const classifyCurrentAffairCategory = (
  title = "",
  summary = "",
  fallbackCategory = "kerala"
) => {
  const text = `${title} ${summary}`.toLowerCase();

  if (
    /ക്രിക്കറ്റ്|ഫുട്ബോൾ|ഒളിമ്പിക്|പാരാലിമ്പിക്|ഏഷ്യൻ ഗെയിംസ്|കോമൺവെൽത്ത്|സന്തോഷ് ട്രോഫി|ലോകകപ്പ്|വേൾഡ് കപ്പ്|ഫിഫ|\bfifa\b|യുഎഫ|\buefa\b|ഐസിസി|\bicc\b|ഐപിഎൽ|\bipl\b|ചാമ്പ്യൻസ് ട്രോഫി|ടി20|ടെന്നീസ്|വിംബിൾഡൺ|ഗ്രാൻഡ് സ്ലാം|ചെസ്|കായിക|മെഡൽ|ചാമ്പ്യൻ|നീന്തൽ|വള്ളംകളി|അർജ്ജുന|ഖേൽ രത്ന/.test(
      text
    )
  ) {
    return "sports";
  }

  if (
    /അവാർഡ്|പുരസ്കാര|നൊബേൽ|നോബൽ|ഓസ്കാർ|ഓസ്‌കാർ|oscar|ഗ്രാമി|grammy|ഗോൾഡൻ ഗ്ലോബ്|പത്മ|ഭാരതരത്ന|ജ്ഞാനപീഠ|സാഹിത്യ അക്കാദമി|ഓടക്കുഴൽ|എഴുത്തച്ഛൻ|വയലാർ|ദാദാസാഹിബ്|നാനാജി ദേശ്മുഖ്|ദേശീയ ചലച്ചിത്ര|സംസ്ഥാന ചലച്ചിത്ര/.test(
      text
    )
  ) {
    return "awards";
  }

  if (
    /\bisro\b|ഐഎസ്ആർഒ|ഐ\.എസ്\.ആർ\.ഒ|നാസ|\bnasa\b|ഉപഗ്രഹ|ബഹിരാകാശ|റോക്കറ്റ്|ചന്ദ്രയാൻ|ആദിത്യ|ഗഗൻയാൻ|ആർട്ടിഫിഷ്യൽ ഇന്റലിജൻസ്|\bai\b|ന്യൂറൽ/.test(
      text
    )
  ) {
    return "science";
  }

  if (
    /ചീഫ് ജസ്റ്റിസ്|ചെയർമാൻ|ചെയർപേഴ്സൺ|മുഖ്യ തെരഞ്ഞെടുപ്പ് കമ്മീഷണർ|വിവരാവകാശ കമ്മീഷണർ|ഗവർണർ|നിയമിതനായി|സ്ഥാനമേറ്റു|അധ്യക്ഷ|അദ്ധ്യക്ഷ/.test(
      text
    )
  ) {
    return "appointments";
  }

  if (
    /പദ്ധതി|ബജറ്റ്|സാമ്പത്തിക സർവേ|മിഷൻ|സബ്സിഡി|ക്ഷേമനിധി/.test(text)
  ) {
    return "schemes";
  }

  const isKerala =
    /കേരള|തിരുവനന്തപുരം|കൊല്ലം|പത്തനംതിട്ട|ആലപ്പുഴ|കോട്ടയം|ഇടുക്കി|എറണാകുളം|കൊച്ചി|തൃശ്ശൂർ|തൃശൂർ|പാലക്കാട്|മലപ്പുറം|കോഴിക്കോട്|വയനാട്|കണ്ണൂർ|കാസർഗോഡ്|കാസര്‍കോട്|മുഖ്യമന്ത്രി|കെഎസ്ഇബി|കെഎസ്ആർടിസി|പിഎസ്‌സി|പി\.എസ്\.സി|നിയമസഭ|തദ്ദേശ|പഞ്ചായത്ത്|കലക്ടർ/.test(
      text
    );

  const isNational =
    /ഇന്ത്യ|ഡൽഹി|ന്യൂഡൽഹി|കേന്ദ്ര സർക്കാർ|പ്രധാനമന്ത്രി|മോദി|രാഷ്ട്രപതി|പാർലമെന്റ്|ലോക്സഭ|രാജ്യസഭ|സുപ്രീം കോടതി|ആർബിഐ|\brbi\b|ബജറ്റ്|ഉത്തർപ്രദേശ്|തമിഴ്നാട്|കർണാടക|മഹാരാഷ്ട്ര|ഗുജറാത്ത്|ബംഗാൾ|ബീഹാർ|തെലങ്കാന|ആന്ധ്ര|മുംബൈ|ബെംഗളൂരു|ചെന്നൈ/.test(
      text
    );

  const isInternational =
    /യുഎസ്|അമേരിക്ക|റഷ്യ|യുക്രൈൻ|ചൈന|പാക്കിസ്ഥാൻ|പാകിസ്ഥാൻ|ഇസ്രായേൽ|ഗാസ|ഇറാൻ|ബ്രിട്ടൻ|ലണ്ടൻ|ജപ്പാൻ|അസർബൈജാൻ|സൗദി|യൂറോപ്പ്|യുഎൻ|\bun\b|ലോകാരോഗ്യ|ആഗോള|ലോക പരിസ്ഥിതി/.test(
      text
    );

  if (isKerala && !isNational) return "kerala";
  if (isInternational && !isKerala) return "international";
  if (isNational && !isKerala) return "national";
  if (isKerala) return "kerala";

  return fallbackCategory;
};

/**
 * Detect whether a Malayalam PDF uses Unicode or legacy non-Unicode ASCII/custom fonts.
 */
export const detectPdfEncoding = (buffer, rawText = "") => {
  const rawLatin = buffer ? buffer.toString("latin1") : "";
  const hasShreeMal = /SHREE[-_]?MAL/i.test(rawLatin);
  const hasMlTt = /ML[-_]?TT|FML[-_]?TT/i.test(rawLatin);
  const hasCustomCairo = /CairoFont/i.test(rawLatin);
  const unicodeMalayalamChars = (rawText.match(/[\u0D00-\u0D7F]/g) || []).length;
  const extendedLatinChars = (rawText.match(/[\u00C0-\u024F\u00A1-\u00BF]/g) || []).length;

  if (unicodeMalayalamChars >= 20) {
    // Check for broken CMap artifacts (e.g., U+FFFD or lowercase Latin letters embedded inside Malayalam words)
    const replacementChars = (rawText.match(/\uFFFD/g) || []).length;
    const mixedLatinArtifacts = (
      rawText.match(/[\u0D00-\u0D7F][a-z\u0100-\u017F][\u0D00-\u0D7F]/g) || []
    ).length;

    if (replacementChars >= 5 || mixedLatinArtifacts >= 8) {
      return {
        detectedEncoding: "unicode_broken_cmap",
        encodingWarning:
          "This PDF contains Malayalam Unicode text, but its embedded font CMap is incomplete (some conjuncts extract as broken symbols or Latin letters). Review carefully before importing, or use clean OCR / Bulk JSON Import.",
      };
    }

    return {
      detectedEncoding: "unicode",
      encodingWarning: "",
    };
  }

  if (hasShreeMal) {
    return {
      detectedEncoding: "legacy_shree_mal",
      encodingWarning:
        "This PDF uses legacy non-Unicode Shree-Lipi Malayalam fonts (SHREE-MAL). Text cannot be imported directly as readable Malayalam. Please upload a Unicode Malayalam PDF (such as Kerala PSC Online /OL Provisional or Final Answer Key PDFs) or use JSON import after conversion.",
    };
  }

  if (hasMlTt) {
    return {
      detectedEncoding: "legacy_ml_tt",
      encodingWarning:
        "This PDF uses legacy non-Unicode ML-TT Malayalam fonts. Please upload a Unicode Malayalam PDF (such as Kerala PSC Online /OL Answer Key PDFs) or convert the text to Unicode first.",
    };
  }

  if (hasCustomCairo || (unicodeMalayalamChars < 10 && extendedLatinChars > 40)) {
    return {
      detectedEncoding: "custom_non_unicode",
      encodingWarning:
        "This PDF uses a custom non-Unicode font encoding (garbled characters instead of Malayalam Unicode). Do NOT import these questions directly. Use a Unicode Malayalam PDF (like /OL Provisional or Final Answer Key PDFs) or convert/OCR the text first.",
    };
  }

  return {
    detectedEncoding: "unicode",
    encodingWarning: "",
  };
};

/**
 * Extract numbered MCQs from either:
 * 1) Kerala PSC Online (/OL) Provisional/Final Answer Key format:
 *    Question1:- ... A:- ... B:- ... C:- ... D:- ... Correct Answer:- Option-B
 * 2) Standard OMR Question Paper format:
 *    1. ... (A)... (B)... (C)... (D)... + optional inline/trailing answer key
 */
export const parseQuestionsFromPdfText = (rawText) => {
  const normalized = rawText.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const parsedQuestions = [];

  // Format 1: Kerala PSC Online (/OL) Answer Key format
  if (/Question\s*\d+\s*:-/i.test(normalized)) {
    const olRegex =
      /Question\s*(\d{1,3})\s*:-\s*([\s\S]*?)(?=(?:\n\s*Question\s*\d{1,3}\s*:-)|$)/gi;
    let olMatch;
    while ((olMatch = olRegex.exec(normalized)) !== null) {
      const qNumber = Number(olMatch[1]);
      const block = olMatch[2].trim();
      const optMatch = block.match(
        /([\s\S]*?)\n\s*A:-\s*([\s\S]*?)\n\s*B:-\s*([\s\S]*?)\n\s*C:-\s*([\s\S]*?)\n\s*D:-\s*([\s\S]*)$/i
      );
      if (!optMatch) continue;

      const questionText = optMatch[1].replace(/\s+/g, " ").trim();
      const optA = optMatch[2].replace(/\s+/g, " ").trim();
      const optB = optMatch[3].replace(/\s+/g, " ").trim();
      const optC = optMatch[4].replace(/\s+/g, " ").trim();
      let optDChunk = optMatch[5].trim();

      let correctOptionIndex = 0;
      const ansMatch = optDChunk.match(
        /Correct\s*Answer\s*:-\s*Option[\s\-]*([A-Da-d])/i
      );
      if (ansMatch) {
        correctOptionIndex = LETTER_TO_INDEX[ansMatch[1].toUpperCase()] ?? 0;
        optDChunk = optDChunk.slice(0, ansMatch.index).trim();
      }
      const optD = optDChunk.replace(/\s+/g, " ").trim();
      if (!questionText || !optA || !optB || !optC || !optD) continue;

      parsedQuestions.push({
        questionNumber: qNumber,
        questionMl: questionText,
        options: [
          { textMl: optA },
          { textMl: optB },
          { textMl: optC },
          { textMl: optD },
        ],
        correctOptionIndex,
        explanationMl: "",
      });
    }
    if (parsedQuestions.length > 0) {
      return parsedQuestions;
    }
  }

  // Format 2: Standard numbered OMR Question Paper format
  // Extract trailing answer key pairs like "1. B", "2) A", "3 - C"
  const answerKeyMap = new Map();
  const keySectionMatch = normalized.match(
    /(?:answer\s*key|answers|ഉത്തരസൂചിക|ഉത്തരങ്ങൾ)[\s\S]{0,4000}$/i
  );
  if (keySectionMatch) {
    const keyText = keySectionMatch[0];
    const keyRegex = /\b(\d{1,3})\s*[.):\-–]\s*\(?([A-Da-d])\)?\b/g;
    let m;
    while ((m = keyRegex.exec(keyText)) !== null) {
      answerKeyMap.set(
        Number(m[1]),
        LETTER_TO_INDEX[m[2].toUpperCase()] ?? 0
      );
    }
  }

  // Split text into numbered question blocks: "1. ..." or "1) ..." or "Q1. ..."
  const blockRegex =
    /(?:^|\n)\s*(?:Q\.?\s*)?(\d{1,3})\s*[.)]\s+([\s\S]*?)(?=(?:\n\s*(?:Q\.?\s*)?\d{1,3}\s*[.)]\s+)|$)/g;

  let match;

  while ((match = blockRegex.exec(normalized)) !== null) {
    const qNumber = Number(match[1]);
    const block = match[2].trim();
    if (!block || block.length < 10) continue;

    // Locate options (A)...(B)...(C)...(D)... or A)...B)...C)...D)...
    const optMatch = block.match(
      /([\s\S]*?)(?:\n|\s)\(?[Aa]\)\s*([\s\S]*?)(?:\n|\s)\(?[Bb]\)\s*([\s\S]*?)(?:\n|\s)\(?[Cc]\)\s*([\s\S]*?)(?:\n|\s)\(?[Dd]\)\s*([\s\S]*)$/
    );
    if (!optMatch) continue;

    const questionText = optMatch[1].replace(/\s+/g, " ").trim();
    const optA = optMatch[2].replace(/\s+/g, " ").trim();
    const optB = optMatch[3].replace(/\s+/g, " ").trim();
    const optC = optMatch[4].replace(/\s+/g, " ").trim();
    let optDChunk = optMatch[5].trim();

    let correctOptionIndex = answerKeyMap.get(qNumber) ?? 0;
    let explanationText = "";

    // Check for inline answer / explanation after option D
    const inlineAnsMatch = optDChunk.match(
      /(?:Ans(?:wer)?|ഉത്തരം)\s*[:\-–]?\s*\(?([A-Da-d])\)?([\s\S]*)$/i
    );
    if (inlineAnsMatch) {
      correctOptionIndex =
        LETTER_TO_INDEX[inlineAnsMatch[1].toUpperCase()] ?? correctOptionIndex;
      optDChunk = optDChunk.slice(0, inlineAnsMatch.index).trim();
      explanationText = inlineAnsMatch[2]
        .replace(/^[\s.:;\-–]+/, "")
        .replace(/\s+/g, " ")
        .trim();
    }

    const optD = optDChunk.replace(/\s+/g, " ").trim();
    if (!questionText || !optA || !optB || !optC || !optD) continue;

    parsedQuestions.push({
      questionNumber: qNumber,
      questionMl: questionText,
      options: [
        { textMl: optA },
        { textMl: optB },
        { textMl: optC },
        { textMl: optD },
      ],
      correctOptionIndex,
      explanationMl: explanationText,
    });
  }

  return parsedQuestions;
};

export const extractQuestionsFromPdfBuffer = async (buffer) => {
  if (!buffer || buffer.length === 0) {
    throw new ApiError(400, "Uploaded PDF file is empty");
  }

  const parser = new PDFParse({ data: buffer });
  try {
    const textResult = await parser.getText();
    const rawText = textResult.text || "";
    const parsedQuestions = parseQuestionsFromPdfText(rawText);
    const { detectedEncoding, encodingWarning } = detectPdfEncoding(
      buffer,
      rawText
    );

    return {
      totalPages: textResult.total || 0,
      totalExtracted: parsedQuestions.length,
      detectedEncoding,
      encodingWarning,
      rawTextPreview: rawText.slice(0, 1500),
      parsedQuestions,
    };
  } finally {
    await parser.destroy();
  }
};

export const autoGenerateMockTestAdmin = async ({ payload, adminId }) => {
  const {
    titleMl,
    testType,
    subjectId,
    questionCount,
    durationMinutes,
    negativeMark,
    category,
    isPublished,
  } = payload;

  const baseFilter = { isActive: true };
  if (category !== "all") {
    baseFilter.category = category;
  }

  let selectedIds = [];

  if (testType === "subject") {
    if (!subjectId || !mongoose.isValidObjectId(subjectId)) {
      throw new ApiError(400, "Please select a valid subject for subject-wise mock test");
    }
    const sampled = await Question.aggregate([
      {
        $match: {
          ...baseFilter,
          subjectId: new mongoose.Types.ObjectId(subjectId),
        },
      },
      { $sample: { size: questionCount } },
      { $project: { _id: 1 } },
    ]);
    selectedIds = sampled.map((q) => q._id);
  } else {
    // Full LDC pattern proportional distribution using subject marks (50/20/10/10/10)
    const subjects = await Subject.find({ isActive: true }).sort({ order: 1 }).lean();
    const totalMarks = subjects.reduce((s, x) => s + (x.marks || 0), 0) || 100;
    const pickedSet = new Set();

    for (const subj of subjects) {
      const targetForSubject = Math.max(
        1,
        Math.round(((subj.marks || 10) / totalMarks) * questionCount)
      );
      const sampled = await Question.aggregate([
        { $match: { ...baseFilter, subjectId: subj._id } },
        { $sample: { size: targetForSubject } },
        { $project: { _id: 1 } },
      ]);
      for (const q of sampled) {
        if (selectedIds.length < questionCount) {
          const idStr = q._id.toString();
          if (!pickedSet.has(idStr)) {
            pickedSet.add(idStr);
            selectedIds.push(q._id);
          }
        }
      }
    }

    // Fill remaining slots if any subject had fewer questions than its target quota
    if (selectedIds.length < questionCount) {
      const remainingNeeded = questionCount - selectedIds.length;
      const excludeIds = selectedIds;
      const extra = await Question.aggregate([
        { $match: { ...baseFilter, _id: { $nin: excludeIds } } },
        { $sample: { size: remainingNeeded } },
        { $project: { _id: 1 } },
      ]);
      selectedIds.push(...extra.map((q) => q._id));
    }
  }

  if (selectedIds.length === 0) {
    throw new ApiError(
      400,
      "No matching verified questions found in the Question Bank. Import PYQs or add questions first."
    );
  }

  const test = await MockTest.create({
    titleMl,
    testType,
    subjectId: testType === "subject" ? subjectId : null,
    questionIds: selectedIds,
    durationMinutes,
    marksPerQuestion: 1,
    negativeMark,
    isPublished,
    createdBy: adminId,
  });

  return {
    test,
    selectedQuestionCount: selectedIds.length,
    requestedCount: questionCount,
  };
};

export const fetchRssCurrentAffairsDrafts = async ({
  feedUrl,
  category = "national",
  limit = 10,
  sourceLabel = "",
  adminId = null,
  autoPublish = false,
}) => {
  const parser = new Parser({
    timeout: 12000,
    headers: { "User-Agent": "PSCMate-RSS-Reader/1.0" },
  });

  const targetUrl = feedUrl || DEFAULT_RSS_FEEDS[0].url;
  let feed;
  try {
    const response = await fetch(targetUrl, {
      headers: { "User-Agent": "PSCMate-RSS-Reader/1.0" },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) {
      throw new Error(`Status code ${response.status}`);
    }
    const rawXml = await response.text();
    feed = await parser.parseString(sanitizeXmlEntities(rawXml));
  } catch (err) {
    throw new ApiError(
      502,
      `Could not fetch RSS feed (${err.message}). Try another public RSS feed URL.`
    );
  }

  const rawSourceName = feed.title?.trim() || "Official RSS Feed";
  const sourceName =
    sourceLabel ||
    (/site:\s*manoramaonline|google\s*വാർത്ത/i.test(rawSourceName)
      ? "Malayalam Daily CA"
      : rawSourceName);
  const items = (feed.items || []).slice(0, limit);

  let createdCount = 0;
  let skippedDuplicates = 0;
  let skippedNonExam = 0;
  const createdItems = [];

  for (const item of items) {
    const titleMl = stripHtml(item.title || "");
    const summaryMl =
      stripHtml(item.contentSnippet || item.content || item.summary || "") ||
      titleMl;

    if (!titleMl) continue;

    // Strict exam-level filter: skip crime, violence, accidents, cinema gossip, partisan spats
    if (!isExamRelevantCurrentAffair(titleMl, summaryMl)) {
      skippedNonExam += 1;
      continue;
    }

    // Never auto-publish English-only RSS headlines into Malayalam Daily CA
    const hasMalayalam = /[\u0D00-\u0D7F]/.test(titleMl);
    if (autoPublish && !hasMalayalam) {
      skippedNonExam += 1;
      continue;
    }

    const pubDate = item.isoDate || item.pubDate ? new Date(item.isoDate || item.pubDate) : new Date();
    const validDate = Number.isNaN(pubDate.getTime()) ? new Date() : pubDate;
    const dateKey = getDateKey(validDate);

    const duplicate = await CurrentAffair.exists({ dateKey, titleMl });
    if (duplicate) {
      skippedDuplicates += 1;
      continue;
    }

    const resolvedCategory = classifyCurrentAffairCategory(
      titleMl,
      summaryMl,
      category
    );

    const doc = await CurrentAffair.create({
      date: validDate,
      dateKey,
      category: resolvedCategory,
      titleMl,
      summaryMl: summaryMl.slice(0, 2000),
      keyFactsMl: item.link ? [`Source link: ${item.link}`] : [],
      sourceName,
      isPublished: Boolean(autoPublish),
      publishedBy: adminId,
    });

    createdCount += 1;
    createdItems.push(doc);
  }

  return {
    sourceName,
    fetchedTotal: items.length,
    createdDrafts: createdCount,
    skippedDuplicates,
    skippedNonExam,
    items: createdItems,
  };
};
