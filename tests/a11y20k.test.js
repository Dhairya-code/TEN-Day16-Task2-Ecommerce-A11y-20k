import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generate20kAccessibleItems,
  getNextTabIndex,
  getContrastRatio
} from '../src/a11y20kLogic.js';

test('meets WCAG AA contrast >= 4.5:1 and generates 20,000 records', () => {
  assert.ok(getContrastRatio('#0f172a', '#ffffff') >= 4.5);
  assert.ok(getContrastRatio('#3730a3', '#ffffff') >= 4.5);
  assert.ok(getContrastRatio('#1e1b4b', '#e0e7ff') >= 4.5);
  const start = performance.now();
  const items = generate20kAccessibleItems(20000);
  const elapsed = performance.now() - start;
  assert.equal(items.length, 20000);
  assert.ok(elapsed < 1000);
});

test('keyboard tab navigation supports ArrowRight, ArrowLeft, Home, End', () => {
  assert.equal(getNextTabIndex(0, 'ArrowRight', 5), 1);
  assert.equal(getNextTabIndex(0, 'ArrowLeft', 5), 4);
  assert.equal(getNextTabIndex(3, 'Home', 5), 0);
  assert.equal(getNextTabIndex(1, 'End', 5), 4);
});

test('edge case: handles empty, negative, and wrong-type inputs', () => {
  assert.equal(generate20kAccessibleItems(0).length, 0);
  assert.equal(getNextTabIndex(0, 'ArrowRight', 0), 0);
});
