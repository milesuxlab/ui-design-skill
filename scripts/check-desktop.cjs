#!/usr/bin/env node
// 首屏布局取证。Playwright 由调用环境提供。
const fs = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { inspectLayout } = require('./check-mobile.cjs');

function parseArgs(argv) {
  if (!argv.length || argv[0] === '--help') return null;
  const { values, positionals } = require('node:util').parseArgs({
    args: argv, allowPositionals: true,
    options: {
      out: { type: 'string', default: 'desktop-check' }, channel: { type: 'string' },
      viewports: { type: 'string', default: '1440x900,1366x768' }, 'single-screen': { type: 'boolean' },
      rows: { type: 'string' }, 'expected-rows': { type: 'string' }
    }
  });
  if (positionals.length !== 1 || !positionals[0] || !values.out) throw Error('请提供一个文件或 URL 以及有效的输出目录');
  const viewports = [...new Set(values.viewports.split(','))].map(size => {
    const [width, height] = size.split('x').map(Number);
    if (!/^\d+x\d+$/.test(size) || ![width, height].every(n => Number.isSafeInteger(n) && n >= 200)) {
      throw Error('--viewports 格式应为 1440x900,1366x768，每边至少 200px');
    }
    return { width, height };
  });
  const count = values['expected-rows'];
  if (values.rows !== undefined || count !== undefined) {
    if (!values.rows?.trim() || !/^\d+$/.test(count) || !Number.isSafeInteger(Number(count))) {
      throw Error('--rows CSS 与 --expected-rows 非负整数必须成对提供');
    }
  }
  return { input: positionals[0], viewports, out: path.resolve(values.out), channel: values.channel,
    singleScreen: Boolean(values['single-screen']), rows: values.rows, expectedRows: count === undefined ? undefined : Number(count) };
}

async function inspectRows(page, { rows, expectedRows }) {
  if (!rows) return { status: 'not-requested' };
  // 交集包含祖先滚动容器的裁切；仅凭 DOM 节点总数无法判断首屏覆盖。
  const counts = await page.evaluate(selector => {
    const elements = document.querySelectorAll(selector);
    if (!elements.length) return { matched: 0, visible: 0 };
    // Unsupported visibility checks must fail explicitly, never leave a pending callback.
    if (typeof Element.prototype.checkVisibility !== 'function') {
      throw Error('此浏览器不支持 checkVisibility，无法可靠核对可见行数');
    }
    return new Promise(resolve => {
      const observer = new IntersectionObserver(entries => {
        observer.disconnect();
        const visible = entries.filter(({ target, boundingClientRect: r, intersectionRect: i }) =>
          i.width > 0 && i.height > 0 && i.width >= r.width - 1 && i.height >= r.height - 1 &&
          target.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })
        ).length;
        resolve({ matched: elements.length, visible });
      });
      elements.forEach(e => observer.observe(e));
    });
  }, rows);
  return { status: counts.visible === expectedRows ? 'pass' : 'fail', selector: rows, expected: expectedRows, ...counts };
}

async function inspectPage(browser, options, viewport) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  try {
    const url = /^(https?|file):\/\//i.test(options.input) ? options.input : pathToFileURL(options.input).href;
    const response = await page.goto(url, { waitUntil: 'load' });
    if (response && !response.ok()) errors.push('HTTP ' + response.status());
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    const screenshot = `${viewport.width}x${viewport.height}.png`;
    await page.screenshot({ path: path.join(options.out, screenshot), animations: 'disabled' });
    const { documentWidth, horizontalOverflow, clippedTextCandidates } = await inspectLayout(page);
    const documentHeight = await page.evaluate(() => document.scrollingElement.scrollHeight);
    const verticalOverflow = documentHeight > viewport.height + 1;
    const singleScreen = options.singleScreen ? (verticalOverflow || horizontalOverflow ? 'fail' : 'pass') : 'not-requested';
    const rows = await inspectRows(page, options);
    const fail = horizontalOverflow || singleScreen === 'fail' || rows.status === 'fail' || errors.length;
    return { ...viewport, status: fail ? 'fail' : 'pass', screenshot, documentWidth, documentHeight,
      horizontalOverflow, verticalOverflow, singleScreen, rows, clippedTextCandidates, errors };
  } catch (error) {
    return { ...viewport, status: 'fail', errors: [...errors, error.message] };
  } finally { await page.close(); }
}

async function run(options, chromium) {
  await fs.mkdir(options.out, { recursive: true });
  const browser = await chromium.launch({ headless: true, channel: options.channel });
  const report = { schemaVersion: 1, target: options.input, configurations: [],
    limits: ['仅检查加载后的首屏。纵向滚动默认允许，截断候选需结合截图复核。', '行数只计首屏内完整可见的匹配框，不判断遮盖、数据正确性或视觉质量。'] };
  try {
    for (const viewport of options.viewports) report.configurations.push(await inspectPage(browser, options, viewport));
    report.status = report.configurations.some(c => c.status === 'fail') ? 'fail' : 'pass';
    await fs.writeFile(path.join(options.out, 'report.json'), JSON.stringify(report, null, 2));
    return report;
  } finally { await browser.close(); }
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (!options) return console.log('用法: node scripts/check-desktop.cjs <file|url> [--out 目录] [--channel chrome] [--viewports 1440x900,1366x768] [--single-screen] [--rows CSS --expected-rows N]');
  const report = await run(options, require('./playwright-runtime.cjs').chromium);
  for (const c of report.configurations) console.log(JSON.stringify({ ...c, clippedTextCandidates: c.clippedTextCandidates?.length }));
  if (report.status === 'fail') process.exitCode = 1;
}
module.exports = { parseArgs, inspectPage, run };
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 2; });
