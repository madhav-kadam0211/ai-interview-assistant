export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  resumeText: string;
  answers: Answer[];
  finalScore?: number;
  summary?: string;
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface Answer {
  questionIndex: number;
  answer: string;
  score?: number;
  timeSpent: number;
}

export interface ChatMessage {
  sender: 'ai' | 'candidate';
  text: string;
  timestamp: number;
}

export interface Question {
  text: string;
  difficulty: 'easy' | 'medium' | 'hard';
  timeLimit: number;
}