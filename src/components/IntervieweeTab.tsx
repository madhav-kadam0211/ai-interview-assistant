import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store';
import {
  addCandidate,
  setInterviewStatus,
  setCurrentQuestionIndex,
  setTimer,
  addChatMessage,
  saveAnswer,
  setFinalScoreAndSummary,
  updateCandidateInfo,
  resetInterview
} from '../store/CandidateSlice';
import ResumeUpload from './ResumeUpload';
import ChatInterface from './ChatInterface';
import Timer from './Timer';
import WelcomeBackModal from './WelcomeBackModal';
import { Candidate } from '../types';
import { generateQuestions, evaluateAnswer, generateSummary } from '../utils/aiService';

const IntervieweeTab: React.FC = () => {
  const dispatch = useDispatch();
  const {
    candidates,
    currentCandidateId,
    interviewStatus,
    currentQuestionIndex,
    timer,
    chatMessages
  } = useSelector((state: RootState) => state.candidate);

  const [questions, setQuestions] = useState<string[]>([]);
  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [fieldInputs, setFieldInputs] = useState({ name: '', email: '', phone: '' });
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);

  const currentCandidate = currentCandidateId ? candidates[currentCandidateId] : null;

  useEffect(() => {
    // Check for incomplete interview on component mount
    const incompleteCandidate = Object.values(candidates).find(c => c.status === 'in_progress');
    if (incompleteCandidate && interviewStatus === 'not_started') {
      setShowWelcomeModal(true);
      setFieldInputs({
        name: incompleteCandidate.name,
        email: incompleteCandidate.email,
        phone: incompleteCandidate.phone
      });
    }
  }, [candidates, interviewStatus]);

  const handleResumeProcessed = (candidate: Candidate) => {
    dispatch(addCandidate(candidate));

    // Check for missing fields
    const missing = [];
    if (!candidate.name) missing.push('name');
    if (!candidate.email) missing.push('email');
    if (!candidate.phone) missing.push('phone');

    if (missing.length > 0) {
      setMissingFields(missing);
      setFieldInputs({
        name: candidate.name,
        email: candidate.email,
        phone: candidate.phone
      });
    } else {
      startInterview(candidate);
    }
  };

  const startInterview = async (candidate: Candidate) => {
    // Generate questions based on resume
    const generatedQuestions = generateQuestions(candidate.resumeText);
    setQuestions(generatedQuestions);

    dispatch(setInterviewStatus('in_progress'));
    dispatch(setCurrentQuestionIndex(0));
    dispatch(setTimer(getTimeLimit(0)));

    // Add first question to chat
    dispatch(addChatMessage({
      sender: 'ai',
      text: generatedQuestions[0],
      timestamp: Date.now()
    }));
  };

  const getTimeLimit = (index: number): number => {
    if (index < 2) return 30; // Easy questions
    if (index < 4) return 60; // Medium questions
    return 120; // Hard questions
  };

  const handleSendMessage = async (message: string) => {
    if (!currentCandidateId || !questions[currentQuestionIndex]) return;

    // Add candidate's answer to chat
    dispatch(addChatMessage({
      sender: 'candidate',
      text: message,
      timestamp: Date.now()
    }));

    // Evaluate answer
    const score = await evaluateAnswer(questions[currentQuestionIndex], message);
    const timeSpent = getTimeLimit(currentQuestionIndex) - timer;

    dispatch(saveAnswer({
      candidateId: currentCandidateId,
      questionIndex: currentQuestionIndex,
      answer: message,
      score,
      timeSpent
    }));

    // Move to next question or finish
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      dispatch(setCurrentQuestionIndex(nextIndex));
      dispatch(setTimer(getTimeLimit(nextIndex)));

      // Add next question to chat
      dispatch(addChatMessage({
        sender: 'ai',
        text: questions[nextIndex],
        timestamp: Date.now()
      }));
    } else {
      finishInterview();
    }
  };

  const handleTimeUp = async () => {
    if (!currentCandidateId || !questions[currentQuestionIndex]) return;

    // Auto-submit empty answer when time is up
    dispatch(addChatMessage({
      sender: 'candidate',
      text: "[Time's up - answer submitted automatically]",
      timestamp: Date.now()
    }));

    const score = await evaluateAnswer(questions[currentQuestionIndex], "");
    const timeSpent = getTimeLimit(currentQuestionIndex);

    dispatch(saveAnswer({
      candidateId: currentCandidateId,
      questionIndex: currentQuestionIndex,
      answer: "",
      score,
      timeSpent
    }));

    // Move to next question or finish
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      dispatch(setCurrentQuestionIndex(nextIndex));
      dispatch(setTimer(getTimeLimit(nextIndex)));

      // Add next question to chat
      dispatch(addChatMessage({
        sender: 'ai',
        text: questions[nextIndex],
        timestamp: Date.now()
      }));
    } else {
      finishInterview();
    }
  };

  const finishInterview = async () => {
    if (!currentCandidateId) return;

    // Calculate final score
    const candidate = candidates[currentCandidateId];
    const totalScore = candidate.answers.reduce((sum, answer) => sum + (answer.score || 0), 0);
    const finalScore = Math.round((totalScore / candidate.answers.length) * 10) / 10;

    // Generate summary
    const summary = await generateSummary(candidate);

    dispatch(setFinalScoreAndSummary({
      candidateId: currentCandidateId,
      finalScore,
      summary
    }));

    dispatch(setInterviewStatus('completed'));
  };

  const handleFieldSubmit = () => {
    if (!currentCandidateId) return;

    // Update candidate info with provided fields
    dispatch(updateCandidateInfo({
      id: currentCandidateId,
      name: fieldInputs.name,
      email: fieldInputs.email,
      phone: fieldInputs.phone
    }));

    setMissingFields([]);
    startInterview(candidates[currentCandidateId]);
  };

  const handleResumeInterview = () => {
    setShowWelcomeModal(false);
    if (currentCandidateId) {
      const candidate = candidates[currentCandidateId];
      const generatedQuestions = generateQuestions(candidate.resumeText);
      setQuestions(generatedQuestions);
    }
  };

  const handleRestartInterview = () => {
    setShowWelcomeModal(false);
    dispatch(resetInterview());
  };

  if (missingFields.length > 0) {
    return (
      <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto' }}>
        <h2>Please provide missing information</h2>
        <div style={{ marginBottom: '15px' }}>
          {missingFields.includes('name') && (
            <div>
              <label>Name:</label>
              <input
                type="text"
                value={fieldInputs.name}
                onChange={(e) => setFieldInputs({ ...fieldInputs, name: e.target.value })}
                style={{ width: '100%', padding: '8px', margin: '5px 0' }}
              />
            </div>
          )}
          {missingFields.includes('email') && (
            <div>
              <label>Email:</label>
              <input
                type="email"
                value={fieldInputs.email}
                onChange={(e) => setFieldInputs({ ...fieldInputs, email: e.target.value })}
                style={{ width: '100%', padding: '8px', margin: '5px 0' }}
              />
            </div>
          )}
          {missingFields.includes('phone') && (
            <div>
              <label>Phone:</label>
              <input
                type="tel"
                value={fieldInputs.phone}
                onChange={(e) => setFieldInputs({ ...fieldInputs, phone: e.target.value })}
                style={{ width: '100%', padding: '8px', margin: '5px 0' }}
              />
            </div>
          )}
        </div>
        <button
          onClick={handleFieldSubmit}
          style={{
            padding: '10px 20px',
            backgroundColor: '#1890ff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Start Interview
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', paddingBottom: '80px', position: 'relative' }}>
      <WelcomeBackModal
        visible={showWelcomeModal}
        candidateName={currentCandidate?.name || ''}
        onResume={handleResumeInterview}
        onRestart={handleRestartInterview}
      />

      {interviewStatus === 'not_started' && (
        <ResumeUpload onResumeProcessed={handleResumeProcessed} />
      )}

      {(interviewStatus === 'in_progress' || interviewStatus === 'completed') && currentCandidate && (
        <>
          <h2>Interview with {currentCandidate.name}</h2>
          <p>Email: {currentCandidate.email} | Phone: {currentCandidate.phone}</p>

          {interviewStatus === 'in_progress' && (
            <Timer
              initialTime={getTimeLimit(currentQuestionIndex)}
              onTimeUp={handleTimeUp}
              isActive={true}
            />
          )}

          <ChatInterface
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            currentQuestion={questions[currentQuestionIndex] || ''}
            timer={timer}
            onTimeUp={handleTimeUp}
            isActive={interviewStatus === 'in_progress'}
          />

          {interviewStatus === 'completed' && (
            <div style={{ marginTop: '20px', padding: '15px', backgroundColor: '#f6ffed', border: '1px solid #b7eb8f' }}>
              <h3>Interview Completed!</h3>
              <p><strong>Final Score:</strong> {currentCandidate.finalScore}/10</p>
              <p><strong>Summary:</strong> {currentCandidate.summary}</p>
            </div>
          )}
        </>
      )}

      {/* Fixed Reset Interview button at bottom */}
      {interviewStatus === 'completed' && (
        <div
          style={{
            position: 'fixed',
            bottom: '20px',
            left: 0,
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
            pointerEvents: 'auto',
            zIndex: 1000,
          }}
        >
          <button
            onClick={handleRestartInterview}
            style={{
              padding: '12px 24px',
              backgroundColor: '#ff4d4f',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            }}
          >
            Reset Interview
          </button>
        </div>
      )}
    </div>
  );
};

export default IntervieweeTab;
