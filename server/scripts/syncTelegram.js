import dotenv from "dotenv";
import mongoose from "mongoose";
import { syncTelegramInbox } from "../services/telegram.service.js";

dotenv.config();

async function run() {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in server/.env");
  }
  await mongoose.connect(process.env.MONGO_URI);
  try {
    const result = await syncTelegramInbox();
    console.log("Telegram Inbox Sync Complete:");
    console.log("  Updates scanned:", result.totalUpdates);
    console.log("  Discovered chats:", result.discoveredChats);
    console.log("  Downloaded PDFs:", result.downloadedPdfs.length);
    for (const p of result.downloadedPdfs) {
      console.log(`    - ${p.fileName} (${Math.round(p.size / 1024)} KB)`);
    }
    console.log("  Saved CA Draft Notes:", result.savedNotes.length);
    for (const n of result.savedNotes) {
      console.log(`    - [${n.category}] ${n.titleMl}`);
    }
    console.log("  Inbox folder:", result.inboxDir);
  } finally {
    await mongoose.disconnect();
  }
}

run().catch((err) => {
  console.error("Telegram sync failed:", err.message);
  process.exit(1);
});
