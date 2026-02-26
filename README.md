# PopExit MVP

PopExit is a lightweight exit-intent popup builder allowing users to create, deploy, and analyze lead-generation campaigns without coding. It features an integrated dashboard, a live popup builder, and a fast, universal JavaScript script loader for website integration.

## Setup Instructions

1. **Clone the repository**: `git clone <repository_url>`
2. **Install dependencies**: `npm install`
3. **Configure environment**: Copy `.env.example` to `.env.local` and add your Supabase credentials.
4. **Run the development server**: `npm run dev`

## Getting Supabase Keys

If your keys were rotated, you can find your new ones by logging into the Supabase Dashboard, navigating to your Project Settings, and opening the "API" tab. From there, copy the **Project URL** and the **anon key** to update your `.env.local` or Vercel environment variables. For backend admin access, copy the `service_role` key.

## Deployment to Vercel

Push your code to GitHub and connect the repository in the Vercel dashboard. Make sure to populate the Environment Variables section in Vercel with your Supabase credentials before clicking Deploy. Vercel will automatically detect the Next.js framework and configure the build settings.

## Testing the Popup Locally

Open `public/test-site.html` (or serve it locally). In the script tag near the `</head>`, append your real `script_key` generated from the dashboard: `<script src="http://localhost:3000/api/loader?key=YOUR_SCRIPT_KEY"></script>`. Open the HTML file in a browser, move your mouse towards the top of the window, and watch the popup trigger.

## Architecture & Agent Scope Diagram

```mermaid
graph TD
    A1[Agent 1: Architect] -->|Foundation, Stack, Config| Core
    A2[Agent 2: Database] -->|Supabase, RLS, Schema| Supabase[(Supabase)]
    A3[Agent 3: Backend API] -->|API Routes, Validations| Next_API[Next.js API]
    A4[Agent 4: Frontend UI] -->|React, Tailwind, Pages| Next_Pages[Next.js App UI]
    A5[Agent 5: JS Engine] -->|Vanilla JS Generator| Loader[Popup Delivery]
    A6[Agent 6: QA & Integration] -->|Testing, Glue, Review| Complete[Final PopExit]
```
