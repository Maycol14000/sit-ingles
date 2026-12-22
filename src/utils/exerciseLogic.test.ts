import test from 'node:test';
import assert from 'node:assert/strict';
import {
  checkFrequencyOrder,
  clampSlideIndex,
  computeTallyPercentage,
  countCorrectAnswers,
  isBlankMatch,
  isSentenceMatch,
  normalizeAnswer,
} from './exerciseLogic';

test('normalizeAnswer trims, lowercases, and collapses whitespace', () => {
  assert.equal(normalizeAnswer('  Wake   Up  '), 'wake up');
  assert.equal(normalizeAnswer('doesn’t have'), "doesn't have");
});

test('isBlankMatch validates accepted answers flexibly', () => {
  assert.equal(isBlankMatch('6:00 am', ['6:00 am', '6:00 a.m.', '6 am']), true);
  assert.equal(isBlankMatch('  DOESN’T PLAY ', ["doesn't play", 'does not play']), true);
  assert.equal(isBlankMatch('', ['play']), false);
  assert.equal(isBlankMatch('watches', ['watch']), false);
});

test('isSentenceMatch ignores extra spaces before punctuation', () => {
  assert.equal(
    isSentenceMatch('What time do you usually wake up ?', ['What time do you usually wake up?']),
    true
  );
  assert.equal(
    isSentenceMatch('Mia often plays football on Sundays.', ['Mia often plays football on Sundays.']),
    true
  );
});

test('checkFrequencyOrder verifies 100% to 0% adverb sequence', () => {
  const exact = checkFrequencyOrder(['Always', 'Usually', 'Often', 'Sometimes', 'Never']);
  assert.deepEqual(exact, [true, true, true, true, true]);

  const partial = checkFrequencyOrder(['Always', null, 'Often', 'Never', 'Sometimes']);
  assert.deepEqual(partial, [true, false, true, false, false]);
  assert.equal(countCorrectAnswers(partial), 2);
});

test('computeTallyPercentage handles zero and positive student counts', () => {
  assert.equal(computeTallyPercentage(0, 30), 0);
  assert.equal(computeTallyPercentage(15, 30), 50);
  assert.equal(computeTallyPercentage(35, 30), 100);
  assert.equal(computeTallyPercentage(5, 0), 0);
});

test('clampSlideIndex stays within 0 to totalSlides - 1', () => {
  assert.equal(clampSlideIndex(-3, 17), 0);
  assert.equal(clampSlideIndex(5, 17), 5);
  assert.equal(clampSlideIndex(22, 17), 16);
});
