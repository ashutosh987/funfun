'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ValentinePage() {
  const router = useRouter();
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const yesButtonSize = 100 + noCount * 20;
  const noButtonSize = Math.max(80 - noCount * 5, 50);

  const phrases = [
    'No',
    'Are you sure?',
    'Really sure?',
    'Think again!',
    'Last chance!',
    'Surely not?',
    'You might regret this!',
    'Give it another thought!',
    'Are you absolutely certain?',
    'This could be a mistake!',
    'Have a heart!',
    'Don\'t be so cold!',
    'Change of heart?',
    'Wouldn\'t you reconsider?',
    'Is that your final answer?',
    'You\'re breaking my heart 😢',
  ];

  const playSadSound = () => {
    try {
      // Create a sad descending tone
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Play a sad descending melody
      const notes = [
        { freq: 523.25, time: 0 },    // C5
        { freq: 493.88, time: 0.12 },  // B4
        { freq: 440.00, time: 0.24 },  // A4
      ];
      
      notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = note.freq;
        oscillator.type = 'triangle'; // Triangle wave for a softer, sadder sound
        
        gainNode.gain.setValueAtTime(0.2, audioContext.currentTime + note.time);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.25);
        
        oscillator.start(audioContext.currentTime + note.time);
        oscillator.stop(audioContext.currentTime + note.time + 0.25);
      });
      
      // Close context after sound finishes to prevent memory leaks
      setTimeout(() => {
        audioContext.close();
      }, 500);
    } catch (error) {
      console.log('Audio not available');
    }
  };

  const handleNoClick = () => {
    playSadSound();
    setNoCount(noCount + 1);
    // Calculate available space for mobile - keep button within viewport
    // Keep button below the main content (title, image, etc) to avoid overlap
    const maxX = Math.min(window.innerWidth - 150, 400);
    const maxY = Math.min(window.innerHeight - 150, 300);
    const minX = 20;
    const minY = window.innerHeight > 800 ? 500 : 400; // Start below the card content
    
    const newX = minX + Math.random() * (maxX - minX);
    const newY = minY + Math.random() * (maxY - minY);
    setNoPosition({ x: newX, y: newY });
  };

  const handleNoMouseEnter = () => {
    // Only trigger on desktop (mouse hover)
    if (window.matchMedia('(hover: hover)').matches) {
      handleNoClick();
    }
  };

  const handleNoTouch = (e: React.TouchEvent) => {
    e.preventDefault();
    handleNoClick();
  };

  const playHappySound = () => {
    // Create a happy tone using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    // Play a cheerful melody
    const notes = [
      { freq: 523.25, time: 0 },    // C5
      { freq: 659.25, time: 0.15 },  // E5
      { freq: 783.99, time: 0.3 },   // G5
      { freq: 1046.50, time: 0.45 }, // C6
    ];
    
    notes.forEach(note => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = note.freq;
      oscillator.type = 'sine';
      
      gainNode.gain.setValueAtTime(0.3, audioContext.currentTime + note.time);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + note.time + 0.15);
      
      oscillator.start(audioContext.currentTime + note.time);
      oscillator.stop(audioContext.currentTime + note.time + 0.15);
    });
  };

  const handleYesClick = () => {
    playHappySound();
    setYesPressed(true);
  };

  const getNoButtonText = () => {
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  if (yesPressed) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4 overflow-hidden">
        {/* Celebration confetti */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          {[...Array(100)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
              }}
            >
              {['💕', '💖', '💗', '💝', '💘', '🎉', '✨', '⭐', '🌟', '💫', '🎊'][Math.floor(Math.random() * 11)]}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-2xl text-center max-w-xl relative z-10 border-4 border-pink-300">
          {/* Celebration Image */}
          <div className="mb-4">
            <div className="relative inline-block">
              <div className="w-48 h-48 md:w-56 md:h-56 mx-auto bg-gradient-to-br from-green-100 to-pink-100 rounded-3xl flex items-center justify-center border-4 border-green-300 shadow-lg overflow-hidden">
                <img 
                  src="/images/bubu-dudu-romantic.jpg" 
                  alt="Celebration" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    // Fallback to emojis if image doesn't load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.nextElementSibling) {
                      (target.nextElementSibling as HTMLElement).style.display = 'block';
                    }
                  }}
                />
                <div className="text-center hidden">
                  <div className="text-9xl animate-bounce">🫂</div>
                  <div className="text-6xl mt-4 animate-pulse">💕</div>
                </div>
              </div>
              {/* Celebration sparkles */}
              <div className="absolute -top-2 -left-2 text-4xl animate-spin-slow">✨</div>
              <div className="absolute -top-2 -right-2 text-4xl animate-spin-slow" style={{ animationDelay: '0.5s' }}>⭐</div>
              <div className="absolute -bottom-2 -left-2 text-4xl animate-spin-slow" style={{ animationDelay: '1s' }}>💫</div>
              <div className="absolute -bottom-2 -right-2 text-4xl animate-spin-slow" style={{ animationDelay: '1.5s' }}>🌟</div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-pink-600 mb-4">
            Yaayyy! 🎉
          </h1>
          <p className="text-2xl text-gray-700 mb-6">
            I knew you'd say yes! 
          </p>
          <div className="flex justify-center gap-4 text-6xl mb-6 animate-pulse">
            <span>🐻</span>
            <span>💕</span>
            <span>🐰</span>
          </div>
          <p className="text-xl text-pink-500 mb-6">
            You just made me the happiest! 💝
          </p>
          <div className="flex justify-center gap-6 text-5xl mb-6">
            <span className="animate-bounce" style={{ animationDelay: '0s' }}>🤗</span>
            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>💖</span>
            <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>🫶</span>
          </div>
          
          <button
            onClick={() => router.push('/')}
            className="mt-6 bg-gradient-pink text-white px-8 py-4 rounded-full font-bold text-xl hover:shadow-lg transition-all"
          >
            Back to Home 🏠
          </button>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% {
              transform: translateY(0) rotate(0deg);
              opacity: 1;
            }
            50% {
              transform: translateY(-20px) rotate(180deg);
              opacity: 0.8;
            }
          }
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          @keyframes spin-slow {
            from {
              transform: rotate(0deg);
            }
            to {
              transform: rotate(360deg);
            }
          }
          .animate-spin-slow {
            animation: spin-slow 3s linear infinite;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4 relative overflow-hidden">
      {/* Floating cute emojis in background */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute text-6xl animate-float-slow"
            style={{
              left: `${(i * 5) % 100}%`,
              top: `${(i * 7) % 100}%`,
              animationDelay: `${i * 0.5}s`,
            }}
          >
            {['🐻', '🐰', '💕', '💖', '🌸', '🌹', '✨'][i % 7]}
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-2xl text-center max-w-2xl w-full relative z-10 border-4 border-pink-300">
        {/* Bubu & Dudu Image */}
        <div className="mb-4">
          <div className="relative inline-block">
            <div className="w-48 h-48 md:w-56 md:h-56 mx-auto bg-gradient-to-br from-pink-100 to-purple-100 rounded-3xl flex items-center justify-center border-4 border-pink-300 shadow-lg overflow-hidden">
              <img 
                src="/images/bubu-dudu-cute.jpg" 
                alt="Cute couple" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to emojis if image doesn't load
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  if (target.nextElementSibling) {
                    (target.nextElementSibling as HTMLElement).style.display = 'block';
                  }
                }}
              />
              <div className="text-center hidden">
                <div className="text-8xl mb-4 animate-bounce-slow">🐻‍❄️</div>
                <div className="text-6xl animate-bounce-slow" style={{ animationDelay: '0.3s' }}>💝</div>
                <div className="text-8xl mt-4 animate-bounce-slow" style={{ animationDelay: '0.6s' }}>🐻</div>
              </div>
            </div>
            {/* Floating hearts around the image */}
            <div className="absolute -top-3 -left-3 text-3xl animate-pulse">💕</div>
            <div className="absolute -top-3 -right-3 text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>💖</div>
            <div className="absolute -bottom-3 -left-3 text-3xl animate-pulse" style={{ animationDelay: '1s' }}>✨</div>
            <div className="absolute -bottom-3 -right-3 text-3xl animate-pulse" style={{ animationDelay: '1.5s' }}>💗</div>
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-pink-600 mb-3 px-4">
          Will You Be My Valentine?
        </h1>

        <p className="text-lg md:text-xl text-gray-600 mb-4">
          I've been thinking about you... 🥺💕
        </p>

        {/* Cute couple emojis */}
        <div className="flex justify-center gap-3 text-4xl mb-6">
          <span className="animate-bounce" style={{ animationDelay: '0s' }}>🐻</span>
          <span className="animate-pulse text-5xl">💕</span>
          <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🐰</span>
        </div>

        {noCount > 0 && (
          <p className="text-base text-pink-500 mb-4 animate-pulse">
            Please? 🥺 The "Yes" button is getting bigger for a reason...
          </p>
        )}

        <div className="flex flex-col items-center gap-6 mt-6 relative h-[280px] md:h-[320px]">
          {/* Yes Button - Green (grows bigger) */}
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 flex items-center justify-center">
            <button
              onClick={handleYesClick}
              style={{
                width: `${yesButtonSize}px`,
                height: `${yesButtonSize}px`,
                fontSize: `${Math.min(yesButtonSize / 5, 32)}px`,
              }}
              className="bg-gradient-to-r from-green-400 to-green-600 text-white rounded-full font-bold hover:shadow-2xl transition-all hover:scale-105 flex items-center justify-center shadow-lg border-4 border-green-300"
            >
              Yes! 💚
            </button>
          </div>

          {/* No Button - Red, moves around */}
          <button
            onMouseEnter={handleNoMouseEnter}
            onTouchStart={handleNoTouch}
            onClick={(e) => {
              e.preventDefault();
              handleNoClick();
            }}
            style={{
              width: `${Math.max(noButtonSize, 100)}px`,
              height: `${Math.max(noButtonSize, 100)}px`,
              fontSize: `${Math.max(noButtonSize / 4, 16)}px`,
              position: noCount > 0 ? 'fixed' : 'absolute',
              left: noCount > 0 ? `${noPosition.x}px` : '50%',
              top: noCount > 0 ? `${noPosition.y}px` : '130px',
              transform: noCount === 0 ? 'translateX(-50%)' : 'none',
              zIndex: 50,
            }}
            className="bg-gradient-to-r from-red-400 to-red-600 text-white rounded-full font-bold active:from-red-500 active:to-red-700 transition-all flex items-center justify-center shadow-lg border-4 border-red-300 px-6"
          >
            {getNoButtonText()}
          </button>
        </div>

        {noCount > 3 && (
          <div className="mt-6 text-5xl animate-bounce">
            🥺💔
          </div>
        )}

        {/* More cute couple emojis */}
        <div className="mt-6 flex justify-center gap-3 text-3xl opacity-60">
          <span>👫</span>
          <span>💑</span>
          <span>🫶</span>
          <span>💞</span>
          <span>🌺</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes float-slow {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-30px) rotate(10deg);
          }
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

