const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require('../playwright-runtime.cjs');
const { parseArgs, inspectPage, run } = require('../check-desktop.cjs');

let browser, out, input;
const channel = process.env.UI_APP_BROWSER_CHANNEL || 'chrome';
const viewport = { width: 1366, height: 768 };
before(async () => {
  out = await fs.mkdtemp(path.join(os.tmpdir(), 'ui-desktop-test-'));
  input = path.join(out, '桌面 报表.html');
  browser = await chromium.launch({ channel });
});
after(async () => {
  if (browser) await browser.close();
  if (out) await fs.rm(out, { recursive: true });
});
async function measure(html, ...args) {
  await fs.writeFile(input, '<!doctype html><meta charset="utf-8">' + html);
  return inspectPage(browser, parseArgs([input, '--out', out, ...args]), viewport);
}

test('视口与行数参数需要完整且合法', () => {
  const opts = parseArgs([input, '--viewports', '1920x1080,1920x1080', '--rows', 'tr', '--expected-rows', '0']);
  assert.deepEqual(opts.viewports, [{ width: 1920, height: 1080 }]);
  assert.equal(opts.expectedRows, 0);
  assert.throws(() => parseArgs([input, '--viewports', '1440x']), /viewports/);
  assert.throws(() => parseArgs([input, '--rows', 'tr']), /成对/);
  assert.throws(() => parseArgs([input, '--expected-rows', '7']), /成对/);
  assert.throws(() => parseArgs([input, '--rows', 'tr', '--expected-rows', '-1']));
});

test('默认两种首屏截图与报告一致，未要求的检查不冒充通过', async () => {
  await fs.writeFile(input, '<!doctype html><p style="width:10px;overflow:hidden;white-space:nowrap">候选文字</p><button>x</button>');
  const report = await run(parseArgs([input, '--out', out, '--channel', channel]), chromium);
  assert.equal(report.status, 'pass');
  assert.deepEqual(report.configurations.map(c => [c.width, c.height]), [[1440, 900], [1366, 768]]);
  for (const c of report.configurations) {
    assert.equal(c.rows.status, 'not-requested');
    assert.equal(c.singleScreen, 'not-requested');
    assert.equal(c.clippedTextCandidates.length, 1);
    const png = await fs.readFile(path.join(out, c.screenshot));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [c.width, c.height]);
  }
  assert.deepEqual(JSON.parse(await fs.readFile(path.join(out, 'report.json'))), JSON.parse(JSON.stringify(report)));
});

test('纵向滚动只在要求一屏时判错，水平溢出总是报告失败', async () => {
  const html = '<main style="height:1800px">长报表</main>';
  const c = await measure(html);
  assert.equal(c.status, 'pass');
  assert.equal(c.verticalOverflow, true);
  assert.equal((await measure(html, '--single-screen')).status, 'fail');
  const wide = await measure('<div style="width:2200px">超宽报表</div>');
  assert.equal(wide.horizontalOverflow, true);
  assert.equal(wide.status, 'fail');
});

test('按首屏可见行数核对，排除隐藏、透明、部分裁切和折叠线以下的行', async () => {
  const html = '<div style="height:30px;overflow:hidden"><p style="margin:0;height:20px">1</p><p style="margin:0;height:20px">2</p></div><p hidden>3</p><p style="opacity:0">4</p><p style="margin-top:900px">5</p>';
  const c = await measure(html, '--rows', 'p', '--expected-rows', '1');
  assert.equal(c.status, 'pass');
  assert.equal(c.rows.matched, 5);
  assert.equal(c.rows.visible, 1);
  assert.equal((await measure(html, '--rows', 'p', '--expected-rows', '5')).status, 'fail');
});

test('运行时异常会标记失败', async () => {
  const c = await measure('<script>throw new Error("异常示例")</script>');
  assert.equal(c.status, 'fail');
  assert.ok(c.errors.some(message => message.includes('异常示例')));
});
