# No-Terminal Deployment Guide (Manual Method)

**Perfect for beginners who prefer clicking over typing commands!**

**Total Time: 45 minutes**
**Cost: $0 (completely free!)**
**Difficulty: Easy - just create files and click buttons!**

---

## ✅ What You'll Do

Instead of using the terminal, you'll:
1. ✅ Manually create/edit files in your code editor
2. ✅ Use GitHub (web interface) to store your code
3. ✅ Use Vercel Dashboard (web interface) to deploy
4. ✅ No terminal commands needed!

---

## 📋 What You Need

- ✅ Your Figma Make project code (already downloaded)
- ✅ A text editor (Notepad, VS Code, Sublime Text, etc.)
- ✅ A GitHub account (free - we'll create one)
- ✅ A Vercel account (free - we'll create one)
- ✅ A Google account (for Gemini API)

---

## 🎯 Part 1: Get Your FREE Gemini API Key (5 minutes)

### Step 1.1: Go to Google AI Studio

**Open your web browser and go to:**
```
https://aistudio.google.com/app/apikey
```

### Step 1.2: Sign In

1. Click **"Sign in"** or **"Get started"**
2. Choose your Google account
3. Sign in with your password

### Step 1.3: Create API Key

1. You'll see a page with a button: **"Create API Key"**
2. **Click** the blue **"Create API Key"** button
3. Choose **"Create API key in new project"**

### Step 1.4: Copy and Save Your Key

1. A popup appears with your API key (looks like: `AIzaSyC...`)
2. **Click the Copy button** (📋 icon)
3. **Open Notepad** (Windows) or **TextEdit** (Mac)
4. **Paste the key** and **save the file** as `my-api-key.txt`
5. Put it somewhere safe (like your Desktop)

✅ **Done! Your API key is saved safely.**

---

## 📁 Part 2: Prepare Your Project Files (10 minutes)

### Step 2.1: Locate Your Project Folder

Find the folder where you downloaded your Figma Make project.

**It should contain:**
- A `src` folder
- A `package.json` file
- Maybe a `README.md` file

### Step 2.2: Create the `api` Folder

**If you don't already have an `api` folder:**

1. **Right-click** inside your project folder
2. **Click** "New Folder" (Windows) or "New Folder" (Mac)
3. **Name it:** `api`

**Your project should now look like:**
```
your-project/
├── api/           ← NEW!
├── src/
├── package.json
└── ...
```

### Step 2.3: Create the Backend File

**Open your text editor** (Notepad, VS Code, Sublime Text, etc.)

**Create a new file and copy-paste this ENTIRE code:**

```typescript
import type { VercelRequest, VercelResponse } from '@vercel/node';
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST.' });
  }

  try {
    const { type, data } = req.body;
    
    // Get image data
    let imageBase64: string;
    if (type === 'image') {
      // Remove the data URL prefix if present
      imageBase64 = data.replace(/^data:image\/\w+;base64,/, '');
    } else {
      // For URL type, we expect the screenshot to already be captured
      imageBase64 = data;
    }

    console.log('Starting analysis with Gemini AI...');

    // Initialize Gemini model (FREE tier)
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash-exp",
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 4096,
        responseMimeType: "application/json",
      }
    });

    // Create the analysis prompt with Walmart brand guidelines
    const prompt = `You are an expert UX designer and Walmart brand compliance specialist.

OFFICIAL WALMART BRAND GUIDELINES:

## COLOR PALETTE

Primary Colors:
- Walmart Blue: #0071DC (RGB 0, 113, 220) - Primary brand color for CTAs, links, key UI elements
- Walmart Yellow/Gold: #FFC220 (RGB 255, 194, 32) - Accent color, highlights, Spark logo

Secondary Colors:
- Dark Blue: #004F9A (RGB 0, 79, 154) - Secondary actions, hover states
- Light Blue: #0091DA (RGB 0, 145, 218) - Informational messages, backgrounds

Neutral Colors:
- Dark Gray: #2E2F32 (RGB 46, 47, 50) - Primary text color, headings
- Medium Gray: #74767B (RGB 116, 118, 123) - Secondary text, descriptions
- Light Gray: #E6E6E6 (RGB 230, 230, 230) - Borders, dividers, backgrounds
- Off White: #F2F2F2 (RGB 242, 242, 242) - Page backgrounds, cards

Functional Colors:
- Success Green: #1B8A3F - Success messages, confirmations
- Warning Orange: #FF8C00 - Warning messages, alerts
- Error Red: #E02B2B - Error messages, destructive actions

## TYPOGRAPHY

Primary Font: Everyday Sans
Font Family Stack: Everyday Sans, 'Helvetica Neue', Helvetica, Arial, sans-serif

Font Weights:
- Regular (400): Body text, descriptions
- Medium (500): Subheadings, emphasized text
- Semi-Bold (600): Headings, buttons, navigation (PREFERRED FOR HEADINGS)
- Bold (700): Major headings, hero text (use sparingly)

Type Scale:
- Display Large: 48px desktop / 36px mobile - Hero headings
- Display: 36px desktop / 28px mobile - Page titles
- Heading 1: 28px desktop / 24px mobile - Primary headings
- Heading 2: 24px desktop / 20px mobile - Secondary headings
- Body: 16px - Standard body text
- Body Small: 14px - Secondary information, labels

## SPACING SYSTEM

- Base Unit: 8px
- Scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px, 128px
- Rule: All spacing should be multiples of 8px

## COMPONENTS

Buttons:
- Primary Background: #0071DC (Walmart Blue)
- Text Color: #FFFFFF (White)
- Border Radius: 8px
- Padding: 12px 24px
- Minimum Height: 48px

Cards:
- Border Radius: 12px
- Shadow: 0 2px 8px rgba(0, 0, 0, 0.1)
- Padding: 24px

Form Inputs:
- Height: 48px
- Border Radius: 8px
- Focus Color: #0071DC

## ACCESSIBILITY REQUIREMENTS (WCAG AA)

- Normal Text Contrast: 4.5:1 minimum
- Large Text Contrast: 3:1 minimum
- Touch Targets: 44x44px minimum (48x48px recommended)

---

Analyze this ${type === 'url' ? 'website screenshot' : 'UI design'} and provide comprehensive feedback.

Return ONLY valid JSON in this EXACT format (no markdown, no code blocks, just pure JSON):

{
  "uxScore": 7.5,
  "hierarchyFeedback": "The visual hierarchy is clear with distinct heading levels. The navigation is prominent and easy to locate. Content sections are well-organized with consistent spacing between elements.",
  "accessibilityFeedback": "Color contrast ratios appear adequate for most text. Interactive elements are sufficiently sized for touch targets. Focus states should be verified for keyboard navigation, and ARIA labels may be needed for screen readers.",
  "layoutFeedback": "The layout follows a consistent grid system with proper alignment. Spacing appears to follow an 8px base unit. The design is balanced with good use of whitespace, though some sections could benefit from more breathing room.",
  "walmartBrandCompliance": {
    "score": 75,
    "compliant": true,
    "issues": [
      "Primary CTA buttons should use Walmart Blue (#0071DC) - currently using a different shade",
      "Font family should be Bogle or approved fallback - verify font stack includes proper fallbacks",
      "Button border radius should be 8px to match brand guidelines",
      "Ensure all spacing follows 8px grid system - some margins appear inconsistent",
      "Logo clear space requirements may not be met - ensure minimum spacing around brand elements"
    ]
  },
  "suggestions": [
    "Update primary button colors to Walmart Blue (#0071DC) for better brand consistency",
    "Increase font weight to 600 (semi-bold) for all headings to match brand typography standards",
    "Add 8px more padding to card components to improve visual breathing room",
    "Implement a consistent 8px spacing grid throughout the entire design",
    "Ensure all interactive elements meet 48x48px minimum touch target size",
    "Add visible focus indicators (2px solid #0071DC outline) for keyboard navigation",
    "Consider using Walmart Yellow (#FFC220) sparingly for important call-out elements",
    "Verify color contrast ratios meet WCAG AA standards (4.5:1 for normal text)"
  ],
  "heatmapAreas": [
    {
      "type": "low-contrast",
      "x": 15,
      "y": 20,
      "width": 25,
      "height": 8
    },
    {
      "type": "cluttered",
      "x": 45,
      "y": 35,
      "width": 30,
      "height": 15
    },
    {
      "type": "weak-hierarchy",
      "x": 60,
      "y": 10,
      "width": 20,
      "height": 12
    }
  ]
}

COMPLIANCE SCORING CRITERIA (0-100 points):

1. Color Usage (25 points):
   - Primary CTAs using Walmart Blue (#0071DC)? +10
   - Color palette limited to brand colors? +10
   - Proper functional color usage? +5

2. Typography (20 points):
   - Bogle font or approved fallback? +10
   - Correct font weights (600 for headings)? +7
   - Type scale matches guidelines? +3

3. Logo & Branding (15 points):
   - Walmart Spark visible and properly placed? +8
   - Adequate clear space around logo? +4
   - Logo used correctly (no distortion)? +3

4. Spacing & Layout (15 points):
   - Following 8px grid system? +8
   - Consistent margins and padding? +4
   - Proper alignment? +3

5. Components (15 points):
   - Buttons match specs (8px radius, 48px height)? +8
   - Cards styled correctly (12px radius)? +4
   - Form elements match guidelines? +3

6. Accessibility (10 points):
   - Contrast ratios meet WCAG AA (4.5:1)? +5
   - Touch targets at least 44x44px? +3
   - Visible focus indicators? +2

Analyze the design carefully and provide specific, actionable feedback with exact violations and fixes.`;

    // Prepare image for Gemini
    const imagePart = {
      inlineData: {
        data: imageBase64,
        mimeType: "image/png"
      }
    };

    // Generate analysis with Gemini AI
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    console.log('Gemini response received');
    
    // Parse JSON response
    let analysis;
    try {
      analysis = JSON.parse(text);
    } catch (parseError) {
      console.error('Failed to parse Gemini response:', text);
      throw new Error('AI returned invalid JSON format');
    }

    // Return analysis results
    return res.status(200).json({
      ...analysis,
      screenshot: type === 'url' ? imageBase64 : undefined,
      aiProvider: 'gemini-2.0-flash-exp'
    });

  } catch (error: any) {
    console.error('Analysis error:', error);
    
    // Handle specific error types
    if (error.message?.includes('429') || error.status === 429) {
      return res.status(429).json({ 
        error: 'Rate limit exceeded',
        message: 'Free tier allows 15 requests per minute, 1,500 per day. Please wait a moment and try again.',
        retryAfter: 60
      });
    }
    
    if (error.message?.includes('API key') || error.message?.includes('API_KEY')) {
      return res.status(401).json({ 
        error: 'Invalid API key',
        message: 'Please check your GEMINI_API_KEY environment variable. Get one at https://aistudio.google.com/app/apikey'
      });
    }
    
    // Generic error
    return res.status(500).json({ 
      error: 'Analysis failed',
      message: error.message || 'Unknown error occurred'
    });
  }
}

// Vercel configuration
export const config = {
  maxDuration: 60, // 60 seconds timeout
};
```

**Save this file as:**
- **File name:** `analyze-design.ts`
- **Location:** Inside the `api` folder you just created
- **Full path:** `your-project/api/analyze-design.ts`

✅ **Done! Backend file created.**

### Step 2.4: Update package.json

**Find and open:** `package.json` in your project folder

**Look for the `"dependencies"` section.** It should look something like:
```json
"dependencies": {
  "react": "18.3.1",
  ...other packages...
}
```

**Add these TWO new lines** inside the dependencies section (add a comma after the last existing item):

```json
"dependencies": {
  ...existing packages...,
  "@google/generative-ai": "^0.24.1",
  "@vercel/node": "^5.6.15"
}
```

**Example of what it should look like:**
```json
"dependencies": {
  "react": "18.3.1",
  "react-dom": "18.3.1",
  "lucide-react": "0.487.0",
  "@google/generative-ai": "^0.24.1",
  "@vercel/node": "^5.6.15"
}
```

**Save the file.**

✅ **Done! Dependencies added.**

---

## 🐙 Part 3: Set Up GitHub (10 minutes)

GitHub will store your code online so Vercel can access it.

### Step 3.1: Create a GitHub Account

**Go to:** https://github.com/signup

1. **Enter your email** address
2. **Create a password**
3. **Choose a username**
4. **Complete the verification**
5. **Click** "Create account"

**Check your email** and verify your account.

✅ **Done! GitHub account created.**

### Step 3.2: Create a New Repository

1. **Go to:** https://github.com/new
2. You'll see a page: "Create a new repository"

**Fill in the details:**
- **Repository name:** `design-ai-critic` (or any name you like)
- **Description:** "AI-powered design analysis tool with Walmart brand compliance"
- **Public or Private:** Choose **Public** (free)
- **DO NOT check** "Add a README file"
- **DO NOT add** .gitignore or license yet

3. **Click** the green **"Create repository"** button

✅ **Done! Repository created.**

### Step 3.3: Upload Your Code to GitHub

After creating the repository, you'll see a page with instructions. **Ignore the terminal commands!**

Instead:

1. **Look for the section:** "…or upload an existing file"
2. **Click** the link that says **"uploading an existing file"**
3. You'll see a page: "Add files to your repository"

**Now upload your files:**

**Method 1: Drag and Drop (Recommended)**
1. **Open your project folder** in File Explorer (Windows) or Finder (Mac)
2. **Select ALL files and folders** (including `api`, `src`, `package.json`, etc.)
3. **Drag them** into the GitHub page where it says "Drag files here"
4. **Wait** for all files to upload (might take 30-60 seconds)

**Method 2: Choose Files**
1. **Click** "choose your files"
2. **Select all files** from your project
3. **Click** "Open"
4. **Note:** You might need to upload folders separately

**After uploading:**
1. Scroll down to the bottom
2. In the "Commit changes" box, it should say "Add files via upload"
3. **Click** the green **"Commit changes"** button

**Wait for it to finish...**

✅ **Done! Your code is on GitHub.**

**Verify:** You should now see all your files listed on the GitHub page, including the `api` folder with `analyze-design.ts` inside.

---

## 🚀 Part 4: Deploy with Vercel (15 minutes)

### Step 4.1: Create a Vercel Account

**Go to:** https://vercel.com/signup

1. **Click** "Continue with GitHub"
2. **Authorize Vercel** to access your GitHub account
3. **Complete the signup** process

✅ **Done! Vercel account created and connected to GitHub.**

### Step 4.2: Import Your Project

1. After signing up, you should see the Vercel Dashboard
2. **Click** the big **"Add New..."** button (top right)
3. **Click** "Project"
4. You'll see: "Import Git Repository"

**Find your repository:**
- You should see your GitHub repositories listed
- **Find** `design-ai-critic` (or whatever you named it)
- **Click** the **"Import"** button next to it

### Step 4.3: Configure Your Project

You'll see a page: "Configure Project"

**Important settings:**

1. **Project Name:** Leave as is (or change if you want)
2. **Framework Preset:** Should auto-detect "Vite" - **leave it**
3. **Root Directory:** Leave as `./`
4. **Build Command:** Should be auto-filled - **leave it**
5. **Output Directory:** Should be auto-filled - **leave it**

**DO NOT click Deploy yet! We need to add the API key first.**

### Step 4.4: Add Environment Variable (API Key)

**On the same "Configure Project" page:**

1. **Scroll down** to find: **"Environment Variables"** section
2. **Click** to expand it

**Add your Gemini API key:**

1. **Key (NAME):** Type `GEMINI_API_KEY`
2. **Value:** Paste your API key from the Notepad file you saved earlier (starts with `AIza...`)
3. **Click** "Add" button

**You should now see:**
```
GEMINI_API_KEY: AIzaSy... (hidden)
```

✅ **Done! API key added.**

### Step 4.5: Deploy!

Now you're ready!

1. **Scroll to the bottom** of the page
2. **Click** the big blue **"Deploy"** button

**What happens:**
- Vercel starts building your app
- You'll see a page with animated progress
- Building... (might take 2-3 minutes)
- Wait for it...

**When it's done:**
- You'll see: **"Congratulations! You just deployed..."** 🎉
- You'll see a **preview image** of your app
- You'll see a **URL** like: `https://design-ai-critic-abc123.vercel.app`

**Click** the "Visit" button or **copy the URL**

✅ **Done! Your app is LIVE!**

---

## 🎨 Part 5: Test Your Live App (5 minutes)

### Step 5.1: Open Your App

1. **Paste your Vercel URL** in a new browser tab
2. Your app should load!

### Step 5.2: Test the AI Analysis

1. **Click** "Analyze Design" in the navigation
2. **Click** the "Upload Image" tab
3. **Drag an image** into the upload area (any UI screenshot)
4. **Click** "Upload Design"
5. **Wait** 5-10 seconds (the AI is working!)

**Expected results:**
- ✅ UX Score (0-10)
- ✅ Walmart Compliance Score (0-100%)
- ✅ List of specific issues
- ✅ Actionable suggestions
- ✅ Heatmap overlay

**If you see all this:** 🎉 **SUCCESS! Your AI app is working!**

**If you see "Demo Analysis":**
- Go back to Vercel Dashboard
- Check the Environment Variables
- Make sure `GEMINI_API_KEY` is set correctly

---

## 🔧 Part 6: Make Updates Later

**If you need to update your code:**

### Method 1: Upload New Files to GitHub

1. **Go to your GitHub repository:** https://github.com/your-username/design-ai-critic
2. **Click** on the file you want to update
3. **Click** the pencil icon (Edit)
4. **Make your changes**
5. **Scroll down** and click "Commit changes"
6. **Vercel automatically redeploys!** (takes 2 minutes)

### Method 2: Add New Files

1. **Go to your GitHub repository**
2. **Click** "Add file" → "Upload files"
3. **Drag your new files**
4. **Commit changes**
5. **Vercel automatically redeploys!**

### Update Environment Variables

1. **Go to:** https://vercel.com/dashboard
2. **Click** your project
3. **Click** "Settings" tab
4. **Click** "Environment Variables" in sidebar
5. **Edit or add** variables
6. **Redeploy** if needed

---

## 📊 Understanding What You Built

### Your Project Structure:

```
your-project/
├── api/
│   └── analyze-design.ts    ← Backend API (connects to Gemini)
├── src/
│   └── app/
│       ├── pages/
│       │   └── analyze-design.tsx    ← Frontend page
│       └── config/
│           └── api.ts    ← API configuration
├── package.json    ← Project dependencies
└── ...
```

### How It Works:

1. **User uploads image** → Frontend (`analyze-design.tsx`)
2. **Frontend sends to** → Backend API (`/api/analyze-design.ts`)
3. **Backend calls** → Google Gemini AI
4. **Gemini analyzes** → Returns JSON with scores and feedback
5. **Backend sends back** → To frontend
6. **Frontend displays** → Beautiful dashboard with results

### Cost:

- **Gemini AI:** $0 (1,500 analyses/day FREE)
- **Vercel Hosting:** $0 (free tier)
- **GitHub:** $0 (free)
- **Total:** $0/month! 🎉

---

## ❓ Troubleshooting

### "npm install" or "vercel" commands don't work

**Solution:** You don't need them! This guide uses the web interface only. Everything is done through:
- GitHub website (for code storage)
- Vercel website (for deployment)
- No terminal needed!

### "Build failed" on Vercel

**Check these:**
1. **Did you upload ALL files to GitHub?** (including `api` folder)
2. **Did you add the dependencies to package.json?**
3. **Did you add the GEMINI_API_KEY environment variable?**

**To see the error:**
1. Go to Vercel Dashboard
2. Click your project
3. Click "Deployments" tab
4. Click the failed deployment
5. Read the error message

### "Invalid API key" when analyzing

**Check:**
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Make sure `GEMINI_API_KEY` exists
3. Make sure the value starts with `AIza` and is complete
4. If you need to update it:
   - Click the three dots (...) next to the variable
   - Click "Edit"
   - Paste the correct key
   - Click "Save"
5. Redeploy your app:
   - Go to "Deployments" tab
   - Click the three dots on the latest deployment
   - Click "Redeploy"

### App still shows "Demo Analysis"

This means the frontend is not calling the real API.

**Check:** `src/app/pages/analyze-design.tsx`

**Find this line (around line 56):**
```typescript
const USE_MOCK = true;
```

**Change it to:**
```typescript
const USE_MOCK = false;
```

**Save the file and upload the updated file to GitHub.**

Vercel will automatically redeploy.

### "Rate Limit Exceeded"

This means you've used too many analyses too quickly.

**Free tier limits:**
- 15 analyses per minute
- 1,500 analyses per day

**Solution:** Wait 60 seconds and try again.

---

## ✅ Success Checklist

- [ ] Got Gemini API key from Google AI Studio
- [ ] Saved API key in a text file
- [ ] Created `api` folder in my project
- [ ] Created `analyze-design.ts` file in the `api` folder
- [ ] Updated `package.json` with new dependencies
- [ ] Created GitHub account
- [ ] Created GitHub repository
- [ ] Uploaded all project files to GitHub (including `api` folder)
- [ ] Created Vercel account (connected to GitHub)
- [ ] Imported project from GitHub to Vercel
- [ ] Added `GEMINI_API_KEY` environment variable in Vercel
- [ ] Deployed the project
- [ ] Got production URL from Vercel
- [ ] Opened the app in browser
- [ ] Uploaded a test image
- [ ] Saw real AI analysis (not demo)
- [ ] Shared with friends! 🎉

**When all are ✅, you're DONE!**

---

## 🎉 Congratulations!

**You just built and deployed an AI-powered web app - WITHOUT using the terminal!**

**What you did:**
- ✅ Created backend API with Gemini AI
- ✅ Stored code on GitHub
- ✅ Deployed to Vercel
- ✅ Added environment variables
- ✅ Got a live production URL

**What your app can do:**
- ✅ Analyze 1,500 designs per day for FREE
- ✅ Check Walmart brand compliance
- ✅ Provide UX feedback with scores
- ✅ Show visual heatmaps
- ✅ Give actionable suggestions

**All for $0/month!**

---

## 🔗 Important Links

**Your Accounts:**
- GitHub: https://github.com/your-username
- Vercel: https://vercel.com/dashboard
- Google AI: https://aistudio.google.com

**Your Project:**
- GitHub Repo: https://github.com/your-username/design-ai-critic
- Live App: https://design-ai-critic-abc123.vercel.app (your URL)

**Resources:**
- Gemini API Docs: https://ai.google.dev/docs
- Vercel Docs: https://vercel.com/docs
- GitHub Help: https://docs.github.com

---

**Save this guide! You can use this method for any project you build!** 🚀

**No terminal needed - just files, clicks, and magic!** ✨
