import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, 'public', 'images');
fs.mkdirSync(outputDir, { recursive: true });

const images = [
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/cb47f430-d303-4840-b47e-eaff420615cc/result-usd-1.webp', name: 'result-usd-1.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/d4b8c5e2-8f3a-4b2c-9e1f-1a2b3c4d5e6f/result-usd-2.webp', name: 'result-usd-2.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/e5f6a7b8-c9d0-4e1f-8a2b-3c4d5e6f7a8b/result-usd-3.webp', name: 'result-usd-3.webp' },
];

console.log(`Downloading ${images.length} result images...`);

function downloadImage(url, outputPath) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode}`));
        return;
      }
      const stream = fs.createWriteStream(outputPath);
      res.pipe(stream);
      stream.on('finish', () => resolve());
      stream.on('error', reject);
    }).on('error', reject);
  });
}

async function downloadAll() {
  for (const img of images) {
    const outputPath = path.join(outputDir, img.name);
    try {
      await downloadImage(img.url, outputPath);
      console.log(`✓ Downloaded: ${img.name}`);
    } catch (err) {
      console.error(`✗ Failed: ${img.name} - ${err.message}`);
    }
  }
  console.log('Done!');
}

downloadAll();
