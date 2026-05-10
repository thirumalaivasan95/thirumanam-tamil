# 🪷 ThirumanamTamil — South Indian Tamil Matrimony Platform

> **உங்கள் இல்லத்தரசி / இல்லத்தரசன் — உங்கள் ஊரிலேயே**
> *Your Life Partner — Right From Your Hometown*

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Prerequisites](#prerequisites)
3. [Local Setup — Step by Step](#local-setup--step-by-step)
4. [Database Setup (PostgreSQL + Prisma)](#database-setup)
5. [Authentication Setup](#authentication-setup)
6. [Environment Variables — Complete Guide](#environment-variables--complete-guide)
7. [Project Structure](#project-structure)
8. [Available Pages & Routes](#available-pages--routes)
9. [API Endpoints](#api-endpoints)
10. [Current Status & What's Left](#current-status--whats-left)
11. [Deployment](#deployment)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, TypeScript) |
| ORM | Prisma 7 (PostgreSQL) |
| Auth | NextAuth.js v4 (Google OAuth + Phone OTP) |
| Styling | Tailwind CSS 3 + Radix UI primitives |
| State | Zustand (global) + TanStack React Query (server) |
| Forms | React Hook Form + Zod validation |
| Animation | Framer Motion 12 |
| Icons | Lucide React + React Icons |

---

## Prerequisites

Before you start, install these on your machine:

| Tool | Version | Download |
|------|---------|----------|
| **Node.js** | 20 LTS+ | https://nodejs.org |
| **PostgreSQL** | 16+ | https://www.postgresql.org/download/windows/ |
| **Git** | Latest | https://git-scm.com |

Optional but recommended:
- **pgAdmin 4** — GUI to manage PostgreSQL
- **VS Code** — with Prisma, Tailwind CSS IntelliSense extensions

---

## Local Setup — Step by Step

### 1. Clone & Install

```bash
cd C:\Users\thiru\Downloads\Project\Matrimony\thirumanam-tamil
npm install
```

### 2. Set up your `.env` file

Copy the `.env` file (already exists) and fill in real values. See the [Environment Variables section](#environment-variables--complete-guide) below for what each value means and where to get it.

### 3. Set up the database

```bash
# Make sure PostgreSQL is running, then:
npx prisma migrate dev --name init
```

This creates all 20 tables in your local PostgreSQL database.

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 — you should see the landing page.

### 6. Dev login (mock OTP)

- Go to `/login`
- Enter any 10-digit number starting with 6-9 (e.g. `9876543210`)
- Enter OTP: **`123456`** (hardcoded for dev)
- You'll be redirected to `/dashboard`

---

## Database Setup

### Install PostgreSQL (Windows)

1. Download from https://www.postgresql.org/download/windows/
2. Run installer — remember the password you set for `postgres` user
3. Default port is `5432`

### Create the database

Open **pgAdmin** or **psql** terminal:

```sql
CREATE DATABASE thirumanam;
```

### Update `.env` with your real connection

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/thirumanam"
```

Replace `YOUR_PASSWORD` with the password you set during PostgreSQL installation.

### Run migrations

```bash
npx prisma migrate dev --name init
```

### Useful Prisma commands

```bash
npx prisma studio          # Opens visual DB browser at localhost:5555
npx prisma migrate dev      # Apply schema changes
npx prisma generate         # Regenerate client after schema changes
npx prisma db push          # Push schema without migration files (prototyping)
npx prisma migrate reset    # WARNING: Drops all data and re-creates
```

---

## Authentication Setup

The app supports **two login methods**. Here's exactly how each works and what you need to configure.

---

### Method 1: Phone + OTP Login

#### How it works (flow)

```
User enters phone → App calls /api/auth/send-otp → OTP sent via SMS
→ User enters 6-digit OTP → App calls NextAuth CredentialsProvider
→ CredentialsProvider verifies OTP → Creates/finds User in DB → Issues JWT
```

#### Current state (DEV MODE)

The OTP is **mocked** — any phone number works with OTP `123456`. No SMS is actually sent.

This is controlled in `src/lib/auth.ts` line 38:

```typescript
// Mock verification for development
if (credentials.otp === "123456") {
  // ... creates user and returns session
}
```

#### To enable REAL OTP (Production)

You need a **Twilio account** with Verify API enabled.

**Step 1: Create Twilio Account**
1. Go to https://www.twilio.com/try-twilio
2. Sign up (free trial gives you $15 credit)
3. Verify your own phone number during signup

**Step 2: Create a Verify Service**
1. Go to Twilio Console → Verify → Services
2. Click "Create new Service"
3. Name it "ThirumanamTamil"
4. Enable SMS channel
5. Copy the **Service SID** (starts with `VA...`)

**Step 3: Get your credentials**
From Twilio Console dashboard, copy:
- **Account SID** (starts with `AC...`)
- **Auth Token** (click to reveal)
- **Verify Service SID** (from step 2)

**Step 4: Update `.env`**

```env
TWILIO_ACCOUNT_SID="AC1234567890abcdef1234567890abcdef"
TWILIO_AUTH_TOKEN="your_auth_token_here"
TWILIO_VERIFY_SERVICE_SID="VA1234567890abcdef1234567890abcdef"
```

**Step 5: Create the OTP API endpoint**

Create file `src/app/api/auth/send-otp/route.ts`:

```typescript
import { NextResponse } from "next/server";
import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(request: Request) {
  const { phoneNumber } = await request.json();

  // Validate Indian phone number
  if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
    return NextResponse.json(
      { success: false, error: "Invalid phone number" },
      { status: 400 }
    );
  }

  try {
    await client.verify.v2
      .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
      .verifications.create({
        to: `+91${phoneNumber}`,
        channel: "sms",
      });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
```

**Step 6: Update the CredentialsProvider in `src/lib/auth.ts`**

Replace the mock OTP check with real Twilio verification:

```typescript
// Replace this block in the authorize() function:

// BEFORE (mock):
if (credentials.otp === "123456") { ... }

// AFTER (real Twilio):
import twilio from "twilio";

const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

// Inside authorize():
const verification = await twilioClient.verify.v2
  .services(process.env.TWILIO_VERIFY_SERVICE_SID!)
  .verificationChecks.create({
    to: `+91${credentials.phoneNumber}`,
    code: credentials.otp,
  });

if (verification.status === "approved") {
  // Find or create user (same code as before)
  let user = await prisma.user.findUnique({
    where: { phoneNumber: credentials.phoneNumber },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        phoneNumber: credentials.phoneNumber,
        isPhoneVerified: true,
        isActive: true,
        role: "USER",
      },
    });
  }

  return { id: user.id, phoneNumber: user.phoneNumber, role: user.role };
}

throw new Error("Invalid OTP");
```

**Step 7: Install Twilio SDK**

```bash
npm install twilio
```

**Step 8: Update LoginForm.tsx**

In `src/components/auth/LoginForm.tsx`, replace the mock API call (line 37-38):

```typescript
// BEFORE:
await new Promise((resolve) => setTimeout(resolve, 1000));

// AFTER:
const res = await fetch("/api/auth/send-otp", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ phoneNumber }),
});
if (!res.ok) throw new Error("Failed to send OTP");
```

> **Cost**: Twilio charges ~₹0.35/SMS in India. Free trial gives ~40 OTPs.

---

### Method 2: Google OAuth Login

#### How it works

```
User clicks "Continue with Google" → Redirected to Google consent screen
→ Google returns email, name, picture → NextAuth creates/finds User in DB
→ JWT issued → User redirected to /dashboard (or /signup/create-profile if new)
```

#### Setup Steps

**Step 1: Go to Google Cloud Console**

1. Visit https://console.cloud.google.com
2. Create a new project (or select existing)
3. Name it "ThirumanamTamil"

**Step 2: Enable Google OAuth API**

1. Go to **APIs & Services** → **Library**
2. Search "Google Identity" or "Google+ API"
3. Click **Enable**

**Step 3: Configure OAuth Consent Screen**

1. Go to **APIs & Services** → **OAuth consent screen**
2. Choose **External** → Create
3. Fill in:
   - App name: `ThirumanamTamil`
   - User support email: your email
   - Authorized domains: `localhost` (for dev), `thirumanamtamil.com` (for prod)
   - Developer contact email: your email
4. Scopes: Add `email`, `profile`, `openid`
5. Test users: Add your own Gmail for testing

**Step 4: Create OAuth Credentials**

1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth client ID**
3. Application type: **Web application**
4. Name: `ThirumanamTamil Web`
5. **Authorized JavaScript origins**:
   ```
   http://localhost:3000
   ```
6. **Authorized redirect URIs**:
   ```
   http://localhost:3000/api/auth/callback/google
   ```
7. Click **Create**
8. Copy the **Client ID** and **Client Secret**

**Step 5: Update `.env`**

```env
GOOGLE_CLIENT_ID="123456789-abcdefg.apps.googleusercontent.com"
GOOGLE_CLIENT_SECRET="GOCSPX-abcdefghijklmnop"
```

> **Important**: The redirect URI MUST be exactly `http://localhost:3000/api/auth/callback/google`. NextAuth generates this automatically.

**For production**, add these additional URIs:
```
https://thirumanamtamil.com
https://thirumanamtamil.com/api/auth/callback/google
```

---

### NextAuth Secret

Generate a strong secret for JWT signing:

```bash
# Run this in terminal:
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Paste the output into `.env`:

```env
NEXTAUTH_SECRET="paste_the_64_character_hex_string_here"
```

---

### Auth File Reference

| File | Purpose |
|------|---------|
| `src/lib/auth.ts` | NextAuth configuration — providers, callbacks, pages |
| `src/app/api/auth/[...nextauth]/route.ts` | NextAuth API handler (GET + POST) |
| `src/components/auth/LoginForm.tsx` | Phone + OTP login UI + Google button |
| `src/components/auth/SignupForm.tsx` | Same flow but for new registrations |
| `src/components/auth/OTPInput.tsx` | 6-box OTP input component |
| `src/components/auth/ProfileWizard.tsx` | 7-step profile creation after signup |
| `src/app/(auth)/layout.tsx` | Split-pane auth layout |
| `src/app/(auth)/login/page.tsx` | Login page |
| `src/app/(auth)/signup/page.tsx` | Signup page |
| `src/app/(auth)/signup/create-profile/page.tsx` | Profile wizard page |

---

## Environment Variables — Complete Guide

Every variable in `.env` explained. Replace `mock-*` values with real ones.

### 🔴 Required for app to work

| Variable | Where to get it | What it does |
|----------|----------------|--------------|
| `DATABASE_URL` | Your PostgreSQL install | Connects Prisma to your database |
| `NEXTAUTH_URL` | Set to `http://localhost:3000` for dev | Tells NextAuth the base URL |
| `NEXTAUTH_SECRET` | Generate with `node -e "..."` (see above) | Signs JWT tokens |
| `GOOGLE_CLIENT_ID` | Google Cloud Console → Credentials | Google OAuth login |
| `GOOGLE_CLIENT_SECRET` | Google Cloud Console → Credentials | Google OAuth login |

### 🟡 Required for specific features

| Variable | Feature | Where to get it |
|----------|---------|----------------|
| `TWILIO_ACCOUNT_SID` | Real SMS OTP | https://twilio.com → Console → Dashboard |
| `TWILIO_AUTH_TOKEN` | Real SMS OTP | Same as above |
| `TWILIO_VERIFY_SERVICE_SID` | Real SMS OTP | Twilio → Verify → Services → Create |
| `CLOUDINARY_CLOUD_NAME` | Photo uploads | https://cloudinary.com → Dashboard |
| `CLOUDINARY_API_KEY` | Photo uploads | Same as above |
| `CLOUDINARY_API_SECRET` | Photo uploads | Same as above |
| `RAZORPAY_KEY_ID` | Payments | https://dashboard.razorpay.com → Settings → API Keys |
| `RAZORPAY_KEY_SECRET` | Payments | Same as above |
| `RAZORPAY_WEBHOOK_SECRET` | Payment verification | Razorpay → Webhooks → Create |
| `UPSTASH_REDIS_REST_URL` | OTP storage, rate limiting, caching | https://upstash.com → Create Redis DB |
| `UPSTASH_REDIS_REST_TOKEN` | Same | Same as above |
| `SENDGRID_API_KEY` | Email notifications | https://sendgrid.com → Settings → API Keys |

### 🟢 Optional (analytics, monitoring, maps)

| Variable | Feature | Where to get it |
|----------|---------|----------------|
| `NEXT_PUBLIC_MAPBOX_TOKEN` | Location maps | https://mapbox.com → Account → Tokens |
| `GOOGLE_MAPS_API_KEY` | Geocoding | Google Cloud Console → APIs → Maps |
| `NEXT_PUBLIC_GA_ID` | Google Analytics | https://analytics.google.com |
| `NEXT_PUBLIC_POSTHOG_KEY` | Product analytics | https://posthog.com |
| `SENTRY_DSN` | Error tracking | https://sentry.io → Create project |
| `OPENAI_API_KEY` | AI bio suggestions | https://platform.openai.com |

---

## Project Structure

```
thirumanam-tamil/
├── prisma/
│   ├── schema.prisma          # 20 models, 17 enums, all relations
│   └── migrations/            # Auto-generated migration files
├── prisma.config.ts           # Prisma v7 config (reads DATABASE_URL)
├── public/
│   ├── manifest.json          # PWA manifest
│   └── robots.txt             # SEO crawler rules
├── src/
│   ├── app/
│   │   ├── (auth)/            # Auth pages (login, signup, create-profile)
│   │   │   ├── layout.tsx     # Split-pane auth layout
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── signup/create-profile/page.tsx
│   │   ├── (dashboard)/       # Protected pages (sidebar layout)
│   │   │   ├── layout.tsx     # Dashboard layout (sidebar + topbar + mobile nav)
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── search/page.tsx
│   │   │   ├── matches/page.tsx
│   │   │   ├── interests/page.tsx
│   │   │   ├── messages/page.tsx
│   │   │   ├── horoscope/page.tsx
│   │   │   ├── subscription/page.tsx
│   │   │   ├── shortlist/page.tsx
│   │   │   ├── settings/page.tsx
│   │   │   ├── profile/edit/page.tsx
│   │   │   └── profile/[profileId]/page.tsx
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts
│   │   │   ├── profiles/route.ts          # GET list, POST create
│   │   │   ├── profiles/[profileId]/route.ts  # GET detail, PUT update
│   │   │   ├── search/route.ts            # GET with filters
│   │   │   ├── matches/route.ts           # GET scored matches
│   │   │   ├── interests/route.ts         # GET list, POST send
│   │   │   ├── interests/[id]/route.ts    # PUT accept/reject, DELETE withdraw
│   │   │   ├── messages/route.ts          # GET conversations, POST send
│   │   │   ├── shortlists/route.ts        # GET list, POST add
│   │   │   └── notifications/route.ts     # GET list, PUT mark-read
│   │   ├── layout.tsx         # Root layout (fonts, providers, SEO meta)
│   │   ├── page.tsx           # Landing page
│   │   ├── globals.css        # CSS variables + base styles
│   │   └── not-found.tsx      # Custom 404 page
│   ├── components/
│   │   ├── auth/              # LoginForm, SignupForm, OTPInput, ProfileWizard
│   │   ├── landing/           # Hero, Stats, Features, Community, CTA, etc.
│   │   ├── layout/            # Navbar, Footer, Sidebar, MobileNav
│   │   └── providers/         # SessionProvider + QueryClientProvider
│   ├── lib/
│   │   ├── auth.ts            # NextAuth config (Google + Phone OTP)
│   │   ├── db.ts              # Prisma client singleton
│   │   ├── matchmaking.ts     # 6-category match scoring algorithm
│   │   ├── profileId.ts       # Profile ID generator (TN-BR-2026-000001)
│   │   ├── utils.ts           # cn() utility (clsx + tailwind-merge)
│   │   └── validations/
│   │       └── profile.ts     # Zod schema for profile wizard (7 steps)
│   ├── store/
│   │   ├── authStore.ts       # Zustand auth state
│   │   └── searchStore.ts     # Zustand search filters
│   └── types/
│       └── profile.ts         # TypeScript interfaces
├── tailwind.config.ts         # Brand colors, fonts, animations
├── next.config.ts             # Image domains, security headers
├── postcss.config.mjs
├── tsconfig.json
└── .env                       # Environment variables (DO NOT commit)
```

---

## Available Pages & Routes

### Public Pages (no login)

| URL | Description |
|-----|-------------|
| `/` | Landing page with hero, stats, features, CTA |
| `/login` | Phone OTP + Google sign in |
| `/signup` | Registration (same auth flow) |
| `/signup/create-profile` | 7-step profile wizard |

### Dashboard Pages (login required)

| URL | Description |
|-----|-------------|
| `/dashboard` | Stats, daily matches, interests, upgrade banner |
| `/search` | Advanced search with sidebar filters |
| `/matches` | Scored matches with tabs (All, Daily, Mutual, Premium) |
| `/interests` | Received & sent interests with Accept/Decline |
| `/messages` | WhatsApp-style chat interface |
| `/horoscope` | 10 Porutham compatibility checker |
| `/subscription` | Pricing tiers (Free, Silver, Gold, Platinum) |
| `/shortlist` | Saved/bookmarked profiles |
| `/profile/edit` | Edit own profile (photos, details, bio) |
| `/profile/[profileId]` | View any profile (tabbed: About, Family, Horoscope) |
| `/settings` | Account, privacy, notifications, delete account |

---

## API Endpoints

| Method | Route | Description |
|--------|-------|-------------|
| GET/POST | `/api/auth/[...nextauth]` | NextAuth handler |
| GET | `/api/profiles` | List profiles (paginated, filtered) |
| POST | `/api/profiles` | Create profile (from wizard) |
| GET | `/api/profiles/[profileId]` | Get profile + record view |
| PUT | `/api/profiles/[profileId]` | Update profile |
| GET | `/api/search` | Advanced search with all filters |
| GET | `/api/matches` | Get scored matches for user |
| GET | `/api/interests` | List received/sent interests |
| POST | `/api/interests` | Send interest to profile |
| PUT | `/api/interests/[id]` | Accept or reject interest |
| DELETE | `/api/interests/[id]` | Withdraw sent interest |
| GET | `/api/messages` | List conversations |
| POST | `/api/messages` | Send a message |
| GET/POST | `/api/shortlists` | List / add shortlisted profiles |
| GET/PUT | `/api/notifications` | List / mark-all-read |

---

## Current Status & What's Left

### ✅ Completed (~45%)

- [x] Prisma schema (20 models, 17 enums, all indexes)
- [x] NextAuth (Google + Phone OTP with mock)
- [x] Login / Signup / Profile wizard pages
- [x] Landing page (8 sections)
- [x] Dashboard with sidebar + mobile nav
- [x] 12 dashboard pages
- [x] 13 API routes
- [x] Matchmaking algorithm (6-category scoring)
- [x] Profile ID system (STATE-COMMUNITY-YEAR-SEQ)
- [x] Tailwind design system (brand colors, animations)
- [x] robots.txt + PWA manifest
- [x] SEO meta tags on all pages

### 🔲 Still Needs Building (~55%)

**High Priority:**
- [ ] Real Twilio OTP integration (see auth section above)
- [ ] Real Google OAuth (see auth section above)
- [ ] Admin panel (dashboard, user management, photo moderation)
- [ ] Razorpay payment integration
- [ ] Cloudinary photo upload pipeline
- [ ] Community SEO landing pages (/community/brahmin, etc.)
- [ ] Blog system

**Medium Priority:**
- [ ] Socket.io real-time messaging
- [ ] Email notifications (SendGrid + React Email templates)
- [ ] Firebase push notifications
- [ ] Horoscope 10 Porutham calculation engine
- [ ] Mapbox location integration
- [ ] i18n Tamil/English toggle (next-intl)

**Lower Priority:**
- [ ] Typesense search index
- [ ] Jest + Playwright testing
- [ ] GitHub Actions CI/CD
- [ ] Docker compose for local dev
- [ ] Rate limiting middleware
- [ ] Content moderation (AI)

---

## Quick Reference: Key Commands

```bash
# Development
npm run dev                    # Start dev server at localhost:3000
npm run build                  # Production build
npm run start                  # Run production build

# Database
npx prisma migrate dev         # Apply schema changes
npx prisma studio              # Visual DB browser
npx prisma generate            # Regenerate client

# Linting
npm run lint                   # ESLint check
```

---

## Deployment

### Frontend → Vercel
```bash
npx vercel deploy --prod
```

### Database → Supabase / Neon.tech
- Create a PostgreSQL instance
- Copy the connection string to `DATABASE_URL`
- Run `npx prisma migrate deploy`

### Environment Variables
Set ALL `.env` variables in Vercel dashboard → Settings → Environment Variables.

**Critical for production:**
- Change `NEXTAUTH_URL` to `https://thirumanamtamil.com`
- Generate a strong `NEXTAUTH_SECRET`
- Use real Google OAuth credentials with production redirect URIs
- Use real Twilio credentials
- Switch Razorpay to live mode

---

## Brand Identity

| Element | Value |
|---------|-------|
| Primary Color | `#C2185B` (Kumkum Red) |
| Secondary Color | `#F9A825` (Turmeric Gold) |
| Accent | `#1A237E` (Deep Indigo) |
| Background | `#FFF8F0` (Jasmine White) |
| Display Font | Yatra One |
| Body Font | Hind Madurai |
| Tamil Font | Noto Sans Tamil |
| Mono Font | JetBrains Mono |

---

*Built with ❤️ in Tamil Nadu, India*
