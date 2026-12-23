// 运行：node --test scripts/tests/check-mobile.test.cjs。使用调用环境已有的 Playwright。
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const http = require('node:http');
const { chromium } = require('../playwright-runtime.cjs');
const { parseArgs, inspectPage, inspectBottom, inspectDialog, hasFailure, run } = require('../check-mobile.cjs');
const fixture = path.join(__dirname, 'fixtures/mobile-check.html');
let browser, output;
before(async () => {
  output = await fs.mkdtemp(path.join(os.tmpdir(), 'ui-app-regression-'));
  browser = await chromium.launch({ headless: true, channel: process.env.UI_APP_BROWSER_CHANNEL || 'chrome' });
});
after(async () => { if (browser) await browser.close(); if (output) await fs.rm(output, { recursive: true }); });
const options = () => ({ input: fixture, height: 740, out: output, bottomNav: '#nav', lastContent: '#last', dialogTrigger: '#open', dialog: '#dialog' });

test('参数检查拒绝不完整选择器、缺失值和无效视口', () => {
  assert.throws(() => parseArgs(['x.html', '--bottom-nav', '#nav']), /成对/);
  assert.throws(() => parseArgs(['x.html', '--dialog', '#dialog']), /成对/);
  assert.throws(() => parseArgs(['x.html', '--out']), /缺失/);
  assert.throws(() => parseArgs(['x.html', '--widths', '320,NaN']), /整数/);
  assert.throws(() => parseArgs(['x.html', '--height', '-1']), /整数/);
  assert.deepEqual(parseArgs(['x.html', '--widths', '320,320,390']).widths, [320, 390]);
});

test('窄屏与真实文字放大：底部间距、长弹窗控件和返回焦点通过', async () => {
  for (const scale of [1, 1.3]) {
    const c = await inspectPage(browser, options(), 320, scale);
    assert.equal(c.horizontalOverflow, false);
    assert.equal(c.bottomNavigation.status, 'pass');
    assert.ok(c.bottomNavigation.clearance >= 16);
    assert.equal(c.dialog.status, 'pass', JSON.stringify(c.dialog));
    assert.equal(c.dialog.focusReturned, true);
    assert.ok(c.clippedTextCandidates.some(e => e.id === 'clip'));
    assert.ok(Math.abs(c.textScaleEvidence.after / c.textScaleEvidence.before - scale) < 0.01);
    assert.equal(hasFailure(c), false);
  }
});

test('没有底部留白时，即使没有横向溢出也必须发现遮挡', async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  try {
    await page.goto(pathToFileURL(fixture).href);
    await page.evaluate(() => { document.body.style.paddingBottom = '0px'; scrollTo(0, document.documentElement.scrollHeight); });
    const r = await inspectBottom(page, options());
    assert.equal(r.status, 'fail');
    assert.ok(r.clearance < 0);
    await page.locator('#nav').evaluate(e => e.style.bottom = '30px');
    assert.equal((await inspectBottom(page, options())).bottomAligned, false);
  } finally { await page.close(); }
});

test('缺失选择器不冒充通过，未请求的检查保持未请求', async () => {
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  try {
    await page.goto(pathToFileURL(fixture).href);
    assert.equal((await inspectBottom(page, { bottomNav: '#missing', lastContent: '#last' })).status, 'fail');
    assert.equal((await inspectBottom(page, {})).status, 'not-requested');
  } finally { await page.close(); }
  const c = await inspectPage(browser, { input: fixture, height: 740, out: output }, 375, 1);
  assert.equal(c.dialog.status, 'not-requested');
  assert.equal(c.bottomNavigation.status, 'not-requested');
});

