import sharp from 'sharp';
import toIco from 'to-ico';
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function generateFavicon() {
  try {
    const svgPath = join(__dirname, '../public/favicon.svg');
    const icoPath = join(__dirname, '../public/favicon.ico');
    
    // Convert SVG to PNG buffer at multiple sizes for ICO
    const sizes = [16, 32, 48];
    const pngBuffers = await Promise.all(
      sizes.map(size => 
        sharp(svgPath)
          .resize(size, size)
          .png()
          .toBuffer()
      )
    );
    
    // Convert PNG buffers to ICO
    const icoBuffer = await toIco(pngBuffers);
    
    // Write ICO file
    writeFileSync(icoPath, icoBuffer);
    console.log('✅ Favicon.ico generated successfully!');
  } catch (error) {
    console.error('❌ Error generating favicon:', error);
    process.exit(1);
  }
}

generateFavicon();

