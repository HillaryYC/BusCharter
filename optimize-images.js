// Image optimization script for Node.js
// Run: npm install sharp
// Then: node optimize-images.js

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public/images';
const outputDir = './public/images/optimized';

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// List of images to optimize
const imagesToOptimize = [
  'buses-linedup.jpg',
  'businthemall.jpg',
  'Nice Hero Image.jpg',
  'busparked in airport.jpg',
  'hero sec.jpg',
  'capetown trip.jpg',
  'i6bus.jpg',
  'baack.jpg'
];

async function optimizeImages() {
  for (const filename of imagesToOptimize) {
    const inputPath = path.join(inputDir, filename);
    const outputPath = path.join(outputDir, filename);
    
    try {
      await sharp(inputPath)
        .resize(1200, 800, {
          fit: 'cover',
          withoutEnlargement: true
        })
        .jpeg({
          quality: 80,
          progressive: true
        })
        .toFile(outputPath);
      
      const originalStats = fs.statSync(inputPath);
      const optimizedStats = fs.statSync(outputPath);
      
      console.log(`✓ ${filename}: ${Math.round(originalStats.size/1024)}KB → ${Math.round(optimizedStats.size/1024)}KB`);
    } catch (error) {
      console.error(`✗ Failed to optimize ${filename}:`, error.message);
    }
  }
}

optimizeImages().then(() => {
  console.log('\n🎉 Image optimization complete!');
  console.log('\nNext steps:');
  console.log('1. Replace original images with optimized versions');
  console.log('2. Run: npm run build');
  console.log('3. Redeploy to Netlify');
});