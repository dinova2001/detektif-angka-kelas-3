import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCREEN_ORDER,
  getNextScreen,
  getPrevScreen,
  validatePemantikSelection,
  validateStoryNoteSlot,
  evaluateClueSorting,
  H07_CASES,
  evaluateOperationChoice,
  validateMissionSubmission,
  H09_MISSIONS,
  isStrategyOrderCorrect,
  moveStrategyCard,
  STRATEGY_CORRECT_ORDER,
  gradeQuiz1,
  gradeQuiz2,
  gradeQuiz3Part,
  calculateDetectiveSummary,
} from './detectiveLogic';

test('navigation covers all 16 screens H01 to H16', () => {
  assert.equal(SCREEN_ORDER.length, 16);
  assert.equal(SCREEN_ORDER[0], 'H01');
  assert.equal(SCREEN_ORDER[15], 'H16');
  assert.equal(getPrevScreen('H01'), null);
  assert.equal(getNextScreen('H01'), 'H02');
  assert.equal(getNextScreen('H16'), null);
});

test('H05 pemantik validates exact clue tokens and warns on distractors', () => {
  const partial = validatePemantikSelection(['24']);
  assert.equal(partial.isComplete, false);
  assert.equal(partial.hasDistractor, false);

  const distractor = validatePemantikSelection(['24', 'petugas']);
  assert.equal(distractor.isComplete, false);
  assert.equal(distractor.hasDistractor, true);

  const complete = validatePemantikSelection(['24', '13', 'pertanyaan']);
  assert.equal(complete.isComplete, true);
  assert.equal(complete.message, 'Bagus! Kamu menemukan petunjuk berupa jumlah awal dan jumlah tambahan.');
});

test('H06 story note validates known vs question slots', () => {
  assert.equal(validateStoryNoteSlot('35_stiker', 'diketahui').valid, true);
  assert.equal(validateStoryNoteSlot('berapa_sisa', 'ditanya').valid, true);
  assert.equal(validateStoryNoteSlot('rani', 'diketahui').valid, false);
  assert.equal(validateStoryNoteSlot('35_stiker', 'ditanya').valid, false);
});

test('H07 clue sorting distinguishes essential info from distractors', () => {
  const caseA = H07_CASES[0];
  const perfect: Record<string, 'penting' | 'pengecoh'> = {
    selasa: 'pengecoh',
    '18_susu': 'penting',
    stroberi: 'pengecoh',
    datang_12: 'penting',
    berapa_sekarang: 'penting',
  };
  const res = evaluateClueSorting(caseA, perfect);
  assert.equal(res.allCorrect, true);
  assert.equal(res.correctCount, 5);
});

test('H08 operation matching verifies all four operations', () => {
  assert.equal(evaluateOperationChoice('op_plus', '+').correct, true);
  assert.equal(evaluateOperationChoice('op_minus', '-').correct, true);
  assert.equal(evaluateOperationChoice('op_times', '×').correct, true);
  assert.equal(evaluateOperationChoice('op_divide', '÷').correct, true);
  assert.equal(evaluateOperationChoice('op_divide', '×').correct, false);
});

test('H09 missions A-D validate step-by-step solving accurately', () => {
  for (const mission of H09_MISSIONS) {
    const validResult = validateMissionSubmission(mission, {
      diketahui: mission.correctDiketahui,
      ditanya: mission.correctDitanya,
      operation: mission.correctOp,
      calcNum1: String(mission.num1),
      calcNum2: String(mission.num2),
      answer: String(mission.correctAnswer),
      reason: mission.correctReason,
    });
    assert.equal(validResult.isValid, true);

    const wrongResult = validateMissionSubmission(mission, {
      diketahui: mission.correctDiketahui,
      ditanya: mission.correctDitanya,
      operation: mission.correctOp,
      calcNum1: String(mission.num1),
      calcNum2: String(mission.num2),
      answer: '999',
      reason: mission.correctReason,
    });
    assert.equal(wrongResult.isValid, false);
    assert.ok(wrongResult.stepErrors.answer);
  }
});

test('H10 strategy card ordering and swapping works', () => {
  const correctIds = STRATEGY_CORRECT_ORDER.map((s) => s.id);
  assert.equal(isStrategyOrderCorrect(correctIds), true);
  const swapped = moveStrategyCard(correctIds, 0, 1);
  assert.equal(isStrategyOrderCorrect(swapped), false);
  const restored = moveStrategyCard(swapped, 1, 0);
  assert.equal(isStrategyOrderCorrect(restored), true);
});

test('H11-H13 quiz grading works and provides visual hints when wrong', () => {
  assert.equal(gradeQuiz1('C').correct, true);
  assert.equal(gradeQuiz1('B').correct, false);
  assert.equal(gradeQuiz2('benar').correct, true);
  assert.equal(gradeQuiz2('salah').correct, false);

  assert.equal(gradeQuiz3Part(1, '15').correct, true);
  assert.equal(gradeQuiz3Part(1, '12').showVisualHint, true);
  assert.equal(gradeQuiz3Part(2, '4').correct, true);
  assert.equal(gradeQuiz3Part(2, '6').showVisualHint, true);
});

test('H16 summary computes stars and detective rank', () => {
  const full = calculateDetectiveSummary({
    visitedScreens: SCREEN_ORDER,
    completedScreens: ['H05', 'H06', 'H07', 'H08', 'H09', 'H10'],
    quiz1Correct: true,
    quiz2Correct: true,
    quiz3Part1Correct: true,
    quiz3Part2Correct: true,
    missionsCompletedCount: 4,
    reflectionSaved: true,
  });
  assert.equal(full.stars, 5);
  assert.equal(full.quizScore, 4);
  assert.equal(full.rankTitle, 'Detektif Utama Matematika');
});
