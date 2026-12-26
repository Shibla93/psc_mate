import cron from "node-cron";
import { env } from "../config/env.js";
import { fetchRssCurrentAffairsDrafts } from "../services/automation.service.js";

const AUTO_FEEDS = [
  {
    url: "https://www.thehindu.com/news/national/kerala/feeder/default.rss",
    category: "kerala",
  },
  {
    url: "https://www.thehindu.com/news/national/feeder/default.rss",
    category: "national",
  },
  {
    url: "https://www.twentyfournews.com/feed",
    category: "kerala",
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
        limit: 8,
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

  console.log(
    `Daily Current Affairs RSS scheduler enabled (06:30 IST, autoPublish=${env.caAutoPublish}).`
  );
};
