export enum AppView {
  DASHBOARD = 'DASHBOARD',
  TUTOR = 'TUTOR',
  PLANNER = 'PLANNER',
  TESTS = 'TESTS',
  NOTES = 'NOTES'
}

export enum Sender {
  USER = 'user',
  AI = 'model'
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
  attachment?: string; // Base64 image
}

export interface StudyTask {
  subject: string;
  topic: string;
  durationMinutes: number;
  priority: 'High' | 'Medium' | 'Low';
  completed: boolean;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface UserStats {
  streakDays: number;
  studyHoursToday: number;
  questionsSolved: number;
  accuracy: number;
}
