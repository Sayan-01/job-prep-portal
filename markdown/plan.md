# ANTIGRAVITY CAREER PLATFORM
## Project Architecture Document
**Next.js  |  Node.js + Express  |  MongoDB**
Version 1.0  •  2026

---

## Expected Structure

**Frontend:**
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI
- React Hook Form
- Zod (client validation)

**Backend:**
- Express.js
- TypeScript
- Mongoose
- MongoDB Atlas
- JWT authentication

**Architecture:**
- Monorepo using Turborepo
- Subdomain structure:
  - `domain.com` → Marketing site (`apps/site` — Astro + TypeScript)
  - `app.domain.com` → Main SaaS app (`apps/web` — Next.js)
  - `api.domain.com` → Express API (`apps/api` — Express)
- Free-tier friendly infrastructure
- Deploy `apps/site` and `apps/web` on Vercel
- Deploy `apps/api` on Railway / Render (free tier)
- MongoDB Atlas free tier (M0)

**Monorepo Folder Structure:**
```
antigravity/
├── turbo.json
├── package.json
├── apps/
│   ├── site/          ← domain.com        (Astro — marketing & landing)
│   ├── web/           ← app.domain.com    (Next.js — SaaS dashboard)
│   └── api/           ← api.domain.com    (Express — backend)
└── packages/
    ├── types/         ← @repo/types
    ├── validation/    ← @repo/validation
    ├── ui/            ← @repo/ui
    ├── ai-prompts/    ← @repo/ai-prompts
    └── config/        ← @repo/config
```

---

## 1. Roles & Permissions

The system has two user roles, each with different levels of access:

| Role | Description | Key Capabilities |
|------|-------------|-----------------|
| Pro User | Paid subscriber | Full AI feature access, higher usage limits, priority AI model |
| Free User | Registered user | Limited AI usage per month, access to core features with caps |

### Permission Matrix

| Feature | No Account | Free User | Pro User |
|---------|-----------|----------|---------|
| View landing page & pricing | Yes | Yes | Yes |
| Register / Login | Yes | Yes | Yes |
| Upload resume & match with JD | No | Yes (3/month) | Yes (50/month) |
| View match result history | No | Yes | Yes |
| Generate interview questions | No | Yes (2/month) | Yes (30/month) |
| View interview prep library | No | Yes | Yes |
| Generate ATS resume | No | Yes (1/month) | Yes (20/month) |
| Edit & export ATS resume | No | Yes | Yes |
| View own usage stats | No | Yes | Yes |
| Upgrade to Pro | No | Yes | — |
| Cancel subscription | No | No | Yes |

---

## 2. Pages & URLs

### 2.1 Public Pages — `domain.com` (apps/site — Astro)

| Page Name | URL | Access | Description |
|-----------|-----|--------|-------------|
| Home | domain.com/ | Public | Landing page with features, pricing, CTA |
| Pricing | domain.com/pricing | Public | Free vs Pro plan comparison |
| Blog | domain.com/blog | Public | Career tips, resume guides, articles |
| Blog Post | domain.com/blog/:slug | Public | Single blog post |

### 2.2 Auth Pages — `app.domain.com` (apps/web — Next.js)

| Page Name | URL | Access | Description |
|-----------|-----|--------|-------------|
| Login | app.domain.com/login | Guest | User login form |
| Register | app.domain.com/register | Guest | Create a new account |

### 2.3 Dashboard Pages — `app.domain.com` (apps/web — Next.js)

| Page Name | URL | Access | Description |
|-----------|-----|--------|-------------|
| Dashboard | app.domain.com/dashboard | Auth | Overview of recent activity and usage |
| Resume Match | app.domain.com/dashboard/resume | Auth | Upload resume + JD, view AI match score |
| Match Result | app.domain.com/dashboard/resume/:id | Auth | Single match result detail view |
| Match History | app.domain.com/dashboard/resume/history | Auth | All past resume match results |
| Interview Generator | app.domain.com/dashboard/interview | Auth | Generate interview question sets |
| Interview Prep | app.domain.com/dashboard/interview/:id | Auth | Practice page for a specific question set |
| Interview History | app.domain.com/dashboard/interview/history | Auth | All past generated interview sets |
| ATS Resume Builder | app.domain.com/dashboard/ats | Auth | Upload resume + JD, generate ATS version |
| ATS Result | app.domain.com/dashboard/ats/:id | Auth | View, edit and export ATS resume |
| ATS History | app.domain.com/dashboard/ats/history | Auth | All past ATS-enhanced resumes |
| Usage & Limits | app.domain.com/dashboard/usage | Auth | Current month token and feature usage |
| Profile | app.domain.com/dashboard/profile | Auth | Edit personal info and preferences |
| Billing | app.domain.com/dashboard/billing | Auth | Upgrade to Pro, manage subscription |

---

## 3. API Endpoints

Base URL: `api.domain.com`

