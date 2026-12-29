import cron from "node-cron";
import { env } from "../config/env.js";
import { fetchRssCurrentAffairsDrafts } from "../services/automation.service.js";

const EXAM_KEYWORDS_ML =
  "(അവാർഡ് OR പുരസ്കാരം OR ISRO OR ഉപഗ്രഹം OR പദ്ധതി OR ബജറ്റ് OR ഉച്ചകോടി OR കായിക OR FIFA OR ICC OR ലോകകപ്പ് OR ചാമ്പ്യൻ OR നൊബേൽ OR ഓസ്കാർ OR പത്മ OR നിയമിതനായി OR ചീഫ് ജസ്റ്റിസ് OR ചെയർമാൻ OR ഗവർണർ OR ഭരണഘടനാ ഭേദഗതി OR സാമ്പത്തിക സർവേ OR റാങ്കിംഗ് OR സൂചിക)";

const buildMalayalamExamFeed = (site, category = "kerala") => ({
  url: `https://news.google.com/rss/search?${new URLSearchParams({
    q: `site:${site} ${EXAM_KEYWORDS_ML}`,
    hl: "ml",
    gl: "IN",
    ceid: "IN:ml",
  }).toString()}`,
  category,
  autoPublish: true,
});

const AUTO_FEEDS = [
  // Clean Malayalam Exam-Only Feeds -> SAFE to auto-publish automatically every morning
  buildMalayalamExamFeed("manoramaonline.com", "kerala"),
  buildMalayalamExamFeed("mathrubhumi.com", "kerala"),
  buildMalayalamExamFeed("madhyamam.com", "national"),
  buildMalayalamExamFeed("deshabhimani.com", "kerala"),

  // English The Hindu Feeds -> Saved as Drafts only (prevents English opinion/LIVE blogs leaking to Malayalam Daily CA)
  {
    url: "https://www.thehindu.com/news/national/kerala/feeder/default.rss",
    category: "kerala",
    autoPublish: false,
  },
  {
    url: "https://www.thehindu.com/news/national/feeder/default.rss",
    category: "national",
    autoPublish: false,
  },
  {
    url: "https://www.thehindu.com/sci-tech/feeder/default.rss",
    category: "science",
    autoPublish: false,
  },
  {
    url: "https://www.thehindu.com/sport/feeder/default.rss",
    category: "sports",
    autoPublish: false,
  },
  // General News Feeds -> Saved as Drafts only (prevents any tabloid/scary leaks)
  {
    url: "https://www.asianetnews.com/rss",
    category: "kerala",
    autoPublish: false,
  },
  {
    url: "https://www.twentyfournews.com/feed",
    category: "kerala",
    autoPublish: false,
  },
  {
    url: "https://www.reporterlive.com/feed",
    category: "kerala",
    autoPublish: false,
  },
  {
    url: "https://news.google.com/rss?hl=ml&gl=IN&ceid=IN:ml",
    category: "national",
    autoPublish: false,
  },
];

export const runCurrentAffairsSync = async () => {
  const feeds = env.defaultCaRssUrl
    ? [{ url: env.defaultCaRssUrl, category: "kerala", autoPublish: env.caAutoPublish }]
    : AUTO_FEEDS;

  for (const feed of feeds) {
    try {
      const shouldAutoPublish = Boolean(feed.autoPublish || env.caAutoPublish);
      const res = await fetchRssCurrentAffairsDrafts({
        feedUrl: feed.url,
        category: feed.category,
        limit: 25,
        autoPublish: shouldAutoPublish,
      });
      const mode = shouldAutoPublish ? "published" : "drafts";
      console.log(
        `[CA Cron] ${res.sourceName}: ${res.createdDrafts} new ${mode} (${res.skippedDuplicates} duplicates skipped).`
      );
    } catch (err) {
      console.error(`[CA Cron] Feed failed (${feed.url}):`, err.message);
    }
  }
};

export const startCurrentAffairsCron = () => {
  if (!env.enableCaCron) return;

  // Run daily at 06:30 AM IST
  cron.schedule("30 6 * * *", runCurrentAffairsSync, {
    timezone: "Asia/Kolkata",
  });

  // Catch-up sync on server startup (10s delay) so days when the server
  // starts after 06:30 IST (or wakes from sleep on Render) still get fresh CA
  setTimeout(() => {
    runCurrentAffairsSync().catch((err) => {
      console.error("[CA Cron] Startup catch-up failed:", err.message);
    });
  }, 10000);

  console.log(
    `Daily Current Affairs RSS scheduler enabled (06:30 IST + startup catch-up, autoPublish=${env.caAutoPublish}).`
  );
};
