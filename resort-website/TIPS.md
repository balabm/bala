# Development Tips & Tricks

## 🎨 CSS Customization

### Change Brand Colors
In `src/assets/css/style.css`, find and update:
```css
/* Primary brand color */
.btn-primary {
  background-color: #0066cc; /* Change to your brand color */
}

/* Links and accents */
a {
  color: #0066cc; /* Change to match */
}
```

### Popular Resort Color Schemes
```css
/* Tropical Beach Vibe */
--primary: #00a9a9;    /* Teal */
--accent: #ff9800;     /* Warm orange */
--background: #f5f5f5; /* Light gray */

/* Luxury Modern */
--primary: #1a1a1a;    /* Dark gray */
--accent: #d4af37;     /* Gold */
--background: #ffffff; /* White */

/* Warm & Welcoming */
--primary: #b8860b;    /* Goldenrod */
--accent: #d2691e;     /* Chocolate */
--background: #fffacd; /* Light yellow */
```

## 📝 Adding New Pages

1. Create new file in `src/pages/example.md`:
```markdown
---
layout: layouts/base.njk
title: Example Page
permalink: /example/
---

# Example Page Content

This is your new page!
```

2. Add link to navigation in `src/_includes/components/header.njk`

3. Restart dev server and visit `/example/`

## 🎯 Advanced Customization

### Add SEO Meta Tags
Edit `src/_includes/layouts/base.njk`:
```html
<meta property="og:title" content="{{ title }}">
<meta property="og:description" content="{{ description }}">
<meta name="twitter:card" content="summary_large_image">
```

### Add Testimonials Section
Add to `src/index.md`:
```html
<section class="testimonials">
  <h2>Guest Reviews</h2>
  <div class="testimonial-grid">
    <div class="testimonial-card">
      <p>"Amazing resort! Will definitely return."</p>
      <p><strong>- John Doe</strong></p>
    </div>
  </div>
</section>
```

### Add FAQ Section
Add to `src/index.md`:
```html
<section class="faq">
  <h2>Frequently Asked Questions</h2>
  <details>
    <summary>What's your cancellation policy?</summary>
    <p>We offer free cancellation up to 48 hours before check-in.</p>
  </details>
</section>
```

## 🔍 Performance Optimization

### Monitor Load Time
```bash
# During development
npm start
# Open DevTools (F12) → Network tab
# Reload page and check load time
```

### Optimize Images in Bulk
```bash
# Using ImageMagick
for file in *.jpg; do
  convert "$file" -quality 80 -resize 1920x1080 "optimized_$file"
done
```

### Enable Compression
Netlify and Vercel automatically gzip HTML/CSS/JS, but you can verify:
```bash
# DevTools → Network → Check "Size" column
# Should show "X KB (transferred) / Y KB (size)"
# If transferred < size, compression is working
```

## 🚨 Common Customizations

### Add Google Maps
Insert in `src/pages/contact.md`:
```html
<iframe width="100%" height="400" style="border:0; margin: 2rem 0; border-radius: 8px;" 
  src="https://www.google.com/maps/embed?pb=..." allowfullscreen="" loading="lazy"></iframe>
```

### Add Newsletter Signup
Add to `src/_includes/components/footer.njk`:
```html
<form action="https://example.com/subscribe" method="POST">
  <input type="email" name="email" placeholder="Your email" required>
  <button type="submit">Subscribe</button>
</form>
```

### Add WhatsApp Chat Button
Add to `src/_includes/layouts/base.njk` before `</body>`:
```html
<a href="https://wa.me/1234567890" target="_blank" class="whatsapp-btn">
  💬 Chat with us
</a>

<style>
.whatsapp-btn {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #25d366;
  color: white;
  padding: 12px 16px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: bold;
  z-index: 999;
}
</style>
```

### Add Booking Calendar Widget
Use an embedded service like:
- Calendly: https://calendly.com
- Acuity Scheduling: https://www.acuityscheduling.com

## 📊 Analytics & Tracking

### Google Analytics
```html
<!-- Add before </head> in src/_includes/layouts/base.njk -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Hotjar (User Behavior Tracking)
```html
<!-- Add before </head> -->
<script>
    (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:123456,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

## 🧪 Testing Checklist

Before deployment, verify:
- [ ] All room images load
- [ ] Contact form works
- [ ] Mobile layout looks good (DevTools → F12)
- [ ] All links work (internal & external)
- [ ] No console errors (F12 → Console)
- [ ] Page loads in < 3 seconds
- [ ] Form submission sends email

## 💡 Pro Tips

1. **Use Lighthouse:** DevTools (F12) → Lighthouse → Audit for performance insights
2. **Test SEO:** Use Google Search Console for indexing
3. **Monitor Uptime:** Use services like Uptime Robot (free)
4. **Get Backlinks:** Share on travel blogs, tourism sites
5. **Optimize Keywords:** Include "resort", "hotel", location name in content

## 🐛 Debugging

### Page not rendering?
```bash
# Check for syntax errors
npm start
# Look at console output
```

### Build command failing?
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Form not submitting?
1. Check Formspree form ID in `enquiry-form.njk`
2. Open DevTools → Network → Submit form → Check for 200 response
3. Check spam folder for test emails

---

**Questions?** Review the main README.md or check out the Eleventy docs: https://www.11ty.dev
