// In-memory storage for quizzes
export interface Question {
  question: string;
  answer: string;
  type: 'text' | 'multiple-choice';
  options?: string[];
}

export interface Quiz {
  id: string;
  creatorName: string;
  title: string;
  questions: Question[];
  reward: {
    type: 'phone' | 'photo' | 'answer';
    content: string;
  };
  attempts: Map<string, {
    score: number;
    answers: string[];
    timestamp: number;
  }>;
  createdAt: number;
}

// In-memory storage
const quizzes = new Map<string, Quiz>();

export function createQuiz(quiz: Omit<Quiz, 'id' | 'attempts' | 'createdAt'>): string {
  const id = Math.random().toString(36).substring(2, 9);
  quizzes.set(id, {
    ...quiz,
    id,
    attempts: new Map(),
    createdAt: Date.now(),
  });
  return id;
}

export function getQuiz(id: string): Quiz | undefined {
  return quizzes.get(id);
}

export function submitQuizAttempt(
  quizId: string,
  answers: string[],
  participantName: string
): { score: number; total: number; passed: boolean } {
  const quiz = quizzes.get(quizId);
  if (!quiz) {
    throw new Error('Quiz not found');
  }

  let score = 0;
  quiz.questions.forEach((q, index) => {
    if (q.answer.toLowerCase().trim() === answers[index]?.toLowerCase().trim()) {
      score++;
    }
  });

  const passed = score === quiz.questions.length;

  quiz.attempts.set(participantName, {
    score,
    answers,
    timestamp: Date.now(),
  });

  return {
    score,
    total: quiz.questions.length,
    passed,
  };
}

export function getAllQuizzes(): Quiz[] {
  return Array.from(quizzes.values());
}

