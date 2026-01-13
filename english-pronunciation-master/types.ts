
export interface Question {
  id: number;
  options: string[];
  answer: number; // Index 0-3 for A-D
  questionText?: string;
}

export interface ExerciseData {
  title: string;
  questions: Question[];
}

export enum AppTab {
  THEORY = 'theory',
  EXERCISE_1_1 = 'ex11',
  EXERCISE_1_2 = 'ex12',
  EXERCISE_1_3 = 'ex13'
}
