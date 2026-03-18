# Design AI Critic - Walmart Brand Compliance Tool

A premium SaaS-style web application for analyzing UI designs and websites with AI-powered UX feedback and Walmart brand compliance checking.

![Design AI Critic](https://img.shields.io/badge/Status-Production%20Ready-success)
![License](https://img.shields.io/badge/License-MIT-blue)
![AI](https://img.shields.io/badge/AI-Gemini%20(FREE)-green)

## 🚀 Quick Start - Choose Your Path

### 🆕 New to Coding? (No Terminal Needed!)
**👉 Start here:** [`NO_TERMINAL_GUIDE.md`](NO_TERMINAL_GUIDE.md) ⭐ **RECOMMENDED**

- ✅ No terminal commands required
- ✅ Use web interfaces only (GitHub + Vercel)
- ✅ Step-by-step with screenshots described
- ✅ Perfect for complete beginners
- ⏱️ **45 minutes to deployment**

**Also print:** [`SIMPLE_CHECKLIST.md`](SIMPLE_CHECKLIST.md) (check off each step!)

### 💻 Comfortable with Terminal?
**👉 Start here:** [`VISUAL_WALKTHROUGH.md`](VISUAL_WALKTHROUGH.md)

- ✅ Uses terminal commands (npm, vercel CLI)
- ✅ Faster deployment process
- ✅ Detailed explanations
- ⏱️ **30 minutes to deployment**

### 🎯 Not Sure Which to Use?
**👉 Read this first:** [`START_HERE.md`](START_HERE.md)

Helps you choose the right guide based on your experience level.

---

## ⚡ What You Get

**Get started in 45 minutes with Google Gemini (completely FREE):**

1. **Get FREE API key:** https://aistudio.google.com/app/apikey (no credit card!)
2. **Follow guide:** Choose your path above
3. **Deploy:** GitHub + Vercel (both free!)
4. **Analyze:** 1,500 designs per day for $0

**Free Tier Limits:**
- ✅ 15 requests per minute
- ✅ 1,500 requests per day
- ✅ $0 cost forever
- ✅ No credit card required

## Features

### ✨ Core Capabilities

- **📸 Image Upload Analysis** - Drag and drop UI screenshots for instant analysis
- **🌐 Website URL Analysis** - Enter any URL to capture and analyze live websites
- **🎯 UX Score** - Get an overall UX quality score (0-10) with visual feedback
- **🏪 Walmart Brand Compliance** - Automated checking against Walmart design guidelines
- **♿ Accessibility Analysis** - WCAG compliance and contrast ratio checking
- **📊 Visual Hierarchy Review** - AI-powered analysis of content organization
- **🎨 Layout Analysis** - Grid systems, spacing, and alignment evaluation
- **💡 AI Suggestions** - Actionable improvement recommendations
- **🗺️ UX Heatmap** - Visual overlay showing problem areas (low contrast, clutter, weak hierarchy)

### 🎨 Design

- Modern SaaS interface inspired by Linear, Vercel, and Notion
- Clean layout with generous whitespace
- Rounded cards with soft shadows
- Inter font typography
- Neutral gray palette with blue accents
- Fully responsive design
- Smooth animations with Motion (Framer Motion)

### 🏗️ Architecture

**Frontend:**
- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS v4 for styling
- Recharts for data visualization
- Motion for animations
- Radix UI components

**Backend (See Implementation Guides):**
- Node.js/TypeScript or Python/FastAPI
- OpenAI GPT-4 Vision or Anthropic Claude
- Puppeteer for website screenshots
- RESTful API architecture

## Quick Start

### Frontend Only (Demo Mode)

The application works in demo mode with mock data out of the box:

1. **Try it now** - Upload an image or enter a URL
2. **See mock analysis** - AI-powered feedback simulation
3. **Explore features** - All UI components are functional

### With Backend (Full AI Power)

To enable real AI analysis:

1. **Read the deployment guides:**
   - 📘 `DEPLOYMENT_QUICKSTART.md` - Get running in 30 minutes
   - 📗 `BACKEND_IMPLEMENTATION_GUIDE.md` - Comprehensive backend guide

2. **Choose your stack:**
   - **Vercel** (Serverless) - Easiest, $0-20/month
   - **Railway** (Full Backend) - Simple, $5+/month
   - **AWS Lambda** (Scalable) - Complex, usage-based
   - **Docker** (Any Cloud) - Flexible, varies

3. **Set up AI service:**
   - Get OpenAI API key: https://platform.openai.com
   - OR Anthropic API key: https://console.anthropic.com

4. **Deploy backend:**
   ```bash
   # See DEPLOYMENT_QUICKSTART.md for detailed steps
   vercel deploy
   # or
   railway up
   ```

5. **Update frontend:**
   ```typescript
   // In /src/app/pages/analyze-design.tsx
   const USE_MOCK = false; // Enable real API
   ```

## Project Structure

```
/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── analysis-dashboard.tsx      # Main analysis display
│   │   │   ├── upload-panel.tsx            # Image/URL upload UI
│   │   │   ├── ux-score-card.tsx           # Circular score indicator
│   │   │   ├── walmart-compliance-card.tsx # Brand compliance results
│   │   │   ├── insight-card.tsx            # Feedback cards
│   │   │   ├── suggestions-card.tsx        # AI recommendations
│   │   │   ├── heatmap-overlay.tsx         # UX issue visualization
│   │   │   ├── dashboard-layout.tsx        # Main layout wrapper
│   │   │   └── ui/                         # Radix UI components
│   │   ├── pages/
│   │   │   ├── dashboard.tsx               # Home page
│   │   │   ├── analyze-design.tsx          # Main analysis page
│   │   │   └── history.tsx                 # Analysis history
│   │   ├── config/
│   │   │   └── api.ts                      # API configuration
│   │   ├── routes.tsx                      # React Router setup
│   │   └── App.tsx                         # Root component
│   └── styles/
│       ├── fonts.css                       # Inter font import
│       ├── theme.css                       # Design tokens
│       └── tailwind.css                    # Tailwind setup
├── DEPLOYMENT_QUICKSTART.md               # 30-min deployment guide
├── BACKEND_IMPLEMENTATION_GUIDE.md        # Full backend guide
└── README.md                              # This file
```

## API Reference

### POST /api/analyze-design

Analyzes a UI design or website screenshot.

**Request:**
```typescript
{
  type: "image" | "url",
  data: string,  // base64 image or URL
  options: {
    checkWalmartCompliance: boolean,
    analyzeAccessibility: boolean,
    generateHeatmap: boolean
  }
}
```

**Response:**
```typescript
{
  uxScore: number,              // 0-10
  hierarchyFeedback: string,
  accessibilityFeedback: string,
  layoutFeedback: string,
  walmartBrandCompliance: {
    score: number,              // 0-100
    compliant: boolean,
    issues: string[]
  },
  suggestions: string[],
  heatmapAreas: Array<{
    type: "low-contrast" | "cluttered" | "weak-hierarchy",
    x: number,                  // percentage
    y: number,                  // percentage
    width: number,              // percentage
    height: number              // percentage
  }>,
  screenshot?: string          // base64 (for URL analysis)
}
```

## Walmart Brand Guidelines Reference

The AI checks for compliance with:

| Guideline | Requirement |
|-----------|-------------|
| **Primary Color** | #0071DC (Walmart Blue) |
| **Secondary Color** | #FFC220 (Yellow/Gold) |
| **Tertiary Color** | #004F9A (Dark Blue) |
| **Typography** | Bogle font family |
| **Spacing** | 8px base grid system |
| **Logo** | Walmart Spark visible |
| **Buttons** | Rounded corners, Walmart Blue primary |
| **Accessibility** | WCAG AA minimum |

## Technology Stack

### Frontend
- **Framework:** React 18.3.1
- **Language:** TypeScript
- **Routing:** React Router 7
- **Styling:** Tailwind CSS 4.1
- **UI Components:** Radix UI
- **Charts:** Recharts
- **Animation:** Motion (Framer Motion)
- **Icons:** Lucide React
- **Build Tool:** Vite 6

### Backend (Optional)
- **Runtime:** Node.js 20+ or Python 3.11+
- **Framework:** Express or FastAPI
- **AI Service:** Google Gemini (FREE), OpenAI GPT-4o, or Anthropic Claude
- **Screenshots:** Puppeteer or Playwright
- **Image Processing:** Sharp (Node) or Pillow (Python)

## AI Service Comparison

| Feature | Gemini (FREE) ⭐ | GPT-4 Vision | Claude 3.5 |
|---------|------------------|--------------|------------|
| **Cost** | **$0 (FREE!)** | $0.01-0.05/analysis | $0.015-0.04/analysis |
| **Rate Limit** | 15/min, 1,500/day | Pay-as-you-go | Pay-as-you-go |
| **Credit Card** | ❌ Not needed | ✅ Required | ✅ Required |
| **Quality** | ✅ Excellent | ✅ Excellent | ✅ Excellent |
| **Speed** | ⚡ 2-4s | 3-5s | 2-4s |
| **Setup** | ✅ Very Easy | Medium | Medium |
| **Best For** | Getting started, demos | Production scale | High accuracy |

**Recommendation:** Start with **Gemini (FREE)** → Scale to paid if needed

## Deployment Options

| Platform | Difficulty | Cost | Best For |
|----------|-----------|------|----------|
| **Vercel** | Easy | $0-20/mo | Quick start, serverless |
| **Railway** | Easy | $5+/mo | Full backend, no limits |
| **Render** | Medium | $7+/mo | Persistent servers |
| **AWS Lambda** | Hard | Usage | Enterprise scale |
| **Docker** | Medium | Varies | Full control |

See `DEPLOYMENT_QUICKSTART.md` for step-by-step instructions.

## Cost Estimation

### AI API Costs

**Google Gemini (FREE) ⭐ Recommended:**
- FREE tier: 1,500 requests/day
- Cost: **$0** (no credit card required!)
- Perfect for: Getting started, demos, small-scale production

**OpenAI GPT-4o:**
- ~$0.01-0.05 per analysis
- 1,000 analyses/month: $10-50
- Perfect for: High-volume production

**Anthropic Claude 3.5:**
- ~$0.015-0.04 per analysis
- 1,000 analyses/month: $15-40
- Perfect for: High accuracy needs

### Hosting Costs

- **Vercel Free Tier:** $0/month (perfect with Gemini!)
- **Railway:** $5+/month
- **Small scale (100-500/mo):** $0-10
- **Medium scale (1,000-5,000/mo):** $20-50
- **Large scale (10,000+/mo):** $100-500

### Total Cost Examples

**Starter (Gemini + Vercel Free):**
- AI: $0
- Hosting: $0
- **Total: $0/month** 🎉

**Small Business (Gemini + Vercel):**
- AI: $0
- Hosting: $20/month (Vercel Pro)
- **Total: $20/month**

**Growing (GPT-4 + Vercel):**
- AI: $30-50/month
- Hosting: $20/month
- **Total: $50-70/month**

## Development

### Local Development

```bash
# Frontend (already running in Figma Make)
npm run dev

# Backend (see BACKEND_IMPLEMENTATION_GUIDE.md)
cd server
npm install
OPENAI_API_KEY=sk-... npm start
```

### Enable Real API

Update `/src/app/pages/analyze-design.tsx`:

```typescript
const USE_MOCK = false; // Change from true to false
```

### Environment Variables

```env
# Backend
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...
PORT=3001

# Frontend (optional)
VITE_API_URL=https://your-api.com
```

## Features Roadmap

### Phase 1 (Current)
- ✅ Image upload analysis
- ✅ Website URL analysis
- ✅ UX scoring
- ✅ Walmart brand compliance
- ✅ Accessibility checking
- ✅ AI suggestions
- ✅ Heatmap visualization

### Phase 2 (Future)
- [ ] User authentication
- [ ] Analysis history storage
- [ ] PDF export
- [ ] Mobile vs Desktop analysis
- [ ] Competitor comparison
- [ ] Custom brand guidelines
- [ ] Team collaboration
- [ ] API access

### Phase 3 (Advanced)
- [ ] Video analysis
- [ ] Real-time website monitoring
- [ ] A/B testing suggestions
- [ ] Design system generation
- [ ] Automated testing integration

## Support

- 📧 Email: support@designaicritic.com
- 💬 Discord: [Join our community]
- 📖 Docs: See markdown files in this repo
- 🐛 Issues: GitHub Issues

## License

MIT License - feel free to use for commercial projects.

## Credits

- UI Components: [Radix UI](https://radix-ui.com)
- Icons: [Lucide](https://lucide.dev)
- Charts: [Recharts](https://recharts.org)
- Animation: [Motion](https://motion.dev)
- AI: [OpenAI](https://openai.com) / [Anthropic](https://anthropic.com)

---

**Ready to deploy?** Start with `DEPLOYMENT_QUICKSTART.md` →

**Need help?** Read `BACKEND_IMPLEMENTATION_GUIDE.md` →

**Questions?** Open an issue or contact support.