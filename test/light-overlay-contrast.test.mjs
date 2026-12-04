import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const cdp = require('../cdp.js');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('light-theme overlays avoid specificity inversion and dark fallback leaks across palettes', () => {
  const css = fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8');
  const lightBlockIdx = css.indexOf('html[data-ag-cs-style][data-ag-cs-theme="light"]');
  assert.ok(lightBlockIdx > 0, 'style.css must contain light-theme override block');

  const baseSection = css.slice(0, lightBlockIdx);
  const lightSection = css.slice(lightBlockIdx);

  // 1. Native overlays (.agy-overlay, permissions-menu, side-question-panel, [role="menu"]) stay untouched in streamlined style.css
  assert.equal(css.includes('.agy-overlay'), false, 'Streamlined style.css must leave native .agy-overlay untouched');
  assert.equal(css.includes('[data-testid="conversation-navigator-group-card"]'), false, 'inner conversation-navigator-group-card must not be forced dark');

  // 2. palette="host" light block must define light fallbacks for --ag-cs-panel-bg (#FFFFFF) and --ag-cs-popover-bg (#FCFDFF)
  const hostLightVarsLine = baseSection
    .split(/\r?\n/)
    .find((l) => l.includes('&[data-ag-cs-palette="host"]{color-scheme:dark;'));
  assert.ok(hostLightVarsLine, 'palette="host" light variable override line must exist');
  assert.match(
    hostLightVarsLine,
    /--ag-cs-panel-bg:color-mix\(in srgb,var\(--vscode-editorWidget-background,var\(--card,#(?:FFF|FFFFFF)\)\) 96%,transparent\);?/,
    'palette="host" light block must declare light --ag-cs-panel-bg fallback (#FFF/#FFFFFF)'
  );
  assert.match(
    hostLightVarsLine,
    /--ag-cs-popover-bg:color-mix\(in srgb,var\(--vscode-editorWidget-background,var\(--card,#FCFDFF\)\) 94%,transparent\);?/,
    'palette="host" light block must declare light --ag-cs-popover-bg fallback (#FCFDFF)'
  );

  // 2c. #193 [P0-1]: nav outline popover ::before bridge must only span 24..32px (left:-6px; width:8px) without occluding 4..24px trigger
  const outlineBridgeLine = baseSection
    .split(/\r?\n/)
    .find((l) => l.includes('.ag-cs-nav-outline-popover::before{'));
  assert.ok(outlineBridgeLine, 'style.css must define .ag-cs-nav-outline-popover::before bridge');
  assert.ok(
    outlineBridgeLine.includes('left:-6px;top:0;bottom:0;width:8px'),
    'outline popover ::before bridge must be left:-6px;width:8px to avoid occluding trigger click zone'
  );

  // 3. Light theme overrides for Prism surfaces (.ag-cs-home-panel, #ag-cs-settings-sec) remain intact
  assert.ok(lightSection.includes('.ag-cs-home-panel{'), 'light section must style .ag-cs-home-panel');
  assert.ok(lightSection.includes('#ag-cs-settings-sec{'), 'light section must style #ag-cs-settings-sec');

  // 6. CSS hygiene & Channel 1 budget check
  assert.equal(/:has\(/.test(css), false, 'style.css must have 0 :has() selectors');
  assert.equal(/[^\x00-\x7F]/.test(css), false, 'style.css must remain pure ASCII');
  const expr = cdp.buildInjectExpression({});
  assert.ok(Buffer.byteLength(expr, 'utf8') < 685000, `Channel 1 payload must stay < 685,000 B (got ${Buffer.byteLength(expr, 'utf8')})`);
});
