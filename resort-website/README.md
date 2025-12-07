# Serenity Shores Resort - Static Website

A beautiful, fast-loading static resort website built with **Eleventy (11ty)**, HTML, CSS, and minimal JavaScript. Perfect for showcasing your resort's rooms, amenities, and services.

## 🎯 Features

- ✨ **Modern, Responsive Design** - Works perfectly on mobile, tablet, and desktop
- ⚡ **Fast & Lightweight** - Static HTML/CSS with minimal JavaScript
- 🏨 **Dynamic Room Pages** - Each room has its own detail page with gallery
- 🖼️ **Image Galleries** - Beautiful image carousels with lazy loading
- 📱 **Mobile-First** - Optimized for all screen sizes
- 🔍 **SEO Optimized** - Clean HTML structure, meta tags, semantic markup
- 📋 **Contact Forms** - Integration-ready with Formspree or similar services
- 🎨 **Easy to Customize** - Simple data files, clean CSS
- 🚀 **Easy Deployment** - Deploy to any static hosting (Netlify, Vercel, GitHub Pages, etc.)

## 📁 Project Structure

```
resort-website/
├── src/
│   ├── _includes/
│   │   ├── layouts/
│   │   │   ├── base.njk         # Main layout template
│   │   │   └── room.njk         # Room detail page layout
│   │   └── components/
│   │       ├── header.njk       # Navigation header
│   │       ├── footer.njk       # Footer with contact info
│   │       └── enquiry-form.njk # Contact/booking form
│   ├── assets/
│   │   ├── css/
│   │   │   └── style.css        # All styles (responsive, mobile-first)
│   │   ├── js/
│   │   │   └── main.js          # Interactive features (gallery, modal, menu)
│   │   └── images/              # Room images, gallery images
│   ├── data/
│   │   ├── site.js              # Global site config (title, contact, amenities)
│   │   └── rooms.js             # Room data (names, descriptions, prices, images)
│   ├── pages/
│   │   ├── rooms.md             # Rooms listing page
│   │   ├── amenities.md         # Amenities & services page
│   │   ├── about.md             # About the resort
│   │   ├── gallery.md           # Gallery page
│   │   └── contact.md           # Contact page
│   ├── rooms/
│   │   ├── room.md              # Room detail template
│   │   └── rooms.11tydata.js    # Generate dynamic room pages
│   └── index.md                 # Homepage
├── .eleventy.js                 # Eleventy configuration
├── package.json                 # Dependencies
└── README.md                    # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add your images:**
   - Place room images in `src/assets/images/rooms/`
   - Place gallery images in `src/assets/images/`
   - Use a hero image (`hero.jpg`) and about image (`about.jpg`)

3. **Update site content:**
   - Edit `src/data/site.js` with your resort's information
   - Edit `src/data/rooms.js` with your rooms, pricing, and amenities

### Development

Start the development server with live reload:

```bash
npm start
```

The site will be available at `http://localhost:8080`

### Build for Production

Generate the static site:

```bash
npm run build
```

Output files will be in the `_site/` directory, ready for deployment.

## 🎨 Customization Guide

### Update Resort Information

Edit `src/data/site.js`:
```javascript
module.exports = {
  title: "Your Resort Name",
  description: "Your resort description",
  url: "https://yourresort.com",
  phone: "+1 (555) 123-4567",
  email: "info@yourresort.com",
  address: "123 Beach Road, City, ST 12345",
  // ... rest of configuration
};
```

### Add/Edit Rooms

Edit `src/data/rooms.js` - each room object includes:
- `id` - URL slug (e.g., "deluxe-ocean-view")
- `name` - Room name
- `price` - Nightly rate
- `occupancy` - Max guests
- `size` - Room size (sq ft)
- `description` - Long description
- `amenities` - Array of amenities
- `images` - Array of image URLs

### Customize Styling

Edit `src/assets/css/style.css`:
- Change colors by updating hex values
- Adjust spacing with margin/padding values
- Modify responsive breakpoints at the bottom

### Set Up Contact Form

The enquiry form uses **Formspree** by default. To enable submissions:

