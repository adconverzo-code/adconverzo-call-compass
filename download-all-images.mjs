import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outputDir = path.join(__dirname, 'public', 'images');
fs.mkdirSync(outputDir, { recursive: true });

const images = [
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/f61a70b3-0686-4e4b-bbc6-8d8988887581/campaign-proof-1.jpg', name: 'campaign-proof-1.jpg' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/014c42bc-80b6-4d00-bc55-dd288fd7fba5/campaign-proof-2.jpg', name: 'campaign-proof-2.jpg' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/85cc25ed-dd91-40b8-ac09-6cd2f47d83d7/campaign-proof-3.jpg', name: 'campaign-proof-3.jpg' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/3081580c-4ab9-4efe-8c5c-fc91536e8a2c/campaign-proof-4.jpg', name: 'campaign-proof-4.jpg' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/cadbbb9f-9dba-46ff-ae48-dcc986f371f4/campaign-proof-5.jpg', name: 'campaign-proof-5.jpg' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/4947d5f7-4e22-49e7-b291-6b1e40df177b/campaign-proof-6.jpg', name: 'campaign-proof-6.jpg' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/a3e82218-0c7d-439f-8ece-dbc309fbd4cd/brad-robinson.webp', name: 'brad-robinson.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/e5b3b5be-810c-4e49-b107-20400c41a71a/cj-edgington.webp', name: 'cj-edgington.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/11167658-9138-4890-97a5-c2824a1ed354/jared-schmitt.webp', name: 'jared-schmitt.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/ec05474e-56d0-4bb4-8df1-13dc0513d7d0/joseph-barclay.webp', name: 'joseph-barclay.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/229c28c1-448e-4d2a-86ce-2702b493eae6/nicolas-r.webp', name: 'nicolas-r.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/546ea6f5-6e17-4544-90d5-579447b2f4c5/rick-love.webp', name: 'rick-love.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/7b0e5114-c5f8-459b-ab4a-a034c7813626/spencer-freiman.webp', name: 'spencer-freiman.webp' },
  { url: 'https://adconverzo-call-compass.lovable.app/__l5e/assets-v1/c98bccda-f3a8-4f61-9716-6b7632c44de5/niall-vallely.webp', name: 'niall-vallely.webp' },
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
