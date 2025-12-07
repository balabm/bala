# Complete Setup & Launch Guide

This guide walks you through everything step-by-step, from installation to live deployment.

## 🎯 What You'll Accomplish

By the end of this guide, you'll have:
- ✅ A working resort website running locally
- ✅ Your resort information and rooms displayed
- ✅ A live website deployed to the internet
- ✅ Working contact form
- ✅ Professional appearance on all devices

**Total time: ~20-30 minutes**

---

## Phase 1: Local Setup (10 minutes)

### Step 1.1: Install Dependencies
```bash
cd resort-website
npm install
```

**What this does:** Downloads Eleventy and other required packages
**You should see:** "added X packages" message

### Step 1.2: Start Development Server
```bash
npm start
```

**What this does:** Builds your site and starts a local server
**You should see:** 
- "Writing _site/index.html"
- "Server started on http://localhost:8080"
- No red error messages

### Step 1.3: Open in Browser
Open browser and visit: `http://localhost:8080`

**You should see:** Your resort website with placeholder content

### ✅ Success!
Your website is running locally. Leave the terminal open and continue editing - changes appear instantly!

---

## Phase 2: Customize Content (5-10 minutes)

### Step 2.1: Edit Site Information

1. **Open** `src/data/site.js` in your editor
2. **Change these fields:**
   ```javascript
   title: "Serenity Shores Resort",  // ← Change to your resort name
   description: "Your description here...",  // ← Your resort description
   email: "info@your-resort.com",  // ← Your contact email
   phone: "+1 (555) 123-4567",  // ← Your phone number
   address: "123 Beach Road, City, ST 12345",  // ← Your address
   ```
3. **Save the file** (Ctrl+S)
4. **Refresh browser** - Changes appear instantly!

### Step 2.2: Add Your Rooms

1. **Open** `src/data/rooms.js`
2. **Edit the existing rooms** or add new ones
3. **Each room needs:**
   - `id` - Unique identifier (used in URL, e.g., "deluxe-ocean-view")
   - `name` - Room name displayed to guests
   - `price` - Nightly rate
   - `occupancy` - Max number of guests
   - `description` - Detailed description
   - `images` - Array of image URLs

**Example:**
```javascript
{
  id: "ocean-view-suite",
  name: "Ocean View Suite",
  price: 350,
  occupancy: 2,
  description: "Stunning suite with panoramic ocean views...",
  images: [
    "https://images.unsplash.com/photo-...",  // Use Unsplash for now
  ]
}
```

3. **Save the file** - Your rooms appear on homepage and rooms page!

### Step 2.3: Verify Homepage

Visit `http://localhost:8080` and verify:
- ✅ Resort name appears in header and hero
- ✅ Your rooms show with correct prices
- ✅ Contact info in footer
- ✅ All amenities displaying

---

## Phase 3: Add Images (Optional - Can Skip for Now)

### Option A: Use Web URLs (Fast - Best for testing)
In `src/data/rooms.js`, use Unsplash URLs:
```javascript
images: [
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop"
]
```

### Option B: Upload Local Images (Better - For production)

1. **Create folder:** `src/assets/images/rooms/`
2. **Add your images:** Copy room photos into this folder
3. **Update paths in `src/data/rooms.js`:**
   ```javascript
   images: [
     "/assets/images/rooms/room1.jpg",  // Local path
     "/assets/images/rooms/room2.jpg"
   ]
   ```
4. **Compress images** (see IMAGES.md for optimization)

### ✅ Success!
Your images appear in room cards and detail pages

---

## Phase 4: Setup Contact Form (5 minutes)

### Step 4.1: Get Formspree Form ID

