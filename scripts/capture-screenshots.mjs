#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const outDir = path.join(repoRoot, 'assets', 'screenshots');
const BASE_URL = (process.env.SITE_URL || 'https://bijoycharalikho.app').replace(/\/+$/, '');

fs.mkdirSync(outDir, { recursive: true });

// Dynamically resolve playwright from local node_modules or npx/global cache
async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch (_) {
    const { createRequire } = await import('node:module');
    const require = createRequire(import.meta.url);
    return require(process.env.PLAYWRIGHT_PATH || 'playwright');
  }
}

const ROUTES = [
  {
    file: '01-home.png',
    path: '/',
    waitForSelector: '#heroSection',
    prepare: async (page) => {
      // Wait for Doyel initial flight to finish (~7.6s) AND monitor typing to show a complete Bengali phrase
      await page.waitForTimeout(7800);
      await page.waitForFunction(() => {
        const bird = document.getElementById('liveDoyelBird');
        const line1 = document.querySelector('#monitorLine1 .typed-text');
        const txt = line1 ? (line1.textContent || '').trim() : '';
        return bird && bird.classList.contains('is-idle') && txt.length >= 16;
      }, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(180);
    },
  },
  {
    file: '02-practice.png',
    path: '/practice',
    waitForSelector: '#workspaceCard',
    prepare: async (page) => {
      await page.waitForTimeout(1000);
    },
  },
  {
    file: '03-tutor.png',
    path: '/tutor',
    waitForSelector: '#tutorSection',
    prepare: async (page) => {
      await page.waitForTimeout(1000);
    },
  },
  {
    file: '04-exam.png',
    path: '/exam',
    waitForSelector: '#workspaceCard',
    prepare: async (page) => {
      await page.waitForTimeout(1000);
    },
  },
  {
    file: '05-game.png',
    path: '/game',
    waitForSelector: '#gameSection',
    prepare: async (page) => {
      await page.waitForTimeout(1400);
    },
  },
  {
    file: '06-leaderboard.png',
    path: '/leaderboard',
    waitForSelector: '#leaderboardSection',
    prepare: async (page) => {
      await page.waitForTimeout(1500);
    },
  },
];

const { chromium } = await loadPlaywright();
const browser = await chromium.launch({ headless: true });

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
    locale: 'bn-BD',
  });
  const page = await context.newPage();

  for (const route of ROUTES) {
    const targetUrl = `${BASE_URL}${route.path}`;
    console.log(`Capturing ${targetUrl} -> ${route.file}`);
    await page.goto(targetUrl, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForSelector(route.waitForSelector, { state: 'visible', timeout: 15000 });
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
    });
    if (route.prepare) {
      await route.prepare(page);
    }
    const outPath = path.join(outDir, route.file);
    await page.screenshot({ path: outPath, fullPage: false });
    console.log(`Saved ${outPath}`);
  }
} finally {
  await browser.close();
}