1. Visit [formspree.io](https://formspree.io)
2. Create a new form and get your form ID
3. Update `src/_includes/components/enquiry-form.njk`:
   ```html
   <form id="enquiryForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

**Alternative form services:**
- Netlify Forms (if deploying to Netlify)
- Basin, Getform, or other form backends

## 📸 Image Requirements

### Room Images
- **Size:** 800x600px or larger (for best quality)
- **Format:** JPG or WebP for better compression
- **Quantity:** At least 1 primary image per room, 2-4 for galleries

### Gallery Images
- **Size:** 600x400px or 800x600px
- **Format:** JPG or WebP
- **Quantity:** 6-12 for good variety

### Optimization Tips
- Use tools like TinyPNG, ImageOptim, or Squoosh to compress
- Consider using WebP format for even smaller file sizes
- Lazy loading is already implemented for performance

## 🌐 Deployment

### Option 1: Netlify (Recommended)

1. Push your code to GitHub
2. Connect your repo to Netlify
3. Build command: `npm run build`
4. Publish directory: `_site`

### Option 2: Vercel

1. Push your code to GitHub
2. Import your project in Vercel
3. Framework preset: "Other" (for static files)
4. Build command: `npm run build`
5. Output directory: `_site`

### Option 3: GitHub Pages

1. Add to `package.json`:
   ```json
   "build": "eleventy --output _site"
   ```
2. Create GitHub Actions workflow for deployment
3. Push to `gh-pages` branch

### Option 4: Traditional Hosting

1. Run `npm run build`
2. Upload contents of `_site/` folder to your web server
3. Set index.html as your default document

## ✨ Features Explained

### Responsive Design
- Mobile-first approach with CSS Grid and Flexbox
- Hamburger menu for mobile navigation
- Adjusts layout for screens 768px and below

### Interactive Elements
- Image gallery with thumbnail selection
- Modal enquiry form with smooth animations
- Smooth scrolling and hover effects
- Mobile menu toggle

### Performance
- Static HTML (no database calls)
- Minimal JavaScript (~3KB)
- Image lazy loading
- CSS optimized for fast parsing

### SEO
- Semantic HTML structure
- Meta descriptions
- Image alt text support
- Open Graph ready
- Mobile-friendly

## 📝 Content Pages

| Page | URL | Purpose |
|------|-----|---------|
| Homepage | `/` | Hero, featured rooms, intro, amenities overview |
| Rooms Listing | `/rooms/` | All rooms in grid layout |
| Room Detail | `/rooms/{id}/` | Individual room with gallery, full details |
| Amenities | `/amenities/` | All resort amenities/services |
| About | `/about/` | Resort story, mission, location, contact |
| Gallery | `/gallery/` | High-quality resort photography |
| Contact | `/contact/` | Contact information and enquiry form |

## 🔧 Available Commands

```bash
npm start      # Start development server with live reload
npm run build  # Build static site to _site/ directory
npm run clean  # Remove _site directory
```

## 🎓 Learning Resources

- [Eleventy Documentation](https://www.11ty.dev)
- [Nunjucks Templating](https://mozilla.github.io/nunjucks/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Formspree Documentation](https://formspree.io/docs/)

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips & Best Practices

1. **Keep images optimized** - Use compression to reduce file size
2. **Update site.js first** - This controls global information
3. **Test on mobile** - Use browser DevTools to test responsiveness
4. **Use descriptive alt text** - Important for SEO and accessibility
5. **Regularly update room information** - Keep pricing and amenities current
6. **Back up your data** - Keep a local git repository

## 🐛 Troubleshooting

**Images not showing?**
- Check image paths are correct in `rooms.js`
- Ensure images exist in `src/assets/images/`
- Images should use relative URLs like `/assets/images/rooms/image.jpg`

**Form not submitting?**
- Verify Formspree form ID is correct
- Check browser console for errors
- Test with simple text submission

**Styles not applying?**
- Clear browser cache (Ctrl+Shift+Del)
- Check CSS file is linked in base layout
- Verify CSS file is in `src/assets/css/`

**Build not generating files?**
- Run `npm install` to ensure dependencies are installed
- Delete `node_modules` and `_site` folders, then reinstall
- Check for errors in console output

## 🤝 Support & Questions

For issues or questions:
1. Check the [Eleventy documentation](https://www.11ty.dev)
2. Review the code comments in this project
3. Test in browser DevTools
4. Check that all file paths are correct

---

**Ready to launch your resort website?** Start by editing `src/data/site.js` and `src/data/rooms.js`, add your images, and run `npm start` to see it in action!
