// Завантажує всі зображення сайту з CDN Readymag у public/images,
// щоб сайт не залежав від старого хостингу.
// Запуск: npm run images  → потім у src/data.js встановіть USE_LOCAL_IMAGES = true
import { mkdir, writeFile } from 'node:fs/promises';
import { REMOTE_IMAGES } from '../src/data.js';

const outDir = new URL('../public/images/', import.meta.url);
await mkdir(outDir, { recursive: true });

for (const [key, url] of Object.entries(REMOTE_IMAGES)) {
  const ext = url.slice(url.lastIndexOf('.'));
  const res = await fetch(url);
  if (!res.ok) {
    console.error(`✗ ${key}: HTTP ${res.status}`);
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(new URL(`${key}${ext}`, outDir), buf);
  console.log(`✓ ${key}${ext} (${Math.round(buf.length / 1024)} KB)`);
}

console.log('\nГотово. Тепер у src/data.js встановіть USE_LOCAL_IMAGES = true');
