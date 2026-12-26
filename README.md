# PSC Mate — Kerala PSC LDC 2027 Study Tracker

A full-stack MERN + Progressive Web App (PWA) built for Kerala PSC LDC 2027 aspirants.

## Project Structure

- `client/` — React 19, TypeScript, Vite, Tailwind CSS v4, Redux Toolkit, React Router, Recharts, `vite-plugin-pwa`
- `server/` — Node.js, Express, Mongoose (MongoDB), JWT Auth, bcrypt, Zod validation, RBAC

## Local Setup

### 1. Backend (`server/`)
```powershell
cd server
npm install
copy .env.example .env
# Edit .env with your MONGO_URI and a 32+ char JWT_SECRET
npm run seed:syllabus
npm run seed:admin -- admin@example.com StrongPass123! "Admin"
npm run dev
```

### 2. Frontend (`client/`)
```powershell
cd client
npm install
copy .env.example .env
npm run dev
```

## Verification Commands

```powershell
# Backend end-to-end smoke test (all API modules + RBAC + NoSQL sanitization)
cd server
npm run test:smoke

# Frontend production build (with PWA service worker) & lint
cd client
npm run build
npm run lint
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for production hosting instructions.
