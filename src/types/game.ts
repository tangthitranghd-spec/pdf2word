export type GameState = 'TITLE_MENU' | 'PLAYING' | 'SUMMARY';

export interface AnswerRecord {
  questionId: string;
  isCorrect: boolean;
  pointsEarned: number;
  studentAnswerText: string;
}
