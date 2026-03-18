# Visual Step-by-Step Walkthrough 🎯

**Follow these exact steps - no technical knowledge needed!**

---

## 📋 Before You Start

You need:
- ✅ A computer with internet
- ✅ A web browser (Chrome, Firefox, Safari)
- ✅ A Google account (Gmail account)
- ✅ Your Figma Make project (the code Figma generated for you)

**Time needed: 40 minutes**

---

## 📥 Step 0: Download Your Code from Figma Make

**This is IMPORTANT - do this first!**

### 0.1 Export Your Code

You're currently in Figma Make. Here's how to get your code:

**Method 1: Download as ZIP (Recommended)**

1. In Figma Make, look for a **Download** or **Export** button (usually top-right)
2. Click **"Download Code"** or **"Export Project"**
3. Your browser will download a ZIP file (like `design-ai-critic.zip`)
4. The file will be in your **Downloads** folder

**Method 2: Copy Files Manually**

If there's no download button, you can copy files:
1. You'll need to manually create the folder structure on your computer
2. Copy each file's content from Figma Make
3. (Download method is much easier!)

### 0.2 Extract the ZIP File

1. **Go to your Downloads folder**
   - Windows: Open File Explorer → Click "Downloads"
   - Mac: Open Finder → Click "Downloads"

2. **Find the ZIP file** (probably called something like `design-ai-critic.zip` or `my-make-file.zip`)

3. **Extract it:**
   - Windows: Right-click the ZIP → Click "Extract All" → Click "Extract"
   - Mac: Double-click the ZIP file (it extracts automatically)

4. **You should now have a folder** with your code!

### 0.3 Move to a Good Location (Optional but Recommended)

**Move your project folder to somewhere easy to find:**

