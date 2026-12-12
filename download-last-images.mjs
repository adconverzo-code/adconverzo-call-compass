import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, 'public', 'images');
fs.mkdirSync(outputDir, { recursive: true });

const images = [
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/9d1c3e4e-63e9-44e2-8a84-a6e9a945a5e2/result-usd-2.webp', name: 'result-usd-2.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/26d6e5be-591c-469f-96cf-d47f6ace0288/result-usd-3.webp', name: 'result-usd-3.webp' },
];

console.log(`Downloading ${images.length} images...`);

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
