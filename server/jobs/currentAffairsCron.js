import cron from "node-cron";
import { env } from "../config/env.js";
import { fetchRssCurrentAffairsDrafts } from "../services/automation.service.js";

const ML_NEWS_SITES =
  "(site:manoramaonline.com OR site:mathrubhumi.com OR site:madhyamam.com OR site:deshabhimani.com)";

const buildMalayalamTopicFeed = (query, category, sourceLabel, limit = 8) => ({
  url: `https://news.google.com/rss/search?${new URLSearchParams({
    q: `${ML_NEWS_SITES} (${query}) when:7d`,
    hl: "ml",
    gl: "IN",
    ceid: "IN:ml",
  }).toString()}`,
  category,
  sourceLabel,
  limit,
  autoPublish: true,
});

const AUTO_FEEDS = [
  // Balanced, Topic-Specific Malayalam Exam-Only Feeds (prevents Sports from crowding out other categories!)
  buildMalayalamTopicFeed(
    "അവാർഡ് OR പുരസ്കാരം OR നൊബേൽ OR ഓസ്കാർ OR പത്മ OR ജ്ഞാനപീഠം OR സാഹിത്യ അക്കാദമി",
    "awards",
    "Malayalam Daily CA • Awards",
    8
  ),
  buildMalayalamTopicFeed(
    "കേരള പദ്ധതി OR സർക്കാർ പദ്ധതി OR ബജറ്റ് OR സാമ്പത്തിക സർവേ OR മന്ത്രിസഭ തീരുമാനം",
    "schemes",
    "Malayalam Daily CA • Schemes",
    8
  ),
  buildMalayalamTopicFeed(
    "ISRO OR ഐഎസ്ആർഒ OR ഉപഗ്രഹം OR ബഹിരാകാശം OR ചന്ദ്രയാൻ OR ഗഗൻയാൻ OR മിസൈൽ OR ശാസ്ത്ര",
    "science",
    "Malayalam Daily CA • Science",
    8
  ),
  buildMalayalamTopicFeed(
    "നിയമിതനായി OR ചീഫ് ജസ്റ്റിസ് OR ചെയർമാൻ OR ഗവർണർ OR മുഖ്യ തെരഞ്ഞെടുപ്പ് OR കമ്മീഷണർ",
    "appointments",
    "Malayalam Daily CA • Appointments",
    8
  ),
  buildMalayalamTopicFeed(
    "ഉച്ചകോടി OR സമ്മിറ്റ് OR ലോക ദിനം OR ദേശീയ ദിനം OR റാങ്കിംഗ് OR സൂചിക OR യുനെസ്കോ OR WHO",
    "international",
    "Malayalam Daily CA • Summits",
    8
  ),
  buildMalayalamTopicFeed(
    "കേരള സർക്കാർ OR സുപ്രീം കോടതി OR ഹൈക്കോടതി OR പാർലമെന്റ് OR നിയമസഭ ബിൽ",
    "kerala",
    "Malayalam Daily CA • Kerala",
    8
  ),
  buildMalayalamTopicFeed(
    "ലോകകപ്പ് OR ഒളിമ്പിക്സ് OR സന്തോഷ് ട്രോഫി OR FIFA OR ICC OR ഏഷ്യൻ ഗെയിംസ് OR ചാമ്പ്യൻഷിപ്പ്",
    "sports",
    "Malayalam Daily CA • Sports",
    6
  ),

  // English The Hindu Feeds -> Saved as Drafts only (prevents English opinion/LIVE blogs leaking to Malayalam Daily CA)
  {
    url: "https://www.thehindu.com/news/national/kerala/feeder/default.rss",
    category: "kerala",
    limit: 20,
    autoPublish: false,
  },
  {
    url: "https://www.thehindu.com/news/national/feeder/default.rss",
    category: "national",
    limit: 20,
    autoPublish: false,
  },
  {
    url: "https://www.thehindu.com/sci-tech/feeder/default.rss",
    category: "science",
    limit: 20,
    autoPublish: false,
  },
  {
    url: "https://www.thehindu.com/sport/feeder/default.rss",
    category: "sports",
    limit: 20,
    autoPublish: false,
  },
  // General News Feeds -> Saved as Drafts only (prevents any tabloid/scary leaks)
  {
    url: "https://www.asianetnews.com/rss",
    category: "kerala",
    limit: 20,
    autoPublish: false,
  },
  {
    url: "https://www.twentyfournews.com/feed",
    category: "kerala",
    limit: 20,
    autoPublish: false,
  },
  {
    url: "https://www.reporterlive.com/feed",
    category: "kerala",
    limit: 20,
    autoPublish: false,
  },
  {
    url: "https://news.google.com/rss?hl=ml&gl=IN&ceid=IN:ml",
    category: "national",
    limit: 20,
    autoPublish: false,
  },
];

export const runCurrentAffairsSync = async () => {
  const feeds = env.defaultCaRssUrl
    ? [{ url: env.defaultCaRssUrl, category: "kerala", limit: 25, autoPublish: env.caAutoPublish }]
    : AUTO_FEEDS;

  for (const feed of feeds) {
    try {
      const shouldAutoPublish = Boolean(feed.autoPublish);
      const res = await fetchRssCurrentAffairsDrafts({
        feedUrl: feed.url,
        category: feed.category,
        limit: feed.limit || 15,
        sourceLabel: feed.sourceLabel || "",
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
