'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

const defaultQuestions: Question[] = [
  {
    question: "What's my favorite color?",
    options: ["Red", "Blue", "Pink"],
    correctAnswer: 0
  },
  {
    question: "What's my favorite food?",
    options: ["Pizza", "Sushi", "Pasta"],
    correctAnswer: 1
  },
  {
    question: "What's my dream vacation?",
    options: ["Beach", "Mountains", "City Tour"],
    correctAnswer: 0
  },
  {
    question: "What do I love most about you?",
    options: ["Your smile", "Your humor", "Your kindness"],
    correctAnswer: 0
  },
  {
    question: "What's our perfect date?",
    options: ["Movie night", "Dinner & dancing", "Picnic"],
    correctAnswer: 1
  }
];

export default function CreateQuiz() {
  const router = useRouter();
  const [creatorName, setCreatorName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [questions, setQuestions] = useState<Question[]>(defaultQuestions);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const updated = [...questions];
    updated[index] = { ...updated[index], [field]: value };
    setQuestions(updated);
  };

  const updateOption = (qIndex: number, optIndex: number, value: string) => {
    const updated = [...questions];
    updated[qIndex].options[optIndex] = value;
    setQuestions(updated);
  };

  const handleSubmit = () => {
    if (!creatorName || !phoneNumber) {
      alert('Please fill in your name and phone number! 🥺');
      return;
    }

    setIsSubmitting(true);

    // Generate unique ID
    const quizId = Math.random().toString(36).substring(2, 9);
    
    // Save to localStorage
    const quiz = {
      id: quizId,
      creatorName,
      phoneNumber,
      questions,
      createdAt: Date.now()
    };
    
    localStorage.setItem(`quiz_${quizId}`, JSON.stringify(quiz));
    
    const link = `${window.location.origin}/quiz/${quizId}`;
    setGeneratedLink(link);
    setIsSubmitting(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    alert('Link copied! Send it to your crush! 💕');
  };

  if (generatedLink) {
    return (
      <div className="min-h-screen gradient-bg p-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
            <div className="text-8xl mb-6 animate-bounce">🎉</div>
            <h2 className="text-3xl font-bold text-pink-600 mb-4">
              Quiz Created! 
            </h2>
            <p className="text-gray-600 mb-8">
              Share this link with your special someone! 💕
            </p>

            <div className="bg-pink-50 border-2 border-pink-200 rounded-2xl p-6 mb-6">
              <p className="text-sm text-gray-600 mb-2">Your quiz link:</p>
              <p className="font-mono text-pink-600 break-all text-sm md:text-base">
                {generatedLink}
              </p>
            </div>

            <button
              onClick={copyToClipboard}
              className="w-full bg-gradient-pink text-white py-4 rounded-2xl font-bold text-lg hover:shadow-lg transition-all mb-4"
            >
              📋 Copy Link
            </button>

            <button
              onClick={() => router.push('/')}
              className="w-full bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-300 transition-all"
            >
              🏠 Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg p-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🐻💝🐰</div>
          <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-2">
            Create Love Quiz
          </h1>
          <p className="text-gray-600">Quick & Easy - Just fill in the blanks! ✨</p>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl">
          {/* Basic Info */}
          <div className="mb-8 p-6 bg-pink-50 rounded-2xl border-2 border-pink-200">
            <h2 className="text-2xl font-bold text-pink-600 mb-4">
              📝 Your Info
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Name 🙋
                </label>
                <input
                  type="text"
                  value={creatorName}
                  onChange={(e) => setCreatorName(e.target.value)}
                  placeholder="e.g., Sarah"
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Your Phone Number 📱 (The reward!)
                </label>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="e.g., +1 234 567 8900"
                  className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-400"
                />
                <p className="text-sm text-gray-500 mt-2">
                  💡 They'll unlock this if they get all 5 questions right!
                </p>
              </div>
            </div>
          </div>

          {/* Questions */}
          <div className="space-y-6 mb-8">
            <h2 className="text-2xl font-bold text-pink-600">
              🎯 Your Questions (Edit as you like!)
            </h2>

            {questions.map((q, qIndex) => (
              <div key={qIndex} className="border-2 border-pink-100 rounded-2xl p-6 bg-gradient-to-br from-pink-50 to-purple-50">
                <h3 className="font-bold text-pink-600 mb-3">Question {qIndex + 1}</h3>

                <div className="space-y-4">
                  <input
                    type="text"
                    value={q.question}
                    onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-400 font-semibold"
                  />

                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-600">Options:</p>
                    {q.options.map((opt, optIndex) => (
                      <div key={optIndex} className="flex items-center gap-3">
                        <input
                          type="radio"
                          name={`correct-${qIndex}`}
                          checked={q.correctAnswer === optIndex}
                          onChange={() => updateQuestion(qIndex, 'correctAnswer', optIndex)}
                          className="w-5 h-5 text-green-500"
                        />
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
                          className="flex-1 px-4 py-2 border-2 border-pink-200 rounded-xl focus:outline-none focus:border-pink-400"
                        />
                        {q.correctAnswer === optIndex && (
                          <span className="text-green-500 font-bold">✓ Correct</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={handleSubmit}
            disabled={!creatorName || !phoneNumber || isSubmitting}
            className="w-full bg-gradient-pink text-white py-4 rounded-2xl font-bold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Creating...' : 'Create Quiz & Get Link 🎉'}
          </button>
        </div>
      </div>
    </div>
  );
}

