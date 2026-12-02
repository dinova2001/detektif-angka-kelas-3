export type ScreenId =
  | 'H01'
  | 'H02'
  | 'H03'
  | 'H04'
  | 'H05'
  | 'H06'
  | 'H07'
  | 'H08'
  | 'H09'
  | 'H10'
  | 'H11'
  | 'H12'
  | 'H13'
  | 'H14'
  | 'H15'
  | 'H16';

export type AppViewId = ScreenId | 'CUSTOM';

export type MathOperation = '+' | '-' | '×' | '÷';

export interface ScreenMeta {
  id: ScreenId;
  shortTitle: string;
  fullTitle: string;
  sectionLabel: string;
  speechText: string;
}

export interface ReflectionData {
  feeling: 'senang' | 'biasa' | 'bingung' | '';
  easiestStep: string;
  confusingPart: string;
  operationReasoning: string;
  learnedToday: string;
  savedAt?: string;
}

export interface AppProgress {
  visitedScreens: ScreenId[];
  completedScreens: ScreenId[];
  quiz1Correct: boolean;
  quiz2Correct: boolean;
  quiz3Part1Correct: boolean;
  quiz3Part2Correct: boolean;
  missionsCompletedCount: number;
  reflectionSaved: boolean;
}
