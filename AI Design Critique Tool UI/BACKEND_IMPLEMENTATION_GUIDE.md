# AI Design Critique Tool - Backend Implementation & Deployment Guide

## Overview
This guide explains how to implement an AI-powered backend for analyzing UI designs and websites for UX quality and Walmart brand compliance.

---

## Architecture Overview

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────────┐
│  React Frontend │ ───> │  Backend API     │ ───> │  AI Services        │
│  (This App)     │      │  (Node.js/Python)│      │  (OpenAI/Anthropic) │
└─────────────────┘      └──────────────────┘      └─────────────────────┘
                               │
                               ▼
                         ┌──────────────────┐
                         │  Screenshot      │
                         │  Service         │
                         │  (Puppeteer)     │
                         └──────────────────┘
```

---

## Backend Stack Options

### Option 1: Node.js + Express (Recommended for JavaScript Teams)
### Option 2: Python + FastAPI (Better AI/ML Integration)

---

## Implementation Details

## 1. API Endpoint Structure

### POST /api/analyze-design

**Request Body:**
```json
{
  "type": "image" | "url",
  "data": "base64_image_string" | "https://website.com",
  "options": {
    "checkWalmartCompliance": true,
    "analyzeAccessibility": true,
    "generateHeatmap": true
  }
}
```

**Response:**
```json
{
  "uxScore": 7.8,
  "hierarchyFeedback": "string",
  "accessibilityFeedback": "string",
  "layoutFeedback": "string",
  "walmartBrandCompliance": {
    "score": 75,
    "compliant": true,
    "issues": ["string array"]
  },
  "suggestions": ["string array"],
  "heatmapAreas": [
    {
      "type": "low-contrast" | "cluttered" | "weak-hierarchy",
      "x": 20,
      "y": 15,
      "width": 30,
      "height": 8
    }
  ],
  "screenshot": "base64_string (for URL analysis)"
}
```

---

## 2. Backend Implementation (Node.js/TypeScript)

### Step 1: Install Dependencies

```bash
npm install express cors dotenv
npm install openai anthropic
npm install puppeteer sharp
npm install @types/express @types/cors typescript ts-node
```

### Step 2: Create Backend Server

**File: `server/src/index.ts`**

```typescript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { analyzeDesignRoute } from './routes/analyze';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));

app.post('/api/analyze-design', analyzeDesignRoute);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Step 3: Website Screenshot Service

**File: `server/src/services/screenshot.ts`**

```typescript
import puppeteer from 'puppeteer';
import sharp from 'sharp';

export async function captureWebsiteScreenshot(url: string): Promise<string> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    
    // Set viewport to standard desktop size
    await page.setViewport({ width: 1920, height: 1080 });
    
    // Navigate to URL
    await page.goto(url, { 
      waitUntil: 'networkidle2',
      timeout: 30000 
    });

    // Wait for page to fully render
    await page.waitForTimeout(2000);

    // Take screenshot
    const screenshot = await page.screenshot({
      fullPage: true,
      type: 'png'
    });

    // Optimize image with sharp
    const optimized = await sharp(screenshot)
      .resize(1920, null, { fit: 'inside' })
      .png({ quality: 80 })
      .toBuffer();

    return optimized.toString('base64');
  } finally {
    await browser.close();
  }
}
```

### Step 4: AI Analysis Service (Using GPT-4 Vision)

**File: `server/src/services/ai-analyzer.ts`**

