'use client';

import { useParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface Question {
  question: string;
  options: string[];
  correctAnswer: number;
}

interface Quiz {
  id: string;
  creatorName: string;
  phoneNumber: string;
  questions: Question[];
}

export default function TakeQuiz() {
  const params = useParams();
  const router = useRouter();
  const quizId = params.id as string;

  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [loading, setLoading] = useState(true);
  const [participantName, setParticipantName] = useState('');
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [finished, setFinished] = useState(false);
  const [hearts, setHearts] = useState(5);

  useEffect(() => {
    // Load quiz from localStorage
    const quizData = localStorage.getItem(`quiz_${quizId}`);
    if (quizData) {
      setQuiz(JSON.parse(quizData));
    } else {
      alert('Quiz not found! 😢');
      router.push('/');
    }
    setLoading(false);
  }, [quizId, router]);

  const playCorrectSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const notes = [
      { freq: 523.25, time: 0 },
      { freq: 659.25, time: 0.1 },
    ];
    
    notes.forEach(note => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = note.freq;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + note.time);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.2);
      
      oscillator.start(audioContext.currentTime + note.time);
      oscillator.stop(audioContext.currentTime + note.time + 0.2);
    });
    
    setTimeout(() => audioContext.close(), 400);
  };

  const playWrongSound = () => {
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const notes = [
      { freq: 400, time: 0 },
      { freq: 300, time: 0.15 },
    ];
    
    notes.forEach(note => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = note.freq;
      oscillator.type = 'triangle';
      
      gainNode.gain.setValueAtTime(0.2, audioContext.currentTime + note.time);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.2);
      
      oscillator.start(audioContext.currentTime + note.time);
      oscillator.stop(audioContext.currentTime + note.time + 0.2);
    });
    
    setTimeout(() => audioContext.close(), 400);
  };

  const handleAnswer = (answerIndex: number) => {
    if (showResult || !quiz) return;
    
    setSelectedAnswer(answerIndex);
    const correct = answerIndex === quiz.questions[currentQuestion].correctAnswer;
    setIsCorrect(correct);
    setShowResult(true);

    if (correct) {
      playCorrectSound();
      setScore(score + 1);
    } else {
      playWrongSound();
      setHearts(hearts - 1);
    }
  };

  const handleNext = () => {
    if (!quiz) return;
    
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };

  const handleStart = () => {
    if (!participantName.trim()) {
      alert('Please enter your name! 🥺');
      return;
    }
    setStarted(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-4 animate-bounce">🐻💕</div>
          <p className="text-2xl text-pink-600 font-bold">Loading quiz...</p>
        </div>
      </div>
    );
  }

  if (!quiz) return null;

  // Start screen
  if (!started) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center">
            <div className="text-8xl mb-6 animate-bounce">💕🎯</div>
            <h1 className="text-4xl font-bold text-pink-600 mb-4">
              {quiz.creatorName}'s Love Quiz
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Get all 5 questions right to unlock their phone number! 📱
            </p>

            <div className="bg-pink-50 p-6 rounded-2xl mb-8 border-2 border-pink-200">
              <p className="text-lg text-gray-700 mb-2">
                💡 You have <span className="font-bold text-pink-600">5 hearts</span>
              </p>
              <p className="text-gray-600">
                Get a question wrong and lose a heart! 💔
              </p>
              <p className="text-gray-600 mt-2">
                <span className="font-bold">Perfect score = Phone number unlocked!</span> 🎉
              </p>
            </div>

            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-3 text-left">
                What's your name? 👋
              </label>
              <input
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                placeholder="Enter your name..."
                className="w-full px-6 py-4 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-pink-400 text-lg"
                onKeyPress={(e) => e.key === 'Enter' && handleStart()}
              />
            </div>

            <button
              onClick={handleStart}
              className="w-full bg-gradient-pink text-white py-4 rounded-2xl font-bold text-xl hover:shadow-lg transition-all"
            >
              Start Quiz! 🚀
            </button>

            <div className="mt-8 flex items-center justify-center gap-4 text-4xl">
              <span>🐻</span>
              <span>💕</span>
              <span>🐰</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Results screen
  if (finished) {
    const isPerfect = score === 5;
    
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        {isPerfect && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute text-4xl animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random() * 3}s`,
                }}
              >
                {['🎉', '💕', '💖', '⭐', '✨'][Math.floor(Math.random() * 5)]}
              </div>
            ))}
          </div>
        )}

        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-3xl p-8 shadow-xl text-center relative z-10">
            <div className="text-8xl mb-6 animate-bounce">
              {isPerfect ? '🎉💕🎉' : '😢'}
            </div>

            <h1 className="text-4xl font-bold mb-4" style={{ color: isPerfect ? '#10b981' : '#ef4444' }}>
              {isPerfect ? 'PERFECT SCORE! 💯' : 'Not Quite... 💔'}
            </h1>

            <div className="text-6xl font-bold mb-6" style={{ color: isPerfect ? '#10b981' : '#f59e0b' }}>
              {score} / 5
            </div>

            {isPerfect ? (
              <div className="space-y-6">
                <p className="text-2xl text-gray-700 mb-6">
                  You really know {quiz.creatorName}! Here's the reward: 🎁
                </p>

                <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-8 border-4 border-pink-300">
                  <div className="text-6xl mb-4">📱</div>
                  <p className="text-gray-600 mb-2 font-semibold">Phone Number:</p>
                  <p className="text-3xl font-bold text-pink-600">
                    {quiz.phoneNumber}
                  </p>
                </div>

                <div className="flex gap-4 text-6xl justify-center mt-8">
                  <span className="animate-bounce" style={{ animationDelay: '0s' }}>🐻</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>💕</span>
                  <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🐰</span>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <p className="text-xl text-gray-600">
                  You got {score} out of 5 questions right.
                  You need a PERFECT score to unlock the phone number! 💔
                </p>

                <div className="bg-pink-50 rounded-2xl p-6 border-2 border-pink-200">
                  <p className="text-gray-700">
                    💡 Try asking {quiz.creatorName} more about themselves!
                  </p>
                </div>

                <button
                  onClick={() => window.location.reload()}
                  className="w-full bg-gradient-pink text-white py-4 rounded-2xl font-bold text-lg hover:shadow-lg transition-all"
                >
                  Try Again! 🔄
                </button>
              </div>
            )}

            <button
              onClick={() => router.push('/')}
              className="w-full mt-6 bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold hover:bg-gray-300 transition-all"
            >
              🏠 Back to Home
            </button>
          </div>
        </div>

        <style jsx>{`
          @keyframes float {
            0% {
              transform: translateY(100vh) rotate(0deg);
              opacity: 1;
            }
            100% {
              transform: translateY(-100vh) rotate(360deg);
              opacity: 0;
            }
          }
          .animate-float {
            animation: float 5s ease-in infinite;
          }
        `}</style>
      </div>
    );
  }

  // Quiz question
  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / 5) * 100;

  return (
    <div className="min-h-screen gradient-bg p-4 py-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex justify-center gap-2 text-4xl mb-4">
            {[...Array(5)].map((_, i) => (
              <span key={i}>
                {i < hearts ? '💖' : '🖤'}
              </span>
            ))}
          </div>
          <h2 className="text-2xl font-bold text-pink-600 mb-2">
            Question {currentQuestion + 1} of 5
          </h2>
          <p className="text-gray-600">Score: {score}/5 correct</p>
        </div>

        {/* Progress bar */}
        <div className="mb-8 bg-white rounded-full h-4 overflow-hidden shadow-inner">
          <div
            className="h-full gradient-pink transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question card */}
        <div className="bg-white rounded-3xl p-8 shadow-xl">
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
            {question.question}
          </h3>

          <div className="space-y-4">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showResult}
                className={`w-full p-5 rounded-2xl border-3 text-left transition-all font-semibold text-lg ${
                  showResult
                    ? index === question.correctAnswer
                      ? 'border-green-500 bg-green-100 text-green-700'
                      : index === selectedAnswer
                      ? 'border-red-500 bg-red-100 text-red-700'
                      : 'border-gray-200 bg-gray-50 opacity-50'
                    : selectedAnswer === index
                    ? 'border-pink-500 bg-pink-50'
                    : 'border-gray-300 hover:border-pink-300 hover:bg-pink-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{option}</span>
                  {showResult && index === question.correctAnswer && (
                    <span className="text-3xl">✓</span>
                  )}
                  {showResult && index === selectedAnswer && index !== question.correctAnswer && (
                    <span className="text-3xl">✗</span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {showResult && (
            <div className={`mt-8 p-6 rounded-2xl text-center ${
              isCorrect ? 'bg-green-100 border-4 border-green-300' : 'bg-red-100 border-4 border-red-300'
            }`}>
              <div className="text-6xl mb-4">{isCorrect ? '🎉' : '💔'}</div>
              <p className={`text-2xl font-bold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                {isCorrect ? 'Correct!' : 'Wrong!'}
              </p>
              {!isCorrect && (
                <p className="text-gray-700 mt-2">
                  The correct answer was: <span className="font-bold">{question.options[question.correctAnswer]}</span>
                </p>
              )}
              
              <button
                onClick={handleNext}
                className="mt-6 bg-gradient-pink text-white px-12 py-4 rounded-full font-bold text-xl hover:shadow-lg transition-all"
              >
                {currentQuestion < 4 ? 'Next Question →' : 'See Results! 🎯'}
              </button>
            </div>
          )}
        </div>

        {/* Cute emojis */}
        <div className="mt-8 flex justify-center gap-3 text-4xl">
          <span>🐻</span>
          <span>💕</span>
          <span>🐰</span>
        </div>
      </div>
    </div>
  );
}
