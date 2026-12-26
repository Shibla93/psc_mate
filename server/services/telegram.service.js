import fs from "node:fs";
import path from "node:path";
import { CurrentAffair } from "../models/CurrentAffair.js";
import { getDateKey } from "../utils/dateUtils.js";
import { classifyCurrentAffairCategory } from "./automation.service.js";

const INBOX_DIR = path.resolve(process.cwd(), "../telegram_inbox");

const sanitizeFileName = (name = "document.pdf") =>
  name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);

/**
 * Pull recent PDFs and text notes from the user's OWN private Telegram channel
 * using the official Telegram Bot API (bot must be added as Admin in the channel).
 */
export const syncTelegramInbox = async ({
  botToken = process.env.TELEGRAM_BOT_TOKEN,
  channelId = process.env.TELEGRAM_CHANNEL_ID,
} = {}) => {
  if (!botToken) {
    throw new Error("TELEGRAM_BOT_TOKEN is not configured in server/.env");
  }

  const baseApi = `https://api.telegram.org/bot${botToken}`;
  const res = await fetch(`${baseApi}/getUpdates?timeout=0&limit=50`, {
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`Telegram getUpdates failed with status ${res.status}`);
  }

  const data = await res.json();
  if (!data.ok) {
    throw new Error(data.description || "Telegram API error");
  }

  fs.mkdirSync(INBOX_DIR, { recursive: true });

  const downloadedPdfs = [];
  const savedNotes = [];
  const discoveredChats = new Set();

  for (const update of data.result || []) {
    const msg = update.channel_post || update.message;
    if (!msg) continue;

    const chatId = msg.chat?.id ? String(msg.chat.id) : "";
    const chatTitle = msg.chat?.title || msg.chat?.username || "private";
    if (chatId) {
      discoveredChats.add(`${chatId} (${chatTitle})`);
    }

    // If a specific channelId is configured, only process posts from that channel
    if (channelId && chatId && chatId !== String(channelId)) {
      continue;
    }

    // 1) Download any forwarded PDF document into ../telegram_inbox/
    if (
      msg.document &&
      (msg.document.mime_type === "application/pdf" ||
        /\.pdf$/i.test(msg.document.file_name || ""))
    ) {
      const safeName = sanitizeFileName(
        msg.document.file_name || `tg_${msg.message_id}.pdf`
      );
      const destPath = path.join(INBOX_DIR, safeName);

      if (!fs.existsSync(destPath)) {
        const fileMetaRes = await fetch(
          `${baseApi}/getFile?file_id=${encodeURIComponent(msg.document.file_id)}`,
          { signal: AbortSignal.timeout(15000) }
        );
        const fileMeta = await fileMetaRes.json();
        if (fileMeta.ok && fileMeta.result?.file_path) {
          const downloadUrl = `https://api.telegram.org/file/bot${botToken}/${fileMeta.result.file_path}`;
          const binRes = await fetch(downloadUrl, {
            signal: AbortSignal.timeout(120000),
          });
          if (binRes.ok) {
            const buffer = Buffer.from(await binRes.arrayBuffer());
            fs.writeFileSync(destPath, buffer);
            downloadedPdfs.push({ fileName: safeName, size: buffer.length, destPath });
          }
        }
      }
    }

    // 2) Save forwarded text notes (or captions >= 20 chars) as Draft CA items
    // Skip promotional "Join Telegram / t.me/" captions
    const text = (msg.text || msg.caption || "").trim();
    if (text.length >= 20 && !/t\.me\/|join\s*(telegram|channel)/i.test(text)) {
      const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
      const titleMl = lines[0].slice(0, 180);
      const summaryMl = text.slice(0, 2000);
      const dt = msg.date ? new Date(msg.date * 1000) : new Date();
      const dateKey = getDateKey(dt);

      const exists = await CurrentAffair.exists({ dateKey, titleMl });
      if (!exists) {
        const category = classifyCurrentAffairCategory(titleMl, summaryMl, "kerala");
        await CurrentAffair.create({
          date: dt,
          dateKey,
          category,
          titleMl,
          summaryMl,
          keyFactsMl: [],
          sourceName: `Telegram Inbox (${chatTitle})`,
          isPublished: false, // Save as Draft for quick review
        });
        savedNotes.push({ titleMl, category, dateKey });
      }
    }
  }

  return {
    totalUpdates: (data.result || []).length,
    discoveredChats: Array.from(discoveredChats),
    downloadedPdfs,
    savedNotes,
    inboxDir: INBOX_DIR,
  };
};
