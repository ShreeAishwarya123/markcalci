# 🚀 Deploy to Vercel - Step by Step Guide

## Method 1: Using Vercel CLI (Recommended)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Login to Vercel
```bash
vercel login
```
This will open your browser to authenticate.

### Step 3: Deploy
Navigate to your project folder and run:
```bash
vercel
```

### Step 4: Deploy to Production
After testing, deploy to production:
```bash
vercel --prod
```

That's it! Your site will be live at `https://your-project-name.vercel.app`

---

## Method 2: Using Vercel Dashboard (Easiest)

### Step 1: Create Vercel Account
1. Go to https://vercel.com
2. Sign up for free (GitHub, GitLab, or Bitbucket)

### Step 2: Import Project
1. Click "Add New" → "Project"
2. Import your Git repository (GitHub/GitLab/Bitbucket)
   - OR
   - Use "Deploy" and drag & drop your project folder

### Step 3: Configure (Optional)
- Framework Preset: Other
- Build Command: Leave empty (no build needed)
- Output Directory: Leave as is

### Step 4: Deploy
Click "Deploy" and your site will be live in seconds!

---

## Method 3: GitHub Integration (Automatic Deployments)

### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo.git
git push -u origin main
```

### Step 2: Connect to Vercel
1. Go to https://vercel.com
2. Click "Add New" → "Project"
3. Import your GitHub repository
4. Vercel will auto-detect it's a static site
5. Click "Deploy"

### Step 3: Automatic Deployments
Every time you push to GitHub, Vercel will automatically deploy!

---

## Quick Deploy Command

If you just want to deploy quickly:
```bash
npx vercel --prod
```

No installation needed! This uses npx to run Vercel CLI directly.

---

## Project Structure
```
priya project/
├── index.html
├── style.css
├── script.js
├── manifest.json
├── vercel.json
└── README.md
```

---

## Features with Vercel
✅ Free hosting
✅ Automatic HTTPS
✅ Custom domains
✅ Global CDN
✅ Automatic deployments from Git
✅ Preview deployments for pull requests
✅ Analytics (optional)

---

## Troubleshooting

### Issue: Build fails
**Solution:** Since this is a static site, you don't need a build command. Make sure `vercel.json` is configured correctly.

### Issue: 404 errors
**Solution:** The `vercel.json` file includes a rewrite rule to serve `index.html` for all routes.

### Issue: Assets not loading
**Solution:** Make sure all file paths are relative (e.g., `./style.css` not `/style.css`)

---

## Custom Domain

1. Go to your project on Vercel
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow the DNS configuration instructions

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support

---

**Ready to deploy? Run: `npx vercel --prod`**

