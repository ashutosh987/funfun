'use client';

import { useState } from 'react';
import Link from 'next/link';
import { quizTemplates } from '@/lib/templates';

export default function Home() {
  const [showHearts, setShowHearts] = useState(false);

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        {/* Floating hearts animation */}
        {showHearts && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute text-4xl animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${3 + Math.random() * 2}s`,
                }}
              >
                {['💕', '💖', '💗', '💘', '💝'][Math.floor(Math.random() * 5)]}
              </div>
            ))}
          </div>
        )}

        {/* Main content */}
        <div className="text-center mb-12">
          <div className="text-8xl mb-6 animate-bounce">🐻💕🐰</div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-pink-600">
            Do You Really Know Me?
          </h1>
          <p className="text-2xl md:text-3xl text-pink-500 mb-8">
            ✨ If you know me, you'll be my Valentine ✨
          </p>
        </div>

        {/* Action cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Valentine Question Card */}
          <Link href="/valentine">
            <div 
              className="bg-gradient-to-br from-pink-100 via-red-100 to-pink-200 rounded-3xl p-8 shadow-xl card-hover cursor-pointer border-4 border-red-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 pointer-events-none">
                <span className="absolute top-2 left-4 text-2xl animate-pulse">💕</span>
                <span className="absolute bottom-4 right-4 text-2xl animate-pulse" style={{ animationDelay: '0.5s' }}>💖</span>
              </div>
              
              <div className="relative z-10">
                <div className="text-6xl mb-4 text-center animate-bounce">🐻‍❄️💝</div>
                <h2 className="text-3xl font-bold text-red-600 mb-3 text-center">
                  Be My Valentine?
                </h2>
                <p className="text-gray-700 text-lg text-center font-semibold">
                  The cutest way to ask! 
                  <br />
                  <span className="text-red-500">Try to say no... 😏</span>
                </p>
                <div className="mt-6 text-center">
                  <span className="inline-block bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                    Ask Now! 💕
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Grid Game Card - NEW! */}
          <Link href="/grid-game">
            <div 
              className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 rounded-3xl p-8 shadow-xl card-hover cursor-pointer border-4 border-blue-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 pointer-events-none">
                <span className="absolute top-3 right-5 text-2xl animate-pulse">🎯</span>
                <span className="absolute bottom-3 left-5 text-2xl animate-pulse" style={{ animationDelay: '0.7s' }}>💑</span>
              </div>
              
              <div className="relative z-10">
                <div className="text-6xl mb-4 text-center animate-bounce">💑🎯</div>
                <h2 className="text-3xl font-bold text-blue-600 mb-3 text-center">
                  Love Connection
                </h2>
                <p className="text-gray-700 text-lg text-center font-semibold">
                  Find the same spot together!
                  <br />
                  <span className="text-blue-500">Test your connection! 💖</span>
                </p>
                <div className="mt-6 text-center">
                  <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                    Play Now! 🎮
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Second row */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Valentine Question Card */}
          <Link href="/valentine">
            <div 
              className="bg-gradient-to-br from-pink-100 via-red-100 to-pink-200 rounded-3xl p-8 shadow-xl card-hover cursor-pointer border-4 border-red-300 relative overflow-hidden"
            >
              {/* Floating hearts in background */}
              <div className="absolute inset-0 pointer-events-none">
                <span className="absolute top-2 left-4 text-2xl animate-pulse">💕</span>
                <span className="absolute bottom-4 right-4 text-2xl animate-pulse" style={{ animationDelay: '0.5s' }}>💖</span>
                <span className="absolute top-1/2 left-1/2 text-xl animate-pulse" style={{ animationDelay: '1s' }}>✨</span>
              </div>
              
              <div className="relative z-10">
                <div className="text-6xl mb-4 text-center animate-bounce">🐻‍❄️💝</div>
                <h2 className="text-3xl font-bold text-red-600 mb-3 text-center">
                  Be My Valentine?
                </h2>
                <p className="text-gray-700 text-lg text-center font-semibold">
                  The cutest way to ask! 
                  <br />
                  <span className="text-red-500">Try to say no... 😏</span>
                </p>
                <div className="mt-6 text-center">
                  <span className="inline-block bg-gradient-to-r from-red-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                    Ask Now! 💕
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Spin the Wheel Card */}
          <Link href="/spin-wheel">
            <div 
              className="bg-gradient-to-br from-purple-100 via-pink-100 to-purple-200 rounded-3xl p-8 shadow-xl card-hover cursor-pointer border-4 border-purple-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 pointer-events-none">
                <span className="absolute top-3 right-5 text-2xl animate-spin-slow">🎡</span>
                <span className="absolute bottom-3 left-5 text-2xl animate-pulse">✨</span>
              </div>
              
              <div className="relative z-10">
                <div className="text-6xl mb-4 text-center animate-bounce">🎡💕</div>
                <h2 className="text-3xl font-bold text-purple-600 mb-3 text-center">
                  Love Wheel
                </h2>
                <p className="text-gray-700 text-lg text-center font-semibold">
                  Spin for romantic challenges!
                  <br />
                  <span className="text-purple-500">Date ideas & fun dares! 🎯</span>
                </p>
                <div className="mt-6 text-center">
                  <span className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg">
                    Spin Now! 🎡
                  </span>
                </div>
              </div>
            </div>
          </Link>

          {/* Create Quiz Card */}
          <Link href="/create">
            <div 
              className="bg-white rounded-3xl p-8 shadow-xl card-hover cursor-pointer border-4 border-pink-200"
              onMouseEnter={() => setShowHearts(true)}
              onMouseLeave={() => setShowHearts(false)}
            >
              <div className="text-6xl mb-4 text-center">📝💝</div>
              <h2 className="text-3xl font-bold text-pink-600 mb-3 text-center">
                Love Quiz
              </h2>
              <p className="text-gray-600 text-lg text-center">
                Test if they really know you! Win phone number! 📱💕
              </p>
              <div className="mt-6 text-center">
                <span className="inline-block bg-gradient-pink text-white px-6 py-3 rounded-full font-semibold">
                  Create Quiz →
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Second row - Take Quiz */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="bg-white rounded-3xl p-8 shadow-xl card-hover cursor-pointer border-4 border-purple-200">
            <div className="text-6xl mb-4 text-center">🎮💕</div>
            <h2 className="text-3xl font-bold text-purple-600 mb-3 text-center">
              Take Quiz
            </h2>
            <p className="text-gray-600 text-lg text-center mb-4">
              Got a link from your crush? Time to prove you know them! 💪
            </p>
            <input
              type="text"
              placeholder="Paste quiz link here..."
              className="w-full px-4 py-3 border-2 border-purple-200 rounded-full focus:outline-none focus:border-purple-400"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  const input = e.target as HTMLInputElement;
                  const quizId = input.value.split('/').pop();
                  if (quizId) {
                    window.location.href = `/quiz/${quizId}`;
                  }
                }
              }}
            />
          </div>
        </div>

        {/* Feature highlights */}
        <div className="bg-white/70 rounded-3xl p-8 backdrop-blur-sm">
          <h3 className="text-2xl font-bold text-center mb-6 text-pink-600">
            🌟 What makes this special? 🌟
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-2">🎁</div>
              <p className="text-gray-700">Reveal phone numbers, photos, or special answers!</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">🐻‍❄️</div>
              <p className="text-gray-700">Cute Bubu & Dudu themed design</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-2">💌</div>
              <p className="text-gray-700">Share via link - super easy!</p>
            </div>
          </div>
        </div>

        {/* Templates Section */}
        <div className="mt-12">
          <h3 className="text-3xl font-bold text-center mb-8 text-pink-600">
            ✨ Quick Start Templates ✨
          </h3>
          
          {/* For Girls Section */}
          <div className="mb-10">
            <h4 className="text-2xl font-bold text-pink-500 mb-4 flex items-center gap-2">
              <span>💐</span> For Her (Send to Girls)
            </h4>
            <div className="grid md:grid-cols-3 gap-4">
              {quizTemplates
                .filter(t => t.forGender === 'girl')
                .map(template => (
                  <Link
                    key={template.id}
                    href={`/create?template=${template.id}`}
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-lg card-hover border-2 border-pink-200 cursor-pointer h-full">
                      <div className="text-5xl mb-3 text-center">{template.emoji}</div>
                      <h5 className="text-xl font-bold text-pink-600 mb-2 text-center">
                        {template.title}
                      </h5>
                      <p className="text-gray-600 text-sm text-center mb-3">
                        {template.description}
                      </p>
                      <div className="text-center">
                        <span className="text-xs text-pink-500 font-semibold">
                          {template.questions.length} questions
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>

          {/* For Boys Section */}
          <div className="mb-10">
            <h4 className="text-2xl font-bold text-purple-500 mb-4 flex items-center gap-2">
              <span>🎮</span> For Him (Send to Boys)
            </h4>
            <div className="grid md:grid-cols-3 gap-4">
              {quizTemplates
                .filter(t => t.forGender === 'boy')
                .map(template => (
                  <Link
                    key={template.id}
                    href={`/create?template=${template.id}`}
                  >
                    <div className="bg-white rounded-2xl p-6 shadow-lg card-hover border-2 border-purple-200 cursor-pointer h-full">
                      <div className="text-5xl mb-3 text-center">{template.emoji}</div>
                      <h5 className="text-xl font-bold text-purple-600 mb-2 text-center">
                        {template.title}
                      </h5>
                      <p className="text-gray-600 text-sm text-center mb-3">
                        {template.description}
                      </p>
                      <div className="text-center">
                        <span className="text-xs text-purple-500 font-semibold">
                          {template.questions.length} questions
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-pink-400">
          <p className="text-lg">Made with 💕 for couples who love cute things</p>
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

