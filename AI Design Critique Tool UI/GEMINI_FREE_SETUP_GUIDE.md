# Free AI Backend with Google Gemini

## Why Gemini?

### ✅ Advantages:
- **FREE tier:** 15 requests per minute, 1,500 requests per day
- **No credit card required** for free tier
- **Excellent vision capabilities** (Gemini 2.0 Flash)
- **Fast responses** (2-4 seconds)
- **High quality analysis** comparable to GPT-4 Vision
- **Easy to use** API

### 📊 Free Tier Limits:
```
Model: Gemini 2.0 Flash (Experimental)
- Requests per minute: 15 RPM
- Requests per day: 1,500 RPD
- Tokens per minute: 1,000,000 TPM

Cost: $0 (FREE)
```

**This means you can do ~1,500 design analyses per day for FREE!**

### 💡 When to Upgrade to Paid:
- Need more than 1,500 analyses/day
- Need guaranteed SLA
- Need enterprise support

**Gemini Pro pricing (if you exceed free tier):**
- $0.00025 per image
- ~$0.001-0.003 per analysis
- **~10x cheaper than OpenAI GPT-4 Vision**

---

## Quick Setup (15 minutes)

### Step 1: Get Free Gemini API Key

1. **Visit:** https://aistudio.google.com/app/apikey

2. **Click "Get API Key"**

3. **Create API Key:**
   - Select "Create API key in new project" or use existing
   - Copy your key: `AIza...`

4. **No credit card needed!** ✅

### Step 2: Install Gemini SDK

```bash
npm install @google/generative-ai
```

### Step 3: Create Gemini Analyzer Service

Create this file: **`server/src/services/gemini-analyzer.ts`**

```typescript
import { GoogleGenerativeAI } from "@google/generative-ai";
import { generateWalmartCompliancePrompt } from "./walmart-prompt";

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export interface AnalysisRequest {
  imageBase64: string;
  type: 'image' | 'url';
  checkWalmartCompliance: boolean;
}

export async function analyzeWithGemini(request: AnalysisRequest) {
  // Use Gemini 2.0 Flash (free tier, best for vision)
  const model = genAI.getGenerativeModel({ 
    model: "gemini-2.0-flash-exp",
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 4096,
      responseMimeType: "application/json",
    }
  });

  // Build the prompt
  const systemPrompt = `You are an expert UX designer and Walmart brand compliance specialist.

${request.checkWalmartCompliance ? generateWalmartCompliancePrompt() : ''}

Analyze this ${request.type === 'url' ? 'website screenshot' : 'UI design'} and provide comprehensive feedback.

## ANALYSIS REQUIREMENTS