```typescript
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export interface AnalysisRequest {
  imageBase64: string;
  type: 'image' | 'url';
  checkWalmartCompliance: boolean;
}

export async function analyzeWithAI(request: AnalysisRequest) {
  // Official Walmart Brand Guidelines from brandcenter.walmart.com
  const walmartGuidelines = `
  OFFICIAL WALMART BRAND GUIDELINES (Source: https://brandcenter.walmart.com)
  
  ## COLOR PALETTE
  
  ### Primary Colors:
  - Walmart Blue: #0071DC (RGB 0, 113, 220) - Primary brand color for CTAs, links, key UI elements
  - Walmart Yellow/Gold: #FFC220 (RGB 255, 194, 32) - Accent color, highlights, Spark logo
  
  ### Secondary Colors:
  - Dark Blue: #004F9A (RGB 0, 79, 154) - Secondary actions, hover states
  - Light Blue: #0091DA (RGB 0, 145, 218) - Informational messages, backgrounds
  
  ### Neutral Colors:
  - Dark Gray: #2E2F32 (RGB 46, 47, 50) - Primary text color, headings
  - Medium Gray: #74767B (RGB 116, 118, 123) - Secondary text, descriptions
  - Light Gray: #E6E6E6 (RGB 230, 230, 230) - Borders, dividers, backgrounds
  - Off White: #F2F2F2 (RGB 242, 242, 242) - Page backgrounds, cards
  
  ### Functional Colors:
  - Success Green: #1B8A3F - Success messages, confirmations
  - Warning Orange: #FF8C00 - Warning messages, alerts
  - Error Red: #E02B2B - Error messages, destructive actions
  
  ## TYPOGRAPHY
  
  **Primary Font:** Bogle
  **Font Family Stack:** Bogle, 'Helvetica Neue', Helvetica, Arial, sans-serif
  
  **Font Weights:**
  - Regular (400): Body text, descriptions
  - Medium (500): Subheadings, emphasized text
  - Semi-Bold (600): Headings, buttons, navigation (PREFERRED FOR HEADINGS)
  - Bold (700): Major headings, hero text (use sparingly)
  
  **Type Scale:**
  - Display Large: 48px desktop / 36px mobile - Hero headings
  - Display: 36px desktop / 28px mobile - Page titles
  - Heading 1: 28px desktop / 24px mobile - Primary headings
  - Heading 2: 24px desktop / 20px mobile - Secondary headings
  - Heading 3: 20px desktop / 18px mobile - Tertiary headings
  - Body Large: 18px desktop / 16px mobile - Lead paragraphs
  - Body: 16px - Standard body text
  - Body Small: 14px - Secondary information, labels
  - Caption: 12px - Captions, helper text
  
  ## LOGO REQUIREMENTS
  
  - Primary Logo: Walmart Spark (sunburst icon)
  - Variants: Full logo (Spark + Wordmark), Spark only, Wordmark only
  - Clear Space: Minimum clear space equals the height of the Spark
  - Minimum Size: 24px height for digital, 0.25 inch for print
  - Prohibited: Altering colors, rotating/skewing, adding effects, placing on busy backgrounds
  
  ## SPACING SYSTEM
  
  - Base Unit: 8px
  - Scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px
  - Rule: All spacing should be multiples of 8px (4px for fine adjustments)
  
  ## COMPONENTS
  
  ### Buttons:
  - Primary Background: #0071DC (Walmart Blue)
  - Text Color: #FFFFFF (White)
  - Border Radius: 8px
  - Padding: 12px 24px
  - Minimum Height: 48px
  
  ### Cards:
  - Border Radius: 12px
  - Shadow: 0 2px 8px rgba(0, 0, 0, 0.1)
  - Padding: 24px
  
  ### Form Inputs:
  - Height: 48px
  - Border Radius: 8px
  - Focus Color: #0071DC
  
  ## ACCESSIBILITY REQUIREMENTS (WCAG AA Minimum)
  
  ### Contrast Ratios:
  - Normal Text: 4.5:1 minimum
  - Large Text (18px+): 3:1 minimum
  - UI Components: 3:1 minimum
  
  ### Focus Indicators:
  - Color: #0071DC
  - Width: 2px
  - Style: Solid outline
  
  ### Touch Targets:
  - Minimum: 44x44px (mobile)
  - Recommended: 48x48px or larger
  `;

  const prompt = `You are an expert UX designer and official Walmart brand compliance specialist with access to the Walmart Brand Center guidelines.

${request.checkWalmartCompliance ? walmartGuidelines : ''}

Analyze this ${request.type === 'url' ? 'website screenshot' : 'UI design'} and provide comprehensive feedback.

## ANALYSIS REQUIREMENTS

Provide your analysis in the following JSON format:
{
  "uxScore": <number 0-10 with one decimal>,
  "hierarchyFeedback": "<detailed 2-3 sentence analysis of visual hierarchy, content organization, heading structure>",
  "accessibilityFeedback": "<detailed 2-3 sentence analysis covering WCAG compliance, color contrast ratios, keyboard navigation, focus states, screen reader considerations>",
  "layoutFeedback": "<detailed 2-3 sentence analysis of grid system, spacing consistency, alignment, responsive design indicators>",
  "walmartBrandCompliance": {
    "score": <number 0-100>,
    "compliant": <boolean - true if score >= 70, false otherwise>,
    "issues": [
      "<specific violation with exact color codes or measurements>",
      "<actionable fix with reference to brand guidelines>"
    ]
  },
  "suggestions": [
    "<6-8 specific, actionable improvement suggestions>",
    "<each suggestion should be clear and implementable>",
    "<mix of UX improvements and brand compliance fixes>"
  ],
  "heatmapAreas": [
    {
      "type": "low-contrast" | "cluttered" | "weak-hierarchy",
      "x": <percentage 0-100 of image width>,
      "y": <percentage 0-100 of image height>,
      "width": <percentage width>,
      "height": <percentage height>
    }
  ]
}

## COMPLIANCE CHECKING CRITERIA

When checking Walmart brand compliance, specifically verify:

1. **Color Usage (25 points)**
   - Are primary CTAs using Walmart Blue (#0071DC)?
   - Is the color palette limited to Walmart brand colors?
   - Are functional colors used correctly?

2. **Typography (20 points)**
   - Is Bogle font (or approved fallback) being used?
   - Are font weights correct (600 for headings)?
   - Does type scale match guidelines?

3. **Logo & Branding (15 points)**
   - Is Walmart Spark visible and properly placed?
   - Is there adequate clear space around logo?
   - Is logo used correctly (no distortion)?

4. **Spacing & Layout (15 points)**
   - Does spacing follow 8px grid system?
   - Are margins and padding consistent?
   - Is alignment proper?

5. **Components (15 points)**
   - Do buttons match specifications (8px radius, 48px height)?
   - Are cards styled correctly (12px radius, proper shadow)?
   - Do form elements match guidelines?

6. **Accessibility (10 points)**
   - Do contrast ratios meet WCAG AA (4.5:1)?
   - Are touch targets at least 44x44px?
   - Are focus indicators visible?

Provide specific feedback with exact violations and actionable fixes. Reference official guidelines in issues list.

Analyze carefully and be precise.`;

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
              url: `data:image/png;base64,${request.imageBase64}`,
              detail: "high"
            }
          }
        ]
      }
    ],
    response_format: { type: "json_object" },
    max_tokens: 4096,
    temperature: 0.7
  });

  const result = JSON.parse(response.choices[0].message.content || '{}');
  return result;
}
```

### Step 5: Alternative - Use Anthropic Claude (Better for Design Analysis)

**File: `server/src/services/ai-analyzer-claude.ts`**

```typescript
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY
});

export async function analyzeWithClaude(request: AnalysisRequest) {
  const message = await anthropic.messages.create({
    model: "claude-3-5-sonnet-20241022",
    max_tokens: 4096,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "image",
            source: {
              type: "base64",
              media_type: "image/png",
              data: request.imageBase64
            }
          },
          {
            type: "text",
            text: `[Same prompt as OpenAI version]`
          }
        ]
      }
    ]
  });

  const result = JSON.parse(message.content[0].text);
  return result;
}
```

### Step 6: Main Analysis Route

**File: `server/src/routes/analyze.ts`**

```typescript
import { Request, Response } from 'express';
import { captureWebsiteScreenshot } from '../services/screenshot';
import { analyzeWithAI } from '../services/ai-analyzer';

export async function analyzeDesignRoute(req: Request, res: Response) {
  try {
    const { type, data, options } = req.body;

    let imageBase64: string;

    // Get image based on type
    if (type === 'url') {
      console.log(`Capturing screenshot of: ${data}`);
      imageBase64 = await captureWebsiteScreenshot(data);
    } else {
      // Remove data URL prefix if present
      imageBase64 = data.replace(/^data:image\/\w+;base64,/, '');
    }

    // Analyze with AI
    const analysis = await analyzeWithAI({
      imageBase64,
      type,
      checkWalmartCompliance: options?.checkWalmartCompliance ?? true
    });

    // Return results
    res.json({
      ...analysis,
      screenshot: type === 'url' ? imageBase64 : undefined
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ 
      error: 'Analysis failed',
      message: error.message 
    });
  }
}
```

---

## 3. Python Alternative (FastAPI)

### Install Dependencies

```bash
pip install fastapi uvicorn python-dotenv
pip install openai anthropic
pip install playwright pillow
pip install python-multipart
```

### Main Server

**File: `server/main.py`**

```python
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv
import base64
import io
from PIL import Image
from playwright.async_api import async_playwright
import openai

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    type: str
    data: str
    options: dict = {}

async def capture_screenshot(url: str) -> str:
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page(viewport={"width": 1920, "height": 1080})
        await page.goto(url, wait_until="networkidle")
        screenshot = await page.screenshot(full_page=True)
        await browser.close()
        return base64.b64encode(screenshot).decode('utf-8')

async def analyze_with_openai(image_base64: str, check_walmart: bool):
    client = openai.OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    prompt = """[Same prompt as Node.js version]"""
    
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": prompt},
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": f"data:image/png;base64,{image_base64}",
                            "detail": "high"
                        }
                    }
                ]
            }
        ],
        response_format={"type": "json_object"},
        max_tokens=4096
    )
    
    return response.choices[0].message.content

@app.post("/api/analyze-design")
async def analyze_design(request: AnalyzeRequest):
    try:
        if request.type == "url":
            image_base64 = await capture_screenshot(request.data)
        else:
            image_base64 = request.data.split(",")[1] if "," in request.data else request.data
        
        analysis = await analyze_with_openai(
            image_base64,
            request.options.get("checkWalmartCompliance", True)
        )
        
        result = json.loads(analysis)
        if request.type == "url":
            result["screenshot"] = image_base64
            
        return result
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=3001)
```

---

## 4. Environment Variables

**File: `.env`**

```env
# AI Service (choose one or both)
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-ant-...

# Server
PORT=3001
NODE_ENV=production

# Optional: Database for storing analysis history
DATABASE_URL=postgresql://...
```

---

## 5. Deployment Options

### Option A: Vercel (Frontend + Serverless Backend)

1. **Deploy Frontend:**
```bash
vercel deploy
```

2. **Add API Routes in `/api` directory:**

**File: `/api/analyze-design.ts`**

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { analyzeDesign } from '../server/src/services/analyzer';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const result = await analyzeDesign(req.body);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

export const config = {
  maxDuration: 60, // 60 seconds for Pro plan
};
```

**Add to `vercel.json`:**
```json
{
  "functions": {
    "api/analyze-design.ts": {
      "maxDuration": 60
    }
  }
}
```

### Option B: AWS Lambda + API Gateway

1. **Package backend as Lambda function**
2. **Use AWS Lambda Layers for Puppeteer**
3. **Configure API Gateway trigger**

```bash
# Install Serverless Framework
npm install -g serverless

# Configure serverless.yml
service: design-critic-api

provider:
  name: aws
  runtime: nodejs20.x
  memorySize: 3008
  timeout: 60
  environment:
    OPENAI_API_KEY: ${env:OPENAI_API_KEY}

functions:
  analyzeDesign:
    handler: src/handler.analyze
    events:
      - http:
          path: api/analyze-design
          method: post
          cors: true

# Deploy
serverless deploy
```

### Option C: Railway / Render (Full Backend)

1. **Create GitHub repository**
2. **Connect to Railway/Render**
3. **Configure environment variables**
4. **Auto-deploy on push**

**Railway:**
```bash
railway login
railway init
railway up
```

**Render:**
- Connect GitHub repo
- Set build command: `npm install && npm run build`
- Set start command: `npm start`
- Add environment variables in dashboard

### Option D: Docker + Any Cloud Provider

**File: `Dockerfile`**

```dockerfile
FROM node:20-alpine

# Install Chromium for Puppeteer
RUN apk add --no-cache chromium

ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3001

CMD ["node", "dist/index.js"]
```

**Deploy to:**
- Google Cloud Run
- AWS ECS/Fargate
- DigitalOcean App Platform
- Azure Container Instances

```bash
# Build and push
docker build -t design-critic-api .
docker tag design-critic-api gcr.io/YOUR-PROJECT/design-critic-api
docker push gcr.io/YOUR-PROJECT/design-critic-api

# Deploy to Cloud Run
gcloud run deploy design-critic-api \
  --image gcr.io/YOUR-PROJECT/design-critic-api \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

---

## 6. Cost Estimation

### AI API Costs (OpenAI GPT-4 Vision):
- **Per analysis:** ~$0.01 - $0.05
- **1,000 analyses/month:** $10 - $50

### AI API Costs (Anthropic Claude 3.5 Sonnet):
- **Per analysis:** ~$0.015 - $0.04
- **1,000 analyses/month:** $15 - $40

### Hosting:
- **Vercel:** Free tier (100GB bandwidth) → $20/month Pro
- **Railway:** $5/month base + usage
- **Render:** $7/month for 512MB instance
- **AWS Lambda:** ~$5-20/month for moderate traffic

### Total Monthly Cost:
- **Small scale (100-500 analyses):** $10-30
- **Medium scale (1,000-5,000 analyses):** $50-200
- **Large scale (10,000+ analyses):** $500+

---

## 7. Frontend Integration

Update the `analyzeDesign` function in `/src/app/pages/analyze-design.tsx`:

```typescript
const analyzeDesign = async (input: string, type: "image" | "url") => {
  setIsAnalyzing(true);
  setAnalysisResult(null);

  try {
    const response = await fetch('https://your-api.com/api/analyze-design', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        type,
        data: input,
        options: {
          checkWalmartCompliance: true,
          analyzeAccessibility: true,
          generateHeatmap: true
        }
      })
    });

    if (!response.ok) {
      throw new Error('Analysis failed');
    }

    const result = await response.json();
    
    // If URL analysis, use returned screenshot
    if (type === 'url' && result.screenshot) {
      setUploadedImage(`data:image/png;base64,${result.screenshot}`);
    }
    
    setAnalysisResult(result);
  } catch (error) {
    console.error('Analysis error:', error);
    // Show error to user
  } finally {
    setIsAnalyzing(false);
  }
};
```

---

## 8. Advanced Features

### A. Analysis Caching (Redis)
```typescript
import Redis from 'ioredis';
const redis = new Redis(process.env.REDIS_URL);

async function getCachedAnalysis(imageHash: string) {
  const cached = await redis.get(`analysis:${imageHash}`);
  return cached ? JSON.parse(cached) : null;
}

async function cacheAnalysis(imageHash: string, result: any) {
  await redis.setex(`analysis:${imageHash}`, 86400, JSON.stringify(result));
}
```

### B. Database Storage (PostgreSQL/Supabase)
```typescript
// Store analysis history
await db.query(`
  INSERT INTO analyses (user_id, type, url, result, created_at)
  VALUES ($1, $2, $3, $4, NOW())
`, [userId, type, url, JSON.stringify(result)]);
```

### C. Queue System (Bull/BullMQ for heavy traffic)
```typescript
import { Queue } from 'bullmq';

const analysisQueue = new Queue('design-analysis', {
  connection: { host: 'redis', port: 6379 }
});

// Add job
await analysisQueue.add('analyze', { imageBase64, type });

// Process jobs
new Worker('design-analysis', async (job) => {
  return await analyzeWithAI(job.data);
});
```

---

## 9. Security Best Practices

1. **Rate Limiting:**
```typescript
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10 // limit each IP to 10 requests per window
});

app.use('/api/', limiter);
```

2. **Input Validation:**
```typescript
import { body, validationResult } from 'express-validator';

app.post('/api/analyze-design',
  body('type').isIn(['image', 'url']),
  body('data').notEmpty(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // Process...
  }
);
```

3. **API Key Protection:**
```typescript
const apiKey = req.headers['x-api-key'];
if (apiKey !== process.env.API_SECRET_KEY) {
  return res.status(401).json({ error: 'Unauthorized' });
}
```

---

## 10. Recommended Setup (Quick Start)

**For Fastest Deployment:**

1. **Frontend:** Deploy to Vercel
2. **Backend:** Use Vercel Serverless Functions + OpenAI GPT-4 Vision
3. **Screenshot:** Vercel Edge Functions with Puppeteer Core
4. **Caching:** Vercel KV (Redis)

**Total Cost:** ~$20-30/month (including AI costs for moderate usage)

**Setup Time:** ~2-4 hours

---

## Summary

This backend implementation provides:
✅ Image upload analysis
✅ Website URL screenshot + analysis  
✅ UX quality scoring
✅ Walmart brand compliance checking
✅ Accessibility analysis
✅ AI-powered suggestions
✅ Heatmap generation
✅ Production-ready deployment options

**Next Steps:**
1. Choose your stack (Node.js or Python)
2. Get OpenAI or Anthropic API key
3. Implement backend server
4. Deploy to cloud platform
5. Update frontend API endpoint
6. Test and iterate!