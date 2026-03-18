# Simple Deployment Checklist (No Terminal!)

**Print this out and check off each step as you go!**

---

## ☑️ STEP 1: Get API Key (5 min)

- [ ] Go to: https://aistudio.google.com/app/apikey
- [ ] Sign in with Google account
- [ ] Click "Create API Key" button
- [ ] Click "Create API key in new project"
- [ ] Copy the key (starts with AIza...)
- [ ] Open Notepad and paste the key
- [ ] Save as `my-api-key.txt` on Desktop

**✅ Your key is saved!**

---

## ☑️ STEP 2: Prepare Files (10 min)

### 2A: Create `api` folder
- [ ] Open your project folder
- [ ] Right-click → New Folder
- [ ] Name it: `api`

### 2B: Create backend file
- [ ] Open text editor (Notepad, VS Code, etc.)
- [ ] Open guide: `NO_TERMINAL_GUIDE.md`
- [ ] Copy ALL the code from "Step 2.3"
- [ ] Paste into your text editor
- [ ] Save as: `analyze-design.ts`
- [ ] Location: Inside the `api` folder

### 2C: Update package.json
- [ ] Open `package.json` in your project
- [ ] Find the `"dependencies"` section
- [ ] Add these two lines (with commas):
  ```
  "@google/generative-ai": "^0.24.1",
  "@vercel/node": "^5.6.15"
  ```
- [ ] Save the file

**✅ Files are ready!**

---

## ☑️ STEP 3: Upload to GitHub (10 min)

### 3A: Create GitHub account
- [ ] Go to: https://github.com/signup
- [ ] Enter email, password, username
- [ ] Verify email

### 3B: Create repository
- [ ] Go to: https://github.com/new
- [ ] Name: `design-ai-critic`
- [ ] Choose: Public
- [ ] Click "Create repository"

### 3C: Upload files
- [ ] Click "uploading an existing file" link
- [ ] Drag ALL files from your project folder
- [ ] Include: `api`, `src`, `package.json`, everything!
- [ ] Wait for upload to complete
- [ ] Click "Commit changes" button

**✅ Code is on GitHub!**

**Verify:** Can you see the `api` folder with `analyze-design.ts` inside?
- [ ] Yes, I can see it!

---

## ☑️ STEP 4: Deploy on Vercel (10 min)

### 4A: Create Vercel account
- [ ] Go to: https://vercel.com/signup
- [ ] Click "Continue with GitHub"
- [ ] Authorize Vercel

### 4B: Import project
- [ ] Click "Add New..." → "Project"
- [ ] Find your `design-ai-critic` repository
- [ ] Click "Import"

### 4C: Add API key (IMPORTANT!)
- [ ] Scroll down to "Environment Variables"
- [ ] Name: `GEMINI_API_KEY`
- [ ] Value: Paste your API key from Notepad
- [ ] Click "Add"

### 4D: Deploy
- [ ] Click the big "Deploy" button
- [ ] Wait 2-3 minutes (building...)
- [ ] See "Congratulations!" message

**✅ App is deployed!**

**Copy your URL:** https://________________.vercel.app

---

## ☑️ STEP 5: Test It! (5 min)

- [ ] Open your Vercel URL in browser
- [ ] Click "Analyze Design" in navigation
- [ ] Click "Upload Image" tab
- [ ] Drag a UI screenshot into the upload area
- [ ] Click "Upload Design"
- [ ] Wait 5-10 seconds
- [ ] See AI analysis results!

**Did you see these?**
- [ ] UX Score (like 7.8/10)
- [ ] Walmart Compliance Score (like 75%)
- [ ] List of issues
- [ ] Suggestions
- [ ] Heatmap overlay on image

**If YES to all:** 🎉 **SUCCESS! YOU DID IT!**

**If still showing "Demo Analysis":** Check troubleshooting section in `NO_TERMINAL_GUIDE.md`

---

## 🎯 Quick Reference

**Your Links:**
- GitHub: https://github.com/_____________ (your username)
- Vercel: https://vercel.com/dashboard
- Your App: https://________________.vercel.app

**Your Files:**
- Backend: `/api/analyze-design.ts`
- Frontend: `/src/app/pages/analyze-design.tsx`
- Config: `/src/app/config/api.ts`

**Your API Key:**
- Saved in: `my-api-key.txt` on Desktop
- Added to: Vercel Environment Variables

---

## 🆘 Quick Troubleshooting

### Problem: Build failed on Vercel
**Check:**
- [ ] Did you upload ALL files to GitHub?
- [ ] Did you add both dependencies to package.json?
- [ ] Did you create the `api` folder?
- [ ] Is `analyze-design.ts` inside the `api` folder?

### Problem: "Invalid API key" error
**Fix:**
1. Go to Vercel Dashboard
2. Click your project
3. Settings → Environment Variables
4. Edit `GEMINI_API_KEY`
5. Make sure it starts with `AIza`
6. Save and redeploy

### Problem: Still shows demo analysis
**Fix:**
1. Open `/src/app/pages/analyze-design.tsx` on GitHub
2. Click edit (pencil icon)
3. Find: `const USE_MOCK = true;`
4. Change to: `const USE_MOCK = false;`
5. Commit changes
6. Wait 2 minutes for auto-deploy

---

## ✅ Final Checklist

**Before you celebrate, make sure:**
- [ ] App is live at my Vercel URL
- [ ] I can upload an image
- [ ] I see REAL AI analysis (not demo)
- [ ] I saved my API key safely
- [ ] I bookmarked my GitHub repo
- [ ] I bookmarked my Vercel dashboard
- [ ] I shared my app URL with friends!

**ALL DONE?** 🎉🎉🎉

---

## 📝 Notes Section

**Write down your important info:**

My GitHub username: ___________________________

My repository URL: ___________________________

My Vercel URL: ___________________________

My API key saved in: ___________________________

Deployment date: ___________________________

---

**🎊 YOU'RE A DEVELOPER NOW! 🎊**

**Total cost: $0/month**
**Total time: ~40 minutes**
**No terminal needed!**

---

**Print this checklist and keep it handy!**