Return ONLY valid JSON in this exact format (no markdown, no code blocks):
{
  "uxScore": <number 0-10 with one decimal, e.g., 7.8>,
  "hierarchyFeedback": "<detailed 2-3 sentence analysis of visual hierarchy, content organization, heading structure>",
  "accessibilityFeedback": "<detailed 2-3 sentence analysis covering WCAG compliance, color contrast ratios, keyboard navigation, focus states>",
  "layoutFeedback": "<detailed 2-3 sentence analysis of grid system, spacing consistency, alignment, responsive design>",
  "walmartBrandCompliance": {
    "score": <number 0-100>,
    "compliant": <boolean - true if score >= 70>,
    "issues": [
      "<specific violation with exact color codes or measurements>",
      "<actionable fix with reference to brand guidelines>",
      "<list 3-5 specific issues>"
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

## COMPLIANCE SCORING (0-100 points)

When checking Walmart brand compliance:

1. **Color Usage (25 points)**
   - Primary CTAs using Walmart Blue (#0071DC)? 
   - Color palette limited to brand colors?
   - Proper functional color usage?

2. **Typography (20 points)**
   - Bogle font or approved fallback?
   - Correct font weights (600 for headings)?
   - Type scale matches guidelines?

3. **Logo & Branding (15 points)**
   - Walmart Spark visible and properly placed?
   - Adequate clear space around logo?
   - Logo used correctly (no distortion)?

4. **Spacing & Layout (15 points)**
   - Following 8px grid system?
   - Consistent margins and padding?
   - Proper alignment?

5. **Components (15 points)**
   - Buttons match specs (8px radius, 48px height)?
   - Cards styled correctly (12px radius)?
   - Form elements match guidelines?

6. **Accessibility (10 points)**
   - Contrast ratios meet WCAG AA (4.5:1)?
   - Touch targets at least 44x44px?
   - Visible focus indicators?

Analyze carefully and provide specific, actionable feedback with exact violations and fixes.`;

  // Prepare image for Gemini
  const imagePart = {
    inlineData: {
      data: request.imageBase64,
      mimeType: "image/png"
    }
  };

  try {
    // Generate analysis
    const result = await model.generateContent([
      systemPrompt,
      imagePart
    ]);

    const response = await result.response;
    const text = response.text();
    
    // Parse JSON response
    const analysis = JSON.parse(text);
    
    return analysis;
  } catch (error: any) {
    console.error('Gemini analysis error:', error);
    
    // Handle rate limiting
    if (error.message?.includes('429')) {
      throw new Error('Rate limit exceeded. Free tier allows 15 requests/minute, 1500/day.');
    }
    
    // Handle invalid API key
    if (error.message?.includes('API key')) {
      throw new Error('Invalid Gemini API key. Get one at https://aistudio.google.com/app/apikey');
    }
    
    throw error;
  }
}
```

### Step 4: Create Walmart Prompt Helper

Create: **`server/src/services/walmart-prompt.ts`**

```typescript
export function generateWalmartCompliancePrompt(): string {
  return `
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
}
```

### Step 5: Update Main Route to Use Gemini

**File: `server/src/routes/analyze.ts`**

```typescript
import { Request, Response } from 'express';
import { captureWebsiteScreenshot } from '../services/screenshot';
import { analyzeWithGemini } from '../services/gemini-analyzer';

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

    // Analyze with Gemini (FREE!)
    console.log('Analyzing with Gemini AI...');
    const analysis = await analyzeWithGemini({
      imageBase64,
      type,
      checkWalmartCompliance: options?.checkWalmartCompliance ?? true
    });

    // Return results
    res.json({
      ...analysis,
      screenshot: type === 'url' ? imageBase64 : undefined,
      aiProvider: 'gemini-2.0-flash' // Track which AI was used
    });

  } catch (error: any) {
    console.error('Analysis error:', error);
    
    // Provide helpful error messages
    if (error.message?.includes('Rate limit')) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded',
        message: 'Free tier allows 15 requests/minute, 1500/day. Please try again in a moment.',
        retryAfter: 60
      });
    }
    
    if (error.message?.includes('API key')) {
      return res.status(401).json({ 
        error: 'Invalid API key',
        message: 'Please check your GEMINI_API_KEY environment variable.'
      });
    }
    
    res.status(500).json({ 
      error: 'Analysis failed',
      message: error.message 
    });
  }
}
```

### Step 6: Environment Variables

**File: `.env`**

```env
# Google Gemini API (FREE - no credit card needed!)
GEMINI_API_KEY=AIza...your-key-here

# Server
PORT=3001
NODE_ENV=production
```

---

## Vercel Deployment (Simplest Option)

### Option A: Vercel Serverless Function

**File: `/api/analyze-design.ts`**

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { type, data } = req.body;
    
    // For URL analysis, you'd need to capture screenshot here
    // For simplicity, assuming image data is provided
    let imageBase64: string = type === 'image' 
      ? data.replace(/^data:image\/\w+;base64,/, '')
      : data; // URL screenshot would go here

    // Initialize Gemini
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096,
        responseMimeType: "application/json",
      }
    });

    const prompt = `You are an expert UX designer and Walmart brand compliance specialist.

[Include full Walmart guidelines here - see walmart-prompt.ts above]

Analyze this design and return JSON with: uxScore, hierarchyFeedback, accessibilityFeedback, layoutFeedback, walmartBrandCompliance (score, compliant, issues), suggestions, heatmapAreas.`;

    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: "image/png"
      }
    };

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const analysis = JSON.parse(response.text());

    return res.status(200).json(analysis);

  } catch (error: any) {
    console.error('Gemini error:', error);
    
    if (error.message?.includes('429')) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded. Try again in a moment.' 
      });
    }
    
    return res.status(500).json({ error: error.message });
  }
}

export const config = {
  maxDuration: 60,
};
```