**Windows:**
1. Create a folder: `C:\Projects\`
2. Move your extracted folder there
3. Final path: `C:\Projects\design-ai-critic\`

**Mac:**
1. Create a folder in your home: `~/Projects/`
2. Move your extracted folder there
3. Final path: `~/Projects/design-ai-critic/`

**Remember this location - you'll need it!**

✅ **Success:** You have your code on your computer!

---

## 🎬 Step 1: Get Your FREE API Key

### 1.1 Open the Website

**Copy this URL:**
```
https://aistudio.google.com/app/apikey
```

**Paste it in your browser** and press Enter.

### 1.2 Sign In

You'll see a Google sign-in page.

**Click the button that says:** "Sign in" or "Continue with Google"

**Choose your Google account** from the list.

### 1.3 Create the Key

You'll see a page with a big button.

**Click the blue button** that says: **"Create API Key"**

**Important:** Choose the option that says **"Create API key in new project"**

### 1.4 Copy Your Key

A box will pop up showing your API key.

**What it looks like:**
```
AIzaSyBKx7_example_key_1234567890abcdef
```

**Click the "Copy" icon** next to the key (looks like two overlapping squares)

**Open Notepad** (Windows) or **TextEdit** (Mac) and **paste the key there**.

**Keep this window open!**

✅ **Success:** You now have an API key!

---

## 💻 Step 2: Open Your Terminal

### On Windows:

1. **Press** the Windows key on your keyboard
2. **Type:** `cmd`
3. **Press** Enter
4. A black window will open - this is your terminal!

### On Mac:

1. **Press** Command + Space
2. **Type:** `terminal`
3. **Press** Enter
4. A white/black window will open - this is your terminal!

✅ **Success:** Your terminal is open!

---

## 📂 Step 2.5: Navigate to Your Project Folder

**SUPER IMPORTANT:** You need to be inside your project folder!

### Find Your Project Path

Remember where you put your code in Step 0.3? 

**Example paths:**
- Windows: `C:\Projects\design-ai-critic`
- Mac: `~/Projects/design-ai-critic`

### Navigate to Your Folder

In your terminal, type `cd` followed by your project path:

**Windows Example:**
```bash
cd C:\Projects\design-ai-critic
```

**Mac Example:**
```bash
cd ~/Projects/design-ai-critic
```

**Or use the Downloads folder if you didn't move it:**

**Windows:**
```bash
cd %USERPROFILE%\Downloads\design-ai-critic
```

**Mac:**
```bash
cd ~/Downloads/design-ai-critic
```

**Press Enter.**

### Verify You're in the Right Place

Type this command:

**Windows:**
```bash
dir
```

**Mac/Linux:**
```bash
ls
```

**Press Enter.**

**You should see files like:**
- `package.json`
- `src` (folder)
- `api` (folder)
- `README.md`

**If you see these files:** ✅ **Perfect! You're in the right place!**

**If you DON'T see these files:**
- You're in the wrong folder
- Try the `cd` command again with the correct path
- Or navigate using File Explorer/Finder to find where the folder actually is

✅ **Success:** You're in your project folder!

---

## 📦 Step 3: Install Required Packages

In your terminal, **type or copy-paste** each command below, then **press Enter** after each one:

### Command 1: Install Vercel
```bash
npm install -g vercel
```

**Wait** for it to finish (you'll see text scrolling, this is normal).

When it's done, you'll see your cursor blinking again.

### Command 2: Install Gemini Package
```bash
npm install @google/generative-ai
```

**Wait** for it to finish.

### Command 3: Install Vercel Types
```bash
npm install --save-dev @vercel/node
```

**Wait** for it to finish.

✅ **Success:** All packages installed!

---

## 📁 Step 4: Verify Your Files

Your project should now have these files:

```
your-project-folder/
├── api/
│   └── analyze-design.ts    ← This file was created for you!
├── src/
│   └── app/
│       └── pages/
│           └── analyze-design.tsx
├── package.json
└── ...
```

**To check:**

1. Open your project folder in File Explorer (Windows) or Finder (Mac)
2. Look for a folder named `api`
3. Inside `api`, you should see a file called `analyze-design.ts`

**If you don't see it:** Don't worry! I created it for you. Check again.

✅ **Success:** Files are ready!

---

## 🚀 Step 5: Deploy to Vercel

Now we'll put your app on the internet!

### 5.1 Login to Vercel

In your terminal, **type:**
```bash
vercel login
```

**Press Enter.**

**What happens:**
- Your web browser will open automatically
- You'll see a Vercel login page

**Click:** "Continue with GitHub" (or Google/Email)

**Sign in** or **create a Vercel account** (it's free!)

**Go back to your terminal** - you should see: "Congratulations! You are now logged in."

✅ **Success:** You're logged into Vercel!

### 5.2 Deploy Your App

In your terminal, **type:**
```bash
vercel
```

**Press Enter.**

**Vercel will ask you questions. Here's what to do:**

**Question 1:** "Set up and deploy...?"
- **Just press Enter** (means "Yes")

**Question 2:** "Which scope...?"
- **Just press Enter** (uses your account)

**Question 3:** "Link to existing project?"
- **Type:** `n`
- **Press Enter** (means "No")

**Question 4:** "What's your project's name?"
- **Type:** `design-ai-critic` (or any name you like)
- **Press Enter**

**Question 5:** "In which directory is your code located?"
- **Just press Enter** (uses current folder)

**Question 6:** "Auto-detected Project Settings..."
- **Just press Enter** (means "Yes, that's correct")

**Now wait!** Vercel is building your app. You'll see:
- Uploading files...
- Building...
- ✓ Success messages

**After 1-2 minutes**, you'll see a URL like:
```
✅ Preview: https://design-ai-critic-abc123.vercel.app
```

✅ **Success:** Your app is online! (But we're not done yet)

---

## 🔑 Step 6: Add Your API Key to Vercel

Your app is online, but it doesn't have the API key yet!

### Method 1: Using Terminal (Recommended)

In your terminal, **type:**
```bash
vercel env add GEMINI_API_KEY
```

**Press Enter.**

**Question 1:** "What's the value of GEMINI_API_KEY?"
- **Go to your Notepad/TextEdit** where you saved your key
- **Copy the key** (it starts with `AIza...`)
- **Paste it in the terminal**
- **Press Enter**

**Question 2:** "Expose GEMINI_API_KEY to which Environments?"
- **Just press Enter** (selects all - Production, Preview, Development)

You'll see: "✓ Added Environment Variable GEMINI_API_KEY"

✅ **Success:** API key is added!

---

## 🌐 Step 7: Deploy to Production

Now we'll deploy the final version!

In your terminal, **type:**
```bash
vercel --prod
```

**Press Enter.**

**Wait** for Vercel to build again (1-2 minutes).

When it's done, you'll see:
```
✅ Production: https://design-ai-critic-abc123.vercel.app
```

**Copy this URL!** This is your live app!

✅ **Success:** Your app is LIVE with AI! 🎉

---

## 🎨 Step 8: Test Your App

### 8.1 Open Your App

1. **Open your web browser**
2. **Paste the Production URL** from Step 7
3. **Press Enter**

You should see your beautiful Design AI Critic app!

### 8.2 Test Image Analysis

1. **Click** "Analyze Design" in the top navigation
2. **Click** the "Upload Image" tab
3. **Find a UI design screenshot** on your computer (any image of a website or app)
4. **Drag the image** into the upload area (or click to browse)
5. **Click** "Upload Design"
6. **WAIT 5-10 seconds** (the AI is working!)

**You should now see:**
- ✅ A UX Score (like 7.8/10)
- ✅ Walmart Compliance Score (like 75%)
- ✅ A list of issues
- ✅ Suggestions
- ✅ A heatmap overlay on your image

**If you see all this:** 🎉 **IT WORKS! You did it!**

**If you see "Demo Analysis":** Go back and check Step 6 (API key)

---

## 🎯 Common Questions

### "What if I get an error in the terminal?"

**Don't panic!** Try these:

1. **Make sure you're in your project folder**
   - In terminal, type: `pwd` (Mac/Linux) or `cd` (Windows)
   - You should see your project path

2. **Try the command again**
   - Sometimes it just needs a second try

3. **Check your internet connection**
   - Vercel needs internet to work

### "I can't find the terminal on Windows"

1. Click the Windows Start button
2. Type `cmd`
3. Click "Command Prompt"

### "The API key doesn't work"

1. Make sure you copied the ENTIRE key (starts with `AIza` and is very long)
2. No spaces before or after the key
3. Try adding it again with: `vercel env add GEMINI_API_KEY`

### "It says 'Rate Limit Exceeded'"

This means you've analyzed too many images too fast!

**Solution:** Wait 60 seconds and try again.

**Free tier limits:**
- 15 analyses per minute
- 1,500 analyses per day

### "How do I see errors?"

**Option 1: Browser Console**
1. Open your app in browser
2. Press F12 on keyboard
3. Click "Console" tab
4. Look for red error messages

**Option 2: Vercel Dashboard**
1. Go to: https://vercel.com/dashboard
2. Click your project name
3. Click "Functions" tab
4. Look for errors in the logs

---

## 📊 Understanding Your App

### What You Built:

**Frontend (What users see):**
- Beautiful UI with rounded cards
- Drag-and-drop image upload
- URL input for website analysis
- Analysis results dashboard

**Backend (The magic):**
- Vercel serverless function
- Connects to Google Gemini AI
- Analyzes designs in 5-10 seconds
- Checks Walmart brand compliance

**Cost:**
- Gemini AI: $0 (FREE - 1,500/day)
- Vercel Hosting: $0 (free tier)
- **Total: $0 per month!** 🎉

### What Happens When Someone Uses It:

1. User uploads image → Image sent to your Vercel function
2. Vercel function → Sends to Google Gemini AI
3. Gemini AI → Analyzes the design
4. Gemini AI → Returns detailed feedback
5. Your app → Shows beautiful results!

---

## 🎓 Next Steps

### Right Now:
- ✅ Test with different images
- ✅ Share the URL with friends
- ✅ Celebrate - you deployed an AI app! 🎉

### This Week:
- [ ] Try 10 different designs
- [ ] Read the Walmart Brand Guidelines
- [ ] Learn about UX scoring
- [ ] Show it to your team/classmates

### Advanced (Later):
- [ ] Add a custom domain (yourname.com)
- [ ] Set up user accounts
- [ ] Save analysis history
- [ ] Export results as PDF

---

## 📞 Need Help?

### Quick Fixes:

**Problem:** "npm: command not found"
- **Solution:** Install Node.js from https://nodejs.org

**Problem:** "vercel: command not found"
- **Solution:** Run `npm install -g vercel` again

**Problem:** "Invalid API key"
- **Solution:** Check you copied the full key from Google AI Studio

**Problem:** App shows demo data
- **Solution:** Make sure you completed Step 6 (adding API key to Vercel)

### Where to Get Help:

1. **Check the guides:**
   - `BEGINNER_DEPLOYMENT_GUIDE.md` (detailed)
   - `QUICK_REFERENCE.md` (quick lookup)

2. **Vercel Dashboard:**
   - https://vercel.com/dashboard
   - See logs and errors

3. **Google AI Studio:**
   - https://aistudio.google.com
   - Manage your API key

---

## ✅ Success Checklist

Check off each item as you complete it:

- [ ] Downloaded code from Figma Make as ZIP file
- [ ] Extracted ZIP file to my computer
- [ ] Moved folder to easy location (like C:\Projects\ or ~/Projects/)
- [ ] Opened terminal (cmd on Windows, Terminal on Mac)
- [ ] Navigated to project folder with `cd` command
- [ ] Verified I'm in right place with `dir` or `ls` command
- [ ] Got Gemini API key from Google AI Studio
- [ ] Saved API key in Notepad/TextEdit
- [ ] Ran `npm install -g vercel`
- [ ] Ran `npm install @google/generative-ai`
- [ ] Ran `npm install --save-dev @vercel/node`
- [ ] Ran `vercel login` and signed in
- [ ] Ran `vercel` and answered questions
- [ ] Ran `vercel env add GEMINI_API_KEY` and added key
- [ ] Ran `vercel --prod`
- [ ] Opened production URL in browser
- [ ] Uploaded test image
- [ ] Saw real AI analysis (not demo)
- [ ] Shared with friends! 🎉

**When all checkboxes are ✅, you're DONE!**

---

## 🎉 Congratulations!

**You just:**
- ✅ Got a FREE Google Gemini API key
- ✅ Installed all required packages
- ✅ Deployed to Vercel (hosting)
- ✅ Connected AI to your app
- ✅ Built a production-ready AI tool

**Your app can now:**
- ✅ Analyze 1,500 designs per day
- ✅ Check Walmart brand compliance
- ✅ Provide UX feedback
- ✅ Suggest improvements
- ✅ Show visual heatmaps

**All for $0/month!**

---

**Share your success!**

Tweet: "I just deployed my first AI-powered design analysis tool with @GoogleGemini! 🎨🤖 #AI #WebDev"

Your Production URL: _________________ (write it here!)

**You're a developer now! 🚀**