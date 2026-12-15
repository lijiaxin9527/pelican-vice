/* Headless smoke + screenshots. Run against a live dev/preview server:
   node tools/smoke.mjs http://127.0.0.1:5173
*/
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';

const url = process.argv[2] || 'http://127.0.0.1:5173/';
const shots = path.resolve('shots');
fs.mkdirSync(shots, { recursive: true });

const browser = await chromium.launch({
  executablePath: '/usr/bin/chromium',
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'],
});

const errors = [];
const logs = [];
const result = {};

async function makePage(opts) {
  const context = await browser.newContext(opts);
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push('console: ' + m.text());
    logs.push(m.type() + ': ' + m.text());
  });
  return { context, page };
}

async function boot(page) {
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForFunction(() => window.__PELICAN__ && window.__PELICAN__.frame > 0, null, { timeout: 45000 });
  await page.waitForTimeout(2500);
}

try {
  // ---------------- desktop ----------------
  const { context, page } = await makePage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  await boot(page);
  await page.screenshot({ path: path.join(shots, '01-desktop-start.png') });

  result.desktop = await page.evaluate(() => {
    const p = window.__PELICAN__;
    return {
      frame: p.frame, screen: p.game.screen, playerBike: p.game.player?.bikeId,
      speed: p.game.player?.speed, pos: p.game.player?.pos.toArray(),
      victims: p.game.traffic?.victims.length, cops: p.game.traffic?.cops.length,
      drawCalls: p.renderer.info.render.calls, triangles: p.renderer.info.render.triangles,
      haul: p.game.haul, heat: p.game.heat, stable: p.game.stable,
      uiScreen: document.querySelector('[data-screen]')?.getAttribute('data-screen') || document.body.dataset.screen,
      title: document.title,
    };
  });

  // ride forward
  const before = await page.evaluate(() => ({ x: window.__PELICAN__.game.player.pos.x, sp: window.__PELICAN__.game.player.speed }));
  await page.keyboard.down('KeyW');
  await page.waitForTimeout(1400);
  await page.keyboard.up('KeyW');
  await page.waitForTimeout(200);
  const after = await page.evaluate(() => ({ x: window.__PELICAN__.game.player.pos.x, sp: window.__PELICAN__.game.player.speed }));
  result.ride = { before, after, moved: after.x - before.x };
  await page.screenshot({ path: path.join(shots, '02-desktop-riding.png') });

  // steer left/right
  await page.keyboard.down('KeyA');
  await page.waitForTimeout(700);
  await page.keyboard.up('KeyA');
  const headingA = await page.evaluate(() => window.__PELICAN__.game.player.heading);
  await page.keyboard.down('KeyD');
  await page.waitForTimeout(900);
  await page.keyboard.up('KeyD');
  const headingD = await page.evaluate(() => window.__PELICAN__.game.player.heading);
  result.steer = { headingA, headingD };

  // theft + kick + bank
  result.theft = await page.evaluate(() => {
    const p = window.__PELICAN__;
    p.teleport(20, 4.0, Math.PI / 2);
    p.game.player.speed = 7;
    p.steal();
    return { haul: p.game.haul, stable: p.game.stable, bike: p.game.player.bikeId, thefts: p.game.thefts };
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(shots, '03-desktop-theft.png') });

  result.bank = await page.evaluate(() => {
    const p = window.__PELICAN__;
    p.teleport(p.env.safehouse.x, p.env.safehouse.z + 1, Math.PI / 2);
    p.game.player.speed = 0;
    p.game.bankHaul();
    return { haul: p.game.haul, banked: p.game.banked, best: p.save.bestBanked };
  });

  // pause menu
  await page.keyboard.press('KeyP');
  await page.waitForTimeout(700);
  result.pause = await page.evaluate(() => ({
    paused: window.__PELICAN__.game.paused,
    overlay: !!document.querySelector('[data-ui-screen="paused"], .screen--paused, .ui-paused'),
    text: document.body.innerText.slice(0, 300),
  }));
  await page.screenshot({ path: path.join(shots, '04-desktop-pause.png') });
  await page.evaluate(() => window.__PELICAN__.resume());
  await page.waitForTimeout(300);

  // bust screen
  await page.evaluate(() => window.__PELICAN__.bust());
  await page.waitForTimeout(2600);
  result.bust = await page.evaluate(() => ({
    screen: window.__PELICAN__.game.screen,
    busted: window.__PELICAN__.game.busted,
    text: document.body.innerText.slice(0, 400),
  }));
  await page.screenshot({ path: path.join(shots, '05-desktop-busted.png') });

  // restart
  await page.evaluate(() => window.__PELICAN__.game.restart());
  await page.waitForTimeout(900);
  result.restart = await page.evaluate(() => ({
    screen: window.__PELICAN__.game.screen,
    haul: window.__PELICAN__.game.haul,
    bike: window.__PELICAN__.game.player.bikeId,
    speed: window.__PELICAN__.game.player.speed,
  }));

  // title screen after quit
  await page.evaluate(() => window.__PELICAN__.game.pause());
  await page.waitForTimeout(300);
  await page.evaluate(() => window.__PELICAN__.game.quitToTitle());
  await page.waitForTimeout(900);
  result.title = await page.evaluate(() => ({ screen: window.__PELICAN__.game.screen, text: document.body.innerText.slice(0, 240) }));
  await page.screenshot({ path: path.join(shots, '06-desktop-title.png') });
  await context.close();

  // ---------------- mobile ----------------
  const m = await makePage({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true,
    hasTouch: true, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/126 Mobile Safari/537.36',
  });
  await boot(m.page);
  await m.page.screenshot({ path: path.join(shots, '07-mobile-start.png') });
  result.mobile = await m.page.evaluate(() => ({
    frame: window.__PELICAN__.frame,
    drawCalls: window.__PELICAN__.renderer.info.render.calls,
    canvas: [window.__PELICAN__.renderer.domElement.width, window.__PELICAN__.renderer.domElement.height],
    touchVisible: !!document.querySelector('.touch, [data-touch], .touch-controls'),
    text: document.body.innerText.slice(0, 260),
  }));
  await m.page.evaluate(() => { window.__PELICAN__.addHeat(2); });
  await m.page.waitForTimeout(2200);
  await m.page.screenshot({ path: path.join(shots, '08-mobile-chase.png') });
  await m.context.close();
} catch (e) {
  errors.push('script: ' + (e.stack || e.message));
  result.fatal = String(e.stack || e.message);
}

await browser.close();
result.errors = errors;
result.logTail = logs.slice(-25);
console.log(JSON.stringify(result, null, 2));
fs.writeFileSync(path.join(shots, 'smoke.json'), JSON.stringify(result, null, 2));
process.exit(errors.length ? 1 : 0);