**Install dependency:**
```bash
npm install @google/generative-ai
```

**Deploy:**
```bash
vercel deploy
vercel env add GEMINI_API_KEY
vercel --prod
```

---

## Full Express Server Setup

**File: `server/src/index.ts`**

```typescript
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { analyzeDesignRoute } from './routes/analyze';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    ai: 'gemini-2.0-flash',
    free: true 
  });
});

// Analysis endpoint
app.post('/api/analyze-design', analyzeDesignRoute);

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🤖 Using Gemini AI (FREE tier)`);
  console.log(`📊 Rate limits: 15 RPM, 1,500 RPD`);
});
```

**Install dependencies:**
```bash
npm install express cors dotenv @google/generative-ai
npm install -D @types/express @types/cors typescript ts-node
```

**Run locally:**
```bash
GEMINI_API_KEY=your-key npm run dev
```

---

## Gemini vs OpenAI vs Claude

| Feature | Gemini (Free) | GPT-4 Vision | Claude 3.5 |
|---------|---------------|--------------|------------|
| **Cost** | **$0 (FREE)** | $0.01-0.05/analysis | $0.015-0.04/analysis |
| **Rate Limit** | 15/min, 1,500/day | Pay-as-you-go | Pay-as-you-go |
| **Image Analysis** | ✅ Excellent | ✅ Excellent | ✅ Excellent |
| **JSON Output** | ✅ Native | ✅ Via mode | ✅ Via prompt |
| **Speed** | ⚡ Fast (2-4s) | Medium (3-5s) | Fast (2-4s) |
| **Accuracy** | ✅ Very Good | ✅ Excellent | ✅ Excellent |
| **Setup** | ✅ Easy | Medium | Medium |
| **Credit Card** | ❌ Not needed | ✅ Required | ✅ Required |

### Accuracy Tips for Gemini:

1. **Use clear, structured prompts**
2. **Request JSON format explicitly**
3. **Provide detailed examples**
4. **Use Gemini 2.0 Flash (best for vision)**
5. **Set temperature to 0.7 for consistency**

---

## Testing Gemini Accuracy

### Test 1: Upload a Good Design
```
Expected: High UX score (8+), high compliance score (80+)
Gemini should recognize good practices
```

### Test 2: Upload a Poor Design
```
Expected: Lower UX score (5-7), specific issues identified
Gemini should catch violations
```

### Test 3: Upload Walmart.com Screenshot
```
Expected: High compliance score (85-95)
Should recognize official Walmart design
```

### Test 4: Upload Non-Walmart Design
```
Expected: Lower compliance score (40-60)
Should identify brand mismatches
```

---

## Rate Limit Handling

### Smart Caching Strategy:

```typescript
import { createHash } from 'crypto';

// Simple in-memory cache (use Redis in production)
const analysisCache = new Map<string, any>();

export async function analyzeWithGemini(request: AnalysisRequest) {
  // Create hash of image for caching
  const imageHash = createHash('md5')
    .update(request.imageBase64.substring(0, 1000)) // First 1KB
    .digest('hex');
  
  // Check cache
  const cached = analysisCache.get(imageHash);
  if (cached && Date.now() - cached.timestamp < 3600000) { // 1 hour
    console.log('Returning cached analysis');
    return cached.data;
  }
  
  // Analyze with Gemini
  const analysis = await analyzeWithGeminiAPI(request);
  
  // Cache result
  analysisCache.set(imageHash, {
    data: analysis,
    timestamp: Date.now()
  });
  
  return analysis;
}
```

### Rate Limit Queue:

```typescript
import PQueue from 'p-queue';

// Limit to 10 concurrent requests (stay under 15/min limit)
const queue = new PQueue({ 
  concurrency: 1,
  interval: 4000, // 4 seconds between requests
  intervalCap: 1  // 1 request per interval = 15/min
});

export async function analyzeWithRateLimit(request: AnalysisRequest) {
  return queue.add(() => analyzeWithGemini(request));
}
```

---

## Monitoring Free Tier Usage

```typescript
// Track usage
let requestCount = { minute: 0, day: 0, lastReset: Date.now() };