test('点击后异步挂载的弹窗可关闭、卸载并回焦，隐藏模板不会造成误报', async () => {
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  try {
    await page.setContent(`<button id="open">打开</button>
      <script>document.querySelector('#open').onclick = () => requestAnimationFrame(() => {
        const dialog = document.createElement('dialog');
        dialog.innerHTML = '<button>完成</button>';
        dialog.onclose = () => dialog.remove();
        document.body.append(dialog);
        dialog.showModal();
      });</script>`);
    for (const hiddenTemplate of [false, true]) {
      if (hiddenTemplate) await page.evaluate(() => document.body.append(document.createElement('dialog')));
      const result = await inspectDialog(page, { dialogTrigger: '#open', dialog: 'dialog' });
      assert.equal(result.status, 'pass', JSON.stringify(result));
      assert.equal(result.escapeClosed, true);
      assert.equal(result.focusReturned, true);
    }
  } finally { await page.close(); }
});

test('依次区分触发器不唯一、多个可见弹窗与未显示弹窗', async () => {
  const page = await browser.newPage();
  const selectors = { dialogTrigger: 'button', dialog: 'dialog' };
  try {
    await page.setContent('<button>打开</button><button>打开</button>');
    const triggers = await inspectDialog(page, selectors);
    assert.equal(triggers.status, 'fail');
    assert.equal(triggers.triggerMatches, 2);
    await page.setContent(`<button onclick="document.querySelectorAll('dialog').forEach(d => d.show())">打开</button><dialog></dialog><dialog></dialog>`);
    const multiple = await inspectDialog(page, selectors);
    assert.equal(multiple.status, 'fail');
    assert.equal(multiple.visibleMatches, 2);
    await page.setContent('<button>打开</button><dialog></dialog>');
    const missing = await inspectDialog(page, selectors);
    assert.equal(missing.status, 'fail');
    assert.equal(missing.visibleMatches, 0);
  } finally { await page.close(); }
});

test('弹窗超出视口会被标记失败', async () => {
  const html = (await fs.readFile(fixture, 'utf8')).replace('</style>', 'dialog{width:800px!important;height:1000px!important;max-width:none!important;max-height:none!important;margin:0!important}</style>');
  const target = path.join(output, 'oversize-dialog.html');
  await fs.writeFile(target, html);
  const c = await inspectPage(browser, { ...options(), input: target }, 320, 1);
  assert.equal(c.dialog.status, 'fail');
  assert.equal(c.dialog.bounds.fits, false);
  assert.equal(hasFailure(c), true);
});

test('HTTP 错误页不能因布局正常而通过，正常响应保持通过', async () => {
  const server = http.createServer((req, res) => {
    res.writeHead(req.url === '/missing' ? 404 : 200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end('<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><p>测试页面</p>');
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  try {
    const base = 'http://127.0.0.1:' + server.address().port;
    const good = await inspectPage(browser, { input: base + '/ok', height: 740, out: output }, 375, 1);
    assert.equal(hasFailure(good), false);
    const bad = await inspectPage(browser, { input: base + '/missing', height: 740, out: output }, 375, 1);
    assert.equal(bad.horizontalOverflow, false);
    assert.ok(bad.errors.includes('HTTP 404'));
    assert.equal(hasFailure(bad), true);
  } finally { await new Promise(resolve => server.close(resolve)); }
});

test('运行时错误进入失败报告，报告文件可供后续比对', async () => {
  const target = path.join(output, 'runtime-error.html');
  await fs.writeFile(target, '<meta name="viewport" content="width=device-width,initial-scale=1"><script>throw new Error("回归样本错误")</script>');
  const c = await inspectPage(browser, { input: target, height: 740, out: output }, 375, 1);
  assert.ok(c.errors.some(e => e.includes('回归样本错误')));
  assert.equal(hasFailure(c), true);
  const report = await run({ input: fixture, height: 740, widths: [375], out: output, channel: process.env.UI_APP_BROWSER_CHANNEL || 'chrome' }, chromium);
  assert.equal(report.schemaVersion, 2);
  assert.equal(report.configurations.length, 2);
  assert.deepEqual(JSON.parse(await fs.readFile(path.join(output, 'report.json'), 'utf8')), report);
});
