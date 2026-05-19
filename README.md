# X-Press

A Twitter/X-like SNS web application built with React + Vite and Supabase.

## Tech Stack

- **Frontend**: React 18 + Vite 5
- **Backend / Auth / DB**: Supabase (PostgreSQL + Auth + Realtime)
- **Deployment**: GitHub Pages via GitHub Actions
- **Styling**: Custom CSS with X/Twitter dark theme

## Features

- Email/password authentication (login & signup)
- Real-time post feed (all users' posts, live updates)
- Post creation with 280-character limit and live counter
- Username display and relative timestamps (e.g. "3分前")
- Responsive layout — works on mobile and desktop

---

## Setup

### 1. Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com) and create a new project.
2. In the **SQL Editor**, paste and run the contents of `supabase-setup.sql`.
3. In **Authentication → Providers**, make sure **Email** is enabled.  
   (Optionally disable "Confirm email" for easier local testing.)

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and fill in your Supabase project credentials:

```
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

You can find these in your Supabase project under **Settings → API**.

### 3. Install and Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173/x-press/](http://localhost:5173/x-press/) in your browser.

---

## GitHub Pages Deployment

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/x-press.git
git push -u origin main
```

### 2. Add GitHub Secrets

In your GitHub repository, go to **Settings → Secrets and variables → Actions** and add:

| Secret Name             | Value                                  |
|-------------------------|----------------------------------------|
| `VITE_SUPABASE_URL`     | Your Supabase project URL              |
| `VITE_SUPABASE_ANON_KEY`| Your Supabase anon/public key          |

### 3. Enable GitHub Pages

Go to **Settings → Pages** and set:
- **Source**: GitHub Actions

The workflow in `.github/workflows/deploy.yml` will automatically build and deploy on every push to `main`.

Your app will be live at:  
`https://YOUR_USERNAME.github.io/x-press/`

---

## Security Notes

- `.env` is in `.gitignore` — credentials are never committed
- Only `.env.example` (with placeholder values) is tracked by git
- Row Level Security (RLS) is enabled on the `posts` table
- The Supabase anon key is safe to expose in frontend code — RLS policies enforce access control

---

## Project Structure

```
x-press/
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions CI/CD
├── src/
│   ├── components/
│   │   ├── Auth.jsx          # Login / Signup
│   │   ├── Feed.jsx          # Post feed with realtime
│   │   ├── Header.jsx        # Sidebar with user info & logout
│   │   └── PostForm.jsx      # New post form
│   ├── lib/
│   │   └── supabase.js       # Supabase client
│   ├── App.jsx               # Root component, auth state
│   ├── App.css               # Dark theme styles
│   └── main.jsx              # React entry point
├── .env.example              # Template for environment variables
├── .gitignore
├── index.html
├── package.json
├── supabase-setup.sql        # SQL to run in Supabase
└── vite.config.js
```
