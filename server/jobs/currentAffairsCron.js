import cron from "node-cron";
import { env } from "../config/env.js";
import { fetchRssCurrentAffairsDrafts } from "../services/automation.service.js";

const MANORAMA_EXAM_QUERY =
  "site:manoramaonline.com (അവാർഡ് OR പുരസ്കാരം OR ISRO OR പദ്ധതി OR നിയമസഭ OR സുപ്രീം കോടതി OR ഹൈക്കോടതി OR ബജറ്റ് OR ഉച്ചകോടി OR കായിക OR FIFA OR ICC OR നൊബേൽ OR ഓസ്കാർ)";

const AUTO_FEEDS = [
  // Malayalam Exam-Filtered Feeds (Manorama, Asianet, 24 News, Reporter Live)
  {
    url: `https://news.google.com/rss/search?${new URLSearchParams({
      q: MANORAMA_EXAM_QUERY,
      hl: "ml",
      gl: "IN",
      ceid: "IN:ml",
    }).toString()}`,
    category: "kerala",
  },
  {
    url: "https://www.asianetnews.com/rss",
    category: "kerala",
  },
  {
    url: "https://www.twentyfournews.com/feed",
    category: "kerala",
  },
  {
    url: "https://www.reporterlive.com/feed",
    category: "kerala",
  },
  {
    url: "https://news.google.com/rss?hl=ml&gl=IN&ceid=IN:ml",
    category: "national",
  },
  // The Hindu Exam-Focused Feeds (Kerala, National, Sci-Tech, Sports)
  {
    url: "https://www.thehindu.com/news/national/kerala/feeder/default.rss",
    category: "kerala",
  },
  {
    url: "https://www.thehindu.com/news/national/feeder/default.rss",
    category: "national",
  },
  {
    url: "https://www.thehindu.com/sci-tech/feeder/default.rss",
    category: "science",
  },
  {
    url: "https://www.thehindu.com/sport/feeder/default.rss",
    category: "sports",
  },
];

export const runCurrentAffairsSync = async () => {
  const feeds = env.defaultCaRssUrl
    ? [{ url: env.defaultCaRssUrl, category: "kerala" }]
    : AUTO_FEEDS;

  for (const feed of feeds) {
    try {
      const res = await fetchRssCurrentAffairsDrafts({
        feedUrl: feed.url,
        category: feed.category,
        limit: 25,
        autoPublish: env.caAutoPublish,
      });
      const mode = env.caAutoPublish ? "published" : "drafts";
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