function trackUsage() {
  const now = Date.now();
  
  // Reset minute counter
  if (now - requestCount.lastReset > 60000) {
    requestCount.minute = 0;
  }
  
  // Reset day counter
  if (now - requestCount.lastReset > 86400000) {
    requestCount.day = 0;
  }
  
  requestCount.minute++;
  requestCount.day++;
  requestCount.lastReset = now;
  
  console.log(`Usage: ${requestCount.minute}/15 per minute, ${requestCount.day}/1500 per day`);
  
  // Warn if approaching limits
  if (requestCount.minute >= 12) {
    console.warn('⚠️  Approaching minute limit (12/15)');
  }
  
  if (requestCount.day >= 1400) {
    console.warn('⚠️  Approaching daily limit (1400/1500)');
  }
}
```

---

## Frontend Integration

Update `/src/app/pages/analyze-design.tsx`:

```typescript
const analyzeDesign = async (input: string, type: "image" | "url") => {
  setIsAnalyzing(true);
  setAnalysisResult(null);

  try {
    const USE_MOCK = false; // Set to false for real AI
    
    if (!USE_MOCK) {
      const apiUrl = getApiUrl();
      const endpoint = `${apiUrl}${API_ENDPOINTS.analyzeDesign}`;
      
      const response = await fetch(endpoint, {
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
        if (response.status === 429) {
          alert('Rate limit exceeded. The free tier allows 15 requests per minute. Please wait a moment and try again.');
          return;
        }
        throw new Error(`API error: ${response.status}`);
      }

      const result = await response.json();
      
      if (type === 'url' && result.screenshot) {
        setUploadedImage(`data:image/png;base64,${result.screenshot}`);
      }
      
      setAnalysisResult(result);
    }
  } catch (error) {
    console.error('Analysis error:', error);
    alert('Analysis failed. Please try again.');
  } finally {
    setIsAnalyzing(false);
  }
};
```

---

## Upgrading to Paid Gemini (If Needed)

If you exceed free tier limits:

### Gemini Pro Pricing:
```
Images: $0.00025 per image
Text: $0.075 per 1M input tokens
      $0.30 per 1M output tokens

Average analysis cost: ~$0.001-0.003
Still ~10x cheaper than GPT-4 Vision!
```

### Enable Paid Tier:
1. Go to: https://console.cloud.google.com/billing
2. Enable billing on your project
3. Same API key continues to work
4. Automatically scales beyond free limits

---

## Troubleshooting

### Error: "Invalid API Key"
```
Solution: 
1. Get key from https://aistudio.google.com/app/apikey
2. Check .env file has: GEMINI_API_KEY=AIza...
3. Restart server after adding env variable
```

### Error: "429 Rate Limit"
```
Solution:
1. Wait 60 seconds
2. Implement caching (see above)
3. Add rate limit queue (see above)
4. Upgrade to paid tier if needed
```

### Error: "Failed to parse JSON"
```
Solution:
1. Ensure prompt requests JSON explicitly
2. Set responseMimeType: "application/json"
3. Add error handling for malformed responses
```

### Poor Analysis Quality
```
Solution:
1. Use more detailed prompts
2. Provide clear examples
3. Use Gemini 2.0 Flash (not older models)
4. Adjust temperature (try 0.5-0.9)
5. Request specific formatting
```

---

## Summary: Why Gemini is Perfect for This

✅ **FREE** - 1,500 analyses per day at $0 cost
✅ **No credit card** - Get started immediately  
✅ **Excellent vision** - Great for UI analysis
✅ **Fast** - 2-4 second responses
✅ **Easy setup** - 15 minutes to deploy
✅ **Scalable** - Upgrade to paid if needed
✅ **Reliable** - Google infrastructure

### Next Steps:

1. **Get API key** (2 minutes): https://aistudio.google.com/app/apikey
2. **Install package** (1 minute): `npm install @google/generative-ai`
3. **Copy code** (5 minutes): Use examples above
4. **Deploy** (7 minutes): Vercel or Railway
5. **Test** (2 minutes): Upload a design

**Total time: 15 minutes to FREE AI analysis!** 🎉

---

**You can now analyze 1,500 designs per day for FREE with high-quality AI! 🚀**