### 3.1 Authentication

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/auth/register | Public | Register a new user |
| POST | /api/auth/login | Public | Login, returns JWT in HttpOnly cookie |
| POST | /api/auth/logout | Authenticated | Clear auth cookie, logout user |
| GET | /api/auth/me | Authenticated | Get current logged-in user info |

### 3.2 Users

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/users/:id | Self | Get own user profile by ID |
| PUT | /api/users/:id | Self | Update own profile |
| DELETE | /api/users/:id | Self | Delete own account |

### 3.3 Resume Match

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/resume/match | Authenticated | Upload resume file + JD, trigger AI match |
| GET | /api/resume/match | Authenticated | Get all past match results for current user |
| GET | /api/resume/match/:id | Authenticated | Get single match result by ID |
| DELETE | /api/resume/match/:id | Authenticated | Delete a match result |

### 3.4 Interview Generator

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/interview/generate | Authenticated | Generate interview questions from JD |
| GET | /api/interview | Authenticated | Get all interview sets for current user |
| GET | /api/interview/:id | Authenticated | Get single interview question set |
| DELETE | /api/interview/:id | Authenticated | Delete an interview set |

### 3.5 ATS Resume Builder

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/ats/enhance | Authenticated | Upload resume + JD, generate ATS resume |
| GET | /api/ats | Authenticated | Get all ATS results for current user |
| GET | /api/ats/:id | Authenticated | Get single ATS resume result |
| PUT | /api/ats/:id | Authenticated | Save user edits to ATS resume sections |
| DELETE | /api/ats/:id | Authenticated | Delete an ATS result |

### 3.6 Usage & Limits

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | /api/usage | Authenticated | Get current month usage for logged-in user |

### 3.7 Billing & Subscription

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | /api/billing/checkout | Authenticated | Create Stripe checkout session |
| POST | /api/billing/webhook | Public (Stripe) | Handle Stripe subscription events |
| GET | /api/billing/status | Authenticated | Get current subscription status |
| POST | /api/billing/cancel | Authenticated | Cancel Pro subscription |

---

## 4. User Flows

### 4.1 Free User — Register & Resume Match

```
Guest visits domain.com/
  → Clicks 'Get Started' → app.domain.com/register
  → Creates account → role = 'free'
  → Redirected to app.domain.com/dashboard
  → Clicks 'Resume Match' → /dashboard/resume
  → Uploads PDF/DOC resume + pastes Job Description
  → System checks usage limit (free: 3/month)
  → If limit reached → prompt to upgrade at /dashboard/billing
  → AI extracts resume text → calculates match score
  → Returns: score, strengths, missing skills, improvement tips
  → Redirected to /dashboard/resume/:id (full result view)
  → Result saved to history at /dashboard/resume/history
```

### 4.2 Free User — Upgrade to Pro

```
Free user hits usage limit on any AI feature
  → Sees "Upgrade to Pro" prompt
  → Goes to /dashboard/billing or domain.com/pricing
  → Reviews Free vs Pro plan comparison
  → Clicks 'Upgrade to Pro'
  → POST api.domain.com/api/billing/checkout
  → Stripe Checkout session created
  → Redirected to Stripe hosted payment page
  → Completes payment
  → Stripe webhook → POST /api/billing/webhook
  → User tier updated to 'pro' in DB
  → Redirected to /dashboard with Pro limits active
```

### 4.3 Pro User — Generate Interview Questions

```
Pro user logs in → app.domain.com/dashboard
  → Clicks 'Interview Generator' → /dashboard/interview
  → Fills form: job title, JD, difficulty, focus areas
    (Technical / Behavioral / Scenario-based)
  → Submits → usage gate checked (pro: 30/month)
  → AI generates categorised question set
  → Saved to DB → redirected to /dashboard/interview/:id
  → Dedicated prep page shows questions in tabs
  → Hints and expected answers collapsible per question
  → User practises by toggling answers
  → All sets accessible at /dashboard/interview/history
```

### 4.4 User — Generate ATS Resume

```
User logs in → app.domain.com/dashboard
  → Clicks 'ATS Builder' → /dashboard/ats
  → Uploads existing resume + pastes target JD
  → System checks usage limit for tier
  → AI analyses resume against JD
  → Returns structured ATS resume:
    summary, experience bullets, skills, education
  → Redirected to /dashboard/ats/:id
  → User edits each section inline in UI
  → Saves edits → PUT /api/ats/:id
  → Exports as PDF (client-side)
  → All results at /dashboard/ats/history
```

### 4.5 User — View Usage Dashboard

```
User logs in → app.domain.com/dashboard
  → Sees usage summary widget on homepage
  → Clicks 'View Usage' → /dashboard/usage
  → Current month stats shown:
    Resume matches used / limit
    Interview sets used / limit
    ATS enhancements used / limit
    Total tokens consumed
  → If free tier → upgrade prompt shown
  → If pro tier → tokens and reset date shown
```

### 4.6 Pro User — Cancel Subscription

