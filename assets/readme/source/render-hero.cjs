#!/usr/bin/env node
// Optional artwork rebuild for assets/readme/hero.png (2400 x 1360 @ 2x).
// Prefers local Google Chrome headless (zero npm dependencies); falls back to sharp if installed.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean);

function findChrome() {
  return CHROME_CANDIDATES.find((candidate) => fs.existsSync(candidate)) || null;
}

function buildInlinedSvg(sourceDir) {
  let svg = fs.readFileSync(path.join(sourceDir, 'hero-layout.svg'), 'utf8');
  for (const filename of ['hero-subject.png', 'viewer-proof.png', 'mobile-proof.png']) {
    const filePath = path.join(sourceDir, filename);
    if (!fs.existsSync(filePath)) continue;
    const bytes = fs.readFileSync(filePath);
    const dataUri = `data:image/png;base64,${bytes.toString('base64')}`;
    svg = svg.replaceAll(`xlink:href="${filename}"`, `xlink:href="${dataUri}"`);
    svg = svg.replaceAll(`href="${filename}"`, `href="${dataUri}"`);
  }
  return svg;
}

async function renderWithChrome(chromePath, svg, targetPath) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'prd-hero-'));
  try {
    const htmlPath = path.join(tmpDir, 'hero.html');
    const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 680px; background: transparent; overflow: hidden; }
  svg { display: block; width: 1200px; height: 680px; }
</style>
</head>
<body>${svg}</body>
</html>`;
    fs.writeFileSync(htmlPath, html, 'utf8');
    execFileSync(
      chromePath,
      [
        '--headless=new',
        '--disable-gpu',
        '--hide-scrollbars',
        '--default-background-color=00000000',
        '--force-device-scale-factor=2',
        '--window-size=1200,680',
        `--screenshot=${targetPath}`,
        `file://${htmlPath}`,
      ],
      { stdio: 'pipe' },
    );
    console.log(`Rendered ${path.basename(targetPath)} at 2400 × 1360 via Chrome headless`);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

async function renderWithSharp(svg, targetPath) {
  const sharp = require('sharp');
  await sharp(Buffer.from(svg), { density: 144 }).png({ compressionLevel: 9 }).toFile(targetPath);
  console.log(`Rendered ${path.basename(targetPath)} at 2400 × 1360 via sharp`);
}

async function main() {
  const sourceDir = __dirname;
  const svg = buildInlinedSvg(sourceDir);
  const target = path.resolve(sourceDir, '../hero.png');
  const chromePath = findChrome();
  if (chromePath) {
    await renderWithChrome(chromePath, svg, target);
  } else {
    await renderWithSharp(svg, target);
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
