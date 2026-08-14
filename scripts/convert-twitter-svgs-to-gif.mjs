import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const inputDir = resolve('Twitter/images');
const tempRoot = resolve('Twitter/images/.gif-frames');
const pythonScript = resolve('scripts/frames-to-gif.py');
const width = 720;
const height = 405;
const frameCount = 24;
const frameDurationMs = 167;
const browserCandidates = [
  process.env.BROWSER_EXECUTABLE_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].filter(Boolean);

if (!existsSync(inputDir)) {
  throw new Error(`Missing input directory: ${inputDir}`);
}

const svgFiles = readdirSync(inputDir)
  .filter((file) => file.toLowerCase().endsWith('.svg'))
  .sort();

if (!svgFiles.length) {
  console.log('No SVG files found in Twitter/images.');
  process.exit(0);
}

rmSync(tempRoot, { recursive: true, force: true });
mkdirSync(tempRoot, { recursive: true });

const executablePath = browserCandidates.find((candidate) => existsSync(candidate));
const browser = await chromium.launch({
  headless: true,
  ...(executablePath ? { executablePath } : {}),
});

try {
  for (const svgFile of svgFiles) {
    const svgPath = join(inputDir, svgFile);
    const svg = readFileSync(svgPath, 'utf8');
    const name = basename(svgFile, '.svg');
    const frameDir = join(tempRoot, name);
    const gifPath = join(inputDir, `${name}.gif`);

    mkdirSync(frameDir, { recursive: true });

    const page = await browser.newPage({
      viewport: { width, height },
      deviceScaleFactor: 1,
    });

    await page.setContent(
      `<!doctype html>
      <html>
        <head>
          <meta charset="utf-8" />
          <style>
            html, body {
              width: ${width}px;
              height: ${height}px;
              margin: 0;
              overflow: hidden;
              background: #05070b;
            }

            .stage {
              width: ${width}px;
              height: ${height}px;
              overflow: hidden;
            }

            .stage > svg {
              width: 100%;
              height: 100%;
              display: block;
            }
          </style>
        </head>
        <body>
          <div class="stage">${svg}</div>
        </body>
      </html>`,
      { waitUntil: 'load' },
    );

    await page.waitForTimeout(80);

    for (let index = 0; index < frameCount; index += 1) {
      const framePath = join(frameDir, `frame-${String(index).padStart(3, '0')}.png`);
      await page.screenshot({ path: framePath, fullPage: false });
      await page.waitForTimeout(frameDurationMs);
    }

    await page.close();

    const gifResult = spawnSync(
      'python',
      [pythonScript, frameDir, gifPath, String(frameDurationMs)],
      { encoding: 'utf8' },
    );

    if (gifResult.status !== 0) {
      throw new Error(`GIF conversion failed for ${svgFile}:\n${gifResult.stderr || gifResult.stdout}`);
    }

    console.log(`Created ${gifPath}`);
  }
} finally {
  await browser.close();
  rmSync(tempRoot, { recursive: true, force: true });
}
