# Meta Bot Factory — Full Stack Deployment Guide

## 🚀 Quick Deploy to Vercel (3 Steps)

### Prerequisites
- Node.js 20+
- GitHub Account
- Vercel Account
- Stripe Account (for payments)

---

## Step 1: Create GitHub Repository

```bash
# 1. Go to github.com and create a new repository named "meta-bot-factory"
# 2. Run these commands on your machine:

git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/meta-bot-factory.git
git push -u origin main
```

---

## Step 2: Connect to Vercel

1. Go to [vercel.com](https://vercel.com) and sign up with GitHub
2. Click **"Add New Project"**
3. Select your `meta-bot-factory` repository
4. Configure:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **"Deploy"**

---

## Step 3: Add Environment Variables

In Vercel dashboard, go to:
**Project → Settings → Environment Variables**

Add these:

| Variable | Value | Source |
|----------|-------|--------|
| `DATABASE_URL` | `mysql://...` | From `.env` file |
| `STRIPE_SECRET_KEY` | `sk_test_...` | Stripe Dashboard → Developers → API Keys |
| `STRIPE_PUBLISHABLE_KEY` | `pk_test_...` | Same as above |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` | Stripe → Webhooks → Add endpoint |
| `APP_ID` | `19db66...` | From `.env` file |
| `APP_SECRET` | `5F4VUb...` | From `.env` file |

**Get Stripe Keys:**
1. Go to [dashboard.stripe.com](https://dashboard.stripe.com)
2. Sign up → Developers → API Keys
3. Copy `Publishable key` and `Secret key`

---

## 🔄 After Deploy: Enable Stripe Webhooks

1. In Stripe Dashboard, go to **Developers → Webhooks**
2. Click **"Add endpoint"**
3. URL: `https://YOUR_DOMAIN/api/trpc/payment.webhook`
4. Select events: `checkout.session.completed`
5. Copy the `Signing secret` and add to `STRIPE_WEBHOOK_SECRET`

---

## 📁 Project Structure

```
├── src/                    # Frontend (React + Vite)
│   ├── pages/              # Pages
│   ├── sections/           # Sections
│   ├── components/         # Shared components
│   ├── hooks/              # Custom hooks
│   └── contexts/           # Language context
├── api/                    # Backend (tRPC + Hono)
│   ├── routers/            # tRPC routers
│   ├── middleware.ts       # Auth middleware
│   └── router.ts           # Main router
├── db/                     # Database (Drizzle ORM)
│   ├── schema.ts           # Table definitions
│   └── seed.ts             # Seed data
├── contracts/              # Shared types
├── public/                 # Static assets
├── vite.config.ts
├── vercel.json
└── package.json
```

---

## 🛠️ Development Commands

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Type check
npm run check

# Database operations
npm run db:push          # Sync schema
npm run db:seed          # Seed products
```

---

## 🌐 Adding Your Custom Domain

1. Vercel Dashboard → Project → Settings → Domains
2. Add your domain (e.g., `metabotfactory.com`)
3. Follow DNS instructions
4. SSL certificate is auto-generated ✅

---

## 💡 Tips

- **Test mode first**: Use `sk_test_` keys to test payments without real money
- **Go live**: When ready, switch to `sk_live_` keys in production
- **Database**: MySQL is already connected — run `npm run db:seed` to add products
- **Bilingual**: Site supports English/Arabic — click EN/AR in header

---

## 📞 Support

If you encounter issues:
1. Check Vercel deployment logs
2. Verify environment variables are set
3. Ensure database connection is active
4. Test Stripe keys are correct
