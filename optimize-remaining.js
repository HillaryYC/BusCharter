const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = './public/images';

// Remaining large images to optimize
const imagesToOptimize = [
  'bus card.jpg',
  'front of a bus.jpg', 
  'hero1.jpg',
  'inside bus.jpg',
  'Irizar i6S.jpg',
  'people boarding a bus.jpg',
  'people boarding a bus1.jpg',
  'Touring Higer.jpg'
];

async function optimizeRemainingImages() {
  for (const filename of imagesToOptimize) {
    const inputPath = path.join(inputDir, filename);
    const outputPath = path.join(inputDir, filename);
    const backupPath = path.join(inputDir, `backup_${filename}`);
    
    try {
      // Create backup
      fs.copyFileSync(inputPath, backupPath);
      
      await sharp(inputPath)
        .resize(1200, 800, {
          fit: 'cover',
          withoutEnlargement: true
        })
        .jpeg({
          quality: 80,
          progressive: true
        })
        .toFile(outputPath + '.temp');
      
      // Replace original with optimized
      fs.renameSync(outputPath + '.temp', outputPath);
      
      const originalStats = fs.statSync(backupPath);
      const optimizedStats = fs.statSync(outputPath);
      
      console.log(`✓ ${filename}: ${Math.round(originalStats.size/1024)}KB → ${Math.round(optimizedStats.size/1024)}KB`);
    } catch (error) {
      console.error(`✗ Failed to optimize ${filename}:`, error.message);
    }
  }
}

optimizeRemainingImages().then(() => {
  console.log('\n🎉 Remaining image optimization complete!');
});