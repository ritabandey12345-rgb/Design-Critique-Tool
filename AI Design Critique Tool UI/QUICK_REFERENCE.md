# Quick Reference Guide

## 🚀 Get Started in 15 Minutes (FREE)

### 1. Get Gemini API Key (2 min)
```
Visit: https://aistudio.google.com/app/apikey
Click: "Get API Key"
Copy: AIza...your-key
No credit card needed! ✅
```

### 2. Install Package (1 min)
```bash
npm install @google/generative-ai
```

### 3. Create API Endpoint (5 min)
Create `/api/analyze-design.ts` - see `GEMINI_FREE_SETUP_GUIDE.md`

### 4. Deploy to Vercel (5 min)
```bash
vercel deploy
vercel env add GEMINI_API_KEY
vercel --prod
```

### 5. Enable in Frontend (2 min)
```typescript
// /src/app/pages/analyze-design.tsx
const USE_MOCK = false;
```

**Done! 🎉 Now analyzing 1,500 designs/day for FREE!**

---

## 📚 Documentation Quick Links

| Guide | Purpose | Time |
|-------|---------|------|
| **GEMINI_FREE_SETUP_GUIDE.md** | FREE AI setup | 15 min |
| **DEPLOYMENT_QUICKSTART.md** | Quick deployment | 30 min |
| **BACKEND_IMPLEMENTATION_GUIDE.md** | Full backend | 2-4 hrs |
| **WALMART_BRAND_GUIDELINES_UPDATE.md** | Update guidelines | Variable |
| **BRAND_CENTER_ACCESS_GUIDE.md** | Access brand center | Variable |
| **SETUP_COMPLETE.md** | Overview | 5 min read |

---

## 🎯 Current Status

### ✅ What's Working Now:
- Full UI (all components)
- Image upload (drag & drop)
- URL input (tab interface)
- Mock AI analysis
- Walmart compliance display
- Animations & transitions
- Responsive design

### 🔄 To Enable Real AI:
1. Choose AI service (Gemini recommended - FREE!)
2. Get API key
3. Deploy backend
4. Set `USE_MOCK = false`

---

## 💰 Cost Comparison

| Scenario | AI Service | Hosting | Total/Month |
|----------|-----------|---------|-------------|
| **FREE Starter** | Gemini (free) | Vercel (free) | **$0** 🎉 |
| **Small Business** | Gemini (free) | Vercel Pro | **$20** |
| **Growing** | GPT-4 Vision | Vercel Pro | **$50-70** |
| **Enterprise** | GPT-4 Vision | Custom | **$500+** |

---

## 🔧 Key Configuration Files

### Frontend:
```
/src/app/pages/analyze-design.tsx
  └─ USE_MOCK = true/false (toggle AI)

/src/app/config/api.ts
  └─ API endpoint configuration

/src/app/config/walmart-brand-guidelines.ts
  └─ Brand guidelines (update from brand center)
```

### Backend:
```
/api/analyze-design.ts
  └─ Vercel serverless function

.env
  └─ GEMINI_API_KEY=AIza...
  └─ OPENAI_API_KEY=sk-...
  └─ ANTHROPIC_API_KEY=sk-ant-...
```

---

## 🎨 Walmart Brand Guidelines

### Colors:
- **Walmart Blue:** #0071DC
- **Walmart Yellow:** #FFC220
- **Dark Blue:** #004F9A

### Typography:
- **Font:** Bogle (fallback: Helvetica, Arial)
- **Headings:** Weight 600 (semi-bold)

### Spacing:
- **Base Unit:** 8px
- **Scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128

### Components:
- **Buttons:** 8px radius, 48px height, Walmart Blue
- **Cards:** 12px radius, 24px padding
- **Inputs:** 48px height, 8px radius

### Accessibility:
- **Contrast:** 4.5:1 minimum (WCAG AA)
- **Touch Targets:** 44x44px minimum

**To update:** Visit https://brandcenter.walmart.com/brand/brand-identity/color

---

## 🤖 AI Service Quick Facts

### Gemini (FREE) ⭐
- **Cost:** $0
- **Limit:** 1,500/day
- **API:** https://aistudio.google.com/app/apikey
- **Model:** gemini-2.0-flash-exp
- **Setup:** Very easy

### OpenAI GPT-4
- **Cost:** ~$0.02/analysis
- **Limit:** Pay-as-you-go
- **API:** https://platform.openai.com/api-keys
- **Model:** gpt-4o
- **Setup:** Medium

### Anthropic Claude
- **Cost:** ~$0.02/analysis
- **Limit:** Pay-as-you-go
- **API:** https://console.anthropic.com
- **Model:** claude-3-5-sonnet-20241022
- **Setup:** Medium

---

## 🐛 Troubleshooting

### "Invalid API Key"
```
✓ Check .env file exists
✓ Key format: GEMINI_API_KEY=AIza...
✓ Restart server after adding key
✓ Verify key at aistudio.google.com
```

