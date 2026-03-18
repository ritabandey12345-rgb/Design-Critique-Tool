# Complete Beginner's Guide to Deploying with FREE Gemini AI

**Total Time: 30 minutes**
**Cost: $0 (completely free!)**
**Difficulty: Beginner-friendly**

---

## What We're Going to Do

We'll add a FREE AI backend to your app so it can actually analyze designs (instead of showing fake demo data). Here's the plan:

1. ✅ Get a FREE Google Gemini API key (no credit card!)
2. ✅ Create a simple backend file
3. ✅ Test it on your computer
4. ✅ Deploy it to the internet (Vercel)
5. ✅ Connect your frontend to it
6. ✅ Test the live app!

Let's start! 🚀

---

## Part 1: Get Your FREE Gemini API Key (5 minutes)

### Step 1.1: Open Google AI Studio

1. **Open your web browser** (Chrome, Firefox, Safari, etc.)
2. **Copy this URL** and paste it in your browser:
   ```
   https://aistudio.google.com/app/apikey
   ```
3. **Press Enter** to go to the page

### Step 1.2: Sign In

1. You'll see a **"Sign in"** button or Google account prompt
2. **Click "Sign in"**
3. **Choose your Google account** (or create one if you don't have one)
4. Sign in with your password

### Step 1.3: Create API Key

1. You should now see a page that says **"Get API Key"** or **"API Keys"**
2. **Click the blue button** that says **"Create API Key"**
3. You'll see two options:
   - **"Create API key in new project"** ← Choose this one!
   - "Create API key in existing project"
4. **Click "Create API key in new project"**

### Step 1.4: Copy Your API Key

1. A popup will appear with your API key
2. It will look like: `AIzaSyC...` (a long string of letters and numbers)
3. **Click the "Copy" button** next to the key
4. **IMPORTANT:** Open a text file (Notepad, TextEdit, etc.) and **paste your key there**
5. **Keep this window open** - you'll need this key soon!

✅ **Checkpoint:** You should have an API key that starts with `AIza...` saved somewhere safe.

---

## Part 2: Choose Your Deployment Method

You have TWO options. **Choose Option A** (it's simpler for beginners):

### Option A: Vercel Serverless (Recommended for Beginners)
- ✅ Easiest setup
- ✅ No server to manage
- ✅ Free tier included
- ✅ Just one file to create

### Option B: Full Backend Server (Advanced)
- More control
- Separate backend and frontend
- Good for learning

**Let's use Option A (Vercel Serverless)!**

---

## Part 3: Set Up Vercel Serverless Backend (15 minutes)

### Step 3.1: Install Vercel CLI

Open your **terminal** (Command Prompt on Windows, Terminal on Mac):

**On Mac/Linux:**
```bash
npm install -g vercel
```

**On Windows:**
```bash
npm install -g vercel
```

Wait for it to finish installing...

### Step 3.2: Install Gemini Package

In your terminal, make sure you're in your project folder, then run:

```bash
npm install @google/generative-ai
```

This will add the Gemini AI library to your project.

✅ **Checkpoint:** You should see "added 1 package" or similar message.

### Step 3.3: Create API Folder

In your project, create a folder called `api` at the **root level** (same level as `src`).

**Using File Explorer (Windows) or Finder (Mac):**
1. Navigate to your project folder
2. Right-click → New → Folder
3. Name it `api`

**OR using terminal:**
```bash
mkdir api
```

✅ **Checkpoint:** Your project should now have a folder structure like:
```
your-project/
├── api/           ← NEW!
├── src/
├── package.json
└── ...
```

### Step 3.4: Create the Backend File

Now I'll create the actual backend code file for you:

**I've already created the file `/api/analyze-design.ts` for you!** ✅

This file contains:
- Code to connect to Gemini AI
- Walmart brand guidelines
- Image analysis logic
- Error handling

✅ **Checkpoint:** You should now have a file at `/api/analyze-design.ts` in your project.

### Step 3.5: Install Vercel Types

We need one more package for TypeScript types:

```bash
npm install --save-dev @vercel/node
```

✅ **Checkpoint:** Package installed successfully.

---

## Part 4: Update Your Frontend to Use Real API (5 minutes)

### Step 4.1: Update API Configuration

Find and open the file: `/src/app/config/api.ts`

This file is already in your project. We just need to understand it - **no changes needed yet!**

It should look like this:

```typescript
const IS_PRODUCTION = import.meta.env.PROD;
const IS_PREVIEW = import.meta.env.MODE === 'preview';

export function getApiUrl(): string {
  if (IS_PRODUCTION || IS_PREVIEW) {
    return '';  // Uses same domain as frontend
  }
  return 'http://localhost:3001';
}

export const API_ENDPOINTS = {
  analyzeDesign: '/api/analyze-design',
};
```

This is perfect! When deployed, it will automatically use your Vercel URL.

### Step 4.2: Enable Real API in Frontend

Now, open the file: `/src/app/pages/analyze-design.tsx`

**Find this line** (around line 26):
```typescript
const USE_MOCK = true;
```

**Change it to:**
```typescript
const USE_MOCK = false;
```

**Save the file!**

✅ **Checkpoint:** USE_MOCK is now set to `false`.

---

## Part 5: Test Locally (Optional but Recommended)

Before deploying, let's test on your computer!

### Step 5.1: Set Up Local Environment Variable

**On Mac/Linux:**

In your terminal, type:
```bash
export GEMINI_API_KEY="AIza..."
```

Replace `AIza...` with your actual API key (the one you copied earlier).

**On Windows (Command Prompt):**
```bash
set GEMINI_API_KEY=AIza...
```

**On Windows (PowerShell):**
```bash
$env:GEMINI_API_KEY="AIza..."
```

### Step 5.2: Install Vercel CLI Globally (if not done yet)

```bash
npm install -g vercel
```

### Step 5.3: Run Vercel Dev Server

In your terminal, in your project folder:

```bash
vercel dev
```

**What happens:**
1. Vercel will ask some questions:
   - "Set up and develop...?" → Press **Enter** (Yes)
   - "Which scope..." → Press **Enter** (your account)
   - "Link to existing project?" → Type **n** and press **Enter** (No)
   - "What's your project's name?" → Press **Enter** (default name is fine)
   - "In which directory is your code located?" → Press **Enter** (.)

2. It will start a server and show:
   ```
   Ready! Available at http://localhost:3000
   ```

### Step 5.4: Test the App

1. **Open your browser**
2. **Go to:** `http://localhost:3000`
3. **Click** "Analyze Design" in the navigation
4. **Upload an image** or **enter a URL**
5. **Click** "Upload Design" or "Analyze Website"
6. **Wait** 5-10 seconds
7. **You should see real AI analysis!** 🎉

If you see analysis results (not "Demo Analysis"), **IT WORKS!** ✅

### Step 5.5: Stop the Server

When you're done testing:
- Press **Ctrl + C** in your terminal to stop the server

---

## Part 6: Deploy to Vercel (10 minutes)

Now let's put your app on the internet!

### Step 6.1: Login to Vercel

In your terminal:

```bash
vercel login
```

**What happens:**
1. Your browser will open
2. Click **"Continue with GitHub"** (or Google/Email)
3. Sign in or create a Vercel account
4. Return to your terminal

You'll see: "Congratulations! You are now logged in."

✅ **Checkpoint:** You're logged into Vercel.

### Step 6.2: Deploy to Vercel

In your terminal, in your project folder:

```bash
vercel
```

**What happens:**
1. Vercel will ask questions (similar to before):
   - "Set up and deploy...?" → Press **Enter** (Yes)
   - "Which scope..." → Press **Enter** (your account)
   - "Link to existing project?" → Type **n** and press **Enter** (No)
   - "What's your project's name?" → Type a name like `design-ai-critic` and press **Enter**
   - "In which directory is your code located?" → Press **Enter** (.)
   - "Auto-detected Project Settings..." → Press **Enter** (Yes)

2. Vercel will build and deploy your app!
3. You'll see progress bars...
4. After 1-2 minutes, you'll see:
   ```
   ✅ Preview: https://design-ai-critic-abc123.vercel.app
   ```

✅ **Checkpoint:** Your app is deployed! But the API key isn't set yet.

### Step 6.3: Add Your API Key to Vercel

**Important:** We need to tell Vercel your Gemini API key!

**Option A: Using Terminal (Easiest)**

In your terminal:

```bash
vercel env add GEMINI_API_KEY
```

**What happens:**
1. "What's the value of GEMINI_API_KEY?" → **Paste your API key** (the one that starts with `AIza...`)
2. Press **Enter**
3. "Expose GEMINI_API_KEY to which Environments?" → Press **Enter** (all of them)
4. You'll see: "Added Environment Variable GEMINI_API_KEY"

**Option B: Using Vercel Dashboard (Visual)**

1. Go to: https://vercel.com/dashboard
2. Click on your project (e.g., `design-ai-critic`)
3. Click **"Settings"** tab at the top
4. Click **"Environment Variables"** in the left sidebar
5. Click **"Add New"** button
6. **Key:** Type `GEMINI_API_KEY`
7. **Value:** Paste your API key (starts with `AIza...`)
8. Check all three boxes: Production, Preview, Development
9. Click **"Save"**

✅ **Checkpoint:** Environment variable added!

### Step 6.4: Deploy to Production

Now that the API key is set, deploy again to production:

```bash
vercel --prod
```

**What happens:**
1. Vercel will build and deploy again (this time to production)
2. After 1-2 minutes, you'll see:
   ```
   ✅ Production: https://design-ai-critic-abc123.vercel.app
   ```

**Copy that URL!** This is your live app! 🎉

---

## Part 7: Test Your Live App (5 minutes)

### Step 7.1: Open Your App

1. **Open your browser**
2. **Paste** the production URL from above
3. You should see your Design AI Critic app!

### Step 7.2: Test Image Analysis

1. **Click** "Analyze Design" in the navigation
2. **Click** the "Upload Image" tab
3. **Drag and drop** a UI screenshot (or click to browse)
4. **Click** "Upload Design"
5. **Wait** 5-10 seconds
6. **You should see real AI analysis!** 🎉

**Expected results:**
- ✅ UX Score (0-10)
- ✅ Walmart Compliance Score (0-100%)
- ✅ Specific issues listed
- ✅ Actionable suggestions
- ✅ Heatmap overlay

### Step 7.3: Test URL Analysis (Currently Demo)

**Note:** URL analysis with screenshot capture requires a more advanced setup. For now, it will show a message.

If you want full URL analysis with screenshots:
1. Read `BACKEND_IMPLEMENTATION_GUIDE.md`
2. Set up Puppeteer (requires full backend server)

---

## Part 8: Understanding What You Built

### What Happens When You Analyze a Design:

1. **User uploads image** → Frontend converts to base64
2. **Frontend sends to** → `/api/analyze-design` (your Vercel function)
3. **Vercel function** → Calls Gemini AI with image + Walmart guidelines
4. **Gemini AI** → Analyzes design and returns JSON
5. **Vercel function** → Sends results back to frontend
6. **Frontend** → Displays beautiful analysis dashboard

### Your Tech Stack:

**Frontend:**
- React + TypeScript
- Hosted on: Vercel
- URL: Your production URL

**Backend:**
- Vercel Serverless Function
- File: `/api/analyze-design.ts`
- AI: Google Gemini 2.0 Flash (FREE)

**Cost:**
- Gemini: $0 (1,500 requests/day FREE)
- Vercel: $0 (generous free tier)
- **Total: $0/month** 🎉

---

## Part 9: Troubleshooting

### Problem: "Invalid API Key" Error

**Solution:**
1. Check you copied the full API key (starts with `AIza`)
2. Verify the environment variable in Vercel:
   - Go to vercel.com/dashboard
   - Click your project
   - Settings → Environment Variables
   - Make sure `GEMINI_API_KEY` is there
3. Redeploy: `vercel --prod`

### Problem: "Rate Limit Exceeded"

**Solution:**
- Free tier: 15 requests/minute, 1,500/day
- Wait 60 seconds and try again
- This is normal on free tier!

### Problem: "Analysis Failed" or Timeout

**Solution:**
1. Check image size (should be < 10MB)
2. Try a simpler image first
3. Check Vercel function logs:
   - vercel.com/dashboard
   - Click your project
   - Click "Functions" tab
   - Look for errors

### Problem: App Shows "Demo Analysis"

**Solution:**
1. Make sure you changed `USE_MOCK = false`
2. Make sure you redeployed after the change
3. Clear browser cache and refresh

### Problem: Can't Find `/api/analyze-design.ts` File

**Solution:**
- The file was created for you in the `/api` folder
- Check the root of your project (same level as `src`)
- If missing, create it manually and copy the code from the guide

---

## Part 10: Next Steps

### Immediate:
- ✅ You have a working AI design analyzer!
- ✅ It analyzes 1,500 designs/day for FREE
- ✅ It checks Walmart brand compliance
- ✅ It provides actionable suggestions

### This Week:
- [ ] Test with different designs
- [ ] Share with friends/colleagues
- [ ] Get feedback
- [ ] Update Walmart brand guidelines from official source

### Advanced (Later):
- [ ] Add user authentication
- [ ] Store analysis history in database
- [ ] Add PDF export
- [ ] Set up custom domain
- [ ] Implement URL screenshot capture with Puppeteer

---

## Part 11: Helpful Commands Reference

### Deploy Commands:
```bash
# Login to Vercel
vercel login

# Deploy preview
vercel

# Deploy production
vercel --prod

# Add environment variable
vercel env add GEMINI_API_KEY

# Check deployment logs
vercel logs
```

### Local Development:
```bash
# Test locally with Vercel
vercel dev

# Set environment variable (Mac/Linux)
export GEMINI_API_KEY="AIza..."

# Set environment variable (Windows CMD)
set GEMINI_API_KEY=AIza...

# Set environment variable (Windows PowerShell)
$env:GEMINI_API_KEY="AIza..."
```

### Useful Vercel Dashboard Links:
- **Dashboard:** https://vercel.com/dashboard
- **Your Project:** https://vercel.com/dashboard → Click project name
- **Environment Variables:** Project → Settings → Environment Variables
- **Function Logs:** Project → Functions tab
- **Deployments:** Project → Deployments tab

---

## Part 12: Getting Help

### Check These First:
1. **Browser Console:** Press F12 → Console tab (look for errors)
2. **Vercel Logs:** Dashboard → Your Project → Functions
3. **Environment Variables:** Dashboard → Settings → Environment Variables

### Common Questions:

**Q: How do I know if it's working?**
A: Upload an image and wait. If you see specific analysis (not "Demo Analysis"), it's working!

**Q: Why does it take 5-10 seconds?**
A: The AI is actually analyzing your design! This is normal.

**Q: Can I analyze more than 1,500 designs/day?**
A: On free tier, no. But you can upgrade to paid Gemini (still very cheap).

**Q: How do I update my API key?**
A: Vercel Dashboard → Project → Settings → Environment Variables → Edit

**Q: How do I see errors?**
A: Vercel Dashboard → Project → Functions → Click function → Logs

**Q: Can I use a custom domain?**
A: Yes! Vercel Dashboard → Project → Settings → Domains

---

## Part 13: Success Checklist

After following this guide, you should have:

- ✅ Free Gemini API key
- ✅ `/api/analyze-design.ts` file created
- ✅ `@google/generative-ai` package installed
- ✅ Frontend set to `USE_MOCK = false`
- ✅ Vercel account created
- ✅ App deployed to Vercel
- ✅ Environment variable set
- ✅ Live production URL
- ✅ Working AI analysis (test it!)

**Congratulations! You deployed your first AI-powered web app!** 🎉🚀

---

## Quick Visual Checklist

```
Step 1: Get API Key
└─ ✓ Visit aistudio.google.com/app/apikey
└─ ✓ Sign in with Google
└─ ✓ Click "Create API Key"
└─ ✓ Copy key (starts with AIza...)

Step 2: Install Packages
└─ ✓ npm install @google/generative-ai
└─ ✓ npm install --save-dev @vercel/node

Step 3: Create Backend
└─ ✓ Create /api folder
└─ ✓ File /api/analyze-design.ts created

Step 4: Update Frontend
└─ ✓ Change USE_MOCK to false

Step 5: Deploy
└─ ✓ vercel login
└─ ✓ vercel
└─ ✓ vercel env add GEMINI_API_KEY
└─ ✓ vercel --prod

Step 6: Test
└─ ✓ Visit your production URL
└─ ✓ Upload an image
└─ ✓ See real AI analysis!
```

---

**You did it! Your app is now live and analyzing designs with FREE AI!** 🎉

**Your Production URL:** (the one ending in .vercel.app)

Share it with friends and start analyzing designs!