export type QuestionType = 'single' | 'multiple' | 'text' | 'boolean' | 'image';

export interface Question {
  id: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  type: QuestionType;
  question: string;
  options?: string[]; // Required for single, multiple, boolean, image
  correctAnswer: string | string[]; // Array for multiple select, string for others (case insensitive for text)
  image?: string; // Optional image URL for image-type questions
  explanation?: string;
}

export interface QuizSession {
  id: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  questions: Question[];
  currentQuestionIndex: number;
  answers: Record<string, string | string[]>; // questionId -> answer
  flaggedQuestions: string[]; // Set of flagged question IDs
  timeSpent: Record<string, number>; // questionId -> seconds spent
  timeLeft: number; // For timed quizzes
  startTime: number;
}

export interface CompletedQuiz {
  id: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  totalQuestions: number;
  correctAnswers: number;
  wrongAnswers: number;
  skippedAnswers: number;
  score: number; // XP or percentage
  accuracy: number; // %
  timeTaken: number; // total seconds
  date: string; // ISO string
}

export interface UserStats {
  quizzesPlayed: number;
  totalXp: number;
  level: number;
  coins: number;
  streak: number;
  lastPlayedDate: string | null;
  highestScore: number;
  averageAccuracy: number;
  favoriteCategory: string;
  unlockedThemes: string[];
}

export interface LeaderboardEntry {
  name: string;
  score: number;
  accuracy: number;
  time: number; // seconds
  date: string;
  rank?: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  requirementType: 'plays' | 'wins' | 'perfect' | 'speed' | 'streak';
  requirementValue: number;
  xpReward: number;
  coinsReward: number;
  unlocked: boolean;
  progress: number;
}

export interface ThemeConfig {
  id: string;
  name: string;
  primary: string;
  bg: string;
  card: string;
  text: string;
  border: string;
  cost: number;
}
