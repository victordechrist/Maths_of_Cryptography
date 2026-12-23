import { chromium } from 'playwright';
import { existsSync } from 'node:fs';
import { AxeBuilder } from '@axe-core/playwright';

const base = 'http://localhost:3100';
const routes = ['/', '/modules', '/lessons/divisibility-euclidean-algorithm', '/signin', '/signup', '/challenges', '/about'];
const results = [];
const localChrome = process.env.HOME + '/.cache/ms-playwright/chromium-1228/chrome-linux64/chrome';
const browser = await chromium.launch({ ...(existsSync(localChrome) ? { executablePath: localChrome } : {}), args: ['--no-sandbox'] });
for (const theme of ['light', 'dark']) {
  for (const route of routes) {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    if (theme === 'dark') { await page.goto(base); await page.evaluate(() => { localStorage.setItem('theme','dark'); }); }
    await page.goto(base + route, { waitUntil: 'networkidle' }).catch(()=>{});
    const r = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa']).analyze();
    const crit = r.violations.filter(v => ['critical','serious'].includes(v.impact));
    for (const v of crit) results.push({ route, theme, id: v.id, impact: v.impact, nodes: v.nodes.length, sample: v.nodes[0]?.html?.slice(0,120) });
    await ctx.close();
  }
}
await browser.close();
console.log(JSON.stringify(results, null, 1));
console.log('TOTAL critical/serious:', results.length);
process.exit(results.length ? 1 : 0);
