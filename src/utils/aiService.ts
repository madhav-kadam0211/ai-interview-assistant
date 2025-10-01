// Mock AI service - in a real app, you'd connect to an AI API
export const generateQuestions = (resumeText: string): string[] => {
  // In a real app, this would call an AI API to generate questions based on the resume
  // For now, we'll return mock questions for a full-stack role
  return [
    "What is React and why is it used?",
    "Explain the difference between var, let, and const in JavaScript.",
    "How does the virtual DOM work in React?",
    "Explain closures in JavaScript with an example.",
    "How would you optimize a React application for performance?",
    "Describe how you would implement authentication in a Node.js app."
  ];
};

export const evaluateAnswer = async (question: string, answer: string): Promise<number> => {
  // In a real app, this would call an AI API to evaluate the answer
  // For now, we'll return a mock score
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simple mock scoring based on answer length
      const score = Math.min(10, Math.floor(answer.length / 20));
      resolve(score);
    }, 1000);
  });
};

export const generateSummary = async (candidate: any): Promise<string> => {
  // In a real app, this would call an AI API to generate a summary
  // For now, we'll return a mock summary
  return new Promise((resolve) => {
    setTimeout(() => {
      const score = candidate.finalScore || 7;
      resolve(`Candidate scored ${score}/10. Shows ${score > 7 ? 'strong' : 'moderate'} knowledge in React and Node.js. ${score > 7 ? 'Good candidate for next round.' : 'Needs further evaluation.'}`);
    }, 1000);
  });
};