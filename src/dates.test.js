import assert from 'node:assert/strict';
import { test } from 'node:test';
import { duration, formatPeriod } from './dates.js';

const dec2026 = new Date(2026, 11, 18);

test('duration counts both end months', () => {
  assert.equal(duration('2018-11', '2022-04'), '3 years 6 months');
  assert.equal(duration('2025-01', '2026-12'), '2 years');
  assert.equal(duration('2025-01', '2025-01'), '1 month');
  assert.equal(duration('2024-01', '2025-02'), '1 year 2 months');
});

test('present is measured to the current month', () => {
  assert.equal(duration('2022-05', null, dec2026), '4 years 8 months');
  assert.equal(duration('2022-05', null, new Date(2027, 4, 1)), '5 years 1 month');
});

test('formatPeriod', () => {
  assert.equal(formatPeriod('2022-05', null), 'May 2022 – Present');
  assert.equal(formatPeriod('2018-11', '2022-04'), 'November 2018 – April 2022');
});
