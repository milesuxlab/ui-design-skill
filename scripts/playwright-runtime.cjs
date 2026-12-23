// Prefer the caller's installed dependency (including NODE_PATH). Codex Desktop
// also ships a private Node runtime outside the skill's module search path.
const path = require('node:path');
const os = require('node:os');
const fs = require('node:fs');

function resolvePlaywright() {
  try { return require.resolve('playwright'); }
  catch (error) { if (error.code !== 'MODULE_NOT_FOUND') throw error; }

  const bundled = path.join(os.homedir(), '.cache', 'codex-runtimes',
    'codex-primary-runtime', 'dependencies', 'node', 'node_modules', 'playwright');
  if (fs.existsSync(path.join(bundled, 'package.json'))) return require.resolve(bundled);
  throw new Error('未找到 Playwright。请通过 NODE_PATH 指向已有的 node_modules，或改用浏览器手动检查。');
}
module.exports = require(resolvePlaywright());
