# Placeholder Images Generator

Since the website references images that may not exist yet, here's how to create placeholder images for testing:

## Quick Setup with Placeholder Service

Update `src/data/rooms.js` temporarily to use placeholder images:

```javascript
// Temporary placeholders for development
images: [
  "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1590080876383-cd02f56f6c0d?w=800&h=600&fit=crop"
]
```

## Creating Placeholder Images Locally

### **Using Node.js & Canvas**

1. Install dependencies:
```bash
npm install canvas
```

2. Create `scripts/generate-placeholders.js`:

```javascript
const Canvas = require('canvas');
const fs = require('fs');
const path = require('path');

function generatePlaceholder(width, height, text, filename) {
  const canvas = Canvas.createCanvas(width, height);
  const ctx = canvas.getContext('2d');

  // Gradient background
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#667eea');
  gradient.addColorStop(1, '#764ba2');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  // Text
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, width / 2, height / 2);

  // Save
  const buffer = canvas.toBuffer('image/jpeg');
  fs.writeFileSync(filename, buffer);
  console.log(`Created ${filename}`);
}

// Create directories if they don't exist
const dirs = [
  'src/assets/images',
  'src/assets/images/rooms'
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Generate placeholder images
generatePlaceholder(1920, 1080, 'Resort Hero Banner', 'src/assets/images/hero.jpg');
generatePlaceholder(1920, 600, 'About Page Banner', 'src/assets/images/about.jpg');

// Room images
const roomTypes = ['deluxe-ocean', 'suite-beach', 'standard', 'villa-family'];
roomTypes.forEach((room, index) => {
  for (let i = 1; i <= 4; i++) {
    generatePlaceholder(
      800,
      600,
      `${room.toUpperCase()} - Image ${i}`,
      `src/assets/images/rooms/${room}-${i}.jpg`
    );
  }
});

// Gallery images
for (let i = 1; i <= 9; i++) {
  generatePlaceholder(
    600,
    600,
    `Gallery ${i}`,
    `src/assets/images/gallery-${i}.jpg`
  );
}

console.log('✅ All placeholder images generated!');
```

3. Run the generator:
```bash
node scripts/generate-placeholders.js
```

## Using Stock Photos (Recommended for Real Site)

Free high-quality resort/hotel images:

### **Best Free Stock Photo Sites**

1. **Unsplash** (https://unsplash.com)
   - Search: "luxury hotel", "resort", "beach room"
   - Unlimited free downloads
   - High quality

2. **Pexels** (https://pexels.com)
   - Similar to Unsplash
   - Great resort/hospitality images

3. **Pixabay** (https://pixabay.com)
   - Free commercial use
   - "Hotel room", "beach resort" searches

4. **Splitter** (https://splitter.ai)
   - AI-generated hotel/resort images
   - Free tier available

### **Paid/Premium Options**

- **Shutterstock** - Professional resort photography
- **Getty Images** - Premium quality
- **Adobe Stock** - Integrated with Creative Cloud

## Download & Optimize Script

Create `scripts/fetch-images.sh` to download and optimize:

```bash
#!/bin/bash

echo "Creating directories..."
mkdir -p src/assets/images/rooms

echo "Downloading sample images..."

# Download hero image
curl -L "https://images.unsplash.com/photo-1551632786-4ef71a7c27ba?w=1920&h=1080&fit=crop" \
  -o src/assets/images/hero.jpg

# Download room images
for i in {1..3}; do
  curl -L "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop" \
    -o "src/assets/images/rooms/deluxe-ocean-$i.jpg"
done

echo "✅ Images downloaded!"
echo "Note: These are Unsplash images for development/testing only."
echo "For production, use your own resort photography."
```

Run: `bash scripts/fetch-images.sh`

## Next Steps

1. **For Development:** Use placeholders to test layout
2. **Before Deployment:** Replace with real resort photos
3. **Image Optimization:** Compress before deploying (see IMAGES.md)
4. **Attribution:** If using free stock, verify usage rights

---

**Pro Tip:** Even a few high-quality photos of your actual resort will look much better than stock photos. Invest in professional photography!
