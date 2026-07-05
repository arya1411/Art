import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

// Define image optimization settings
const options = {
  // For JPEG: quality 80-85 is good balance
  jpeg: { quality: 85, mozjpeg: true },
  // For WebP: quality 80 is good
  webp: { quality: 85 },
  // For PNG: compression level 6-9
  png: { compressionLevel: 9 }
};

// Function to optimize a single image
async function optimizeImage(inputPath, outputDir, options) {
  try {
    const filename = path.basename(inputPath);
    const name = path.parse(filename).name;
    const ext = path.parse(filename).ext.toLowerCase();
    
    // Get image metadata
    const metadata = await sharp(inputPath).metadata();
    console.log('Processing ' + filename + ': ' + metadata.width + 'x' + metadata.height);
    
    // Determine target width based on original size
    // For large images, resize to reasonable web dimensions
    let width = metadata.width;
    if (width > 2000) {
      width = 2000; // Cap width at 2000px for web
    } else if (width > 1600) {
      width = 1600;
    }
    
    // Calculate height to maintain aspect ratio
    const height = Math.round((width / metadata.width) * metadata.height);
    
    // Create optimized versions
    let sharpInstance = sharp(inputPath)
      .resize(width, height, {
        fit: 'inside',
        withoutEnlargement: true
      });
    
    // Apply format-specific optimizations
    if (ext === '.jpg' || ext === '.jpeg') {
      // Create both JPEG and WebP versions
      await sharpInstance
        .jpeg(options.jpeg)
        .toFile(path.join(outputDir, name + '.jpg'));
      
      await sharpInstance
        .webp(options.webp)
        .toFile(path.join(outputDir, name + '.webp'));
        
      console.log('  -> Created ' + name + '.jpg and ' + name + '.webp');
    } else if (ext === '.png') {
      // For PNG, consider if it should be converted to JPEG/WebP
      // For now, create optimized PNG and WebP
      await sharpInstance
        .png(options.png)
        .toFile(path.join(outputDir, name + '.png'));
      
      await sharpInstance
        .webp(options.webp)
        .toFile(path.join(outputDir, name + '.webp'));
        
      console.log('  -> Created ' + name + '.png and ' + name + '.webp');
    } else {
      // For other formats, convert to WebP
      await sharpInstance
        .webp(options.webp)
        .toFile(path.join(outputDir, name + '.webp'));
        
      console.log('  -> Created ' + name + '.webp');
    }
    
    // Show size comparison
    const stats = fs.statSync(inputPath);
    console.log('  Original size: ' + (stats.size / 1024).toFixed(1) + ' KB');
    
  } catch (error) {
    console.error('Error processing ' + inputPath + ':', error.message);
  }
}

// Main function
async function main() {
  const inputDir = path.join(process.cwd(), 'public', 'images');
  const outputDir = path.join(process.cwd(), 'public', 'images', 'optimized');
  
  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  
  // List of images to optimize (homepage + some large gallery ones)
  const imagesToOptimize = [
    'img4.jpg',
    'img5.jpg', 
    'img6.jpg',
    'img7.jpg',
    'preet.jpeg',
    // Add some large gallery images for demo
    'IMG_0651.jpg',  // This was 14.7MB!
    'IMG_9872.jpg',  // This was 8.1MB
    'IMG_0178.jpg'   // This was 4.7MB
  ];
  
  console.log('Starting image optimization...\\n');
  
  for (const image of imagesToOptimize) {
    const inputPath = path.join(inputDir, image);
    if (fs.existsSync(inputPath)) {
      await optimizeImage(inputPath, outputDir, options);
      console.log('');
    } else {
      console.log('Warning: ' + image + ' not found in ' + inputDir);
    }
  }
  
  console.log('Image optimization complete!');
  console.log('Optimized images saved to: ' + outputDir);
}

// Run the script
main().catch(console.error);
