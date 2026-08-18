# FlowPilot Deployment Guide

Complete step-by-step instructions to deploy FlowPilot to Vercel.

---

## Pre-Deployment Checklist

✅ **Completed Verification**:
- Production build succeeds: `npm run build` (1.13s, no errors)
- No hardcoded localhost URLs detected
- All assets load correctly in production
- Client-side routing works with vercel.json
- Package.json configured correctly
- .gitignore properly configured
- tsconfig.json and vite.config.ts production-ready
- QA Report passed (all requirements met)

---

## Step 1: Prepare Your GitHub Credentials

Before you begin, ensure you have:
- ✅ A GitHub account created (https://github.com/join if needed)
- ✅ Git installed on your machine (`git --version` to verify)
- ✅ GitHub CLI installed (optional but recommended, `gh --version` to verify)

**If you don't have Git credentials set up:**

```bash
git config --global user.email "your-email@example.com"
git config --global user.name "Your Name"
```

---

## Step 2: Initialize Git Repository

The repository is already initialized at `c:\Users\adity\OneDrive\Desktop\pp\`. Verify it exists:

```bash
cd "c:\Users\adity\OneDrive\Desktop\pp"
git status
```

**Expected output:**
```
On branch main (or master)
...
?? QA_REPORT.md
```

---

## Step 3: Stage and Commit All Files

Add QA_REPORT.md and commit all changes:

```bash
cd "c:\Users\adity\OneDrive\Desktop\pp"
git add .
git commit -m "feat: Complete QA review and add QA_REPORT.md"
```

**Expected output:**
```
1 file changed, XXX insertions(+)
create mode 100644 QA_REPORT.md
```

---

## Step 4: Create a Repository on GitHub

### Option A: Using GitHub Web Interface (Recommended for first-time)

1. Go to https://github.com/new
2. **Repository name**: `flowpilot` (or your preferred name)
3. **Description**: "AI-assisted team workflow landing page | Acdyon Frontend Challenge"
4. **Visibility**: `Public` (required for free deployment)
5. **Do NOT initialize** with README, .gitignore, or license (we already have them)
6. Click **Create repository**

You'll see a page with commands to push an existing repository. **Copy the remote URL** (looks like `https://github.com/YOUR_USERNAME/flowpilot.git`).

### Option B: Using GitHub CLI (Faster)

```bash
gh auth login
gh repo create flowpilot --public --source=. --remote=origin --push
```

---

## Step 5: Add Remote and Push to GitHub

Using the remote URL from Step 4:

```bash
cd "c:\Users\adity\OneDrive\Desktop\pp"

# Add the remote (replace YOUR_USERNAME with your actual GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/flowpilot.git

# Verify remote was added
git remote -v

# Rename branch to main if needed (GitHub default)
git branch -M main

# Push all commits to GitHub
git push -u origin main
```

**Expected output:**
```
Enumerating objects: XX, done.
...
To https://github.com/YOUR_USERNAME/flowpilot.git
 * [new branch]      main -> main
Branch 'main' set up to track remote branch 'main' from 'origin'.
```

**Your GitHub repository URL is:**
```
https://github.com/YOUR_USERNAME/flowpilot
```

---

## Step 6: Deploy to Vercel

### Option A: Using Vercel Dashboard (Recommended)

1. Go to https://vercel.com/new
2. **Sign in** with GitHub (authorize Vercel to access your repos)
3. **Select repository**: Find and click `flowpilot`
4. **Project settings** (all auto-detected):
   - Framework: `Vite`
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`
5. Click **Deploy**

**Wait 2-3 minutes for deployment to complete.**

Once complete, you'll see your **Deployment URL** (looks like `https://flowpilot-XXXXX.vercel.app` or custom domain).

### Option B: Using Vercel CLI

```bash
npm install -g vercel
cd "c:\Users\adity\OneDrive\Desktop\pp"
vercel
```

Follow the prompts:
- Link to existing project: `N`
- Project name: `flowpilot`
- Directory: `.` (current directory)
- Auto-detect settings: `Y`

---

## Step 7: Configure Custom Domain (Optional)

If you want a custom domain (e.g., `flowpilot.com`):

1. Go to your Vercel project dashboard
2. Settings → Domains
3. Add your domain and follow DNS instructions
4. Wait for DNS propagation (up to 24 hours)

For the Acdyon submission, use the default Vercel URL or add a custom domain as preferred.

---

## Your Deployment URLs

After completing Step 6, you will have:

**GitHub Repository URL:**
```
https://github.com/YOUR_USERNAME/flowpilot
```

**Vercel Deployment URL:**
```
https://flowpilot-XXXXX.vercel.app
```
(Exact URL provided by Vercel after deployment)

---

## Acdyon Submission Requirements

You will need to provide:

1. ✅ **Deployed URL** → From Vercel (Step 6)
2. ✅ **GitHub Repository URL** → From Step 4/5
3. ✅ **DECISIONS.md** → Already in repository at `/DECISIONS.md`
4. ✅ **README.md** → Already in repository at `/README.md`
5. ✅ **QA Report** → Already in repository at `/QA_REPORT.md`

---

## Post-Deployment Verification

After deployment, verify these items on your live Vercel URL:

### ✅ Critical Checks

**1. Page Loads Without Errors**
- [ ] No console errors (F12 → Console tab)
- [ ] No network failures (F12 → Network tab)
- [ ] Page title correct: "FlowPilot — Turn scattered work into a clear path forward"

**2. Mobile Responsiveness (test at 390px width)**
- [ ] Hamburger menu visible
- [ ] Navigation menu opens/closes
- [ ] Hero section readable
- [ ] CTA buttons tappable (min 44px height)
- [ ] Dashboard visualization displays correctly
- [ ] No horizontal overflow
- [ ] Footer stacks vertically

**3. Desktop Layout (test at 1440px width)**
- [ ] Navbar shows horizontal navigation
- [ ] Hero section balanced
- [ ] Dashboard sidebar visible
- [ ] Feature cards in grid layout
- [ ] Spacing consistent
- [ ] All text readable

**4. Interactions Work**
- [ ] Navigation links scroll to sections
- [ ] Mobile menu toggle works
- [ ] Task selection in dashboard updates state
- [ ] Interactive demo detail panel updates
- [ ] Hover states visible
- [ ] Animations smooth

**5. Assets Load Correctly**
- [ ] Logo renders
- [ ] Icons display (Lucide React)
- [ ] Fonts load (Inter from Google Fonts)
- [ ] CSS styles applied
- [ ] Animations run

**6. Client-Side Routing Works**
- [ ] Clicking nav links updates URL hash
- [ ] Direct hash URLs work (e.g., `?#features`)
- [ ] Refresh maintains current section
- [ ] vercel.json rewrites working (no 404s)

**7. Special Features**
- [ ] Easter egg works (double-click logo or Shift+Alt+F)
- [ ] "Clear path unlocked ✦" message appears
- [ ] Message disappears after 2.4 seconds

**8. Content Accuracy**
- [ ] No fake testimonials
- [ ] No fake metrics (except "demo data" labels)
- [ ] No "Trusted by" logos
- [ ] Footer disclaimer visible: "Demo product — no fake metrics or testimonials"
- [ ] All copy honest and accurate

**9. Performance**
- [ ] Page loads in < 3 seconds
- [ ] Lighthouse score (run via DevTools):
  - [ ] Performance > 80
  - [ ] Accessibility > 90
  - [ ] Best Practices > 90
  - [ ] SEO > 90

**10. Accessibility**
- [ ] Tab navigation works
- [ ] Focus outline visible on buttons
- [ ] Semantic HTML in place
- [ ] Images have alt text
- [ ] Heading hierarchy correct (h1, h2, h3)

---

## Troubleshooting

### Build Fails on Vercel

**Check Vercel logs**: Dashboard → Deployments → Click failed deploy → Logs

**Common fixes**:
- Ensure Node version ≥ 18: Check `.nvmrc` or set in Vercel settings
- Run `npm install` locally to verify dependencies: `npm install`
- Verify `npm run build` works locally: `cd "c:\Users\adity\OneDrive\Desktop\pp" && npm run build`

### Assets Not Loading (404 errors)

- [ ] Check vercel.json routing config (should have rewrites)
- [ ] Verify all imports use relative paths, not absolute URLs
- [ ] Ensure dist/ folder includes all assets

### Mobile Menu Not Working

- [ ] Check network tab for JavaScript errors
- [ ] Verify Framer Motion imported correctly
- [ ] Test in incognito mode to eliminate cache issues

### Styles Not Applied

- [ ] Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
- [ ] Clear browser cache
- [ ] Check CSS file in network tab loaded successfully

---

## Final Checks Before Submission

Before submitting to Acdyon:

- [ ] ✅ GitHub repository public and accessible
- [ ] ✅ Vercel deployment live and functional
- [ ] ✅ All post-deployment verification checks passed
- [ ] ✅ DECISIONS.md in repository root
- [ ] ✅ README.md comprehensive and complete
- [ ] ✅ QA_REPORT.md in repository root
- [ ] ✅ No console errors on live URL
- [ ] ✅ Mobile and desktop responsive
- [ ] ✅ All interactions working
- [ ] ✅ No fake metrics or testimonials
- [ ] ✅ Professional visual quality

---

## Quick Reference

**GitHub Push Command**:
```bash
cd "c:\Users\adity\OneDrive\Desktop\pp"
git add .
git commit -m "Your commit message"
git push origin main
```

**Build Locally**:
```bash
npm install
npm run build
npm run preview
```

**Check for Errors**:
```bash
npm run lint
```

---

## Support

For issues with:
- **Vercel**: https://vercel.com/help
- **GitHub**: https://docs.github.com
- **React/Vite**: https://vitejs.dev
- **Tailwind**: https://tailwindcss.com/docs

---

**Deployment Guide Version**: 1.0  
**Last Updated**: 2026-08-18  
**Status**: Ready for production deployment
