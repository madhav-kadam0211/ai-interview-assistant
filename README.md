# AI-Powered Interview Platform

An interactive React application that conducts AI-driven interviews based on candidate resumes. The app extracts candidate information, generates personalized interview questions, evaluates answers using AI, and provides a final summary and score.

---

## Features

- **Resume Upload & Parsing**
  Upload PDF or DOCX resumes. Extracts candidate name, email, and phone automatically.

- **AI-Generated Interview Questions**  
  Generates relevant interview questions dynamically based on the resume content.

- **Timed Chat Interface**  
  Candidates answer questions in a chat UI with timers for each question.

- **AI Answer Evaluation**  
  Answers are scored automatically using AI evaluation services.

- **Interview Summary & Scoring**  
  Provides a final score and summary of the candidate’s performance.

- **Resume or Restart Interview**  
  Supports resuming incomplete interviews or restarting from scratch.

- **Responsive and User-Friendly UI**  
  Built with React and Ant Design for a polished experience.

---

## Tech Stack

- **React** with **TypeScript** for building the UI  
- **Redux** for global state management  
- **Ant Design** for UI components and styling  
- **pdfjs-dist** and **mammoth** for client-side resume parsing  
- Custom AI services for question generation, answer evaluation, and summary  
- **React Hooks** for state and lifecycle management

---

## Project Structure

src/
├── components/          # React components (IntervieweeTab, ResumeUpload, ChatInterface, Timer, etc.)
├── store/               # Redux store, slices, and actions
├── utils/               # AI service utilities (question generation, evaluation, summary)
├── types/               # TypeScript types and interfaces
├── App.tsx              # Main app component
└── index.tsx            # React entry point

---

## Contact

Madhav Kadam – madhav28kadam@gmail.com
GitHub: https://github.com/madhav-kadam0211
