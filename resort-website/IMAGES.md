# Adding Images to Your Resort Website

This guide explains how to add and optimize images for your resort website.

## 📁 Image Directory Structure

```
src/assets/images/
├── hero.jpg                    # Homepage hero banner (1920x1080)
├── about.jpg                   # About page hero (1920x600)
├── rooms/
│   ├── deluxe-ocean-1.jpg     # Room gallery images
│   ├── deluxe-ocean-2.jpg
│   ├── suite-beach-1.jpg
│   └── ...
└── gallery/
    ├── gallery-1.jpg          # Gallery showcase images
    ├── gallery-2.jpg
    └── ...
```

## 🖼️ Image Specifications

### **Hero Images**
- **Dimensions:** 1920x1080px or 1920x600px
- **Format:** JPG (for better compression)
- **Max Size:** 500KB (after compression)
- **Purpose:** Homepage and section headers

### **Room Images**
- **Dimensions:** 800x600px or 1024x768px
- **Format:** JPG or WebP
- **Max Size:** 200KB per image (after compression)
- **Purpose:** Room cards and detail galleries
- **Quantity:** 3-4 images per room recommended

### **Gallery Images**
- **Dimensions:** 600x600px or 800x600px
- **Format:** JPG or WebP
- **Max Size:** 150KB per image
- **Purpose:** Gallery showcase
- **Quantity:** 6-12 images total

## 🛠️ Image Optimization Tools

### **Online Tools (Free, No Installation)**

1. **TinyPNG/TinyJPG** (https://tinypng.com)
   - Upload JPG/PNG
   - Download optimized version
   - Saves ~60% file size

2. **Squoosh** (https://squoosh.app)
   - Google's web-based tool
   - Convert to WebP format
   - Batch processing available

3. **ImageOptim** (https://imageoptim.com)
   - macOS/Windows app
   - Drag & drop optimization
   - Multiple format support

4. **ImgBot** (Browser extension)
   - Automatic compression on repo

### **Command Line Tools**

```bash
# ImageMagick (resize)
convert input.jpg -resize 800x600 output.jpg

# FFmpeg (convert to WebP)
ffmpeg -i input.jpg -c:v libwebp output.webp

# jpegoptim (JPG compression)
jpegoptim --max=80 image.jpg
```

## 📸 Adding Images: Step-by-Step

### **1. Prepare Your Images**

1. Take or select high-quality photos of your resort
2. Resize to appropriate dimensions
3. Compress using tools above
4. Name files clearly (e.g., `deluxe-ocean-1.jpg`)

### **2. Upload to Project**

```bash
# Copy room images
cp your-images/room1.jpg src/assets/images/rooms/deluxe-ocean-1.jpg
cp your-images/room2.jpg src/assets/images/rooms/deluxe-ocean-2.jpg

# Copy gallery images
cp your-images/gallery/*.jpg src/assets/images/
```

Or simply drag & drop in VS Code file explorer.

### **3. Update Room Data**

Edit `src/data/rooms.js`:

```javascript
{
  id: "deluxe-ocean-view",
  name: "Deluxe Ocean View",
  images: [
    "/assets/images/rooms/deluxe-ocean-1.jpg",
    "/assets/images/rooms/deluxe-ocean-2.jpg",
    "/assets/images/rooms/deluxe-ocean-3.jpg"
  ],
  // ... rest of room config
}
```

### **4. Test Locally**

```bash
npm start
# Visit http://localhost:8080
# Check that all images display correctly
```

## 🎨 Image Best Practices

### **Quality vs. Size Trade-off**
- **JPG Quality 70-80:** Best for photos (excellent quality, small size)
- **JPG Quality 60-70:** Good for thumbnails
- **WebP:** 25-30% smaller than JPG (use for modern browsers)

### **Alt Text for SEO**
```html
<img src="room.jpg" alt="Deluxe ocean view room with king bed">
```

### **Lazy Loading** (Already implemented)
- Images only load when visible
- Improves page load speed
- Already built into the template

## 📊 Sample Image Sizes (After Optimization)

| Image Type | Original | Optimized | Savings |
|-----------|----------|-----------|---------|
| Hero (1920x1080) | 1.2MB | 300KB | 75% |
| Room photo (800x600) | 500KB | 100KB | 80% |
| Gallery thumb (600x600) | 400KB | 80KB | 80% |
| Logo (200x200) | 100KB | 15KB | 85% |

**Total recommended:** 10-50MB for entire site (very fast to load)

## 🚀 WebP Format (Advanced)

Modern browsers support WebP (~25% smaller than JPG):

```bash
# Convert JPG to WebP
ffmpeg -i image.jpg -c:v libwebp -quality 80 image.webp
```

Then use both in HTML (browser chooses):
```html
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Description">
</picture>
```

## 🔍 Checking Image Performance

1. **Local testing:**
   - Run `npm start`
   - Open DevTools (F12)
   - Check Network tab for image sizes

2. **Google PageSpeed:**
   - Deploy your site
   - Visit [pagespeed.web.dev](https://pagespeed.web.dev)
   - Check image recommendations

3. **Expected Performance:**
   - First Contentful Paint: < 1.5s
   - Largest Contentful Paint: < 2.5s
   - Cumulative Layout Shift: < 0.1

## ✅ Image Checklist

- [ ] All images compressed (< target sizes above)
- [ ] Correct dimensions for image type
- [ ] Images in correct directory (`src/assets/images/`)
- [ ] File paths updated in `rooms.js` and templates
- [ ] Alt text descriptive and helpful
- [ ] Tested locally with `npm start`
- [ ] Tested on mobile and desktop
- [ ] No broken image links
- [ ] File names are descriptive

## 🆘 Troubleshooting

### **Images not showing**
- Check path starts with `/assets/images/`
- Verify file exists in correct folder
- Check browser console for 404 errors
- Ensure file extension is lowercase

### **Images too slow to load**
- Check file size (should be < 200KB per image)
- Use compression tool (TinyPNG, Squoosh)
- Consider WebP format
- Test network speed with DevTools

### **Images look blurry or low quality**
- Check original image resolution
- Verify you're not over-compressing
- Use JPG quality 70-80 minimum
- Ensure resize dimensions are appropriate

---

**Need help?** See the main README.md for more information about customizing your resort website!
