/**
 * Packages `/wordpress-theme/arka-beauty/` + non-zero-byte `/src/assets/images/`
 * into an installable WordPress theme archive at `/public/downloads/arka-beauty-theme.zip`.
 */
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';

const ROOT = process.cwd();
const THEME_SRC = path.join(ROOT, 'wordpress-theme', 'arka-beauty');
const IMAGES_SRC = path.join(ROOT, 'src', 'assets', 'images');
const OUT_DIR = path.join(ROOT, 'public', 'downloads');
const OUT_ZIP = path.join(OUT_DIR, 'arka-beauty-theme.zip');

function addDirRecursive(zip: JSZip, fsDir: string, zipPrefix: string) {
  const entries = fs.readdirSync(fsDir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(fsDir, entry.name);
    const zipPath = `${zipPrefix}/${entry.name}`;
    if (entry.isDirectory()) {
      addDirRecursive(zip, fullPath, zipPath);
    } else if (entry.isFile()) {
      const buf = fs.readFileSync(fullPath);
      if (buf.byteLength > 0) {
        zip.file(zipPath, buf);
      }
    }
  }
}

async function main() {
  if (!fs.existsSync(THEME_SRC)) {
    throw new Error(`Theme directory not found: ${THEME_SRC}`);
  }

  const zip = new JSZip();

  // 1. Add all WordPress theme PHP, CSS, JS templates
  addDirRecursive(zip, THEME_SRC, 'arka-beauty');

  // 2. Add real non-zero-byte beauty & trust badge images into arka-beauty/assets/images/
  let imageCount = 0;
  if (fs.existsSync(IMAGES_SRC)) {
    const imgFiles = fs.readdirSync(IMAGES_SRC);
    for (const file of imgFiles) {
      const fullPath = path.join(IMAGES_SRC, file);
      const stat = fs.statSync(fullPath);
      if (!stat.isFile() || stat.size === 0) {
        continue;
      }
      const data = fs.readFileSync(fullPath);
      zip.file(`arka-beauty/assets/images/${file}`, data);
      imageCount++;
    }

    // Include official WP theme card preview thumbnail (`screenshot.jpg`)
    const screenshotSrc = path.join(IMAGES_SRC, 'd3_bento_pastel_hero_1796573105322.jpg');
    if (fs.existsSync(screenshotSrc) && fs.statSync(screenshotSrc).size > 0) {
      zip.file('arka-beauty/screenshot.jpg', fs.readFileSync(screenshotSrc));
    }
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const buffer = await zip.generateAsync({
    type: 'nodebuffer',
    compression: 'DEFLATE',
    compressionOptions: { level: 6 },
  });

  fs.writeFileSync(OUT_ZIP, buffer);
  const mb = (buffer.byteLength / (1024 * 1024)).toFixed(2);
  console.log(`Built ${OUT_ZIP} (${mb} MB, ${imageCount} images included)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
