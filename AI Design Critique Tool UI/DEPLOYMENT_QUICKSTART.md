# Quick Start Deployment Guide

## Fastest Way to Deploy (30 minutes)

### 1. Deploy Frontend (5 minutes)

```bash
# Already in your Figma Make environment - just publish!
# The frontend is ready to deploy as-is
```

### 2. Create Backend with Vercel Serverless (15 minutes)

#### A. Create API Directory

Create these files in your project:

**`/api/analyze-design.ts`**

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import OpenAI from 'openai';
import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer-core';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!
});

async function captureScreenshot(url: string): Promise<string> {
  const browser = await puppeteer.launch({
    args: chromium.args,
    defaultViewport: chromium.defaultViewport,
    executablePath: await chromium.executablePath(),
    headless: chromium.headless,
  });

  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle2' });
  const screenshot = await page.screenshot({ type: 'png', fullPage: true });
  await browser.close();

  return screenshot.toString('base64');
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { type, data } = req.body;
    
    let imageBase64: string;
    
    if (type === 'url') {
      imageBase64 = await captureScreenshot(data);
    } else {
      imageBase64 = data.replace(/^data:image\/\w+;base64,/, '');
    }

    const prompt = `You are an expert UX designer and Walmart brand specialist. Analyze this UI design and provide detailed feedback.

Walmart Brand Guidelines:
- Primary Color: #0071DC (Walmart Blue)
- Secondary Color: #FFC220 (Yellow/Gold)
- Typography: Bogle font family
- Spacing: 8px base grid system
- WCAG AA compliance required

Provide analysis in JSON format:
{
  "uxScore": <number 0-10>,
  "hierarchyFeedback": "<detailed analysis>",
  "accessibilityFeedback": "<WCAG compliance analysis>",
  "layoutFeedback": "<spacing, alignment analysis>",
  "walmartBrandCompliance": {
    "score": <0-100>,
    "compliant": <boolean>,
    "issues": ["<specific violations>"]
  },
  "suggestions": ["<6-8 actionable improvements>"],
  "heatmapAreas": [
    {"type": "low-contrast"|"cluttered"|"weak-hierarchy", "x": <0-100>, "y": <0-100>, "width": <px>, "height": <px>}
  ]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            {
              type: "image_url",
              image_url: {
                url: `data:image/png;base64,${imageBase64}`,
                detail: "high"
              }
            }
          ]
        }
      ],
      response_format: { type: "json_object" },
      max_tokens: 4096
    });

    const result = JSON.parse(response.choices[0].message.content || '{}');
    
    if (type === 'url') {
      result.screenshot = imageBase64;
    }

    return res.status(200).json(result);
  } catch (error: any) {
    console.error('Error:', error);
    return res.status(500).json({ error: error.message });
  }
}

export const config = {
  maxDuration: 60,
};
```

#### B. Install Backend Dependencies

Add to your `package.json`:

```json
{
  "dependencies": {
    "openai": "^4.77.3",
    "@sparticuz/chromium": "^131.0.0",
    "puppeteer-core": "^23.11.1"
  },
  "devDependencies": {
    "@vercel/node": "^3.2.23"
  }
}
```

#### C. Create `vercel.json`

```json
{
  "functions": {
    "api/analyze-design.ts": {
      "maxDuration": 60,
      "memory": 3008
    }
  }
}
```

### 3. Get OpenAI API Key (5 minutes)

1. Go to https://platform.openai.com/api-keys
2. Create new API key
3. Add to Vercel environment variables:
   ```
   OPENAI_API_KEY=sk-...
   ```

### 4. Update Frontend API Endpoint (2 minutes)

The frontend is already configured! Just change the API URL from mock to real when you deploy.

In production, update `/src/app/pages/analyze-design.tsx`:

```typescript
const API_URL = process.env.NODE_ENV === 'production' 
  ? '/api/analyze-design'  // Vercel will handle this
  : 'http://localhost:3000/api/analyze-design'; // Local dev

const response = await fetch(API_URL, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ type, data, options })
});
```

### 5. Deploy (3 minutes)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add environment variable
vercel env add OPENAI_API_KEY

# Deploy to production
vercel --prod
```

---

## Alternative: Railway Deployment (Even Simpler!)

### Option 1: Railway (No Serverless Limitations)

1. **Create `server.js`:**

```javascript
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
const puppeteer = require('puppeteer');

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post('/api/analyze-design', async (req, res) => {
  try {
    const { type, data } = req.body;
    
    let imageBase64 = type === 'url' 
      ? await captureScreenshot(data)
      : data.replace(/^data:image\/\w+;base64,/, '');

    // Same OpenAI call as Vercel version...
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
```

2. **Deploy to Railway:**

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login and initialize
railway login
railway init

# Add environment variable
railway variables set OPENAI_API_KEY=sk-...

# Deploy
railway up
```

3. **Get your API URL:**
```
https://your-app.railway.app/api/analyze-design
```

---

## Cost Breakdown

### Monthly Costs (Estimated)

**Light Usage (100 analyses/month):**
- OpenAI API: ~$5
- Vercel/Railway: $0 (free tier)
- **Total: ~$5/month**

**Medium Usage (1,000 analyses/month):**
- OpenAI API: ~$30-50
- Vercel Pro: $20 (needed for higher limits)
- **Total: ~$50-70/month**

**Heavy Usage (10,000 analyses/month):**
- OpenAI API: ~$300-500
- Hosting: $50-100
- **Total: ~$350-600/month**

---

## Testing Locally

1. **Run Backend:**
```bash
cd server
npm install
OPENAI_API_KEY=sk-... npm start
```

2. **Update Frontend API URL:**
```typescript
const API_URL = 'http://localhost:3001/api/analyze-design';
```

3. **Test:**
- Upload an image
- Enter a website URL (try: https://walmart.com)
- Check console for API calls
- Verify results appear

---

## Troubleshooting

### Issue: "Function timeout"
**Solution:** Increase timeout in `vercel.json` to 60s (Pro plan required)

### Issue: "Puppeteer fails on Vercel"
**Solution:** Use `@sparticuz/chromium` package (already in example)

### Issue: "CORS errors"
**Solution:** Add CORS headers:
```typescript
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
```

### Issue: "API rate limits"
**Solution:** Implement caching or upgrade OpenAI plan

---

## Production Checklist

- [ ] Environment variables set (OPENAI_API_KEY)
- [ ] Rate limiting implemented
- [ ] Error handling added
- [ ] CORS configured correctly
- [ ] Timeout settings configured (60s+)
- [ ] Image size limits enforced (10MB)
- [ ] API monitoring setup (Sentry, LogRocket)
- [ ] Cost alerts configured (OpenAI + hosting)
- [ ] Analytics tracking (PostHog, Mixpanel)
- [ ] User authentication (if needed)
- [ ] Database for storing history (optional)

---

## Next Steps After Deployment

1. **Add Analytics:**
   - Track analysis count
   - Monitor UX scores
   - Track Walmart compliance rates

2. **Implement User Accounts:**
   - Save analysis history
   - Export reports as PDF
   - Compare analyses over time

3. **Add More Features:**
   - Mobile vs Desktop analysis
   - Competitor comparison
   - A/B testing suggestions
   - Brand guideline customization

4. **Monetization:**
   - Free: 5 analyses/month
   - Pro: $29/month unlimited
   - Enterprise: Custom pricing

---

## Support & Resources

- **OpenAI API Docs:** https://platform.openai.com/docs
- **Vercel Docs:** https://vercel.com/docs
- **Railway Docs:** https://docs.railway.app
- **Puppeteer Docs:** https://pptr.dev

**Need help?** Check the detailed guide in `BACKEND_IMPLEMENTATION_GUIDE.md`
