# Quick Start Guide

Get your resort website up and running in 5 minutes!

## ⚡ 5-Minute Setup

### **Step 1: Install Dependencies** (1 min)
```bash
cd resort-website
npm install
```

### **Step 2: Add Your Information** (2 min)
Edit `src/data/site.js` with your resort details:
```javascript
module.exports = {
  title: "Your Resort Name",
  description: "Your resort description",
  url: "https://yourresort.com",
  email: "your-email@yourresort.com",
  phone: "+1 (555) 123-4567",
  address: "123 Beach Road, City, ST 12345",
  // ... add your details
};
```

### **Step 3: Add Rooms** (1 min)
Edit `src/data/rooms.js` with your room information. The file has example rooms you can edit.

### **Step 4: Start Development** (1 min)
```bash
npm start
```

Visit `http://localhost:8080` - Your website is live! 🎉

---

## 📝 What to Edit

### Essential Files
| File | What to Edit |
|------|-------------|
| `src/data/site.js` | Resort name, contact info, amenities |
| `src/data/rooms.js` | Room details, prices, descriptions |
| `src/index.md` | Homepage content |
| `src/pages/about.md` | About page content |

### Optional Customization
| File | What to Edit |
|------|-------------|
| `src/assets/css/style.css` | Colors, fonts, spacing |
| `src/_includes/components/header.njk` | Navigation menu |
| `src/_includes/components/footer.njk` | Footer content |

---

## 🖼️ Adding Images

### Quick Option: Use Placeholder Images
Use Unsplash URLs temporarily for development:
```javascript
// In src/data/rooms.js
images: [
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop",
  // ... add more URLs
]
```

### Proper Option: Upload Your Images
1. Add your room photos to `src/assets/images/rooms/`
2. Update paths in `src/data/rooms.js`:
```javascript
images: [
  "/assets/images/rooms/your-photo-1.jpg",
  "/assets/images/rooms/your-photo-2.jpg"
]
```

See `IMAGES.md` for detailed image optimization guide.

---

## 🚀 Deploy to the Web

### **Option A: Netlify (Easiest)**
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Select your GitHub repo → Deploy
5. Done! Your site is live 🎉

### **Option B: Vercel (Fastest)**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Add new" → "Project"
4. Import your repo → Deploy
5. Done! 🎉

### **Option C: Traditional Hosting**
1. Run `npm run build`
2. Upload `_site/` folder to your hosting
3. Done! 🎉

See `DEPLOYMENT.md` for detailed deployment guide.

---

## 📧 Setup Contact Form

1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a form
3. Copy your form ID (e.g., `f_xxxxxxxxxx`)
4. Edit `src/_includes/components/enquiry-form.njk`:
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
5. Save and redeploy

Now when people submit the form, you'll get emails! 📧

---

## 🎨 Customize Colors

Edit `src/assets/css/style.css`:

```css
/* Find this section and change the color */
.btn-primary {
  background-color: #0066cc;  /* Change this to your brand color */
}
```

Common resort colors:
- `#0066cc` - Professional blue (default)
- `#cc6600` - Warm orange/tan
- `#006666` - Teal/ocean
- `#333333` - Elegant dark
- `#ff6b6b` - Energetic red

---

## 📱 Test on Mobile

1. During development (`npm start`):
   - Open DevTools (F12)
   - Click device icon (top-left)
   - Select iPhone/Android
   - Resize to test responsiveness

2. Before deployment:
   - Test on actual phone
   - Check all links work
   - Check images load
   - Test contact form

---

## ✅ Pre-Launch Checklist

- [ ] Resort info updated (site.js)
- [ ] Rooms added (rooms.js)
- [ ] Images uploaded
- [ ] Contact form setup (Formspree)
- [ ] Colors customized (optional)
- [ ] Tested on mobile
- [ ] Built and deployed
- [ ] Custom domain (optional)

---

## 🆘 Common Issues

### **Images not showing?**
- Check file path starts with `/assets/`
- Make sure image file exists
- Check browser console (F12) for 404 errors

### **Form not working?**
- Verify Formspree form ID is correct
- Test form submission
- Check spam folder for test emails

### **Site looks broken?**
- Hard refresh browser (Ctrl+Shift+R)
- Delete `.eleventy-cache` folder
- Run `npm install` again
- Clear browser cache

### **Build failing?**
- Check for syntax errors in JSON files
- Make sure all files are saved
- Run `npm install` to update dependencies

---

## 📚 Next Steps

1. **Read the full README.md** - For advanced customization
2. **Check DEPLOYMENT.md** - For production deployment details
3. **Review IMAGES.md** - For image optimization guide
4. **Customize pages** - Edit markdown files in `src/pages/`
5. **Add more rooms** - Add entries to `src/data/rooms.js`

---

## 💡 Tips

- **Dev Server:** `npm start` - Restarts automatically on file save
- **Build for Production:** `npm run build` - Creates `_site/` folder
- **Check Performance:** Visit [pagespeed.web.dev](https://pagespeed.web.dev)
- **SEO:** Add more content, descriptive images, and meta descriptions
- **Mobile First:** Always test on mobile!

---

## 🎯 You're All Set!

Your static resort website is ready to customize. Start with:
1. Edit `src/data/site.js`
2. Run `npm start`
3. Visit `http://localhost:8080`
4. Make changes and see them instantly!

**Happy building! 🏨✨**

---

For detailed guides on specific topics:
- **Images:** See `IMAGES.md`
- **Deployment:** See `DEPLOYMENT.md`
- **Full reference:** See `README.md`
