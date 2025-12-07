# Deployment Guide

This static resort website can be deployed to virtually any hosting platform. Here are the most popular options:

## 🚀 Quick Deploy Options

### **Netlify** (Recommended - Free tier available)

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Connect to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository

3. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `_site`
   - Click "Deploy"

**Result:** Your site is live! Netlify provides free HTTPS and automatic deploys on git push.

---

### **Vercel** (Fastest, Free tier available)

1. **Push code to GitHub or connect directly**

2. **Import to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New" → "Project"
   - Import your GitHub repository

3. **Vercel auto-detects Eleventy:**
   - Build command: `npm run build`
   - Output directory: `_site`
   - Click "Deploy"

**Result:** Your site is deployed instantly with incredible performance!

---

### **GitHub Pages** (Free, tied to GitHub)

1. **Create a GitHub repository** for your project

2. **Create GitHub Actions workflow** (`.github/workflows/deploy.yml`):
```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
    
    - name: Install dependencies
      run: npm install
    
    - name: Build
      run: npm run build
    
    - name: Deploy
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: ${{ secrets.GITHUB_TOKEN }}
        publish_dir: ./_site
```

3. **In repository settings:**
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages
   - Save

**Result:** Your site is live at `username.github.io/resort-website`

---

### **Traditional Hosting** (Godaddy, Bluehost, etc.)

1. **Build locally:**
   ```bash
   npm run build
   ```

2. **Upload `_site` folder contents:**
   - Use FTP/SFTP client (FileZilla, WinSCP)
   - Upload everything in `_site/` to your `public_html/` folder

3. **Set index.html as default:**
   - Most hosts do this automatically
   - If not, check hosting control panel

**Result:** Your site is live on your custom domain!

---

## 🔒 Setup Custom Domain

### **With Netlify:**
1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS configuration instructions

### **With Vercel:**
1. Go to Settings → Domains
2. Enter your domain name
3. Update DNS records at your registrar

### **With GitHub Pages:**
1. Go to repository Settings → Pages
2. Custom domain field → enter your domain
3. Create CNAME file (automatically created after DNS setup)
4. Update DNS A records to GitHub's IPs

---

## 🤖 Continuous Deployment

Once connected to GitHub, your site automatically redeploys when you:
- Edit files in the browser
- Push commits via git
- Update content in `src/data/rooms.js`

**No manual deployment needed!**

---

## 📊 Performance Tips

### **Before Deploying:**

1. **Optimize images:**
   ```bash
   # Using ImageOptim or online tools
   - Compress all JPGs (60-80% quality is fine)
   - Consider WebP format for modern browsers
   - Resize large images to max 1200px width
   ```

2. **Minify CSS (optional):**
   - CSS is already pretty optimized
   - For production, consider adding PostCSS + cssnano

3. **Add caching headers:**
   ```
   # netlify.toml (for Netlify)
   [[headers]]
     for = "/*"
     [headers.values]
       Cache-Control = "public, max-age=3600"
   ```

### **Monitor Performance:**
- Use [Google PageSpeed Insights](https://pagespeed.web.dev)
- Target 90+ score (static sites should easily achieve this)
- Check Core Web Vitals

---

## 🔐 Security Checklist

- ✅ Static HTML (no SQL injection possible)
- ✅ HTTPS enabled (all platforms auto-enable)
- ✅ No user accounts (minimal attack surface)
- ✅ No server-side code (no backend vulnerabilities)
- ✅ Form submissions via trusted service (Formspree)

---

## 📧 Email & Contact Form Setup

### **Formspree (Recommended)**

1. Visit [formspree.io](https://formspree.io)
2. Sign up and create new form
3. Get your form ID (e.g., `f_xxxxxxxxxx`)
4. Update `src/_includes/components/enquiry-form.njk`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

### **Netlify Forms** (If deployed to Netlify)

1. In your form, add attribute: `netlify`
   ```html
   <form method="POST" netlify>
   ```

2. In Netlify dashboard, enable forms and add email notification

### **Email Notifications**

Once form is setup, you'll receive:
- Email alerts for each enquiry
- Email forwarding to your address
- Optional SMS notifications (paid tier)

---

## 🚨 Troubleshooting Deployment

### **Images not loading after deploy:**
- Check image paths in `src/data/rooms.js`
- Ensure paths start with `/assets/`
- Verify images exist in deployed files

### **Form not working:**
- Check Formspree form ID is correct
- Test in incognito mode
- Check browser console for CORS errors

### **Styles broken:**
- Hard refresh browser (Ctrl+Shift+R)
- Check CSS file in network tab
- Verify all assets deployed correctly

### **Build failing:**
- Check Node version (should be 14+)
- Run `npm install` locally first
- Check for errors in build log
- Ensure no files have syntax errors

---

## 📊 Monitoring & Analytics

### **Add Google Analytics:**

1. Get Google Analytics ID from [analytics.google.com](https://analytics.google.com)

2. Add to `src/_includes/layouts/base.njk` before `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

3. Redeploy and check Analytics dashboard

---

## 💰 Cost Breakdown

| Platform | Cost | Notes |
|----------|------|-------|
| Netlify | Free | $0/month for most use cases |
| Vercel | Free | $0/month for static sites |
| GitHub Pages | Free | Included with GitHub |
| Traditional | $5-15 | Monthly hosting fee |
| Domain | $10-15 | Annual .com domain |
| Email | Free-10 | Optional email service |

**Total typical cost: $10-15/year** (just domain)

---

## ✅ Pre-Launch Checklist

- [ ] Site information updated (site.js)
- [ ] All rooms added (rooms.js)
- [ ] Images uploaded and optimized
- [ ] Contact form tested
- [ ] Mobile responsiveness tested
- [ ] Links tested (internal navigation)
- [ ] Performance tested (PageSpeed)
- [ ] Custom domain configured
- [ ] HTTPS enabled (auto with all platforms)
- [ ] Analytics setup (optional)
- [ ] Social media links added
- [ ] Deployment tested (live URL)

---

**You're ready to launch! 🎉**

Your resort website is now accessible to the world. Share the link with potential guests and start booking!