1. Visit **[formspree.io](https://formspree.io)**
2. Click **"Start sending forms"** or sign up
3. Create a new form project
4. **Copy your form ID** (looks like: `f_xxxxxxxxxx`)

### Step 4.2: Update Contact Form

1. **Open** `src/_includes/components/enquiry-form.njk`
2. **Find this line:**
   ```html
   <form id="enquiryForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
3. **Replace `YOUR_FORM_ID`** with your actual form ID:
   ```html
   <form id="enquiryForm" action="https://formspree.io/f/f_xxxxxxxxxx" method="POST">
   ```
4. **Save the file**

### Step 4.3: Test the Form

1. **Visit your site:** `http://localhost:8080/contact/`
2. **Fill out the form** with test data
3. **Click "Send Enquiry"**
4. **Check your email** - You should receive the submission!

### ✅ Success!
Your contact form is working and you're receiving enquiries!

---

## Phase 5: Test Everything (5 minutes)

### Test on Different Devices

#### Desktop
- [ ] Visit home page - looks professional
- [ ] Click navigation links - all pages load
- [ ] Click room cards - detail pages work
- [ ] Submit contact form - no errors

#### Mobile (Using DevTools)
- [ ] Open DevTools (F12)
- [ ] Click device icon (phone/tablet)
- [ ] Test responsive - layout adjusts
- [ ] Test hamburger menu - works
- [ ] Test forms - mobile-friendly

#### Links & Navigation
- [ ] All header links work
- [ ] All footer links work
- [ ] Room cards link to detail pages
- [ ] Back buttons work

### ✅ Success!
Everything is working locally!

---

## Phase 6: Deployment (10-15 minutes)

Choose ONE deployment platform. All are free for static sites.

### Option A: Netlify (Recommended - Easiest)

#### Step 6A.1: Prepare Git Repository
```bash
cd resort-website
git init
git add .
git commit -m "Initial commit - resort website"
```

#### Step 6A.2: Create GitHub Account
1. Go to [github.com](https://github.com)
2. Create account (free)
3. Create new repository named "resort-website"

#### Step 6A.3: Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/resort-website.git
git branch -M main
git push -u origin main
```

#### Step 6A.4: Connect to Netlify
1. Go to [netlify.com](https://netlify.com)
2. Click "Sign up" (use GitHub account)
3. Click "Add new site" → "Import an existing project"
4. Select "GitHub"
5. Find and select "resort-website" repository
6. Build settings auto-fill - just click "Deploy site"
7. **Wait 1-2 minutes** for deployment

#### ✅ Success!
Your site is live! Netlify provides a URL like: `https://your-site-12345.netlify.app`

**Bonus:** Custom domain setup (next section)

---

### Option B: Vercel (Fast - Alternative)

#### Step 6B.1: Same Git Setup as Above
(Push to GitHub first)

#### Step 6B.2: Connect to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Sign up" (use GitHub)
3. Click "Add new" → "Project"
4. Import "resort-website" repo
5. Click "Deploy"
6. **Wait 1-2 minutes** for deployment

#### ✅ Success!
Your site is live at Vercel URL!

---

## Phase 7: Add Custom Domain (Optional - 5 minutes)

### Step 7.1: Buy Domain
Purchase domain from:
- GoDaddy
- Namecheap
- Google Domains
- Any registrar

**Cost:** ~$10-15/year

### Step 7.2: Connect to Netlify

1. **In Netlify dashboard:**
   - Click "Domain settings"
   - Click "Add custom domain"
   - Enter your domain name (e.g., "myresort.com")

2. **Follow DNS instructions** to update nameservers at your registrar

3. **Wait 24-48 hours** for DNS propagation

4. **Verify:** Visit your domain - your site should load!

### ✅ Success!
Your site is live at your custom domain with HTTPS! 🎉

---

## Phase 8: Final Checklist

Before considering your site complete:

### Content ✅
- [ ] Resort name and description correct
- [ ] All rooms added with correct pricing
- [ ] About page has your story
- [ ] Contact info is correct
- [ ] Amenities list customized

### Images ✅
- [ ] Room images added (or good placeholders)
- [ ] Hero image looks professional
- [ ] Gallery has variety
- [ ] All images load without errors

### Functionality ✅
- [ ] Contact form works and sends emails
- [ ] All links work (no 404 errors)
- [ ] Navigation menu works on mobile
- [ ] Room gallery works (click through images)
- [ ] Hamburger menu works on mobile

### Performance ✅
- [ ] Site loads in under 3 seconds
- [ ] No console errors (F12 → Console)
- [ ] Mobile layout looks good
- [ ] Images are optimized

### SEO ✅
- [ ] Page titles are descriptive
- [ ] Meta descriptions added
- [ ] Images have alt text
- [ ] Structured HTML

### Deployment ✅
- [ ] Site is live on web
- [ ] HTTPS enabled (green lock icon)
- [ ] Custom domain setup (if purchased)
- [ ] Form submissions working

---

## 🎉 You're Done!

Your professional static resort website is now:
- ✅ Live on the internet
- ✅ Accessible from anywhere
- ✅ Mobile-friendly
- ✅ Fast-loading
- ✅ SEO-friendly
- ✅ Cost-effective to maintain

---

## 🚀 Next Steps & Ongoing Maintenance

### Daily/Weekly
- Check form submissions
- Update room availability (edit rooms.js)
- Monitor for any errors

### Monthly
- Update special offers/pricing
- Add new gallery images
- Check analytics (if setup)

### Quarterly
- Review and update room descriptions
- Refresh hero banner image
- Update testimonials/reviews

### Yearly
- Domain renewal
- Major content refresh
- Consider new features/sections

---

## 📞 Quick Reference

| Need to... | File to edit |
|-----------|--------------|
| Change resort name/contact | `src/data/site.js` |
| Add/edit rooms | `src/data/rooms.js` |
| Change brand colors | `src/assets/css/style.css` |
| Add/edit pages | `src/pages/*.md` |
| Update navigation | `src/_includes/components/header.njk` |
| Manage deployment | `netlify.toml` or `vercel.json` |

---

## 🆘 Troubleshooting

### Site not loading?
```bash
# In resort-website directory:
npm install
npm start
# Check http://localhost:8080
```

### Changes not appearing?
- Hard refresh browser (Ctrl+Shift+R)
- Check terminal for build errors
- Restart npm start

### Images not showing?
- Check image path starts with `/assets/`
- Verify file exists in src/assets/images/
- Check browser console (F12) for 404 errors

### Form not working?
- Verify Formspree form ID is correct
- Test on different browser
- Check email spam folder

### Deployment failing?
- Verify git is initialized: `git status`
- Check for build errors: Run `npm run build` locally
- Review deployment platform's build logs

---

## ✨ Congratulations!

You now have a professional, production-ready resort website! 

**Next time you want to make changes:**
1. Edit files locally
2. See changes in real-time (npm start running)
3. Push to GitHub when ready
4. Deployment updates automatically!

**Questions?** Check the other documentation files:
- QUICKSTART.md - Quick reference
- DEPLOYMENT.md - Deployment details
- TIPS.md - Advanced customization
- IMAGES.md - Image optimization

---

**Happy hosting! 🏨✨**
