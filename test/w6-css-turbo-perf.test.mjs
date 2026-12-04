import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(import.meta.dirname, '..');
const CSS_PATH = path.join(ROOT, 'style.css');
const { minifyCss, flattenNestedCss, splitCssIntoBuckets } = require(path.join(ROOT, 'src', 'compiler', 'css-pack.cjs'));
const cdp = require(path.join(ROOT, 'cdp.js'));

const rawBuf = fs.readFileSync(CSS_PATH);
const rawCss = rawBuf.toString('utf8');
const cssLines = rawCss.split('\n');
const flatCss = minifyCss(flattenNestedCss(minifyCss(rawCss)));

function extractRulesForSelector(cssText, token) {
  const matched = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < cssText.length; i++) {
    const ch = cssText[i];
    if (ch === '{') {
      depth++;
    } else if (ch === '}') {
      depth--;
      if (depth === 0) {
        const rule = cssText.slice(start, i + 1);
        const braceIdx = rule.indexOf('{');
        if (braceIdx > 0 && rule.slice(0, braceIdx).includes(token)) {
          matched.push({ selector: rule.slice(0, braceIdx), body: rule.slice(braceIdx + 1, -1), raw: rule });
        }
        start = i + 1;
      }
    }
  }
  return matched;
}

test('W7-1: Prism overlays keep frosted-glass backdrop-filter while disabling blur only in performance/motion=off with 0 scroll/stream flicker', () => {
  const restoredGlassTokens = [
    '.ag-cs-nav-outline-popover',
    '.ag-cs-ctx-menu',
  ];

  for (const token of restoredGlassTokens) {
    const rules = extractRulesForSelector(flatCss, token);
    assert.ok(rules.length > 0, `flattened CSS must style ${token}`);
    assert.ok(
      rules.some((r) => /backdrop-filter\s*:\s*blur\(16px\)/i.test(r.body)),
      `Prism overlay ${token} must retain frosted-glass backdrop-filter:blur(16px)`
    );
  }

  // Blur degradation is strictly scoped to performance / motion="off" (NEVER transient perf-busy / stream-active / scrolling / win-blur)
  const blurDegradeLine = cssLines.find(
    (l) =>
      l.includes(':is([data-ag-cs-perf-mode="performance"],[data-ag-cs-motion="off"])') &&
      l.includes('backdrop-filter:none!important')
  );
  assert.ok(blurDegradeLine, 'style.css must disable backdrop-filter in performance and motion="off" modes');
  for (const token of restoredGlassTokens) {
    assert.ok(
      blurDegradeLine.includes(token),
      `performance/motion="off" blur degradation rule must cover ${token}`
    );
  }

  // Zero transient scroll/stream/win-blur backdrop-filter:none flicker triggers anywhere in style.css
  const blurNoneLines = cssLines.filter((l) => /backdrop-filter\s*:\s*none/i.test(l));
  for (const line of blurNoneLines) {
    assert.equal(line.includes('data-ag-perf-busy'), false, `must not strip blur on perf-busy: ${line.slice(0, 160)}`);
    assert.equal(line.includes('data-ag-cs-stream-active'), false, `must not strip blur on stream-active: ${line.slice(0, 160)}`);
    assert.equal(line.includes('data-ag-scrolling'), false, `must not strip blur on scrolling: ${line.slice(0, 160)}`);
    assert.equal(line.includes('data-ag-cs-win-blur'), false, `must not strip blur on win-blur: ${line.slice(0, 160)}`);
  }
});

test('W7-2: streamlined style.css has zero low-FPS steps() and keeps host running animations unfrozen on win-blur', () => {
  const stepLines = cssLines.filter((l) => /steps\(/i.test(l));
  assert.equal(stepLines.length, 0, `streamlined style.css must use zero low-FPS steps(), found: ${stepLines.join(' | ')}`);

  assert.ok(rawCss.includes('animation:ag-cs-pulse 1.5s ease-in-out infinite'), 'home skeleton pulse must use smooth ease-in-out');
  assert.equal(
    /:is\([^)]*::(?:before|after)/.test(rawCss),
    false,
    'style.css must never put ::before or ::after inside :is(...)'
  );
});

test('W7-3: sticky-breaking whole-turn/pre contain-intrinsic-block-size and content-visibility:auto virtualization are removed', () => {
  assert.equal(
    rawCss.includes('contain-intrinsic-block-size'),
    false,
    'style.css must not apply sticky-breaking contain-intrinsic-block-size virtualization on turns/pre'
  );
  assert.equal(
    rawCss.includes('content-visibility:auto'),
    false,
    'streamlined style.css removes content-visibility:auto to prevent sticky clipping or scroll bounce'
  );
});

test('W6-4: style.css hygiene (0 BOM/CRLF/:has/non-ASCII, balanced braces) and tight darkChatActive + Ch1 budgets', () => {
  // Hygiene invariants
  assert.equal(rawBuf[0] === 0xef && rawBuf[1] === 0xbb && rawBuf[2] === 0xbf, false, 'style.css must have 0 UTF-8 BOM');
  assert.equal(/\r\n/.test(rawCss), false, 'style.css must use LF only (0 CRLF)');
  assert.equal(/:has\(/.test(rawCss), false, 'style.css must have 0 :has() selectors');
  assert.equal(/[^\x00-\x7f]/.test(rawCss), false, 'style.css must be 100% pure ASCII');

  // Balanced braces
  let balance = 0;
  for (let i = 0; i < rawCss.length; i++) {
    if (rawCss[i] === '{') balance++;
    else if (rawCss[i] === '}') balance--;
    assert.ok(balance >= 0, `unmatched closing brace at offset ${i}`);
  }
  assert.equal(balance, 0, 'style.css braces must be strictly balanced');

  // Flattened CSS has zero residual CSS Nesting &
  assert.equal(/(?:^|[\s,{])&/.test(flatCss), false, 'flattened CSS must contain 0 residual & selectors');

  // Size & line budgets
  const lineCount = rawCss.split(/\r?\n/).length;
  assert.ok(rawBuf.length <= 208800, `style.css raw size ${rawBuf.length} B exceeds 208,800 B target`);
  assert.ok(lineCount <= 860, `style.css line count ${lineCount} exceeds Law 2 limit 860`);

  const buckets = splitCssIntoBuckets(flatCss);
  const darkChatActive = Buffer.byteLength(buckets.core + buckets.viewSidebar + buckets.motionFull, 'utf8');
  assert.ok(darkChatActive < 184320, `darkChatActive ${darkChatActive} B exceeds 184,320 B hard redline`);
  assert.ok(darkChatActive <= 183800, `darkChatActive ${darkChatActive} B exceeds 183,800 B W6 target`);

  const ch1AutoBytes = Buffer.byteLength(cdp.buildInjectExpression({ ...cdp.DEFAULT_CONFIG, language: 'auto' }), 'utf8');
  assert.ok(ch1AutoBytes < 389500, `Ch1[auto] ${ch1AutoBytes} B exceeds 389,500 B W6 guard`);
  assert.ok(ch1AutoBytes <= 389200, `Ch1[auto] ${ch1AutoBytes} B exceeds 389,200 B W6 target`);
});
