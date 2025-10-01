import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Candidate, ChatMessage } from '../types';

interface CandidateState {
  candidates: { [id: string]: Candidate };
  currentCandidateId: string | null;
  interviewStatus: 'not_started' | 'in_progress' | 'completed';
  currentQuestionIndex: number;
  timer: number;
  chatMessages: ChatMessage[];
}

const initialState: CandidateState = {
  candidates: {},
  currentCandidateId: null,
  interviewStatus: 'not_started',
  currentQuestionIndex: 0,
  timer: 0,
  chatMessages: [],
};

const candidateSlice = createSlice({
  name: 'candidate',
  initialState,
  reducers: {
    addCandidate: (state, action: PayloadAction<Candidate>) => {
      const candidate = action.payload;
      state.candidates[candidate.id] = candidate;
      state.currentCandidateId = candidate.id;
    },
    updateCandidateInfo: (state, action: PayloadAction<{ id: string; name: string; email: string; phone: string }>) => {
      const { id, name, email, phone } = action.payload;
      if (state.candidates[id]) {
        state.candidates[id].name = name;
        state.candidates[id].email = email;
        state.candidates[id].phone = phone;
      }
    },
    addChatMessage: (state, action: PayloadAction<ChatMessage>) => {
      state.chatMessages.push(action.payload);
    },
    setInterviewStatus: (state, action: PayloadAction<'not_started' | 'in_progress' | 'completed'>) => {
      state.interviewStatus = action.payload;
    },
    setCurrentQuestionIndex: (state, action: PayloadAction<number>) => {
      state.currentQuestionIndex = action.payload;
    },
    setTimer: (state, action: PayloadAction<number>) => {
      state.timer = action.payload;
    },
    saveAnswer: (state, action: PayloadAction<{ candidateId: string; questionIndex: number; answer: string; score: number; timeSpent: number }>) => {
      const { candidateId, questionIndex, answer, score, timeSpent } = action.payload;
      const candidate = state.candidates[candidateId];
      if (!candidate.answers) candidate.answers = [];
      candidate.answers[questionIndex] = { questionIndex, answer, score, timeSpent };
    },
    setFinalScoreAndSummary: (state, action: PayloadAction<{ candidateId: string; finalScore: number; summary: string }>) => {
      const { candidateId, finalScore, summary } = action.payload;
      const candidate = state.candidates[candidateId];
      candidate.finalScore = finalScore;
      candidate.summary = summary;
      candidate.status = 'completed';
    },
    resetInterview: (state) => {
      state.interviewStatus = 'not_started';
      state.currentQuestionIndex = 0;
      state.timer = 0;
      state.chatMessages = [];
    },
  },
});

export const {
  addCandidate,
  updateCandidateInfo,
  addChatMessage,
  setInterviewStatus,
  setCurrentQuestionIndex,
  setTimer,
  saveAnswer,
  setFinalScoreAndSummary,
  resetInterview,
} = candidateSlice.actions;

export default candidateSlice.reducer;