### "Rate Limit Exceeded"
```
✓ Gemini free: 15/min, 1,500/day
✓ Wait 60 seconds
✓ Implement caching (see guide)
✓ Upgrade to paid if needed
```

### "CORS Error"
```
✓ Add cors middleware to backend
✓ Set Access-Control-Allow-Origin
✓ Check API endpoint URL
```

### "Analysis Failed"
```
✓ Check image size (<10MB)
✓ Verify API key is valid
✓ Check backend logs
✓ Test with simple image first
```

---

## 📊 Testing Checklist

### Frontend:
- [ ] Upload image (drag & drop)
- [ ] Upload image (click to browse)
- [ ] Enter URL in tab
- [ ] See loading state
- [ ] View analysis results
- [ ] Check all cards display
- [ ] Test responsive design
- [ ] Verify animations work

### Backend:
- [ ] API endpoint responds
- [ ] Image upload works
- [ ] URL analysis works
- [ ] JSON format correct
- [ ] Error handling works
- [ ] Rate limiting in place
- [ ] Caching (if implemented)
- [ ] Logs show requests

### AI Analysis:
- [ ] UX score makes sense
- [ ] Walmart compliance accurate
- [ ] Issues list is specific
- [ ] Suggestions are actionable
- [ ] Heatmap areas logical
- [ ] Response time acceptable

---

## 🚢 Deployment Checklist

### Pre-Deployment:
- [ ] Choose AI service (Gemini recommended)
- [ ] Get API key
- [ ] Test locally
- [ ] Environment variables set
- [ ] Frontend points to API
- [ ] Error handling added

### Deploy:
- [ ] Deploy backend (Vercel/Railway)
- [ ] Add environment variables
- [ ] Test API endpoint
- [ ] Set USE_MOCK = false
- [ ] Deploy frontend
- [ ] Test production build

### Post-Deployment:
- [ ] Test image upload
- [ ] Test URL analysis
- [ ] Check error handling
- [ ] Monitor rate limits
- [ ] Set up analytics (optional)
- [ ] Configure custom domain (optional)

---

## 🎯 Quick Commands

### Get Gemini Key:
```
Open: https://aistudio.google.com/app/apikey
```

### Deploy to Vercel:
```bash
vercel
vercel env add GEMINI_API_KEY
vercel --prod
```

### Deploy to Railway:
```bash
railway login
railway init
railway variables set GEMINI_API_KEY=AIza...
railway up
```

### Test Locally:
```bash
# Backend
cd server
GEMINI_API_KEY=AIza... npm run dev

# Frontend
npm run dev
```

---

## 📞 Support Resources

### Official Docs:
- **Gemini:** https://ai.google.dev/docs
- **OpenAI:** https://platform.openai.com/docs
- **Vercel:** https://vercel.com/docs
- **Railway:** https://docs.railway.app

### Walmart Brand:
- **Brand Center:** https://brandcenter.walmart.com
- **Color Guide:** .../brand/brand-identity/color
- **Typography:** .../brand/brand-identity/typography

### This Project:
- **Main Guide:** README.md
- **Gemini Setup:** GEMINI_FREE_SETUP_GUIDE.md
- **Quick Deploy:** DEPLOYMENT_QUICKSTART.md
- **Full Backend:** BACKEND_IMPLEMENTATION_GUIDE.md

---

## 💡 Pro Tips

1. **Start with Gemini (FREE)** - No credit card, 1,500/day
2. **Use Vercel Free Tier** - Perfect for Gemini
3. **Implement caching** - Reduce API calls
4. **Update brand guidelines** - From brandcenter.walmart.com
5. **Monitor usage** - Track requests/day
6. **Test incrementally** - One feature at a time
7. **Keep docs updated** - When you change things
8. **Use version control** - Commit before big changes

---

## 🎉 Success Metrics

### Week 1:
- [ ] Frontend deployed
- [ ] Backend with Gemini working
- [ ] 10 test analyses run
- [ ] All features tested

### Month 1:
- [ ] 100+ analyses completed
- [ ] Brand guidelines updated
- [ ] Error rate < 5%
- [ ] User feedback collected

### Month 3:
- [ ] 1,000+ analyses
- [ ] Consider paid AI if needed
- [ ] Advanced features added
- [ ] Analytics implemented

---

## 🔥 Common Use Cases

### For Teams:
1. **Design Reviews** - Upload mockups before development
2. **Brand Audits** - Check existing pages for compliance
3. **Competitor Analysis** - Analyze competitor sites
4. **Accessibility Checks** - Verify WCAG compliance

### For Individuals:
1. **Portfolio Reviews** - Check your designs
2. **Client Work** - Validate before delivery
3. **Learning** - Understand UX best practices
4. **Freelance** - Offer as a service

---

**Everything you need to succeed! 🚀**

**Start here:** `GEMINI_FREE_SETUP_GUIDE.md`
