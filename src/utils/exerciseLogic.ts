export function normalizeAnswer(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/\s+/g, ' ');
}

export function normalizeSentence(value: string): string {
  return normalizeAnswer(value)
    .replace(/\s+([?.!,])/g, '$1');
}

export function isBlankMatch(userValue: string, acceptedAnswers: string[]): boolean {
  const normalizedUser = normalizeAnswer(userValue);
  if (!normalizedUser) return false;
  return acceptedAnswers.some((ans) => normalizeAnswer(ans) === normalizedUser);
}

export function isSentenceMatch(userValue: string, acceptedSentences: string[]): boolean {
  const normalizedUser = normalizeSentence(userValue);
  if (!normalizedUser) return false;
  return acceptedSentences.some((ans) => normalizeSentence(ans) === normalizedUser);
}

export function clampSlideIndex(index: number, totalSlides: number): number {
  if (totalSlides <= 0) return 0;
  if (index < 0) return 0;
  if (index >= totalSlides) return totalSlides - 1;
  return index;
}

export function checkFrequencyOrder(
  userSlots: Array<string | null>,
  expectedOrder: readonly string[] = ['Always', 'Usually', 'Often', 'Sometimes', 'Never']
): boolean[] {
  return expectedOrder.map((expected, idx) => {
    const slot = userSlots[idx];
    if (!slot) return false;
    return normalizeAnswer(slot) === normalizeAnswer(expected);
  });
}

export function computeTallyPercentage(count: number, totalStudents: number): number {
  if (totalStudents <= 0 || count <= 0) return 0;
  return Math.min(100, Math.round((count / totalStudents) * 100));
}

export function countCorrectAnswers(results: boolean[]): number {
  return results.filter(Boolean).length;
}
