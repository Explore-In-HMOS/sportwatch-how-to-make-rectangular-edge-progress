// Run: node tests/rectangular-edge-progress.test.mjs
import assert from 'node:assert';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../entry/src/main/js/MainAbility/common/rectangular-edge-progress.js', import.meta.url), 'utf8');
const { getEdgeProgressValues } = await import('data:text/javascript,' + encodeURIComponent(source));

const empty = getEdgeProgressValues(0);
const full = getEdgeProgressValues(100);
assert.deepEqual(empty, {
  topRightEdgeFilledWidth: 0, topRightCornerPercent: 0, rightEdgeFilledHeight: 0, bottomRightCornerPercent: 0,
  bottomEdgeEmptyWidth: 214, bottomLeftCornerPercent: 0, leftEdgeEmptyHeight: 286, topLeftCornerPercent: 0,
  topLeftEdgeFilledWidth: 0
});
assert.deepEqual(full, {
  topRightEdgeFilledWidth: 107, topRightCornerPercent: 100, rightEdgeFilledHeight: 286, bottomRightCornerPercent: 100,
  bottomEdgeEmptyWidth: 0, bottomLeftCornerPercent: 100, leftEdgeEmptyHeight: 0, topLeftCornerPercent: 100,
  topLeftEdgeFilledWidth: 107
});

const names = Object.keys(empty);
let before = empty;
for (let percent = 1; percent <= 100; percent++) {
  const now = getEdgeProgressValues(percent);
  // parts fill in order, never go back, and one step touches few of them
  names.forEach(name => {
    if (/Empty/.test(name)) assert(now[name] <= before[name]);
    else assert(now[name] >= before[name]);
  });
  const open = names.findIndex(name => now[name] !== full[name]);
  if (open >= 0) names.slice(open + 1).forEach(name => assert.equal(now[name], empty[name]));
  assert(names.filter(name => now[name] !== before[name]).length <= 3);
  before = now;
}
console.log('rectangular-edge-progress tests | steps: 100 | result: ok');
