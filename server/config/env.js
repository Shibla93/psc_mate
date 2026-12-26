import dotenv from "dotenv";

dotenv.config();

const rawClientUrls = process.env.CLIENT_URL || "http://localhost:5173";

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  clientUrl: rawClientUrls.split(",")[0].trim(),
  allowedOrigins: rawClientUrls
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
  mongoUri: process.env.MONGO_URI || "",
  jwtSecret: process.env.JWT_SECRET || "",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  resetTokenExpiresMin: Number(process.env.RESET_TOKEN_EXPIRES_MIN) || 15,
  enableCaCron: process.env.ENABLE_CA_CRON === "true",
  caAutoPublish: process.env.CA_AUTO_PUBLISH === "true",
  defaultCaRssUrl: process.env.DEFAULT_CA_RSS_URL || "",
  enableDailyMockCron: process.env.ENABLE_DAILY_MOCK_CRON === "true",
  dailyMockQuestionCount: Number(process.env.DAILY_MOCK_QUESTION_COUNT) || 25,
  dailyMockDurationMin: Number(process.env.DAILY_MOCK_DURATION_MIN) || 20,
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || "",
  telegramChannelId: process.env.TELEGRAM_CHANNEL_ID || "",
  smtp: {
    host: process.env.SMTP_HOST || "",
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
    from: process.env.SMTP_FROM || "PSC Mate <no-reply@pscmate.in>",
  },
};

export const validateEnv = () => {
  const missing = [];
  if (!env.mongoUri) missing.push("MONGO_URI");
  if (!env.jwtSecret || env.jwtSecret.length < 16) {
    missing.push("JWT_SECRET (at least 16 characters)");
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing or invalid environment variables: ${missing.join(", ")}`
    );
  }
};