```
Pro user goes to /dashboard/billing
  → Sees active subscription details and renewal date
  → Clicks 'Cancel Plan'
  → Confirmation modal shown
  → Confirms → POST api.domain.com/api/billing/cancel
  → Stripe subscription set to cancel at period end
  → User retains Pro access until currentPeriodEnd
  → After period ends → role reverts to 'free'
  → Confirmation email sent
```

---

## 5. Database Schema (MongoDB)

Collections and their fields. MongoDB uses documents (JSON-like objects) instead of relational tables.

### 5.1 users

| Field | Type | Notes |
|-------|------|-------|
| _id | ObjectId | Auto-generated primary key |
| name | String | Full name |
| email | String | Unique, required, lowercase |
| password | String | Bcrypt hashed |
| role | String | Enum: pro \| free |
| stripeCustomerId | String | Stripe customer ID, nullable |
| subscriptionStatus | String | Enum: active \| cancelled \| none |
| createdAt | Date | Auto timestamp |

### 5.2 resumeMatches

| Field | Type | Notes |
|-------|------|-------|
| _id | ObjectId | Auto-generated |
| userId | ObjectId | Ref: users._id |
| fileName | String | Uploaded file name |
| rawResumeText | String | Extracted text from PDF/DOC |
| jobDescription | String | Pasted JD text |
| contentHash | String | MD5 hash for cache dedup |
| score | Number | AI match score 0–100 |
| strengths | Array | List of matching strength strings |
| missingSkills | Array | Skills in JD not found in resume |
| improvementTips | Array | Actionable improvement suggestions |
| summary | String | 2-sentence AI executive summary |
| tokensUsed | Number | Total tokens consumed by AI call |
| createdAt | Date | Auto timestamp |

### 5.3 interviewSets

| Field | Type | Notes |
|-------|------|-------|
| _id | ObjectId | Auto-generated |
| userId | ObjectId | Ref: users._id |
| jobTitle | String | Target job title |
| jobDescription | String | JD used for generation |
| difficulty | String | Enum: junior \| mid \| senior |
| focusAreas | Array | Enum values: technical \| behavioral \| scenario |
| questions | Object | Nested: { technical[], behavioral[], scenario[] } |
| questions.*.question | String | The interview question text |
| questions.*.hint | String | Guidance hint for answering |
| questions.*.expectedAnswer | String | Model answer from AI |
| tokensUsed | Number | Total tokens consumed |
| createdAt | Date | Auto timestamp |

### 5.4 atsResumes

| Field | Type | Notes |
|-------|------|-------|
| _id | ObjectId | Auto-generated |
| userId | ObjectId | Ref: users._id |
| originalResumeText | String | Raw extracted text from upload |
| jobDescription | String | Target JD text |
| summary | String | AI-generated professional summary |
| experience | Array | Array of { company, role, bullets[] } objects |
| skills | Array | List of ATS-optimised skill strings |
| education | Array | Array of { institution, degree, year } objects |
| certifications | Array | List of certification strings |
| tokensUsed | Number | Total tokens consumed |
| createdAt | Date | Auto timestamp |
| updatedAt | Date | Updated when user edits sections |

### 5.5 usage

| Field | Type | Notes |
|-------|------|-------|
| _id | ObjectId | Auto-generated |
| userId | ObjectId | Ref: users._id, indexed |
| month | String | Format: YYYY-MM e.g. 2026-03 |
| resumeMatches | Number | Count used this month, default 0 |
| interviewSets | Number | Count used this month, default 0 |
| atsEnhancements | Number | Count used this month, default 0 |
| tokensUsed | Number | Cumulative tokens this month |
| createdAt | Date | Auto timestamp |

*Unique compound index on `{ userId, month }` — one document per user per month.*

### 5.6 subscriptions

| Field | Type | Notes |
|-------|------|-------|
| _id | ObjectId | Auto-generated |
| userId | ObjectId | Ref: users._id |
| stripeSubscriptionId | String | Stripe subscription object ID |
| stripePriceId | String | Stripe price/plan ID |
| status | String | Enum: active \| cancelled \| past_due \| trialing |
| currentPeriodStart | Date | Billing period start |
| currentPeriodEnd | Date | Billing period end / renewal date |
| cancelledAt | Date | Nullable, set on cancellation |
| createdAt | Date | Auto timestamp |

### 5.7 aiJobs

| Field | Type | Notes |
|-------|------|-------|
| _id | ObjectId | Auto-generated |
| userId | ObjectId | Ref: users._id |
| feature | String | Enum: resume-match \| interview-gen \| ats-enhance |
| status | String | Enum: pending \| completed \| failed |
| model | String | AI model used e.g. claude-haiku-4-5 |
| inputTokens | Number | Tokens in prompt |
| outputTokens | Number | Tokens in response |
| totalTokens | Number | inputTokens + outputTokens |
| durationMs | Number | AI call duration in milliseconds |
| error | String | Error message if status = failed, nullable |
| createdAt | Date | Auto timestamp |