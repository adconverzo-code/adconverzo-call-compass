import fs from 'fs';
import https from 'https';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.join(__dirname, 'src/assets');
const files = fs.readdirSync(assetsDir).filter(f => f.endsWith('.asset.json'));

console.log(`Found ${files.length} images to download...`);

files.forEach(file => {
  const json = JSON.parse(fs.readFileSync(path.join(assetsDir, file), 'utf8'));
  const url = `https://lovable.dev${json.url}`;
  const outputName = json.original_filename;
  const outputPath = path.join(__dirname, 'public', 'images', outputName);
  
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  
  https.get(url, res => {
    if (res.statusCode !== 200) {
      console.error(`✗ Failed: ${outputName} (HTTP ${res.statusCode})`);
      return;
    }
    const stream = fs.createWriteStream(outputPath);
    res.pipe(stream);
    stream.on('finish', () => console.log(`✓ Downloaded: ${outputName}`));
  }).on('error', err => console.error(`✗ Failed: ${outputName}`, err.message));
});
