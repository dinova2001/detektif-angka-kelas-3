import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeCustomStoryResult,
  CUSTOM_THEMES,
  DEFAULT_CUSTOM_CONFIG,
  moveCustomStage,
  sanitizeCustomImageUrl,
  sanitizeFreeNumber,
} from './customAnimationLogic';

test('custom addition computes exact total and Indonesian story', () => {
  const res = computeCustomStoryResult({
    ...DEFAULT_CUSTOM_CONFIG,
    operation: '+',
    num1: 27,
    num2: 15,
    unitName: 'roti',
    actorName: 'Budi',
  });
  assert.equal(res.valid, true);
  assert.equal(res.result, 42);
  assert.equal(res.equationText, '27 + 15 = 42');
  assert.match(res.generatedStory, /Budi memiliki 27 roti/);
});

test('custom subtraction validates n1 >= n2 and computes remainder cleanly', () => {
  const invalid = computeCustomStoryResult({
    ...DEFAULT_CUSTOM_CONFIG,
    operation: '-',
    num1: 5,
    num2: 12,
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.warning);

  const valid = computeCustomStoryResult({
    ...DEFAULT_CUSTOM_CONFIG,
    operation: '-',
    num1: 30,
    num2: 14,
  });
  assert.equal(valid.valid, true);
  assert.equal(valid.result, 16);
});

test('custom multiplication and division handle exact and remainder cases', () => {
  const mul = computeCustomStoryResult({
    ...DEFAULT_CUSTOM_CONFIG,
    operation: '×',
    num1: 6,
    num2: 7,
    unitName: 'krayon',
  });
  assert.equal(mul.valid, true);
  assert.equal(mul.result, 42);

  const divExact = computeCustomStoryResult({
    ...DEFAULT_CUSTOM_CONFIG,
    operation: '÷',
    num1: 28,
    num2: 4,
    unitName: 'jeruk',
  });
  assert.equal(divExact.valid, true);
  assert.equal(divExact.result, 7);
  assert.equal(divExact.remainder, 0);

  const divRem = computeCustomStoryResult({
    ...DEFAULT_CUSTOM_CONFIG,
    operation: '÷',
    num1: 19,
    num2: 4,
    unitName: 'permen',
  });
  assert.equal(divRem.valid, true);
  assert.equal(divRem.result, 4);
  assert.equal(divRem.remainder, 3);
  assert.match(divRem.equationText, /sisa 3/);
});

test('hideResult masks equation answer for classroom challenge mode', () => {
  const hidden = computeCustomStoryResult({
    ...DEFAULT_CUSTOM_CONFIG,
    operation: '+',
    num1: 19,
    num2: 23,
    hideResult: true,
  });
  assert.equal(hidden.equationText, '19 + 23 = ?');
});

test('sanitizeFreeNumber and moveCustomStage work cleanly', () => {
  assert.equal(sanitizeFreeNumber(1500, 1, 999), 999);
  assert.equal(sanitizeFreeNumber(-4, 0, 999), 0);

  const moved = moveCustomStage(['awal', 'kejadian', 'hasil'], 0, 2);
  assert.deepEqual(moved, ['kejadian', 'hasil', 'awal']);
});

test('sanitizeCustomImageUrl validates image data URLs and rejects unsafe schemes', () => {
  assert.equal(
    sanitizeCustomImageUrl('data:image/png;base64,iVBORw0KGgo='),
    'data:image/png;base64,iVBORw0KGgo='
  );
  assert.equal(
    sanitizeCustomImageUrl('/src/assets/images/detective_badge_1796192380980.jpg'),
    '/src/assets/images/detective_badge_1796192380980.jpg'
  );
  assert.equal(sanitizeCustomImageUrl('javascript:alert(1)'), undefined);
  assert.equal(sanitizeCustomImageUrl('data:text/html;base64,PHNjcmlwdD4='), undefined);
  assert.equal(CUSTOM_THEMES.apel.defaultUnit, 'apel');
  assert.equal(CUSTOM_THEMES.balon.defaultUnit, 'balon');
});
