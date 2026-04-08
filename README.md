<div align="center">

# 🔍 AI GitHub Profile Analyzer

**Analyze any GitHub profile with AI-powered insights, language breakdowns, and a developer personality read.**

![alt text](image-1.png)
![alt text](image-2.png)

</div>

---

## ✨ Features

- 🔎 **Live GitHub Profile Fetch** — Pulls real-time data: repos, followers, languages, stars
- 🤖 **AI-Powered Insights** — Gemini 2.5 Flash analyzes the profile and generates a summary, strengths, roast, and learning suggestion
- 📊 **Language Breakdown** — Visual language usage bars calculated from actual repo byte counts
- 📁 **Top Repositories** — Displays top starred repos with language tags and live GitHub links
- 💾 **Download Profile Card** — Export your profile card as a PNG using html2canvas
- ⚡ **Optimistic UX** — Profile loads instantly while AI insights load in the background
- 🌑 **Dark UI** — Clean dark theme built entirely with Tailwind CSS utility classes

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI components and state management |
| **Vite** | Build tool and dev server |
| **Tailwind CSS** | All styling — zero custom CSS |
| **GitHub REST API** | Fetching user data, repos, and languages |
| **Gemini 2.0 Flash API** | AI-generated developer insights |
| **Recharts** | Language usage visualization |
| **html2canvas** | Profile card PNG export |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- A GitHub Personal Access Token → [Generate here](https://github.com/settings/tokens) (select `public_repo` scope)
- A Gemini API Key → [Get here](https://aistudio.google.com) (free, no credit card)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/sauravksingh/github-ai-analyzer.git
cd github-ai-analyzer

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local
```

### Environment Variables

Create a `.env.local` file in the root directory:

```env
VITE_GITHUB_TOKEN=ghp_your_github_token_here
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

> ⚠️ Never commit `.env.local` to Git. It's already in `.gitignore`.

### Run the app

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx      # Username input + search trigger
│   ├── ProfileCard.jsx    # Avatar, bio, stats, language bars
│   ├── RepoList.jsx       # Top repositories grid
│   └── AIInsights.jsx     # Gemini AI summary card
├── services/
│   ├── github.js          # All GitHub API calls
│   └── gemini.js          # Gemini prompt + response parsing
└── App.jsx                # State management + orchestration
```

---

## 🧠 How It Works

```
User enters username
       ↓
GitHub API called (user + repos in parallel via Promise.all)
       ↓
Languages fetched across top 6 repos
       ↓
Profile card renders immediately
       ↓
Gemini API called in background (non-blocking)
       ↓
AI insights card fills in when ready
```

The key design decision: **AI loads non-blocking**. The profile appears in ~300ms while Gemini thinks in the background. This makes the app feel significantly faster than waiting for AI before showing anything.

---

## 🔑 API Details

### GitHub REST API
- Base URL: `https://api.github.com`
- Auth: Bearer token in headers
- Rate limit: 5,000 requests/hour (authenticated)
- Endpoints used: `/users/{username}`, `/users/{username}/repos`, `/repos/{username}/{repo}/languages`

### Gemini API
- Model: `gemini-2.0-flash` (free tier)
- Rate limit: 15 requests/minute
- Prompt instructs Gemini to return strict JSON — no markdown, no extra text
- Response is parsed with `JSON.parse()` after stripping any code fences

---

## 📦 Deployment

### Deploy to Vercel (recommended)

```bash
npm install -g vercel
vercel
```

Then add your environment variables in Vercel dashboard:
**Project Settings → Environment Variables → Add:**
- `VITE_GITHUB_TOKEN`
- `VITE_GEMINI_API_KEY`

Redeploy after adding env vars.

---

## 🤝 Contributing

Pull requests are welcome. For major changes, open an issue first.

1. Fork the repo
2. Create your branch: `git checkout -b feature/your-feature`
3. Commit: `git commit -m 'Add your feature'`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

<div align="center">

Built by [Saurav Singh](https://sauravksingh.in) · [Portfolio](https://sauravksingh.in) · [LinkedIn](https://linkedin.com/in/sauravksingh)

⭐ Star this repo if you found it useful!

</div>