# 🚀 Relentix — Deploy to Vercel in 5 Minutes

## STEP 1: Push to GitHub

1. Create a new GitHub repo at github.com/new
2. Name it: `relentix-resume-builder`
3. Push this code:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/relentix-resume-builder.git
git push -u origin main
```

---

## STEP 2: Deploy on Vercel

1. Go to vercel.com → Log in → **Add New Project**
2. Click **Import** next to your GitHub repo
3. Framework: **Next.js** (auto-detected)
4. Root Directory: `./` (leave as is)
5. Click **Environment Variables** → expand it
6. Add this variable:
   - **Key:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-api03-xxxxxxxxxxxxxxxx` (your actual key)
7. Click **Deploy**

That's it. ✅

---

## Where to get your Anthropic API Key

1. Go to: https://console.anthropic.com
2. Sign up / Log in
3. Click **API Keys** in sidebar
4. Click **Create Key**
5. Copy the key (starts with `sk-ant-api03-...`)
6. Paste it in Vercel as `ANTHROPIC_API_KEY`

---

## ⚠️ IMPORTANT: What NOT to do

- ❌ Do NOT add `ANTHROPIC_API_KEY` as a Vercel Secret (the @secret syntax)
- ✅ DO add it as a plain Environment Variable in Vercel dashboard
- ❌ Do NOT commit your `.env.local` file to GitHub
- ✅ The `.env.local` file is only for local development

---

## Test Locally

```bash
npm install
cp .env.example .env.local
# Edit .env.local and add your real ANTHROPIC_API_KEY
npm run dev
```

Open http://localhost:3000

---

## Your Payment Details (Already in the app)
- UPI ID: `prasannakumar2564@okicici`
- Phone: `8778421719`

To change them, edit `components/PaymentModal.tsx` lines 11-13.
