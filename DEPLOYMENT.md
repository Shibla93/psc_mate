# PSC Mate — Production Deployment Guide

## 1. Database Setup (MongoDB Atlas)
1. Create a free or dedicated cluster in **MongoDB Atlas**.
2. Create a database user with read/write permissions and allow your backend host IP (or configure VPC/network access).
3. Copy your connection string (`mongodb+srv://<user>:<password>@<cluster>.mongodb.net/psc-mate?retryWrites=true&w=majority`).

## 2. Backend Deployment (`server/` on Render or Railway)
- **Root Directory:** `server`
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Required Environment Variables:**
  - `NODE_ENV=production`
  - `PORT=5000` (or platform-provided `PORT`)
  - `MONGO_URI=<your MongoDB Atlas URI>`
  - `JWT_SECRET=<64-char random secret>`
  - `JWT_EXPIRES_IN=7d`
  - `RESET_TOKEN_EXPIRES_MIN=15`
  - `CLIENT_URL=https://your-frontend-domain.vercel.app` (comma-separated if multiple origins)
  - Optional SMTP (for forgot-password emails via Brevo / Resend): `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`
  - Optional Zero-Manual Daily Automation (set `true` in production for hands-free daily updates):
    - `ENABLE_CA_CRON=true` and `CA_AUTO_PUBLISH=true` (auto-fetches & publishes Kerala/National RSS feeds daily at 06:30 IST)
    - `ENABLE_DAILY_MOCK_CRON=true`, `DAILY_MOCK_QUESTION_COUNT=25`, `DAILY_MOCK_DURATION_MIN=20` (auto-publishes a timed daily mock test at 06:00 IST from verified questions only)

### Seed Initial Production Data (Run Once)
From your local machine (pointing `MONGO_URI` in a temporary shell or platform console to production) or the host shell:
```bash
npm run seed:syllabus
npm run seed:admin -- admin@yourdomain.com StrongPassword123! "PSC Mate Admin"
```

## 3. Frontend PWA Deployment (`client/` on Vercel)
- **Root Directory:** `client`
- **Framework Preset:** `Vite`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variable:**
  - `VITE_API_BASE_URL=https://your-backend-domain.onrender.com/api/v1`
- `client/vercel.json` is already configured for SPA route rewrites (`/syllabus`, `/planner`, `/tests`, `/admin`, etc.) and `no-cache` headers on `sw.js` / `manifest.webmanifest`.

## 4. Production Verification Checklist
1. Visit `https://your-backend-domain/api/v1/health` → confirm `"database": "connected"`.
2. Register a student account on the live frontend → confirm `/syllabus` loads 5 subjects / 272 chapters.
3. Log in with your seeded Admin account → visit `/admin` and verify stats, question bank, and official exam date config.
4. Open the live HTTPS URL in **Android Chrome** → tap **Install PSC Mate App** (or Chrome menu → *Install app*) to verify standalone PWA installation.
